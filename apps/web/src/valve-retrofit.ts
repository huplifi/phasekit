// Danfoss Ref Tools, Low-GWP Tool, 2026-12-15. See docs/VALVE-RETROFIT.md.
// Only combinations with a positive overall valve recommendation are included.
// Each band is independent of the capacity change. Order: < −20, −20…0, > 0 °C.
type Band = readonly [
  suitability: "good" | "check" | "poor",
  capacityPercent: number,
];
type ValveReference = {
  valve: string;
  from: string;
  to: string;
  clockwiseTurns: number; // Negative means counterclockwise, zero means no change.
  bands: readonly [Band, Band, Band];
};

export const valveReferences: readonly ValveReference[] = [
  {
    valve: "T2/TE2",
    from: "r404a",
    to: "r452a",
    clockwiseTurns: 1,
    bands: [
      ["check", 1],
      ["good", 3],
      ["good", 5],
    ],
  },
  {
    valve: "T2/TE2",
    from: "r404a",
    to: "r448a",
    clockwiseTurns: 2,
    bands: [
      ["poor", 37],
      ["good", 35],
      ["good", 37],
    ],
  },
  {
    valve: "T2/TE2",
    from: "r404a",
    to: "r449a",
    clockwiseTurns: 2,
    bands: [
      ["poor", 34],
      ["good", 33],
      ["good", 35],
    ],
  },
  {
    valve: "T2/TE2",
    from: "r134a",
    to: "r513a",
    clockwiseTurns: 0,
    bands: [
      ["good", -19],
      ["good", -18],
      ["good", -17],
    ],
  },
  {
    valve: "T2/TE2",
    from: "r134a",
    to: "r450a",
    clockwiseTurns: 0.5,
    bands: [
      ["poor", -16],
      ["check", -14],
      ["check", -13],
    ],
  },
  {
    valve: "TU",
    from: "r404a",
    to: "r452a",
    clockwiseTurns: 1.5,
    bands: [
      ["good", 1],
      ["good", 3],
      ["good", 5],
    ],
  },
  {
    valve: "TU",
    from: "r404a",
    to: "r448a",
    clockwiseTurns: 2.5,
    bands: [
      ["poor", 37],
      ["good", 35],
      ["good", 37],
    ],
  },
  {
    valve: "TU",
    from: "r404a",
    to: "r449a",
    clockwiseTurns: 3,
    bands: [
      ["poor", 34],
      ["good", 33],
      ["good", 35],
    ],
  },
  {
    valve: "TU",
    from: "r134a",
    to: "r513a",
    clockwiseTurns: -0.75,
    bands: [
      ["good", -19],
      ["good", -18],
      ["good", -17],
    ],
  },
  {
    valve: "TU",
    from: "r134a",
    to: "r450a",
    clockwiseTurns: 1.5,
    bands: [
      ["check", -16],
      ["good", -14],
      ["good", -13],
    ],
  },
];

export const retrofitSources = [
  ...new Set(valveReferences.map((row) => row.from)),
];
export const retrofitValves = [
  ...new Set(valveReferences.map((row) => row.valve)),
];
