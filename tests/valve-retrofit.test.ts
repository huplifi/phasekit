import { expect, test } from "vitest";
import { byId, factKeys, getFact } from "../apps/web/src/data";
import {
  retrofitSources,
  retrofitValves,
  valveReferences,
} from "../apps/web/src/valve-retrofit";

test("the verified A1 retrofit matrix contains only distinct, complete lookups", () => {
  expect(retrofitSources).toEqual(["r404a", "r134a", "r407c", "r22"]);
  expect(retrofitValves).toEqual([
    "T2/TE2",
    "TU",
    "TE 5",
    "TE 12/TE 20",
    "TE 55",
    "TGE 10",
    "TGE 20",
    "TGE 40",
  ]);
  expect(valveReferences).toHaveLength(232);
  const keys = new Set<string>();
  for (const { valve, from, to, clockwiseTurns, bands } of valveReferences) {
    const key = [valve, from, to].join("/");
    expect(keys.has(key), key).toBe(false);
    keys.add(key);
    expect(from).not.toBe(to);
    for (const id of [from, to]) {
      const r = byId.get(id);
      expect(r && getFact(r, ...factKeys.safety), id).toMatchObject({
        state: "verified",
        value: "A1",
      });
    }
    expect(bands).toHaveLength(3);
    for (const [, percent] of bands)
      expect(Number.isInteger(percent)).toBe(true);
    if (clockwiseTurns === "incompatible") {
      expect(
        bands.every(([status]) => status === "poor"),
        key,
      ).toBe(true);
    } else {
      expect(Number.isInteger(clockwiseTurns * 4), key).toBe(true);
    }
  }
  expect(
    valveReferences.filter((row) => row.clockwiseTurns === "incompatible"),
  ).toHaveLength(32);
  expect(
    valveReferences.filter((row) => row.clockwiseTurns === 0),
  ).toHaveLength(22);
});

test("identical refrigerants can have different turns, capacity and ratings", () => {
  const results = valveReferences.filter(
    (row) => row.from === "r404a" && row.to === "r452a",
  );
  expect(results.map((row) => row.clockwiseTurns)).toEqual([
    1, 1.5, 8, 6, 8, 2, 1, 1,
  ]);
  expect(results.find((row) => row.valve === "TGE 20")?.bands).toEqual([
    ["check", 4],
    ["good", 1],
    ["good", 3],
  ]);
  expect(results.find((row) => row.valve === "T2/TE2")?.bands).toEqual([
    ["check", 1],
    ["good", 3],
    ["good", 5],
  ]);
});
