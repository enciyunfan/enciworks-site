import { MAIL, privacyDoc, supportDoc } from "./legal-common";
import type { LegalCopy, ProductCopy } from "./types";

const app = "Scopa Chiara";

export const product: Record<string, ProductCopy> = {
  it: {
    title: "Scopa in due contro il computer, offline — Scopa Chiara",
    description: "Gioca a scopa su iPhone e iPad, senza Internet, account o pubblicità. Se pensi che il computer abbia avuto carte migliori, cambia posto e gioca le sue.",
    h1: "Gioca a scopa e, se non ci credi, prendi le carte del computer",
    lead: "Scopa Chiara è la scopa classica in due, da soli e offline. A fine mano puoi cambiare posto e rigiocare lo stesso mazzo con le carte dell’avversario.",
    heroAlt: "Scopa Chiara su iPhone: otto carte napoletane sul tavolo blu, tre carte in mano e la scritta «Tocca a te».",
    pricing: "Si gioca gratis, senza limite di partite. La versione completa si compra una volta sola.",
    features: [
      { title: "Tutti i conti, riga per riga", text: "Carte, denari, settebello, primiera e scope sono scritti come su un foglio a quadretti. Sotto trovi una stima di chi aveva le carte migliori e il codice del mazzo.", alt: "Il conto della mano su iPad: 24 carte a 16 per te, settebello, primiera e tre scope al computer, che vince la mano 5 a 2." },
      { title: "Stesso mazzo, posto scambiato", text: "Cambia posto e gioca le carte che aveva il computer. Alla fine vedi i due risultati affiancati e sai se contavano le carte o il gioco.", alt: "Il confronto su iPhone: «Avevi ragione.» Prima la mano era finita 2 a 5, al posto del computer finisce 8 a 2." },
      { title: "Scegli tu che cosa prendere", text: "Se una carta può fare più prese, l’app te le mostra e decidi tu. I punti sotto le carte aiutano a sommare e si possono nascondere.", alt: "Il cavallo può prendere 4 e 5 oppure 1, 3 e 5: le due scelte sono scritte sotto il tavolo." },
    ],
    priceTitle: "Che cosa è gratis, che cosa aggiunge la versione completa",
    priceIntro: "La versione completa si compra una volta sola. Non c’è abbonamento. Il prezzo sarà indicato nell’App Store.",
    freeTitle: "Gratis",
    free: ["Partite senza limite", "Tutti e tre gli avversari: tranquillo, attento ed esperto", "La mano del giorno, da tutti e due i posti", "Il primo cambio di posto", "Cinque finali da risolvere"],
    paidTitle: "Versione completa",
    paid: ["Cambiare posto tutte le volte che vuoi", "La partita doppia: tre mazzi, sei mani", "Tutti i 60 finali", "Il punteggio aperto durante la mano"],
    priceNote: "I prezzi cambiano da paese a paese; vale quello dell’App Store. Non è compatibile con «In famiglia».",
    limitsTitle: "Che cosa non è incluso",
    limits: [
      "C’è solo la scopa classica in due. Mancano lo scopone e le partite a coppie.",
      "Mancano varianti come re bello e napola.",
      "Non si può giocare online contro altre persone.",
    ],
    privacyTitle: "Privacy",
    privacy: "Scopa Chiara non ci invia alcun dato e non chiede autorizzazioni. Partite e impostazioni restano sul tuo dispositivo.",
    faqTitle: "Domande",
    faq: [
      { q: "Il computer vede le mie carte?", a: "No. Conosce solo le sue carte, il tavolo e quello che è già uscito. L’avversario tranquillo guarda solo il tavolo, l’esperto ricorda tutto quello che è uscito." },
      { q: "Le carte sono truccate?", a: "Il codice del mazzo è deciso prima di dare la prima carta e lo leggi a fine mano. Lo stesso codice dà sempre lo stesso mazzo, quindi puoi rigiocarlo e controllare." },
      { q: "A quanti punti si vince?", a: "La partita finisce a 11 punti. Si gioca con 40 carte e la scopa fatta con l’ultima carta non conta." },
      { q: "Serve Internet?", a: "No, solo per scaricare l’app e per l’acquisto." },
    ],
  },
  en: {
    title: "Two-player Scopa against the computer, offline — Scopa Chiara",
    description: "Play classic Italian Scopa alone on iPhone and iPad, with no Internet, account or ads. If you think the computer had better cards, swap seats and play them.",
    h1: "Play Scopa, and take the computer’s cards if you don’t believe it",
    lead: "Scopa Chiara is the classic Italian card game for two, played alone and offline. After a hand you can swap seats and play the same deck again with your opponent’s cards.",
    heroAlt: "Scopa Chiara on iPhone: eight Neapolitan cards on a blue table, three cards in your hand and the words “Your turn”.",
    pricing: "Free to play, with no limit on matches. The full version is a one-time purchase.",
    features: [
      { title: "The whole score, line by line", text: "Cards, coins, settebello, primiera and scopas are written out as if on squared paper. Below them are an estimate of who had the better cards and the code of the deck.", alt: "The score sheet on iPad: you have 24 cards to 16, and the computer has settebello, primiera and three scopas. It wins the hand 5 to 2." },
      { title: "Same deck, other seat", text: "Swap seats and play the cards the computer had. Afterwards both results stand side by side, so you can see whether it was the cards or the play.", alt: "The comparison on iPhone: “You were right.” The hand ended 2 to 5 before, and 8 to 2 in the computer’s seat." },
      { title: "You choose what to take", text: "When a card can capture in more than one way, the app shows the options and you decide. The points below the cards help with adding up, and you can hide them.", alt: "The knight can take 4 and 5, or 1, 3 and 5. Both options are written below the table." },
    ],
    priceTitle: "What is free, what the full version adds",
    priceIntro: "The full version is a one-time purchase. There is no subscription. The price will be shown in the App Store.",
    freeTitle: "Free",
    free: ["As many matches as you like", "All three opponents: calm, careful and expert", "The hand of the day, from both seats", "Your first seat swap", "Five endgames to solve"],
    paidTitle: "Full version",
    paid: ["Swap seats as often as you like", "The double match: three decks, six hands", "All 60 endgames", "Open scores during a hand"],
    priceNote: "Prices differ by country, and the App Store price applies. Family Sharing is not available.",
    limitsTitle: "What is not included",
    limits: [
      "It has only classic Scopa for two. There is no Scopone and no play in pairs.",
      "Variants such as re bello and napola are missing.",
      "You cannot play online against other people.",
    ],
    privacyTitle: "Privacy",
    privacy: "Scopa Chiara sends no data to us and asks for no permissions. Your matches and settings stay on your device.",
    faqTitle: "Questions",
    faq: [
      { q: "Can the computer see my cards?", a: "No. It knows its own cards, the table and what has already been played. The calm opponent looks only at the table, and the expert remembers every card that has come out." },
      { q: "Are the cards rigged?", a: "The code of the deck is fixed before the first card is dealt, and you can read it after the hand. The same code always gives the same deck, so you can play it again and check." },
      { q: "How is a match won?", a: "The match goes to 11 points. It uses 40 cards, and a sweep made with the very last card does not count as a scopa." },
      { q: "Is the app in English?", a: "Yes, in Italian and English." },
      { q: "Does it need the Internet?", a: "Only for the download and the purchase." },
    ],
  },
};

export const privacy: Record<string, LegalCopy> = {
  it: privacyDoc("it", { app, paid: "la versione completa", dated: false,
    onDevice: ["Le tue partite, i tuoi risultati e le tue impostazioni sono salvati solo sul tuo iPhone o iPad."],
    leaves: ["Solo quando mandi tu il codice di un mazzo. Il messaggio contiene il codice e i risultati delle due mani, e decidi tu a chi va."],
    del: ["Eliminando l’app si cancella tutto ciò che contiene. Le copie nel backup del dispositivo restano."],
  }),
  en: privacyDoc("en", { app, paid: "the full version", dated: false,
    onDevice: ["Your matches, results and settings are stored only on your iPhone or iPad."],
    leaves: ["Only when you send the code of a deck yourself. The message contains the code and the results of both hands, and you decide who gets it."],
    del: ["Deleting the app removes everything stored in it. Copies in your device backup are not affected."],
  }),
};

export const support: Record<string, LegalCopy> = {
  it: supportDoc("it", { app,
    intro: `Scrivi a ${MAIL}. Indica il modello di iPhone o iPad, la versione di iOS, la versione di Scopa Chiara, che cosa è successo e il codice del mazzo.`,
    topics: [
      { h: "Dove trovo il codice del mazzo?", p: ["È scritto in fondo al conto, a mano finita. Sono sei caratteri tra lettere e cifre. Con «Ho un codice» puoi rigiocare lo stesso mazzo."] },
      { h: "Che cosa cambia tra i tre avversari?", p: ["Il tranquillo guarda solo il tavolo. L’attento ricorda sette, sei, assi e denari. L’esperto ricorda tutto quello che è uscito. Nessuno vede le tue carte. Un cambio di avversario vale dalla mano successiva."] },
      { h: "Una presa non è quella che volevo", p: ["Se una carta può fare più prese, l’app ti fa scegliere. Se sul tavolo c’è una carta dello stesso valore, le regole impongono di prendere quella."] },
      { h: "Quali regole valgono?", p: ["Scopa classica in due con 40 carte, fino a 11 punti. Scopone, partite a coppie, re bello e napola non sono inclusi."] },
    ],
    restore: { where: "«Regole e tavolo», poi «Versione completa»", label: "Ripristina l’acquisto", paid: "La versione completa", family: false },
    newDevice: ["Usa «Ripristina l’acquisto» sul nuovo dispositivo. Partite e risultati passano solo con un backup del dispositivo, perché noi non ne abbiamo copia."],
    del: ["Eliminando l’app si cancella tutto."],
  }),
  en: supportDoc("en", { app,
    intro: `Write to ${MAIL} in English or Italian. Please include your iPhone or iPad model, the iOS version, the Scopa Chiara version, what happened and the code of the deck.`,
    topics: [
      { h: "Where do I find the code of the deck?", p: ["At the bottom of the score sheet, once the hand is over. It has six letters and digits. With “I have a code” you can play the same deck again."] },
      { h: "How do the three opponents differ?", p: ["The calm one looks only at the table. The careful one remembers sevens, sixes, aces and coins. The expert remembers every card that has come out. None of them sees your cards. A change of opponent applies from the next hand."] },
      { h: "It took other cards than I wanted", p: ["When a card can capture in more than one way, the app lets you choose. If a single card of the same value is on the table, the rules say that you must take that one."] },
      { h: "Which rules apply?", p: ["Classic Scopa for two with 40 cards, up to 11 points. Scopone, pairs, re bello and napola are not included."] },
    ],
    restore: { where: "“Rules and table”, then “Full version”", label: "Restore purchase", paid: "The full version", family: false },
    newDevice: ["Use “Restore purchase” on the new device. Matches and results move only with a device backup, because we do not have a copy."],
    del: ["Deleting the app deletes everything."],
  }),
};
