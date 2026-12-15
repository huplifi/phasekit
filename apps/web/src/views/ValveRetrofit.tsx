import { useState } from "react";
import {
  CircleCheck,
  CircleAlert,
  CircleX,
  RotateCw,
  RotateCcw,
  Minus,
} from "lucide-react";
import { formatNumber } from "../../../../packages/i18n/src";
import { Back } from "../components/Common";
import { useApp } from "../context";
import { byId, factKeys, getFact } from "../data";
import {
  retrofitSources,
  retrofitValves,
  valveReferences,
} from "../valve-retrofit";
import "./valve-retrofit.css";

function verifiedGwp(id: string) {
  const refrigerant = byId.get(id);
  const fact = refrigerant && getFact(refrigerant, ...factKeys.gwp);
  if (fact?.state !== "verified" || !fact.sourceIds.length || !fact.value)
    return;
  const value = Number(fact.value);
  if (Number.isFinite(value)) return Math.round(value);
}

function SuperheatAdjustment({ turns }: { turns: number }) {
  const {
    data: { locale },
  } = useApp();
  const l = (fi: string, en: string) => (locale === "fi" ? fi : en);
  const amount = Math.abs(turns);
  const Direction = turns === 0 ? Minus : turns > 0 ? RotateCw : RotateCcw;
  const adjustment =
    turns === 0
      ? l("Ei säätömuutosta", "No adjustment")
      : [
          formatNumber(amount, locale),
          amount === 1 ? l("kierros", "turn") : l("kierrosta", "turns"),
          turns > 0
            ? l("myötäpäivään", "clockwise")
            : l("vastapäivään", "counterclockwise"),
        ].join(" ");
  return (
    <div className="retrofit-turn">
      <Direction size={32} aria-hidden="true" />
      <div>
        <span>
          {l("Tulistuksen ohjeellinen säätö", "Suggested superheat adjustment")}
        </span>
        <strong>{adjustment}</strong>
      </div>
    </div>
  );
}

export function ValveRetrofit({ initialId }: { initialId?: string }) {
  const {
    t,
    data: { locale },
  } = useApp();
  const l = (fi: string, en: string) => (locale === "fi" ? fi : en);
  const [valve, setValve] = useState("T2/TE2");
  const [from, setFrom] = useState(initialId ?? "r404a");
  const [to, setTo] = useState(initialId ? "" : "r452a");
  const choices = valveReferences.filter(
    (row) => row.valve === valve && row.from === from,
  );
  const result = choices.find((row) => row.to === to);
  const oldGwp = verifiedGwp(from);
  const newGwp = verifiedGwp(to);
  const rating = {
    good: [CircleCheck, l("Hyvä", "Good")],
    check: [CircleAlert, l("Tarkista", "Check")],
    poor: [CircleX, l("Heikko", "Poor")],
  } as const;
  const ranges = ["< −20 °C", "−20…0 °C", "> 0 °C"];
  const incompatible = result?.clockwiseTurns === "incompatible";
  const limits = (status: "poor" | "check") =>
    result?.bands.flatMap(([value], index) =>
      value === status ? [ranges[index]] : [],
    ) ?? [];
  const poor = limits("poor");
  const check = limits("check");
  const option = (id: string) => (
    <option key={id} value={id}>
      {byId.get(id)?.designation ?? id}
    </option>
  );
  return (
    <div className="retrofit">
      <Back
        to={
          initialId && byId.has(initialId)
            ? `/refrigerants/${initialId}`
            : "/tools"
        }
      />
      <h1>{t("retrofit")}</h1>
      <div className="retrofit-fields">
        <label>
          {l(
            "Termostaattinen paisuntaventtiili",
            "Thermostatic expansion valve",
          )}
          <select
            value={valve}
            onChange={(event) => {
              const model = event.target.value;
              setValve(model);
              if (
                !valveReferences.some(
                  (row) =>
                    row.valve === model && row.from === from && row.to === to,
                )
              )
                setTo("");
            }}
          >
            {retrofitValves.map((model) => (
              <option key={model} value={model}>
                Danfoss {model}
              </option>
            ))}
          </select>
        </label>
        <label>
          {l("Nykyinen aine", "Current refrigerant")}
          <select
            value={from}
            onChange={(event) => {
              setFrom(event.target.value);
              setTo("");
            }}
          >
            {!retrofitSources.includes(from) && (
              <option value={from} disabled>
                {byId.get(from)?.designation ?? "–"}
              </option>
            )}
            {retrofitSources.map(option)}
          </select>
        </label>
        <label>
          {l("Korvaava aine", "Replacement")}
          <select
            value={to}
            disabled={!choices.length}
            onChange={(event) => setTo(event.target.value)}
          >
            <option value="">{l("Valitse", "Select")}</option>
            {choices.map((row) => option(row.to))}
          </select>
        </label>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {!result ? (
          <p className="notice">
            {choices.length
              ? l(
                  "Valitse korvaava kylmäaine nähdäksesi venttiilin arvion.",
                  "Select a replacement to see the valve assessment.",
                )
              : l(
                  "Tälle lähtöaineelle ei ole tarkistettuja vaihtotietoja.",
                  "No verified retrofit data for this refrigerant.",
                )}
          </p>
        ) : (
          <section aria-label={l("Venttiilin arvio", "Valve assessment")}>
            <div
              className={
                incompatible
                  ? "retrofit-result retrofit-incompatible"
                  : "retrofit-result"
              }
            >
              <p className="retrofit-pair mono">
                Danfoss {valve} · {byId.get(from)?.designation} →{" "}
                {byId.get(to)?.designation}
              </p>
              {result.clockwiseTurns === "incompatible" ? (
                <>
                  <h2>{l("Venttiili ei sovellu", "Valve incompatible")}</h2>
                  <p className="retrofit-limit">
                    {l(
                      "Danfoss ei suosittele tätä yhdistelmää. Tarkista korvaava venttiili valmistajalta.",
                      "Danfoss does not recommend this combination. Check with the manufacturer for a suitable valve.",
                    )}
                  </p>
                </>
              ) : (
                <>
                  <h2>
                    {poor.length || check.length
                      ? l(
                          "Venttiili sopii varauksin",
                          "Valve suitability depends on range",
                        )
                      : l("Venttiiliä voi käyttää", "Valve can be used")}
                  </h2>
                  {poor.length > 0 && (
                    <p className="retrofit-limit">
                      {l("Heikko sopivuus", "Poor suitability")} ·{" "}
                      {poor.join(", ")}
                    </p>
                  )}
                  {check.length > 0 && (
                    <p className="retrofit-limit">
                      {l("Tarkista sopivuus", "Check suitability")} ·{" "}
                      {check.join(", ")}
                    </p>
                  )}
                  <SuperheatAdjustment turns={result.clockwiseTurns} />
                </>
              )}
            </div>
            <table>
              <caption>
                {l(
                  "Venttiilin kapasiteetin muutos",
                  "Change in valve capacity",
                )}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{l("Höyrystyminen", "Evaporation")}</th>
                  <th scope="col">{l("Sopivuus", "Suitability")}</th>
                  <th scope="col">{l("Muutos", "Change")}</th>
                </tr>
              </thead>
              <tbody>
                {result.bands.map(([status, percent], i) => {
                  const [Icon, label] = rating[status];
                  return (
                    <tr key={ranges[i]}>
                      <th scope="row" className="mono">
                        {ranges[i]}
                      </th>
                      <td>
                        <span className={`retrofit-rating ${status}`}>
                          <Icon size={17} aria-hidden="true" />
                          {label}
                        </span>
                      </td>
                      <td className="mono">
                        {percent > 0 ? "+" : ""}
                        {formatNumber(percent, locale)} %
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {oldGwp !== undefined && newGwp !== undefined ? (
              <p className="retrofit-gwp">
                <span>
                  GWP<sub>100</sub> (EU 2024/573)
                </span>
                <strong className="mono">
                  {formatNumber(oldGwp, locale)} →{" "}
                  {formatNumber(newGwp, locale)}
                </strong>
              </p>
            ) : (
              <p className="retrofit-gwp">
                {l(
                  "Vertailukelpoisia GWP-arvoja ei ole molemmille aineille.",
                  "Comparable GWP values are unavailable for this pair.",
                )}
              </p>
            )}
          </section>
        )}
      </div>
      <p className="retrofit-note">
        {l(
          "Arvio koskee vain venttiiliä. Varmista suuttimen mitoitus ja laitteiston soveltuvuus valmistajalta. Tarkista tulistus mittaamalla.",
          "This assessment covers the valve only. Confirm orifice sizing and system compatibility with the manufacturer. Verify superheat by measurement.",
        )}
      </p>
      <details>
        <summary>
          {l("Lähteet ja rajaukset", "Sources and limitations")}
        </summary>
        <p>
          {l(
            "Mukana ovat valmistajan työkalusta tarkistetut A1-luokan aineiden väliset vaihdot. Jos Danfoss ei suosittele yhdistelmää, säätöä ei näytetä. Muissa tapauksissa tarkista sopivuus oman höyrystymislämpötilan kohdalta.",
            "Only verified A1 to A1 combinations are listed. No adjustment is shown if Danfoss advises against the combination. Otherwise, check the rating at your evaporating temperature.",
          )}
        </p>
        <p>
          {l(
            "Prosentti kertoo, miten saman venttiilin kapasiteetti muuttuu nykyiseen kylmäaineeseen verrattuna. Koneiston kylmätehon muutos voi olla erilainen.",
            "Percentages compare the same valve with the original refrigerant. The change in system cooling capacity may differ.",
          )}
        </p>
        <p>
          {l(
            "Danfoss ei yleensä suosittele kylmäaineen vaihtoa, jos höyrystymislämpötila vaihtelee. Tarkista muutoksen sallittavuus erikseen.",
            "Danfoss generally advises against retrofits where evaporating temperatures vary. Check regulatory requirements separately.",
          )}
        </p>
        <p>
          {l(
            "Venttiilitiedot tarkistettu 15.12.2026 työkalusta",
            "Valve data checked on 15 December 2026 in",
          )}{" "}
          <a
            href="https://reftools.danfoss.com/en/tools/cooling/low-gwp/"
            target="_blank"
            rel="noreferrer"
          >
            Danfoss Ref Tools · Low-GWP Tool
          </a>
          .{" "}
          <a
            href="https://www.danfoss.com/en/service-and-support/downloads/dcs/low-gwp-tool/"
            target="_blank"
            rel="noreferrer"
          >
            {l("Tulosten tulkinta", "Interpreting results")}
          </a>
        </p>
        <p>
          {l(
            "GWP-arvot näytetään pyöristettyinä, kun molemmille aineille on varmennettu arvo samalla EU 2024/573 -perusteella.",
            "Rounded GWP values are shown only when both refrigerants have verified values on the same EU 2024/573 basis.",
          )}
        </p>
      </details>
    </div>
  );
}
