import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function noOverflow(page: import("@playwright/test").Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
}
test("every tool has a distinct identity icon in the tools catalogue", async ({
  page,
}) => {
  await page.goto("/#/tools");
  const tools = page.locator(".tool-row");
  await expect(tools).toHaveCount(15);
  // Only the leading SVG identifies a tool. Trailing chevrons, inline unit
  // arrows and bottom-navigation icons serve other purposes.
  const identities = await tools.evaluateAll((rows) =>
    rows.map((row) => {
      const icon = row.querySelector(":scope > svg:first-child");
      return {
        label: row.textContent?.trim() ?? "",
        geometry: icon?.innerHTML ?? "",
        hidden: icon?.getAttribute("aria-hidden"),
      };
    }),
  );
  for (const identity of identities) {
    expect(
      identity.geometry,
      `${identity.label} needs an identity icon`,
    ).not.toBe("");
    expect(
      identity.hidden,
      `${identity.label} icon should not repeat its label`,
    ).toBe("true");
    const sameIcon = identities.filter(
      (other) => other.geometry === identity.geometry,
    );
    expect(
      sameIcon.map((other) => other.label),
      `Shared tool icon: ${identity.label}`,
    ).toEqual([identity.label]);
  }
});
test("thermal power retains cooling sign, uses explicit properties and clears stale output", async ({
  page,
}) => {
  await page.goto("/#/thermal-power");
  await page
    .getByRole("textbox", { name: "Tilavuusvirta", exact: true })
    .fill("60");
  await page
    .getByRole("combobox", { name: "Virtaaman yksikkö", exact: true })
    .selectOption("l/min");
  await page.getByLabel("Sisään · °C", { exact: true }).fill("15");
  await page.getByLabel("Ulos · °C", { exact: true }).fill("10");
  await page.getByLabel("Tiheys · kg/m³", { exact: true }).fill("1000");
  await page
    .getByLabel("Ominaislämpökapasiteetti · kJ/(kg·K)", { exact: true })
    .fill("4,18");
  await page.getByRole("button", { name: "Laske", exact: true }).click();
  const result = page.getByRole("region", { name: "Lämpötehon tulos" });
  await expect(result).toContainText(/20,9 kW/);
  await expect(result).toContainText(/−|-/);
  await page
    .getByRole("textbox", { name: "Tilavuusvirta", exact: true })
    .fill("-1");
  await expect(result).toHaveCount(0);
  await page.getByRole("button", { name: "Laske", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Virtaama ei voi olla negatiivinen",
  );
  await noOverflow(page);
});
test("electrical modes separate apparent and real power and validate power factor", async ({
  page,
}) => {
  await page.goto("/#/electrical");
  await page
    .getByRole("combobox", { name: "Laskenta", exact: true })
    .selectOption("three_phase");
  await page.getByLabel("Pääjännite · V", { exact: true }).fill("400");
  await page.getByLabel("Virta · A", { exact: true }).fill("10");
  await page.getByLabel("Tehokerroin · 0–1", { exact: true }).fill("0.8");
  await page.getByRole("button", { name: "Laske", exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Sähkölaskennan tulos" }),
  ).toContainText(/5\s?542,56 W/);
  await page.getByLabel("Tehokerroin · 0–1", { exact: true }).fill("1.1");
  await page.getByRole("button", { name: "Laske", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("välillä 0–1");
  await page
    .getByRole("combobox", { name: "Laskenta", exact: true })
    .selectOption("ohm");
  await page.getByLabel("Jännite · V", { exact: true }).fill("24");
  await page.getByLabel("Resistanssi · Ω", { exact: true }).fill("12");
  await page.getByRole("button", { name: "Laske", exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Sähkölaskennan tulos" }),
  ).toContainText("48 W");
  await noOverflow(page);
});
test("pipe geometry converts flow without inferring a recommended pipe size", async ({
  page,
}) => {
  await page.goto("/#/pipe");
  await page
    .getByRole("textbox", { name: "Sisähalkaisija · mm", exact: true })
    .fill("20");
  await page
    .getByRole("textbox", { name: "Pituus · m", exact: true })
    .fill("10");
  await page
    .getByRole("textbox", { name: "Tilavuusvirta", exact: true })
    .fill("0.5");
  await page.getByRole("button", { name: "Laske", exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Putkilaskennan tulos" }),
  ).toContainText("3,14159 l");
  await page.getByText("Tallenna tai tulosta", { exact: true }).click();
  await page.getByRole("button", { name: "Tallenna", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Tallennettu", exact: true }),
  ).toBeDisabled();
  await noOverflow(page);
  const axe = await new AxeBuilder({ page })
    .include(".field-tools")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(axe.violations).toEqual([]);
});
test("checklist keeps observations after reload, exports them and requires deletion confirmation", async ({
  page,
}) => {
  await page.goto("/#/checklists");
  await page
    .getByRole("combobox", { name: "Raporttipohja", exact: true })
    .selectOption("evacuation");
  await page.getByRole("button", { name: "Luo raportti", exact: true }).click();
  await expect(
    page.getByLabel("Tyhjiöinnin kesto tavoitepaineeseen · min", {
      exact: true,
    }),
  ).toHaveCount(0);
  await page.getByLabel("Kohteen nimi", { exact: true }).fill("Testikohde");
  await page
    .getByRole("combobox", {
      name: "Tyhjiöpaineen yksikkö (absoluuttinen)",
      exact: true,
    })
    .selectOption("Pa");
  await page.getByLabel("Tavoitepaine", { exact: true }).fill("500");
  await page.getByLabel("Saavutettu paine", { exact: true }).fill("300");
  await page
    .getByLabel("Pitokokeen alkupaine", { exact: true })
    .fill("350");
  await page.getByLabel("Pitokokeen loppupaine", { exact: true }).fill("400");
  await page.getByLabel("Pitokokeen kesto · min", { exact: true }).fill("15");
  await page
    .getByLabel("Saavutettu tyhjiö ja mittauspaikka kirjattu", { exact: true })
    .check();
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const db = await new Promise<IDBDatabase>((resolve, reject) => {
          const r = indexedDB.open("phasekit");
          r.onsuccess = () => resolve(r.result);
          r.onerror = () => reject(r.error);
        });
        const state = await new Promise<{
          checklistDrafts?: { checkedIds: string[] }[];
        }>((resolve, reject) => {
          const r = db.transaction("user").objectStore("user").get("state");
          r.onsuccess = () => resolve(r.result);
          r.onerror = () => reject(r.error);
        });
        db.close();
        return (
          state?.checklistDrafts?.[0]?.checkedIds.includes("measurement") ??
          false
        );
      }),
    )
    .toBe(true);
  await page.reload();
  await expect(
    page.getByLabel("Saavutettu paine", {
      exact: true,
    }),
  ).toHaveValue("300");
  await expect(page.getByLabel("Tavoitepaine", { exact: true })).toHaveValue(
    "500",
  );
  await expect(
    page.getByLabel("Pitokokeen alkupaine", { exact: true }),
  ).toHaveValue("350");
  await expect(
    page.getByLabel("Pitokokeen loppupaine", { exact: true }),
  ).toHaveValue("400");
  await expect(
    page.getByLabel("Pitokokeen kesto · min", { exact: true }),
  ).toHaveValue("15");
  await page.goto("/#/reports");
  await page
    .locator(".field-report-link")
    .filter({ hasText: "Testikohde" })
    .click();
  await expect(page.getByLabel("Kohteen nimi", { exact: true })).toHaveValue(
    "Testikohde",
  );
  await expect(
    page.getByLabel("Saavutettu paine", {
      exact: true,
    }),
  ).toHaveValue("300");
  await expect(
    page.getByRole("combobox", {
      name: "Tyhjiöpaineen yksikkö (absoluuttinen)",
      exact: true,
    }),
  ).toHaveValue("Pa");
  await expect(
    page.getByLabel("Saavutettu tyhjiö ja mittauspaikka kirjattu", {
      exact: true,
    }),
  ).toBeChecked();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Vie tekstinä", exact: true }).click();
  expect((await download).suggestedFilename()).toMatch(
    /phasekit-evacuation.*\.txt/,
  );
  await noOverflow(page);
  const axe = await new AxeBuilder({ page })
    .include(".field-tools")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(axe.violations).toEqual([]);
  await page.screenshot({
    path: test.info().outputPath("checklist.png"),
    fullPage: true,
  });
  await page
    .getByRole("button", { name: "Poista raportti", exact: true })
    .click();
  await page.getByRole("button", { name: "Peruuta", exact: true }).click();
  await expect(page.getByLabel("Kohteen nimi", { exact: true })).toHaveValue(
    "Testikohde",
  );
  await page
    .getByRole("button", { name: "Poista raportti", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Vahvista poisto", exact: true })
    .click();
  await expect(page.getByLabel("Kohteen nimi", { exact: true })).toHaveCount(0);
});

test("retrofit keeps valve suitability separate from capacity and clears obsolete adjustments", async ({
  page,
}) => {
  await page.goto("/#/tools");
  await page.getByRole("button", { name: "Kylmäaineen vaihto" }).click();
  await expect(page).toHaveURL(/#\/retrofit$/);
  const valve = page.getByRole("combobox", {
    name: "Termostaattinen paisuntaventtiili",
  });
  const from = page.getByRole("combobox", { name: "Nykyinen aine" });
  const to = page.getByRole("combobox", { name: "Korvaava aine" });
  const result = page.getByRole("region", { name: "Venttiilin arvio" });
  const rows = result.locator("tbody tr");
  await expect(result).toContainText("Danfoss T2/TE2 · R404A → R452A");
  await expect(result).toContainText("1 kierros myötäpäivään");
  await expect(rows).toHaveText([
    /< −20\s°C.*Tarkista.*\+1 %/,
    /−20…0\s°C.*Hyvä.*\+3 %/,
    /> 0\s°C.*Hyvä.*\+5 %/,
  ]);
  await expect(result).toContainText(/3\s922 → 2\s139/);
  await valve.selectOption("TU");
  await expect(to).toHaveValue("r452a");
  await expect(result).toContainText("1,5 kierrosta myötäpäivään");
  await expect(rows.first()).toContainText(/Hyvä.*\+1 %/);
  await to.selectOption("r449a");
  await expect(result).toContainText("3 kierrosta myötäpäivään");
  await expect(rows.first()).toContainText(/Heikko.*\+34 %/);
  await from.selectOption("r134a");
  await expect(to).toHaveValue("");
  await expect(to.locator("option")).toHaveText(["Valitse", "R513A", "R450A"]);
  await expect(result).toHaveCount(0);
  await to.selectOption("r513a");
  await expect(result).toContainText("0,75 kierrosta vastapäivään");
  await expect(rows.first()).toContainText("−19 %");
  await valve.selectOption("T2/TE2");
  await expect(result).toContainText("Ei säätömuutosta");
  await expect(result).not.toContainText("vastapäivään");
  await page.getByText("Lähteet ja rajaukset", { exact: true }).click();
  await expect(
    page.getByRole("link", { name: /Danfoss Ref Tools/ }),
  ).toBeVisible();
  await noOverflow(page);
  const axe = await new AxeBuilder({ page })
    .include(".retrofit")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(axe.violations).toEqual([]);
});

test("retrofit respects the source refrigerant and never substitutes an unsupported selection", async ({
  page,
}) => {
  await page.goto("/#/refrigerants/r134a");
  await page.getByRole("button", { name: "Kylmäaineen vaihto" }).click();
  await expect(
    page.getByRole("combobox", { name: "Nykyinen aine" }),
  ).toHaveValue("r134a");
  await expect(page.locator(".retrofit table")).toHaveCount(0);
  await page.getByRole("button", { name: "Takaisin", exact: true }).click();
  await expect(page).toHaveURL(/#\/refrigerants\/r134a$/);
  await page.goto("/#/retrofit/r290");
  await expect(
    page.getByRole("combobox", { name: "Korvaava aine" }),
  ).toBeDisabled();
  await expect(page.locator(".retrofit table")).toHaveCount(0);
  await expect(page.locator(".retrofit")).toContainText(
    "ei ole tarkistettuja vaihtotietoja",
  );
});

test("retrofit separates incompatible valves, conditional ranges and unavailable pairs", async ({
  page,
}) => {
  await page.goto("/#/retrofit");
  const valve = page.getByRole("combobox", {
    name: "Termostaattinen paisuntaventtiili",
  });
  const from = page.getByRole("combobox", { name: "Nykyinen aine" });
  const to = page.getByRole("combobox", { name: "Korvaava aine" });
  const result = page.getByRole("region", { name: "Venttiilin arvio" });
  await to.selectOption("r448a");
  await valve.selectOption("TE 5");
  await expect(result).toContainText("Venttiili ei sovellu");
  await expect(result.locator(".retrofit-turn")).toHaveCount(0);
  await expect(result).not.toContainText("Ei säätömuutosta");
  await expect(result.locator("tbody tr")).toHaveText([
    /Heikko.*\+36 %/,
    /Heikko.*\+37 %/,
    /Heikko.*\+35 %/,
  ]);
  await valve.selectOption("TE 12/TE 20");
  await to.selectOption("r407h");
  await expect(result).toContainText("8 kierrosta myötäpäivään");
  await expect(result).toContainText("Heikko sopivuus · −20…0 °C, > 0 °C");
  await expect(result).toContainText("Tarkista sopivuus · < −20 °C");
  await valve.selectOption("TU");
  await expect(to).toHaveValue("");
  await expect(result).toHaveCount(0);
  await valve.selectOption("TE 12/TE 20");
  await expect(to).toHaveValue("");
  await from.selectOption("r22");
  await to.selectOption("r417c");
  await expect(result).toContainText("Venttiili ei sovellu");
  await expect(result).toContainText("Vertailukelpoisia GWP-arvoja ei ole");
  await from.selectOption("r407c");
  await to.selectOption("r448a");
  await expect(result).toContainText("2 kierrosta vastapäivään");
  await noOverflow(page);
});
