/* Obrolan bercabang dengan Fritzi. Format:
   #id|level|judul|id|en|adegan|tujuan id|tujuan en
   @simpul
   f|Fritzi berkata|id|en            c|pilihan|simpul tujuan|1/0|catatan id|catatan en
   t|petunjuk id|petunjuk en|pola|contoh|simpul|catatan id|catatan en      e|akhir id|akhir en */
D.chat = (function (s) {
  const L = []; let c, n;
  s.trim().split('\n').forEach(l => { l = l.trim(); if (!l) return; if (l[0] === '#') { const p = l.slice(1).split('|'); c = { id: p[0], lv: p[1], t: p[2], tr: [p[3], p[4]], sc: p[5], goal: [p[6], p[7]], N: {}, first: '' }; L.push(c); return } if (l[0] === '@') { n = c.N[l.slice(1)] = { f: [], c: [], t: null, e: null }; if (!c.first) c.first = l.slice(1); return }
    const p = l.split('|'), k = p[0]; if (k === 'f') n.f.push([p[1], p[2], p[3]]); else if (k === 'c') n.c.push({ x: p[1], to: p[2], ok: p[3] === '1', n: [p[4], p[5]] }); else if (k === 't') n.t = { p: [p[1], p[2]], re: new RegExp(p[3].replace(/¦/g, '|'), 'i'), ex: p[4], to: p[5], n: [p[6] || '', p[7] || ''] }; else if (k === 'e') n.e = [p[1], p[2]] });
  return L })(`
#c1|A1|Im Café|Di kafe|At the café|kakao|Pesan minuman dan kue, lalu bayar.|Order a drink and cake, then pay.
@a
f|Guten Tag! Ich bin heute dein Kellner. Was möchtest du trinken?|Selamat siang! Hari ini aku pelayanmu. Mau minum apa?|Hello! I'm your waiter today. What would you like to drink?
c|Ich möchte einen Kaffee, bitte.|k|1|der Kaffee → einen Kaffee (Akkusativ). Pas!|der Kaffee → einen Kaffee (accusative). Perfect!
c|Ich möchte einen Tee, bitte.|t|1|der Tee → einen Tee. Sopan dan benar.|der Tee → einen Tee. Polite and correct.
c|Ich möchte ein Kaffee.|a|0|der Kaffee maskulin, jadi: einen Kaffee. Tambahkan „bitte“ supaya sopan.|der Kaffee is masculine, so: einen Kaffee. Add „bitte“ to be polite.
@k
f|Gern! Mit Milch oder ohne Milch?|Baik! Dengan susu atau tanpa susu?|Sure! With milk or without milk?
c|Mit Milch, bitte.|u|1|mit = dengan.|mit = with.
c|Ohne Milch, bitte.|u|1|ohne = tanpa.|ohne = without.
c|Ja, gern.|k|0|Ini pertanyaan „A oder B?“, jadi pilih salah satu.|This is an „A oder B?“ question, so choose one.
@t
f|Grüner Tee oder schwarzer Tee?|Teh hijau atau teh hitam?|Green tea or black tea?
c|Grüner Tee, bitte.|u|1|Pilihan singkat + bitte sudah cukup sopan.|A short choice + bitte is polite enough.
c|Schwarzer Tee, bitte.|u|1|Pilihan singkat + bitte sudah cukup sopan.|A short choice + bitte is polite enough.
@u
f|Kommt sofort! Wir haben auch Apfelkuchen. Er ist ganz frisch!|Segera datang! Kami juga punya kue apel. Masih segar!|Coming right up! We also have apple cake. It's really fresh!
c|Super, ich nehme ein Stück.|z|1|das Stück → ein Stück.|das Stück → ein Stück.
c|Nein danke, ich habe keinen Hunger.|z|1|der Hunger → keinen Hunger. Penolakan yang sopan.|der Hunger → keinen Hunger. A polite no.
c|Nein, ich bin kein Hunger.|u|0|Lapar = Hunger haben: Ich habe keinen Hunger.|To be hungry = Hunger haben: Ich habe keinen Hunger.
@z
f|Alles klar. Schmeckt es dir?|Oke. Enak?|All right. Does it taste good?
f|Das macht zusammen 6 Euro 50.|Semuanya 6 euro 50.|That's 6 euros 50 altogether.
t|Bilang „ini 7 euro, terima kasih“ atau minta bayar dengan kartu.|Say „here are 7 euros, thank you“ or ask to pay by card.|(hier¦sieben¦7).*(euro¦danke¦bitte)¦karte|Hier sind 7 Euro, danke!|e|Kamu juga bisa bilang: Kann ich mit Karte zahlen?|You can also say: Kann ich mit Karte zahlen?
@e
f|Danke schön! Bis zum nächsten Mal!|Terima kasih! Sampai ketemu lagi!|Thank you! See you next time!
e|Kamu berhasil memesan dan membayar di kafe.|You ordered and paid at a café.

#c2|A1|Der Weg zum Bahnhof|Jalan ke stasiun|The way to the station|karte|Tanya jalan ke stasiun kepada Fritzi.|Ask Fritzi the way to the station.
@a
f|Hallo! Du siehst ein bisschen verloren aus. Kann ich dir helfen?|Halo! Kamu kelihatan agak tersesat. Bisa kubantu?|Hi! You look a bit lost. Can I help you?
c|Ja, bitte. Wo ist der Bahnhof?|b|1|Wo ist …? = pertanyaan paling praktis.|Wo ist …? is the most useful question.
c|Ja! Wie komme ich zum Bahnhof?|b|1|zu + dem = zum. Bagus!|zu + dem = zum. Great!
c|Ja, wohin ist der Bahnhof?|a|0|Letak: wo. Arah gerak: wohin. Jadi: Wo ist der Bahnhof?|Location: wo. Movement: wohin. So: Wo ist der Bahnhof?
@b
f|Das ist einfach. Du gehst geradeaus und dann links.|Gampang. Jalan lurus, lalu belok kiri.|That's easy. Go straight on and then left.
f|Gehst du zu Fuß oder nimmst du den Bus?|Kamu jalan kaki atau naik bus?|Are you walking or taking the bus?
c|Ich gehe zu Fuß.|f|1|jalan kaki = zu Fuß gehen.|to walk = zu Fuß gehen.
c|Ich nehme den Bus.|bu|1|der Bus → den Bus (Akkusativ).|der Bus → den Bus (accusative).
c|Ich gehe mit Fuß.|b|0|Selalu „zu Fuß“, tanpa mit.|Always „zu Fuß“, without mit.
@f
f|Gut! Zu Fuß sind es zehn Minuten. Wann fährt dein Zug?|Bagus! Jalan kaki 10 menit. Keretamu berangkat jam berapa?|Good! It's ten minutes on foot. When does your train leave?
t|Jawab: keretaku berangkat jam … (um … Uhr).|Answer: my train leaves at … (um … Uhr).|um \\S+|Mein Zug fährt um neun Uhr.|e|Jam selalu dengan „um“.|Clock times always take „um“.
@bu
f|Der Bus Nummer 5 fährt zum Bahnhof. Er kommt in drei Minuten.|Bus nomor 5 ke stasiun. Datang 3 menit lagi.|Bus number 5 goes to the station. It's coming in three minutes.
c|Super! Wo ist die Haltestelle?|h|1|die Haltestelle = halte.|die Haltestelle = bus stop.
c|Super! Was kostet eine Fahrkarte?|p|1|die Fahrkarte = tiket.|die Fahrkarte = ticket.
@h
f|Die Haltestelle ist dort, neben der Bank.|Haltenya di sana, di samping bank.|The stop is over there, next to the bank.
c|Vielen Dank für deine Hilfe!|e|1|danken untuk = Dank für …|thanks for = Dank für …
@p
f|Eine Fahrkarte kostet drei Euro.|Satu tiket harganya 3 euro.|One ticket costs three euros.
c|Danke, das ist nicht teuer.|e|1|teuer = mahal, billig = murah.|teuer = expensive, billig = cheap.
@e
f|Gern! Gute Reise!|Sama-sama! Selamat jalan!|You're welcome! Have a good trip!
e|Kamu menemukan jalan ke stasiun.|You found the way to the station.

#c3|A1|Kommst du mit?|Ikut yuk?|Are you coming?|hallo|Atur janji akhir pekan dengan Fritzi.|Arrange to meet Fritzi at the weekend.
@a
f|Hey! Hast du am Samstag Zeit?|Hei! Sabtu kamu ada waktu?|Hey! Do you have time on Saturday?
c|Ja, am Samstag habe ich Zeit.|s|1|am + hari. Kata kerja di posisi 2.|am + day. The verb is in position 2.
c|Nein, am Samstag muss ich arbeiten.|n|1|müssen + infinitif di akhir.|müssen + infinitive at the end.
c|Ja, im Samstag ich habe Zeit.|a|0|Hari: am Samstag. Lalu kata kerja: Am Samstag habe ich Zeit.|Days: am Samstag. Then the verb: Am Samstag habe ich Zeit.
@n
f|Oh, schade! Und am Sonntag?|Yah, sayang! Kalau Minggu?|Oh, what a pity! And on Sunday?
c|Am Sonntag geht es!|s|1|Es geht = bisa.|Es geht = that works.
c|Sonntag ist gut.|s|1|Singkat dan alami.|Short and natural.
@s
f|Toll! Wollen wir ins Kino gehen oder im Wald spazieren gehen?|Asyik! Mau ke bioskop atau jalan-jalan di hutan?|Great! Shall we go to the cinema or for a walk in the forest?
c|Ich möchte lieber ins Kino gehen.|ki|1|lieber = lebih suka.|lieber = would rather.
c|Der Wald ist eine gute Idee!|wa|1|Kamu setuju dengan antusias.|You agree with enthusiasm.
@ki
f|Super, es gibt einen lustigen Film. Wann treffen wir uns?|Oke, ada film lucu. Kita ketemu jam berapa?|Great, there's a funny film. When shall we meet?
t|Usulkan jam: um … Uhr.|Suggest a time: um … Uhr.|um \\S+|Um sieben Uhr vor dem Kino.|e|um + jam.|um + clock time.
@wa
f|Juhu! Ich zeige dir meinen Baum. Was bringst du mit?|Hore! Kutunjukkan pohonku. Kamu bawa apa?|Yay! I'll show you my tree. What will you bring?
t|Katakan apa yang kamu bawa: Ich bringe … mit.|Say what you will bring: Ich bringe … mit.|bringe .*mit|Ich bringe Kuchen mit.|e|mitbringen terpisah: Ich bringe … mit.|mitbringen splits: Ich bringe … mit.
@e
f|Perfekt! Ich freue mich!|Sip! Aku senang!|Perfect! I'm looking forward to it!
e|Janjinya sudah jadi.|Your plan is set.

#c4|A1|Auf dem Markt|Di pasar|At the market|brezel|Beli buah untuk salad.|Buy fruit for a salad.
@a
f|Frisches Obst! Was darf es sein?|Buah segar! Mau apa?|Fresh fruit! What can I get you?
c|Ich hätte gern ein Kilo Äpfel.|m|1|Ich hätte gern … = cara paling sopan memesan.|Ich hätte gern … = the most polite way to order.
c|Zwei Bananen, bitte.|m|1|Jumlah + barang + bitte. Praktis!|Number + item + bitte. Handy!
c|Gib mir Äpfel!|a|0|Terdengar kasar. Lebih baik: Ich hätte gern … / …, bitte.|This sounds rude. Better: Ich hätte gern … / …, bitte.
@m
f|Bitte schön. Die Erdbeeren sind heute sehr süß. Möchten Sie probieren?|Silakan. Stroberi hari ini manis sekali. Mau coba?|Here you are. The strawberries are very sweet today. Would you like to try one?
c|Ja, gern! Mmh, lecker!|j|1|lecker = enak.|lecker = delicious.
c|Nein danke. Was kosten die Trauben?|tr|1|Jamak: Was kosten …?|Plural: Was kosten …?
c|Was kostet die Trauben?|m|0|die Trauben jamak, jadi: Was kosten …?|die Trauben is plural, so: Was kosten …?
@j
f|Nicht wahr? Eine Schale kostet drei Euro.|Iya, kan? Satu wadah 3 euro.|Right? One punnet costs three euros.
c|Gut, dann nehme ich eine Schale.|s|1|die Schale → eine Schale.|die Schale → eine Schale.
c|Das ist mir zu teuer.|s|1|zu teuer = terlalu mahal.|zu teuer = too expensive.
@tr
f|Zwei Euro fünfzig das Kilo.|2 euro 50 sekilo.|Two euros fifty a kilo.
c|Dann nehme ich ein Kilo.|s|1|das Kilo → ein Kilo.|das Kilo → ein Kilo.
c|Dann nehme ich ein halbes Kilo.|s|1|ein halbes Kilo = setengah kilo.|ein halbes Kilo = half a kilo.
@s
f|Alles klar. Sonst noch etwas?|Oke. Ada lagi?|All right. Anything else?
t|Bilang „tidak, itu saja“.|Say „no, that's all“.|alles¦nein¦das (ist¦war)'?s|Nein danke, das ist alles.|e|Das ist alles = itu saja.|Das ist alles = that's all.
@e
f|Vielen Dank! Einen schönen Tag noch!|Terima kasih! Semoga harimu menyenangkan!|Thank you! Have a nice day!
e|Belanjaanmu lengkap.|You've got everything.

#c5|A2|Beim Arzt|Di dokter|At the doctor's|pflaster|Jelaskan keluhanmu dan minta surat dokter.|Explain your symptoms and ask for a sick note.
@a
f|Guten Morgen! Ich bin Doktor Fritzi. Was fehlt Ihnen denn?|Selamat pagi! Saya dokter Fritzi. Keluhannya apa?|Good morning! I'm Doctor Fritzi. What seems to be the problem?
c|Ich habe Halsschmerzen und Fieber.|h|1|Keluhan dengan haben: Ich habe …schmerzen.|Symptoms with haben: Ich habe …schmerzen.
c|Mir tut der Rücken weh.|r|1|wehtun + Dativ: mir.|wehtun + dative: mir.
c|Ich tue der Rücken weh.|a|0|wehtun: bagian tubuh jadi subjek → Mir tut der Rücken weh.|wehtun: the body part is the subject → Mir tut der Rücken weh.
@h
f|Oje. Seit wann haben Sie das?|Aduh. Sejak kapan?|Oh dear. Since when have you had that?
c|Seit zwei Tagen.|z|1|seit + Dativ (Tagen).|seit + dative (Tagen).
c|Vor zwei Tagen.|h|0|Masih berlangsung → seit zwei Tagen. „vor“ = … yang lalu.|It's still going on → seit zwei Tagen. „vor“ = … ago.
@r
f|Haben Sie etwas Schweres getragen?|Anda habis mengangkat yang berat?|Did you carry something heavy?
c|Ja, ich habe gestern Möbel getragen.|z|1|Perfekt: tragen → getragen.|Perfekt: tragen → getragen.
c|Nein, aber ich sitze den ganzen Tag im Büro.|z|1|den ganzen Tag = sepanjang hari.|den ganzen Tag = all day.
@z
f|Verstehe. Sie sollten sich ausruhen und viel Tee trinken. Arbeiten Sie morgen?|Mengerti. Anda sebaiknya istirahat dan banyak minum teh. Besok kerja?|I see. You should rest and drink lots of tea. Are you working tomorrow?
t|Minta surat keterangan sakit: Ich brauche eine Krankmeldung / Könnte ich … bekommen?|Ask for a sick note: Ich brauche eine Krankmeldung / Könnte ich … bekommen?|krank(meldung¦schreib¦schein)¦krank.*schreiben¦bescheinigung|Ja. Könnte ich bitte eine Krankmeldung bekommen?|e|die Krankmeldung = surat keterangan sakit.|die Krankmeldung = sick note.
@e
f|Natürlich. Ich schreibe Sie bis Freitag krank. Gute Besserung!|Tentu. Saya beri izin sakit sampai Jumat. Cepat sembuh!|Of course. I'll sign you off until Friday. Get well soon!
e|Kamu berhasil menjelaskan keluhanmu.|You explained your symptoms successfully.

#c6|A2|Das kaputte Paket|Paket rusak|The damaged parcel|brief|Laporkan barang rusak ke layanan pelanggan.|Report a damaged item to customer service.
@a
f|Kundenservice Waldpost, Fritzi am Apparat. Wie kann ich Ihnen helfen?|Layanan pelanggan Waldpost, Fritzi di sini. Bisa dibantu?|Waldpost customer service, Fritzi speaking. How can I help you?
c|Guten Tag. Ich habe eine Lampe bestellt, aber sie ist kaputt.|k|1|Jelas: apa yang dipesan dan masalahnya.|Clear: what you ordered and the problem.
c|Guten Tag. Mein Paket ist noch nicht angekommen.|p|1|ankommen → ist angekommen.|ankommen → ist angekommen.
c|Die Lampe hat kaputt!|a|0|kaputt dengan sein: Die Lampe ist kaputt. Mulai dengan salam.|kaputt takes sein: Die Lampe ist kaputt. Start with a greeting.
@k
f|Das tut mir leid. Möchten Sie eine neue Lampe oder Ihr Geld zurück?|Maaf sekali. Mau lampu baru atau uang kembali?|I'm sorry about that. Would you like a new lamp or your money back?
c|Ich hätte lieber mein Geld zurück.|g|1|lieber + hätte = keinginan sopan.|lieber + hätte = a polite wish.
c|Schicken Sie mir bitte eine neue Lampe.|n|1|schicken + Dativ (mir) + Akkusativ.|schicken + dative (mir) + accusative.
@p
f|Einen Moment … Das Paket liegt bei Ihrem Nachbarn, weil Sie nicht zu Hause waren.|Sebentar … Paketnya di tetangga karena Anda tidak di rumah.|One moment … The parcel is at your neighbour's because you weren't at home.
c|Ach so! Bei welchem Nachbarn denn?|pn|1|bei + Dativ: welchem.|bei + dative: welchem.
c|Können Sie mir sagen, wo wohnt er?|p|0|Pertanyaan tidak langsung: …, wo er wohnt?|Indirect question: …, wo er wohnt?
@pn
f|Bei Herrn Igel im ersten Stock.|Di tempat Pak Igel, lantai satu.|With Mr Igel on the first floor.
c|Vielen Dank, dann hole ich es heute ab.|e|1|abholen terpisah: hole … ab.|abholen splits: hole … ab.
@g
f|Kein Problem. Können Sie mir die Bestellnummer sagen?|Tidak masalah. Bisa sebutkan nomor pesanannya?|No problem. Could you tell me the order number?
t|Sebutkan nomornya: Die Nummer ist …|Give the number: Die Nummer ist …|\\d|Die Nummer ist 4 7 1 1.|e|Angka dieja satu per satu lewat telepon.|On the phone, say the digits one by one.
@n
f|Gern. Die neue Lampe kommt am Donnerstag. Sind Sie dann zu Hause?|Baik. Lampu baru datang Kamis. Anda di rumah?|Certainly. The new lamp will arrive on Thursday. Will you be at home?
c|Ja, ab 16 Uhr bin ich zu Hause.|e|1|ab 16 Uhr = mulai jam 16.|ab 16 Uhr = from 4 p.m.
c|Nein, leider nicht. Geben Sie es bitte meiner Nachbarin.|e|1|geben + Dativ: meiner Nachbarin.|geben + dative: meiner Nachbarin.
@e
f|Alles klar. Entschuldigen Sie bitte noch einmal. Auf Wiederhören!|Baik. Sekali lagi mohon maaf. Sampai jumpa!|All right. Apologies once again. Goodbye!
e|Masalah paketmu beres.|Your parcel problem is solved.

#c7|A2|Die Wohnung|Melihat kamar sewa|The flat|koffer|Tanya hal penting sebelum menyewa kamar.|Ask the important questions before renting a room.
@a
f|Hallo! Schön, dass du da bist. Das ist das Zimmer. Wie findest du es?|Halo! Senang kamu datang. Ini kamarnya. Menurutmu gimana?|Hi! Nice that you came. This is the room. What do you think?
c|Es ist sehr hell und gemütlich!|m|1|Pujian yang alami: hell und gemütlich.|A natural compliment: hell und gemütlich.
c|Es ist schön, aber ein bisschen klein.|gr|1|Kritik halus dengan „ein bisschen“.|Soft criticism with „ein bisschen“.
@gr
f|Stimmt, aber dafür haben wir eine große Küche und einen Garten.|Benar, tapi dapurnya besar dan ada kebun.|True, but we have a big kitchen and a garden.
c|Oh, ein Garten! Das gefällt mir.|m|1|gefallen + Dativ: mir.|gefallen + dative: mir.
c|Oh, ein Garten! Das gefällt mich.|gr|0|gefallen + Dativ: Das gefällt mir.|gefallen + dative: Das gefällt mir.
@m
f|Hast du noch Fragen?|Ada pertanyaan?|Do you have any questions?
c|Wie hoch ist die Miete?|mi|1|Harga sewa: Wie hoch ist …?|For rent: Wie hoch ist …?
c|Darf man hier Haustiere haben?|ha|1|dürfen untuk izin.|dürfen for permission.
@mi
f|350 Euro, und die Nebenkosten sind schon dabei.|350 euro, sudah termasuk biaya tambahan.|350 euros, and the additional costs are included.
c|Das klingt gut. Ab wann ist das Zimmer frei?|fr|1|ab wann = mulai kapan.|ab wann = from when.
@ha
f|Na klar, ich bin doch selbst ein Eichhörnchen!|Tentu, aku sendiri kan tupai!|Of course, I'm a squirrel myself!
c|Haha, stimmt! Und ab wann ist das Zimmer frei?|fr|1|ab wann = mulai kapan.|ab wann = from when.
@fr
f|Ab dem ersten März. Möchtest du es nehmen?|Mulai 1 Maret. Mau diambil?|From the first of March. Would you like to take it?
t|Terima atau minta waktu berpikir, pakai „weil“ atau „gern“.|Accept or ask for time to think, using „weil“ or „gern“.|gern¦weil¦überleg¦nehme|Ja, gern! Ich nehme das Zimmer, weil es mir sehr gefällt.|e|Setelah weil, kata kerja di akhir.|After weil the verb goes to the end.
@e
f|Wunderbar! Dann mache ich uns einen Tee.|Mantap! Kubuatkan teh untuk kita.|Wonderful! Then I'll make us some tea.
e|Kamu sudah tahu semua hal penting soal kamarnya.|You know everything important about the room.

#c8|A2|Erzähl mal!|Cerita dong!|Tell me about it!|sprossling|Ceritakan akhir pekanmu dalam Perfekt.|Tell Fritzi about your weekend in the Perfekt.
@a
f|Na, wie war dein Wochenende?|Gimana akhir pekanmu?|So, how was your weekend?
c|Super! Ich bin ans Meer gefahren.|me|1|fahren → ist gefahren.|fahren → ist gefahren.
c|Ruhig. Ich habe viel geschlafen.|sc|1|schlafen → hat geschlafen.|schlafen → hat geschlafen.
c|Super! Ich habe ans Meer gefahren.|a|0|Bergerak ke tempat lain → sein: Ich bin ans Meer gefahren.|Going somewhere → sein: Ich bin ans Meer gefahren.
@me
f|Ans Meer! Wie schön! Bist du geschwommen?|Ke laut! Asyik! Kamu berenang?|To the sea! How nice! Did you swim?
c|Nein, es war zu kalt. Aber ich habe Muscheln gesammelt.|es|1|war + Perfekt. Campuran yang alami.|war + Perfekt. A natural mix.
c|Ja, zwei Stunden lang!|es|1|zwei Stunden lang = selama dua jam.|zwei Stunden lang = for two hours.
@sc
f|Das klingt gemütlich. Hast du auch etwas gelesen oder einen Film gesehen?|Kedengarannya santai. Kamu juga baca atau nonton film?|That sounds cosy. Did you read or watch a film too?
c|Ich habe einen spannenden Film gesehen.|es|1|sehen → gesehen; spannend = menegangkan.|sehen → gesehen; spannend = exciting.
c|Ich habe ein Buch gelesen, das du mir gegeben hast.|es|1|Wah, anak kalimat relatif! das Buch, das …|Wow, a relative clause! das Buch, das …
@es
f|Toll! Und was hast du gegessen? Ich denke immer ans Essen …|Asyik! Terus makan apa? Aku selalu mikirin makanan …|Great! And what did you eat? I'm always thinking about food …
t|Jawab dalam Perfekt: Ich habe … gegessen.|Answer in the Perfekt: Ich habe … gegessen.|habe.*gegessen|Ich habe Fisch mit Reis gegessen.|e|essen → gegessen.|essen → gegessen.
@e
f|Mmh! Jetzt habe ich Hunger. Danke fürs Erzählen!|Mmh! Sekarang aku lapar. Makasih sudah cerita!|Yum! Now I'm hungry. Thanks for telling me!
e|Kamu bisa bercerita tentang masa lalu.|You can talk about the past.

#c9|B1|Das Vorstellungsgespräch|Wawancara kerja|The job interview|lupe|Yakinkan Fritzi bahwa kamu cocok untuk pekerjaannya.|Convince Fritzi that you are right for the job.
@a
f|Guten Tag und herzlich willkommen. Haben Sie gut hergefunden?|Selamat siang dan selamat datang. Mudah menemukan tempatnya?|Hello and welcome. Did you find us easily?
c|Ja, vielen Dank. Die Beschreibung war sehr hilfreich.|b|1|Basa-basi pembuka yang sopan.|Polite small talk to start.
c|Ja, ja. Wie viel verdiene ich?|a|0|Gaji dibahas belakangan. Mulai dengan basa-basi singkat.|Salary comes later. Start with a little small talk.
@b
f|Warum haben Sie sich bei uns beworben?|Mengapa Anda melamar ke sini?|Why did you apply to us?
c|Weil ich gern im Team arbeite und mich weiterentwickeln möchte.|c|1|weil + kata kerja di akhir, dua alasan jelas.|weil + verb at the end, two clear reasons.
c|Ich interessiere mich schon lange für den Umweltschutz.|c|1|sich interessieren für + Akkusativ.|sich interessieren für + accusative.
c|Weil ich brauche Geld.|b|0|Setelah weil kata kerja di akhir (weil ich Geld brauche), dan alasan ini kurang meyakinkan.|After weil the verb goes last (weil ich Geld brauche), and it isn't very convincing.
@c
f|Interessant. Was würden Sie tun, wenn ein Kunde unzufrieden wäre?|Menarik. Apa yang akan Anda lakukan kalau ada pelanggan tidak puas?|Interesting. What would you do if a customer were unhappy?
t|Jawab dengan würde: Ich würde …|Answer with würde: Ich würde …|w(ü¦ue)rde|Ich würde ruhig zuhören und eine Lösung suchen.|d|Konjunktiv II: würde + infinitif di akhir.|Konjunktiv II: würde + infinitive at the end.
@d
f|Sehr gut. Haben Sie noch Fragen an uns?|Bagus sekali. Ada pertanyaan untuk kami?|Very good. Do you have any questions for us?
c|Ja. Wie sieht ein typischer Arbeitstag aus?|d1|1|aussehen terpisah: sieht … aus.|aussehen splits: sieht … aus.
c|Könnten Sie mir sagen, wie das Team zusammenarbeitet?|d2|1|Pertanyaan tidak langsung yang sopan.|A polite indirect question.
@d1
f|Morgens besprechen wir die Aufgaben, danach arbeitet jeder selbstständig.|Pagi kami membahas tugas, lalu semua bekerja mandiri.|In the morning we discuss the tasks, then everyone works independently.
c|Das passt gut zu mir. Vielen Dank für das Gespräch.|e|1|passen zu + Dativ: zu mir.|passen zu + dative: zu mir.
@d2
f|Sehr eng! Einmal pro Woche kochen wir sogar zusammen.|Sangat akrab! Seminggu sekali kami bahkan masak bersama.|Very closely! Once a week we even cook together.
c|Das klingt toll. Ich würde mich freuen, dabei zu sein.|e|1|sich freuen, … zu + infinitif.|sich freuen, … zu + infinitive.
@e
f|Wir melden uns bis Ende der Woche. Auf Wiedersehen!|Kami kabari sebelum akhir pekan. Sampai jumpa!|We'll be in touch by the end of the week. Goodbye!
e|Wawancaramu berjalan meyakinkan.|You made a convincing impression.

#c10|B1|Der laute Nachbar|Tetangga yang berisik|The noisy neighbour|laterne|Selesaikan masalah kebisingan dengan sopan.|Solve a noise problem politely.
@a
f|Hallo! Oh, du siehst müde aus. Ist etwas passiert?|Halo! Kamu kelihatan capek. Ada apa?|Hi! Oh, you look tired. Has something happened?
c|Ehrlich gesagt konnte ich nicht schlafen, weil deine Musik so laut war.|b|1|Ehrlich gesagt … = jujur saja. Tegas tapi sopan.|Ehrlich gesagt … = to be honest. Firm but polite.
c|Du bist immer zu laut! Hör sofort auf!|w|1|Benar secara tata bahasa, tapi terdengar menyerang. Lihat reaksinya.|Grammatically correct, but it sounds aggressive. See how he reacts.
@w
f|Hey, so schlimm war es doch nicht! Warum bist du so wütend?|Hei, nggak separah itu! Kenapa kamu marah sekali?|Hey, it wasn't that bad! Why are you so angry?
c|Entschuldige, ich wollte nicht unhöflich sein. Ich bin nur sehr müde.|b|1|Meredakan situasi: ich wollte nicht …|Calming things down: ich wollte nicht …
@b
f|Oh, das tut mir leid! Ich habe gar nicht gemerkt, dass es so spät war.|Aduh, maaf! Aku nggak sadar sudah selarut itu.|Oh, I'm sorry! I didn't notice it was so late.
c|Könntest du nach 22 Uhr Kopfhörer benutzen?|k|1|Könntest du …? = permintaan halus.|Could you …? = a gentle request.
c|Wie wäre es, wenn du nur am Wochenende laut Musik hörst?|we|1|Wie wäre es, wenn …? = usulan kompromi.|Wie wäre es, wenn …? = suggesting a compromise.
@k
f|Gute Idee! Leider sind meine Kopfhörer kaputt.|Ide bagus! Sayangnya headphone-ku rusak.|Good idea! Unfortunately my headphones are broken.
c|Kein Problem, ich leihe dir meine, bis du neue hast.|v|1|leihen + Dativ (dir); bis = sampai.|leihen + dative (dir); bis = until.
@we
f|Das wäre fair. Und wenn ich Geburtstag habe?|Itu adil. Kalau aku ulang tahun?|That would be fair. And when it's my birthday?
c|Dann komme ich natürlich mit und bringe Kuchen!|v|1|Humor yang mencairkan suasana.|Humour lightens the mood.
@v
f|Du bist der beste Nachbar! Sind wir wieder Freunde?|Kamu tetangga terbaik! Kita berteman lagi?|You're the best neighbour! Are we friends again?
t|Jawab dan pakai „obwohl“ atau „natürlich“.|Answer using „obwohl“ or „natürlich“.|obwohl¦nat(ü¦ue)rlich|Natürlich, obwohl du so laut singst!|e|Setelah obwohl, kata kerja di akhir.|After obwohl the verb goes to the end.
@e
f|Haha! Ich singe ab jetzt leiser. Versprochen!|Haha! Mulai sekarang aku nyanyi lebih pelan. Janji!|Haha! I'll sing more quietly from now on. Promise!
e|Masalah selesai dan kalian tetap berteman.|Problem solved, and you're still friends.

#c11|B1|Stadt oder Land?|Kota atau desa?|City or countryside?|denken|Berdiskusi dan pertahankan pendapatmu.|Discuss and defend your opinion.
@a
f|Ich finde, auf dem Land lebt man besser als in der Stadt. Was meinst du?|Menurutku hidup di desa lebih enak daripada di kota. Menurutmu?|I think life in the countryside is better than in the city. What do you think?
c|Da bin ich anderer Meinung. In der Stadt gibt es mehr Möglichkeiten.|st|1|Redemittel klasik untuk tidak setuju.|A classic phrase for disagreeing.
c|Da stimme ich dir zu. Auf dem Land ist es viel ruhiger.|la|1|zustimmen + Dativ: dir.|zustimmen + dative: dir.
c|Nein, das ist dumm.|a|0|Terlalu kasar untuk diskusi. Coba: Da bin ich anderer Meinung.|Too rude for a discussion. Try: Da bin ich anderer Meinung.
@st
f|Aber die Mieten sind so hoch! Und überall ist es laut.|Tapi sewanya mahal! Dan di mana-mana berisik.|But the rents are so high! And it's noisy everywhere.
c|Das stimmt zwar, aber dafür braucht man kein Auto.|f|1|zwar …, aber … = memang …, tapi …|zwar …, aber … = it's true …, but …
c|Trotzdem würde ich lieber in der Stadt wohnen.|f|1|trotzdem + kata kerja di posisi 2.|trotzdem + verb in position 2.
@la
f|Genau! Und die Luft ist besser. Gibt es auch Nachteile?|Betul! Udaranya juga lebih bersih. Ada kekurangannya?|Exactly! And the air is better. Are there any disadvantages?
c|Ja, ohne Auto kommt man schlecht zum Arzt.|f|1|man = orang pada umumnya.|man = people in general.
c|Einerseits ist es ruhig, andererseits gibt es wenig Arbeit.|f|1|einerseits …, andererseits … Level B1 sekali!|einerseits …, andererseits … Very B1!
@f
f|Gutes Argument. Wo würdest du am liebsten leben, wenn du frei wählen könntest?|Argumen bagus. Kalau bebas memilih, kamu paling ingin tinggal di mana?|Good point. Where would you most like to live if you could choose freely?
t|Jawab: Ich würde am liebsten …, weil …|Answer: Ich würde am liebsten …, weil …|w(ü¦ue)rde|Ich würde am liebsten am Meer leben, weil ich gern schwimme.|e|würde + infinitif; setelah weil kata kerja di akhir.|würde + infinitive; after weil the verb goes last.
@e
f|Das verstehe ich gut. Danke für das Gespräch!|Aku paham. Makasih obrolannya!|I can understand that. Thanks for the chat!
e|Kamu bisa menyampaikan dan membela pendapat.|You can express and defend an opinion.

#c12|B1|Die Reiseplanung|Merencanakan perjalanan|Planning a trip|karte|Rencanakan perjalanan bersama seperti di ujian B1.|Plan a trip together, like in the B1 exam.
@a
f|Wir wollten doch zusammen verreisen! Hast du schon eine Idee?|Kita kan mau liburan bareng! Kamu sudah ada ide?|We wanted to go on a trip together! Do you have an idea yet?
c|Wie wäre es mit einer Radtour an der Donau?|ra|1|Wie wäre es mit + Dativ.|Wie wäre es mit + dative.
c|Ich würde vorschlagen, dass wir nach Hamburg fahren.|ha|1|vorschlagen, dass … + kata kerja di akhir.|vorschlagen, dass … + verb at the end.
c|Ich vorschlage Hamburg.|a|0|vorschlagen terpisah: Ich schlage Hamburg vor.|vorschlagen splits: Ich schlage Hamburg vor.
@ra
f|Eine Radtour klingt super, aber ich habe kurze Beine. Schaffen wir das?|Bersepeda asyik, tapi kakiku pendek. Kita sanggup?|A bike tour sounds great, but I have short legs. Can we manage it?
c|Klar, wir fahren jeden Tag nur 30 Kilometer.|un|1|Memberi solusi konkret.|Offering a concrete solution.
c|Dann mieten wir ein E-Bike, mit dem du leichter fährst.|un|1|Relativsatz: ein E-Bike, mit dem …|Relative clause: ein E-Bike, mit dem …
@ha
f|Hamburg! Dann können wir den Hafen besichtigen. Und wenn es regnet?|Hamburg! Kita bisa lihat pelabuhan. Kalau hujan?|Hamburg! Then we can visit the harbour. And if it rains?
c|Falls es regnet, gehen wir ins Museum.|un|1|falls = kalau, anak kalimat lalu kata kerja.|falls = in case; subordinate clause, then the verb.
c|Dann nehmen wir einfach einen Regenschirm mit.|un|1|mitnehmen terpisah: nehmen … mit.|mitnehmen splits: nehmen … mit.
@un
f|Einverstanden! Wo wollen wir übernachten?|Setuju! Kita menginap di mana?|Agreed! Where shall we stay?
c|In einer Jugendherberge, weil das günstiger ist.|bu|1|günstiger = lebih murah.|günstiger = cheaper.
c|Ich fände ein kleines Hotel gemütlicher.|bu|1|ich fände … = menurutku akan …|ich fände … = I would find …
@bu
f|Gut. Und wer kümmert sich um die Buchung?|Oke. Siapa yang urus pemesanannya?|Good. And who will take care of the booking?
t|Bagi tugas: Ich kümmere mich um …, und du …|Share the tasks: Ich kümmere mich um …, und du …|k(ü¦ue)mmere mich um¦(ü¦ue)bernehme¦ich buche|Ich kümmere mich um die Buchung, und du kaufst die Fahrkarten.|e|sich kümmern um + Akkusativ.|sich kümmern um + accusative.
@e
f|Perfekt, so machen wir es! Ich packe schon mal Nüsse ein.|Sip, begitu saja! Aku mulai mengemas kacang.|Perfect, let's do that! I'll start packing nuts.
e|Rencana perjalanan selesai, persis seperti Sprechen Teil 1.|Trip planned, just like Sprechen part 1.
#c13|B2|Die Reklamation|Mengajukan keluhan|Making a complaint|brief|Perjuangkan hakmu dengan sopan tapi tegas.|Stand up for your rights politely but firmly.
@a
f|Guten Tag, Kundendienst Eichenmarkt, mein Name ist Fritzi. Was kann ich für Sie tun?|Selamat siang, layanan pelanggan Eichenmarkt, saya Fritzi. Ada yang bisa dibantu?|Hello, Eichenmarkt customer service, this is Fritzi. What can I do for you?
c|Ich habe eine Lampe bestellt, die beschädigt angekommen ist.|b|1|Relativsatz: kata kerja di akhir.|Relative clause: verb at the end.
c|Ihre Lampe ist Müll! Ich will mein Geld!|a|0|Terlalu kasar. Jelaskan masalahnya secara objektif.|Too rude. Describe the problem factually.
c|Ich hätte eine Reklamation: Die gelieferte Lampe funktioniert nicht.|b|1|die gelieferte Lampe: Partizip II sebagai kata sifat.|die gelieferte Lampe: Partizip II as an adjective.
@b
f|Das tut mir leid. Hätten Sie vielleicht ein Foto von dem Schaden?|Maaf sekali. Apakah Anda punya foto kerusakannya?|I'm sorry. Would you have a photo of the damage?
c|Ja, ich könnte es Ihnen sofort per E-Mail schicken.|d|1|es Ihnen: kata ganti Akkusativ sebelum Dativ.|es Ihnen: accusative pronoun before dative.
c|Ja, ich könnte Ihnen es sofort schicken.|b|0|Dua kata ganti: Akkusativ dulu → es Ihnen.|Two pronouns: accusative first → es Ihnen.
@d
f|Danke. Leider ist dieses Modell zurzeit nicht lieferbar. Es dürfte etwa sechs Wochen dauern.|Terima kasih. Sayangnya model ini sedang kosong. Mungkin perlu sekitar enam minggu.|Thank you. Unfortunately this model is out of stock. It will probably take about six weeks.
c|So lange kann ich leider nicht warten. Wäre eine Rückerstattung möglich?|g|1|Wäre … möglich? = permintaan yang sangat sopan.|Wäre … möglich? = a very polite request.
c|In dem Fall würde ich gern vom Kauf zurücktreten.|g|1|vom Kauf zurücktreten = membatalkan pembelian.|vom Kauf zurücktreten = to withdraw from the purchase.
@g
f|Das lässt sich machen. Sie müssten die Lampe allerdings zurückschicken. Wer sollte Ihrer Meinung nach die Kosten tragen?|Bisa diatur. Tapi lampunya harus dikirim kembali. Menurut Anda, siapa yang sebaiknya menanggung biayanya?|That can be arranged. But you would have to send the lamp back. Who do you think should pay for that?
t|Jawab dengan alasan: … , da … / weil …|Answer with a reason: … , da … / weil …|(^¦[ ,])(da¦weil¦denn) |Ich denke, dass Sie die Kosten übernehmen sollten, da die Lampe schon kaputt war.|e|Alasan dengan da/weil membuat permintaanmu meyakinkan.|A reason with da/weil makes your request convincing.
@e
f|Da haben Sie völlig recht. Ich schicke Ihnen einen Rücksendeschein. Vielen Dank für Ihre Geduld!|Anda benar sekali. Saya kirim label pengembalian. Terima kasih atas kesabarannya!|You're absolutely right. I'll send you a returns label. Thank you for your patience!
e|Keluhan berhasil: sopan, jelas, dan beralasan.|Complaint solved: polite, clear and well reasoned.
#c14|B2|Homeoffice-Diskussion|Diskusi kerja dari rumah|Discussing home working|denken|Diskusikan seperti di Sprechen Teil 2 ujian B2.|Discuss as in part 2 of the B2 speaking exam.
@a
f|Ich finde, alle sollten nur noch zu Hause arbeiten. Man spart Zeit und Geld! Was meinst du?|Menurutku semua orang sebaiknya kerja dari rumah saja. Hemat waktu dan uang! Menurutmu?|I think everyone should only work from home. You save time and money! What do you think?
c|Das mag sein, aber der Austausch mit den Kollegen kommt dabei zu kurz.|b|1|Das mag sein, aber … = mengakui lalu membantah.|Das mag sein, aber … = conceding, then objecting.
c|Zwar spart man Zeit, aber nicht jeder hat zu Hause genug Platz.|b|1|zwar …, aber … = memang …, tetapi …|zwar …, aber … = admittedly …, but …
c|Zwar man spart Zeit, aber nicht jeder hat Platz.|a|0|Setelah zwar di posisi 1: kata kerja → Zwar spart man …|After zwar in position 1 comes the verb → Zwar spart man …
@b
f|Hm. Aber mit Videokonferenzen kann man sich doch jederzeit sehen!|Hm. Tapi dengan konferensi video kita bisa bertemu kapan saja!|Hm. But with video calls you can see each other any time!
c|Je mehr Videokonferenzen man hat, desto müder wird man.|d|1|je + Komparativ …, desto + Komparativ + kata kerja.|je + comparative …, desto + comparative + verb.
c|Videokonferenzen ersetzen das persönliche Gespräch nur teilweise.|d|1|teilweise = sebagian; pernyataan yang hati-hati.|teilweise = partly; a careful statement.
@d
f|Da ist etwas dran. Hast du einen Kompromissvorschlag?|Ada benarnya. Kamu punya usulan kompromi?|There's something in that. Do you have a compromise to suggest?
t|Usulkan kompromi: Wie wäre es, wenn … / Man könnte …|Suggest a compromise: Wie wäre es, wenn … / Man könnte …|w(ä¦ae)re¦k(ö¦oe)nnte¦vorschlag¦sollte|Man könnte zwei Tage zu Hause und drei Tage im Büro arbeiten.|e|könnte/wäre = usulan yang sopan.|könnte/wäre = a polite suggestion.
@e
f|Darauf können wir uns einigen! Ich bringe an den Bürotagen Nusskuchen mit.|Kita bisa sepakat soal itu! Di hari kantor aku bawa kue kacang.|We can agree on that! I'll bring nut cake on office days.
e|Kamu berdiskusi, membantah dengan sopan, dan mencapai kompromi.|You discussed, objected politely and reached a compromise.
#c15|C1|Das Fachgespräch|Percakapan ilmiah|The academic conversation|lesen|Pertahankan tesismu di depan Profesor Fritzi.|Defend your thesis in front of Professor Fritzi.
@a
f|Ihre Arbeit über Stadtlärm habe ich mit Interesse gelesen. Könnten Sie die zentrale These kurz umreißen?|Saya membaca karya Anda tentang kebisingan kota dengan penuh minat. Bisa jelaskan tesis utamanya secara singkat?|I read your paper on urban noise with interest. Could you briefly outline the central thesis?
c|Im Kern geht es darum, dass Lärm weniger ein technisches als ein soziales Problem ist.|b|1|weniger … als … = bukan terutama …, melainkan …|weniger … als … = not so much … as …
c|Also, Lärm ist halt voll nervig, oder?|a|0|Nadanya terlalu santai untuk percakapan ilmiah.|The register is too casual for an academic conversation.
@b
f|Gewagt. Ihre Erhebung umfasst allerdings nur achtzig Personen. Lässt sich daraus überhaupt etwas ableiten?|Berani. Tapi survei Anda hanya melibatkan delapan puluh orang. Apa bisa disimpulkan sesuatu dari situ?|Bold. But your survey only covers eighty people. Can anything be concluded from that?
c|Der Einwand ist berechtigt. Gleichwohl zeigen sich deutliche Tendenzen.|d|1|Mengakui keberatan, lalu gleichwohl + kata kerja.|Conceding the objection, then gleichwohl + verb.
c|So klein die Stichprobe auch ist, die Ergebnisse stimmen mit früheren Studien überein.|d|1|so + kata sifat … auch = sekecil apa pun.|so + adjective … auch = however small.
c|Gleichwohl die Stichprobe klein ist, zeigt sie viel.|b|0|gleichwohl adalah kata keterangan. Untuk anak kalimat: wenngleich/obwohl.|gleichwohl is an adverb. For a clause use wenngleich/obwohl.
@d
f|Einverstanden. Welche noch zu klärenden Fragen sehen Sie?|Baik. Pertanyaan apa lagi yang menurut Anda masih harus dijawab?|Agreed. Which questions do you think still need to be clarified?
t|Mulai dengan: Offen bleibt, ob … / Zu klären wäre noch, …|Begin with: Offen bleibt, ob … / Zu klären wäre noch, …|(ob¦wie¦inwiefern¦inwieweit¦warum¦welche[rns]?) |Offen bleibt, inwieweit die Ergebnisse auf kleinere Städte übertragbar sind.|e|Pertanyaan tidak langsung: kata kerja di akhir.|Indirect question: verb at the end.
@e
f|Eine überaus lohnende Frage. Ich gratuliere Ihnen, das war überzeugend!|Pertanyaan yang sangat layak diteliti. Selamat, tadi itu meyakinkan!|A most worthwhile question. Congratulations, that was convincing!
e|Kamu mempertahankan tesis dengan gaya akademis.|You defended a thesis in an academic register.
#c16|C1|Zwischen den Zeilen|Yang tersirat|Between the lines|hallo|Pahami partikel dan maksud tersembunyi Fritzi.|Understand particles and what Fritzi really means.
@a
f|Na, du hast ja heute wieder richtig früh angefangen …|Wah, hari ini kamu mulainya pagi sekali ya …|Well, you've certainly made an early start again today …
c|Schon gut, ich weiß, dass es fast Mittag ist.|b|1|Kamu menangkap ironinya: ja + wieder = sindiran.|You caught the irony: ja + wieder = teasing.
c|Danke, ich bin wirklich sehr früh aufgestanden!|a|0|Fritzi menyindir. Maksudnya justru kebalikannya.|Fritzi is being ironic and means the opposite.
@b
f|War doch nur Spaß! Sag mal, das mit dem Vortrag morgen wird schon klappen, oder?|Cuma bercanda kok! Eh, presentasi besok pasti lancar, kan?|I was only joking! So, the talk tomorrow will be fine, won't it?
c|Ehrlich gesagt bin ich mir da nicht so sicher.|d|1|ehrlich gesagt + kata kerja; sich sicher sein.|ehrlich gesagt + verb; sich sicher sein.
c|Es wird wohl gut gehen, auch wenn ich schlecht geschlafen habe.|d|1|wohl = dugaan.|wohl = an assumption.
@d
f|Du wirst es eben so machen wie immer: erst Panik, dann großartig.|Ya nanti juga seperti biasa: panik dulu, lalu hebat.|You'll just do it as always: panic first, then brilliant.
t|Balas dengan partikel (ja, doch, eben, halt, wohl, schon)|Reply using a particle (ja, doch, eben, halt, wohl, schon)|(^¦ )(ja¦doch¦eben¦halt¦wohl¦schon)([ ,.!?]¦$)|Du kennst mich halt zu gut!|e|Partikel di tengah kalimat membuat nadanya alami.|A particle in the middle makes it sound natural.
@e
f|Eben! Und jetzt trinken wir erst mal einen Kakao.|Nah, itu dia! Sekarang kita minum cokelat dulu.|Exactly! And now let's have some cocoa first.
e|Kamu memahami nada, ironi, dan partikel.|You understood tone, irony and particles.
`);
