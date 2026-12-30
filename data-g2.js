/*! Deutsch Cifocus © 2026 CAL. Semua hak dilindungi / All rights reserved. Lihat LICENSE. */
/* Data permainan B2 (4) dan C1 (5): Fehlerjagd (fj), Präpositionen (pr), Satz-Puzzle (nb). Format sama dengan data-g.js */
D.g2 = (function () {
  const S = s => s.trim().split('\n').map(l => l.split('|'));
  return {
    fj4: S(`Wenn ich das gewusst habe, hätte ich dich angerufen.|4|hätte|Syarat yang tidak terjadi: gewusst hätte.|Unreal condition: gewusst hätte.
Das Haus ist im letzten Jahr renoviert geworden.|7|worden|Passiv Perfekt memakai worden.|The passive Perfekt uses worden.
Er tut so, als ob er schläft würde.|6|schlafen|Infinitiv sebelum würde.|Infinitive before würde.
Diese Aufgabe lässt sich leicht gelöst.|5|lösen|sich lassen + Infinitiv.|sich lassen + infinitive.
Aufgrund dem Sturm fielen viele Züge aus.|1,2|des Sturms|aufgrund + Genitiv.|aufgrund + genitive.
Das ist alles, das ich dazu sagen kann.|3|was|Setelah alles: was.|After alles: was.
Je mehr er übt, desto er wird besser.|5,6,7|besser wird er|desto + Komparativ + kata kerja.|desto + comparative + verb.
Sie sagt, ihr Bruder seie im Urlaub.|4|sei|sein → er sei.|sein → er sei.
Der Vertrag ist abgelaufen, folglich wir müssen ausziehen.|5,6|müssen wir|Setelah folglich langsung kata kerja.|After folglich comes the verb.
Wir müssen heute noch eine Entscheidung machen.|6|treffen|eine Entscheidung treffen.|eine Entscheidung treffen.
Ich bin stolz auf, dass du es geschafft hast.|3|darauf|Sebelum dass: darauf.|Before dass: darauf.
Die Frau, dessen Tochter hier studiert, kommt aus Polen.|2|deren|die Frau → deren.|die Frau → deren.
Das Formular muss vollständig ausfüllen werden.|4|ausgefüllt|Passiv: Partizip II + werden.|Passive: Partizip II + werden.
Die steigende Mieten machen vielen Menschen Sorgen.|1|steigenden|Jamak dengan die: -en.|Plural after die: -en.
Er hat weder kein Geld noch eine Wohnung.|3,4|Geld|weder sudah negatif.|weder is already negative.`),
    fj5: S(`Bei es regnet, findet das Fest im Saal statt.|1,2|Regen|bei + kata benda.|bei + noun.
Der Zeuge sagte, er war nicht am Tatort gewesen.|4|sei|Kalimat tidak langsung: sei … gewesen.|Reported speech: sei … gewesen.
Die Täter müssen durch die Tür gekommen haben.|7|sein|kommen → sein.|kommen → sein.
Bis Montag werden wir alles erledigt.|5|erledigt haben|Futur II: Partizip II + haben.|Futur II: Partizip II + haben.
So klug ist er auch, hier irrt er sich.|2,3,4|er auch ist|so … auch: kata kerja di akhir.|so … auch: verb at the end.
Es ist zu laut, dass man schlafen könnte.|4|als dass|zu …, als dass + Konjunktiv II.|zu …, als dass + Konjunktiv II.
Genau nehmend hat er nicht gelogen.|1|genommen|Ungkapan tetap: genau genommen.|Set phrase: genau genommen.
Bitte schicken Sie das zu ausfüllende Formular zurück.|4,5|auszufüllende|zu di tengah: auszufüllende.|zu in the middle: auszufüllende.
Diese Behauptung bedarf einen Beweis.|3,4|eines Beweises|bedürfen + Genitiv.|bedürfen + genitive.
Das neue Gesetz kommt im Mai in Kraft.|3|tritt|in Kraft treten.|in Kraft treten.
Sie hat den Roman ins Deutsche übergesetzt.|6|übersetzt|Tidak terpisah: tanpa ge-.|Inseparable: no ge-.
Darüber hinaus es gibt noch andere Gründe.|2,3|gibt es|Posisi 1, lalu kata kerja.|Position 1, then the verb.
Hinzu kommt, dass steigen die Preise weiter.|3,4,5,6|die Preise weiter steigen|dass → kata kerja di akhir.|dass → verb at the end.
Ich bin mich der Gefahr durchaus bewusst.|2|mir|sich (Dativ) einer Sache bewusst sein.|sich (dative) einer Sache bewusst sein.
Er ging, ohne sich zu verabschiedet.|5|verabschieden|ohne … zu + Infinitiv.|ohne … zu + infinitive.`),
    pr4: S(`___ des Streiks fuhren keine Züge.|Aufgrund / Mithilfe / Anstelle|Sebab: aufgrund + Genitiv.|Cause: aufgrund + genitive.
Der Erfolg hängt ___ vielen Faktoren ab.|von / an / auf|abhängen von + Dativ.|abhängen von + dative.
Sie ist ___ die Rechnungen zuständig.|für / mit / von|zuständig für + Akkusativ.|zuständig für + accusative.
Bitte nehmen Sie Rücksicht ___ die Nachbarn.|auf / an / für|Rücksicht nehmen auf + Akkusativ.|Rücksicht nehmen auf + accusative.
Viele übten Kritik ___ dem Plan.|an / auf / gegen|Kritik üben an + Dativ.|Kritik üben an + dative.
Er verzichtet ___ Zucker im Kaffee.|auf / von / über|verzichten auf + Akkusativ.|verzichten auf + accusative.
___ einer Umfrage lesen Jugendliche weniger.|Laut / Statt / Trotz|Menurut sumber: laut + Dativ.|According to: laut + dative.
Wir freuen uns über Ihr Interesse ___ unserem Kurs.|an / für / auf|das Interesse an + Dativ.|das Interesse an + dative.
Sie leidet ___ starken Kopfschmerzen.|unter / von / über|leiden unter + Dativ.|leiden unter + dative.
Das Team besteht ___ sechs Personen.|aus / von / in|bestehen aus + Dativ.|bestehen aus + dative.
Ich zweifle ___ seiner Geschichte.|an / von / über|zweifeln an + Dativ.|zweifeln an + dative.
Jeder kann etwas ___ Umweltschutz beitragen.|zum / für den / am|beitragen zu + Dativ.|beitragen zu + dative.
Die Nachfrage ___ Wohnungen steigt.|nach / für / um|die Nachfrage nach + Dativ.|die Nachfrage nach + dative.
Das Buch wurde ___ einer Schülerin geschrieben.|von / durch die / mit|Pelaku dalam Passiv: von + Dativ.|Agent in the passive: von + dative.`),
    pr5: S(`Das Gesetz stößt ___ Widerstand.|auf / an / gegen|stoßen auf + Akkusativ: mendapat.|stoßen auf + accusative: to meet with.
Er beruft sich ___ alte Dokumente.|auf / an / über|sich berufen auf + Akkusativ.|sich berufen auf + accusative.
Man verdächtigt sie ___ Diebstahls.|des / dem / den|verdächtigen + Genitiv.|verdächtigen + genitive.
Die Autorin setzt sich ___ dem Thema Heimat auseinander.|mit / an / zu|sich auseinandersetzen mit + Dativ.|sich auseinandersetzen mit + dative.
___ des hohen Alters arbeitet sie noch täglich.|Ungeachtet / Aufgrund / Zwecks|Meskipun: ungeachtet + Genitiv.|Despite: ungeachtet + genitive.
Die Kosten belaufen sich ___ zwei Millionen Euro.|auf / an / um|sich belaufen auf + Akkusativ.|sich belaufen auf + accusative.
Das geht ___ Kosten der Qualität.|auf / zu / an|auf Kosten + Genitiv = dengan mengorbankan.|auf Kosten + genitive = at the expense of.
Sie war maßgeblich ___ dem Erfolg beteiligt.|an / auf / bei|beteiligt an + Dativ.|beteiligt an + dative.
Reichtum geht nicht immer ___ Glück einher.|mit / von / zu|einhergehen mit + Dativ.|einhergehen mit + dative.
Diese These lässt sich ___ Beispielen belegen.|mit / an / aus|belegen mit + Dativ.|belegen mit + dative.
Er hadert ___ seinem Schicksal.|mit / über / an|hadern mit + Dativ.|hadern mit + dative.
___ Anbetracht der Lage sagen wir das Fest ab.|In / Auf / Zu|in Anbetracht + Genitiv = mengingat.|in Anbetracht + genitive = in view of.
Es mangelt ___ bezahlbarem Wohnraum.|an / von / auf|es mangelt an + Dativ.|es mangelt an + dative.
Wir müssen uns ___ das Wesentliche beschränken.|auf / an / um|sich beschränken auf + Akkusativ.|sich beschränken auf + accusative.`),
    nb4: S(`Hättest du mich gefragt, hätte ich dir gern geholfen.|Seandainya kamu bertanya, aku pasti senang membantu.|If you had asked me, I would have been happy to help.
Er tut so, als ob er nichts gehört hätte.|Dia berpura-pura tidak mendengar apa-apa.|He acts as if he hadn't heard anything.
Die Rechnung hätte schon letzte Woche bezahlt werden müssen.|Tagihan itu seharusnya sudah dibayar minggu lalu.|The bill should have been paid last week.
Obwohl das Gerät teuer war, lässt es sich kaum bedienen.|Meskipun mahal, alat itu hampir tidak bisa dioperasikan.|Although the device was expensive, it's hardly usable.
Wer im Urlaub Ruhe sucht, sollte nicht im August fahren.|Siapa yang mencari ketenangan saat liburan sebaiknya tidak pergi bulan Agustus.|Anyone looking for peace on holiday shouldn't travel in August.
Man spart viel Geld, indem man selbst kocht.|Orang bisa berhemat banyak dengan memasak sendiri.|You save a lot of money by cooking yourself.
Während die einen feiern, müssen die anderen arbeiten.|Sementara sebagian berpesta, yang lain harus bekerja.|While some celebrate, others have to work.
Die Ministerin betonte, dass es keine Alternative gebe.|Menteri (pr) menegaskan bahwa tidak ada alternatif.|The minister stressed that there was no alternative.
Je länger wir warten, desto teurer wird die Reise.|Makin lama kita menunggu, makin mahal perjalanannya.|The longer we wait, the more expensive the trip gets.
Der von allen gelobte Film läuft nur noch heute.|Film yang dipuji semua orang itu hanya tayang sampai hari ini.|The film praised by everyone is only on today.
Es kommt darauf an, wie viel Zeit wir haben.|Tergantung berapa banyak waktu yang kita punya.|It depends on how much time we have.
Sie hat die Stelle bekommen, womit niemand gerechnet hatte.|Dia (pr) mendapat pekerjaan itu, hal yang tidak diduga siapa pun.|She got the job, which nobody had expected.`),
    nb5: S(`So sehr sie sich auch bemühte, sie fand keine Lösung.|Sekeras apa pun dia berusaha, dia tidak menemukan solusi.|However hard she tried, she found no solution.
Der Text ist zu lang, als dass ihn jemand lesen würde.|Teks itu terlalu panjang untuk dibaca orang.|The text is too long for anyone to read it.
Zu Hause angekommen, legte er sich sofort ins Bett.|Setibanya di rumah, dia langsung tidur.|Having got home, he went straight to bed.
Er behauptet, er sei an jenem Abend zu Hause gewesen.|Dia mengaku berada di rumah malam itu.|He claims he was at home that evening.
Bis du zurückkommst, werde ich die Küche aufgeräumt haben.|Saat kamu kembali, dapurnya sudah kubereskan.|By the time you come back, I will have tidied the kitchen.
Sie verließ das Haus, ohne dass es jemand bemerkte.|Dia (pr) meninggalkan rumah tanpa ada yang sadar.|She left the house without anyone noticing.
Die noch zu klärenden Fragen werden am Montag besprochen.|Pertanyaan yang masih harus dijelaskan dibahas hari Senin.|The questions still to be clarified will be discussed on Monday.
Hinzu kommt, dass immer mehr Menschen allein leben.|Ditambah lagi, makin banyak orang hidup sendiri.|In addition, more and more people live alone.
Gelesen habe ich das Buch, verstanden habe ich es nicht.|Bukunya sudah kubaca, tapi tidak kupahami.|I have read the book, but I haven't understood it.
Die Studie ist insofern wichtig, als sie Vorurteile widerlegt.|Studi itu penting karena membantah prasangka.|The study is important in that it refutes prejudices.
Wenngleich die Kritik berechtigt war, traf sie ihn hart.|Meskipun kritiknya beralasan, itu sangat memukulnya.|Although the criticism was justified, it hit him hard.
Man wird den Fehler wohl übersehen haben.|Kesalahan itu mungkin terlewat.|The mistake was probably overlooked.`)
  };
})();
