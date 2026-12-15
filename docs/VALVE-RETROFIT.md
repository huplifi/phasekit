# Kylmäaineen vaihto

Asentaja haluaa tarkistaa, miten kylmäaineen vaihto vaikuttaisi nykyiseen termostaattiseen paisuntaventtiiliin. Työkalu löytyy Työkalut-valikosta sekä tuettujen lähtöaineiden tiedoista. Se toimii suomeksi ja englanniksi myös ilman verkkoyhteyttä sovelluksen latauduttua.

## Kattavuus

Kahdeksalla venttiilivalinnalla on kullakin 29 tarkistettua yhdistelmää. Valmistajan yhdistetty valinta TE 12_TE20 näkyy nimellä TE 12/TE 20. Ainepareja on yhteensä 31 ja korvaavia aineita 19. Mukana ovat vain PhaseKitin varmentamat A1 → A1 -parit. R410A:lle ei löytynyt tällä rajauksella vaihtoehtoja.

| Venttiili | Ohjeellinen säätö tai ei säätömuutosta | Ei suositella |
| --- | ---: | ---: |
| T2/TE2 | 26 | 3 |
| TU | 27 | 2 |
| TE 5 | 22 | 7 |
| TE 12/TE 20 | 26 | 3 |
| TE 55 | 22 | 7 |
| TGE 10 | 26 | 3 |
| TGE 20 | 26 | 3 |
| TGE 40 | 25 | 4 |
| Yhteensä | 200 | 32 |

Lähtöaineittain rivejä on R404A:lle 55, R134a:lle 16, R407C:lle 48 ja R22:lle 113. R22 on vain lähtöaine. Listalla voi olla myös aineita, joiden GWP on alkuperäistä suurempi. Mukanaolo ei ole suositus aineen valintaan.

## Käyttö

- Työkalu avautuu kuvien esimerkillä T2/TE2 ja R404A → R452A. Lähtöaineen vaihto tyhjentää korvaavan aineen ja tuloksen. Venttiilin vaihto säilyttää aineparin vain, jos uudelle yhdistelmälle on tarkistettu rivi. Muuten korvaava aine tyhjennetään. Tuntemattomalle yhdistelmälle ei anneta säätöä.
- Näytä venttiilin yleisarvio, tulistuksen ohjeellinen säätö sekä erikseen sopivuus ja venttiilin kapasiteetin muutos kullakin höyrystymislämpötilan alueella. Rajat −20 ja 0 °C kuuluvat keskialueeseen. Käytä tekstiä myös värien rinnalla. Rajoitus näkyy ennen säätöä.
- Näytä GWP₁₀₀-arvot PhaseKitin varmennetuista EU 2024/573 -tiedoista kokonaisluvuiksi pyöristettyinä. Jos samalla perusteella varmennettu arvo puuttuu jommaltakummalta, kerro vertailun puuttumisesta. GWP ei vaikuta venttiilin arvioon.

## Lähde ja rajat

Tiedot tarkistettu 15.12.2026 [Danfoss Ref Toolsin Low-GWP-työkalun](https://reftools.danfoss.com/en/tools/cooling/low-gwp/) näkyvistä tuloksista Celsius-asetuksella. [Valmistajan tulkintaohje](https://www.danfoss.com/en/service-and-support/downloads/dcs/low-gwp-tool/) erottaa venttiilin soveltuvuuden ja kapasiteettieron. Vihreä, keltainen ja punainen esitetään tässä sanoilla ”Hyvä”, ”Tarkista” ja ”Heikko”. Prosentti vertaa saman venttiilin kapasiteettia alkuperäiseen kylmäaineeseen. Se ei ennusta koneiston kylmätehon tai energiankulutuksen muutosta.

Valmistajan kielteinen yleisarvio ohittaa aluekohtaiset tulokset. Tällöin PhaseKit näyttää ”Venttiili ei sovellu” ja jättää säädön pois. Muissa tapauksissa arvio on ”Venttiili sopii varauksin”, jos yksikin alue vaatii tarkistuksen tai saa heikon arvion. Kaikki tällaiset alueet luetellaan ennen säätöä. Varmista soveltuvuus, suutin ja muu laitteisto valmistajalta sekä tulistus mittaamalla. Danfoss ei yleensä suosittele vaihtoa, jos höyrystymislämpötila vaihtelee. Työkalu ei ratkaise muutoksen sallittavuutta tai hyväksy koko järjestelmää.

## Hyväksymiskriteerit

- T2/TE2, R404A → R452A näyttää yhden kierroksen myötäpäivään. Alueet näyttävät järjestyksessä Tarkista +1 %, Hyvä +3 % ja Hyvä +5 %. TU vaihtaa säädöksi 1,5 kierrosta ja ensimmäisen alueen arvioksi Hyvä.
- R134a → R513A erottaa nollasäädön puuttuvasta tiedosta ja näyttää TU:lle 0,75 kierrosta vastapäivään. Negatiiviset prosentit säilyvät.
- TE 5, R404A → R448A näyttää kielteisen arvion ilman kierrosmäärää. TE 12/TE 20, R404A → R407H näyttää tarkistettavan ala-alueen ja kaksi heikkoa ylempää aluetta. Vaihto TU-malliin tyhjentää tämän parin.
- Varmista jokainen uusi yhdistelmä erikseen valmistajan työkalusta ennen lisäämistä. Tarkista yleisarvio, suunta, kierrosmäärä ja kaikki kolme alueparia. Älä johda puuttuvia tietoja toisesta venttiilistä tai GWP-arvosta.
