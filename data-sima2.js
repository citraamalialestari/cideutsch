/* Simulasi A2 – 3 paket ORISINAL, mengikuti struktur Goethe-Zertifikat A2 (bukan soal resmi).
   =paket · @bagian|jenis · teks biasa · >naskah audio · *pilihan (untuk match) · ?soal|jawaban (mc: benar pertama; rf: 1/0; match: huruf atau X) */
D.sima2 = SIMP('A2', `
=a2p1|Paket 1
@L1|mc
Ein Koch auf vier Rädern
Seit zwei Jahren fährt Emil Brandt mit seinem alten Bus durch die Dörfer rund um Kassel. Im Bus ist eine kleine Küche. Früher hat der 44-Jährige in einem großen Hotel gearbeitet, aber dort hatte er keinen Kontakt zu den Gästen. „Ich habe gekocht, aber ich habe nie gesehen, wer isst“, sagt er. Dann hat er von seinem Onkel den Bus bekommen und ihn sechs Monate lang umgebaut. Jeden Tag steht er in einem anderen Dorf. Viele ältere Leute kommen zu ihm, denn in den Dörfern gibt es oft kein Restaurant mehr. Sie essen eine Suppe und reden miteinander. Am beliebtesten ist seine Kartoffelsuppe. Im Winter macht Emil acht Wochen Pause. Dann reist er und sucht neue Rezepte.
?Emil Brandt hat früher|in einem Hotel gekocht. / Busse repariert. / in einem Dorf gewohnt.
?An seiner alten Arbeit hat ihm nicht gefallen, dass|er die Gäste nicht gesehen hat. / er zu wenig verdient hat. / er nachts arbeiten musste.
?Den Bus|hat er von einem Verwandten bekommen. / hat er neu gekauft. / hat er vom Hotel gemietet.
?Viele ältere Leute kommen, weil|es im Dorf kein Restaurant gibt. / das Essen kostenlos ist. / sie Emil von früher kennen.
?Im Winter|fährt Emil weg und sucht Ideen. / kocht Emil im Hotel. / steht der Bus in Kassel auf dem Markt.
@L2|mc
KAUFHAUS LINDNER
4. Stock: Restaurant, Kundentoiletten, Reisebüro
3. Stock: Möbel, Lampen, Teppiche, Bettwäsche, Handtücher
2. Stock: Herrenmode, Sportkleidung, Fahrräder, Koffer und Taschen
1. Stock: Damenmode, Kinderkleidung, Spielwaren, Schuhe
Erdgeschoss: Parfüm, Schmuck, Uhren, Zeitschriften, Schreibwaren
Untergeschoss: Lebensmittel, Geschirr, Töpfe, Schlüsseldienst
?Sie brauchen einen Kugelschreiber und ein Heft.|Erdgeschoss / 1. Stock / anderer Stock
?Sie möchten für Ihre Nichte eine Puppe kaufen.|1. Stock / 3. Stock / anderer Stock
?Sie suchen ein Badetuch für das Schwimmbad.|3. Stock / 2. Stock / anderer Stock
?Sie möchten einen Schlüssel nachmachen lassen.|anderer Stock / 2. Stock / 4. Stock
?Sie möchten eine Reise nach Portugal buchen.|4. Stock / 2. Stock / anderer Stock
@L3|mc
Liebe Karla,
endlich habe ich Zeit, dir zu schreiben. Seit drei Wochen wohne ich jetzt in Leipzig. Die Stadt gefällt mir sehr, nur meine alten Freunde fehlen mir. Meine neue Arbeit im Krankenhaus ist anstrengend, aber die Kollegen sind nett. Mit einer Kollegin, Jana, gehe ich jeden Mittwoch zum Yoga. Meine Wohnung ist klein und liegt im fünften Stock, leider ohne Aufzug. Beim Umzug hat mein Bruder den ganzen Tag Kisten getragen. Danach konnte er sich zwei Tage kaum bewegen! Hast du Lust, mich im Mai zu besuchen? Dann findet hier ein großes Musikfestival statt. Du kannst auf meinem Sofa schlafen. Bring bitte unbedingt deine Gitarre mit!
Liebe Grüße
Sonja
?Sonja vermisst in Leipzig|ihre Freunde. / ihre alte Arbeit. / ihren Bruder.
?Jana ist|eine Kollegin von Sonja. / Sonjas Nachbarin. / die Yogalehrerin.
?Die Wohnung hat einen Nachteil:|Es gibt keinen Aufzug. / Sie ist sehr laut. / Sie ist weit vom Krankenhaus.
?Sonjas Bruder|hat beim Umzug geholfen. / wohnt auch in Leipzig. / spielt Gitarre.
?Karla soll im Mai|nach Leipzig kommen. / auf einem Festival arbeiten. / ein Sofa mitbringen.
@L4|match
*a|www.garten-hilfe.example – Keine Zeit für den Garten? Wir schneiden Bäume und mähen den Rasen. Auch am Wochenende.
*b|www.tanzhaus.example – Salsa, Tango, Walzer. Kurse für Anfänger, dienstags 20 Uhr. Auch ohne Partner!
*c|www.sprachtandem.example – Du sprichst Deutsch und möchtest Spanisch üben? Hier findest du einen Partner. Kostenlos.
*d|www.kinderfest-profi.example – Clown, Musik und Spiele für den Kindergeburtstag. Wir kommen zu Ihnen nach Hause.
*e|www.rad-und-tat.example – Wir reparieren Ihr Fahrrad in 24 Stunden. Gebrauchte Räder ab 80 Euro.
*f|www.zimmer-frei.example – Möblierte Zimmer für Studierende, ab 280 Euro im Monat, Nähe Universität.
?Tim wird sechs Jahre alt. Seine Mutter möchte ein lustiges Fest zu Hause machen.|d
?Frau Alt ist 78. Sie kann nicht mehr allein im Garten arbeiten.|a
?Boris möchte tanzen lernen, aber er hat keine Tanzpartnerin.|b
?Lina sucht für ihren Hund einen Platz, wo er im Urlaub bleiben kann.|X
?Marek studiert ab Oktober und braucht eine billige Unterkunft mit Möbeln.|f
@H1|mc|2
>Ansage: Guten Tag, hier ist die Bäckerei Holz. Frau Meier, Ihre Torte für den Geburtstag ist fertig. Sie können sie heute bis achtzehn Uhr abholen. Morgen haben wir leider geschlossen.
?Wann kann Frau Meier die Torte abholen?|heute bis 18 Uhr / morgen ab 8 Uhr / morgen bis 18 Uhr
>Mann: Hallo Nina, hier ist Oskar. Das Kino ist leider ausverkauft. Aber ich habe eine andere Idee: Wir könnten bei mir Pizza machen. Bring doch eine Flasche Saft mit. Bis später!
?Was schlägt Oskar vor?|zusammen Pizza machen / ins Kino gehen / ins Restaurant gehen
>Durchsage: Liebe Besucherinnen und Besucher, der Tierpark schließt in dreißig Minuten. Bitte gehen Sie langsam zum Ausgang Süd. Der Ausgang Nord ist heute wegen Bauarbeiten geschlossen.
?Was sollen die Besucher tun?|zum Ausgang Süd gehen / zum Ausgang Nord gehen / noch 30 Minuten warten
>Frau: Und jetzt der Verkehr: Auf der A5 zwischen Karlsruhe und Offenburg stehen Sie nach einem Unfall eine Stunde im Stau. Fahren Sie besser über die Landstraße. Der Zugverkehr ist normal.
?Was ist das Problem?|Auf der Autobahn ist Stau. / Die Züge fahren nicht. / Die Landstraße ist gesperrt.
>Mann: Guten Tag, Herr Sahin, Praxis Doktor Winter. Die Ärztin ist diese Woche krank. Ihr Termin am Donnerstag fällt deshalb aus. Rufen Sie uns bitte ab Montag wegen eines neuen Termins an.
?Warum fällt der Termin aus?|Die Ärztin ist krank. / Herr Sahin ist krank. / Die Praxis zieht um.
@H2|match|1
*a|einkaufen
*b|schwimmen
*c|arbeiten
*d|Oma besuchen
*e|kochen
*f|lernen
*g|ins Theater gehen
>Frau: Was machst du eigentlich nächste Woche, Jan? Ich möchte dich mal wieder sehen.
Mann: Oh, die Woche ist voll. Am Montag muss ich lernen, am Dienstag schreibe ich ja die Prüfung.
Frau: Und am Dienstag nach der Prüfung?
Mann: Da gehe ich schwimmen. Das brauche ich dann! Am Mittwoch arbeite ich im Laden bis acht.
Frau: Und Donnerstag?
Mann: Da fahre ich zu meiner Oma. Eigentlich wollte ich einkaufen, aber das mache ich ein anderes Mal.
Frau: Am Freitag gehe ich mit Eva ins Theater. Kommst du mit?
Mann: Gern! Und am Samstag koche ich für uns alle, einverstanden?
?Dienstag|b
?Mittwoch|c
?Donnerstag|d
?Freitag|g
?Samstag|e
@H3|mc|1
>Frau: Entschuldigung, ich suche meinen Koffer.
Mann: Wie sieht er denn aus?
Frau: Er ist klein und rot. Nein, warten Sie, das ist der von meinem Mann. Meiner ist groß und grün.
?Wie sieht der Koffer der Frau aus?|groß und grün / klein und rot / groß und rot
>Mann: Möchtest du mit dem Auto fahren?
Frau: Nein, da finden wir keinen Parkplatz. Der Bus kommt erst in einer halben Stunde.
Mann: Dann gehen wir doch zu Fuß, das ist gesund.
?Wie kommen die beiden in die Stadt?|zu Fuß / mit dem Auto / mit dem Bus
>Frau: Was schenken wir Papa? Ein Buch hat er letztes Jahr bekommen.
Mann: Vielleicht einen Pullover?
Frau: Er hat schon so viele. Er wollte doch mal wieder ins Konzert.
Mann: Stimmt, wir kaufen Karten!
?Was bekommt der Vater?|Konzertkarten / ein Buch / einen Pullover
>Mann: Was kostet die Übernachtung?
Frau: Das Einzelzimmer kostet 65 Euro, mit Frühstück 73.
Mann: Dann nehme ich es mit Frühstück.
?Wie viel bezahlt der Mann?|73 Euro / 65 Euro / 37 Euro
>Frau: Wo treffen wir uns, wieder vor dem Café?
Mann: Das ist montags zu. Lieber am Brunnen vor dem Rathaus.
Frau: Gut, dann bis um drei am Brunnen.
?Wo treffen sie sich?|am Brunnen / vor dem Café / im Rathaus
@H4|rf|2
>Moderatorin: Heute bei uns im Studio: Lukas Hahn, er ist Busfahrer in Bremen. Herr Hahn, wollten Sie immer Busfahrer werden?
Herr Hahn: Nein, als Kind wollte ich Pilot werden. Aber dafür sehe ich nicht gut genug.
Moderatorin: Was gefällt Ihnen an Ihrem Beruf?
Herr Hahn: Die Menschen! Manche Fahrgäste kenne ich seit Jahren. Eine alte Dame bringt mir jeden Freitag Kekse mit.
Moderatorin: Und was ist schwierig?
Herr Hahn: Die Arbeitszeiten. Manchmal beginne ich um vier Uhr morgens. Daran habe ich mich nie gewöhnt.
Moderatorin: Was machen Sie in Ihrer Freizeit?
Herr Hahn: Ich fahre gern Rad. Mit dem Auto fahre ich fast nie, ich habe auch keins.
Moderatorin: Und in zehn Jahren?
Herr Hahn: Da möchte ich immer noch Bus fahren, aber vielleicht nur noch halbe Tage.
?Als Kind wollte Lukas Hahn Pilot werden.|1
?Er mag den Kontakt zu den Fahrgästen.|1
?Das frühe Aufstehen ist für ihn heute kein Problem mehr.|0
?In der Freizeit fährt er viel Auto.|0
?Er möchte in zehn Jahren einen anderen Beruf haben.|0
@S1|sms|20|30
Sie sind auf dem Weg zu Ihrer Freundin Marta und kommen zu spät. Schreiben Sie Marta eine SMS.
-Entschuldigen Sie sich, dass Sie zu spät kommen.
-Schreiben Sie, warum.
-Nennen Sie eine neue Uhrzeit.
@S2|mail|30|40|f
Ihre Chefin, Frau Neumann, feiert am Freitag im Büro ihren Geburtstag und hat Sie eingeladen. Schreiben Sie Frau Neumann eine E-Mail.
-Bedanken Sie sich und sagen Sie, dass Sie kommen.
-Fragen Sie, ob Sie etwas mitbringen sollen.
-Fragen Sie nach dem Ort und der Uhrzeit.
@P1
Geburtstag? ¦ Wohnort? ¦ Beruf? ¦ Hobby?
@P2
Was machen Sie am Wochenende?
Freunde? ¦ Sport? ¦ Ausschlafen? ¦ Familie?
@P3
Sie möchten zusammen ein Geschenk für einen Freund kaufen. Finden Sie einen Termin am Samstag.
8–10 Uhr: Schwimmkurs ¦ 11–12 Uhr: Friseur ¦ 14–15 Uhr: Mittagessen mit den Eltern ¦ 17–19 Uhr: Fußball im Fernsehen
=a2p2|Paket 2
@L1|mc
Lernen neben den Enkeln
Mit 67 Jahren sitzt Rosa Keller wieder in einem Klassenzimmer. Dreimal pro Woche lernt sie an der Volkshochschule Englisch. Der Grund ist ihre Familie: Ihre Tochter ist vor acht Jahren nach Kanada gezogen, und die Enkel sprechen kaum Deutsch. „Am Telefon haben wir uns nur angelächelt, das hat mir nicht gereicht“, erzählt die Rentnerin. Am Anfang hatte sie Angst, dass sie zu alt zum Lernen ist. Aber die anderen Teilnehmer haben ihr Mut gemacht. Zu Hause kleben jetzt überall kleine Zettel mit Wörtern, sogar am Kühlschrank. Im letzten Sommer ist Rosa zum ersten Mal allein geflogen. „Mein Enkel hat meine Fehler korrigiert, und ich habe ihm gezeigt, wie man Apfelkuchen backt.“ Ihr nächstes Ziel: Sie möchte ein ganzes Buch auf Englisch lesen.
?Rosa Keller lernt Englisch, weil|sie mit ihren Enkeln sprechen möchte. / sie in Kanada arbeiten will. / ihre Tochter Lehrerin ist.
?Am Anfang|war sie unsicher wegen ihres Alters. / fand sie den Kurs langweilig. / wollte sie lieber allein lernen.
?Die anderen im Kurs|haben Rosa geholfen, weiterzumachen. / waren alle jünger als 20. / kamen aus Kanada.
?Zu Hause lernt Rosa|mit Zetteln. / mit dem Fernseher. / mit ihrem Mann.
?In Kanada hat Rosa|mit ihrem Enkel gebacken. / ein Buch gelesen. / einen Kurs besucht.
@L2|mc
VOLKSHOCHSCHULE – WAS FINDEN SIE WO?
Raum 101: Anmeldung, Information, Bücherverkauf
Raum 102–110: Deutschkurse, Prüfungen
Raum 201–208: Fremdsprachen (Englisch, Spanisch, Italienisch)
Raum 210: Computerkurse
Raum 301: Kochen und Backen
Raum 302–303: Malen, Fotografieren, Nähen
Sporthalle (Hof): Yoga, Tanz, Gymnastik
Keller: Musikräume, Chor
?Sie möchten sich für einen Kurs anmelden.|Raum 101 / Raum 210 / anderer Raum
?Sie möchten lernen, wie man Kleidung selbst macht.|Raum 302–303 / Raum 301 / anderer Raum
?Sie singen gern und suchen eine Gruppe.|anderer Raum / Sporthalle / Raum 302–303
?Sie möchten die A2-Prüfung machen.|Raum 102–110 / Raum 201–208 / anderer Raum
?Sie haben oft Rückenschmerzen und möchten sich mehr bewegen.|Sporthalle / Keller / anderer Raum
@L3|mc
Hallo Deniz,
vielen Dank für deine Nachricht! Ja, ich habe das Fahrrad noch. Es ist drei Jahre alt und in gutem Zustand, nur die Lampe vorne musst du reparieren. Neu hat es 450 Euro gekostet, ich möchte noch 180 dafür. Weil du ein Freund von Miriam bist, bekommst du es für 150. Ich verkaufe es, weil mir meine Eltern ein E-Bike geschenkt haben. Du kannst gern vorbeikommen und eine Runde fahren. Am besten passt es mir am Sonntag nach 15 Uhr. Am Samstag bin ich nicht da, weil meine Schwester heiratet. Ich wohne in der Gartenstraße 12, bitte bei „Vogt“ klingeln. Bring bitte Bargeld mit. Einen Helm kann ich dir auch noch geben, der ist mir zu klein.
Viele Grüße
Tobias
?Das Fahrrad|hat ein kleines Problem. / ist ganz neu. / ist ein E-Bike.
?Deniz muss|150 Euro bezahlen. / 180 Euro bezahlen. / 450 Euro bezahlen.
?Tobias verkauft das Rad, weil|er ein neues bekommen hat. / er umzieht. / es ihm zu klein ist.
?Am Samstag|ist Tobias auf einer Hochzeit. / kann Deniz vorbeikommen. / repariert Tobias die Lampe.
?Den Helm|kann Deniz auch bekommen. / muss Deniz selbst kaufen. / braucht Tobias noch.
@L4|match
*a|www.umzug-blitz.example – Umzüge in ganz Deutschland. Wir packen, tragen und bauen Ihre Möbel wieder auf.
*b|www.hof-sonnental.example – Urlaub auf dem Bauernhof. Kinder dürfen Tiere füttern und reiten. Ferienwohnungen ab 60 Euro.
*c|www.nachhilfe-plus.example – Probleme in Mathe oder Physik? Studenten helfen Schülern ab Klasse 5. Auch online.
*d|www.koch-mit-uns.example – Kochkurse am Samstag: italienisch, indisch, vegetarisch. Auch als Geschenkgutschein.
*e|www.altes-neu.example – Wir kaufen alte Möbel, Bücher und Bilder und holen sie kostenlos ab.
*f|www.lauftreff.example – Gemeinsam joggen im Park, jeden Mittwoch 18 Uhr. Anfänger willkommen, keine Kosten.
?Familie Berger sucht einen Urlaubsort mit Tieren für die Kinder.|b
?Omar möchte seiner Frau einen Kurs schenken. Sie isst kein Fleisch.|d
?Leonie, 13, versteht Mathematik nicht und braucht Hilfe.|c
?Herr Simon möchte seine alten Schränke verkaufen.|e
?Pia möchte schwimmen lernen und sucht eine Gruppe.|X
@H1|mc|2
>Durchsage: Verehrte Fahrgäste, der Regionalzug nach Rostock fährt heute nicht um 14 Uhr 12, sondern erst um 14 Uhr 40. Grund ist eine technische Störung. Der Zug hält heute nicht in Neustadt.
?Wann fährt der Zug nach Rostock?|um 14:40 Uhr / um 14:12 Uhr / um 14:14 Uhr
>Frau: Hallo Tarek, hier ist Lena aus dem Kurs. Du hast heute dein Wörterbuch in der Klasse vergessen. Ich habe es mitgenommen und bringe es dir am Mittwoch mit.
?Was hat Tarek vergessen?|sein Wörterbuch / seine Hausaufgaben / seine Jacke
>Mann: Liebe Hörerinnen und Hörer, heute verlosen wir zwei Karten für das Handballspiel am Samstag. Rufen Sie jetzt an! Der fünfte Anrufer gewinnt.
?Was kann man gewinnen?|Karten für ein Sportspiel / eine Reise / ein Radio
>Frau: Guten Tag, hier ist die Stadtwerke AG. Morgen zwischen neun und elf Uhr gibt es in Ihrer Straße kein Wasser. Wir reparieren eine Leitung. Der Strom ist davon nicht betroffen.
?Was funktioniert morgen Vormittag nicht?|das Wasser / der Strom / die Heizung
>Mann: Hallo Schatz, ich bin noch im Büro, es dauert länger. Kannst du bitte Mia vom Kindergarten abholen? Einkaufen kann ich dann später auf dem Heimweg.
?Was soll die Frau machen?|das Kind abholen / einkaufen / ins Büro kommen
@H2|match|1
*a|Kuchen
*b|Getränke
*c|Musik
*d|Stühle
*e|Salat
*f|Blumen
*g|Fotos
>Mann: So, die Party für Clara ist am Samstag. Wer macht was?
Frau: Ich habe schon mit allen gesprochen. Anton kauft die Getränke, er hat ein Auto.
Mann: Und Bea? Sie macht doch immer so guten Salat.
Frau: Dieses Mal nicht. Bea backt einen Kuchen. Den Salat macht Carlos.
Mann: Gut. Ich kann mich um die Musik kümmern, ich habe eine lange Liste.
Frau: Super, du machst also die Musik. Dilek bringt Stühle aus dem Verein mit.
Mann: Und du?
Frau: Ich mache die Fotos, mit meiner neuen Kamera. Blumen brauchen wir nicht, glaube ich.
?Anton|b
?Bea|a
?Carlos|e
?Dilek|d
?die Frau|g
@H3|mc|1
>Mann: Guten Tag, ich hätte gern ein Kilo Tomaten.
Frau: Die Tomaten sind leider aus. Die Gurken sind heute sehr frisch.
Mann: Gut, dann nehme ich zwei Gurken.
?Was kauft der Mann?|Gurken / Tomaten / nichts
>Frau: Wie war dein Urlaub in den Bergen?
Mann: Wir wollten eigentlich in die Berge, aber da lag noch Schnee. Dann sind wir ans Meer gefahren.
?Wo war der Mann im Urlaub?|am Meer / in den Bergen / zu Hause
>Mann: Hast du morgen um zehn Zeit?
Frau: Um zehn habe ich Kurs, bis halb zwölf. Geht es um zwölf?
Mann: Ja, das passt.
?Wann treffen sie sich?|um 12 Uhr / um 10 Uhr / um 11:30 Uhr
>Frau: Was hat dein Sohn denn?
Mann: Zuerst dachten wir, es ist der Zahn. Aber er hat eine Entzündung am Ohr.
?Was tut dem Sohn weh?|das Ohr / der Zahn / der Hals
>Mann: Ich möchte diese Jacke umtauschen, sie ist mir zu groß.
Frau: Kleiner haben wir sie leider nur in Blau, nicht mehr in Schwarz.
Mann: Blau ist auch schön.
?Welche Jacke nimmt der Mann?|die kleinere in Blau / die kleinere in Schwarz / die große in Schwarz
@H4|rf|2
>Moderatorin: Unser Gast heute ist Elif Kaya. Sie hat vor einem Jahr einen Buchladen eröffnet. Frau Kaya, war das ein Risiko?
Frau Kaya: Ja, alle haben mich gewarnt. Die Leute kaufen Bücher im Internet, haben sie gesagt.
Moderatorin: Und?
Frau Kaya: Es läuft besser, als ich gedacht habe. Aber von den Büchern allein kann ich nicht leben. Deshalb gibt es bei mir auch Kaffee und Kuchen.
Moderatorin: Backen Sie selbst?
Frau Kaya: Nein, das macht meine Mutter. Ich kann überhaupt nicht backen!
Moderatorin: Was machen Sie abends?
Frau Kaya: Einmal im Monat gibt es eine Lesung. Da kommen Autoren zu uns, und das ist immer voll.
Moderatorin: Arbeiten Sie allein?
Frau Kaya: Bis jetzt ja. Aber ab Herbst hilft mir eine Studentin, denn ich möchte montags endlich frei haben.
?Viele Leute haben Frau Kaya vor der Idee gewarnt.|1
?Sie verdient genug Geld mit den Büchern.|0
?Den Kuchen macht ihre Mutter.|1
?Zu den Lesungen kommen nur wenige Leute.|0
?Im Moment arbeitet sie allein.|1
@S1|sms|20|30
Sie sind im Urlaub am Meer. Schreiben Sie Ihrem Kollegen Felix eine SMS.
-Schreiben Sie, wo Sie sind.
-Beschreiben Sie das Wetter.
-Schreiben Sie, wann Sie zurückkommen.
@S2|mail|30|40|f
Sie lernen an einer Sprachschule und möchten den Kurs wechseln. Schreiben Sie an die Sekretärin, Frau Brandt.
-Sagen Sie, warum Sie wechseln möchten.
-Fragen Sie nach einem Kurs am Abend.
-Fragen Sie nach dem Preis.
@P1
Land? ¦ Sprachen? ¦ Familie? ¦ Lieblingsessen?
@P2
Was machen Sie mit Ihrem Geld?
Reisen? ¦ Kleidung? ¦ Sparen? ¦ Essen gehen?
@P3
Sie möchten zusammen für die Prüfung lernen. Finden Sie einen Termin am Mittwoch.
9–11 Uhr: Arbeit ¦ 12–13 Uhr: Zahnarzt ¦ 15–16 Uhr: Tochter abholen ¦ 18–20 Uhr: Sport
=a2p3|Paket 3
@L1|mc
Schlafen im Museum
Einmal im Jahr dürfen Kinder im Naturkundemuseum von Bremen übernachten. „Die Idee kam von einem Mädchen“, erzählt Museumsleiterin Dr. Heike Stahl. „Sie wollte wissen, ob die Dinosaurier nachts lebendig werden.“ Beim ersten Mal kamen nur zwölf Kinder, heute sind es vierzig, und die Plätze sind nach wenigen Minuten weg. Um 18 Uhr bringen die Eltern ihre Kinder mit Schlafsack und Zahnbürste. Handys bleiben zu Hause. Nach dem Abendessen gehen alle mit Taschenlampen durch die dunklen Räume und suchen Tierspuren. Geschlafen wird zwischen den Elefanten. Die meisten Kinder haben keine Angst, aber geschlafen wird trotzdem wenig. Am nächsten Morgen gibt es Frühstück, und um neun Uhr kommen die Eltern wieder.
?Die Idee für die Nacht im Museum|hatte ein Kind. / hatte die Museumsleiterin. / hatten die Eltern.
?Heute|gibt es zu wenige Plätze für alle. / kommen zwölf Kinder. / dauert die Anmeldung mehrere Wochen.
?Die Kinder dürfen|kein Handy mitbringen. / keine Taschenlampe benutzen. / nicht im Museum essen.
?In der Nacht|schlafen die Kinder neben den Elefanten. / werden die Dinosaurier lebendig. / schlafen die Eltern auch dort.
?Die Kinder|schlafen nicht viel. / haben fast alle Angst. / gehen vor dem Frühstück nach Hause.
@L2|mc
KRANKENHAUS ST. ANNA – WEGWEISER
Erdgeschoss: Anmeldung, Notaufnahme, Apotheke, Café
1. Stock: Kinderstation, Spielzimmer
2. Stock: Operationen, Röntgen
3. Stock: Geburtsstation, Frauenärztin
4. Stock: Augen, Hals-Nasen-Ohren
5. Stock: Verwaltung, Patientenzimmer 501–540
Außenbereich: Garten, Raucherbereich, Parkhaus
?Ihre Freundin hat ein Baby bekommen. Sie möchten sie besuchen.|3. Stock / 1. Stock / anderer Stock
?Sie haben sich verletzt und brauchen sofort Hilfe.|Erdgeschoss / 2. Stock / anderer Stock
?Sie sehen schlecht und haben einen Termin.|4. Stock / 5. Stock / anderer Stock
?Ihr Neffe, fünf Jahre alt, liegt im Krankenhaus.|1. Stock / 3. Stock / anderer Stock
?Der Arzt möchte ein Röntgenbild von Ihrem Fuß.|anderer Stock / Erdgeschoss / 1. Stock
@L3|mc
Liebe Familie Novak,
herzlich willkommen im Haus Bergstraße 5! Mein Name ist Ingrid Pohl, ich wohne im Erdgeschoss links. Hier sind ein paar Informationen für Sie: Der Müll wird jeden Dienstag abgeholt, Papier nur alle zwei Wochen. Die Waschmaschine im Keller können alle benutzen. Dafür gibt es eine Liste, bitte tragen Sie sich ein. Am ersten Samstag im Monat arbeiten wir zusammen im Garten, danach essen wir gemeinsam. Beim nächsten Mal sind Sie natürlich herzlich eingeladen. Übrigens: Im zweiten Stock wohnt Familie Aydin mit zwei Kindern im Alter von sechs und acht Jahren. Vielleicht möchten Ihre Kinder sie kennenlernen? Wenn Sie Fragen haben, klingeln Sie einfach. Nur mittags zwischen eins und drei schlafe ich.
Herzliche Grüße
Ingrid Pohl
?Familie Novak|ist neu im Haus. / wohnt im Erdgeschoss. / zieht bald aus.
?Papier wird|alle zwei Wochen abgeholt. / jeden Dienstag abgeholt. / im Keller gesammelt.
?Wenn man waschen möchte,|muss man sich in eine Liste eintragen. / muss man Frau Pohl fragen. / muss man bezahlen.
?Am ersten Samstag im Monat|arbeiten die Nachbarn im Garten. / feiern die Kinder Geburtstag. / putzen alle das Treppenhaus.
?Frau Pohl möchte|mittags ihre Ruhe haben. / keine Fragen beantworten. / die Kinder nicht hören.
@L4|match
*a|www.sofa-surfer.example – Privat übernachten in über 50 Ländern. Menschen kennenlernen, Geld sparen.
*b|www.handy-doktor.example – Bildschirm kaputt? Akku leer? Reparatur sofort, ohne Termin.
*c|www.tierfreunde.example – Ihr Hund oder Ihre Katze wohnt bei uns, während Sie verreisen. Mit großem Garten.
*d|www.jobstart.example – Hilfe bei der Bewerbung: Wir schreiben mit Ihnen den Lebenslauf und üben das Gespräch.
*e|www.gitarre-lernen.example – Musikunterricht für Kinder und Erwachsene, auch bei Ihnen zu Hause.
*f|www.mode-second.example – Gebrauchte Markenkleidung für Damen und Herren. Neue Ware jeden Montag.
?Frau Lehmann fliegt drei Wochen nach Peru. Ihre Katze kann nicht mitkommen.|c
?Kofi sucht Arbeit und hat noch nie eine Bewerbung geschrieben.|d
?Hanna möchte schöne Kleidung kaufen, hat aber wenig Geld.|f
?Paul möchte ein altes Klavier verkaufen.|X
?Amir reist gern, möchte aber nicht im Hotel wohnen.|a
@H1|mc|2
>Frau: Hallo Herr Peters, hier ist die Buchhandlung Zimmer. Der Roman, den Sie bestellt haben, ist da. Das Wörterbuch kommt leider erst nächste Woche.
?Was kann Herr Peters schon abholen?|den Roman / das Wörterbuch / beide Bücher
>Durchsage: Achtung, der Fahrer des roten Autos mit dem Kennzeichen HB K 245 soll bitte sofort zum Parkplatz kommen. Sie blockieren die Ausfahrt.
?Was soll der Fahrer tun?|sein Auto wegfahren / an der Kasse bezahlen / die Polizei rufen
>Mann: Hier ist die Wettervorhersage. Heute Nacht sinken die Temperaturen auf minus fünf Grad. Morgen früh kann es auf den Straßen glatt sein. Tagsüber scheint die Sonne.
?Was ist morgen früh gefährlich?|glatte Straßen / starker Regen / dichter Nebel
>Frau: Hi Jonas, hier ist Emma. Ich kann heute Abend doch nicht zum Training kommen, ich muss auf meinen kleinen Bruder aufpassen. Sag bitte dem Trainer Bescheid!
?Warum kommt Emma nicht?|Sie muss auf ihren Bruder aufpassen. / Sie ist verletzt. / Sie muss lernen.
>Mann: Guten Tag, Sie haben das Schwimmbad Nord angerufen. Wir haben täglich von sieben bis einundzwanzig Uhr geöffnet, am Wochenende erst ab neun. Montags ist nur für Schulen geöffnet.
?Ab wann ist das Schwimmbad am Sonntag offen?|ab 9 Uhr / ab 7 Uhr / gar nicht
@H2|match|1
*a|Schweden
*b|Italien
*c|Türkei
*d|Bauernhof
*e|zu Hause
*f|Schiffsreise
*g|Radtour
>Frau: Hast du die Kollegen schon gefragt, wohin sie im Sommer fahren?
Mann: Ja. Britta fährt nicht nach Schweden wie jedes Jahr, sondern macht eine Schiffsreise.
Frau: Schön! Und Cem?
Mann: Cem besucht seine Großeltern in der Türkei. Und Doris bleibt zu Hause, sie renoviert ihre Küche.
Frau: Oje. Was macht Erik?
Mann: Erik fährt mit den Kindern auf einen Bauernhof. Italien war ihm zu heiß.
Frau: Und du?
Mann: Ich mache eine Radtour an der Elbe. Zwei Wochen, nur mein Rad und ich!
?Britta|f
?Cem|c
?Doris|e
?Erik|d
?der Mann|g
@H3|mc|1
>Frau: Ist das Ihr Hund? Der ist ja süß!
Mann: Nein, der gehört meiner Schwester. Ich passe nur diese Woche auf ihn auf.
?Wem gehört der Hund?|der Schwester / dem Mann / der Frau
>Mann: Was möchtest du trinken, einen Kaffee?
Frau: Lieber nicht, dann kann ich nicht schlafen. Hast du Tee?
Mann: Nur schwarzen.
Frau: Dann nehme ich ein Wasser.
?Was trinkt die Frau?|Wasser / Kaffee / Tee
>Frau: Fährt der Bus 12 zum Bahnhof?
Mann: Nein, der fährt zum Zoo. Sie müssen die Straßenbahn 4 nehmen, die Haltestelle ist da drüben.
?Womit soll die Frau fahren?|mit der Straßenbahn 4 / mit dem Bus 12 / mit dem Bus 4
>Mann: Wie lange lernst du schon Deutsch?
Frau: Ich bin seit zwei Jahren in Deutschland, aber den Kurs mache ich erst seit sechs Monaten.
?Seit wann macht die Frau einen Kurs?|seit sechs Monaten / seit zwei Jahren / seit zwei Monaten
>Frau: Hat dir der Film gefallen?
Mann: Die Musik war toll, aber die Geschichte war so langweilig, dass ich fast eingeschlafen bin.
?Wie fand der Mann den Film?|Die Geschichte war langweilig. / Die Musik war zu laut. / Alles war super.
@H4|rf|2
>Moderatorin: Bei uns ist heute Milan Horak. Er ist 24 und lebt in einem kleinen Holzhaus auf Rädern. Milan, wie groß ist dein Haus?
Milan: Nur achtzehn Quadratmeter. Aber ich habe alles: Küche, Bad und ein Bett unter dem Dach.
Moderatorin: Hast du es selbst gebaut?
Milan: Ja, zusammen mit meinem Vater. Er ist Tischler. Allein hätte ich das nicht geschafft.
Moderatorin: Warum wohnst du so?
Milan: Die Mieten in der Stadt sind mir zu hoch. Und ich mag es, dass ich nur wenige Dinge habe.
Moderatorin: Was fehlt dir?
Milan: Eine Badewanne! Im Winter dusche ich auch nicht so gern, weil das Wasser schnell kalt wird.
Moderatorin: Bleibst du immer dort?
Milan: Nein. Wenn ich einmal Kinder habe, brauche ich mehr Platz. Aber jetzt passt es perfekt.
?Milans Haus hat kein Bad.|0
?Sein Vater hat ihm beim Bauen geholfen.|1
?Milan findet normale Wohnungen zu teuer.|1
?Milan hätte gern eine Badewanne.|1
?Er möchte sein ganzes Leben in dem Haus wohnen.|0
@S1|sms|20|30
Sie möchten am Wochenende mit Ihrer Freundin Julia etwas unternehmen. Schreiben Sie Julia eine SMS.
-Machen Sie einen Vorschlag.
-Schreiben Sie, wann und wo Sie sich treffen.
-Schreiben Sie, was Julia mitbringen soll.
@S2|mail|30|40|f
In Ihrer Wohnung ist die Heizung kaputt. Schreiben Sie Ihrem Vermieter, Herrn Schulte.
-Beschreiben Sie das Problem.
-Schreiben Sie, seit wann es das Problem gibt.
-Bitten Sie um einen Termin für die Reparatur.
@P1
Name? ¦ Arbeit oder Schule? ¦ Haustier? ¦ Lieblingsmusik?
@P2
Wie wohnen Sie?
Zimmer? ¦ Nachbarn? ¦ Haushalt? ¦ Lieblingsplatz?
@P3
Sie möchten zusammen einen Ausflug machen. Finden Sie einen Termin am Sonntag und entscheiden Sie, wohin Sie fahren.
9–10 Uhr: Frühstück mit der Familie ¦ 11–12 Uhr: Telefontermin ¦ 13–14 Uhr: Essen kochen ¦ ab 18 Uhr: Besuch von Freunden
`);
