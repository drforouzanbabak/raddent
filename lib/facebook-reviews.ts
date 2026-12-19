// Snapshot of the reviews on https://www.facebook.com/FogorvosDentist/reviews.
// Rendered on /reviews (and in its JSON-LD) so the text lives on our own
// domain for SEO. Update by hand from time to time: paste new reviews at the
// top, newest first, in the reviewer's original wording.

export type FacebookReview = {
  name: string;
  text: string;
  /** Language the review was written in. Defaults to Hungarian. */
  lang?: "hu" | "en";
};

// Facebook shows this on the page header ("100% recommend (N reviews)").
export const FACEBOOK_REVIEW_COUNT = 36;

export const FACEBOOK_REVIEWS_URL =
  "https://www.facebook.com/FogorvosDentist/reviews";

// Order as on Facebook (newest first). Snapshot taken 2026-12-19.
export const FACEBOOK_REVIEWS: FacebookReview[] = [
  {
    name: "Misinszky Noémi",
    text: "Türelmes, kedves, vidám orvos és asszisztens.",
  },
  {
    name: "Orsolya Kis",
    text: "Szívből ajánlom őket! Mint emberileg, mint szakmailag profi munkát végeznek!\nNagyon barátságos légkört alakítanak ki a pácinsekkel.\nA Doktor úr fantasztikusan jófej, - nagyszerű ember.\nEnikő, az asszisztens hölgy pedig egy csupa szív, csupa báj.\nMindig örömmel mentem a kezelésekre, - ha lehet ilyet mondani egy fogászatra, és mindig elégedetten távoztam onnan.",
  },
  {
    name: "Somogyi Zoltán És Márta",
    text: "Ajánlom meg vagyok ellégedve vele",
  },
  {
    name: "Balázs Katalin Bernadett",
    text: "Mindenkinek nagyon ajánlom Babak Doktor Urat!!!\nNagyon rettegtem a fogorvosoktól, sőt szó szerint rosszul voltam ha már a rendelő jellegzetes illatát megéreztem.\nDe nem úsztam meg, mert nem akartam hogy a lányom is féljen és Doktor Úr addig bátorított míg be ültem a székbe. Egy hosszú kezelés előtt álltam, rettegtem, de Doktor Úr mindig figyelmes volt velem, ha fájt megnyugtatott, addig pihentetett míg el nem zsibbadtam. Foghúzás után még egy fél óráig megfigyelés alatt tartott, hogy minden rendben legyen. Sőt otthonról is ha valami aggasztott facebook üzenetben mindig jó tanácsokkal, nyugtató szavakkal látott el. Mióta vele találkoztam, soha nem félek a székébe ülni, sőt megmondtam mindegy hol rendel csak hozzá megyek. Megváltoztatta az életemet, szülés után teljesen tönkre mentek a fogaim, de Doktor Úrnak köszönhetően bármikor, takarás nélkül, büszkén mosolyoghatok.\nKöszönöm, Örökké hálás leszek Dr Forozuan Babak Doktor Úrnak!",
  },
  {
    name: "Bence Kulifay",
    text: "Kiemelkedően profi és kedves Doktor Úr és Asszisztens. Nyugodt szívvel ajánlom mindenkinek!\nKöszönöm az eddigi munkájukat.",
  },
  {
    name: "Milad Seifi",
    text: "Highly recommended if you are looking for an expert and sympathy Dentist",
    lang: "en",
  },
  {
    name: "Erzsébet Muth",
    text: "Ilyen szintű emberséges hozzáállással még nem találkoztam az egészségügyben. Figyelmesek, kedvesek empatikusak. Köszönet a doktor úrnak és a fantasztikus asszisztens hölgynek!",
  },
  {
    name: "Ferenczi Ildikó",
    text: "Babak egy régóta húzódó problémát segített megoldani. Hosszú ideje nem tudtam egy meleg levest vagy egy hideg italt elfogyasztani fájdalom nélkül. Sikerült olyan megoldást találnia, ami a korábbi fogászati kezeleseimen nem merült fel, így végre èlvezettel ihatok, ehetek. Apróságnak tűnhet, mégis az élet apró örömeihez tesz hozzá nap mint nap. Köszönöm:) Az asszisztensei is nagyon kedvesek, a doktor úrral együtt jó csapatot alkotnak, a \"műfajból\" adódó feszültségeket, szorongasokat pedig humorral oldják fel:)",
  },
  {
    name: "Annamária Pál-Kovács",
    text: "Egy fogászat ahova mosolyogva mész be, és ahonnan mosolyogva jössz ki\nVégtelen hálám a Doktor Ùrnak és a hölgyeknek.\nKöszönöm!",
  },
  {
    name: "Pal-Kovacs Nora",
    text: "A doktor ur es az asszisztens lany a ket legjobb szakember, es a ket legkedvesebb ember akit ismerek.\nKoszonom",
  },
  {
    name: "József Kristóf",
    text: "Nagyon kedves és empatikus orvos. Jó a légkör, szuper a csapat!",
  },
  {
    name: "Zoltán Toldi",
    text: "Nagyon kedves figyelmes precíz profi a Doktorúr és asszisztens mindenkinek nyugodt szívvel ajánlom",
  },
  {
    name: "Anna Tóth",
    text: "Nagyon kedves, türelmes és profi fogorvos. Egyet pislogtam és kint is volt a bölcsességfogam, mindenféle fájdalom nélkül. Köszönöm még egyszer!",
  },
  {
    name: "Péter Zsilka",
    text: "Most először jártam a Dr. Úrnál, végtelenül kedves, türelmes, precíz, és lelkiismeretes. Mindent szépen elmagyaráz, nyugtat, ha éppen arra van szükség. Nem távoztam még fogorvosi rendelőből mosolyogva, felszabadulva, egészen idáig. Nem találkoztam még hozzá hasonló fogorvossal, csak ajánlani tudom.",
  },
  {
    name: "Ildikó Mizsei",
    text: "Masodik alkalommal voltam a Dr Úrnál ,.- borzasztóan félve érkeztem ,- és foghúzás után mosolyogva távoztam ,..azt hiszem,hogy ez mindent ,,elárul.....\nkedves szimpatikus , lelkiismeretes ,segítőkész vidám Dr Urat ismertem meg személyében...Családias légkőr,hatalmas pozitív energiával Tündéri asszisztens kis Hölggyel....\nMindenkinek,csak ajánlani tudom..\naki eddig félt a fogorvostól vagy rossz tapasztalata volt - szívből ajánlom a Dr Urat és Kollégáit....\nnem fog csalódni......",
  },
  {
    name: "Waldvogel Vilmosné",
    text: "Nagyon kedves ,lelkiismeretes és alapos. Niki is egy tünemény,segítőkész. Csak ajánlani tudom .",
  },
  {
    name: "Zsuzsi Nagy",
    text: "kedves, türelmes, lelkiismeretes orvos, csak ajánlani tudom, a legjobb!",
  },
  {
    name: "Annamaria Urai",
    text: "Fantasztikus fogorvos és fantasztikus ember\nMindenkinek szívből ajánlom!!!",
  },
  {
    name: "Mercédesz Káplár",
    text: "Nagyon örülök ,hogy a Doktor úrra esett a vàlasztásom.\nNagyon rettegtem a fogorvosoktól de Doktor úrnál semmitől se kell félni!\nNagyon precíz,figyelmes nagyon kellemesen teltek a kezelések és a végeredmény magáért beszél\nMindenkinek ajánlom",
  },
  {
    name: "Lilla Csenki-Cseh",
    text: "Nagyon örülök, hogy a doktor úrra és a kollégáira esett a választásom\nTörődnek a beteg lelkével, gyönyörű munkát végez a doktor úr, és mindent megtettek azért, hogy minél előbb segítsenek nekem. Minden alkalommal nagyon jó hangulatban teltek a kezelések, és elégedetten távoztam. Szeretettel ajánlom őket!",
  },
  {
    name: "Judit Ender",
    text: "Nagyon szépen köszönöm Dr. Úr, hogy megúsztam egy foghúzást és helyette abból a csonkból varázsolt egy szép fogat nekem! Mindenkinek csak ajánlani tudom, aki jó fogorvost keres!",
  },
  {
    name: "Fekete-Lócskai Anita",
    text: "A legjobb fogorvos! Csak ajánlani tudom mindenkinek! Nagyon féltem a fájdalomtól, de ő mindig megnevetettet és ügyelt arra, hogy soha semmi ne fájjon. Folyamatosan viccelődik, mosolygós, jó kedvű, tele pozitív energiáival.\n\nBátran menjetek hozzá nem fogtok csalódni!",
  },
  {
    name: "Gabriella Ny",
    text: "Kedves, türelmes, lelkiismeretes és nagyon hozzáértő fogorvos\nnagyon alapos és fájdalommentes munkát végez, emellett pedig a jókedve is mindig töretlen.",
  },
  {
    name: "Rozgits Károly",
    text: "Köszönöm szépen a Doktor úrnak, hogy megmentette a fogalmat!",
  },
  {
    name: "Patkó-Boncidai Csilla",
    text: "Azt hiszem nincs még egy ember rajtam kívül aki annyira retteg a fogorvosoktól mint én. Sajnos nagyon sok rossz tapasztalatom van, azaz már csak volt\nMivel a Doktor úr eloszlatta minden félelmem, vissza adta a fogorvosokban vetett hitemet\nA fogkezelés során folyamat tájékoztatott hogy milyen folyamat következik, és próbált megnyugtatni\n\nMindenkinek jó szívvel ajánlom Dr Forouzan Babak-ot aki amellett hogy nagyon jó fogorvos, emberségből is jeles\nKöszönöm Doktor Úr",
  },
  {
    name: "Parancsné Venczl Melinda",
    text: "Szívből ajánlom a Doktor úrat mindenkinek, akik eddig rossz tapasztalatok miatt rettegtek a fogorvosoktól és fogászati kezelésektől.\nNagyon kedves, empatikus, a munkáját pedig profin és fájdalommentesen végzi.",
  },
  {
    name: "Vali Mórocz",
    text: "Kedves Doktor Úr!\nNagyon örülök, hogy az Ön személyében egy kedves, lelkiismeretes orvost ismerhettem meg.ORVOSKÉNT és EMBERILEG is KIVÁLÓ! Jó döntés volt Önhöz fordulni ,ezúton is köszönöm lelkiismeretes munkáját.",
  },
  {
    name: "Pataki Gyöngyi",
    text: "Nagyon elégedett vagyok a fogászattal. Fájdalom mentes, körültekintő munkát végeznek.\nA Dr Ur nagyon kedves és profi.",
  },
  {
    name: "Mária Gaál",
    text: "Kedves Doktor úr!\nKöszönöm szépen, hogy ilyen csodálatos fogakat varázsolt nekem. Azóta újra merek mosolyogni. Mindenkinek merem ajánlani, mert nagyon jó szakember. Nincs nála lehetetlen és szívvel-lélekkel dolgozik.",
  },
  {
    name: "Rutkai Krisztina",
    text: "Kedves Doktor Úr !\nKöszönöm h elfeledtette velem a fogászattol való félelmemet.Nagyon türelmes,és a legkedvedvesebb fogorvos,és nagyon jó szakember akivel eddig találkoztam.Örülök h RÁ találtam és Hálás vagyok neki, h végre merek mosolyogni a szép új fogaimmal\nSzìvből ajánlom mindenkinek",
  },
  {
    name: "Martin Sklarz",
    text: "Great dentist, very profesional, look no farther this is the dentist you are looking for! thanks for your great job Babak Forouzan",
    lang: "en",
  },
  {
    name: "Bahare Shn",
    text: "Dr. Babak is a professional dentist. I had a great, smooth experience in his clinic. Also, he and his assistant were very welcoming and friendly.",
    lang: "en",
  },
  {
    name: "Kiss Zoltán",
    text: "Aggódtam, hogy elvesztem a fogam, amelyből kiesett a tömés. Azonban a doktor úr épített helyette egy új fogat. Köszönöm!",
  },
  {
    name: "Marian Polivcsák",
    text: "Nagyon kedves! Jó fogorvos!",
  },
  {
    name: "Edina Tóthné Balogh",
    text: "Dr. Babak Forouzan végtelenül kedves, körültekintő ,jó szakember. Hálás vagyok neki",
  },
  {
    name: "Péter Handli",
    text: "Kedves Doktor Úr! Köszönöm hogy elfeledtette velem a fogaszattól való félelmeket! Csak ajánlani tudom mindenkinek a Doktor Urat!",
  },
];
