/* Wortschatz A1. Satu baris = satu kata:
   n|artikel|Nomen|Plural|Beispielsatz|Partner|arti (Hilfe)      artikel: der/die/das, pl = hanya jamak; Plural "—" = tanpa jamak
   v|Infinitiv|er/sie/es|Perfekt|Beispielsatz|Partner|arti
   a|Wort|||Beispielsatz|Partner|arti                            Partner dengan ≠ = lawan kata */
D.wa1 = {
person:{t:'Person',w:`n|der|Name|Namen|Mein Name ist Rina.|der Vorname|nama
n|der|Vorname|Vornamen|Mein Vorname ist Budi.|der Nachname|nama depan
n|der|Nachname|Nachnamen|Wie ist Ihr Nachname?|der Vorname|nama belakang
n|das|Alter|—|Wie ist dein Alter?|das Jahr|umur
n|das|Land|Länder|Indonesien ist ein großes Land.|die Stadt|negara
n|die|Stadt|Städte|Bandung ist eine Stadt.|das Dorf|kota
n|das|Dorf|Dörfer|Mein Opa wohnt in einem Dorf.|die Stadt|desa
n|die|Adresse|Adressen|Wie ist deine Adresse?|die Straße|alamat
n|die|Straße|Straßen|Ich wohne in der Bahnhofstraße.|der Platz|jalan
n|die|Hausnummer|Hausnummern|Die Hausnummer ist zwölf.|die Straße|nomor rumah
n|die|Telefonnummer|Telefonnummern|Hast du meine Telefonnummer?|das Handy|nomor telepon
n|die|E-Mail|E-Mails|Ich schreibe eine E-Mail.|der Brief|email
n|die|Sprache|Sprachen|Ich spreche zwei Sprachen.|das Wort|bahasa
n|das|Wort|Wörter|Das Wort ist neu.|der Satz|kata
n|der|Satz|Sätze|Lies den Satz bitte.|das Wort|kalimat
n|der|Mann|Männer|Der Mann heißt Tom.|die Frau|laki-laki
n|die|Frau|Frauen|Die Frau kommt aus Wien.|der Mann|perempuan
n|das|Kind|Kinder|Das Kind spielt.|die Eltern|anak
n|der|Freund|Freunde|Mein Freund heißt Ali.|die Freundin|teman (lk)
n|die|Freundin|Freundinnen|Meine Freundin wohnt in Bern.|der Freund|teman (pr)
n|der|Nachbar|Nachbarn|Mein Nachbar ist sehr nett.|die Nachbarin|tetangga
n|der|Geburtstag|Geburtstage|Heute ist mein Geburtstag.|die Party|ulang tahun
n|der|Familienstand|—|Familienstand: ledig.|verheiratet|status pernikahan
n|der|Pass|Pässe|Hier ist mein Pass.|der Ausweis|paspor
n|der|Ausweis|Ausweise|Zeigen Sie bitte Ihren Ausweis.|der Pass|kartu identitas
n|das|Hobby|Hobbys|Mein Hobby ist Lesen.|die Freizeit|hobi
v|heißen|heißt|hat geheißen|Ich heiße Fritzi.|der Name|bernama
v|kommen|kommt|ist gekommen|Ich komme aus Indonesien.|gehen|datang
v|wohnen|wohnt|hat gewohnt|Wir wohnen in Köln.|leben|tinggal
v|leben|lebt|hat gelebt|Sie lebt in der Schweiz.|wohnen|hidup
v|sprechen|spricht|hat gesprochen|Er spricht Deutsch.|sagen|berbicara
v|sagen|sagt|hat gesagt|Was sagst du?|fragen|berkata
v|fragen|fragt|hat gefragt|Ich frage den Lehrer.|≠antworten|bertanya
v|antworten|antwortet|hat geantwortet|Bitte antworten Sie.|≠fragen|menjawab
v|buchstabieren|buchstabiert|hat buchstabiert|Buchstabieren Sie bitte.|schreiben|mengeja
v|verstehen|versteht|hat verstanden|Ich verstehe dich.|wissen|mengerti
v|wissen|weiß|hat gewusst|Ich weiß es nicht.|kennen|tahu
v|kennen|kennt|hat gekannt|Kennst du Anna?|wissen|kenal
v|heiraten|heiratet|hat geheiratet|Sie heiraten im Mai.|die Hochzeit|menikah
a|ledig|||Ich bin ledig.|≠verheiratet|lajang
a|verheiratet|||Er ist verheiratet.|≠ledig|menikah
a|jung|||Das Kind ist jung.|≠alt|muda
a|alt|||Mein Opa ist alt.|≠jung|tua
a|nett|||Die Lehrerin ist nett.|freundlich|baik, ramah
a|freundlich|||Er ist sehr freundlich.|≠unfreundlich|ramah
a|danke|||Danke für die Hilfe!|bitte|terima kasih
a|bitte|||Einen Tee, bitte.|danke|tolong, silakan`},
familie:{t:'Familie',w:`n|die|Familie|Familien|Meine Familie ist groß.|die Eltern|keluarga
n|pl|Eltern||Meine Eltern wohnen in Medan.|die Kinder|orang tua
n|die|Mutter|Mütter|Meine Mutter kocht gern.|der Vater|ibu
n|der|Vater|Väter|Mein Vater arbeitet viel.|die Mutter|ayah
n|die|Mama|Mamas|Mama, wo bist du?|der Papa|mama
n|der|Papa|Papas|Papa liest die Zeitung.|die Mama|papa
n|der|Bruder|Brüder|Mein Bruder ist 20.|die Schwester|saudara laki-laki
n|die|Schwester|Schwestern|Meine Schwester studiert.|der Bruder|saudara perempuan
n|pl|Geschwister||Hast du Geschwister?|die Familie|saudara kandung
n|der|Sohn|Söhne|Ihr Sohn ist drei Jahre alt.|die Tochter|anak laki-laki
n|die|Tochter|Töchter|Seine Tochter heißt Mia.|der Sohn|anak perempuan
n|der|Großvater|Großväter|Mein Großvater ist 80.|die Großmutter|kakek
n|die|Großmutter|Großmütter|Meine Großmutter backt Kuchen.|der Großvater|nenek
n|der|Opa|Opas|Opa erzählt Geschichten.|die Oma|kakek
n|die|Oma|Omas|Oma wohnt bei uns.|der Opa|nenek
n|pl|Großeltern||Meine Großeltern leben in Bali.|die Eltern|kakek-nenek
n|der|Onkel|Onkel|Mein Onkel ist Arzt.|die Tante|paman
n|die|Tante|Tanten|Meine Tante kommt morgen.|der Onkel|bibi
n|der|Cousin|Cousins|Mein Cousin spielt Fußball.|die Cousine|sepupu (lk)
n|die|Cousine|Cousinen|Meine Cousine wohnt in Graz.|der Cousin|sepupu (pr)
n|das|Baby|Babys|Das Baby schläft.|das Kind|bayi
n|der|Ehemann|Ehemänner|Ihr Ehemann heißt Jan.|die Ehefrau|suami
n|die|Ehefrau|Ehefrauen|Seine Ehefrau ist Lehrerin.|der Ehemann|istri
n|der|Junge|Jungen|Der Junge ist zehn.|das Mädchen|anak laki-laki
n|das|Mädchen|Mädchen|Das Mädchen lacht.|der Junge|gadis, anak perempuan
n|der|Hund|Hunde|Unser Hund heißt Bello.|die Katze|anjing
n|die|Katze|Katzen|Die Katze schläft auf dem Sofa.|der Hund|kucing
n|die|Hochzeit|Hochzeiten|Die Hochzeit ist im Juni.|heiraten|pernikahan
n|die|Party|Partys|Die Party beginnt um acht.|feiern|pesta
v|lieben|liebt|hat geliebt|Ich liebe meine Familie.|mögen|mencintai
v|mögen|mag|hat gemocht|Ich mag Katzen.|lieben|suka
v|besuchen|besucht|hat besucht|Wir besuchen Oma.|der Besuch|mengunjungi
v|feiern|feiert|hat gefeiert|Wir feiern meinen Geburtstag.|die Party|merayakan
v|helfen|hilft|hat geholfen|Ich helfe meiner Mutter.|die Hilfe|membantu
v|spielen|spielt|hat gespielt|Die Kinder spielen im Garten.|das Spiel|bermain
a|groß|||Mein Bruder ist groß.|≠klein|besar, tinggi
a|klein|||Das Baby ist klein.|≠groß|kecil
a|glücklich|||Wir sind glücklich.|≠traurig|bahagia
a|traurig|||Warum bist du traurig?|≠glücklich|sedih
a|zusammen|||Wir essen zusammen.|≠allein|bersama
a|allein|||Ich wohne allein.|≠zusammen|sendirian`},
essen:{t:'Essen & Trinken',w:`n|das|Essen|—|Das Essen ist lecker.|das Trinken|makanan
n|das|Frühstück|Frühstücke|Ich esse Brot zum Frühstück.|das Mittagessen|sarapan
n|das|Mittagessen|Mittagessen|Das Mittagessen ist um zwölf.|das Abendessen|makan siang
n|das|Abendessen|Abendessen|Zum Abendessen gibt es Suppe.|das Frühstück|makan malam
n|das|Brot|Brote|Ich kaufe ein Brot.|das Brötchen|roti
n|das|Brötchen|Brötchen|Zwei Brötchen, bitte.|das Brot|roti kecil
n|die|Butter|—|Ich esse Brot mit Butter.|der Käse|mentega
n|der|Käse|Käse|Der Käse kommt aus der Schweiz.|die Wurst|keju
n|die|Wurst|Würste|Er isst gern Wurst.|das Fleisch|sosis
n|das|Fleisch|—|Ich esse kein Fleisch.|der Fisch|daging
n|der|Fisch|Fische|Der Fisch ist frisch.|das Fleisch|ikan
n|das|Hähnchen|Hähnchen|Wir essen Hähnchen mit Reis.|das Fleisch|ayam
n|der|Reis|—|Reis mit Gemüse, bitte.|die Nudeln|nasi, beras
n|pl|Nudeln||Die Kinder lieben Nudeln.|der Reis|mi, pasta
n|die|Kartoffel|Kartoffeln|Ich koche Kartoffeln.|der Reis|kentang
n|das|Gemüse|—|Gemüse ist gesund.|das Obst|sayur
n|das|Obst|—|Ich esse jeden Tag Obst.|das Gemüse|buah
n|der|Apfel|Äpfel|Der Apfel ist rot.|die Birne|apel
n|die|Banane|Bananen|Bananen sind gelb.|der Apfel|pisang
n|die|Orange|Orangen|Ich presse eine Orange.|der Saft|jeruk
n|die|Tomate|Tomaten|Die Tomate ist reif.|die Gurke|tomat
n|die|Zwiebel|Zwiebeln|Ich schneide die Zwiebel.|der Knoblauch|bawang
n|das|Ei|Eier|Ich esse ein Ei.|das Frühstück|telur
n|der|Salat|Salate|Der Salat ist frisch.|das Gemüse|salad
n|die|Suppe|Suppen|Die Suppe ist heiß.|der Löffel|sup
n|der|Kuchen|Kuchen|Oma backt einen Kuchen.|backen|kue
n|der|Zucker|—|Kaffee ohne Zucker, bitte.|das Salz|gula
n|das|Salz|—|Bitte gib mir das Salz.|der Pfeffer|garam
n|das|Wasser|—|Ich trinke viel Wasser.|der Saft|air
n|der|Saft|Säfte|Ein Apfelsaft, bitte.|das Wasser|jus
n|der|Kaffee|Kaffees|Der Kaffee ist stark.|der Tee|kopi
n|der|Tee|Tees|Ich trinke Tee mit Milch.|der Kaffee|teh
n|die|Milch|—|Die Milch ist kalt.|der Käse|susu
n|das|Bier|Biere|Ein Bier, bitte.|der Wein|bir
n|der|Wein|Weine|Der Wein kommt aus Österreich.|das Bier|anggur (minuman)
n|das|Glas|Gläser|Ein Glas Wasser, bitte.|die Tasse|gelas
n|die|Tasse|Tassen|Eine Tasse Kaffee, bitte.|das Glas|cangkir
n|der|Teller|Teller|Der Teller ist leer.|die Schüssel|piring
n|der|Löffel|Löffel|Ich esse die Suppe mit dem Löffel.|die Gabel|sendok
n|die|Gabel|Gabeln|Die Gabel liegt links.|das Messer|garpu
n|das|Messer|Messer|Das Messer ist scharf.|die Gabel|pisau
n|das|Restaurant|Restaurants|Wir gehen ins Restaurant.|das Café|restoran
n|das|Café|Cafés|Treffen wir uns im Café?|das Restaurant|kafe
n|die|Speisekarte|Speisekarten|Die Speisekarte, bitte.|bestellen|daftar menu
n|die|Rechnung|Rechnungen|Die Rechnung, bitte!|bezahlen|tagihan
n|der|Hunger|—|Ich habe Hunger.|der Durst|lapar
n|der|Durst|—|Hast du Durst?|der Hunger|haus
v|essen|isst|hat gegessen|Wir essen um sieben.|trinken|makan
v|trinken|trinkt|hat getrunken|Was trinkst du?|essen|minum
v|kochen|kocht|hat gekocht|Papa kocht heute.|backen|memasak
v|backen|backt|hat gebacken|Wir backen Brot.|kochen|memanggang
v|bestellen|bestellt|hat bestellt|Ich bestelle eine Pizza.|bezahlen|memesan
v|schmecken|schmeckt|hat geschmeckt|Die Suppe schmeckt gut.|lecker|terasa (enak)
a|lecker|||Der Kuchen ist lecker!|schmecken|enak
a|frisch|||Das Brot ist frisch.|≠alt|segar
a|süß|||Der Kuchen ist süß.|≠salzig|manis
a|salzig|||Die Suppe ist zu salzig.|≠süß|asin
a|scharf|||Das Essen ist sehr scharf.|≠mild|pedas
a|satt|||Danke, ich bin satt.|≠hungrig|kenyang
a|gesund|||Obst ist gesund.|≠ungesund|sehat`},
wohnen:{t:'Wohnen',w:`n|das|Haus|Häuser|Das Haus hat einen Garten.|die Wohnung|rumah
n|die|Wohnung|Wohnungen|Die Wohnung hat drei Zimmer.|das Haus|apartemen
n|das|Zimmer|Zimmer|Mein Zimmer ist klein.|die Küche|kamar
n|die|Küche|Küchen|Die Küche ist modern.|das Bad|dapur
n|das|Bad|Bäder|Das Bad ist neben der Küche.|die Toilette|kamar mandi
n|die|Toilette|Toiletten|Wo ist die Toilette?|das Bad|toilet
n|das|Schlafzimmer|Schlafzimmer|Im Schlafzimmer steht ein Bett.|das Wohnzimmer|kamar tidur
n|das|Wohnzimmer|Wohnzimmer|Wir sitzen im Wohnzimmer.|das Schlafzimmer|ruang tamu
n|der|Balkon|Balkone|Der Balkon ist sonnig.|der Garten|balkon
n|der|Garten|Gärten|Die Kinder spielen im Garten.|der Balkon|kebun, halaman
n|der|Keller|Keller|Die Fahrräder sind im Keller.|der Dachboden|ruang bawah tanah
n|der|Stock|—|Ich wohne im dritten Stock.|das Erdgeschoss|lantai (tingkat)
n|das|Erdgeschoss|Erdgeschosse|Die Bäckerei ist im Erdgeschoss.|der Stock|lantai dasar
n|die|Treppe|Treppen|Die Treppe ist rechts.|der Aufzug|tangga
n|der|Aufzug|Aufzüge|Der Aufzug ist kaputt.|die Treppe|lift
n|die|Tür|Türen|Mach bitte die Tür zu.|das Fenster|pintu
n|das|Fenster|Fenster|Das Fenster ist offen.|die Tür|jendela
n|die|Wand|Wände|Das Bild hängt an der Wand.|der Boden|dinding
n|der|Boden|Böden|Das Buch liegt auf dem Boden.|die Decke|lantai
n|der|Tisch|Tische|Der Tisch ist aus Holz.|der Stuhl|meja
n|der|Stuhl|Stühle|Der Stuhl ist bequem.|der Tisch|kursi
n|das|Sofa|Sofas|Das Sofa ist neu.|der Sessel|sofa
n|das|Bett|Betten|Das Bett ist groß.|das Kissen|tempat tidur
n|der|Schrank|Schränke|Die Kleidung ist im Schrank.|das Regal|lemari
n|das|Regal|Regale|Die Bücher stehen im Regal.|der Schrank|rak
n|die|Lampe|Lampen|Die Lampe ist hell.|das Licht|lampu
n|der|Kühlschrank|Kühlschränke|Die Milch ist im Kühlschrank.|der Herd|kulkas
n|der|Herd|Herde|Der Topf steht auf dem Herd.|der Kühlschrank|kompor
n|die|Waschmaschine|Waschmaschinen|Die Waschmaschine ist im Bad.|waschen|mesin cuci
n|der|Fernseher|Fernseher|Der Fernseher ist laut.|das Radio|televisi
n|der|Schlüssel|Schlüssel|Wo ist mein Schlüssel?|die Tür|kunci
n|die|Miete|Mieten|Die Miete ist 600 Euro.|mieten|uang sewa
n|die|Heizung|Heizungen|Die Heizung ist warm.|kalt|pemanas
v|mieten|mietet|hat gemietet|Wir mieten eine Wohnung.|die Miete|menyewa
v|putzen|putzt|hat geputzt|Ich putze das Bad.|sauber|membersihkan
v|aufräumen|räumt auf|hat aufgeräumt|Räum bitte dein Zimmer auf!|ordentlich|merapikan
v|waschen|wäscht|hat gewaschen|Er wäscht die Wäsche.|die Waschmaschine|mencuci
v|schlafen|schläft|hat geschlafen|Ich schlafe acht Stunden.|das Bett|tidur
v|öffnen|öffnet|hat geöffnet|Öffnen Sie bitte das Fenster.|≠schließen|membuka
v|schließen|schließt|hat geschlossen|Schließ bitte die Tür.|≠öffnen|menutup
a|hell|||Das Zimmer ist hell.|≠dunkel|terang
a|dunkel|||Der Keller ist dunkel.|≠hell|gelap
a|sauber|||Die Küche ist sauber.|≠schmutzig|bersih
a|schmutzig|||Die Schuhe sind schmutzig.|≠sauber|kotor
a|bequem|||Das Sofa ist bequem.|≠unbequem|nyaman
a|ruhig|||Die Straße ist ruhig.|≠laut|tenang
a|laut|||Die Musik ist zu laut.|≠leise|keras, berisik
a|leise|||Sprich bitte leise.|≠laut|pelan (suara)
a|neu|||Die Wohnung ist neu.|≠alt|baru
a|kaputt|||Die Lampe ist kaputt.|≠ganz|rusak`},
einkaufen:{t:'Einkaufen',w:`n|der|Supermarkt|Supermärkte|Ich gehe in den Supermarkt.|das Geschäft|supermarket
n|das|Geschäft|Geschäfte|Das Geschäft ist geschlossen.|der Laden|toko
n|der|Laden|Läden|Der Laden öffnet um neun.|das Geschäft|toko
n|die|Bäckerei|Bäckereien|Die Bäckerei ist neben der Bank.|der Bäcker|toko roti
n|der|Markt|Märkte|Am Samstag gehe ich auf den Markt.|der Supermarkt|pasar
n|der|Kiosk|Kioske|Am Kiosk gibt es Zeitungen.|der Laden|kios
n|die|Kasse|Kassen|Bitte zahlen Sie an der Kasse.|bezahlen|kasir
n|der|Preis|Preise|Der Preis ist gut.|kosten|harga
n|das|Geld|—|Ich habe kein Geld.|der Euro|uang
n|der|Euro|Euro|Das kostet fünf Euro.|der Cent|euro
n|der|Cent|Cent|Das kostet neunzig Cent.|der Euro|sen
n|die|Karte|Karten|Kann ich mit Karte zahlen?|bar|kartu
n|das|Angebot|Angebote|Heute ist Kaffee im Angebot.|billig|penawaran, promo
n|die|Tüte|Tüten|Brauchen Sie eine Tüte?|die Tasche|kantong
n|die|Tasche|Taschen|Die Tasche ist schwer.|die Tüte|tas
n|die|Flasche|Flaschen|Eine Flasche Wasser, bitte.|das Glas|botol
n|die|Dose|Dosen|Ich kaufe eine Dose Tomaten.|die Flasche|kaleng
n|die|Packung|Packungen|Eine Packung Reis, bitte.|die Dose|bungkus
n|das|Kilo|Kilo|Ein Kilo Äpfel, bitte.|das Gramm|kilo
n|das|Gramm|Gramm|200 Gramm Käse, bitte.|das Kilo|gram
n|der|Liter|Liter|Ein Liter Milch kostet 1,20 €.|die Flasche|liter
n|das|Stück|Stücke|Ein Stück Kuchen, bitte.|die Packung|potong, buah
n|der|Kunde|Kunden|Der Kunde zahlt bar.|der Verkäufer|pelanggan
n|der|Verkäufer|Verkäufer|Der Verkäufer ist freundlich.|der Kunde|penjual
n|die|Verkäuferin|Verkäuferinnen|Die Verkäuferin hilft mir.|der Verkäufer|penjual (pr)
n|die|Größe|Größen|Haben Sie das in Größe M?|passen|ukuran
n|die|Farbe|Farben|Welche Farbe magst du?|rot|warna
v|kaufen|kauft|hat gekauft|Ich kaufe Obst.|≠verkaufen|membeli
v|verkaufen|verkauft|hat verkauft|Er verkauft sein Auto.|≠kaufen|menjual
v|kosten|kostet|hat gekostet|Was kostet das?|der Preis|berharga
v|bezahlen|bezahlt|hat bezahlt|Ich bezahle mit Karte.|die Kasse|membayar
v|zahlen|zahlt|hat gezahlt|Zusammen oder getrennt zahlen?|bezahlen|membayar
v|brauchen|braucht|hat gebraucht|Ich brauche Milch.|haben|membutuhkan
v|suchen|sucht|hat gesucht|Ich suche eine Jacke.|finden|mencari
v|finden|findet|hat gefunden|Ich finde den Laden nicht.|suchen|menemukan
v|nehmen|nimmt|hat genommen|Ich nehme den roten Pullover.|geben|mengambil
v|geben|gibt|hat gegeben|Geben Sie mir bitte zwei Äpfel.|nehmen|memberi
v|einkaufen|kauft ein|hat eingekauft|Wir kaufen am Samstag ein.|der Supermarkt|berbelanja
a|billig|||Das T-Shirt ist billig.|≠teuer|murah
a|teuer|||Das Handy ist teuer.|≠billig|mahal
a|günstig|||Das Angebot ist günstig.|billig|murah, menguntungkan
a|offen|||Der Laden ist bis 20 Uhr offen.|≠geschlossen|buka
a|geschlossen|||Sonntags ist der Laden geschlossen.|≠offen|tutup
a|bar|||Ich zahle bar.|die Karte|tunai
a|rot|||Die Tomate ist rot.|grün|merah
a|blau|||Der Himmel ist blau.|grün|biru
a|grün|||Das Gras ist grün.|blau|hijau
a|gelb|||Die Banane ist gelb.|orange|kuning
a|schwarz|||Die Katze ist schwarz.|≠weiß|hitam
a|weiß|||Der Schnee ist weiß.|≠schwarz|putih
a|grau|||Der Himmel ist grau.|schwarz|abu-abu
a|braun|||Der Tisch ist braun.|beige|cokelat`},
kleidung:{t:'Kleidung',w:`n|die|Kleidung|—|Ich kaufe neue Kleidung.|anziehen|pakaian
n|die|Hose|Hosen|Die Hose ist zu lang.|der Rock|celana
n|der|Rock|Röcke|Der Rock ist blau.|das Kleid|rok
n|das|Kleid|Kleider|Das Kleid ist schön.|der Rock|gaun
n|das|Hemd|Hemden|Er trägt ein weißes Hemd.|die Bluse|kemeja
n|die|Bluse|Blusen|Die Bluse ist aus Baumwolle.|das Hemd|blus
n|das|T-Shirt|T-Shirts|Das T-Shirt kostet zehn Euro.|der Pullover|kaus
n|der|Pullover|Pullover|Der Pullover ist warm.|die Jacke|sweter
n|die|Jacke|Jacken|Nimm eine Jacke mit!|der Mantel|jaket
n|der|Mantel|Mäntel|Im Winter trage ich einen Mantel.|die Jacke|mantel
n|der|Schuh|Schuhe|Die Schuhe sind neu.|der Stiefel|sepatu
n|der|Stiefel|Stiefel|Im Winter brauche ich Stiefel.|der Schuh|sepatu bot
n|die|Socke|Socken|Wo sind meine Socken?|der Schuh|kaus kaki
n|die|Mütze|Mützen|Die Mütze ist warm.|der Schal|topi rajut
n|der|Schal|Schals|Fritzi trägt einen Schal.|die Mütze|syal
n|der|Hut|Hüte|Der Hut ist braun.|die Mütze|topi
n|die|Brille|Brillen|Ich brauche eine Brille.|die Augen|kacamata
n|die|Uhr|Uhren|Die Uhr ist ein Geschenk.|die Zeit|jam tangan, jam
n|der|Regenschirm|Regenschirme|Nimm den Regenschirm mit!|der Regen|payung
v|tragen|trägt|hat getragen|Sie trägt ein rotes Kleid.|anziehen|memakai, membawa
v|anziehen|zieht an|hat angezogen|Zieh die Jacke an!|≠ausziehen|mengenakan
v|ausziehen|zieht aus|hat ausgezogen|Zieh bitte die Schuhe aus.|≠anziehen|melepas (pakaian)
v|passen|passt|hat gepasst|Die Hose passt gut.|die Größe|pas, cocok
v|gefallen|gefällt|hat gefallen|Das Kleid gefällt mir.|mögen|disukai
v|anprobieren|probiert an|hat anprobiert|Kann ich das anprobieren?|die Größe|mencoba (pakaian)
a|lang|||Der Rock ist lang.|≠kurz|panjang
a|kurz|||Die Hose ist kurz.|≠lang|pendek
a|eng|||Die Jacke ist zu eng.|≠weit|sempit
a|weit|||Die Hose ist zu weit.|≠eng|longgar
a|schön|||Das Kleid ist schön.|≠hässlich|cantik, indah
a|modern|||Die Jacke ist modern.|≠altmodisch|modern`},
koerper:{t:'Körper & Gesundheit',w:`n|der|Körper|Körper|Sport ist gut für den Körper.|der Kopf|tubuh
n|der|Kopf|Köpfe|Mein Kopf tut weh.|der Hals|kepala
n|das|Gesicht|Gesichter|Sie hat ein schönes Gesicht.|der Kopf|wajah
n|das|Auge|Augen|Sie hat blaue Augen.|das Ohr|mata
n|das|Ohr|Ohren|Mein Ohr tut weh.|das Auge|telinga
n|die|Nase|Nasen|Meine Nase läuft.|der Mund|hidung
n|der|Mund|Münder|Mach bitte den Mund auf.|die Nase|mulut
n|der|Zahn|Zähne|Ich putze die Zähne.|der Mund|gigi
n|das|Haar|Haare|Sie hat lange Haare.|der Kopf|rambut
n|der|Hals|Hälse|Ich habe Halsschmerzen.|der Kopf|leher, tenggorokan
n|der|Arm|Arme|Mein Arm tut weh.|das Bein|lengan
n|die|Hand|Hände|Wasch dir die Hände!|der Arm|tangan
n|der|Finger|Finger|Ich habe zehn Finger.|die Hand|jari
n|das|Bein|Beine|Er hat lange Beine.|der Arm|kaki
n|der|Fuß|Füße|Mein Fuß tut weh.|das Bein|telapak kaki
n|der|Bauch|Bäuche|Ich habe Bauchschmerzen.|der Rücken|perut
n|der|Rücken|Rücken|Mein Rücken tut weh.|der Bauch|punggung
n|der|Arzt|Ärzte|Ich gehe zum Arzt.|die Ärztin|dokter (lk)
n|die|Ärztin|Ärztinnen|Die Ärztin ist sehr nett.|der Arzt|dokter (pr)
n|die|Praxis|Praxen|Die Praxis öffnet um acht.|der Arzt|tempat praktik
n|das|Krankenhaus|Krankenhäuser|Er liegt im Krankenhaus.|der Arzt|rumah sakit
n|die|Apotheke|Apotheken|Die Apotheke ist um die Ecke.|das Medikament|apotek
n|das|Medikament|Medikamente|Nimm das Medikament zweimal am Tag.|die Tablette|obat
n|die|Tablette|Tabletten|Nehmen Sie eine Tablette.|das Medikament|tablet
n|das|Fieber|—|Das Kind hat Fieber.|krank|demam
n|der|Schnupfen|—|Ich habe Schnupfen.|die Erkältung|pilek
n|die|Erkältung|Erkältungen|Ich habe eine Erkältung.|der Schnupfen|masuk angin
n|pl|Schmerzen||Ich habe Schmerzen.|wehtun|rasa sakit
n|der|Termin|Termine|Ich habe um zehn einen Termin.|die Uhrzeit|janji temu
n|die|Versichertenkarte|Versichertenkarten|Haben Sie Ihre Versichertenkarte?|die Praxis|kartu asuransi
v|wehtun|tut weh|hat wehgetan|Mein Kopf tut weh.|der Schmerz|sakit (bagian tubuh)
v|liegen|liegt|hat gelegen|Ich liege im Bett.|stehen|berbaring
a|krank|||Ich bin krank.|≠gesund|sakit
a|müde|||Ich bin sehr müde.|≠wach|lelah, mengantuk
a|wach|||Bist du schon wach?|≠müde|terjaga
a|fit|||Ich fühle mich fit.|gesund|bugar
a|schlecht|||Mir ist schlecht.|≠gut|buruk, mual
a|gut|||Mir geht es gut.|≠schlecht|baik`},
arbeit:{t:'Arbeit & Beruf',w:`n|die|Arbeit|Arbeiten|Die Arbeit beginnt um acht.|der Beruf|pekerjaan
n|der|Beruf|Berufe|Was sind Sie von Beruf?|die Arbeit|profesi
n|der|Job|Jobs|Ich suche einen Job.|die Arbeit|pekerjaan
n|die|Firma|Firmen|Die Firma ist in Hamburg.|das Büro|perusahaan
n|das|Büro|Büros|Das Büro ist im zweiten Stock.|die Firma|kantor
n|der|Chef|Chefs|Mein Chef ist nett.|die Chefin|atasan (lk)
n|die|Chefin|Chefinnen|Die Chefin hat heute Geburtstag.|der Chef|atasan (pr)
n|der|Kollege|Kollegen|Mein Kollege kommt aus Polen.|die Kollegin|rekan kerja (lk)
n|die|Kollegin|Kolleginnen|Meine Kollegin hilft mir.|der Kollege|rekan kerja (pr)
n|der|Lehrer|Lehrer|Der Lehrer erklärt die Grammatik.|die Lehrerin|guru (lk)
n|die|Lehrerin|Lehrerinnen|Die Lehrerin ist geduldig.|der Lehrer|guru (pr)
n|der|Koch|Köche|Der Koch arbeitet im Restaurant.|die Köchin|juru masak
n|der|Kellner|Kellner|Der Kellner bringt die Karte.|die Kellnerin|pelayan
n|die|Kellnerin|Kellnerinnen|Die Kellnerin ist freundlich.|der Kellner|pelayan (pr)
n|der|Pfleger|Pfleger|Der Pfleger arbeitet im Krankenhaus.|die Pflegerin|perawat (lk)
n|die|Pflegerin|Pflegerinnen|Die Pflegerin hilft den Patienten.|der Pfleger|perawat (pr)
n|der|Ingenieur|Ingenieure|Mein Vater ist Ingenieur.|die Ingenieurin|insinyur
n|der|Verkäufer|Verkäufer|Der Verkäufer arbeitet im Laden.|der Kunde|penjual
n|der|Fahrer|Fahrer|Der Fahrer wartet.|das Auto|sopir
n|der|Student|Studenten|Der Student lernt viel.|die Studentin|mahasiswa
n|die|Studentin|Studentinnen|Die Studentin wohnt im Wohnheim.|der Student|mahasiswi
n|die|Pause|Pausen|Um zwölf haben wir Pause.|die Arbeit|istirahat
n|der|Computer|Computer|Ich arbeite am Computer.|der Laptop|komputer
n|der|Laptop|Laptops|Mein Laptop ist neu.|der Computer|laptop
n|das|Papier|Papiere|Ich brauche Papier.|der Stift|kertas
n|die|Besprechung|Besprechungen|Die Besprechung ist um zehn.|der Termin|rapat
n|die|Stunde|Stunden|Ich arbeite acht Stunden.|die Minute|jam (durasi)
v|arbeiten|arbeitet|hat gearbeitet|Ich arbeite im Büro.|die Arbeit|bekerja
v|verdienen|verdient|hat verdient|Sie verdient gut.|das Geld|berpenghasilan
v|anfangen|fängt an|hat angefangen|Die Arbeit fängt um acht an.|≠aufhören|mulai
v|beginnen|beginnt|hat begonnen|Der Kurs beginnt morgen.|≠enden|mulai
v|schreiben|schreibt|hat geschrieben|Ich schreibe eine E-Mail.|lesen|menulis
v|telefonieren|telefoniert|hat telefoniert|Er telefoniert mit dem Chef.|anrufen|menelepon
v|anrufen|ruft an|hat angerufen|Ich rufe dich morgen an.|telefonieren|menelepon
a|frei|||Am Sonntag habe ich frei.|≠besetzt|libur, bebas
a|fertig|||Ich bin fertig.|bereit|selesai
a|wichtig|||Das ist wichtig.|≠unwichtig|penting
a|pünktlich|||Bitte seien Sie pünktlich.|≠unpünktlich|tepat waktu`},
schule:{t:'Schule & Lernen',w:`n|die|Schule|Schulen|Die Kinder gehen zur Schule.|die Klasse|sekolah
n|die|Klasse|Klassen|In der Klasse sind 20 Schüler.|die Schule|kelas
n|der|Schüler|Schüler|Der Schüler macht Hausaufgaben.|die Schülerin|murid (lk)
n|die|Schülerin|Schülerinnen|Die Schülerin liest.|der Schüler|murid (pr)
n|der|Kurs|Kurse|Der Deutschkurs ist am Abend.|die Klasse|kursus
n|der|Unterricht|—|Der Unterricht beginnt um acht.|der Kurs|pelajaran
n|die|Hausaufgabe|Hausaufgaben|Ich mache meine Hausaufgaben.|die Übung|pekerjaan rumah
n|die|Übung|Übungen|Mach bitte die Übung drei.|die Aufgabe|latihan
n|die|Aufgabe|Aufgaben|Die Aufgabe ist leicht.|die Übung|tugas
n|die|Prüfung|Prüfungen|Die Prüfung ist im Juni.|der Test|ujian
n|der|Test|Tests|Morgen haben wir einen Test.|die Prüfung|tes
n|die|Frage|Fragen|Ich habe eine Frage.|die Antwort|pertanyaan
n|die|Antwort|Antworten|Die Antwort ist richtig.|die Frage|jawaban
n|das|Buch|Bücher|Das Buch ist interessant.|das Heft|buku
n|das|Heft|Hefte|Schreib das ins Heft.|das Buch|buku tulis
n|der|Stift|Stifte|Hast du einen Stift?|der Kuli|pena, pensil
n|der|Kuli|Kulis|Der Kuli ist blau.|der Stift|pulpen
n|das|Wörterbuch|Wörterbücher|Ich brauche ein Wörterbuch.|das Wort|kamus
n|die|Tafel|Tafeln|Der Lehrer schreibt an die Tafel.|die Kreide|papan tulis
n|die|Universität|Universitäten|Sie studiert an der Universität.|die Schule|universitas
n|die|Note|Noten|Ich habe eine gute Note.|die Prüfung|nilai
n|der|Fehler|Fehler|Der Satz hat einen Fehler.|richtig|kesalahan
v|lernen|lernt|hat gelernt|Ich lerne Deutsch.|lehren|belajar
v|studieren|studiert|hat studiert|Er studiert Medizin.|die Universität|kuliah
v|lesen|liest|hat gelesen|Sie liest ein Buch.|schreiben|membaca
v|hören|hört|hat gehört|Hör gut zu!|sehen|mendengar
v|wiederholen|wiederholt|hat wiederholt|Wiederholen Sie bitte.|noch einmal|mengulang
v|erklären|erklärt|hat erklärt|Kannst du das erklären?|verstehen|menjelaskan
v|üben|übt|hat geübt|Wir üben jeden Tag.|die Übung|berlatih
v|bestehen|besteht|hat bestanden|Ich habe die Prüfung bestanden.|die Prüfung|lulus (ujian)
a|richtig|||Die Antwort ist richtig.|≠falsch|benar
a|falsch|||Das ist falsch.|≠richtig|salah
a|leicht|||Die Übung ist leicht.|≠schwer|mudah
a|schwer|||Die Prüfung ist schwer.|≠leicht|sulit, berat
a|einfach|||Das ist ganz einfach.|≠schwierig|mudah, sederhana
a|interessant|||Der Kurs ist interessant.|≠langweilig|menarik
a|langweilig|||Der Film ist langweilig.|≠interessant|membosankan`},
reisen:{t:'Reisen & Verkehr',w:`n|der|Bahnhof|Bahnhöfe|Wo ist der Bahnhof?|der Zug|stasiun
n|der|Zug|Züge|Der Zug fährt um zehn.|der Bahnhof|kereta
n|das|Gleis|Gleise|Der Zug fährt von Gleis drei.|der Bahnsteig|jalur peron
n|der|Bus|Busse|Ich fahre mit dem Bus.|die Haltestelle|bus
n|die|Haltestelle|Haltestellen|Die Haltestelle ist hier.|der Bus|halte
n|die|U-Bahn|U-Bahnen|Die U-Bahn ist schnell.|die S-Bahn|kereta bawah tanah
n|die|S-Bahn|S-Bahnen|Die S-Bahn fährt zum Flughafen.|die U-Bahn|kereta komuter
n|die|Straßenbahn|Straßenbahnen|Die Straßenbahn kommt gleich.|der Bus|trem
n|das|Auto|Autos|Mein Auto ist rot.|das Fahrrad|mobil
n|das|Fahrrad|Fahrräder|Ich fahre mit dem Fahrrad.|das Auto|sepeda
n|das|Taxi|Taxis|Wir nehmen ein Taxi.|das Auto|taksi
n|das|Flugzeug|Flugzeuge|Das Flugzeug landet um acht.|der Flughafen|pesawat
n|der|Flughafen|Flughäfen|Der Flughafen ist weit.|das Flugzeug|bandara
n|der|Flug|Flüge|Der Flug nach Jakarta dauert lange.|fliegen|penerbangan
n|die|Fahrkarte|Fahrkarten|Ich kaufe eine Fahrkarte.|das Ticket|tiket
n|das|Ticket|Tickets|Hast du das Ticket?|die Fahrkarte|tiket
n|die|Abfahrt|Abfahrten|Die Abfahrt ist um 9:15 Uhr.|≠die Ankunft|keberangkatan
n|die|Ankunft|Ankünfte|Die Ankunft ist um zwölf.|≠die Abfahrt|kedatangan
n|die|Reise|Reisen|Gute Reise!|der Urlaub|perjalanan
n|der|Urlaub|Urlaube|Im Urlaub fahre ich ans Meer.|die Ferien|cuti, liburan
n|das|Hotel|Hotels|Das Hotel ist im Zentrum.|das Zimmer|hotel
n|der|Koffer|Koffer|Mein Koffer ist schwer.|die Tasche|koper
n|der|Stadtplan|Stadtpläne|Haben Sie einen Stadtplan?|die Karte|peta kota
n|die|Verspätung|Verspätungen|Der Zug hat Verspätung.|pünktlich|keterlambatan
v|fahren|fährt|ist gefahren|Wir fahren nach Salzburg.|fliegen|berkendara, pergi
v|fliegen|fliegt|ist geflogen|Ich fliege nach Berlin.|fahren|terbang
v|gehen|geht|ist gegangen|Ich gehe zu Fuß.|kommen|pergi, berjalan
v|einsteigen|steigt ein|ist eingestiegen|Bitte einsteigen!|≠aussteigen|naik (kendaraan)
v|aussteigen|steigt aus|ist ausgestiegen|Ich steige hier aus.|≠einsteigen|turun (kendaraan)
v|umsteigen|steigt um|ist umgestiegen|In Köln steigen wir um.|einsteigen|ganti kendaraan
v|ankommen|kommt an|ist angekommen|Der Zug kommt um zehn an.|≠abfahren|tiba
v|abfahren|fährt ab|ist abgefahren|Der Bus fährt gleich ab.|≠ankommen|berangkat
v|warten|wartet|hat gewartet|Ich warte auf den Bus.|die Haltestelle|menunggu
v|reisen|reist|ist gereist|Wir reisen gern.|die Reise|bepergian
a|schnell|||Der Zug ist schnell.|≠langsam|cepat
a|langsam|||Der Bus ist langsam.|≠schnell|lambat
a|weit|||Der Flughafen ist weit.|≠nah|jauh
a|nah|||Die Haltestelle ist nah.|≠weit|dekat
a|direkt|||Der Zug fährt direkt nach Bern.|umsteigen|langsung`},
stadt:{t:'Stadt & Wege',w:`n|der|Platz|Plätze|Der Platz ist groß.|die Straße|alun-alun, tempat
n|die|Kreuzung|Kreuzungen|An der Kreuzung links.|die Ampel|persimpangan
n|die|Ampel|Ampeln|Die Ampel ist rot.|die Kreuzung|lampu lalu lintas
n|die|Ecke|Ecken|Die Bank ist an der Ecke.|die Kreuzung|sudut
n|die|Brücke|Brücken|Wir gehen über die Brücke.|der Fluss|jembatan
n|der|Fluss|Flüsse|Der Fluss heißt Rhein.|die Brücke|sungai
n|die|Bank|Banken|Die Bank öffnet um neun.|das Geld|bank
n|die|Post|—|Ich gehe zur Post.|der Brief|kantor pos
n|die|Kirche|Kirchen|Die Kirche ist alt.|der Turm|gereja
n|das|Museum|Museen|Das Museum ist montags geschlossen.|die Kunst|museum
n|das|Kino|Kinos|Wir gehen ins Kino.|der Film|bioskop
n|der|Park|Parks|Im Park spielen Kinder.|der Garten|taman
n|das|Zentrum|Zentren|Das Hotel liegt im Zentrum.|die Stadt|pusat kota
n|das|Rathaus|Rathäuser|Das Rathaus ist am Marktplatz.|das Amt|balai kota
n|die|Polizei|—|Ruf die Polizei!|der Notruf|polisi
n|der|Weg|Wege|Ist das der Weg zum Bahnhof?|die Straße|jalan, rute
n|die|Richtung|Richtungen|In welche Richtung muss ich gehen?|der Weg|arah
n|das|Schild|Schilder|Das Schild sagt: Bitte nicht rauchen.|die Information|papan tanda
v|abbiegen|biegt ab|ist abgebogen|Biegen Sie links ab.|geradeaus|berbelok
v|zeigen|zeigt|hat gezeigt|Können Sie mir den Weg zeigen?|erklären|menunjukkan
v|parken|parkt|hat geparkt|Hier darf man nicht parken.|das Auto|parkir
v|überqueren|überquert|hat überquert|Überquere die Straße an der Ampel.|die Straße|menyeberang
a|links|||Die Post ist links.|≠rechts|kiri
a|rechts|||Gehen Sie nach rechts.|≠links|kanan
a|geradeaus|||Gehen Sie immer geradeaus.|abbiegen|lurus
a|hier|||Ich wohne hier.|≠dort|di sini
a|dort|||Dort ist die Bank.|≠hier|di sana
a|gegenüber|||Das Café ist gegenüber.|neben|di seberang`},
zeit:{t:'Zeit & Termine',w:`n|der|Tag|Tage|Der Tag ist schön.|die Nacht|hari
n|die|Woche|Wochen|Die Woche hat sieben Tage.|der Monat|minggu
n|der|Monat|Monate|Der Monat Mai ist warm.|das Jahr|bulan
n|das|Jahr|Jahre|Das Jahr hat zwölf Monate.|der Monat|tahun
n|die|Minute|Minuten|Warte fünf Minuten.|die Stunde|menit
n|die|Uhrzeit|Uhrzeiten|Wie ist die Uhrzeit?|die Uhr|jam (waktu)
n|der|Morgen|Morgen|Am Morgen trinke ich Kaffee.|der Abend|pagi
n|der|Vormittag|Vormittage|Am Vormittag lerne ich.|der Nachmittag|siang (sebelum jam 12)
n|der|Mittag|Mittage|Am Mittag esse ich.|die Mitternacht|tengah hari
n|der|Nachmittag|Nachmittage|Am Nachmittag habe ich frei.|der Vormittag|sore
n|der|Abend|Abende|Am Abend sehe ich fern.|der Morgen|malam (sore)
n|die|Nacht|Nächte|Gute Nacht!|der Tag|malam
n|das|Wochenende|Wochenenden|Am Wochenende schlafe ich lange.|die Woche|akhir pekan
n|der|Montag|Montage|Am Montag arbeite ich.|der Dienstag|Senin
n|der|Dienstag|Dienstage|Am Dienstag habe ich Kurs.|der Mittwoch|Selasa
n|der|Mittwoch|Mittwoche|Am Mittwoch gehe ich schwimmen.|der Donnerstag|Rabu
n|der|Donnerstag|Donnerstage|Am Donnerstag kommt Oma.|der Freitag|Kamis
n|der|Freitag|Freitage|Am Freitag feiern wir.|der Samstag|Jumat
n|der|Samstag|Samstage|Am Samstag kaufe ich ein.|der Sonntag|Sabtu
n|der|Sonntag|Sonntage|Am Sonntag ist alles ruhig.|der Samstag|Minggu
n|der|Januar|—|Im Januar ist es kalt.|der Februar|Januari
n|der|Juli|—|Im Juli ist es heiß.|der August|Juli
n|der|Frühling|Frühlinge|Im Frühling blühen die Blumen.|der Sommer|musim semi
n|der|Sommer|Sommer|Im Sommer ist es warm.|der Winter|musim panas
n|der|Herbst|Herbste|Im Herbst fallen die Blätter.|der Frühling|musim gugur
n|der|Winter|Winter|Im Winter schneit es.|der Sommer|musim dingin
n|der|Kalender|Kalender|Ich schreibe den Termin in den Kalender.|der Termin|kalender
v|dauern|dauert|hat gedauert|Der Film dauert zwei Stunden.|die Zeit|berlangsung
v|aufstehen|steht auf|ist aufgestanden|Ich stehe um sieben auf.|schlafen|bangun
a|heute|||Heute ist Montag.|morgen|hari ini
a|morgen|||Morgen habe ich Zeit.|gestern|besok
a|gestern|||Gestern war ich krank.|morgen|kemarin
a|jetzt|||Ich muss jetzt gehen.|später|sekarang
a|später|||Bis später!|≠früher|nanti
a|früh|||Ich stehe früh auf.|≠spät|pagi, awal
a|spät|||Es ist schon spät.|≠früh|terlambat, larut
a|immer|||Ich trinke immer Tee.|≠nie|selalu
a|oft|||Wir gehen oft schwimmen.|≠selten|sering
a|manchmal|||Manchmal koche ich.|oft|kadang-kadang
a|nie|||Ich rauche nie.|≠immer|tidak pernah
a|bald|||Bis bald!|später|segera`},
wetter:{t:'Wetter',w:`n|das|Wetter|—|Wie ist das Wetter?|der Himmel|cuaca
n|die|Sonne|Sonnen|Die Sonne scheint.|der Mond|matahari
n|der|Regen|—|Der Regen ist stark.|der Schnee|hujan
n|der|Schnee|—|Der Schnee ist weiß.|der Regen|salju
n|der|Wind|Winde|Der Wind ist kalt.|der Sturm|angin
n|die|Wolke|Wolken|Am Himmel sind viele Wolken.|die Sonne|awan
n|der|Himmel|—|Der Himmel ist blau.|die Wolke|langit
n|der|Grad|Grad|Es sind 25 Grad.|die Temperatur|derajat
n|die|Temperatur|Temperaturen|Die Temperatur ist hoch.|das Grad|suhu
v|regnen|regnet|hat geregnet|Es regnet heute.|der Regen|hujan (turun)
v|schneien|schneit|hat geschneit|Im Winter schneit es.|der Schnee|turun salju
v|scheinen|scheint|hat geschienen|Die Sonne scheint.|die Sonne|bersinar
a|warm|||Heute ist es warm.|≠kalt|hangat
a|kalt|||Im Winter ist es kalt.|≠warm|dingin
a|heiß|||Im Sommer ist es heiß.|≠kalt|panas
a|sonnig|||Morgen wird es sonnig.|≠bewölkt|cerah
a|windig|||Es ist sehr windig.|der Wind|berangin
a|nass|||Die Straße ist nass.|≠trocken|basah
a|trocken|||Die Wäsche ist trocken.|≠nass|kering`},
freizeit:{t:'Freizeit & Hobbys',w:`n|die|Freizeit|—|In der Freizeit lese ich.|das Hobby|waktu luang
n|der|Sport|—|Sport macht Spaß.|das Fitnessstudio|olahraga
n|der|Fußball|Fußbälle|Wir spielen Fußball.|der Ball|sepak bola
n|der|Ball|Bälle|Der Ball ist rund.|spielen|bola
n|das|Schwimmbad|Schwimmbäder|Das Schwimmbad ist im Sommer offen.|schwimmen|kolam renang
n|die|Musik|—|Ich höre gern Musik.|das Lied|musik
n|das|Lied|Lieder|Das Lied ist schön.|die Musik|lagu
n|die|Gitarre|Gitarren|Er spielt Gitarre.|das Klavier|gitar
n|der|Film|Filme|Der Film ist lustig.|das Kino|film
n|das|Spiel|Spiele|Das Spiel beginnt um drei.|spielen|permainan
n|das|Foto|Fotos|Ich mache ein Foto.|fotografieren|foto
n|der|Ausflug|Ausflüge|Am Sonntag machen wir einen Ausflug.|die Reise|tamasya
n|das|Meer|Meere|Im Urlaub fahren wir ans Meer.|der Strand|laut
n|der|Strand|Strände|Der Strand ist schön.|das Meer|pantai
n|der|Berg|Berge|Wir wandern in den Bergen.|das Tal|gunung
n|der|Wald|Wälder|Im Wald ist es ruhig.|der Baum|hutan
n|die|Karte|Karten|Ich habe zwei Karten für das Konzert.|das Ticket|tiket (acara)
n|das|Konzert|Konzerte|Das Konzert ist am Samstag.|die Musik|konser
n|der|Spaß|—|Das macht Spaß!|lustig|kesenangan
v|schwimmen|schwimmt|ist geschwommen|Ich schwimme gern.|das Schwimmbad|berenang
v|wandern|wandert|ist gewandert|Wir wandern im Schwarzwald.|der Berg|mendaki, jalan kaki jauh
v|tanzen|tanzt|hat getanzt|Sie tanzt gut.|die Musik|menari
v|singen|singt|hat gesungen|Er singt ein Lied.|das Lied|menyanyi
v|malen|malt|hat gemalt|Das Kind malt ein Bild.|das Bild|melukis
v|fotografieren|fotografiert|hat fotografiert|Er fotografiert gern.|das Foto|memotret
v|treffen|trifft|hat getroffen|Ich treffe meine Freunde.|sehen|bertemu
v|sehen|sieht|hat gesehen|Wir sehen einen Film.|hören|melihat
v|fernsehen|sieht fern|hat ferngesehen|Am Abend sehe ich fern.|der Fernseher|menonton TV
v|mitkommen|kommt mit|ist mitgekommen|Kommst du mit ins Kino?|zusammen|ikut
a|gern|||Ich lese gern.|lieber|dengan senang (suka)
a|lustig|||Der Film ist lustig.|≠ernst|lucu
a|toll|||Das Konzert war toll!|super|hebat
a|super|||Super, das machen wir!|toll|super, keren`},
aemter:{t:'Ämter & Formulare',w:`n|das|Amt|Ämter|Ich gehe zum Amt.|das Formular|kantor (pemerintah)
n|das|Formular|Formulare|Füllen Sie bitte das Formular aus.|das Amt|formulir
n|die|Unterschrift|Unterschriften|Hier fehlt Ihre Unterschrift.|unterschreiben|tanda tangan
n|das|Geburtsdatum|Geburtsdaten|Geburtsdatum: 12.03.2001.|der Geburtsort|tanggal lahir
n|der|Geburtsort|Geburtsorte|Geburtsort: Bandung.|das Geburtsdatum|tempat lahir
n|die|Staatsangehörigkeit|Staatsangehörigkeiten|Staatsangehörigkeit: indonesisch.|das Land|kewarganegaraan
n|die|Postleitzahl|Postleitzahlen|Wie ist die Postleitzahl?|die Adresse|kode pos
n|der|Wohnort|Wohnorte|Wohnort: Leipzig.|die Adresse|tempat tinggal
n|das|Geschlecht|Geschlechter|Geschlecht: weiblich.|männlich|jenis kelamin
n|die|Anmeldung|Anmeldungen|Die Anmeldung ist im Erdgeschoss.|anmelden|pendaftaran
n|das|Visum|Visa|Ich brauche ein Visum.|der Pass|visa
n|die|Nummer|Nummern|Ziehen Sie bitte eine Nummer.|warten|nomor
n|der|Brief|Briefe|Ich schreibe einen Brief.|die E-Mail|surat
n|die|Briefmarke|Briefmarken|Eine Briefmarke kostet 95 Cent.|der Brief|perangko
n|das|Paket|Pakete|Das Paket kommt morgen.|die Post|paket
v|ausfüllen|füllt aus|hat ausgefüllt|Bitte füllen Sie das Formular aus.|das Formular|mengisi (formulir)
v|unterschreiben|unterschreibt|hat unterschrieben|Unterschreiben Sie hier.|die Unterschrift|menandatangani
v|anmelden|meldet an|hat angemeldet|Ich melde mich zum Kurs an.|die Anmeldung|mendaftar
v|schicken|schickt|hat geschickt|Ich schicke dir ein Paket.|bekommen|mengirim
v|bekommen|bekommt|hat bekommen|Ich bekomme einen Brief.|schicken|menerima
a|männlich|||Geschlecht: männlich.|≠weiblich|laki-laki
a|weiblich|||Geschlecht: weiblich.|≠männlich|perempuan
a|geboren|||Ich bin 2001 geboren.|das Geburtsdatum|lahir`},
medien:{t:'Medien',w:`n|das|Handy|Handys|Mein Handy ist kaputt.|das Telefon|ponsel
n|das|Telefon|Telefone|Das Telefon klingelt.|das Handy|telepon
n|das|Internet|—|Ich suche das im Internet.|die Webseite|internet
n|die|Nachricht|Nachrichten|Ich schicke dir eine Nachricht.|die E-Mail|pesan, berita
n|die|Zeitung|Zeitungen|Opa liest die Zeitung.|die Zeitschrift|koran
n|die|Zeitschrift|Zeitschriften|Die Zeitschrift ist neu.|die Zeitung|majalah
n|das|Radio|Radios|Ich höre Radio.|der Fernseher|radio
n|das|Programm|Programme|Was kommt heute im Programm?|der Fernseher|acara, program
n|die|Webseite|Webseiten|Die Webseite ist gut.|das Internet|situs web
n|das|Passwort|Passwörter|Ich habe mein Passwort vergessen.|das Handy|kata sandi
v|klingeln|klingelt|hat geklingelt|Das Telefon klingelt.|das Telefon|berdering
v|vergessen|vergisst|hat vergessen|Ich vergesse oft mein Passwort.|≠sich erinnern|lupa
a|online|||Ich bin online.|≠offline|daring
a|wieder|||Ruf mich bitte wieder an.|noch einmal|lagi`},
umwelt:{t:'Natur & Umwelt',w:`n|die|Natur|—|Ich liebe die Natur.|die Umwelt|alam
n|die|Umwelt|—|Wir schützen die Umwelt.|die Natur|lingkungan
n|der|Baum|Bäume|Der Baum ist alt.|der Wald|pohon
n|die|Blume|Blumen|Die Blume ist gelb.|der Garten|bunga
n|das|Tier|Tiere|Im Wald leben viele Tiere.|die Pflanze|binatang
n|die|Pflanze|Pflanzen|Die Pflanze braucht Wasser.|die Blume|tanaman
n|der|Vogel|Vögel|Der Vogel singt.|das Tier|burung
n|das|Eichhörnchen|Eichhörnchen|Das Eichhörnchen sammelt Nüsse.|der Baum|tupai
n|der|Müll|—|Wohin kommt der Müll?|die Mülltonne|sampah
n|die|Mülltonne|Mülltonnen|Die Mülltonne ist voll.|der Müll|tong sampah
n|die|Flasche|Flaschen|Die Flasche kommt in den Glascontainer.|das Glas|botol
n|das|Plastik|—|Plastik kommt in den gelben Sack.|der Müll|plastik
n|der|See|Seen|Der See ist tief.|der Fluss|danau
v|sammeln|sammelt|hat gesammelt|Fritzi sammelt Eicheln.|finden|mengumpulkan
v|wachsen|wächst|ist gewachsen|Der Baum wächst langsam.|groß|tumbuh
v|trennen|trennt|hat getrennt|Wir trennen den Müll.|der Müll|memisahkan
a|voll|||Die Tonne ist voll.|≠leer|penuh
a|leer|||Die Flasche ist leer.|≠voll|kosong`},
alltag:{t:'Alltag & Haushalt',w:`n|der|Alltag|—|Mein Alltag ist oft stressig.|die Woche|keseharian
n|die|Zahnbürste|Zahnbürsten|Wo ist meine Zahnbürste?|die Zahnpasta|sikat gigi
n|das|Handtuch|Handtücher|Das Handtuch ist nass.|die Dusche|handuk
n|die|Dusche|Duschen|Die Dusche ist kalt.|das Bad|pancuran mandi
n|die|Seife|Seifen|Wasch die Hände mit Seife.|das Wasser|sabun
n|der|Spiegel|Spiegel|Der Spiegel hängt im Bad.|das Bad|cermin
n|die|Uhr|Uhren|Die Uhr ist schon zehn.|die Zeit|jam
n|das|Geschenk|Geschenke|Das Geschenk ist für dich.|der Geburtstag|hadiah
n|die|Einladung|Einladungen|Danke für die Einladung!|die Party|undangan
n|die|Zeit|Zeiten|Ich habe keine Zeit.|die Uhr|waktu
n|die|Idee|Ideen|Das ist eine gute Idee.|der Plan|ide
n|die|Hilfe|—|Danke für die Hilfe.|helfen|bantuan
n|das|Problem|Probleme|Kein Problem!|die Lösung|masalah
n|der|Plan|Pläne|Was ist dein Plan?|die Idee|rencana
n|die|Kerze|Kerzen|Die Kerze brennt.|das Licht|lilin
n|das|Licht|Lichter|Mach bitte das Licht an.|die Lampe|cahaya, lampu
n|der|Müll|—|Bring bitte den Müll raus.|die Mülltonne|sampah
n|die|Pflanze|Pflanzen|Die Pflanze steht am Fenster.|die Blume|tanaman
v|haben|hat|hat gehabt|Ich habe einen Hund.|sein|punya
v|sein|ist|ist gewesen|Ich bin müde.|haben|adalah, berada
v|werden|wird|ist geworden|Es wird kalt.|sein|menjadi
v|machen|macht|hat gemacht|Was machst du?|tun|membuat, melakukan
v|tun|tut|hat getan|Was kann ich für Sie tun?|machen|melakukan
v|können|kann|hat gekonnt|Ich kann schwimmen.|dürfen|bisa
v|müssen|muss|hat gemusst|Ich muss arbeiten.|sollen|harus
v|wollen|will|hat gewollt|Ich will nach Hause.|möchten|mau
v|dürfen|darf|hat gedurft|Darf ich reinkommen?|können|boleh
v|stehen|steht|hat gestanden|Die Lampe steht neben dem Sofa.|liegen|berdiri
v|sitzen|sitzt|hat gesessen|Ich sitze am Tisch.|stehen|duduk
v|legen|legt|hat gelegt|Ich lege das Buch auf den Tisch.|stellen|meletakkan (berbaring)
v|stellen|stellt|hat gestellt|Stell die Flasche in den Kühlschrank.|legen|meletakkan (berdiri)
v|bringen|bringt|hat gebracht|Bring bitte Brot mit.|holen|membawa
v|holen|holt|hat geholt|Ich hole die Kinder ab.|bringen|mengambil, menjemput
v|denken|denkt|hat gedacht|Ich denke an dich.|glauben|berpikir
v|glauben|glaubt|hat geglaubt|Ich glaube, er kommt.|denken|percaya, kira
v|lachen|lacht|hat gelacht|Wir lachen viel.|≠weinen|tertawa
v|weinen|weint|hat geweint|Das Baby weint.|≠lachen|menangis
v|laufen|läuft|ist gelaufen|Ich laufe jeden Morgen.|gehen|berlari, berjalan
v|bleiben|bleibt|ist geblieben|Ich bleibe heute zu Hause.|gehen|tinggal, tetap
v|gehören|gehört|hat gehört|Das Buch gehört mir.|haben|milik
v|duschen|duscht|hat geduscht|Ich dusche am Morgen.|die Dusche|mandi (pancuran)
v|rauchen|raucht|hat geraucht|Hier darf man nicht rauchen.|die Zigarette|merokok
a|viel|||Ich habe viel Arbeit.|≠wenig|banyak
a|wenig|||Ich habe wenig Zeit.|≠viel|sedikit
a|alles|||Alles ist gut.|≠nichts|semua
a|nichts|||Ich verstehe nichts.|≠alles|tidak ada apa-apa
a|ja|||Ja, gerne!|≠nein|ya
a|nein|||Nein, danke.|≠ja|tidak
a|gerne|||Kommst du mit? – Gerne!|gern|dengan senang hati
a|sehr|||Das ist sehr gut.|ganz|sangat
a|noch|||Ich bin noch müde.|schon|masih
a|schon|||Ich bin schon fertig.|noch|sudah`}
};
