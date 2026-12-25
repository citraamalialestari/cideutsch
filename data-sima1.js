/* Simulasi A1 – 3 paket orisinal, mengikuti STRUKTUR Goethe-Zertifikat A1: Start Deutsch 1 (bukan soal resmi).
   H1 [naskah, pertanyaan, opsi, kunci, bukti] (diputar 2x) · H2 [naskah, pernyataan, benar?, bukti] (1x) · H3 sama seperti H1 (2x)
   L1 teks + pernyataan R/F · L2 [situasi, iklan a, iklan b, kunci 0/1] · L3 [tanda, pernyataan, benar?, bukti] */
D.sima1 = [
{id:'a1p1',t:'Paket 1',cast:{Frau:['f',1],Mann:['m',1],Ansage:['f',1.05],Durchsage:['m',1.05]},
H1:[
['Frau: Entschuldigung, wann fährt der nächste Bus zum Bahnhof?\nMann: Um zehn nach acht.\nFrau: Also um acht Uhr zehn. Danke!','Wann fährt der Bus?',['8:10 Uhr','8:20 Uhr','8:50 Uhr'],0,'Um zehn nach acht.'],
['Mann: Was möchten Sie?\nFrau: Ich nehme zwei Brötchen und ein Stück Kuchen.\nMann: Gern. Sonst noch etwas?\nFrau: Nein, danke.','Was kauft die Frau?',['zwei Brötchen und Kuchen','ein Brot und Kuchen','zwei Brötchen und Käse'],0,'zwei Brötchen und ein Stück Kuchen'],
['Frau: Wie ist Ihre Telefonnummer?\nMann: Null drei null, vier vier, sechs zwo, acht eins.','Welche Nummer ist richtig?',['030 44 62 81','030 44 26 81','030 44 62 18'],0,'Null drei null, vier vier, sechs zwo, acht eins.'],
['Mann: Wo ist hier die Toilette?\nFrau: Im ersten Stock, rechts neben dem Aufzug.','Wo ist die Toilette?',['im 1. Stock rechts','im Erdgeschoss links','im 2. Stock rechts'],0,'Im ersten Stock, rechts neben dem Aufzug.'],
['Frau: Kommst du am Freitag zu meiner Party?\nMann: Am Freitag muss ich arbeiten. Aber am Samstag habe ich Zeit.\nFrau: Die Party ist am Samstag!\nMann: Super, dann komme ich.','Wann ist die Party?',['am Samstag','am Freitag','am Sonntag'],0,'Die Party ist am Samstag!'],
['Mann: Was kostet die Jacke?\nFrau: Sie kostet neunundfünfzig Euro. Heute zwanzig Prozent billiger.','Was kostet die Jacke ohne Rabatt?',['59 €','95 €','20 €'],0,'neunundfünfzig Euro']],
H2:[
['Durchsage: Achtung, Fahrgäste nach München: Der ICE hat heute circa fünfzehn Minuten Verspätung.','Der Zug nach München ist pünktlich.',false,'circa fünfzehn Minuten Verspätung'],
['Durchsage: Liebe Kunden, unser Supermarkt schließt in zehn Minuten. Bitte kommen Sie zur Kasse.','Der Supermarkt schließt bald.',true,'unser Supermarkt schließt in zehn Minuten'],
['Durchsage: Der Flug LH vier null fünf nach Wien startet heute von Ausgang B zwölf.','Der Flug nach Wien startet von Ausgang B 12.',true,'von Ausgang B zwölf'],
['Durchsage: Die Linie vier fährt heute nicht zum Zoo. Bitte nehmen Sie die Linie sechs.','Die Linie 4 fährt heute zum Zoo.',false,'Die Linie vier fährt heute nicht zum Zoo.']],
H3:[
['Ansage: Hallo Sara, hier ist Paul. Ich komme heute später. Ich bin erst um sieben Uhr zu Hause.','Wann ist Paul zu Hause?',['um 19 Uhr','um 17 Uhr','um 7:30 Uhr'],0,'erst um sieben Uhr zu Hause'],
['Ansage: Guten Tag, hier ist die Praxis Dr. Klein. Ihr Termin am Dienstag geht leider nicht. Kommen Sie bitte am Mittwoch um neun Uhr.','Wann ist der neue Termin?',['Mittwoch, 9 Uhr','Dienstag, 9 Uhr','Mittwoch, 10 Uhr'],0,'Kommen Sie bitte am Mittwoch um neun Uhr.'],
['Ansage: Hallo, hier ist Mama. Kannst du bitte Milch und Eier mitbringen? Brot haben wir noch.','Was soll man mitbringen?',['Milch und Eier','Brot und Milch','Eier und Brot'],0,'Milch und Eier mitbringen'],
['Ansage: Hi, hier ist Tim. Wir treffen uns nicht am Kino, sondern am Café Mozart. Bis gleich!','Wo ist das Treffen?',['am Café Mozart','am Kino','am Bahnhof'],0,'sondern am Café Mozart'],
['Ansage: Guten Tag, hier ist das Reisebüro Sonne. Ihre Tickets nach Rom sind da. Sie kosten zusammen dreihundertvierzig Euro.','Was kosten die Tickets?',['340 €','430 €','314 €'],0,'dreihundertvierzig Euro']],
L1:[
{x:'Liebe Anna,\nich bin jetzt in Wien. Das Hotel ist schön, aber das Zimmer ist klein. Heute besuche ich ein Museum. Morgen fahre ich mit dem Schiff auf der Donau. Am Sonntag komme ich zurück.\nLiebe Grüße, Lea',st:[['Lea ist in Wien.',true,'ich bin jetzt in Wien.'],['Das Zimmer ist groß.',false,'das Zimmer ist klein.'],['Lea kommt am Sonntag zurück.',true,'Am Sonntag komme ich zurück.']]},
{x:'Hallo Tom, ich kann heute nicht zum Fußball kommen. Ich bin krank und muss zum Arzt. Kannst du dem Trainer Bescheid sagen? Danke! Ben',st:[['Ben spielt heute Fußball.',false,'ich kann heute nicht zum Fußball kommen.'],['Tom soll mit dem Trainer sprechen.',true,'Kannst du dem Trainer Bescheid sagen?']]}],
L2:[
['Sie möchten am Sonntag frühstücken.','Café Morgenrot: Frühstück Mo–Fr 7–11 Uhr.','Bäckerei Korn: Sonntagsfrühstück 8–12 Uhr.',1],
['Sie suchen eine Wohnung mit Balkon.','2-Zimmer-Wohnung, 3. Stock, Balkon, 650 € warm.','1-Zimmer-Wohnung, Erdgeschoss, Garten, 480 € warm.',0],
['Sie möchten Deutsch am Abend lernen.','Deutschkurs A1: Mo + Mi 9–12 Uhr.','Deutschkurs A1: Di + Do 18–20 Uhr.',1],
['Sie brauchen ein Fahrrad für einen Tag.','Fahrradverleih: 12 € pro Tag.','Fahrrad zu verkaufen: 150 €.',0],
['Sie möchten mit dem Zug billig nach Hamburg fahren.','Sparpreis Hamburg ab 19,90 € – nur online.','ICE Hamburg: Flexpreis 89 €.',0]],
L3:[
['Bäckerei Schmidt – Heute wegen Krankheit geschlossen.','Man kann heute bei Bäckerei Schmidt Brot kaufen.',false,'Heute wegen Krankheit geschlossen.'],
['Aufzug kaputt! Bitte benutzen Sie die Treppe.','Man soll die Treppe nehmen.',true,'Bitte benutzen Sie die Treppe.'],
['Sprachschule: Anmeldung im 2. Stock, Zimmer 204.','Die Anmeldung ist im Erdgeschoss.',false,'Anmeldung im 2. Stock'],
['Hunde bitte draußen lassen!','Hunde dürfen nicht in den Laden.',true,'Hunde bitte draußen lassen!'],
['Bibliothek: Samstag 10–14 Uhr geöffnet.','Die Bibliothek ist am Samstagnachmittag um 16 Uhr offen.',false,'Samstag 10–14 Uhr']],
S1:{x:'Kemal Aydın ist 28 Jahre alt. Er kommt aus der Türkei und wohnt jetzt in Köln, in der Rheinstraße 5. Er möchte einen Deutschkurs am Abend machen. Er bezahlt bar.',f:[['Familienname',['Aydın','Aydin']],['Alter',['28','28 Jahre']],['Herkunftsland',['Türkei','die Türkei']],['Wohnort',['Köln']],['Kurszeit (vormittags / abends)',['abends','am Abend']]]},
S2:{task:'Sie sind krank und können morgen nicht zum Deutschkurs kommen. Schreiben Sie Ihrer Lehrerin, Frau Berger.',pts:['Sagen Sie: Sie kommen nicht.','Warum?','Fragen Sie nach den Hausaufgaben.']},
P:{t2:{theme:'Essen und Trinken',words:['Frühstück','Kaffee','Obst','Abendessen','Lieblingsessen','Restaurant']},t3:[['Fenster','Können Sie bitte das Fenster öffnen?'],['Kuli','Kannst du mir bitte einen Kuli geben?'],['Wasser','Ein Glas Wasser, bitte.'],['Handy','Darf ich bitte Ihr Handy benutzen?'],['Tür','Mach bitte die Tür zu.'],['Fahrkarte','Eine Fahrkarte nach Berlin, bitte.']]}},
{id:'a1p2',t:'Paket 2',cast:{Frau:['f',1],Mann:['m',1],Ansage:['f',1.05],Durchsage:['m',1.05]},
H1:[
['Frau: Guten Tag, ich möchte einen Termin beim Friseur.\nMann: Morgen um elf Uhr?\nFrau: Lieber am Nachmittag.\nMann: Dann um halb vier.','Wann ist der Termin?',['15:30 Uhr','11:00 Uhr','14:30 Uhr'],0,'Dann um halb vier.'],
['Mann: Wie viele Personen?\nFrau: Wir sind drei Erwachsene und ein Kind.','Wie viele Personen sind es?',['vier','drei','fünf'],0,'drei Erwachsene und ein Kind'],
['Frau: Wo wohnst du jetzt?\nMann: In der Goethestraße, Nummer achtzehn.','Welche Hausnummer?',['18','80','8'],0,'Nummer achtzehn'],
['Mann: Hast du meinen Schlüssel gesehen?\nFrau: Er liegt auf dem Tisch, neben der Zeitung.','Wo ist der Schlüssel?',['auf dem Tisch','in der Tasche','unter der Zeitung'],0,'Er liegt auf dem Tisch'],
['Frau: Was machst du am Wochenende?\nMann: Ich besuche meine Eltern in Bern.','Wen besucht der Mann?',['seine Eltern','seine Freunde','seinen Bruder'],0,'Ich besuche meine Eltern'],
['Mann: Was trinken Sie?\nFrau: Einen Tee, bitte. Ohne Zucker.','Was trinkt die Frau?',['Tee ohne Zucker','Tee mit Zucker','Kaffee ohne Zucker'],0,'Einen Tee, bitte. Ohne Zucker.']],
H2:[
['Durchsage: Liebe Fahrgäste, der Zug nach Basel fährt heute von Gleis zwei.','Der Zug nach Basel fährt von Gleis 2.',true,'von Gleis zwei'],
['Durchsage: Im Kaufhaus Lindner: Heute sind alle Schuhe im dritten Stock fünfzig Prozent billiger.','Die Schuhe sind im ersten Stock.',false,'im dritten Stock'],
['Durchsage: Der Bus Nummer neun fährt heute nur bis zum Marktplatz.','Der Bus 9 fährt heute bis zum Marktplatz.',true,'nur bis zum Marktplatz'],
['Durchsage: Achtung: Das Schwimmbad ist heute wegen Reparatur geschlossen.','Man kann heute schwimmen gehen.',false,'heute wegen Reparatur geschlossen']],
H3:[
['Ansage: Hallo Jana, hier ist Kai. Das Konzert beginnt nicht um acht, sondern um neun Uhr.','Wann beginnt das Konzert?',['um 21 Uhr','um 20 Uhr','um 19 Uhr'],0,'sondern um neun Uhr'],
['Ansage: Guten Tag, hier ist die Autowerkstatt Meyer. Ihr Auto ist fertig. Sie können es ab vierzehn Uhr abholen.','Ab wann kann man das Auto abholen?',['ab 14 Uhr','ab 4 Uhr','ab 16 Uhr'],0,'ab vierzehn Uhr abholen'],
['Ansage: Hallo, hier ist Opa. Wir kommen am Sonntag mit dem Zug. Holst du uns um zwölf Uhr am Bahnhof ab?','Wie kommen die Großeltern?',['mit dem Zug','mit dem Auto','mit dem Bus'],0,'mit dem Zug'],
['Ansage: Hi, hier ist Lina. Kannst du mir dein Fahrrad leihen? Mein Fahrrad ist kaputt.','Was möchte Lina?',['ein Fahrrad leihen','ein Fahrrad kaufen','ihr Fahrrad reparieren'],0,'Kannst du mir dein Fahrrad leihen?'],
['Ansage: Guten Tag, hier ist die Stadtbibliothek. Ihr Buch ist da. Wir haben bis achtzehn Uhr geöffnet.','Bis wann ist die Bibliothek offen?',['bis 18 Uhr','bis 8 Uhr','bis 16 Uhr'],0,'bis achtzehn Uhr geöffnet']],
L1:[
{x:'Hallo Max,\nwir machen am Samstag ein Picknick im Park. Wir treffen uns um zwölf Uhr am See. Ich bringe Brot und Käse mit. Bringst du Getränke mit? Bei Regen gehen wir ins Café am Markt.\nBis Samstag! Julia',st:[['Das Picknick ist am Samstag.',true,'am Samstag ein Picknick'],['Julia bringt Getränke mit.',false,'Bringst du Getränke mit?'],['Bei Regen gehen sie ins Café.',true,'Bei Regen gehen wir ins Café am Markt.']]},
{x:'Liebe Nachbarn, am Montag kommt der Techniker. Er repariert die Heizung. Von acht bis zwölf Uhr gibt es kein warmes Wasser. Vielen Dank! Familie Roth',st:[['Am Montag gibt es am Vormittag kein warmes Wasser.',true,'Von acht bis zwölf Uhr gibt es kein warmes Wasser.'],['Der Techniker repariert das Fenster.',false,'Er repariert die Heizung.']]}],
L2:[
['Sie möchten heute Abend einen Film sehen.','Kino Lux: Heute 20:15 Uhr – „Der Wald“.','Theater am Ring: Heute 19:30 Uhr – „Romeo und Julia“.',0],
['Sie suchen einen Job am Wochenende.','Kellner/in gesucht: Samstag und Sonntag.','Bürokraft gesucht: Montag bis Freitag.',0],
['Sie möchten Ihr Kind zum Schwimmkurs anmelden.','Schwimmkurs für Erwachsene: dienstags 19 Uhr.','Schwimmkurs für Kinder (6–10 Jahre): samstags 10 Uhr.',1],
['Sie brauchen am Sonntag ein Medikament.','Apotheke am Markt: Mo–Sa 8–18 Uhr.','Notdienst: Linden-Apotheke, Sonntag 9–20 Uhr.',1],
['Sie möchten einen Tisch für Ihre Wohnung kaufen.','Möbel Kraft: Tische, Stühle, Sofas.','Elektro Blitz: Fernseher, Handys, Computer.',0]],
L3:[
['Bitte nicht rauchen!','Hier darf man rauchen.',false,'Bitte nicht rauchen!'],
['Arztpraxis: Heute ab 13 Uhr geschlossen.','Am Vormittag ist die Praxis heute offen.',true,'Heute ab 13 Uhr geschlossen.'],
['Fahrkarten nur am Automaten!','Man kann im Bus eine Fahrkarte kaufen.',false,'Fahrkarten nur am Automaten!'],
['Frische Erdbeeren! 1 kg nur 3,99 €','Ein Kilo Erdbeeren kostet weniger als 4 Euro.',true,'1 kg nur 3,99 €'],
['Museum: Eintritt frei für Kinder unter 12.','Ein Kind mit 10 Jahren muss bezahlen.',false,'Eintritt frei für Kinder unter 12.']],
S1:{x:'Maria Santos ist Studentin. Sie ist am 4. Mai 2002 geboren. Sie kommt aus Brasilien und wohnt in Graz. Sie möchte ein Zimmer im Studentenwohnheim. Ihre E-Mail ist maria.santos@mail.com.',f:[['Vorname',['Maria']],['Geburtsdatum',['4.5.2002','04.05.2002','4. Mai 2002']],['Land',['Brasilien']],['Wohnort',['Graz']],['Beruf',['Studentin']]]},
S2:{task:'Ihre Freundin Sophie hat Geburtstag. Sie können nicht zur Party kommen. Schreiben Sie Sophie.',pts:['Gratulieren Sie.','Sagen Sie: Sie können nicht kommen. Warum?','Machen Sie einen Vorschlag für ein Treffen.']},
P:{t2:{theme:'Wohnen',words:['Zimmer','Küche','Miete','Garten','Nachbarn','Möbel']},t3:[['Salz','Gib mir bitte das Salz.'],['Stift','Haben Sie einen Stift für mich?'],['Licht','Mach bitte das Licht an.'],['Stuhl','Kann ich den Stuhl nehmen?'],['Uhr','Wie spät ist es, bitte?'],['Kaffee','Einen Kaffee, bitte.']]}},
{id:'a1p3',t:'Paket 3',cast:{Frau:['f',1],Mann:['m',1],Ansage:['f',1.05],Durchsage:['m',1.05]},
H1:[
['Frau: Wann beginnt der Kurs?\nMann: Am fünfzehnten September.','Wann beginnt der Kurs?',['15.9.','5.9.','15.10.'],0,'Am fünfzehnten September.'],
['Mann: Ich suche einen Pullover. Haben Sie den in Größe L?\nFrau: Nur noch in M. Tut mir leid.','Welche Größe gibt es?',['M','L','S'],0,'Nur noch in M.'],
['Frau: Wie kommst du zur Arbeit?\nMann: Mit dem Fahrrad. Das geht schneller als mit dem Bus.','Wie fährt der Mann zur Arbeit?',['mit dem Fahrrad','mit dem Bus','mit dem Auto'],0,'Mit dem Fahrrad.'],
['Mann: Wie viel kosten die Äpfel?\nFrau: Ein Kilo zwei Euro vierzig.','Was kostet ein Kilo Äpfel?',['2,40 €','4,20 €','2,14 €'],0,'zwei Euro vierzig'],
['Frau: Ist das Ihr Koffer?\nMann: Nein, mein Koffer ist schwarz. Der hier ist blau.','Welche Farbe hat der Koffer des Mannes?',['schwarz','blau','grau'],0,'mein Koffer ist schwarz'],
['Mann: Was ist Ihr Beruf?\nFrau: Ich bin Krankenpflegerin. Ich arbeite im Krankenhaus.','Wo arbeitet die Frau?',['im Krankenhaus','in der Apotheke','in der Schule'],0,'Ich arbeite im Krankenhaus.']],
H2:[
['Durchsage: Information für Reisende nach Salzburg: Bitte steigen Sie in München um.','Man muss in München umsteigen.',true,'Bitte steigen Sie in München um.'],
['Durchsage: Unser Restaurant im Erdgeschoss ist heute bis dreiundzwanzig Uhr geöffnet.','Das Restaurant ist im zweiten Stock.',false,'im Erdgeschoss'],
['Durchsage: Der Flug nach Jakarta ist pünktlich. Boarding ab einundzwanzig Uhr.','Der Flug nach Jakarta hat Verspätung.',false,'Der Flug nach Jakarta ist pünktlich.'],
['Durchsage: Kleine Lisa sucht ihre Mama. Sie wartet an der Information im ersten Stock.','Lisa wartet an der Information.',true,'Sie wartet an der Information']],
H3:[
['Ansage: Hallo, hier ist Eva. Der Deutschkurs ist heute nicht in Raum zehn, sondern in Raum zwölf.','In welchem Raum ist der Kurs?',['Raum 12','Raum 10','Raum 2'],0,'sondern in Raum zwölf'],
['Ansage: Guten Tag, Firma Hoch. Ihr Paket kommt am Donnerstag zwischen neun und zwölf Uhr.','Wann kommt das Paket?',['Donnerstag am Vormittag','Dienstag am Vormittag','Donnerstag am Nachmittag'],0,'am Donnerstag zwischen neun und zwölf Uhr'],
['Ansage: Hallo Schatz, ich bin im Supermarkt. Brauchen wir noch Butter oder Käse? Ruf mich kurz an.','Was soll man machen?',['zurückrufen','Butter kaufen','zum Supermarkt gehen'],0,'Ruf mich kurz an.'],
['Ansage: Hi, hier ist Nico. Ich habe zwei Karten für das Fußballspiel am Samstag. Kommst du mit?','Wann ist das Fußballspiel?',['am Samstag','am Sonntag','am Freitag'],0,'am Samstag'],
['Ansage: Guten Tag, hier ist Hotel Bergblick. Ihr Zimmer ist für drei Nächte reserviert, vom zweiten bis zum fünften Juli.','Wie viele Nächte?',['drei','zwei','fünf'],0,'für drei Nächte reserviert']],
L1:[
{x:'Liebe Oma,\nvielen Dank für das Paket! Der Kuchen war super lecker. In der Schule ist alles gut. Nächste Woche habe ich eine Mathe-Prüfung. In den Ferien komme ich zu dir.\nDein Leon',st:[['Leon hat ein Paket bekommen.',true,'vielen Dank für das Paket!'],['Der Kuchen war nicht gut.',false,'Der Kuchen war super lecker.'],['Leon besucht Oma in den Ferien.',true,'In den Ferien komme ich zu dir.']]},
{x:'Hallo Frau Wolf, Ihre Tochter Emma hat heute ihre Jacke in der Schule vergessen. Die Jacke ist im Sekretariat. Freundliche Grüße, Herr Lang',st:[['Emma hat ihre Tasche vergessen.',false,'ihre Jacke in der Schule vergessen.'],['Die Jacke ist im Sekretariat.',true,'Die Jacke ist im Sekretariat.']]}],
L2:[
['Sie möchten Deutsch online lernen.','Deutsch im Kurs: Volkshochschule, Raum 3.','Deutsch online: Kurse per Video, jeden Abend.',1],
['Sie suchen ein günstiges Hotel in der Stadtmitte.','Hotel Zentrum: ab 59 € pro Nacht, 5 Minuten zum Marktplatz.','Schlosshotel am See: ab 190 € pro Nacht, 30 km von der Stadt.',0],
['Sie möchten am Dienstagabend Sport machen.','Fitnessstudio: Mo–Fr bis 22 Uhr geöffnet.','Tennisclub: Training samstags 9–11 Uhr.',0],
['Sie haben am Freitag Geburtstag und möchten eine Torte bestellen.','Konditorei Süß: Torten auf Bestellung, Tel. 0221 12 34.','Bäckerei Frisch: Brot und Brötchen, ab 6 Uhr.',0],
['Sie möchten einen Hund aus dem Tierheim holen.','Zoo Leipzig: Tiere aus aller Welt.','Tierheim Pfote: Hunde und Katzen suchen ein Zuhause.',1]],
L3:[
['Toiletten im Untergeschoss.','Die Toiletten sind unten.',true,'Toiletten im Untergeschoss.'],
['Parkplatz nur für Kunden – max. 1 Stunde.','Man kann hier drei Stunden parken.',false,'max. 1 Stunde'],
['Heute Ruhetag – morgen ab 11 Uhr wieder für Sie da!','Das Restaurant ist morgen geöffnet.',true,'morgen ab 11 Uhr wieder für Sie da!'],
['Bitte Schuhe ausziehen!','Man soll die Schuhe anlassen.',false,'Bitte Schuhe ausziehen!'],
['Kursanmeldung bis 30. September','Man kann sich im Oktober noch anmelden.',false,'bis 30. September']],
S1:{x:'Herr Lukas Berger wohnt in Bern, in der Marktgasse 12. Er ist verheiratet und hat zwei Kinder. Er möchte für seine Familie eine Reise nach Italien buchen: zwei Erwachsene und zwei Kinder. Er bezahlt mit Kreditkarte.',f:[['Name',['Berger','Lukas Berger']],['Straße und Hausnummer',['Marktgasse 12']],['Familienstand',['verheiratet']],['Anzahl der Kinder',['2','zwei']],['Zahlungsart (bar / Kreditkarte)',['Kreditkarte','mit Kreditkarte']]]},
S2:{task:'Sie haben eine neue Wohnung. Schreiben Sie Ihrem Freund Jan.',pts:['Wo ist die Wohnung?','Wie ist die Wohnung?','Laden Sie Jan ein.']},
P:{t2:{theme:'Freizeit',words:['Wochenende','Sport','Kino','Musik','Urlaub','Hobby']},t3:[['Brot','Zwei Brötchen, bitte.'],['Telefon','Kann ich bitte telefonieren?'],['Musik','Mach bitte die Musik leiser.'],['Buch','Kannst du mir das Buch geben?'],['Fenster','Darf ich das Fenster zumachen?'],['Taxi','Können Sie mir bitte ein Taxi rufen?']]}}
];
