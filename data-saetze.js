/*! Deutsch Cifocus © 2026 CAL. Semua hak dilindungi / All rights reserved. Lihat LICENSE. */
/* Kalimat percakapan sehari-hari. Baris: Jerman | cara baca | id | en | ragam (l=santai/du, h=sopan/Sie, n=netral, u=gaul) | catatan id | catatan en
   #id|judul|id|en|adegan     A:/B: Jerman | id | en = dialog mini */
D.saetze = (function (s) {
  const C = []; let c; s.trim().split('\n').forEach(l => { l = l.trim(); if (!l) return; const p = l.split('|').map(x => x.trim()); if (l[0] === '#') { c = { id: p[0].slice(1), t: p[1], tr: [p[2], p[3]], sc: p[4], s: [], d: [] }; C.push(c) } else if (/^[AB]:/.test(l)) c.d.push([p[0].slice(0, 1), p[0].slice(2).trim(), p[1], p[2]]); else c.s.push({ de: p[0], r: p[1], m: [p[2], p[3]], g: p[4] || 'n', n: p[5] ? [p[5], p[6]] : null }) }); return C })(`
#gruss|Begrüßung und Abschied|Menyapa & berpamitan|Greetings & goodbyes|hallo
Na, wie geht’s?|naa, vii GEETS|Hei, apa kabar?|Hey, how's it going?|l|„Na?“ saja juga sudah berarti „Apa kabar?“|Just „Na?“ also means „How are you?“
Alles gut bei dir?|A-les GUUT bai diia|Kamu baik-baik saja?|Everything okay with you?|l
Wie geht es Ihnen?|vii GEET es II-nen|Apa kabar Anda?|How are you?|h
Danke, gut. Und dir?|DANG-ke, guut. unt diia|Baik, makasih. Kamu?|Fine, thanks. And you?|l
Es geht so.|es GEET zoo|Biasa saja.|So-so.|n|Jujur, tidak terlalu baik.|Honest: not great, not terrible.
Lange nicht gesehen!|LANG-e niçt ge-ZEE-en|Lama nggak ketemu!|Long time no see!|l
Schön, dich zu sehen!|syöön, diç tsu ZEE-en|Senang ketemu kamu!|Good to see you!|l
Freut mich!|FROIT miç|Senang berkenalan!|Nice to meet you!|n
Moin!|moin|Halo!|Hi!|u|Dipakai di Jerman Utara, sepanjang hari.|Used in northern Germany at any time of day.
Servus!|ZÈR-vus|Halo! / Dah!|Hi! / Bye!|u|Dipakai di Bayern dan Austria.|Used in Bavaria and Austria.
Ich muss los.|iç mus LOOS|Aku harus pergi.|I have to go.|n
Bis gleich!|bis GLAIÇ|Sampai nanti (sebentar lagi)!|See you in a bit!|n
Bis dann!|bis DAN|Sampai ketemu!|See you then!|l
Mach’s gut!|makhs GUUT|Hati-hati ya, dah!|Take care!|l
Schönen Tag noch!|SYÖÖ-nen TAAK nokh|Semoga harimu menyenangkan!|Have a nice day!|n|Sering dipakai di toko.|You hear this a lot in shops.
A: Na, wie geht’s?|Hei, apa kabar?|Hey, how's it going?
B: Alles gut! Lange nicht gesehen!|Baik! Lama nggak ketemu!|All good! Long time no see!
A: Stimmt! Du, ich muss los.|Iya! Eh, aku harus pergi.|True! Hey, I have to go.
B: Okay, mach’s gut!|Oke, hati-hati ya!|Okay, take care!

#reak|Schnelle Reaktionen|Tanggapan singkat|Quick reactions|denken
Genau!|ge-NAU|Betul!|Exactly!|n|Kata yang paling sering terdengar di Jerman.|One of the words you'll hear most often in Germany.
Ach so!|akh ZOO|Oh, begitu!|Oh, I see!|n|Dipakai saat kamu baru paham sesuatu.|Used when you've just understood something.
Echt?|èçt|Serius?|Really?|l
Stimmt.|sytimt|Benar.|That's right.|n
Klar!|klaar|Tentu!|Sure!|l
Alles klar!|A-les KLAAR|Oke, siap!|All right!|n
Kein Problem!|kain pro-BLEEM|Nggak masalah!|No problem!|n
Keine Ahnung.|KAI-ne AA-nung|Nggak tahu.|No idea.|l
Mir egal.|miia e-GAAL|Terserah, aku nggak masalah.|I don't mind.|l|Bisa terdengar cuek. Lebih halus: Das ist mir gleich.|Can sound careless. Softer: Das ist mir gleich.
Das macht nichts.|das MAKHT niçts|Nggak apa-apa.|It doesn't matter.|n
Schade!|SYAA-de|Sayang sekali!|What a pity!|n
Quatsch!|kvatsy|Ngaco ah!|Nonsense!|u
Na ja …|na YAA|Yah … begitulah.|Well …|l
Passt schon.|PAST syoon|Sudah oke, kok.|It's fine.|u
Zum Glück!|tsum GLÜK|Untungnya!|Luckily!|n
A: Der Zug hat Verspätung.|Keretanya terlambat.|The train is late.
B: Echt? Schade!|Serius? Sayang sekali!|Really? What a pity!
A: Aber nur fünf Minuten.|Tapi cuma lima menit.|But only five minutes.
B: Ach so! Kein Problem.|Oh, begitu! Nggak masalah.|Oh, I see! No problem.

#hilfe|Nicht verstanden? Hilfe!|Kalau tidak paham|When you don't understand|lupe
Wie bitte?|vii BI-te|Maaf, apa?|Pardon?|n
Noch mal, bitte.|NOKH maal, BI-te|Sekali lagi, tolong.|Once more, please.|n
Können Sie das bitte wiederholen?|KÖ-nen zii das BI-te vii-da-HOO-len|Bisa tolong diulangi?|Could you repeat that, please?|h
Können Sie bitte langsamer sprechen?|KÖ-nen zii BI-te LANG-za-ma SYPRÈ-çen|Bisa bicara lebih pelan?|Could you speak more slowly, please?|h
Ich verstehe das nicht.|iç fèr-SYTEE-e das niçt|Saya tidak mengerti.|I don't understand that.|n
Was bedeutet das?|vas be-DOI-tet das|Itu artinya apa?|What does that mean?|n
Wie heißt das auf Deutsch?|vii HAIST das auf DOITSY|Bahasa Jermannya apa?|What's that called in German?|n
Wie spricht man das aus?|vii SYPRIÇT man das AUS|Itu cara bacanya gimana?|How do you pronounce that?|n
Mein Deutsch ist noch nicht so gut.|main DOITSY ist nokh niçt zoo GUUT|Bahasa Jerman saya belum begitu bagus.|My German isn't very good yet.|n
Kannst du mir kurz helfen?|kanst duu miia KURTS HÈL-fen|Bisa bantu aku sebentar?|Can you help me for a moment?|l
Einen Moment, bitte.|AI-nen mo-MÈNT, BI-te|Sebentar, ya.|One moment, please.|n
Jetzt verstehe ich!|yètst fèr-SYTEE-e iç|Sekarang aku paham!|Now I understand!|n
A: Haben Sie eine Payback-Karte?|Punya kartu Payback?|Do you have a Payback card?
B: Wie bitte? Was bedeutet das?|Maaf, apa? Itu artinya apa?|Pardon? What does that mean?
A: Das ist eine Karte zum Punktesammeln.|Itu kartu untuk mengumpulkan poin.|It's a card for collecting points.
B: Ach so! Nein, danke.|Oh, begitu! Tidak, terima kasih.|Oh, I see! No, thank you.

#bitte|Danke, bitte, Entschuldigung|Sopan santun|Being polite|herzen
Vielen Dank!|FII-len DANGK|Terima kasih banyak!|Thank you very much!|n
Danke dir!|DANG-ke diia|Makasih, ya!|Thanks!|l
Gern geschehen!|gèrn ge-SYEE-en|Sama-sama!|You're welcome!|n
Bitte schön!|BI-te syöön|Silakan! / Sama-sama!|Here you go! / You're welcome!|n
Nichts zu danken!|NIÇTS tsu DANG-ken|Sama-sama, bukan apa-apa!|Don't mention it!|n
Entschuldigung!|ènt-SYUL-di-gung|Maaf! / Permisi!|Sorry! / Excuse me!|n
Tut mir leid!|tuut miia LAIT|Aku minta maaf!|I'm sorry!|n
Macht nichts!|makht NIÇTS|Nggak apa-apa!|Never mind!|l
Darf ich mal durch?|darf iç maal DURÇ|Permisi, boleh lewat?|May I get past?|n|Berguna di kereta yang penuh.|Handy on a crowded train.
Nach Ihnen!|naakh II-nen|Silakan duluan!|After you!|h
Das ist sehr nett von Ihnen.|das ist zeea NÈT fon II-nen|Anda baik sekali.|That's very kind of you.|h
Gesundheit!|ge-ZUNT-hait|Semoga sehat! (saat orang bersin)|Bless you!|n
A: Oh, Entschuldigung!|Oh, maaf!|Oh, sorry!
B: Macht nichts!|Nggak apa-apa!|Never mind!
A: Darf ich mal durch?|Boleh lewat?|May I get past?
B: Ja, klar. Bitte schön!|Ya, tentu. Silakan!|Yes, sure. Go ahead!

#essen|Essen gehen|Makan di luar|Eating out|brezel
Einen Tisch für zwei, bitte.|AI-nen TISY füüa TSVAI, BI-te|Meja untuk dua orang.|A table for two, please.|n
Ich hätte gern einen Kaffee.|iç HÈ-te gèrn AI-nen KA-fee|Saya mau pesan kopi.|I'd like a coffee.|n|Cara memesan yang paling aman dan sopan.|The safest polite way to order.
Ich nehme die Suppe.|iç NEE-me dii ZU-pe|Saya pesan supnya.|I'll have the soup.|n
Was können Sie empfehlen?|vas KÖ-nen zii èm-PFEE-len|Apa yang Anda rekomendasikan?|What can you recommend?|h
Ohne Fleisch, bitte.|OO-ne FLAISY, BI-te|Tanpa daging, tolong.|Without meat, please.|n
Ist da Schweinefleisch drin?|ist daa SYVAI-ne-flaisy DRIN|Ada daging babinya?|Is there pork in it?|n
Guten Appetit!|GUU-ten a-pe-TIIT|Selamat makan!|Enjoy your meal!|n
Prost!|proost|Bersulang!|Cheers!|n|Tatap mata orangnya saat bersulang.|Look people in the eye when you toast.
Das schmeckt super!|das SYMÈKT ZUU-pa|Ini enak banget!|This tastes great!|n
Ich bin satt.|iç bin ZAT|Saya sudah kenyang.|I'm full.|n
Zahlen, bitte!|TSAA-len, BI-te|Minta bonnya!|The bill, please!|n
Zusammen oder getrennt?|tsu-ZA-men OO-da ge-TRÈNT|Bayar bareng atau sendiri-sendiri?|Together or separately?|n|Pertanyaan pelayan saat membayar.|The waiter asks this when you pay.
Stimmt so!|SYTIMT zoo|Kembaliannya ambil saja!|Keep the change!|n
A: Haben Sie schon gewählt?|Sudah menentukan pilihan?|Have you decided?
B: Ja, ich hätte gern die Suppe.|Ya, saya mau supnya.|Yes, I'd like the soup.
A: Gern. Und zu trinken?|Baik. Minumnya?|Certainly. And to drink?
B: Ein Wasser, bitte.|Air mineral satu.|A water, please.

#einkauf|Einkaufen|Belanja|Shopping|eichel
Ich schaue nur, danke.|iç SYAU-e nuua, DANG-ke|Saya cuma lihat-lihat, terima kasih.|I'm just looking, thanks.|n
Haben Sie das auch in Größe M?|HAA-ben zii das aukh in GRÖÖ-se èm|Ada ukuran M?|Do you have this in size M?|h
Kann ich das anprobieren?|kan iç das AN-pro-bii-ren|Boleh saya coba?|Can I try this on?|n
Was kostet das?|vas KOS-tet das|Ini harganya berapa?|How much is this?|n
Das ist mir zu teuer.|das ist miia tsu TOI-a|Itu kemahalan buat saya.|That's too expensive for me.|n
Das nehme ich.|das NEE-me iç|Saya ambil yang ini.|I'll take it.|n
Kann ich mit Karte zahlen?|kan iç mit KAR-te TSAA-len|Bisa bayar pakai kartu?|Can I pay by card?|n
Brauchen Sie eine Tüte?|BRAU-khen zii AI-ne TÜÜ-te|Perlu kantong?|Do you need a bag?|h|Kasir sering menanyakan ini. Kantongnya berbayar.|Cashiers often ask this. Bags cost extra.
Den Kassenbon, bitte.|deen KA-sen-bong, BI-te|Minta struknya.|The receipt, please.|n
Wo finde ich die Milch?|voo FIN-de iç dii MILÇ|Susu di sebelah mana?|Where can I find the milk?|n
Stehen Sie an?|SYTEE-en zii AN|Anda sedang antre?|Are you in the queue?|h
Ich möchte das umtauschen.|iç MÖÇ-te das UM-tau-syen|Saya mau menukar ini.|I'd like to exchange this.|n
A: Kann ich Ihnen helfen?|Ada yang bisa dibantu?|Can I help you?
B: Danke, ich schaue nur.|Terima kasih, saya cuma lihat-lihat.|Thanks, I'm just looking.
A: Die Jacke gibt es auch in Blau.|Jaketnya juga ada yang biru.|The jacket also comes in blue.
B: Schön! Kann ich sie anprobieren?|Bagus! Boleh saya coba?|Nice! Can I try it on?

#weg|Unterwegs|Di jalan & transportasi|Getting around|koffer
Entschuldigung, wo ist der Bahnhof?|ènt-SYUL-di-gung, voo ist deea BAAN-hoof|Permisi, stasiun di mana?|Excuse me, where is the station?|n
Ist das weit?|ist das VAIT|Jauh nggak?|Is it far?|n
Kann ich zu Fuß gehen?|kan iç tsu FUUS GEE-en|Bisa jalan kaki?|Can I walk there?|n
Geradeaus und dann links.|ge-raa-de-AUS unt dan LINGKS|Lurus, lalu kiri.|Straight on and then left.|n
Fährt dieser Bus zum Zentrum?|fèèrt DII-za BUS tsum TSÈN-trum|Bus ini ke pusat kota?|Does this bus go to the centre?|n
Wo muss ich umsteigen?|voo mus iç UM-sytai-gen|Saya harus ganti kereta di mana?|Where do I have to change?|n
Ist hier noch frei?|ist hiia nokh FRAI|Kursi ini kosong?|Is this seat free?|n
Der Zug hat Verspätung.|deea TSUUK hat fèr-SYPÈÈ-tung|Keretanya terlambat.|The train is late.|n
Ich steige hier aus.|iç SYTAI-ge hiia AUS|Saya turun di sini.|I'm getting off here.|n
Einmal nach Köln, bitte.|AIN-maal naakh KÖLN, BI-te|Satu tiket ke Köln.|One ticket to Cologne, please.|n
Hin und zurück.|HIN unt tsu-RÜK|Pulang pergi.|Return.|n
Ich habe mich verlaufen.|iç HAA-be miç fèr-LAU-fen|Saya tersesat.|I'm lost.|n
A: Entschuldigung, ist hier noch frei?|Permisi, kursi ini kosong?|Excuse me, is this seat free?
B: Ja, bitte.|Ya, silakan.|Yes, please.
A: Danke. Hält der Zug in Ulm?|Makasih. Keretanya berhenti di Ulm?|Thanks. Does the train stop in Ulm?
B: Nein, da müssen Sie umsteigen.|Tidak, Anda harus ganti kereta.|No, you have to change.

#treff|Sich verabreden|Janjian|Making plans|kakao
Hast du heute Zeit?|hast duu HOI-te TSAIT|Hari ini kamu ada waktu?|Do you have time today?|l
Hast du Lust auf Kino?|hast duu LUST auf KII-no|Mau nonton di bioskop?|Do you fancy the cinema?|l
Wollen wir einen Kaffee trinken?|VO-len viia AI-nen KA-fee TRING-ken|Ngopi, yuk?|Shall we get a coffee?|l
Gute Idee!|GUU-te i-DEE|Ide bagus!|Good idea!|n
Ich bin dabei!|iç bin da-BAI|Aku ikut!|I'm in!|l
Wann treffen wir uns?|van TRÈ-fen viia uns|Kita ketemu jam berapa?|When shall we meet?|n
Um acht am Bahnhof?|um AKHT am BAAN-hoof|Jam delapan di stasiun?|At eight at the station?|n
Das passt mir gut.|das PAST miia GUUT|Itu cocok buatku.|That suits me.|n
Da kann ich leider nicht.|daa kan iç LAI-da NIÇT|Sayangnya saat itu aku nggak bisa.|I can't then, unfortunately.|n
Vielleicht ein anderes Mal?|fi-LAIÇT ain AN-de-res MAAL|Mungkin lain kali?|Maybe another time?|n
Ich komme ein bisschen später.|iç KO-me ain BIS-yen SYPÈÈ-ta|Aku datang agak telat.|I'll be a bit late.|n
Ich bin gleich da!|iç bin GLAIÇ daa|Sebentar lagi aku sampai!|I'll be right there!|n
Ich freue mich!|iç FROI-e miç|Aku nggak sabar!|I'm looking forward to it!|n
A: Hast du Lust auf Kino?|Mau nonton?|Do you fancy the cinema?
B: Ja, ich bin dabei! Wann?|Mau, aku ikut! Kapan?|Yes, I'm in! When?
A: Um acht am Bahnhof?|Jam delapan di stasiun?|At eight at the station?
B: Das passt mir gut. Bis dann!|Cocok. Sampai nanti!|That suits me. See you then!

#alltag|Zu Hause und im Alltag|Di rumah & sehari-hari|At home & every day|schlafen
Ich bin müde.|iç bin MÜÜ-de|Aku ngantuk / capek.|I'm tired.|n
Ich habe Hunger.|iç HAA-be HUNG-a|Aku lapar.|I'm hungry.|n
Mir ist kalt.|miia ist KALT|Aku kedinginan.|I'm cold.|n|Bukan „Ich bin kalt“.|Not „Ich bin kalt“.
Ich gehe schnell einkaufen.|iç GEE-e SYNÈL AIN-kau-fen|Aku belanja sebentar.|I'm just popping out to the shop.|n
Brauchst du etwas?|BRAUKHST duu ÈT-vas|Kamu butuh sesuatu?|Do you need anything?|l
Mach bitte das Licht aus.|makh BI-te das LIÇT AUS|Tolong matikan lampunya.|Please turn off the light.|l
Wo sind meine Schlüssel?|voo zint MAI-ne SYLÜ-sel|Kunciku di mana?|Where are my keys?|n
Was gibt’s zu essen?|vas GIPTS tsu È-sen|Makan apa kita?|What's for dinner?|l
Ich komme gleich.|iç KO-me GLAIÇ|Sebentar, aku datang.|I'm coming in a moment.|n
Lass mich in Ruhe!|las miç in RUU-e|Jangan ganggu aku!|Leave me alone!|l
Schlaf gut!|sylaaf GUUT|Tidur nyenyak!|Sleep well!|l
Träum was Schönes!|troim vas SYÖÖ-nes|Mimpi indah!|Sweet dreams!|l
A: Ich gehe schnell einkaufen. Brauchst du etwas?|Aku belanja sebentar. Butuh sesuatu?|I'm popping to the shop. Need anything?
B: Ja, Milch bitte. Und Brot!|Ya, susu. Sama roti!|Yes, milk please. And bread!
A: Alles klar. Bis gleich!|Oke. Sampai nanti!|All right. See you in a bit!
B: Danke dir!|Makasih, ya!|Thanks!

#arbeit|Arbeit und Kurs|Kerja & kursus|Work & class|bleistift
Guten Morgen zusammen!|GUU-ten MOR-gen tsu-ZA-men|Selamat pagi semuanya!|Good morning, everyone!|n
Mahlzeit!|MAAL-tsait|Selamat makan siang!|Hello! (at lunchtime)|u|Sapaan khas di kantor sekitar jam makan siang.|A typical office greeting around lunchtime.
Ich habe eine Frage.|iç HAA-be AI-ne FRAA-ge|Saya punya pertanyaan.|I have a question.|n
Kannst du mir das erklären?|kanst duu miia das èr-KLÈÈ-ren|Bisa jelaskan ini kepadaku?|Can you explain that to me?|l
Ich bin fertig.|iç bin FÈR-tiç|Aku sudah selesai.|I'm finished.|n
Ich brauche noch fünf Minuten.|iç BRAU-khe nokh FÜNF mi-NUU-ten|Aku butuh lima menit lagi.|I need five more minutes.|n
Bis wann brauchen Sie das?|bis VAN BRAU-khen zii das|Anda butuh ini sampai kapan?|When do you need this by?|h
Ich kümmere mich darum.|iç KÜ-me-re miç da-RUM|Biar aku yang urus.|I'll take care of it.|n
Ich bin heute krank.|iç bin HOI-te KRANGK|Hari ini saya sakit.|I'm ill today.|n
Wir machen eine Pause.|viia MA-khen AI-ne PAU-ze|Kita istirahat dulu.|We're taking a break.|n
Schönen Feierabend!|SYÖÖ-nen FAI-a-aa-bent|Selamat pulang kerja!|Have a nice evening after work!|n|Feierabend = waktu setelah selesai kerja.|Feierabend = the time after work.
Schönes Wochenende!|SYÖÖ-nes VO-khen-èn-de|Selamat berakhir pekan!|Have a nice weekend!|n
A: Kannst du mir das erklären?|Bisa jelaskan ini?|Can you explain this to me?
B: Klar! Einen Moment, bitte.|Tentu! Sebentar, ya.|Sure! One moment, please.
A: Danke, jetzt verstehe ich!|Makasih, sekarang aku paham!|Thanks, now I understand!
B: Gern geschehen. Schönen Feierabend!|Sama-sama. Selamat pulang kerja!|You're welcome. Have a nice evening!

#gefuehl|Gefühle und Meinung|Perasaan & pendapat|Feelings & opinions|musik
Das finde ich toll!|das FIN-de iç TOL|Menurutku itu keren!|I think that's great!|n
Das gefällt mir.|das ge-FÈLT miia|Aku suka itu.|I like that.|n
Ich mag das nicht.|iç maak das NIÇT|Aku nggak suka itu.|I don't like that.|n
Ich bin total froh.|iç bin to-TAAL FROO|Aku senang banget.|I'm really happy.|l
Ich bin ein bisschen traurig.|iç bin ain BIS-yen TRAU-riç|Aku agak sedih.|I'm a bit sad.|n
Das nervt!|das NÈRFT|Nyebelin!|That's annoying!|u
Keine Sorge!|KAI-ne ZOR-ge|Jangan khawatir!|Don't worry!|n
Du schaffst das!|duu SYAFST das|Kamu pasti bisa!|You can do it!|l
Ich drücke dir die Daumen!|iç DRÜ-ke diia dii DAU-men|Aku doakan kamu berhasil!|Fingers crossed for you!|l|Orang Jerman „menekan jempol“, bukan menyilangkan jari.|Germans „press their thumbs“ instead of crossing fingers.
Meiner Meinung nach ist das falsch.|MAI-na MAI-nung naakh ist das FALSY|Menurutku itu salah.|In my opinion that's wrong.|n
Du hast recht.|duu hast RÈÇT|Kamu benar.|You're right.|l
Ich habe keinen Bock.|iç HAA-be KAI-nen BOK|Aku malas.|I can't be bothered.|u|Gaul, hanya dengan teman.|Slang, only with friends.
A: Morgen habe ich die Prüfung.|Besok aku ujian.|I have my exam tomorrow.
B: Keine Sorge, du schaffst das!|Jangan khawatir, kamu pasti bisa!|Don't worry, you can do it!
A: Danke. Ich bin total nervös.|Makasih. Aku gugup banget.|Thanks. I'm really nervous.
B: Ich drücke dir die Daumen!|Aku doakan kamu berhasil!|Fingers crossed for you!

#telefon|Telefon und Nachrichten|Telepon & chat|Phone & messages|brief
Hallo, hier ist Rina.|ha-LOO, HIIA ist RII-na|Halo, ini Rina.|Hello, this is Rina.|n|Di telepon: „Hier ist …“, bukan „Ich bin …“.|On the phone: „Hier ist …“, not „Ich bin …“.
Kann ich bitte mit Frau Weber sprechen?|kan iç BI-te mit frau VEE-ba SYPRÈ-çen|Bisa bicara dengan Bu Weber?|Can I speak to Ms Weber, please?|h
Ich rufe später noch mal an.|iç RUU-fe SYPÈÈ-ta nokh maal AN|Saya telepon lagi nanti.|I'll call again later.|n
Ich höre dich nicht gut.|iç HÖÖ-re diç niçt GUUT|Suaramu nggak jelas.|I can't hear you well.|l
Schreib mir einfach!|syRAIP miia AIN-fakh|Chat aku saja!|Just text me!|l
Ich melde mich.|iç MÈL-de miç|Nanti kukabari.|I'll be in touch.|n
Auf Wiederhören!|auf VII-da-höö-ren|Sampai jumpa (di telepon)!|Goodbye! (on the phone)|h
Mein Akku ist fast leer.|main A-ku ist fast LEEA|Bateraiku hampir habis.|My battery is almost empty.|n
Hast du WLAN?|hast duu VEE-laan|Kamu punya wifi?|Do you have wifi?|l
Kein Empfang.|kain èm-PFANG|Nggak ada sinyal.|No signal.|n
A: Praxis Doktor Weber, guten Tag.|Klinik dokter Weber, selamat siang.|Doctor Weber's surgery, hello.
B: Guten Tag, hier ist Rina Putri. Ich brauche einen Termin.|Selamat siang, ini Rina Putri. Saya butuh janji temu.|Hello, this is Rina Putri. I need an appointment.
A: Passt Ihnen Montag um neun?|Senin jam sembilan cocok?|Does Monday at nine suit you?
B: Ja, das passt. Vielen Dank! Auf Wiederhören!|Ya, cocok. Terima kasih! Sampai jumpa!|Yes, that's fine. Thank you! Goodbye!

#notfall|Arzt und Notfall|Dokter & keadaan darurat|Doctor & emergencies|pflaster
Hilfe!|HIL-fe|Tolong!|Help!|n
Rufen Sie bitte einen Arzt!|RUU-fen zii BI-te AI-nen ARTST|Tolong panggilkan dokter!|Please call a doctor!|h
Mir geht es nicht gut.|miia geet es niçt GUUT|Saya tidak enak badan.|I don't feel well.|n
Mir ist schlecht.|miia ist SYLÈÇT|Saya mual.|I feel sick.|n
Ich habe Kopfschmerzen.|iç HAA-be KOPF-symèr-tsen|Saya sakit kepala.|I have a headache.|n
Hier tut es weh.|HIIA tuut es VEE|Di sini sakit.|It hurts here.|n
Ich bin allergisch gegen Nüsse.|iç bin a-LÈR-gisy GEE-gen NÜ-se|Saya alergi kacang.|I'm allergic to nuts.|n
Ich brauche einen Termin.|iç BRAU-khe AI-nen tèr-MIIN|Saya butuh janji temu.|I need an appointment.|n
Ich habe meinen Pass verloren.|iç HAA-be MAI-nen PAS fèr-LOO-ren|Paspor saya hilang.|I've lost my passport.|n
Wo ist die nächste Apotheke?|voo ist dii NÈÈÇS-te a-po-TEE-ke|Apotek terdekat di mana?|Where is the nearest pharmacy?|n
Gute Besserung!|GUU-te BÈ-se-rung|Semoga cepat sembuh!|Get well soon!|n
A: Mir geht es nicht gut.|Aku nggak enak badan.|I don't feel well.
B: Oje! Was hast du denn?|Aduh! Kamu kenapa?|Oh dear! What's wrong?
A: Ich habe Kopfschmerzen.|Aku sakit kepala.|I have a headache.
B: Dann ruh dich aus. Gute Besserung!|Istirahat ya. Cepat sembuh!|Then get some rest. Get well soon!
`);
