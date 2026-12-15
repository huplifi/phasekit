import {
  ArrowRightLeft,
  ChevronRight,
  Thermometer,
  Waves,
  Zap,
  ClipboardCheck,
  Ruler,
  BookOpen,
  ScanLine,
} from "lucide-react";
import { useApp } from "../context";
import { ToolMenu } from "../components/Common";

export function Tools() {
  const { t, data, go } = useApp();
  return (
    <>
      <h1>{t("tools")}</h1>
      <p className="secondary">
        {data.locale === "fi"
          ? "Valitse työkalu. Työmaakirjaukset löydät Raportit-osiosta."
          : "Choose a tool. Field records are in Reports."}
      </p>
      <ToolMenu />
      <section className="section">
        <h2>
          {data.locale === "fi"
            ? "Mittaukset ja työmaat"
            : "Measurements and field work"}
        </h2>
        <div className="tool-list">
          {[
            {
              path: "electrical-measurements",
              fi: "Sähkömittaukset",
              en: "Electrical measurements",
              icon: ClipboardCheck,
            },
            {
              path: "scan",
              fi: "Skannaa kohteen QR",
              en: "Scan asset QR",
              icon: ScanLine,
            },
            {
              path: "convert",
              fi: "Yleinen yksikkömuunnin",
              en: "Unit converter",
              icon: ArrowRightLeft,
            },
            {
              path: "heat-quantity",
              fi: "Lämpömäärä ja lämmitysaika",
              en: "Heat quantity and heating time",
              icon: Thermometer,
            },
            {
              path: "thermal-power",
              fi: "Lämpöteho",
              en: "Thermal power",
              icon: Waves,
            },
            {
              path: "electrical",
              fi: "Sähkölaskuri",
              en: "Electrical calculator",
              icon: Zap,
            },
            {
              path: "pipe",
              fi: "Putkilaskurit",
              en: "Pipe calculators",
              icon: Ruler,
            },
          ].map(({ path, fi, en, icon: Icon }) => (
            <button
              className="tool-row"
              key={path}
              onClick={() => go(`/${path}`)}
            >
              <Icon size={22} aria-hidden="true" />
              <span>{data.locale === "fi" ? fi : en}</span>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>
      <section className="section">
        <h2>{data.locale === "fi" ? "Pikaoppaat" : "Quick reference"}</h2>
        <div className="tool-list">
          <button className="tool-row" onClick={() => go("/symbols")}>
            <BookOpen size={22} aria-hidden="true" />
            <span>
              {data.locale === "fi" ? "Kaaviosymbolit" : "Schematic symbols"}
            </span>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
