const EPS = 1e-18;

function rpmToRadPerSec(rpm) {
  return (2 * Math.PI * rpm) / 60;
}

function nmToM(x) {
  return x * 1e-9;
}

function mToNm(x) {
  return x * 1e9;
}

function mmToM(x) {
  return x * 1e-3;
}

function average(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

export function runSpinCoatingSimulation(params) {
  const omega = rpmToRadPerSec(params.rpm);
  const R = mmToM(params.radiusMm);
  const h0 = nmToM(params.h0Nm);
  const E = nmToM(params.ENmPerSec);
  const edgeAmp = nmToM(params.edgeBeadAmpNm);
  const edgeSigma = mmToM(params.edgeBeadSigmaMm);

  const nr = params.nr;
  const dr = R / (nr - 1);

  const r = Array.from({ length: nr }, (_, i) => i * dr);

  let h = r.map((ri) => {
    const edge = edgeAmp * Math.exp(-((ri - R) ** 2) / (2 * edgeSigma ** 2 + EPS));
    return h0 + edge;
  });

  const times = [];
  const frames = [];
  const avgThickness = [];

  let tGel = null;
  const nSteps = Math.floor(params.tFinal / params.dt);

  for (let n = 0; n <= nSteps; n++) {
    const t = n * params.dt;
    const eta = params.eta0 * Math.exp(params.beta * t);

    if (tGel === null && eta >= params.gelRatio * params.eta0) {
      tGel = t;
    }

    times.push(t);
    frames.push(h.map(mToNm));
    avgThickness.push(mToNm(average(h)));

    const K = (params.rho * omega * omega) / (3 * eta);

    const qFace = new Array(nr - 1).fill(0);

    for (let i = 0; i < nr - 1; i++) {
      const rFace = 0.5 * (r[i] + r[i + 1]);
      const hFace = 0.5 * (h[i] + h[i + 1]);
      qFace[i] = K * rFace * Math.pow(Math.max(hFace, 0), 3);
    }

    const dhdt = new Array(nr).fill(0);

    // center node
    dhdt[0] = -E;

    for (let i = 1; i < nr - 1; i++) {
      const rPlus = 0.5 * (r[i] + r[i + 1]);
      const rMinus = 0.5 * (r[i - 1] + r[i]);

      const fluxDiv = (rPlus * qFace[i] - rMinus * qFace[i - 1]) / dr;
      dhdt[i] = -(fluxDiv / Math.max(r[i], 1e-12)) - E;
    }

    // simple outer-edge treatment
    dhdt[nr - 1] = -E - 0.2 * K * Math.pow(Math.max(h[nr - 1], 0), 3);

    h = h.map((hi, i) => Math.max(0, hi + params.dt * dhdt[i]));
  }

  const finalProfileNm = frames[frames.length - 1];
  const finalAvgThicknessNm = average(finalProfileNm);
  const hMax = Math.max(...finalProfileNm);
  const hMin = Math.min(...finalProfileNm);

  const uniformityPercent =
    ((hMax - hMin) / (2 * Math.max(finalAvgThicknessNm, 1e-12))) * 100;

  const edgeBeadHeightNm =
    finalProfileNm[finalProfileNm.length - 1] - finalProfileNm[0];

  return {
    rMm: r.map((ri) => ri * 1e3),
    times,
    framesNm: frames,
    avgThicknessNm: avgThickness,
    finalProfileNm,
    finalAvgThicknessNm,
    uniformityPercent,
    edgeBeadHeightNm,
    tGel,
  };
}

export function ebpAverageThicknessNm(params, times) {
  const omega = rpmToRadPerSec(params.rpm);

  return times.map((t) => {
    const denom =
      1 / Math.max(params.h0Nm * params.h0Nm, 1e-12) +
      ((4 * params.rho * omega * omega * t) / (3 * params.eta0)) * 1e-18;

    return 1 / Math.sqrt(Math.max(denom, 1e-18));
  });
}

export function sweepDesignSpace(base) {
  const rpmList = [1000, 2000, 3000, 4000, 5000, 6000];
  const etaList = [0.02, 0.05, 0.1, 0.2, 0.5];

  const rows = [];

  for (const rpm of rpmList) {
    for (const eta0 of etaList) {
      const result = runSpinCoatingSimulation({
        ...base,
        rpm,
        eta0,
      });

      rows.push({
        rpm,
        eta0,
        finalThicknessNm: result.finalAvgThicknessNm,
        uniformityPercent: result.uniformityPercent,
        tGel: result.tGel,
        pass: result.uniformityPercent <= 2,
      });
    }
  }

  return rows;
}
