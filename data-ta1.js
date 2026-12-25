/* Teks Lesen & Hören A1 (buatan sendiri). ev = kalimat bukti untuk tombol "Zeig im Text". */
D.ta1 = {
lesen:[
{id:'l1',t:'Eine E-Mail von Mia',typ:'E-Mail',x:`Hallo Rina,
wie geht es dir? Ich bin jetzt in Hamburg. Meine Wohnung ist klein, aber schön. Sie hat einen Balkon. Am Samstag mache ich eine Party. Kommst du? Die Party beginnt um 19 Uhr. Bring bitte einen Salat mit!
Viele Grüße
Mia`,qs:[{k:'rf',q:'Mia wohnt in Hamburg.',a:true,ev:'Ich bin jetzt in Hamburg.'},{k:'rf',q:'Die Wohnung hat einen Garten.',a:false,ev:'Sie hat einen Balkon.',ex:'Balkon, nicht Garten.'},{k:'rf',q:'Die Party ist am Sonntag.',a:false,ev:'Am Samstag mache ich eine Party.'},{k:'mc',q:'Was soll Rina mitbringen?',o:['einen Salat','einen Kuchen','Getränke'],a:0,ev:'Bring bitte einen Salat mit!'}]},
{id:'l2',t:'Kleinanzeigen',typ:'Anzeige',x:`A) Verkaufe Fahrrad, blau, 2 Jahre alt. Nur 90 €. Tel. 0171 223 45 67, ab 18 Uhr.
B) Suche Zimmer in Leipzig, ab 1. Mai, max. 350 € warm. Studentin, ruhig, keine Haustiere.
C) Deutschkurs A1 am Abend! Montag und Mittwoch, 18–20 Uhr. Volkshochschule, Raum 12.`,qs:[{k:'rf',q:'Das Fahrrad kostet 90 Euro.',a:true,ev:'Nur 90 €.'},{k:'rf',q:'Man soll am Vormittag anrufen.',a:false,ev:'ab 18 Uhr',ex:'Ab 18 Uhr = am Abend.'},{k:'rf',q:'Die Studentin hat einen Hund.',a:false,ev:'keine Haustiere',ex:'Keine Haustiere.'},{k:'mc',q:'Wann ist der Deutschkurs?',o:['Montag und Mittwoch','Dienstag und Donnerstag','jeden Tag'],a:0,ev:'Montag und Mittwoch'}]},
{id:'l3',t:'Am Eingang der Praxis',typ:'Schild',x:`Praxis Dr. Weber – Allgemeinmedizin
Sprechzeiten: Mo–Fr 8–12 Uhr, Di und Do auch 15–18 Uhr.
Mittwochnachmittag geschlossen.
Bitte bringen Sie Ihre Versichertenkarte mit.
Termine nur am Telefon: 0761 33 44 55.`,qs:[{k:'rf',q:'Die Praxis ist am Dienstagnachmittag offen.',a:true,ev:'Di und Do auch 15–18 Uhr.'},{k:'rf',q:'Am Mittwochnachmittag kann man zum Arzt gehen.',a:false,ev:'Mittwochnachmittag geschlossen.'},{k:'rf',q:'Man kann online einen Termin machen.',a:false,ev:'Termine nur am Telefon',ex:'Nur am Telefon.'},{k:'mc',q:'Was muss man mitbringen?',o:['die Versichertenkarte','den Pass','Geld'],a:0,ev:'Bitte bringen Sie Ihre Versichertenkarte mit.'}]},
{id:'l4',t:'Café Linde – Speisekarte',typ:'Speisekarte',x:`Frühstück (bis 11 Uhr)
Brötchen mit Butter und Marmelade – 3,20 €
Müsli mit Obst – 4,50 €
Getränke
Kaffee – 2,40 € · Tee – 2,10 € · Orangensaft – 3,00 €
Mittagstisch (12–14 Uhr)
Gemüsesuppe – 5,90 € · Nudeln mit Tomatensoße – 7,50 €`,qs:[{k:'mc',q:'Was kostet ein Tee?',o:['2,10 €','2,40 €','3,00 €'],a:0,ev:'Tee – 2,10 €'},{k:'rf',q:'Man kann um 13 Uhr Suppe essen.',a:true,ev:'Mittagstisch (12–14 Uhr)'},{k:'rf',q:'Frühstück gibt es den ganzen Tag.',a:false,ev:'Frühstück (bis 11 Uhr)'},{k:'mc',q:'Was gibt es mit Obst?',o:['Müsli','Brötchen','Nudeln'],a:0,ev:'Müsli mit Obst'}]},
{id:'l5',t:'Fahrplan Bus 7',typ:'Fahrplan',x:`Linie 7: Bahnhof → Uni → Zoo
Montag bis Freitag: alle 15 Minuten, 6:00–20:00 Uhr
Samstag: alle 30 Minuten, 8:00–18:00 Uhr
Sonntag: kein Busverkehr
Achtung: Haltestelle „Markt“ wegen Bauarbeiten bis 30. Juni geschlossen.`,qs:[{k:'rf',q:'Am Sonntag fährt der Bus 7 nicht.',a:true,ev:'Sonntag: kein Busverkehr'},{k:'rf',q:'Am Samstag fährt der Bus alle 15 Minuten.',a:false,ev:'Samstag: alle 30 Minuten',ex:'Samstag: alle 30 Minuten.'},{k:'rf',q:'Der Bus hält im Juni am Markt.',a:false,ev:'Haltestelle „Markt“ wegen Bauarbeiten bis 30. Juni geschlossen.'},{k:'mc',q:'Wohin fährt der Bus?',o:['zum Zoo','zum Flughafen','zum Markt'],a:0,ev:'Bahnhof → Uni → Zoo'}]},
{id:'l6',t:'Nachricht von Jonas',typ:'Nachricht',x:`Hi Fritzi! Sorry, ich kann heute nicht ins Kino. Ich muss bis 20 Uhr arbeiten. Gehen wir morgen? Der Film läuft auch um 21 Uhr. Ich kaufe die Karten. Ruf mich an! Jonas`,qs:[{k:'rf',q:'Jonas geht heute ins Kino.',a:false,ev:'ich kann heute nicht ins Kino.'},{k:'rf',q:'Jonas arbeitet heute lange.',a:true,ev:'Ich muss bis 20 Uhr arbeiten.'},{k:'mc',q:'Wer kauft die Karten?',o:['Jonas','Fritzi','beide zusammen'],a:0,ev:'Ich kaufe die Karten.'},{k:'mc',q:'Was soll Fritzi machen?',o:['Jonas anrufen','Karten kaufen','arbeiten'],a:0,ev:'Ruf mich an!'}]}
],
hoeren:[
{id:'h1',t:'Ansage in der Arztpraxis',typ:'Telefonansage',cast:{Ansage:['f',1]},s:`Ansage: Guten Tag, hier ist die Praxis Doktor Weber. Wir sind leider nicht da. Unsere Sprechzeiten sind Montag bis Freitag von acht bis zwölf Uhr. Am Dienstag und Donnerstag auch von fünfzehn bis achtzehn Uhr. In einem Notfall rufen Sie bitte die Nummer eins eins zwei an.`,qs:[{k:'mc',q:'Wann ist die Praxis am Montag offen?',o:['8–12 Uhr','15–18 Uhr','8–18 Uhr'],a:0,ev:'Montag bis Freitag von acht bis zwölf Uhr'},{k:'rf',q:'Am Donnerstagnachmittag ist die Praxis offen.',a:true,ev:'Am Dienstag und Donnerstag auch von fünfzehn bis achtzehn Uhr.'},{k:'mc',q:'Welche Nummer ruft man im Notfall an?',o:['112','110','122'],a:0,ev:'Nummer eins eins zwei'}]},
{id:'h2',t:'Durchsage am Bahnhof',typ:'Durchsage',cast:{Durchsage:['m',1]},s:`Durchsage: Achtung an Gleis drei. Der Regionalexpress nach Freiburg fährt heute nicht von Gleis drei, sondern von Gleis fünf ab. Abfahrt neun Uhr zwanzig. Wir wünschen eine gute Fahrt.`,qs:[{k:'mc',q:'Von welchem Gleis fährt der Zug ab?',o:['Gleis 5','Gleis 3','Gleis 9'],a:0,ev:'nicht von Gleis drei, sondern von Gleis fünf ab',ex:'Nach „sondern“ kommt die richtige Information.'},{k:'mc',q:'Wann fährt der Zug?',o:['9:20 Uhr','9:02 Uhr','10:20 Uhr'],a:0,ev:'Abfahrt neun Uhr zwanzig.'},{k:'mc',q:'Wohin fährt der Zug?',o:['nach Freiburg','nach Frankfurt','nach Hamburg'],a:0,ev:'Der Regionalexpress nach Freiburg'}]},
{id:'h3',t:'Im Café',typ:'Gespräch',cast:{Kellnerin:['f',1.05],Fritzi:['f',1.25]},s:`Kellnerin: Guten Tag! Was möchten Sie trinken?
Fritzi: Einen Kaffee, bitte. Mit Milch.
Kellnerin: Gern. Und zu essen?
Fritzi: Haben Sie Kuchen?
Kellnerin: Ja, Apfelkuchen und Schokoladenkuchen.
Fritzi: Dann nehme ich den Apfelkuchen.
Kellnerin: Das macht zusammen sechs Euro vierzig.`,qs:[{k:'mc',q:'Was trinkt Fritzi?',o:['Kaffee mit Milch','Tee mit Milch','Kakao'],a:0,ev:'Einen Kaffee, bitte. Mit Milch.'},{k:'mc',q:'Welchen Kuchen nimmt Fritzi?',o:['Apfelkuchen','Schokoladenkuchen','keinen Kuchen'],a:0,ev:'Dann nehme ich den Apfelkuchen.'},{k:'mc',q:'Wie viel kostet alles?',o:['6,40 €','4,60 €','6,14 €'],a:0,ev:'sechs Euro vierzig'}]},
{id:'h4',t:'Durchsage im Supermarkt',typ:'Durchsage',cast:{Durchsage:['f',1]},s:`Durchsage: Liebe Kundinnen und Kunden! Heute im Angebot: ein Kilo Bananen für nur ein Euro neunundzwanzig. Und unsere Bäckerei hat frische Brötchen. Bitte beachten Sie: Heute schließen wir schon um achtzehn Uhr.`,qs:[{k:'mc',q:'Was kostet ein Kilo Bananen?',o:['1,29 €','1,92 €','2,19 €'],a:0,ev:'ein Euro neunundzwanzig'},{k:'rf',q:'Der Supermarkt schließt heute früher.',a:true,ev:'Heute schließen wir schon um achtzehn Uhr.'},{k:'mc',q:'Was ist frisch?',o:['Brötchen','Bananen','Milch'],a:0,ev:'frische Brötchen'}]},
{id:'h5',t:'Eine neue Wohnung',typ:'Gespräch',cast:{'Frau Dachs':['f',.85],Fritzi:['f',1.25]},s:`Frau Dachs: Hier ist die Küche. Und das ist Ihr Zimmer.
Fritzi: Oh, das Zimmer ist schön hell! Wie hoch ist die Miete?
Frau Dachs: Dreihundertzwanzig Euro im Monat.
Fritzi: Mit Heizung?
Frau Dachs: Ja, warm. Und bitte: Ab zweiundzwanzig Uhr ist Ruhe im Haus.
Fritzi: Kein Problem. Ich schlafe früh. Eichhörnchen sind Frühaufsteher!`,qs:[{k:'mc',q:'Wie hoch ist die Miete?',o:['320 €','230 €','302 €'],a:0,ev:'Dreihundertzwanzig Euro im Monat.'},{k:'rf',q:'Die Heizung kostet extra.',a:false,ev:'Ja, warm.',ex:'„warm“ = mit Heizung.'},{k:'mc',q:'Ab wann ist Ruhe im Haus?',o:['ab 22 Uhr','ab 20 Uhr','ab 23 Uhr'],a:0,ev:'Ab zweiundzwanzig Uhr ist Ruhe im Haus.'}]},
{id:'h6',t:'Nachricht auf der Mailbox',typ:'Telefonnachricht',cast:{Lotte:['f',1.1]},s:`Lotte: Hallo Fritzi, hier ist Lotte. Unser Treffen am Freitag geht leider nicht. Können wir uns am Samstag treffen? Vielleicht um halb drei im Park? Meine Nummer ist null eins sieben sechs, zwo drei, vier fünf, sechs sieben. Tschüss!`,qs:[{k:'mc',q:'Wann möchte Lotte Fritzi treffen?',o:['am Samstag','am Freitag','am Sonntag'],a:0,ev:'Können wir uns am Samstag treffen?'},{k:'mc',q:'Um wie viel Uhr?',o:['14:30 Uhr','15:30 Uhr','13:30 Uhr'],a:0,ev:'um halb drei',ex:'halb drei = 2:30 / 14:30.'},{k:'mc',q:'Wo treffen sie sich?',o:['im Park','im Café','am Bahnhof'],a:0,ev:'im Park'},{k:'mc',q:'Wie ist Lottes Nummer?',o:['0176 23 45 67','0167 23 45 67','0176 32 45 67'],a:0,ev:'null eins sieben sechs, zwo drei, vier fünf, sechs sieben'}]}
]};
/* Landeskunde (A1): kebiasaan di DACH, bahasa Jerman sederhana */
D.landes = [
{id:'lk1',t:'du oder Sie?',c:'hase',x:'Freunde und Familie sagen **du**. Fremde Erwachsene sagen **Sie**. Im Büro sagt man oft **Sie**. Manchmal sagt jemand: „Wir können uns duzen.“ Dann ist **du** okay.',h:'du untuk teman dan keluarga, Sie untuk orang dewasa yang belum akrab. Tunggu sampai ditawari "duzen". Di Austria dan Swiss aturannya mirip, di Swiss du sedikit lebih cepat dipakai.'},
{id:'lk2',t:'Pünktlichkeit',c:'uhr',x:'Ein Termin um 10 Uhr? Dann kommt man um 10 Uhr. Oder ein bisschen früher. Kommst du zu spät? Dann schreib eine kurze Nachricht.',h:'Tepat waktu itu penting di Jerman, Austria, dan Swiss, terutama untuk janji kerja dan dokter. Kalau terlambat, kabari lebih dulu.'},
{id:'lk3',t:'Müll trennen',c:'igel',x:'Papier kommt in die **blaue** Tonne. Plastik kommt in die **gelbe** Tonne oder den gelben Sack. Glas kommt in den Glascontainer. Der Rest kommt in die **schwarze** oder graue Tonne.',h:'Sampah dipilah: kertas (biru), plastik/kemasan (kuning), kaca (kontainer kaca sesuai warna), sisa (hitam/abu). Warna tong bisa sedikit berbeda antarkota.'},
{id:'lk4',t:'Pfand',c:"lupe",x:'Viele Flaschen haben **Pfand**. Du bezahlst zum Beispiel 25 Cent extra. Bringst du die Flasche zurück? Dann bekommst du das Geld zurück. Der Automat ist im Supermarkt.',h:'Pfand = uang jaminan botol. Di Jerman botol plastik sekali pakai biasanya 25 sen. Kembalikan botol ke mesin di supermarket, kamu dapat struk untuk dipotong dari belanjaan.'},
{id:'lk5',t:'Brotzeit',c:'brezel',x:'In Bayern sagt man **Brotzeit**. Das ist ein kleines Essen mit Brot, Käse, Wurst und Brezeln. Zum Abendessen essen viele Leute kalt: Brot mit Käse. Das heißt **Abendbrot**.',h:'Brotzeit (Bayern/Austria: Jause) = makan ringan dengan roti. Banyak keluarga Jerman makan malam dingin (Abendbrot): roti, keju, sosis.'},
{id:'lk6',t:'Sonntag ist Ruhetag',c:'schlafen',x:'Am Sonntag sind die meisten Geschäfte **geschlossen**. Man macht keinen Lärm. Bäckereien und Tankstellen sind oft offen. Kauf also am Samstag ein!',h:'Hari Minggu sebagian besar toko tutup (di Jerman dan Austria). Bäckerei, pom bensin, dan toko di stasiun sering buka. Hindari kegiatan berisik.'}
];
