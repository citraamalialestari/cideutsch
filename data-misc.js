/* Konten lain: level, ujian, pelafalan, santai/formal, Sprechen, Schreiben, Lesen/Hören, rencana */
window.LEVELS = [
 {lv:"A1",n:"Pemula",d:"Memahami dan memakai ungkapan sehari-hari yang sangat sederhana.",c:["Memperkenalkan diri dan orang lain","Bertanya dan menjawab soal tempat tinggal, orang yang dikenal, barang milik","Mengisi formulir sederhana (nama, alamat, tanggal lahir)","Memahami angka, harga, jam","Berbicara jika lawan bicara pelan dan jelas"]},
 {lv:"A2",n:"Dasar",d:"Berkomunikasi dalam situasi rutin yang langsung dan sederhana.",c:["Menceritakan masa lalu, keluarga, pendidikan, pekerjaan","Berbelanja, menanyakan arah, ke dokter","Memahami pengumuman dan pesan pendek","Menulis pesan atau email pendek","Membuat janji dan rencana bersama"]},
 {lv:"B1",n:"Mandiri",d:"Mengatasi sebagian besar situasi saat bepergian dan bekerja di negara berbahasa Jerman.",c:["Memahami poin utama dari bahasa standar yang jelas","Menceritakan pengalaman, harapan, rencana dengan alasan","Menulis email pribadi dan resmi, serta opini di forum","Memberi presentasi singkat dan menjawab pertanyaan","Berdiskusi, setuju/tidak setuju, membuat usulan"]}
];
window.EXAM = [
 {lv:"A1",n:"Goethe-Zertifikat A1: Start Deutsch 1",p:[["Hören","sekitar 20 menit","Percakapan sehari-hari, pesan telepon, pengumuman"],["Lesen","25 menit","Catatan pendek, iklan kecil, papan informasi"],["Schreiben","20 menit","Mengisi formulir + menulis pesan pendek"],["Sprechen","sekitar 15 menit, berkelompok","Perkenalan diri, tanya-jawab, membuat permintaan"]]},
 {lv:"A2",n:"Goethe-Zertifikat A2",p:[["Hören","sekitar 30 menit","Percakapan, pengumuman, wawancara radio, pesan telepon"],["Lesen","sekitar 30 menit","Artikel pendek, email, iklan, papan informasi"],["Schreiben","sekitar 30 menit","Pesan/email pendek tentang kehidupan sehari-hari"],["Sprechen","15 menit, berpasangan","Tanya-jawab pribadi, bercerita, merencanakan sesuatu bersama"]]},
 {lv:"B1",n:"Goethe-Zertifikat B1 (modular)",p:[["Lesen","65 menit","Blog, email, artikel, iklan, petunjuk tertulis"],["Hören","40 menit","Pengumuman, ceramah pendek, percakapan, diskusi radio"],["Schreiben","60 menit","Email pribadi, email formal, opini di forum"],["Sprechen","sekitar 15 menit, berpasangan","Merencanakan bersama, presentasi, menjawab pertanyaan"]]}
];

window.ALFABET = [["A","aa"],["B","béé"],["C","tséé"],["D","déé"],["E","éé"],["F","èf"],["G","géé"],["H","haa"],["I","ii"],["J","yot"],["K","kaa"],["L","èl"],["M","èm"],["N","èn"],["O","oo"],["P","péé"],["Q","kuu"],["R","èr"],["S","ès"],["T","téé"],["U","uu"],["V","fau"],["W","véé"],["X","iks"],["Y","ÜP-si-lon"],["Z","tsèt"],["Ä","éé (a-umlaut)"],["Ö","öö (o-umlaut)"],["Ü","üü (u-umlaut)"],["ß","ès-TSÈT"]];
/* nama huruf untuk dibacakan mesin suara */
window.LETTER_SAY = {A:"A",B:"Be",C:"Ze",D:"De",E:"E",F:"Eff",G:"Ge",H:"Ha",I:"I",J:"Jott",K:"Ka",L:"Ell",M:"Emm",N:"Enn",O:"O",P:"Pe",Q:"Ku",R:"Err",S:"Ess",T:"Te",U:"U",V:"Vau",W:"We",X:"Ix",Y:"Ypsilon",Z:"Zett","Ä":"Ä","Ö":"Ö","Ü":"Ü","ß":"Eszett"};

window.SOUNDS = [
 {t:"ch setelah i, e, ä, ö, ü, ei, eu (ich-Laut)",x:"Bunyi lembut berdesis. Letakkan lidah seperti mau bilang \"y\" di \"ya\", lalu hembuskan udara tanpa suara. Jangan dibaca \"k\" dan jangan \"sy\" penuh. Di aplikasi ini ditulis <b>kh</b>.",w:[["ich","ikh","saya"],["nicht","nikht","tidak"],["sprechen","SYPRÈ-khen","berbicara"],["Milch","milkh","susu"],["leicht","laikht","mudah, ringan"],["euch","oikh","kalian (Akk.)"]]},
 {t:"ch setelah a, o, u, au (ach-Laut)",x:"Bunyi serak dari belakang tenggorokan, seperti \"kh\" di kata <i>akhir</i> atau <i>khusus</i>.",w:[["Buch","buukh","buku"],["acht","akht","delapan"],["Nacht","nakht","malam"],["noch","nokh","masih"],["auch","aukh","juga"],["kochen","KO-khen","memasak"]]},
 {t:"chs = ks",x:"Gabungan <b>chs</b> dibaca <b>ks</b>.",w:[["sechs","zèks","enam"],["wachsen","VAK-sen","tumbuh"],["nächste","NÉÉK-ste","berikutnya"]]},
 {t:"sch = sy",x:"Seperti \"sy\" di <i>syarat</i>, bibir agak maju.",w:[["Schule","SYUU-le","sekolah"],["schön","syöön","indah"],["Tisch","tish","meja"],["Flasche","FLA-sye","botol"]]},
 {t:"sp / st di awal kata = syp / syt",x:"Hanya di awal kata (atau awal bagian kata majemuk). Di tengah/akhir kata dibaca biasa: <i>Fenster</i> = FÈNS-ter.",w:[["sprechen","SYPRÈ-khen","berbicara"],["spielen","SYPII-len","bermain"],["Straße","SYTRAA-se","jalan"],["Stadt","sytat","kota"],["verstehen","fer-SYTÉÉ-en","mengerti"],["Fenster","FÈNS-ter","jendela (st biasa)"]]},
 {t:"ei vs ie",x:"Trik: baca <b>huruf kedua</b>. <b>ei</b> = ai, <b>ie</b> = ii.",w:[["mein","main","milikku"],["Wein","vain","anggur"],["drei","drai","tiga"],["Liebe","LII-be","cinta"],["vier","fiir","empat"],["Bier","biir","bir"]]},
 {t:"eu / äu = oi",x:"Dibaca <b>oi</b> seperti di <i>amboi</i>.",w:[["neu","noi","baru"],["heute","HOI-te","hari ini"],["Freund","froint","teman"],["Häuser","HOI-zer","rumah-rumah"],["träumen","TROI-men","bermimpi"]]},
 {t:"z = ts",x:"Selalu <b>ts</b>, juga di awal kata.",w:[["Zeit","tsait","waktu"],["zehn","tséén","sepuluh"],["Zug","tsuuk","kereta"],["Pizza","PIT-sa","pizza"],["Platz","plats","tempat"]]},
 {t:"w = v",x:"Bibir bawah menyentuh gigi atas, seperti v.",w:[["Wasser","VA-ser","air"],["wohnen","VOO-nen","tinggal"],["Wein","vain","anggur"],["Woche","VO-khe","minggu"]]},
 {t:"v = f (kebanyakan)",x:"Kata asli Jerman: <b>f</b>. Kata serapan asing: v (Vase, Visum, Klavier).",w:[["Vater","FAA-ter","ayah"],["viel","fiil","banyak"],["Vogel","FOO-gel","burung"],["Visum","VII-zum","visa (v)"]]},
 {t:"r",x:"Di awal/tengah kata: <b>r tenggorokan</b>, seperti berkumur pelan (mirip \"gh\" lembut). Kalau sulit, r Indonesia tetap dimengerti. Di akhir kata (-er, -r) bunyinya melemah menjadi \"a\" ringan.",w:[["rot","root","merah"],["Reise","RAI-ze","perjalanan"],["Brot","broot","roti"],["Lehrer","LÉÉ-rer","guru (akhir ≈ a)"],["vier","fiir","empat (akhir ≈ a)"]]},
 {t:"Umlaut ä, ö, ü",x:"<b>ä</b> = è terbuka. <b>ö</b> = bilang é, lalu bulatkan bibir seperti o. <b>ü</b> = bilang i, lalu bulatkan bibir seperti u. Lidah tidak bergerak, hanya bibir.",w:[["Bäcker","BÈ-ker","tukang roti"],["Käse","KÉÉ-ze","keju"],["schön","syöön","indah"],["Köln","köln","kota Köln"],["müde","MÜÜ-de","lelah"],["fünf","fünf","lima"],["Tür","tüür","pintu"]]},
 {t:"Huruf mati di akhir kata (Auslautverhärtung)",x:"Di akhir kata atau suku kata, <b>b → p</b>, <b>d → t</b>, <b>g → k</b>, <b>-ig → -ikh</b>. Begitu kata mendapat akhiran, bunyi aslinya kembali: Hund (hunt) → Hunde (HUN-de).",w:[["Hund","hunt","anjing"],["Tag","taak","hari"],["gelb","gèlp","kuning"],["Kind","kint","anak"],["Hunde","HUN-de","anjing-anjing"],["König","KÖÖ-nikh","raja"]]},
 {t:"Vokal panjang dan pendek",x:"Panjang: vokal + h (Bahn), vokal dobel (Boot), ie, atau vokal + satu konsonan. Pendek: vokal + konsonan dobel (Bett, Mutter) atau beberapa konsonan.",w:[["Staat","sytaat","negara (panjang)"],["Stadt","sytat","kota (pendek)"],["Beet","béét","bedeng (panjang)"],["Bett","bèt","kasur (pendek)"],["Ofen","OO-fen","oven (panjang)"],["offen","O-fen","terbuka (pendek)"]]}
];

window.ZAHLREGELN = [
 ["21–99 dibaca terbalik","Satuan dulu, lalu <b>und</b>, lalu puluhan. 21 = <i>einundzwanzig</i> (\"satu-dan-dua puluh\"). Jebakan ujian: 47 dan 74 terdengar mirip urutannya. Tulis satuan dulu saat mendengar!"],
 ["Puluhan","20 zwanzig, 30 drei<b>ß</b>ig (pakai ß, bukan z), 40 vierzig, 50 fünfzig, 60 sech<b>z</b>ig (tanpa s), 70 sieb<b>z</b>ig (tanpa en), 80 achtzig, 90 neunzig."],
 ["Ratusan & ribuan","Ditulis satu kata: 365 = dreihundertfünfundsechzig. 2027 (tahun) = zweitausendsiebenundzwanzig."],
 ["Jam santai","3:15 Viertel nach drei · 3:30 <b>halb vier</b> (setengah menuju empat!) · 3:45 Viertel vor vier · 3:25 fünf vor halb vier."],
 ["Jam resmi","Pengumuman memakai 24 jam: 15:30 = fünfzehn Uhr dreißig."],
 ["Tanggal","Pakai angka urutan: am <b>ersten</b>, <b>zweiten</b>, <b>dritten</b>, <b>siebten</b>, <b>achten</b> Mai; 1–19 + <b>-ten</b>, 20 ke atas + <b>-sten</b>: am zwanzigsten. Ditulis 3.5. = am dritten Mai."],
 ["Harga","3,49 € = drei Euro neunundvierzig. 0,99 € = neunundneunzig Cent."],
 ["Nomor telepon","Dibaca per angka atau per pasangan. Sering <b>zwo</b> untuk 2 agar tidak tertukar dengan drei."]
];

window.DUSIE = [
 ["Kata ganti","du (kamu) · ihr (kalian)","Sie (Anda/Anda semua)"],
 ["Kata kerja","du kommst · ihr kommt","Sie kommen"],
 ["Milik","dein / euer","Ihr (huruf besar)"],
 ["Akk. / Dat.","dich, dir · euch","Sie, Ihnen"],
 ["Perintah","Komm! / Kommt!","Kommen Sie!"],
 ["Kapan dipakai","teman, keluarga, anak, sesama mahasiswa, rekan yang menawarkan du","orang asing, kantor, toko, dosen, polisi, orang tua yang baru dikenal"],
 ["Sapaan nama","nama depan: Hallo Lisa!","Herr/Frau + nama keluarga: Guten Tag, Frau Weber!"]
];
window.BRIEF = [
 ["Pembuka","Hallo Lisa, / Liebe Lisa, / Lieber Tom, / Hi Tom,","Liebe Frau Weber, / Lieber Herr Braun,","Sehr geehrte Frau Weber, / Sehr geehrter Herr Braun, / Sehr geehrte Damen und Herren,"],
 ["Kalimat awal","danke für deine Nachricht!","vielen Dank für Ihre E-Mail.","vielen Dank für Ihr Schreiben vom 3. Mai."],
 ["Penutup isi","Schreib mir bald! / Ich freu mich auf deine Antwort!","Ich freue mich auf Ihre Antwort.","Über eine baldige Antwort würde ich mich freuen."],
 ["Salam akhir","Viele Grüße / Liebe Grüße / Bis bald / Dein(e) …","Viele Grüße / Herzliche Grüße","Mit freundlichen Grüßen"]
];
window.PAARE = [
 ["Hallo! / Hi!","Guten Tag!","Halo / selamat siang"],
 ["Tschüss! / Ciao!","Auf Wiedersehen!","Dah / sampai jumpa"],
 ["Wie geht's?","Wie geht es Ihnen?","Apa kabar?"],
 ["Danke dir!","Vielen Dank! / Herzlichen Dank!","Terima kasih"],
 ["Kein Ding! / Gerne!","Gern geschehen. / Keine Ursache.","Sama-sama"],
 ["Sorry!","Entschuldigen Sie bitte.","Maaf"],
 ["Hä? / Was?","Wie bitte?","Apa? (minta diulang)"],
 ["Kannst du mir helfen?","Könnten Sie mir bitte helfen?","Bisa bantu saya?"],
 ["Gib mir mal …","Könnten Sie mir bitte … geben?","Tolong berikan …"],
 ["Ich will …","Ich möchte … / Ich hätte gern …","Saya mau …"],
 ["Hast du Zeit?","Hätten Sie kurz Zeit?","Ada waktu?"],
 ["Keine Ahnung.","Das weiß ich leider nicht.","Saya tidak tahu"],
 ["Okay! / Passt!","Einverstanden. / Das passt mir gut.","Oke / setuju"],
 ["Nee, keine Lust.","Leider habe ich keine Zeit.","Tidak, terima kasih"],
 ["Echt?","Wirklich?","Serius?"],
 ["Super! / Cool!","Sehr schön! / Ausgezeichnet!","Bagus!"],
 ["Was geht?","Was kann ich für Sie tun?","Ada apa?"],
 ["Komm rein!","Kommen Sie bitte herein.","Silakan masuk"],
 ["Setz dich!","Nehmen Sie bitte Platz.","Silakan duduk"],
 ["Bis gleich!","Bis später. / Bis bald.","Sampai nanti"],
 ["Schreib mir!","Bitte kontaktieren Sie mich.","Hubungi saya"],
 ["Mir egal.","Das ist mir gleich. / Wie Sie möchten.","Terserah"],
 ["Guten Appetit! / Lass es dir schmecken!","Guten Appetit!","Selamat makan"],
 ["Gute Besserung!","Ich wünsche Ihnen gute Besserung.","Semoga lekas sembuh"],
 ["Alles Gute zum Geburtstag!","Herzlichen Glückwunsch zum Geburtstag!","Selamat ulang tahun"]
];

/* Sprechen */
window.SPRECHEN = [
 {lv:"A1",t:"Teil 1 · Sich vorstellen (memperkenalkan diri)",x:"Di kartu ada kata kunci: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby. Sebutkan semuanya dalam kalimat lengkap. Setelah itu penguji bisa minta kamu <b>mengeja</b> nama dan menyebut <b>angka</b> (nomor telepon/umur).",
  ex:[["Mein Name ist Rina Putri.","main NAA-me ist rina putri","Nama saya Rina Putri."],["Ich bin 24 Jahre alt.","ikh bin FIIR-unt-tsvan-tsikh YAA-re alt","Umur saya 24 tahun."],["Ich komme aus Indonesien.","ikh KO-me aus in-do-NÉÉ-zi-en","Saya dari Indonesia."],["Ich wohne in Bandung.","ikh VOO-ne in bandung","Saya tinggal di Bandung."],["Ich spreche Indonesisch, Englisch und ein bisschen Deutsch.","ikh SYPRÈ-khe in-do-NÉÉ-zish, ÈNG-lish unt ain BIS-khen doic","Saya bisa bahasa Indonesia, Inggris, dan sedikit Jerman."],["Ich bin Krankenpflegerin von Beruf.","ikh bin KRANG-ken-pflée-ge-rin fon be-RUUF","Saya perawat."],["Meine Hobbys sind Kochen und Lesen.","MAI-ne HO-bis zint KO-khen unt LÉÉ-zen","Hobi saya memasak dan membaca."]]},
 {lv:"A1",t:"Teil 2 · Fragen stellen und antworten",x:"Kamu mendapat kartu berisi <b>tema</b> dan <b>satu kata</b>. Buat pertanyaan dengan kata itu ke peserta lain, lalu jawab pertanyaannya. Tekan tombol untuk kartu latihan acak.",cards:true,
  ex:[["Was isst du zum Frühstück?","vas ist duu tsum FRÜÜ-sytük?","Contoh kartu Thema Essen, kata Frühstück: Kamu sarapan apa?"],["Ich esse Brot mit Käse.","ikh È-se broot mit KÉÉ-ze","Jawaban: Saya makan roti dengan keju."]]},
 {lv:"A1",t:"Teil 3 · Bitten formulieren",x:"Kamu melihat gambar benda (misalnya jendela, kopi, pena), lalu membuat <b>permintaan</b>. Rumus: <b>Können Sie bitte … ?</b> atau <b>Ich möchte …</b> atau imperatif + bitte.",
  ex:[["Können Sie bitte das Fenster öffnen?","KÖ-nen zii BI-te das FÈNS-ter ÖF-nen?","Bisakah Anda membuka jendela?"],["Gib mir bitte den Kuli!","gip miir BI-te déén KUU-li!","Tolong kasih pulpennya!"],["Ich möchte einen Kaffee, bitte.","ikh MÖKH-te AI-nen KA-féé, BI-te","Saya mau kopi."],["Darf ich Ihr Handy kurz benutzen?","darf ikh iir HÈN-di kurts be-NUT-sen?","Boleh saya pakai HP Anda sebentar?"]]},
 {lv:"A2",t:"Teil 1 · Fragen zur Person",x:"Kartu berisi satu kata tanya + topik (misalnya <i>Geburtstag?</i>, <i>Wohnen?</i>). Buat pertanyaan untuk pasanganmu dan jawab pertanyaannya.",
  ex:[["Wann hast du Geburtstag?","van hast duu ge-BURTS-taak?","Kapan ulang tahunmu?"],["Wo wohnst du und wie gefällt dir die Wohnung?","voo voonst duu unt vii ge-FÈLT diir dii VOO-nung?","Kamu tinggal di mana dan suka apartemennya?"],["Welche Sprachen sprichst du?","VÈL-khe SYPRAA-khen syprikhst duu?","Bahasa apa saja yang kamu kuasai?"]]},
 {lv:"A2",t:"Teil 2 · Etwas über sich erzählen",x:"Kamu bercerita 1–2 menit tentang dirimu dengan bantuan 4 poin di kartu (misalnya: Was machen Sie am Wochenende? – Sport, Freunde, Familie, Hausarbeit). Pakai Perfekt dan kata penghubung.",
  ex:[["Am Wochenende schlafe ich lange.","am VO-khen-èn-de SYLAA-fe ikh LANG-e","Akhir pekan saya tidur lama."],["Letzten Samstag habe ich meine Freunde getroffen.","LÈTS-ten ZAMS-taak HAA-be ikh MAI-ne FROIN-de ge-TRO-fen","Sabtu lalu saya bertemu teman-teman."],["Danach sind wir zusammen ins Kino gegangen.","da-NAAKH zint viir tsu-ZA-men ins KII-no ge-GANG-en","Setelah itu kami ke bioskop bersama."]]},
 {lv:"A2",t:"Teil 3 · Gemeinsam etwas planen",x:"Kamu dan pasangan punya kalender berbeda. Cari waktu yang cocok untuk kegiatan bersama (misalnya mengunjungi teman yang sakit).",
  ex:[["Hast du am Montag um 10 Uhr Zeit?","hast duu am MOON-taak um tséén uur tsait?","Senin jam 10 kamu ada waktu?"],["Nein, da kann ich leider nicht. Da muss ich arbeiten.","nain, daa kan ikh LAI-der nikht. daa mus ikh AR-bai-ten","Tidak bisa, aku harus kerja."],["Wie wäre es am Dienstagnachmittag?","vii VÉÉ-re ès am DIINS-taak-naakh-mi-taak?","Bagaimana kalau Selasa sore?"],["Ja, das passt mir gut!","yaa, das past miir guut!","Ya, cocok!"]]},
 {lv:"B1",t:"Teil 1 · Gemeinsam etwas planen",x:"Bersama pasangan, rencanakan sesuatu (misalnya pesta perpisahan untuk rekan). Beri usulan, tanggapi usulan pasangan, dan capai kesepakatan.",
  ex:[["Ich schlage vor, dass wir am Freitag feiern.","ikh SYLAA-ge foor, das viir am FRAI-taak FAI-ern","Saya usul kita merayakan hari Jumat."],["Das ist eine gute Idee, aber …","das ist AI-ne GUU-te i-DÉÉ, AA-ber","Ide bagus, tapi …"],["Was hältst du davon, wenn wir ein Geschenk kaufen?","vas hèltst duu da-FON, vèn viir ain ge-SYÈNGK KAU-fen?","Bagaimana kalau kita beli kado?"],["Wer kümmert sich um das Essen?","véér KÜ-mert zikh um das È-sen?","Siapa yang urus makanannya?"],["Dann machen wir es so.","dan MA-khen viir ès zoo","Kalau begitu kita lakukan begitu."]]},
 {lv:"B1",t:"Teil 2 · Präsentation (3–4 menit)",x:"Presentasikan topik sehari-hari dengan 5 slide: <b>1</b> perkenalkan topik & struktur, <b>2</b> pengalaman pribadi, <b>3</b> situasi di negaramu, <b>4</b> kelebihan/kekurangan & pendapatmu, <b>5</b> penutup & terima kasih.",
  ex:[["Ich möchte heute über das Thema „Online-Lernen“ sprechen.","ikh MÖKH-te HOI-te ÜÜ-ber das TÉÉ-ma ON-lain-lèr-nen SYPRÈ-khen","Hari ini saya ingin membahas topik belajar daring."],["Meine Präsentation besteht aus drei Teilen.","MAI-ne prè-zèn-ta-TSIOON be-SYTÉÉT aus drai TAI-len","Presentasi saya terdiri dari tiga bagian."],["Ich habe persönlich gute Erfahrungen damit gemacht.","ikh HAA-be pèr-ZÖÖN-likh GUU-te èr-FAA-run-gen da-MIT ge-MAKHT","Secara pribadi saya punya pengalaman baik."],["In meinem Heimatland ist das so: …","in MAI-nem HAI-mat-lant ist das zoo","Di negara asal saya, keadaannya begini: …"],["Einerseits …, andererseits …","AI-ner-zaits …, AN-de-rer-zaits …","Di satu sisi …, di sisi lain …"],["Meiner Meinung nach …","MAI-ner MAI-nung nakh","Menurut saya …"],["Vielen Dank für Ihre Aufmerksamkeit!","FII-len dangk für II-re AUF-mèrk-zaam-kait!","Terima kasih atas perhatian Anda!"]]},
 {lv:"B1",t:"Teil 3 · Über ein Thema sprechen (Rückfragen)",x:"Setelah presentasi, beri tanggapan ke presentasi pasangan dan jawab pertanyaan penguji/pasangan.",
  ex:[["Danke für deine interessante Präsentation.","DANG-ke für DAI-ne in-te-rè-SAN-te prè-zèn-ta-TSIOON","Terima kasih atas presentasimu yang menarik."],["Mir hat besonders gefallen, dass …","miir hat be-ZON-ders ge-FA-len, das","Saya terutama suka bahwa …"],["Ich habe eine Frage: …","ikh HAA-be AI-ne FRAA-ge","Saya punya satu pertanyaan: …"]]}
];
window.REDEMITTEL = [
 ["Wie bitte?","vii BI-te?","Maaf, apa? (minta diulang)"],["Können Sie das bitte wiederholen?","KÖ-nen zii das BI-te vii-der-HOO-len?","Bisa diulang?"],["Können Sie bitte langsamer sprechen?","KÖ-nen zii BI-te LANG-za-mer SYPRÈ-khen?","Bisa lebih pelan?"],["Was bedeutet …?","vas be-DOI-tet?","Apa arti …?"],["Wie sagt man … auf Deutsch?","vii zaakt man … auf doic?","Bagaimana bilang … dalam bahasa Jerman?"],["Moment, ich überlege kurz.","mo-MÈNT, ikh üü-ber-LÉÉ-ge kurts","Sebentar, saya pikir dulu."],["Ich bin nicht sicher, aber …","ikh bin nikht ZI-kher, AA-ber","Saya tidak yakin, tapi …"],["Habe ich das richtig verstanden: …?","HAA-be ikh das RIKH-tikh fer-SYTAN-den?","Apakah saya paham dengan benar: …?"],["Das sehe ich auch so.","das ZÉÉ-e ikh aukh zoo","Saya juga berpendapat begitu."],["Da bin ich anderer Meinung.","daa bin ikh AN-de-rer MAI-nung","Saya berpendapat lain."]
];
window.KARTEN = [
 {t:"Essen & Trinken",w:["Frühstück","Obst","Kaffee","Lieblingsessen","Restaurant","Fleisch","Kuchen","Abendessen"]},
 {t:"Wohnen",w:["Wohnung","Zimmer","Küche","Garten","Miete","Nachbarn"]},
 {t:"Freizeit",w:["Wochenende","Sport","Kino","Musik","Urlaub","Hobby","Buch"]},
 {t:"Einkaufen",w:["Supermarkt","Kleidung","Preis","Geschenk","Schuhe","Markt"]},
 {t:"Arbeit & Schule",w:["Beruf","Kollegen","Büro","Deutschkurs","Prüfung","Pause"]},
 {t:"Reisen",w:["Hotel","Zug","Flugzeug","Koffer","Fahrkarte","Meer"]}
];

/* Schreiben */
window.FORMULAR = [["Familienname / Name","nama keluarga","Putri"],["Vorname","nama depan","Rina"],["Geburtsdatum","tanggal lahir","12.03.2001"],["Geburtsort","tempat lahir","Bandung"],["Staatsangehörigkeit","kewarganegaraan","indonesisch"],["Geschlecht: männlich / weiblich / divers","jenis kelamin","weiblich"],["Familienstand","status","ledig"],["Straße, Hausnummer","jalan, nomor","Gartenstraße 12"],["PLZ, Wohnort","kode pos, kota","10115 Berlin"],["Telefon / E-Mail","telepon / email","0176 1234567"],["Beruf","pekerjaan","Studentin"],["Unterschrift","tanda tangan","R. Putri"],["Datum","tanggal","05.01.2027"],["Zahlungsweise: bar / mit Karte","cara bayar","mit Karte"]];
window.SCHREIBEN = [
 {lv:"A1",t:"Teil 2 · Pesan pendek (sekitar 30 kata)",x:"Kamu mendapat situasi dan 3 poin. Tulis semua poin, masing-masing 1–2 kalimat. Jangan lupa salam pembuka dan penutup.",
  task:"Kamu tidak bisa datang ke kursus besok. Tulis ke guru: minta maaf, alasan, tanya PR.",
  model:"Liebe Frau Klein,\nleider kann ich morgen nicht zum Kurs kommen. Ich bin krank und muss zum Arzt gehen. Welche Hausaufgaben haben wir? Können Sie mir bitte schreiben?\nViele Grüße\nRina"},
 {lv:"A2",t:"Mitteilung / E-Mail pendek (30–40 kata)",x:"Kirim pesan ke teman, tetangga, atau kolega. Tanggapi 3 poin. Pakai du untuk teman, Sie untuk kolega/tetangga yang tidak akrab.",
  task:"Teman mengundangmu ke pesta ulang tahun Sabtu. Ucapkan terima kasih, katakan kamu datang terlambat (alasan), tanya apa yang bisa kamu bawa.",
  model:"Hallo Tim,\nvielen Dank für die Einladung! Ich komme gern, aber ich kann erst um 21 Uhr da sein, weil ich bis 20 Uhr arbeiten muss. Soll ich etwas mitbringen? Vielleicht einen Salat?\nBis Samstag!\nRina"},
 {lv:"B1",t:"Teil 1 · Email pribadi (sekitar 80 kata)",x:"Ceritakan sesuatu ke teman: jelaskan kejadian, beri alasan, buat usulan. Pakai Perfekt, weil/dass, dan Konjunktiv II untuk usulan.",
  task:"Kamu baru pindah ke kota baru. Ceritakan ke teman: bagaimana apartemenmu, apa yang belum bagus, ajak dia berkunjung.",
  model:"Liebe Anna,\nwie geht es dir? Ich habe lange nichts von mir hören lassen, weil ich letzten Monat nach Leipzig umgezogen bin. Meine neue Wohnung ist hell und hat sogar einen kleinen Balkon. Leider ist sie ziemlich weit vom Zentrum entfernt, deshalb brauche ich jeden Tag 40 Minuten zur Arbeit. Hättest du Lust, mich im Mai zu besuchen? Wir könnten zusammen die Stadt anschauen und abends in ein schönes Restaurant gehen.\nIch freue mich auf deine Antwort!\nLiebe Grüße\nRina"},
 {lv:"B1",t:"Teil 2 · Opini di forum (sekitar 80 kata)",x:"Tanggapi topik diskusi dengan pendapatmu. Struktur: pendapat → alasan + contoh → sisi lain → kesimpulan.",
  task:"Topik: \"Sollten Kinder schon ein eigenes Handy haben?\"",
  model:"Meiner Meinung nach sollten Kinder erst ab etwa zwölf Jahren ein eigenes Handy bekommen. Einerseits ist ein Handy praktisch, weil Eltern ihre Kinder jederzeit erreichen können. Andererseits verbringen viele Kinder zu viel Zeit am Bildschirm und bewegen sich zu wenig. In meiner Familie haben wir zum Beispiel feste Handyzeiten, und das funktioniert gut. Zusammenfassend finde ich: Ein Handy ist sinnvoll, aber Eltern sollten klare Regeln festlegen."},
 {lv:"B1",t:"Teil 3 · Email formal/semi-formal (sekitar 40 kata)",x:"Tulis ke atasan, guru, atau kantor: minta maaf/izin, beri alasan, usulkan solusi. Gunakan Sie dan salam resmi.",
  task:"Kamu tidak bisa hadir di rapat besok. Tulis ke atasanmu, Herr Becker.",
  model:"Sehr geehrter Herr Becker,\nleider kann ich morgen nicht an der Besprechung teilnehmen, da ich einen wichtigen Arzttermin habe. Könnten Sie mir bitte das Protokoll schicken? Gern können wir am Donnerstag kurz über die Ergebnisse sprechen.\nMit freundlichen Grüßen\nRina Putri"}
];
window.KONNEKTOREN = [
 ["und, oder, aber, denn, sondern","dan, atau, tetapi, karena, melainkan","susunan normal","A1–A2"],
 ["deshalb, darum, trotzdem, dann, danach, außerdem","oleh karena itu, meskipun begitu, lalu, setelah itu, selain itu","posisi 1 → verba langsung","A2"],
 ["weil, dass, wenn, ob","karena, bahwa, jika, apakah","verba ke akhir","A2"],
 ["obwohl, damit, als, während, nachdem, bevor","meskipun, supaya, ketika, sementara, setelah, sebelum","verba ke akhir","B1"],
 ["zuerst, dann, danach, zum Schluss","pertama, lalu, setelah itu, terakhir","posisi 1 → verba langsung","A2"],
 ["einerseits … andererseits, nicht nur … sondern auch, sowohl … als auch","di satu sisi … di sisi lain; tidak hanya … tetapi juga","pasangan","B1"],
 ["meiner Meinung nach, ich finde, dass …, zusammenfassend","menurut saya, saya rasa, kesimpulannya","pendapat","B1"]
];

/* Lesen & Hören */
window.STRATEGI = [
 ["Baca soal dulu","Sebelum membaca teks atau mendengar audio, baca pertanyaannya. Garis bawahi kata kunci: siapa, kapan, di mana, berapa."],
 ["Jangan terjemahkan kata per kata","Cari informasi yang ditanya saja. Kata yang tidak kamu kenal sering tidak penting."],
 ["Waspada kata sinyal","nicht, kein, nur, erst, schon, noch, nie, immer, außer, sondern, aber, statt. Satu kata ini bisa membalik jawaban."],
 ["Jebakan koreksi","Di audio, informasi pertama sering diralat: \"nicht um 10, <b>sondern</b> um 11\", \"<b>Ach nein</b>, doch lieber am Freitag\". Jawaban benar biasanya yang terakhir."],
 ["Sinonim, bukan kata sama","Soal jarang memakai kata yang sama dengan teks. Teks: <i>geschlossen</i>; soal: <i>nicht geöffnet</i>."],
 ["Angka & jam","Tulis angka satuan dulu (einundzwanzig → 1, lalu 2). Ingat halb vier = 3:30."],
 ["Hören diputar 1–2 kali","Di putaran pertama tangkap gambaran umum, putaran kedua periksa detail."]
];
window.SIGNAL = [
 ["nicht / kein","tidak / bukan"],["nur","hanya"],["erst","baru (lebih lambat dari dugaan)"],["schon","sudah (lebih awal)"],["noch","masih"],["nie / immer","tidak pernah / selalu"],["außer","kecuali"],["sondern","melainkan"],["statt","alih-alih"],["leider","sayangnya"],["ab","mulai dari"],["bis","sampai"],["geschlossen / geöffnet","tutup / buka"],["fällt aus","dibatalkan"],["Verspätung","terlambat"],["gratis / kostenlos","gratis"]
];

/* Rencana belajar */
window.PLAN = [
 {lv:"A1",w:"8 minggu",items:["Minggu 1: Pelafalan lengkap + alfabet + latih ejaan nama","Minggu 1: Grammar: kata ganti, sein & haben","Minggu 2: Konjugasi Präsens teratur & tidak teratur","Minggu 2: Kosakata Perkenalan diri + Keluarga","Minggu 3: Angka, jam, tanggal, harga (latihan Hören acak)","Minggu 3: der/die/das + 15 menit Tebak artikel tiap hari","Minggu 4: ein/kein, nicht vs kein, Nominativ & Akkusativ","Minggu 4: Kosakata Makanan & belanja + Rumah","Minggu 5: Posisi verba V2 + kalimat tanya","Minggu 5: Kosakata Waktu & jadwal + Kota & arah","Minggu 6: Kata kerja terpisah + modal + Imperativ","Minggu 6: Sprechen A1 Teil 1–3 dengan timer","Minggu 7: Schreiben: formulir + pesan pendek","Minggu 7: Lesen & Hören: Richtig/Falsch + pengumuman","Minggu 8: Latihan campuran A1 50 soal, ulangi yang salah","Minggu 8: Simulasi ujian A1 (Übungssatz dari Goethe)"]},
 {lv:"A2",w:"10 minggu",items:["Minggu 1: Dativ + kata kerja Dativ","Minggu 2: Preposisi Akk./Dat./Wechsel","Minggu 3: Perfekt (haben/sein) + 30 verba Perfekt","Minggu 4: Präteritum sein/haben/modal","Minggu 4: Kosakata Transportasi + Kesehatan","Minggu 5: Akhiran kata sifat dasar","Minggu 6: Komparatif & superlatif","Minggu 6: Kosakata Kerja & sekolah + Hobi","Minggu 7: weil, dass, wenn","Minggu 7: Verba refleksif","Minggu 8: Sprechen A2 Teil 1–3 dengan timer","Minggu 9: Schreiben: 5 email pendek (santai & semi-formal)","Minggu 9: Lesen & Hören A2","Minggu 10: Latihan campuran A2 + ulangi yang salah","Minggu 10: Simulasi ujian A2"]},
 {lv:"B1",w:"14 minggu",items:["Minggu 1–2: Anak kalimat lengkap (obwohl, damit, ob)","Minggu 2: als vs wenn","Minggu 3–4: Kalimat relatif","Minggu 4: Kosakata Perjalanan + Cuaca","Minggu 5: Konjunktiv II","Minggu 6: Passiv","Minggu 7: Genitiv + wegen/trotz","Minggu 7: Kosakata Media + Lingkungan","Minggu 8: Infinitif dengan zu, um … zu","Minggu 9: Plusquamperfekt + n-Deklination","Minggu 10: Sprechen B1: planen + 3 presentasi","Minggu 11: Schreiben B1: email pribadi + forum + formal","Minggu 12: Lesen B1 (teks panjang) + Hören B1","Minggu 13: Latihan campuran B1 100 soal + ulangi yang salah","Minggu 14: Simulasi ujian B1 (semua modul)"]}
];
