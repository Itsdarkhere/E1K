# E1K verkkosivut

## Yhteydenottolomake

Lomake lähettää viestit osoitteeseen eemil.kortelainen@e1k.fi SendGridin kautta.
Vercelin Production-ympäristöön tarvitaan:

- `SENDGRID_API_KEY`: SendGridin API-avain, jolla on Mail Send -oikeus.
- `SENDGRID_FROM_EMAIL`: SendGridissä vahvistettu lähettäjäosoite. Jos asetusta ei ole, koodi käyttää aiempaa lähettäjäosoitetta.

Avaimen tai lähettäjäasetuksen muuttamisen jälkeen julkaise sivusto uudelleen.
Älä tallenna API-avainta tähän repositorioon.
Jos automaattinen lähetys ei onnistu, lomake tarjoaa asiakkaalle mahdollisuuden avata valmiiksi täytetty viesti omassa sähköpostisovelluksessaan.

## Tietoturvan käyttöönotto

- Vercel: käytä tuettua Node.js-versiota ja määritä Production-ympäristöön SendGridin rajattu Mail Send -avain sekä oma vahvistettu lähettäjä. Älä tallenna avaimia GitHubiin.
- Vercel Firewall: lisää hajautettu rate limit -sääntö POST /api/email -pyynnöille (esimerkiksi 5 pyyntöä/IP/minuutti; seuraa aluksi liikennettä). Koodin paikallinen vararajoitin ei yksin takaa hajautettua suojausta.
- Lomakkeessa on piilokenttä yksinkertaisten bottien torjuntaan sekä palvelimella syöte- ja kokorajat.
- Tarkista ennen tietosuojaselosteen julkaisua todelliset säilytysajat, henkilötietojen käsittelijöiden sopimukset ja kansainvälisten siirtojen suojatoimet; täydennä selostetta tarvittaessa.
- Suositus: ota käyttöön GitHubin, Vercelin, SendGridin, verkkotunnuspalvelun ja sähköpostin kaksivaiheinen tunnistautuminen, tarkista käyttöoikeudet ja kierrätä mahdollisesti aiemmin vuotaneet avaimet.
