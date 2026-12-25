/* Data permainan: Fehlerjagd (fj), Präpositionen (pr), Satz-Puzzle (nb), kata kerja dua kata bantu (aux2) */
D.g = (function () {
  const S = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
  return {
    aux2: 'reiten,fahren,schwimmen,fliegen,stehen,sitzen,liegen,joggen,segeln,tanzen,klettern,starten,landen,rudern,tauchen,surfen,bummeln,hängen,gehen,laufen,rennen,ziehen,umziehen,treten,abbiegen,folgen,stoßen,brechen,abbrechen,verderben,heilen,trocknen,frieren,schmelzen,beginnen,anfangen,verfolgen,wandern,rollen,knien,kippen,stecken,irren,altern,ausbrechen,einbrechen'.split(','),
    /* penjelasan 19 soal Fehlerjagd A1 */
    fj1: S(`Hund maskulin; objek memakai Akkusativ: einen Hund.|Hund is masculine; the object takes the accusative: einen Hund.
aus + Dativ: aus der Türkei.|aus + dative: aus der Türkei.
Kata kerja di posisi 2: Morgen fahre ich.|The verb is in position 2: Morgen fahre ich.
wir + akhiran -en: wir wohnen.|wir + ending -en: wir wohnen.
Schwester feminin: meine Schwester.|Schwester is feminine: meine Schwester.
Setelah kata kerja modal: infinitif di akhir.|After a modal verb: infinitive at the end.
gehen adalah gerak, jadi Perfekt dengan sein.|gehen is movement, so the Perfekt uses sein.
Kata benda ditulis dengan huruf besar.|Nouns are written with a capital letter.
Nama bahasa sebagai kata benda: huruf besar.|A language used as a noun: capital letter.
Wo? + in = Dativ: in einem Haus.|Wo? + in = dative: in einem Haus.
Pertanyaan W: kata kerja di posisi 2, lalu subjek.|W-question: verb in position 2, then the subject.
Bruder maskulin, Akkusativ: keinen Bruder.|Bruder is masculine, accusative: keinen Bruder.
Auto netral: ein Auto.|Auto is neuter: ein Auto.
aufstehen terpisah: Ich stehe … auf. Tidak perlu kata kerja lagi.|aufstehen splits: Ich stehe … auf. No second verb.
mit selalu + Dativ: mit dem Bus.|mit always + dative: mit dem Bus.
Jamak selalu die: die Kinder.|Plural is always die: die Kinder.
helfen + Dativ (mir). mich berlebihan.|helfen + dative (mir). mich is one too many.
Kata kerja di posisi 2: Gestern habe ich …|The verb is in position 2: Gestern habe ich …
Vater maskulin: mein Vater.|Vater is masculine: mein Vater.`),
    /* kalimat salah | kata salah (indeks) | perbaikan | id | en */
    fj2: S(`Ich bleibe zu Hause, weil ich bin krank.|5,6,7|ich krank bin|Setelah weil kata kerja di akhir.|After weil the verb goes to the end.
Gestern ich war im Kino.|1,2|war ich|Kata kerja di posisi 2.|The verb is in position 2.
Er ist größer wie sein Bruder.|3|als|Pembanding berbeda: größer als.|Comparative uses als: größer als.
Ich helfe meinen Vater.|2|meinem|helfen + Dativ: meinem Vater.|helfen + dative: meinem Vater.
Das Bild hängt an die Wand.|4|der|Wo? = Dativ: an der Wand.|Wo? = dative: an der Wand.
Ich stelle die Lampe auf dem Tisch.|5|den|Wohin? = Akkusativ: auf den Tisch.|Wohin? = accusative: auf den Tisch.
Wir freuen sich auf den Urlaub.|2|uns|wir → uns: Wir freuen uns.|wir → uns: Wir freuen uns.
Ich interessiere mich an Musik.|3|für|sich interessieren für.|sich interessieren für.
Er hat gestern nach Berlin gefahren.|1|ist|fahren (berpindah tempat) → sein.|fahren (going somewhere) → sein.
Sie hat das Buch gelest.|4|gelesen|Partizip tak beraturan: gelesen.|Irregular participle: gelesen.
Ich weiß nicht, wo ist der Bahnhof.|4,5,6|der Bahnhof ist|Pertanyaan tidak langsung: kata kerja di akhir.|Indirect question: verb at the end.
Es regnet, trotzdem wir gehen spazieren.|3,4|gehen wir|trotzdem di posisi 1, lalu kata kerja.|trotzdem takes position 1, then the verb.
Das ist ein schöner Haus.|3|schönes|das Haus → ein schönes Haus.|das Haus → ein schönes Haus.
Könnten Sie mich bitte helfen?|2|mir|helfen + Dativ: mir.|helfen + dative: mir.
Ich glaube, dass er kommt morgen.|4,5|morgen kommt|Setelah dass kata kerja di akhir.|After dass the verb goes to the end.
Sie ist die beste Köchin von der Welt.|5,6|der|die beste Köchin der Welt (Genitiv).|die beste Köchin der Welt (genitive).
Als Kind musste ich um acht ins Bett gegangen.|8|gehen|Modalverb + infinitif: gehen.|Modal verb + infinitive: gehen.
Ich habe mich die Hände gewaschen.|2|mir|Ada objek die Hände, jadi refleksif Dativ: mir.|There is an object (die Hände), so the reflexive is dative: mir.
Morgen werde ich dich anrufe.|4|anrufen|werden + infinitif.|werden + infinitive.
Wenn ich habe Zeit, besuche ich dich.|2,3|Zeit habe|Setelah wenn kata kerja di akhir.|After wenn the verb goes to the end.`),
    fj3: S(`Der Mann, der ich gesehen habe, ist Arzt.|2|den|Objek dalam anak kalimat relatif: den.|Object in the relative clause: den.
Das Haus wird im Moment renovieren.|5|renoviert|Passiv: werden + Partizip II.|Passive: werden + Partizip II.
Ich habe vergessen, dich anrufen.|4|anzurufen|Infinitif dengan zu: anzurufen.|Infinitive with zu: anzurufen.
Wenn ich Zeit habe, würde ich mitkommen.|3|hätte|Pengandaian: Konjunktiv II di kedua bagian.|Hypothetical: Konjunktiv II in both parts.
Wegen dem schlechten Wetters bleiben wir hier.|1|des|wegen + Genitiv: des schlechten Wetters.|wegen + genitive: des schlechten Wetters.
Als ich klein bin, wohnte ich am Meer.|3|war|als = masa lalu: war.|als = past: war.
Ich spreche mit dem Student.|4|Studenten|n-Deklination: dem Studenten.|n-declension: dem Studenten.
Nachdem ich gegessen habe, ging ich spazieren.|3|hatte|Lebih dulu dari Präteritum: Plusquamperfekt.|Before the Präteritum: Plusquamperfekt.
Er lernt viel, um er die Prüfung besteht.|3|damit|Dengan subjek sendiri: damit … besteht.|With its own subject: damit … besteht.
Woran wartest du?|0|Worauf|warten auf → worauf.|warten auf → worauf.
Obwohl es regnete, trotzdem gingen wir raus.|3|—|obwohl saja sudah cukup; trotzdem berlebihan.|obwohl is enough; trotzdem is one too many.
Sie spricht nicht nur Deutsch, aber auch Spanisch.|5|sondern|nicht nur … sondern auch.|nicht nur … sondern auch.
Je mehr du übst, desto du wirst besser.|5,6,7|besser wirst du|desto + Komparativ + Verb.|desto + comparative + verb.
Das ist die Frau, ihre Tochter hier arbeitet.|4|deren|Relatif Genitiv feminin: deren.|Genitive relative pronoun, feminine: deren.
Ich kenne den neue Kollegen noch nicht.|3|neuen|Akkusativ maskulin setelah den: neuen.|Accusative masculine after den: neuen.
Das Auto wurde von meinen Bruder repariert.|4|meinem|von + Dativ: meinem Bruder.|von + dative: meinem Bruder.
Während dem Essens klingelte das Telefon.|1|des|während + Genitiv: des Essens.|während + genitive: des Essens.
Ich freue mich darüber, dich morgen zu sehen.|3|darauf|Untuk hal yang akan datang: sich freuen auf → darauf.|For something in the future: sich freuen auf → darauf.
Bevor ich gehe schlafen, lese ich noch.|2,3|schlafen gehe|Setelah bevor kata kerja di akhir.|After bevor the verb goes to the end.
Das hätte ich nicht gemacht, wenn ich du bin.|8|wäre|Pengandaian: wenn ich du wäre.|Hypothetical: wenn ich du wäre.`),
    pr1: S(`Ich komme ___ Indonesien.|aus / von / nach|Asal negara: aus.|Country of origin: aus.
Wir fahren morgen ___ Berlin.|nach / zu / in|Ke kota atau negara tanpa artikel: nach.|To a city or country without an article: nach.
Der Kurs beginnt ___ neun Uhr.|um / am / im|Jam: um.|Clock time: um.
___ Montag habe ich frei.|Am / Im / Um|Hari: am.|Days: am.
___ Sommer schwimme ich oft.|Im / Am / Um|Musim dan bulan: im.|Seasons and months: im.
Ich fahre ___ dem Bus zur Arbeit.|mit / bei / von|Kendaraan: mit + Dativ.|Means of transport: mit + dative.
Heute gehe ich ___ Arzt.|zum / nach / im|Ke orang: zu + dem = zum.|To a person: zu + dem = zum.
Ich bin gerade ___ Hause.|zu / nach / in|Berada di rumah: zu Hause.|At home: zu Hause.
Jetzt gehe ich ___ Hause.|nach / zu / in|Menuju rumah: nach Hause.|Going home: nach Hause.
Das Geschenk ist ___ dich.|für / mit / von|für + Akkusativ.|für + accusative.
Ich trinke Tee ___ Zucker, süß mag ich nicht.|ohne / mit / für|Tidak suka manis: ohne.|I don't like sweet: ohne.
Sie arbeitet ___ zwei Jahren hier.|seit / vor / ab|Mulai dulu dan masih berlangsung: seit + Dativ.|Started in the past and still going on: seit + dative.
Ich wohne ___ meinen Eltern.|bei / zu / nach|Tinggal di rumah seseorang: bei.|Living at someone's place: bei.
Das Büro ist ___ acht bis zwölf geöffnet.|von / um / ab|Rentang: von … bis.|A range: von … bis.
___ dem Essen putze ich mir die Zähne.|Nach / Aus / Zu|Sesudah: nach + Dativ.|After: nach + dative.
Wir treffen uns ___ dem Kino.|vor / um / für|Di depan: vor + Dativ.|In front of: vor + dative.
Ich gehe gern ___ Kino.|ins / im / zum|Wohin? in + das = ins.|Wohin? in + das = ins.
Ein Brief ___ meiner Oma ist da.|von / aus / bei|Dari seseorang: von.|From a person: von.`),
    pr2: S(`Ich warte ___ den Bus.|auf / für / an|warten auf + Akkusativ.|warten auf + accusative.
Er interessiert sich ___ Fußball.|für / an / um|sich interessieren für.|sich interessieren für.
Denkst du noch ___ den Urlaub?|an / auf / über|denken an + Akkusativ.|denken an + accusative.
Wir sprechen ___ das Wetter.|über / auf / an|sprechen über + Akkusativ.|sprechen über + accusative.
Ich freue mich ___ das nächste Wochenende.|auf / über / für|Hal yang akan datang: sich freuen auf.|Something still to come: sich freuen auf.
Sie hat Angst ___ Spinnen.|vor / von / für|Angst haben vor + Dativ.|Angst haben vor + dative.
Das Buch liegt ___ dem Tisch.|auf / an / über|Di atas permukaan: auf + Dativ.|On a surface: auf + dative.
Häng das Bild bitte ___ die Wand!|an / auf / in|Permukaan tegak: an + Akkusativ.|A vertical surface: an + accusative.
Die Katze schläft ___ dem Bett.|unter / um / durch|Di kolong: unter + Dativ.|Under: unter + dative.
Das Café ist ___ der Bank und der Post.|zwischen / neben / hinter|Antara dua hal: zwischen.|Between two things: zwischen.
Ich habe ___ einem Jahr geheiratet.|vor / seit / nach|… yang lalu: vor + Dativ.|… ago: vor + dative.
Er nimmt ___ einem Kurs teil.|an / auf / für|teilnehmen an + Dativ.|teilnehmen an + dative.
Kümmerst du dich ___ die Kinder?|um / für / an|sich kümmern um + Akkusativ.|sich kümmern um + accusative.
Ich ärgere mich ___ den Lärm.|über / vor / auf|sich ärgern über + Akkusativ.|sich ärgern über + accusative.
Wir gehen ___ den Park nach Hause.|durch / für / gegen|Melewati bagian dalam: durch + Akkusativ.|Through: durch + accusative.
Das Kind ist ___ den Baum gelaufen.|gegen / durch / für|Menabrak: gegen + Akkusativ.|Into / against: gegen + accusative.
Ich bin ___ deiner Meinung einverstanden.|mit / für / zu|einverstanden sein mit + Dativ.|einverstanden sein mit + dative.
Er träumt ___ einem eigenen Haus.|von / über / an|träumen von + Dativ.|träumen von + dative.
Stell die Schuhe bitte ___ die Tür!|hinter / um / durch|Wohin? hinter + Akkusativ.|Wohin? hinter + accusative.
Ich gratuliere dir ___ Geburtstag!|zum / für den / am|gratulieren zu + Dativ.|gratulieren zu + dative.`),
    pr3: S(`___ des Regens fand das Fest statt.|Trotz / Wegen / Dank|Meskipun hujan: trotz + Genitiv.|Despite the rain: trotz + genitive.
___ einer Erkältung konnte er nicht singen.|Wegen / Trotz / Statt|Karena: wegen + Genitiv.|Because of: wegen + genitive.
___ der Ferien arbeite ich im Hotel.|Während / Zwischen / Gegen|Selama: während + Genitiv.|During: während + genitive.
___ eines Kuchens nehme ich lieber Obst.|Statt / Wegen / Während|Sebagai ganti: statt + Genitiv.|Instead of: statt + genitive.
Das hängt ___ Wetter ab.|vom / am / beim|abhängen von + Dativ.|abhängen von + dative.
Sie hat sich ___ eine Stelle beworben.|um / für / auf|sich bewerben um + Akkusativ.|sich bewerben um + accusative.
Er hat sich ___ seinem Chef beschwert.|bei / an / vor|sich beschweren bei + orang.|sich beschweren bei + person.
Ich habe mich ___ die laute Musik beschwert.|über / um / von|sich beschweren über + masalah.|sich beschweren über + problem.
Wir müssen ___ Müll verzichten.|auf / an / von|verzichten auf + Akkusativ.|verzichten auf + accusative.
Hast du dich ___ die neue Stadt gewöhnt?|an / in / auf|sich gewöhnen an + Akkusativ.|sich gewöhnen an + accusative.
Das Museum wurde ___ einem Architekten aus Wien gebaut.|von / durch / bei|Pelaku dalam Passiv: von + Dativ.|The person who does it in the passive: von + dative.
Der Text besteht ___ drei Teilen.|aus / von / mit|bestehen aus + Dativ.|bestehen aus + dative.
Sie leidet ___ einer Allergie.|an / vor / mit|leiden an (penyakit) + Dativ.|leiden an (illness) + dative.
Ich bin stolz ___ meine Tochter.|auf / für / über|stolz auf + Akkusativ.|stolz auf + accusative.
Achten Sie bitte ___ Ihr Gepäck!|auf / für / um|achten auf + Akkusativ.|achten auf + accusative.
Er hat ___ dem Rauchen aufgehört.|mit / von / an|aufhören mit + Dativ.|aufhören mit + dative.
Das Rathaus liegt ___ des Parks.|außerhalb / neben / zwischen|Di luar: außerhalb + Genitiv.|Outside: außerhalb + genitive.
Man erkennt ihn ___ seiner Stimme.|an / durch / in|erkennen an + Dativ.|erkennen an + dative.
Viele Menschen protestieren ___ den Plan.|gegen / mit / vor|protestieren gegen + Akkusativ.|protestieren gegen + accusative.
Ich entscheide mich ___ den Kurs am Abend.|für / auf / um|sich entscheiden für + Akkusativ.|sich entscheiden für + accusative.`),
    nb1: S(`Ich komme aus Indonesien und wohne jetzt in Köln.|Saya dari Indonesia dan sekarang tinggal di Köln.|I come from Indonesia and now live in Cologne.
Am Samstag möchte ich mit Anna ins Kino gehen.|Hari Sabtu aku ingin ke bioskop dengan Anna.|On Saturday I would like to go to the cinema with Anna.
Können Sie mir den Weg zum Bahnhof zeigen?|Bisa tunjukkan jalan ke stasiun?|Can you show me the way to the station?
Ich muss heute bis acht Uhr arbeiten.|Hari ini aku harus kerja sampai jam delapan.|I have to work until eight today.
Wir haben gestern Fußball gespielt.|Kemarin kami main bola.|We played football yesterday.
Er steht jeden Morgen um sechs Uhr auf.|Dia bangun jam enam setiap pagi.|He gets up at six every morning.
Wann fährt der nächste Zug nach München ab?|Kapan kereta berikutnya ke München berangkat?|When does the next train to Munich leave?
Meine Schwester ist mit dem Fahrrad zur Schule gefahren.|Adikku pergi ke sekolah naik sepeda.|My sister went to school by bike.
Ich trinke keinen Kaffee, aber ich trinke gern Tee.|Aku tidak minum kopi, tapi suka teh.|I don't drink coffee, but I like tea.
Darf ich bei Ihnen kurz telefonieren?|Boleh saya menelepon sebentar di tempat Anda?|May I make a quick phone call at your place?
Am Abend koche ich mit meinem Mann.|Malam hari aku memasak dengan suamiku.|In the evening I cook with my husband.
Das Kind will heute nicht in den Kindergarten gehen.|Anak itu hari ini tidak mau ke TK.|The child doesn't want to go to kindergarten today.`),
    nb2: S(`Ich bleibe zu Hause, weil ich Fieber habe.|Aku tinggal di rumah karena demam.|I'm staying at home because I have a fever.
Er glaubt, dass der Zug pünktlich kommt.|Dia yakin keretanya datang tepat waktu.|He believes that the train will be on time.
Wenn das Wetter schön ist, gehen wir schwimmen.|Kalau cuacanya bagus, kami berenang.|If the weather is nice, we go swimming.
Weißt du, ob Lisa morgen zur Party kommt?|Kamu tahu apakah Lisa datang ke pesta besok?|Do you know whether Lisa is coming to the party tomorrow?
Es ist kalt, deshalb ziehe ich eine Jacke an.|Dingin, karena itu aku memakai jaket.|It is cold, so I put on a jacket.
Er ist müde, trotzdem lernt er weiter.|Dia lelah, namun tetap belajar.|He is tired, but he keeps on studying.
Können Sie mir sagen, wo die Post ist?|Bisa beri tahu saya di mana kantor pos?|Can you tell me where the post office is?
Ich freue mich, dass du mich besuchst.|Aku senang kamu mengunjungiku.|I'm happy that you are visiting me.
Wenn ich Zeit hätte, würde ich dir gern helfen.|Kalau punya waktu, aku mau membantumu.|If I had time, I would like to help you.
Mein Bruder ist viel größer als mein Vater.|Kakakku jauh lebih tinggi daripada ayahku.|My brother is much taller than my father.
Nächstes Jahr werde ich in Österreich studieren.|Tahun depan aku akan kuliah di Austria.|Next year I will study in Austria.
Als Kind durfte ich abends nicht lange fernsehen.|Waktu kecil aku tidak boleh lama menonton TV di malam hari.|As a child I wasn't allowed to watch TV for long in the evening.
Ich habe mich über das Geschenk gefreut.|Aku senang dengan hadiah itu.|I was happy about the present.
Sie fragt, wann der Kurs am Montag beginnt.|Dia bertanya jam berapa kursus hari Senin mulai.|She asks when the course starts on Monday.`),
    nb3: S(`Obwohl es stark regnete, gingen wir im Wald spazieren.|Meskipun hujan deras, kami jalan-jalan di hutan.|Although it was raining heavily, we went for a walk in the forest.
Nachdem sie gegessen hatte, rief sie ihre Mutter an.|Setelah makan, dia menelepon ibunya.|After she had eaten, she called her mother.
Das ist der Film, den ich dir empfohlen habe.|Itu film yang kurekomendasikan kepadamu.|That is the film I recommended to you.
Ich lerne jeden Tag, um die Prüfung zu bestehen.|Aku belajar tiap hari supaya lulus ujian.|I study every day in order to pass the exam.
Bevor du gehst, musst du das Fenster schließen.|Sebelum pergi, kamu harus menutup jendela.|Before you go, you have to close the window.
Während er kochte, deckte seine Tochter den Tisch.|Sementara dia memasak, putrinya menata meja.|While he was cooking, his daughter set the table.
Wenn ich reich wäre, würde ich weniger arbeiten.|Kalau kaya, aku akan bekerja lebih sedikit.|If I were rich, I would work less.
Die Brücke wird im nächsten Jahr repariert.|Jembatan itu diperbaiki tahun depan.|The bridge will be repaired next year.
Er spricht langsam, damit wir ihn verstehen.|Dia bicara pelan supaya kami mengerti.|He speaks slowly so that we understand him.
Als ich gestern nach Hause kam, war niemand da.|Waktu aku pulang kemarin, tidak ada siapa-siapa.|When I came home yesterday, nobody was there.
Es ist wichtig, vor der Prüfung gut zu schlafen.|Penting untuk tidur cukup sebelum ujian.|It is important to sleep well before the exam.
Je mehr ich lese, desto besser verstehe ich Deutsch.|Makin banyak membaca, makin baik aku paham bahasa Jerman.|The more I read, the better I understand German.
Die Frau, der ich geholfen habe, ist Ärztin.|Perempuan yang kubantu itu seorang dokter.|The woman I helped is a doctor.
Er hat weder Zeit noch Lust, ins Kino zu gehen.|Dia tidak punya waktu maupun keinginan ke bioskop.|He has neither the time nor the desire to go to the cinema.`)
  };
})();
