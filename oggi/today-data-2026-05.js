(function(){
  "use strict";

  if(!window.AGENDA_TODAY_DATA) window.AGENDA_TODAY_DATA = { byDay: {} };
  if(!window.AGENDA_TODAY_DATA.byDay) window.AGENDA_TODAY_DATA.byDay = {};

  Object.assign(window.AGENDA_TODAY_DATA.byDay, {
    "05-01": {
      person: {
        name: "Wes Anderson",
        role: "regista",
        country: "USA",
        years: "1969–",
        work: "Grand Budapest Hotel",
        note: "Maggio si apre con un autore che ricorda quanto il controllo formale possa diventare firma immediatamente riconoscibile."
      },
      history: {
        year: 2001,
        title: "Il digitale smette di sembrare eccezione e diventa ambiente.",
        text: "Post-produzione, compositing e immagini ibride cambiano il modo di pensare il set."
      },
      film: {
        title: "In the Mood for Love",
        subtitle: "Wong Kar-wai · 2000",
        text: "Un film che vive di attese, ripetizioni e dettagli che feriscono piano.",
        why: "Utile per capire il valore drammatico del non detto."
      },
      craft: {
        chips: ["Inquadratura", "Lente", "Distanza"],
        note: "Cambiare focale cambia il rapporto emotivo dello spettatore con il personaggio."
      },
      quote: {
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · maggio, set e racconti"
    },
    "05-02": {
      person: {
        name: "Dwayne Johnson",
        role: "attore",
        country: "USA",
        years: "1972–",
        work: "Jumanji: Welcome to the Jungle",
        note: "Una presenza pop che può servire per ragionare su persona, genere e industria."
      },
      history: {
        year: 1994,
        title: "Gli anni Novanta portano un nuovo equilibrio tra cinema indipendente e mainstream.",
        text: "Tono, dialoghi e montaggio si fanno più nervosi, ironici, citazionisti."
      },
      film: {
        title: "Nuovo Cinema Paradiso",
        subtitle: "Giuseppe Tornatore · 1988",
        text: "Cinema come educazione sentimentale, mestiere e nostalgia.",
        why: "Vicino allo spirito SDAC: guardare, imparare, trasmettere."
      },
      craft: {
        chips: ["Produzione", "Priorità", "Tempo"],
        note: "Sapere cosa è davvero indispensabile ti aiuta a proteggere le energie del set."
      },
      quote: {
        text: "Ogni film deve trovare il proprio respiro.",
        author: "parafrasi da Federico Fellini",
        note: "Non tutti i racconti chiedono lo stesso ritmo."
      },
      heroSubline: "SDAC · cinema, mestiere, immaginazione"
    },
    "05-03": {
      person: {
        name: "Christina Hendricks",
        role: "attrice",
        country: "USA",
        years: "1975–",
        work: "Drive",
        note: "Un compleanno utile per ricordare quanto anche un ruolo breve possa lasciare una traccia forte."
      },
      history: {
        year: 1982,
        title: "Il futuro sullo schermo si riempie di ombre, pioggia e malinconia.",
        text: "Da qui in avanti la fantascienza può essere anche memoria, dubbio e identità fragile."
      },
      film: {
        title: "Blade Runner",
        subtitle: "Ridley Scott · 1982",
        text: "Il futuro come atmosfera, dubbio morale e memoria artificiale.",
        why: "Da rivedere quando vuoi capire il potere del production design."
      },
      craft: {
        chips: ["Attori", "Ascolto", "Sottotesto"],
        note: "Una buona recitazione nasce spesso da ciò che il personaggio trattiene, non da ciò che spiega."
      },
      quote: {
        text: "La precisione dei dettagli cambia il peso di una scena.",
        author: "parafrasi da Stanley Kubrick",
        note: "Anche il cinema povero guadagna forza quando prende sul serio i dettagli."
      },
      heroSubline: "SDAC · un giorno, un autore, una lezione"
    },
    "05-04": {
      person: {
        name: "Audrey Hepburn",
        role: "attrice",
        country: "Belgio / Regno Unito",
        years: "1929–1993",
        work: "Vacanze romane",
        note: "Una figura che resta una lezione di grazia scenica e precisione del gesto."
      },
      history: {
        year: 1977,
        title: "Il blockbuster moderno prende forma.",
        text: "Avventura, effetti, mitologia pop e industria diventano un nuovo modello globale."
      },
      film: {
        title: "Apocalypse Now",
        subtitle: "Francis Ford Coppola · 1979",
        text: "Una discesa nell'incubo dove fotografia, suono e montaggio costruiscono esperienza totale.",
        why: "Perfetto per ragionare su ambizione, caos e controllo."
      },
      craft: {
        chips: ["Suono", "Ambiente", "Fuori campo"],
        note: "Molto spesso il mondo del film si sente prima di vedersi: sfrutta questo vantaggio."
      },
      quote: {
        text: "Il tempo nel cinema non va riempito: va ascoltato.",
        author: "parafrasi da Andrej Tarkovskij",
        note: "Utile soprattutto quando hai paura della lentezza."
      },
      heroSubline: "SDAC · scuola di cinema a Genova"
    },
    "05-05": {
      person: {
        name: "Henry Cavill",
        role: "attore",
        country: "Regno Unito",
        years: "1983–",
        work: "Man of Steel",
        note: "Una data buona per riflettere sul rapporto tra corpo, icona e costruzione del personaggio seriale."
      },
      history: {
        year: 1968,
        title: "La fantascienza mostra di poter pensare in grande.",
        text: "Tecnica e filosofia visiva smettono di essere opposti e si fondono in un'esperienza totale."
      },
      film: {
        title: "La conversazione",
        subtitle: "Francis Ford Coppola · 1974",
        text: "Un thriller in cui il suono è drammaturgia e non semplice supporto.",
        why: "Ideale per chi vuole studiare ascolto, paranoia e fuori campo."
      },
      craft: {
        chips: ["Sceneggiatura", "Obiettivo", "Ostacolo"],
        note: "Se una scena non ha una forza che spinge e una che resiste, spesso rimane piatta."
      },
      quote: {
        text: "Un'inquadratura può pensare da sola.",
        author: "parafrasi da Alexandre Astruc",
        note: "Per questo la regia non è semplice decorazione, ma scrittura."
      },
      heroSubline: "SDAC · maggio, set e racconti"
    },
    "05-06": {
      person: {
        name: "George Clooney",
        role: "attore e regista",
        country: "USA",
        years: "1961–",
        work: "Michael Clayton",
        note: "Dal carisma alla regia: una carriera utile per studiare presenza e controllo del tono."
      },
      history: {
        year: 1960,
        title: "La modernità cambia il modo di raccontare interiorità e crisi.",
        text: "Il film smette spesso di spiegare tutto e comincia a fidarsi di più di tempo, silenzio ed ellissi."
      },
      film: {
        title: "Il padrino",
        subtitle: "Francis Ford Coppola · 1972",
        text: "Cinema classico e densità morale trovano un equilibrio quasi irraggiungibile.",
        why: "Ogni scena aiuta a capire come si costruisce autorevolezza."
      },
      craft: {
        chips: ["Fotografia", "Fonte luce", "Contrasto"],
        note: "La luce ha senso quando sembra appartenere al mondo del film, non quando vuole solo farsi notare."
      },
      quote: {
        text: "Il cinema vive anche di ciò che scegli di non mostrare.",
        author: "parafrasi da Alfred Hitchcock",
        note: "Ricordalo quando senti la tentazione di spiegare troppo."
      },
      heroSubline: "SDAC · cinema, mestiere, immaginazione"
    },
    "05-07": {
      person: {
        name: "Gary Cooper",
        role: "attore",
        country: "USA",
        years: "1901–1961",
        work: "Mezzogiorno di fuoco",
        note: "Una grande lezione di sottrazione: stare fermi e restare intensi è una cosa da maestri."
      },
      history: {
        year: 1954,
        title: "Il cinema d'azione orientale ridefinisce il rapporto tra corpo e spazio.",
        text: "Quando la coreografia è chiara, la macchina da presa non deve urlare: basta che capisca."
      },
      film: {
        title: "Persona",
        subtitle: "Ingmar Bergman · 1966",
        text: "Volti, silenzi e fratture dell'identità diventano materia di cinema essenziale.",
        why: "Da rivedere per capire quanto possa pesare un primo piano."
      },
      craft: {
        chips: ["Montaggio", "Ellissi", "Ritmo"],
        note: "Un taglio forte non serve solo a togliere: serve a far immaginare ciò che non mostri."
      },
      quote: {
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · un giorno, un autore, una lezione"
    },
    "05-08": {
      person: {
        name: "Melissa Gilbert",
        role: "attrice",
        country: "USA",
        years: "1964–",
        work: "The Miracle Worker",
        note: "Un volto televisivo e cinematografico che aiuta a pensare al lavoro di interpreti cresciuti molto presto sul set."
      },
      history: {
        year: 1948,
        title: "Il neorealismo rende universale il quotidiano.",
        text: "Strade vere, volti veri, conflitti veri: una scuola che continua a parlare anche ai giovani filmmaker."
      },
      film: {
        title: "8½",
        subtitle: "Federico Fellini · 1963",
        text: "Un autore in crisi che trasforma il blocco in invenzione cinematografica pura.",
        why: "Perfetto per studenti di regia e sceneggiatura."
      },
      craft: {
        chips: ["Regia", "Blocking", "Spazio"],
        note: "Prima di muovere la camera, chiediti sempre cosa stanno facendo i corpi dentro l'inquadratura e perché."
      },
      quote: {
        text: "Ogni film deve trovare il proprio respiro.",
        author: "parafrasi da Federico Fellini",
        note: "Non tutti i racconti chiedono lo stesso ritmo."
      },
      heroSubline: "SDAC · scuola di cinema a Genova"
    },
    "05-09": {
      person: {
        name: "Rosario Dawson",
        role: "attrice",
        country: "USA",
        years: "1979–",
        work: "Rent",
        note: "Un'attrice capace di muoversi tra cinema indipendente, mainstream e voce pubblica."
      },
      history: {
        year: 1937,
        title: "L'animazione entra definitivamente nel grande racconto cinematografico.",
        text: "Da questo momento non è più un'appendice tecnica: diventa un modo pieno di fare cinema."
      },
      film: {
        title: "Vertigo",
        subtitle: "Alfred Hitchcock · 1958",
        text: "Da rivedere quando hai bisogno di tornare su desiderio, ossessione e costruzione del punto di vista.",
        why: "Insegna che il thriller può essere anche forma mentale."
      },
      craft: {
        chips: ["Inquadratura", "Lente", "Distanza"],
        note: "Cambiare focale cambia il rapporto emotivo dello spettatore con il personaggio."
      },
      quote: {
        text: "La precisione dei dettagli cambia il peso di una scena.",
        author: "parafrasi da Stanley Kubrick",
        note: "Anche il cinema povero guadagna forza quando prende sul serio i dettagli."
      },
      heroSubline: "SDAC · maggio, set e racconti"
    },
    "05-10": {
      person: {
        name: "Fred Astaire",
        role: "attore e danzatore",
        country: "USA",
        years: "1899–1987",
        work: "Top Hat",
        note: "Data perfetta per ricordare quanto il corpo, nel cinema, sia anche coreografia, ritmo e montaggio interno."
      },
      history: {
        year: 1927,
        title: "Il sonoro apre una nuova epoca.",
        text: "Dialoghi, rumori e musica cambiano recitazione, montaggio e presenza dello spazio scenico."
      },
      film: {
        title: "La strada",
        subtitle: "Federico Fellini · 1954",
        text: "Un film da recuperare quando vuoi vedere come il racconto popolare possa farsi poesia e ferita.",
        why: "Ottimo per riflettere su tono, personaggi e potenza dell'immagine semplice."
      },
      craft: {
        chips: ["Produzione", "Priorità", "Tempo"],
        note: "Sapere cosa è davvero indispensabile ti aiuta a proteggere le energie del set."
      },
      quote: {
        text: "Il tempo nel cinema non va riempito: va ascoltato.",
        author: "parafrasi da Andrej Tarkovskij",
        note: "Utile soprattutto quando hai paura della lentezza."
      },
      heroSubline: "SDAC · cinema, mestiere, immaginazione"
    },
    "05-11": {
      person: {
        name: "Frances Fisher",
        role: "attrice",
        country: "Regno Unito / USA",
        years: "1952–",
        work: "Titanic",
        note: "Una presenza di carattere: ottima per ricordare il peso dei ruoli secondari ben costruiti."
      },
      history: {
        year: 1902,
        title: "Méliès dimostra che il cinema può essere trucco, invenzione e fantasia.",
        text: "Una lezione ancora viva per chiunque lavori con effetti, immaginazione e regia visiva."
      },
      film: {
        title: "In the Mood for Love",
        subtitle: "Wong Kar-wai · 2000",
        text: "Un film che vive di attese, ripetizioni e dettagli che feriscono piano.",
        why: "Utile per capire il valore drammatico del non detto."
      },
      craft: {
        chips: ["Attori", "Ascolto", "Sottotesto"],
        note: "Una buona recitazione nasce spesso da ciò che il personaggio trattiene, non da ciò che spiega."
      },
      quote: {
        text: "Un'inquadratura può pensare da sola.",
        author: "parafrasi da Alexandre Astruc",
        note: "Per questo la regia non è semplice decorazione, ma scrittura."
      },
      heroSubline: "SDAC · un giorno, un autore, una lezione"
    },
    "05-12": {
      person: {
        name: "Emilio Estevez",
        role: "attore e regista",
        country: "USA",
        years: "1962–",
        work: "The Breakfast Club",
        note: "Oggi può essere il giorno giusto per rivedere il teen movie come laboratorio di scrittura e attori."
      },
      history: {
        year: 1895,
        title: "I Lumière mostrano il potere del reale filmato.",
        text: "La forza iniziale del cinema sta anche qui: osservare il mondo e trasformarlo in esperienza collettiva."
      },
      film: {
        title: "Nuovo Cinema Paradiso",
        subtitle: "Giuseppe Tornatore · 1988",
        text: "Cinema come educazione sentimentale, mestiere e nostalgia.",
        why: "Vicino allo spirito SDAC: guardare, imparare, trasmettere."
      },
      craft: {
        chips: ["Suono", "Ambiente", "Fuori campo"],
        note: "Molto spesso il mondo del film si sente prima di vedersi: sfrutta questo vantaggio."
      },
      quote: {
        text: "Il cinema vive anche di ciò che scegli di non mostrare.",
        author: "parafrasi da Alfred Hitchcock",
        note: "Ricordalo quando senti la tentazione di spiegare troppo."
      },
      heroSubline: "SDAC · scuola di cinema a Genova"
    },
    "05-13": {
      person: {
        name: "Robert Pattinson",
        role: "attore",
        country: "Regno Unito",
        years: "1986–",
        work: "Good Time",
        note: "Un percorso utile da osservare: dal franchise globale a scelte molto più autoriali."
      },
      history: {
        year: 2001,
        title: "Il digitale smette di sembrare eccezione e diventa ambiente.",
        text: "Post-produzione, compositing e immagini ibride cambiano il modo di pensare il set."
      },
      film: {
        title: "Blade Runner",
        subtitle: "Ridley Scott · 1982",
        text: "Il futuro come atmosfera, dubbio morale e memoria artificiale.",
        why: "Da rivedere quando vuoi capire il potere del production design."
      },
      craft: {
        chips: ["Sceneggiatura", "Obiettivo", "Ostacolo"],
        note: "Se una scena non ha una forza che spinge e una che resiste, spesso rimane piatta."
      },
      quote: {
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · maggio, set e racconti"
    },
    "05-14": {
      person: {
        name: "George Lucas",
        role: "regista e produttore",
        country: "USA",
        years: "1944–",
        work: "Star Wars",
        note: "Una figura fondamentale per capire come immaginario, tecnologia e produzione possano cambiare il cinema."
      },
      history: {
        year: 1994,
        title: "Gli anni Novanta portano un nuovo equilibrio tra cinema indipendente e mainstream.",
        text: "Tono, dialoghi e montaggio si fanno più nervosi, ironici, citazionisti."
      },
      film: {
        title: "Apocalypse Now",
        subtitle: "Francis Ford Coppola · 1979",
        text: "Una discesa nell'incubo dove fotografia, suono e montaggio costruiscono esperienza totale.",
        why: "Perfetto per ragionare su ambizione, caos e controllo."
      },
      craft: {
        chips: ["Fotografia", "Fonte luce", "Contrasto"],
        note: "La luce ha senso quando sembra appartenere al mondo del film, non quando vuole solo farsi notare."
      },
      quote: {
        text: "Ogni film deve trovare il proprio respiro.",
        author: "parafrasi da Federico Fellini",
        note: "Non tutti i racconti chiedono lo stesso ritmo."
      },
      heroSubline: "SDAC · cinema, mestiere, immaginazione"
    },
    "05-15": {
      person: {
        name: "Madhuri Dixit",
        role: "attrice",
        country: "India",
        years: "1967–",
        work: "Devdas",
        note: "Un'apertura verso Bollywood: danza, presenza scenica e tradizione popolare portate al massimo livello."
      },
      history: {
        year: 1982,
        title: "Il futuro sullo schermo si riempie di ombre, pioggia e malinconia.",
        text: "Da qui in avanti la fantascienza può essere anche memoria, dubbio e identità fragile."
      },
      film: {
        title: "La conversazione",
        subtitle: "Francis Ford Coppola · 1974",
        text: "Un thriller in cui il suono è drammaturgia e non semplice supporto.",
        why: "Ideale per chi vuole studiare ascolto, paranoia e fuori campo."
      },
      craft: {
        chips: ["Montaggio", "Ellissi", "Ritmo"],
        note: "Un taglio forte non serve solo a togliere: serve a far immaginare ciò che non mostri."
      },
      quote: {
        text: "La precisione dei dettagli cambia il peso di una scena.",
        author: "parafrasi da Stanley Kubrick",
        note: "Anche il cinema povero guadagna forza quando prende sul serio i dettagli."
      },
      heroSubline: "SDAC · un giorno, un autore, una lezione"
    },
    "05-16": {
      person: {
        name: "Megan Fox",
        role: "attrice",
        country: "USA",
        years: "1986–",
        work: "Transformers",
        note: "Una data che può aprire un discorso sullo star system contemporaneo e sull'immagine nel blockbuster."
      },
      history: {
        year: 1977,
        title: "Il blockbuster moderno prende forma.",
        text: "Avventura, effetti, mitologia pop e industria diventano un nuovo modello globale."
      },
      film: {
        title: "Il padrino",
        subtitle: "Francis Ford Coppola · 1972",
        text: "Cinema classico e densità morale trovano un equilibrio quasi irraggiungibile.",
        why: "Ogni scena aiuta a capire come si costruisce autorevolezza."
      },
      craft: {
        chips: ["Regia", "Blocking", "Spazio"],
        note: "Prima di muovere la camera, chiediti sempre cosa stanno facendo i corpi dentro l'inquadratura e perché."
      },
      quote: {
        text: "Il tempo nel cinema non va riempito: va ascoltato.",
        author: "parafrasi da Andrej Tarkovskij",
        note: "Utile soprattutto quando hai paura della lentezza."
      },
      heroSubline: "SDAC · scuola di cinema a Genova"
    },
    "05-17": {
      person: {
        name: "Nikki Reed",
        role: "attrice e sceneggiatrice",
        country: "USA",
        years: "1988–",
        work: "Thirteen",
        note: "Ricorda che una voce giovane può diventare subito scrittura, non solo interpretazione."
      },
      history: {
        year: 1968,
        title: "La fantascienza mostra di poter pensare in grande.",
        text: "Tecnica e filosofia visiva smettono di essere opposti e si fondono in un'esperienza totale."
      },
      film: {
        title: "Persona",
        subtitle: "Ingmar Bergman · 1966",
        text: "Volti, silenzi e fratture dell'identità diventano materia di cinema essenziale.",
        why: "Da rivedere per capire quanto possa pesare un primo piano."
      },
      craft: {
        chips: ["Inquadratura", "Lente", "Distanza"],
        note: "Cambiare focale cambia il rapporto emotivo dello spettatore con il personaggio."
      },
      quote: {
        text: "Un'inquadratura può pensare da sola.",
        author: "parafrasi da Alexandre Astruc",
        note: "Per questo la regia non è semplice decorazione, ma scrittura."
      },
      heroSubline: "SDAC · maggio, set e racconti"
    },
    "05-18": {
      person: {
        name: "Tina Fey",
        role: "attrice e sceneggiatrice",
        country: "USA",
        years: "1970–",
        work: "Mean Girls",
        note: "Perfetta per riportare al centro l'importanza di tono, dialogo e comic timing."
      },
      history: {
        year: 1960,
        title: "La modernità cambia il modo di raccontare interiorità e crisi.",
        text: "Il film smette spesso di spiegare tutto e comincia a fidarsi di più di tempo, silenzio ed ellissi."
      },
      film: {
        title: "8½",
        subtitle: "Federico Fellini · 1963",
        text: "Un autore in crisi che trasforma il blocco in invenzione cinematografica pura.",
        why: "Perfetto per studenti di regia e sceneggiatura."
      },
      craft: {
        chips: ["Produzione", "Priorità", "Tempo"],
        note: "Sapere cosa è davvero indispensabile ti aiuta a proteggere le energie del set."
      },
      quote: {
        text: "Il cinema vive anche di ciò che scegli di non mostrare.",
        author: "parafrasi da Alfred Hitchcock",
        note: "Ricordalo quando senti la tentazione di spiegare troppo."
      },
      heroSubline: "SDAC · cinema, mestiere, immaginazione"
    },
    "05-19": {
      person: {
        name: "Grace Jones",
        role: "attrice e performer",
        country: "Giamaica",
        years: "1948–",
        work: "Vamp",
        note: "Una presenza che dimostra quanto l'immagine possa diventare narrazione anche prima delle parole."
      },
      history: {
        year: 1954,
        title: "Il cinema d'azione orientale ridefinisce il rapporto tra corpo e spazio.",
        text: "Quando la coreografia è chiara, la macchina da presa non deve urlare: basta che capisca."
      },
      film: {
        title: "Vertigo",
        subtitle: "Alfred Hitchcock · 1958",
        text: "Da rivedere quando hai bisogno di tornare su desiderio, ossessione e costruzione del punto di vista.",
        why: "Insegna che il thriller può essere anche forma mentale."
      },
      craft: {
        chips: ["Attori", "Ascolto", "Sottotesto"],
        note: "Una buona recitazione nasce spesso da ciò che il personaggio trattiene, non da ciò che spiega."
      },
      quote: {
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · un giorno, un autore, una lezione"
    },
    "05-20": {
      person: {
        name: "James Stewart",
        role: "attore",
        country: "USA",
        years: "1908–1997",
        work: "La donna che visse due volte",
        note: "Una data preziosa per tornare al classico e alla nitidezza del grande attore hollywoodiano."
      },
      history: {
        year: 1948,
        title: "Il neorealismo rende universale il quotidiano.",
        text: "Strade vere, volti veri, conflitti veri: una scuola che continua a parlare anche ai giovani filmmaker."
      },
      film: {
        title: "La strada",
        subtitle: "Federico Fellini · 1954",
        text: "Un film da recuperare quando vuoi vedere come il racconto popolare possa farsi poesia e ferita.",
        why: "Ottimo per riflettere su tono, personaggi e potenza dell'immagine semplice."
      },
      craft: {
        chips: ["Suono", "Ambiente", "Fuori campo"],
        note: "Molto spesso il mondo del film si sente prima di vedersi: sfrutta questo vantaggio."
      },
      quote: {
        text: "Ogni film deve trovare il proprio respiro.",
        author: "parafrasi da Federico Fellini",
        note: "Non tutti i racconti chiedono lo stesso ritmo."
      },
      heroSubline: "SDAC · scuola di cinema a Genova"
    },
    "05-21": {
      person: {
        name: "Judge Reinhold",
        role: "attore",
        country: "USA",
        years: "1957–",
        work: "Beverly Hills Cop",
        note: "Un compleanno che ricorda il valore del ritmo comico e del caratterista ben scritto."
      },
      history: {
        year: 1937,
        title: "L'animazione entra definitivamente nel grande racconto cinematografico.",
        text: "Da questo momento non è più un'appendice tecnica: diventa un modo pieno di fare cinema."
      },
      film: {
        title: "In the Mood for Love",
        subtitle: "Wong Kar-wai · 2000",
        text: "Un film che vive di attese, ripetizioni e dettagli che feriscono piano.",
        why: "Utile per capire il valore drammatico del non detto."
      },
      craft: {
        chips: ["Sceneggiatura", "Obiettivo", "Ostacolo"],
        note: "Se una scena non ha una forza che spinge e una che resiste, spesso rimane piatta."
      },
      quote: {
        text: "La precisione dei dettagli cambia il peso di una scena.",
        author: "parafrasi da Stanley Kubrick",
        note: "Anche il cinema povero guadagna forza quando prende sul serio i dettagli."
      },
      heroSubline: "SDAC · maggio, set e racconti"
    },
    "05-22": {
      person: {
        name: "Laurence Olivier",
        role: "attore e regista",
        country: "Regno Unito",
        years: "1907–1989",
        work: "Hamlet",
        note: "Una figura chiave per ragionare sul passaggio dal teatro al cinema e sulla costruzione del prestigio."
      },
      history: {
        year: 1927,
        title: "Il sonoro apre una nuova epoca.",
        text: "Dialoghi, rumori e musica cambiano recitazione, montaggio e presenza dello spazio scenico."
      },
      film: {
        title: "Nuovo Cinema Paradiso",
        subtitle: "Giuseppe Tornatore · 1988",
        text: "Cinema come educazione sentimentale, mestiere e nostalgia.",
        why: "Vicino allo spirito SDAC: guardare, imparare, trasmettere."
      },
      craft: {
        chips: ["Fotografia", "Fonte luce", "Contrasto"],
        note: "La luce ha senso quando sembra appartenere al mondo del film, non quando vuole solo farsi notare."
      },
      quote: {
        text: "Il tempo nel cinema non va riempito: va ascoltato.",
        author: "parafrasi da Andrej Tarkovskij",
        note: "Utile soprattutto quando hai paura della lentezza."
      },
      heroSubline: "SDAC · cinema, mestiere, immaginazione"
    },
    "05-23": {
      person: {
        name: "Joan Collins",
        role: "attrice",
        country: "Regno Unito",
        years: "1933–",
        work: "The Land of the Pharaohs",
        note: "Un volto di lunga durata: utile per parlare di immagine pubblica e trasformazione della diva."
      },
      history: {
        year: 1902,
        title: "Méliès dimostra che il cinema può essere trucco, invenzione e fantasia.",
        text: "Una lezione ancora viva per chiunque lavori con effetti, immaginazione e regia visiva."
      },
      film: {
        title: "Blade Runner",
        subtitle: "Ridley Scott · 1982",
        text: "Il futuro come atmosfera, dubbio morale e memoria artificiale.",
        why: "Da rivedere quando vuoi capire il potere del production design."
      },
      craft: {
        chips: ["Montaggio", "Ellissi", "Ritmo"],
        note: "Un taglio forte non serve solo a togliere: serve a far immaginare ciò che non mostri."
      },
      quote: {
        text: "Un'inquadratura può pensare da sola.",
        author: "parafrasi da Alexandre Astruc",
        note: "Per questo la regia non è semplice decorazione, ma scrittura."
      },
      heroSubline: "SDAC · un giorno, un autore, una lezione"
    },
    "05-24": {
      person: {
        name: "Kristin Scott Thomas",
        role: "attrice",
        country: "Regno Unito / Francia",
        years: "1960–",
        work: "Il paziente inglese",
        note: "Perfetta per una riflessione su eleganza, misura e intensità della recitazione europea."
      },
      history: {
        year: 1895,
        title: "I Lumière mostrano il potere del reale filmato.",
        text: "La forza iniziale del cinema sta anche qui: osservare il mondo e trasformarlo in esperienza collettiva."
      },
      film: {
        title: "Apocalypse Now",
        subtitle: "Francis Ford Coppola · 1979",
        text: "Una discesa nell'incubo dove fotografia, suono e montaggio costruiscono esperienza totale.",
        why: "Perfetto per ragionare su ambizione, caos e controllo."
      },
      craft: {
        chips: ["Regia", "Blocking", "Spazio"],
        note: "Prima di muovere la camera, chiediti sempre cosa stanno facendo i corpi dentro l'inquadratura e perché."
      },
      quote: {
        text: "Il cinema vive anche di ciò che scegli di non mostrare.",
        author: "parafrasi da Alfred Hitchcock",
        note: "Ricordalo quando senti la tentazione di spiegare troppo."
      },
      heroSubline: "SDAC · scuola di cinema a Genova"
    },
    "05-25": {
      person: {
        name: "Cillian Murphy",
        role: "attore",
        country: "Irlanda",
        years: "1976–",
        work: "Oppenheimer",
        note: "Un interprete ideale per studiare concentrazione, sguardo e costruzione dell'inquietudine."
      },
      history: {
        year: 2001,
        title: "Il digitale smette di sembrare eccezione e diventa ambiente.",
        text: "Post-produzione, compositing e immagini ibride cambiano il modo di pensare il set."
      },
      film: {
        title: "La conversazione",
        subtitle: "Francis Ford Coppola · 1974",
        text: "Un thriller in cui il suono è drammaturgia e non semplice supporto.",
        why: "Ideale per chi vuole studiare ascolto, paranoia e fuori campo."
      },
      craft: {
        chips: ["Inquadratura", "Lente", "Distanza"],
        note: "Cambiare focale cambia il rapporto emotivo dello spettatore con il personaggio."
      },
      quote: {
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · maggio, set e racconti"
    },
    "05-26": {
      person: {
        name: "Helena Bonham Carter",
        role: "attrice",
        country: "Regno Unito",
        years: "1966–",
        work: "Fight Club",
        note: "Una presenza che mostra quanto il cinema ami le personalità fuori asse ma perfettamente controllate."
      },
      history: {
        year: 1994,
        title: "Gli anni Novanta portano un nuovo equilibrio tra cinema indipendente e mainstream.",
        text: "Tono, dialoghi e montaggio si fanno più nervosi, ironici, citazionisti."
      },
      film: {
        title: "Il padrino",
        subtitle: "Francis Ford Coppola · 1972",
        text: "Cinema classico e densità morale trovano un equilibrio quasi irraggiungibile.",
        why: "Ogni scena aiuta a capire come si costruisce autorevolezza."
      },
      craft: {
        chips: ["Produzione", "Priorità", "Tempo"],
        note: "Sapere cosa è davvero indispensabile ti aiuta a proteggere le energie del set."
      },
      quote: {
        text: "Ogni film deve trovare il proprio respiro.",
        author: "parafrasi da Federico Fellini",
        note: "Non tutti i racconti chiedono lo stesso ritmo."
      },
      heroSubline: "SDAC · cinema, mestiere, immaginazione"
    },
    "05-27": {
      person: {
        name: "Christopher Lee",
        role: "attore",
        country: "Regno Unito",
        years: "1922–2015",
        work: "Dracula",
        note: "Un gigante del fantastico: oggi invita a riflettere sulla potenza della voce e del corpo nel genere."
      },
      history: {
        year: 1982,
        title: "Il futuro sullo schermo si riempie di ombre, pioggia e malinconia.",
        text: "Da qui in avanti la fantascienza può essere anche memoria, dubbio e identità fragile."
      },
      film: {
        title: "Persona",
        subtitle: "Ingmar Bergman · 1966",
        text: "Volti, silenzi e fratture dell'identità diventano materia di cinema essenziale.",
        why: "Da rivedere per capire quanto possa pesare un primo piano."
      },
      craft: {
        chips: ["Attori", "Ascolto", "Sottotesto"],
        note: "Una buona recitazione nasce spesso da ciò che il personaggio trattiene, non da ciò che spiega."
      },
      quote: {
        text: "La precisione dei dettagli cambia il peso di una scena.",
        author: "parafrasi da Stanley Kubrick",
        note: "Anche il cinema povero guadagna forza quando prende sul serio i dettagli."
      },
      heroSubline: "SDAC · un giorno, un autore, una lezione"
    },
    "05-28": {
      person: {
        name: "Carey Mulligan",
        role: "attrice",
        country: "Regno Unito",
        years: "1985–",
        work: "An Education",
        note: "Ottima per parlare di sensibilità, controllo e trasformazione del personaggio."
      },
      history: {
        year: 1977,
        title: "Il blockbuster moderno prende forma.",
        text: "Avventura, effetti, mitologia pop e industria diventano un nuovo modello globale."
      },
      film: {
        title: "8½",
        subtitle: "Federico Fellini · 1963",
        text: "Un autore in crisi che trasforma il blocco in invenzione cinematografica pura.",
        why: "Perfetto per studenti di regia e sceneggiatura."
      },
      craft: {
        chips: ["Suono", "Ambiente", "Fuori campo"],
        note: "Molto spesso il mondo del film si sente prima di vedersi: sfrutta questo vantaggio."
      },
      quote: {
        text: "Il tempo nel cinema non va riempito: va ascoltato.",
        author: "parafrasi da Andrej Tarkovskij",
        note: "Utile soprattutto quando hai paura della lentezza."
      },
      heroSubline: "SDAC · scuola di cinema a Genova"
    },
    "05-29": {
      person: {
        name: "Rupert Everett",
        role: "attore",
        country: "Regno Unito",
        years: "1959–",
        work: "Il matrimonio del mio migliore amico",
        note: "Una data utile per osservare ironia, presenza e tempismo."
      },
      history: {
        year: 1968,
        title: "La fantascienza mostra di poter pensare in grande.",
        text: "Tecnica e filosofia visiva smettono di essere opposti e si fondono in un'esperienza totale."
      },
      film: {
        title: "Vertigo",
        subtitle: "Alfred Hitchcock · 1958",
        text: "Da rivedere quando hai bisogno di tornare su desiderio, ossessione e costruzione del punto di vista.",
        why: "Insegna che il thriller può essere anche forma mentale."
      },
      craft: {
        chips: ["Sceneggiatura", "Obiettivo", "Ostacolo"],
        note: "Se una scena non ha una forza che spinge e una che resiste, spesso rimane piatta."
      },
      quote: {
        text: "Un'inquadratura può pensare da sola.",
        author: "parafrasi da Alexandre Astruc",
        note: "Per questo la regia non è semplice decorazione, ma scrittura."
      },
      heroSubline: "SDAC · maggio, set e racconti"
    },
    "05-30": {
      person: {
        name: "Idina Menzel",
        role: "attrice e cantante",
        country: "USA",
        years: "1971–",
        work: "Frozen",
        note: "Porta nella pagina il rapporto tra voce, musical e identità performativa."
      },
      history: {
        year: 1960,
        title: "La modernità cambia il modo di raccontare interiorità e crisi.",
        text: "Il film smette spesso di spiegare tutto e comincia a fidarsi di più di tempo, silenzio ed ellissi."
      },
      film: {
        title: "La strada",
        subtitle: "Federico Fellini · 1954",
        text: "Un film da recuperare quando vuoi vedere come il racconto popolare possa farsi poesia e ferita.",
        why: "Ottimo per riflettere su tono, personaggi e potenza dell'immagine semplice."
      },
      craft: {
        chips: ["Fotografia", "Fonte luce", "Contrasto"],
        note: "La luce ha senso quando sembra appartenere al mondo del film, non quando vuole solo farsi notare."
      },
      quote: {
        text: "Il cinema vive anche di ciò che scegli di non mostrare.",
        author: "parafrasi da Alfred Hitchcock",
        note: "Ricordalo quando senti la tentazione di spiegare troppo."
      },
      heroSubline: "SDAC · cinema, mestiere, immaginazione"
    },
    "05-31": {
      person: {
        name: "Clint Eastwood",
        role: "attore e regista",
        country: "USA",
        years: "1930–",
        work: "Gli spietati",
        note: "Chiudere maggio con lui significa ricordare che essenzialità e controllo possono diventare stile assoluto."
      },
      history: {
        year: 1954,
        title: "Il cinema d'azione orientale ridefinisce il rapporto tra corpo e spazio.",
        text: "Quando la coreografia è chiara, la macchina da presa non deve urlare: basta che capisca."
      },
      film: {
        title: "In the Mood for Love",
        subtitle: "Wong Kar-wai · 2000",
        text: "Un film che vive di attese, ripetizioni e dettagli che feriscono piano.",
        why: "Utile per capire il valore drammatico del non detto."
      },
      craft: {
        chips: ["Montaggio", "Ellissi", "Ritmo"],
        note: "Un taglio forte non serve solo a togliere: serve a far immaginare ciò che non mostri."
      },
      quote: {
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · un giorno, un autore, una lezione"
    }
  });
})();
