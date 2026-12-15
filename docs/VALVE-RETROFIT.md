# Kylmäaineen vaihto

Asentaja haluaa tarkistaa, miten kylmäaineen vaihto vaikuttaisi nykyiseen termostaattiseen paisuntaventtiiliin. Työkalu löytyy Työkalut-valikosta sekä tuettujen lähtöaineiden tiedoista. Se toimii suomeksi ja englanniksi myös ilman verkkoyhteyttä sovelluksen latauduttua.

## Ensimmäinen versio

- Valitse Danfossin venttiili (T2/TE2 tai TU), nykyinen aine ja korvaava aine. R404A:n vaihtoehdot ovat R452A, R448A ja R449A. R134a:n vaihtoehdot ovat R513A ja R450A. Kaikki kymmenen yhdistelmää ovat A1 → A1.
- Työkalu avautuu kuvien esimerkillä T2/TE2 ja R404A → R452A. Lähtöaineen vaihto tyhjentää korvaavan aineen ja tuloksen. Venttiilin vaihto säilyttää aineparin ja päivittää tuloksen heti. Tuntemattomalle yhdistelmälle ei anneta säätöä.
- Näytä venttiilin yleisarvio, tulistuksen ohjeellinen säätö sekä erikseen sopivuus ja venttiilin kapasiteetin muutos kullakin höyrystymislämpötilan alueella. Rajat −20 ja 0 °C kuuluvat keskialueeseen. Käytä tekstiä myös värien rinnalla. Rajoitus näkyy ennen säätöä.
- Näytä GWP₁₀₀-arvot PhaseKitin varmennetuista EU 2024/573 -tiedoista kokonaisluvuiksi pyöristettyinä. Ne eivät vaikuta venttiilin arvioon.

## Lähde ja rajat

Tiedot tarkistettu 15.12.2026 [Danfoss Ref Toolsin Low-GWP-työkalun](https://reftools.danfoss.com/en/tools/cooling/low-gwp/) näkyvistä tuloksista Celsius-asetuksella. [Valmistajan tulkintaohje](https://www.danfoss.com/en/service-and-support/downloads/dcs/low-gwp-tool/) erottaa venttiilin soveltuvuuden ja kapasiteettieron. Vihreä, keltainen ja punainen esitetään tässä sanoilla ”Hyvä”, ”Tarkista” ja ”Heikko”. Prosentti vertaa saman venttiilin kapasiteettia alkuperäiseen kylmäaineeseen. Se ei ennusta koneiston kylmätehon tai energiankulutuksen muutosta.

Kaikilla mukaan otetuilla riveillä valmistajan yleisarvio sallii venttiilin käytön. Jos yksikin alue vaatii tarkistuksen tai saa heikon arvion, PhaseKit näyttää otsikon ”Venttiili sopii varauksin”. Varmista soveltuvuus, suutin ja muu laitteisto valmistajalta sekä tulistus mittaamalla. Danfoss ei yleensä suosittele vaihtoa, jos höyrystymislämpötila vaihtelee. Työkalu ei ratkaise muutoksen sallittavuutta tai hyväksy koko järjestelmää.

## Hyväksymiskriteerit

- T2/TE2, R404A → R452A näyttää yhden kierroksen myötäpäivään. Alueet näyttävät järjestyksessä Tarkista +1 %, Hyvä +3 % ja Hyvä +5 %. TU vaihtaa säädöksi 1,5 kierrosta ja ensimmäisen alueen arvioksi Hyvä.
- R134a → R513A erottaa nollasäädön puuttuvasta tiedosta ja näyttää TU:lle 0,75 kierrosta vastapäivään. Negatiiviset prosentit säilyvät.
- Varmista jokainen uusi yhdistelmä erikseen valmistajan työkalusta ennen lisäämistä. Tarkista yleisarvio, suunta, kierrosmäärä ja kaikki kolme alueparia. Älä johda puuttuvia tietoja toisesta venttiilistä tai GWP-arvosta.
