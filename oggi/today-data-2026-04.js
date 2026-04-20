(function(){
  "use strict";

  if(!window.AGENDA_TODAY_DATA) window.AGENDA_TODAY_DATA = { byDay: {} };
  if(!window.AGENDA_TODAY_DATA.byDay) window.AGENDA_TODAY_DATA.byDay = {};

  Object.assign(window.AGENDA_TODAY_DATA.byDay, {
    "04-01": {
      person: {
        name: "Toshiro Mifune",
        role: "attore",
        country: "Giappone",
        years: "1920–1997",
        work: "I sette samurai",
        note: "Oggi cade la nascita di uno dei volti più magnetici della storia del cinema: perfetto per riflettere su presenza scenica, energia e fisicità."
      },
      history: {
        year: 1895,
        title: "I Lumière mostrano il potere del reale filmato.",
        text: "La forza iniziale del cinema sta anche qui: osservare il mondo e trasformarlo in esperienza collettiva."
      },
      film: {
        title: "La strada",
        subtitle: "Federico Fellini · 1954",
        text: "Un film da recuperare quando vuoi vedere come il racconto popolare possa farsi poesia e ferita.",
        why: "Ottimo per riflettere su tono, personaggi e potenza dell'immagine semplice."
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
      heroSubline: "SDAC · aprile di cinema e memoria"
    },
    "04-02": {
      person: {
        name: "Alec Guinness",
        role: "attore",
        country: "Regno Unito",
        years: "1914–2000",
        work: "Il ponte sul fiume Kwai",
        note: "Un grande interprete capace di passare da Lean a Star Wars senza perdere precisione e ironia."
      },
      history: {
        year: 1902,
        title: "Méliès dimostra che il cinema può essere trucco, invenzione e fantasia.",
        text: "Una lezione ancora viva per chiunque lavori con effetti, immaginazione e regia visiva."
      },
      film: {
        title: "Vertigo",
        subtitle: "Alfred Hitchcock · 1958",
        text: "Da rivedere quando hai bisogno di tornare su desiderio, ossessione e costruzione del punto di vista.",
        why: "Insegna che il thriller può essere anche forma mentale."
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
      heroSubline: "SDAC · uno sguardo al giorno"
    },
    "04-03": {
      person: {
        name: "Marlon Brando",
        role: "attore",
        country: "USA",
        years: "1924–2004",
        work: "Il padrino",
        note: "Una data ideale per tornare sul rapporto tra naturalezza, carisma e rivoluzione della recitazione."
      },
      history: {
        year: 1927,
        title: "Il sonoro apre una nuova epoca.",
        text: "Dialoghi, rumori e musica cambiano recitazione, montaggio e presenza dello spazio scenico."
      },
      film: {
        title: "8½",
        subtitle: "Federico Fellini · 1963",
        text: "Un autore in crisi che trasforma il blocco in invenzione cinematografica pura.",
        why: "Perfetto per studenti di regia e sceneggiatura."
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
      heroSubline: "SDAC · regia, montaggio, visione"
    },
    "04-04": {
      person: {
        name: "Robert Downey Jr.",
        role: "attore",
        country: "USA",
        years: "1965–",
        work: "Iron Man",
        note: "Dal cinema indipendente al blockbuster, resta un ottimo esempio di presenza, tempo e ritmo dell'attore."
      },
      history: {
        year: 1937,
        title: "L'animazione entra definitivamente nel grande racconto cinematografico.",
        text: "Da questo momento non è più un'appendice tecnica: diventa un modo pieno di fare cinema."
      },
      film: {
        title: "Persona",
        subtitle: "Ingmar Bergman · 1966",
        text: "Volti, silenzi e fratture dell'identità diventano materia di cinema essenziale.",
        why: "Da rivedere per capire quanto possa pesare un primo piano."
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
      heroSubline: "SDAC · cinema da studiare e rifare"
    },
    "04-05": {
      person: {
        name: "Gregory Peck",
        role: "attore",
        country: "USA",
        years: "1916–2003",
        work: "Il buio oltre la siepe",
        note: "Oggi è una buona scusa per studiare come si costruisce autorevolezza senza alzare mai il volume."
      },
      history: {
        year: 1948,
        title: "Il neorealismo rende universale il quotidiano.",
        text: "Strade vere, volti veri, conflitti veri: una scuola che continua a parlare anche ai giovani filmmaker."
      },
      film: {
        title: "Il padrino",
        subtitle: "Francis Ford Coppola · 1972",
        text: "Cinema classico e densità morale trovano un equilibrio quasi irraggiungibile.",
        why: "Ogni scena aiuta a capire come si costruisce autorevolezza."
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
      heroSubline: "SDAC · aprile di cinema e memoria"
    },
    "04-06": {
      person: {
        name: "Paul Rudd",
        role: "attore",
        country: "USA",
        years: "1969–",
        work: "Ant-Man",
        note: "Un attore utile da osservare per capire come la leggerezza possa essere una precisione tecnica, non un difetto."
      },
      history: {
        year: 1954,
        title: "Il cinema d'azione orientale ridefinisce il rapporto tra corpo e spazio.",
        text: "Quando la coreografia è chiara, la macchina da presa non deve urlare: basta che capisca."
      },
      film: {
        title: "La conversazione",
        subtitle: "Francis Ford Coppola · 1974",
        text: "Un thriller in cui il suono è drammaturgia e non semplice supporto.",
        why: "Ideale per chi vuole studiare ascolto, paranoia e fuori campo."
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
      heroSubline: "SDAC · uno sguardo al giorno"
    },
    "04-07": {
      person: {
        name: "Francis Ford Coppola",
        role: "regista",
        country: "USA",
        years: "1939–",
        work: "Il padrino",
        note: "Per SDAC è una data quasi obbligata: regia, scrittura, produzione e rischio creativo si incontrano tutti qui."
      },
      history: {
        year: 1960,
        title: "La modernità cambia il modo di raccontare interiorità e crisi.",
        text: "Il film smette spesso di spiegare tutto e comincia a fidarsi di più di tempo, silenzio ed ellissi."
      },
      film: {
        title: "Apocalypse Now",
        subtitle: "Francis Ford Coppola · 1979",
        text: "Una discesa nell'incubo dove fotografia, suono e montaggio costruiscono esperienza totale.",
        why: "Perfetto per ragionare su ambizione, caos e controllo."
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
      heroSubline: "SDAC · regia, montaggio, visione"
    },
    "04-08": {
      person: {
        name: "Robin Wright",
        role: "attrice",
        country: "USA",
        years: "1966–",
        work: "Forrest Gump",
        note: "Una presenza che insegna quanto il controllo minimo del gesto possa dare profondità a una scena."
      },
      history: {
        year: 1968,
        title: "La fantascienza mostra di poter pensare in grande.",
        text: "Tecnica e filosofia visiva smettono di essere opposti e si fondono in un'esperienza totale."
      },
      film: {
        title: "Blade Runner",
        subtitle: "Ridley Scott · 1982",
        text: "Il futuro come atmosfera, dubbio morale e memoria artificiale.",
        why: "Da rivedere quando vuoi capire il potere del production design."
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
      heroSubline: "SDAC · cinema da studiare e rifare"
    },
    "04-09": {
      person: {
        name: "Dennis Quaid",
        role: "attore",
        country: "USA",
        years: "1954–",
        work: "The Right Stuff",
        note: "Perfetto per ragionare sul cinema americano tra energia narrativa, mestiere e versatilità."
      },
      history: {
        year: 1977,
        title: "Il blockbuster moderno prende forma.",
        text: "Avventura, effetti, mitologia pop e industria diventano un nuovo modello globale."
      },
      film: {
        title: "Nuovo Cinema Paradiso",
        subtitle: "Giuseppe Tornatore · 1988",
        text: "Cinema come educazione sentimentale, mestiere e nostalgia.",
        why: "Vicino allo spirito SDAC: guardare, imparare, trasmettere."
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
      heroSubline: "SDAC · aprile di cinema e memoria"
    },
    "04-10": {
      person: {
        name: "Omar Sharif",
        role: "attore",
        country: "Egitto",
        years: "1932–2015",
        work: "Lawrence d'Arabia",
        note: "Oggi vale la pena ricordarlo per la capacità di abitare il grande schermo con eleganza e intensità."
      },
      history: {
        year: 1982,
        title: "Il futuro sullo schermo si riempie di ombre, pioggia e malinconia.",
        text: "Da qui in avanti la fantascienza può essere anche memoria, dubbio e identità fragile."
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
        text: "La precisione dei dettagli cambia il peso di una scena.",
        author: "parafrasi da Stanley Kubrick",
        note: "Anche il cinema povero guadagna forza quando prende sul serio i dettagli."
      },
      heroSubline: "SDAC · uno sguardo al giorno"
    },
    "04-11": {
      person: {
        name: "Joel Grey",
        role: "attore",
        country: "USA",
        years: "1932–",
        work: "Cabaret",
        note: "Un compleanno utile per riflettere sul rapporto tra performance, musicalità e costruzione del personaggio."
      },
      history: {
        year: 1994,
        title: "Gli anni Novanta portano un nuovo equilibrio tra cinema indipendente e mainstream.",
        text: "Tono, dialoghi e montaggio si fanno più nervosi, ironici, citazionisti."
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
        text: "Ogni film deve trovare il proprio respiro.",
        author: "parafrasi da Federico Fellini",
        note: "Non tutti i racconti chiedono lo stesso ritmo."
      },
      heroSubline: "SDAC · regia, montaggio, visione"
    },
    "04-12": {
      person: {
        name: "Andy Garcia",
        role: "attore e regista",
        country: "Cuba / USA",
        years: "1956–",
        work: "Il padrino - Parte III",
        note: "Una giornata buona per tornare sul lavoro dell'attore tra classicità e misura."
      },
      history: {
        year: 2001,
        title: "Il digitale smette di sembrare eccezione e diventa ambiente.",
        text: "Post-produzione, compositing e immagini ibride cambiano il modo di pensare il set."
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
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · cinema da studiare e rifare"
    },
    "04-13": {
      person: {
        name: "Ron Perlman",
        role: "attore",
        country: "USA",
        years: "1950–",
        work: "Hellboy",
        note: "Ottimo promemoria su quanto il corpo e il trucco possano diventare parte del personaggio senza soffocarlo."
      },
      history: {
        year: 1895,
        title: "I Lumière mostrano il potere del reale filmato.",
        text: "La forza iniziale del cinema sta anche qui: osservare il mondo e trasformarlo in esperienza collettiva."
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
        text: "Il cinema vive anche di ciò che scegli di non mostrare.",
        author: "parafrasi da Alfred Hitchcock",
        note: "Ricordalo quando senti la tentazione di spiegare troppo."
      },
      heroSubline: "SDAC · aprile di cinema e memoria"
    },
    "04-14": {
      person: {
        name: "Adrien Brody",
        role: "attore",
        country: "USA",
        years: "1973–",
        work: "Il pianista",
        note: "Da rivedere per capire come fragilità e precisione possano convivere nello stesso volto."
      },
      history: {
        year: 1902,
        title: "Méliès dimostra che il cinema può essere trucco, invenzione e fantasia.",
        text: "Una lezione ancora viva per chiunque lavori con effetti, immaginazione e regia visiva."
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
        text: "Un'inquadratura può pensare da sola.",
        author: "parafrasi da Alexandre Astruc",
        note: "Per questo la regia non è semplice decorazione, ma scrittura."
      },
      heroSubline: "SDAC · uno sguardo al giorno"
    },
    "04-15": {
      person: {
        name: "Emma Watson",
        role: "attrice",
        country: "Regno Unito",
        years: "1990–",
        work: "Harry Potter",
        note: "Una data pop ma utile: crescere sul set e cambiare tono restando riconoscibili non è mai semplice."
      },
      history: {
        year: 1927,
        title: "Il sonoro apre una nuova epoca.",
        text: "Dialoghi, rumori e musica cambiano recitazione, montaggio e presenza dello spazio scenico."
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
        text: "Il tempo nel cinema non va riempito: va ascoltato.",
        author: "parafrasi da Andrej Tarkovskij",
        note: "Utile soprattutto quando hai paura della lentezza."
      },
      heroSubline: "SDAC · regia, montaggio, visione"
    },
    "04-16": {
      person: {
        name: "Charlie Chaplin",
        role: "attore e regista",
        country: "Regno Unito",
        years: "1889–1977",
        work: "Luci della città",
        note: "Un gigante assoluto: oggi può ricordarti che il cinema muto resta una scuola feroce di tempo, spazio e emozione."
      },
      history: {
        year: 1937,
        title: "L'animazione entra definitivamente nel grande racconto cinematografico.",
        text: "Da questo momento non è più un'appendice tecnica: diventa un modo pieno di fare cinema."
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
        text: "La precisione dei dettagli cambia il peso di una scena.",
        author: "parafrasi da Stanley Kubrick",
        note: "Anche il cinema povero guadagna forza quando prende sul serio i dettagli."
      },
      heroSubline: "SDAC · cinema da studiare e rifare"
    },
    "04-17": {
      person: {
        name: "Rooney Mara",
        role: "attrice",
        country: "USA",
        years: "1985–",
        work: "Carol",
        note: "Una presenza raffinata per studiare sottrazione, sguardo e precisione del non detto."
      },
      history: {
        year: 1948,
        title: "Il neorealismo rende universale il quotidiano.",
        text: "Strade vere, volti veri, conflitti veri: una scuola che continua a parlare anche ai giovani filmmaker."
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
        text: "Ogni film deve trovare il proprio respiro.",
        author: "parafrasi da Federico Fellini",
        note: "Non tutti i racconti chiedono lo stesso ritmo."
      },
      heroSubline: "SDAC · aprile di cinema e memoria"
    },
    "04-18": {
      person: {
        name: "America Ferrera",
        role: "attrice",
        country: "USA",
        years: "1984–",
        work: "Real Women Have Curves",
        note: "Una data utile per ragionare sul lavoro attoriale tra identità, tono e autenticità."
      },
      history: {
        year: 1954,
        title: "Il cinema d'azione orientale ridefinisce il rapporto tra corpo e spazio.",
        text: "Quando la coreografia è chiara, la macchina da presa non deve urlare: basta che capisca."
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
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · uno sguardo al giorno"
    },
    "04-19": {
      person: {
        name: "Kate Hudson",
        role: "attrice",
        country: "USA",
        years: "1979–",
        work: "Almost Famous",
        note: "Perfetta per ricordare quanto il magnetismo di un personaggio possa vivere nei dettagli più piccoli."
      },
      history: {
        year: 1960,
        title: "La modernità cambia il modo di raccontare interiorità e crisi.",
        text: "Il film smette spesso di spiegare tutto e comincia a fidarsi di più di tempo, silenzio ed ellissi."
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
        text: "Il cinema vive anche di ciò che scegli di non mostrare.",
        author: "parafrasi da Alfred Hitchcock",
        note: "Ricordalo quando senti la tentazione di spiegare troppo."
      },
      heroSubline: "SDAC · regia, montaggio, visione"
    },
    "04-20": {
      person: {
        name: "Jessica Lange",
        role: "attrice",
        country: "USA",
        years: "1949–",
        work: "Tootsie",
        note: "Un compleanno che invita a studiare come eleganza e potenza possano convivere nella stessa interpretazione."
      },
      history: {
        year: 1968,
        title: "La fantascienza mostra di poter pensare in grande.",
        text: "Tecnica e filosofia visiva smettono di essere opposti e si fondono in un'esperienza totale."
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
        text: "Un'inquadratura può pensare da sola.",
        author: "parafrasi da Alexandre Astruc",
        note: "Per questo la regia non è semplice decorazione, ma scrittura."
      },
      heroSubline: "SDAC · cinema da studiare e rifare"
    },
    "04-21": {
      person: {
        name: "James McAvoy",
        role: "attore",
        country: "Regno Unito",
        years: "1979–",
        work: "Espiazione",
        note: "Utile per osservare trasformazione, accento, intensità e gestione del primo piano."
      },
      history: {
        year: 1977,
        title: "Il blockbuster moderno prende forma.",
        text: "Avventura, effetti, mitologia pop e industria diventano un nuovo modello globale."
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
        text: "Il tempo nel cinema non va riempito: va ascoltato.",
        author: "parafrasi da Andrej Tarkovskij",
        note: "Utile soprattutto quando hai paura della lentezza."
      },
      heroSubline: "SDAC · aprile di cinema e memoria"
    },
    "04-22": {
      person: {
        name: "Jack Nicholson",
        role: "attore",
        country: "USA",
        years: "1937–",
        work: "Qualcuno volò sul nido del cuculo",
        note: "Oggi si può tornare a uno dei volti più riconoscibili del cinema moderno e al suo uso dello spazio scenico."
      },
      history: {
        year: 1982,
        title: "Il futuro sullo schermo si riempie di ombre, pioggia e malinconia.",
        text: "Da qui in avanti la fantascienza può essere anche memoria, dubbio e identità fragile."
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
        text: "La precisione dei dettagli cambia il peso di una scena.",
        author: "parafrasi da Stanley Kubrick",
        note: "Anche il cinema povero guadagna forza quando prende sul serio i dettagli."
      },
      heroSubline: "SDAC · uno sguardo al giorno"
    },
    "04-23": {
      person: {
        name: "Dev Patel",
        role: "attore",
        country: "Regno Unito",
        years: "1990–",
        work: "The Millionaire",
        note: "Una data interessante per ragionare sul percorso di un interprete tra popolarità e scelte d'autore."
      },
      history: {
        year: 1994,
        title: "Gli anni Novanta portano un nuovo equilibrio tra cinema indipendente e mainstream.",
        text: "Tono, dialoghi e montaggio si fanno più nervosi, ironici, citazionisti."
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
        text: "Ogni film deve trovare il proprio respiro.",
        author: "parafrasi da Federico Fellini",
        note: "Non tutti i racconti chiedono lo stesso ritmo."
      },
      heroSubline: "SDAC · regia, montaggio, visione"
    },
    "04-24": {
      person: {
        name: "Barbra Streisand",
        role: "attrice e regista",
        country: "USA",
        years: "1942–",
        work: "Yentl",
        note: "Ottimo riferimento per parlare di controllo creativo e passaggio dall'interpretazione alla regia."
      },
      history: {
        year: 2001,
        title: "Il digitale smette di sembrare eccezione e diventa ambiente.",
        text: "Post-produzione, compositing e immagini ibride cambiano il modo di pensare il set."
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
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · cinema da studiare e rifare"
    },
    "04-25": {
      person: {
        name: "Al Pacino",
        role: "attore",
        country: "USA",
        years: "1940–",
        work: "Il padrino",
        note: "Un compleanno che da solo giustifica una lezione su sguardo, voce e costruzione della tensione."
      },
      history: {
        year: 1895,
        title: "I Lumière mostrano il potere del reale filmato.",
        text: "La forza iniziale del cinema sta anche qui: osservare il mondo e trasformarlo in esperienza collettiva."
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
        text: "Il cinema vive anche di ciò che scegli di non mostrare.",
        author: "parafrasi da Alfred Hitchcock",
        note: "Ricordalo quando senti la tentazione di spiegare troppo."
      },
      heroSubline: "SDAC · aprile di cinema e memoria"
    },
    "04-26": {
      person: {
        name: "Jet Li",
        role: "attore",
        country: "Cina",
        years: "1963–",
        work: "Once Upon a Time in China",
        note: "Perfetto per portare nella pagina un po' di cinema d'azione e precisione fisica."
      },
      history: {
        year: 1902,
        title: "Méliès dimostra che il cinema può essere trucco, invenzione e fantasia.",
        text: "Una lezione ancora viva per chiunque lavori con effetti, immaginazione e regia visiva."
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
        text: "Un'inquadratura può pensare da sola.",
        author: "parafrasi da Alexandre Astruc",
        note: "Per questo la regia non è semplice decorazione, ma scrittura."
      },
      heroSubline: "SDAC · uno sguardo al giorno"
    },
    "04-27": {
      person: {
        name: "Sally Hawkins",
        role: "attrice",
        country: "Regno Unito",
        years: "1976–",
        work: "La forma dell'acqua",
        note: "Una presenza da rivedere per capire delicatezza, ascolto e densità del gesto minimo."
      },
      history: {
        year: 1927,
        title: "Il sonoro apre una nuova epoca.",
        text: "Dialoghi, rumori e musica cambiano recitazione, montaggio e presenza dello spazio scenico."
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
        text: "Il tempo nel cinema non va riempito: va ascoltato.",
        author: "parafrasi da Andrej Tarkovskij",
        note: "Utile soprattutto quando hai paura della lentezza."
      },
      heroSubline: "SDAC · regia, montaggio, visione"
    },
    "04-28": {
      person: {
        name: "Penélope Cruz",
        role: "attrice",
        country: "Spagna",
        years: "1974–",
        work: "Volver",
        note: "Una data che invita a tornare al lavoro dell'attrice tra intensità, musicalità e cinema europeo."
      },
      history: {
        year: 1937,
        title: "L'animazione entra definitivamente nel grande racconto cinematografico.",
        text: "Da questo momento non è più un'appendice tecnica: diventa un modo pieno di fare cinema."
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
        text: "La precisione dei dettagli cambia il peso di una scena.",
        author: "parafrasi da Stanley Kubrick",
        note: "Anche il cinema povero guadagna forza quando prende sul serio i dettagli."
      },
      heroSubline: "SDAC · cinema da studiare e rifare"
    },
    "04-29": {
      person: {
        name: "Uma Thurman",
        role: "attrice",
        country: "USA",
        years: "1970–",
        work: "Pulp Fiction",
        note: "Perfetta per una riflessione su icona, stile e costruzione di personaggi memorabili."
      },
      history: {
        year: 1948,
        title: "Il neorealismo rende universale il quotidiano.",
        text: "Strade vere, volti veri, conflitti veri: una scuola che continua a parlare anche ai giovani filmmaker."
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
        text: "Ogni film deve trovare il proprio respiro.",
        author: "parafrasi da Federico Fellini",
        note: "Non tutti i racconti chiedono lo stesso ritmo."
      },
      heroSubline: "SDAC · aprile di cinema e memoria"
    },
    "04-30": {
      person: {
        name: "Kirsten Dunst",
        role: "attrice",
        country: "USA",
        years: "1982–",
        work: "Melancholia",
        note: "Chiude il mese con un'attrice capace di passare dal cinema pop a quello autoriale senza perdere identità."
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
        chips: ["Attori", "Ascolto", "Sottotesto"],
        note: "Una buona recitazione nasce spesso da ciò che il personaggio trattiene, non da ciò che spiega."
      },
      quote: {
        text: "Lo sguardo della regia è già una scelta morale.",
        author: "parafrasi da Agnès Varda",
        note: "Vale sempre la pena chiedersi da dove guardiamo e perché."
      },
      heroSubline: "SDAC · uno sguardo al giorno"
    }
  });
})();
