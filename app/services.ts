export const services = [
  {
    "slug": "rakennusurakointi",
    "title": "Rakennusurakointi",
    "image": "12-min.jpg",
    "lead": "Rakennusurakointia rakennusliikkeille, yksityisille ja taloyhtiöille. Toteutamme sovitut rakennustyöt ammattitaidolla ja huolehdimme aikataulusta, työn laadusta sekä sujuvasta yhteistyöstä. Kokemuksemme ulottuu kerrostaloista ja suurista julkisista rakennushankkeista toimitilamuutoksiin, huoneistoremontteihin ja omakotitalojen rakentamiseen.",
    "tasks": [
      "Rakennus- ja korjaustyöt hankkeen tarpeiden mukaan.",
      "Työvaiheiden suunnittelu, aikataulutus ja kustannusten seuranta.",
      "Materiaalihankinnat ja urakoitsijoiden yhteensovittaminen.",
      "Mahdollisuus kilpailukykyisiin materiaalitoimituksiin kokonaisurakan yhteydessä.",
      "Laadukas toteutus ja selkeä yhteydenpito tilaajaan."
    ]
  },
  {
    "slug": "huoneistoremontit",
    "title": "Huoneistoremontit ja kylpyhuoneremontit",
    "image": "21-min.jpg",
    "lead": "Suunnitteletko huoneisto- tai kylpyhuoneremonttia? Kartoitamme tarpeesi, laskemme työn ja materiaalien kustannukset ja sovimme kanssasi budjetista ja aikataulusta. Voit luottaa siihen, että remonttisi etenee suunnitelmallisesti ilman turhaa stressiä.",
    "tasks": [
      "Huoneistojen ja kylpyhuoneiden remonttien suunnittelu ja toteutus sovitussa laajuudessa.",
      "Tarvittaessa apua arkkitehdin tai sisustussuunnittelijan löytämiseen.",
      "Kustannuslaskenta, budjetointi ja kilpailukykyiset materiaalihankinnat kokonaisurakkaan pitkäaikaisia tavarantoimittajasuhteita hyödyntäen.",
      "Ammattitaitoisten urakoitsijoiden kilpailutus, hankinta ja yhteensovittaminen.",
      "Yhteydenpito isännöitsijään, taloyhtiöön ja tarvittaessa rakennusvalvontaan.",
      "Aikataulun, laadun ja kustannusten seuranta, säännöllinen tiedottaminen ja lisätöistä sopiminen ennen toteutusta."
    ]
  },
  {
    "slug": "tyonjohto",
    "title": "Rakennusmestari- ja työnjohtopalvelut",
    "image": "IMG_0932.webp",
    "lead": "Tarjoamme rakennusmestari- ja työnjohtopalveluita rakennusliikkeille, taloyhtiöille ja yksityisille. Johdamme työmaan arkea, yhteensovitamme työvaiheet ja huolehdimme sovitusta laadusta ja aikataulusta. Työnjohtokokemuksemme perustuu käytännön rakennustöihin ja urakointiin yli 300 rakennuskohteessa.",
    "tasks": [
      "Työmaan johtaminen ja tuotannonohjaus.",
      "Työn laadun ja työturvallisuuden valvonta.",
      "Rakennustöiden dokumentointi ja havaittujen puutteiden seuranta.",
      "Vastaavan työnjohtajan tehtävät hankekohtaisesti kelpoisuusvaatimusten ja tarvittaessa rakennusvalvonnan hyväksynnän perusteella."
    ]
  },
  {
    "slug": "projektinjohto",
    "title": "Rakennusprojektin hallinta",
    "image": "IMG_2753.webp",
    "lead": "Johdamme rakennusprojektia kokonaisuutena suunnittelusta valmiiseen lopputulokseen. Selvitämme työn ja materiaalien kustannukset huolellisesti, kilpailutamme urakoitsijat ja seuraamme budjettia, aikataulua sekä laatua. Projektinhallinnan osaamisemme on syntynyt omakohtaisesta kokemuksesta työmailla ja urakoinnissa.",
    "tasks": [
      "Hankkeen kokonaisuuden ja tavoitteiden kartoitus sekä kustannuslaskenta.",
      "Tarkka budjetointi: materiaalien, työn ja hankintojen kustannukset.",
      "Materiaalihankintojen suunnittelu ja tarvittaessa sopivan arkkitehdin tai sisustussuunnittelijan etsiminen.",
      "Urakoitsijoiden kilpailutus, valinta ja töiden yhteensovittaminen.",
      "Aikataulun, kustannusten ja laadun seuranta sekä säännöllinen raportointi asiakkaalle."
    ]
  },
  {
    "slug": "betonielementtitoimittajat",
    "title": "Palvelut betonielementtitoimittajille",
    "image": "7-min.jpg",
    "lead": "Johdamme elementtikorjauksia toimittajan puolesta. Työmaa, toimittaja ja korjausurakoitsijat saavat yhteisen suunnitelman ja ajantasaisen tiedon työn etenemisestä.",
    "tasks": [
      "Korjaustarpeiden kartoitus ja korjaustöiden suunnittelu.",
      "Korjaustöiden aikataulutus ja etenemisen seuranta.",
      "Korjausurakoitsijoiden hankinta ja kilpailuttaminen.",
      "Yhteydenpito osapuoliin ja valmiiden töiden tarkastaminen tilaajan kanssa."
    ]
  }
];

// Elementtitoimittajien palvelusivu säilyy erikoispalveluna myös vanhoille linkeille.
export const featuredServices = services.filter((service) => service.slug !== "betonielementtitoimittajat");
