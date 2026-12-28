export function compute(kind: string, [a, b, c, d]: number[]) {
  const rate = b / 1200;
  switch (kind) {
    case "compound-interest":
      return a * (1 + b / (100 * d)) ** (c * d);
    case "sip":
      return rate
        ? ((a * Math.expm1(12 * c * Math.log1p(rate))) / rate) * (1 + rate)
        : a * 12 * c;
    case "lumpsum":
      return a * (1 + b / 100) ** c;
    case "cagr":
      return ((b / a) ** (1 / c) - 1) * 100;
    case "stock-average":
      return (a * b + c * d) / (b + d);
    default:
      throw Error("Unknown calculator");
  }
}
