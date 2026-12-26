/* Alfabet & cara baca. huruf | nama (id) | nama (en) | bunyi (id) | bunyi (en) | contoh | baca (id) | baca (en) | arti (id) | arti (en) */
D.abc = (function () {
  const R = s => s.trim().split('\n').map(l => { const p = l.split('|').map(x => x.trim()); return { l: p[0], n: [p[1], p[2]], s: [p[3], p[4]], w: p[5], r: [p[6], p[7]], m: [p[8], p[9]] } });
  return {
    L: R(`A|aa|ah|seperti a di „apa“|like a in „father“|der Apfel|AP-fel|AHP-fel|apel|apple
B|bee|bay|seperti b; di akhir kata jadi p|like b; at the end of a word like p|das Buch|buukh|bookh|buku|book
C|tsee|tsay|jarang sendiri; di kata serapan biasanya k|rare on its own; usually k in loan words|der Computer|kom-PYU-ter|kom-PYOO-ter|komputer|computer
D|dee|day|seperti d; di akhir kata jadi t|like d; at the end of a word like t|der Dank|dangk|dahnk|terima kasih|thanks
E|ee|ay|e panjang seperti „sate“; di akhir kata e lemah seperti „emas“|long: like ay without the glide; at the end of a word a weak uh|der Esel|EE-zel|AY-zel|keledai|donkey
F|èf|eff|seperti f|like f|der Fisch|fisy|fish|ikan|fish
G|gee|gay|seperti g di „gula“; di akhir kata jadi k|like g in „go“; at the end of a word like k|der Garten|GAR-ten|GAR-ten|kebun|garden
H|haa|hah|di awal kata seperti h; setelah vokal tidak dibaca|at the start like h; after a vowel silent|das Haus|haus|house|rumah|house
I|ii|ee|seperti i|short like i in „fish“, long like ee|die Insel|IN-zel|IN-zel|pulau|island
J|yot|yot|seperti y di „saya“|like y in „yes“|das Jahr|yaar|yar|tahun|year
K|kaa|kah|seperti k, dengan sedikit hembusan|like k in „kite“|der Käse|KÈÈ-ze|KEH-zuh|keju|cheese
L|èl|ell|seperti l|like l in „light“|die Lampe|LAM-pe|LAHM-puh|lampu|lamp
M|èm|emm|seperti m|like m|die Milch|milç|milç|susu|milk
N|èn|enn|seperti n|like n|die Nase|NAA-ze|NAH-zuh|hidung|nose
O|oo|oh|seperti o|like o in „hope“ without the glide; short as in „hot“|das Obst|oopst|ohpst|buah-buahan|fruit
P|pee|pay|seperti p, dengan sedikit hembusan|like p in „pen“|die Post|post|posst|pos|post
Q|kuu|koo|selalu qu, dibaca „kv“|always qu, said „kv“|die Quelle|KVÈ-le|KVELL-uh|sumber|source
R|èr|err|dari belakang tenggorokan; di akhir kata hampir seperti „a“|from the back of the throat; at the end almost like „ah“|das Rad|raat|raht|sepeda, roda|bike, wheel
S|ès|ess|sebelum vokal seperti z; selain itu s|before a vowel like z; otherwise s|die Sonne|ZO-ne|ZONN-uh|matahari|sun
T|tee|tay|seperti t, dengan sedikit hembusan|like t in „ten“|der Tisch|tisy|tish|meja|table
U|uu|oo|seperti u|like oo in „moon“; short as in „put“|die Uhr|uu-a|oo-uh|jam|clock
V|fau|fow (like „now“)|di kata asli Jerman f; di kata serapan v|in German words f; in loan words v|der Vogel|FOO-gel|FOH-gel|burung|bird
W|vee|vay|seperti v, bukan w Indonesia|like v, never English w|das Wasser|VA-sa|VAH-suh|air|water
X|iks|ix|ks|ks|das Taxi|TAK-si|TAHK-see|taksi|taxi
Y|ÜP-si-lon|UEP-see-lon|biasanya seperti ü; di akhir kata seperti i|usually like ü; at the end like ee|der Typ|tüp|tuep|tipe, cowok|type, guy
Z|tsèt|tsett|selalu „ts“|always „ts“|die Zeit|tsait|tsite|waktu|time`),
    U: R(`Ä|è|eh|seperti è di „bebek“; panjang atau pendek|like e in „bed“; long or short|die Äpfel (Pl.)|ÈP-fel|EPP-fel|apel (jamak)|apples
Ö|ö|er (lips round)|ucapkan „é“, lalu bulatkan bibir seperti „o“|say „ay“, then round your lips as for „oh“|schön|syöön|shern|indah|beautiful
Ü|ü|ue (lips round)|ucapkan „i“, lalu bulatkan bibir seperti „u“|say „ee“, then round your lips as for „oo“|müde|MÜÜ-de|MUE-duh|lelah|tired
ß|ès-TSÈT|ess-TSETT|s tajam; vokal di depannya panjang|a sharp s; the vowel before it is long|die Straße|SYTRAA-se|SHTRAH-suh|jalan|street`),
    K: R(`ei / ai|||ai|like „eye“|drei|drai|dry|tiga|three
ie|||i panjang|long ee|die Liebe|LII-be|LEE-buh|cinta|love
eu / äu|||oi|oy as in „boy“|heute|HOI-te|HOY-tuh|hari ini|today
au|||au seperti „pulau“, diucapkan jelas|ow as in „now“|das Auto|AU-to|OW-toh|mobil|car
aa / ee / oo|||vokal panjang|a long vowel|der Tee|tee|tay|teh|tea
ah / eh / oh …|||h tidak dibaca, vokalnya panjang|h is silent and the vowel is long|zehn|tseen|tsayn|sepuluh|ten
ch (ich)|||setelah e, i, ä, ö, ü, ei, eu, dan konsonan: desis lembut, posisi lidah seperti „y“ tapi berbisik (ditulis ç)|after e, i, ä, ö, ü, ei, eu and consonants: a soft hiss, like the h in „huge“ (written ç)|ich|iç|iç|saya|I
ch (ach)|||setelah a, o, u, au: „kh“ seperti di „akhir“|after a, o, u, au: a rough kh as in Scottish „loch“|acht|akht|ahkht|delapan|eight
chs|||ks|ks|sechs|zèks|zeks|enam|six
ck|||k; vokal di depannya pendek|k; the vowel before it is short|der Rucksack|RUK-zak|ROOK-zahk|ransel|backpack
sch|||sy|sh|die Schule|SYUU-le|SHOO-luh|sekolah|school
sp (awal kata / at the start)|||syp|shp|spielen|SYPII-len|SHPEE-len|bermain|to play
st (awal kata / at the start)|||syt|sht|der Stuhl|sytuul|shtool|kursi|chair
tsch|||c seperti „cuci“|ch as in „church“|tschüs|cüüs|chuess|dah!|bye
ng|||ng seperti „dengan“, tanpa g tambahan|ng as in „singer“|singen|ZI-ngen|ZING-en|bernyanyi|to sing
nk|||ngk|nk as in „bank“|danke|DANG-ke|DAHNG-kuh|terima kasih|thank you
pf|||p dan f diucapkan bersamaan|p and f together|das Pferd|pfèrt|pfairt|kuda|horse
ph|||f|f|das Alphabet|al-fa-BEET|ahl-fah-BAYT|alfabet|alphabet
qu|||kv|kv|bequem|be-KVEEM|buh-KVAYM|nyaman|comfortable
ss|||s tajam; vokal di depannya pendek|a sharp s; the vowel before it is short|essen|È-sen|ESS-en|makan|to eat
th|||t|t|das Theater|te-AA-ta|tay-AH-tuh|teater|theatre
tz|||ts; vokal di depannya pendek|ts; the vowel before it is short|die Katze|KA-tse|KAHT-suh|kucing|cat
dt|||t|t|die Stadt|sytat|shtaht|kota|city`),
    E: R(`-e|||e lemah seperti „emas“, tetap dibaca|a weak uh, never silent|die Blume|BLUU-me|BLOO-muh|bunga|flower
-er|||hampir seperti „a“|almost like uh|der Lehrer|LEE-ra|LAY-ruh|guru|teacher
-en|||e hampir hilang|the e almost disappears|kommen|KO-men|KOMM-en|datang|to come
-ig|||iç, seperti „ich“|iç, as in „ich“|richtig|RIÇ-tiç|RIÇ-tiç|benar|correct
-ung|||ung, tanpa g tambahan|oong, no extra g|die Wohnung|VOO-nung|VOH-noong|apartemen|flat
-tion|||tsi-OON, tekanan di sini|tsee-OHN, stressed here|die Information|in-for-ma-tsi-OON|in-for-mah-tsee-OHN|informasi|information
-d|||dibaca t|said as t|der Hund|hunt|hoont|anjing|dog
-b|||dibaca p|said as p|gelb|gèlp|gelp|kuning|yellow
-g|||dibaca k|said as k|der Tag|taak|tahk|hari|day`)
  };
})();
