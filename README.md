# E1K verkkosivut

## Yhteydenottolomake

Lomake lähettää viestit osoitteeseen eemil.kortelainen@e1k.fi SendGridin kautta.
Vercelin Production-ympäristöön tarvitaan:

- `SENDGRID_API_KEY`: SendGridin API-avain, jolla on Mail Send -oikeus.
- `SENDGRID_FROM_EMAIL`: SendGridissä vahvistettu lähettäjäosoite. Jos asetusta ei ole, koodi käyttää aiempaa lähettäjäosoitetta.

Avaimen tai lähettäjäasetuksen muuttamisen jälkeen julkaise sivusto uudelleen.
Älä tallenna API-avainta tähän repositorioon.
Jos automaattinen lähetys ei onnistu, lomake tarjoaa asiakkaalle mahdollisuuden avata valmiiksi täytetty viesti omassa sähköpostisovelluksessaan.
