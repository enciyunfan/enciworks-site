import { MAIL, privacyDoc, supportDoc } from "./legal-common";
import type { LegalCopy, ProductCopy } from "./types";

const app = "Pegcraft", paid = "Pegcraft Coaching";

export const product: Record<string, ProductCopy> = {
  en: {
    title: "Offline cribbage with a discard coach, iPhone & iPad — Pegcraft",
    description: "Play cribbage against the computer without internet. Pegcraft ranks all 15 discards and scores your four cards over every one of the 46 cuts.",
    h1: "Cribbage with a coach that shows its working",
    lead: "Play two-handed cribbage against the computer, offline. After you lay away two cards, Pegcraft shows how the other 14 choices compare, and why.",
    heroAlt: "Pegcraft on iPhone: a wooden cribbage board above, and a hand of six cards with the seven of hearts and king of diamonds picked for the opponent’s crib.",
    pricing: "Free to play. Pegcraft Coaching is {price} once.",
    features: [
      { title: "All 15 discards, ranked", text: "The four cards you keep are scored against all 46 possible starters. The crib is added or subtracted as an average from a table. You see the spread of outcomes and the reason in plain English, beside the board on iPad.", alt: "The coach on iPad after a discard: the toss 7♥ K♦ nets 6.38, the best toss K♦ J♥ nets 8.22, followed by a bar chart over 46 cuts and a table of all 15 discards." },
      { title: "The same six cards for everyone, each day", text: "The Daily Hand is worked out from the date on your device, so it needs no internet. Lay away, count, compare, and share a card that doesn’t give the hand away.", alt: "Daily Hand No. 3 with six cards to choose from, a note that the crib is yours and a six-day streak." },
      { title: "Practise counting until it is quick", text: "Muggins Camp deals hands and cribs for you to count. It then lights up every fifteen, pair, run, flush and nobs. Rush gives you 60 seconds.", alt: "Muggins Camp: the hand 2♥ 3♣ 4♦ Q♣ with the starter Q♠ and buttons for scores from 0 to 29." },
    ],
    priceTitle: "What is free, what Coaching adds",
    priceIntro: "Pegcraft Coaching costs {price} in the US App Store, once. There is no subscription.",
    freeTitle: "Free",
    free: ["Unlimited games against the Club opponent", "All five lessons and the cheat sheet", "The Daily Hand", "Three full discard analyses a day", "Five Muggins hands a day"],
    paidTitle: "Pegcraft Coaching",
    paid: ["Unlimited discard analysis, also in Discard Lab", "Card-by-card pegging advice and review", "The full Muggins Camp with 60-second Rush", "Tournament and Master opponents", "My Hands, to go back over your own deals", "Two more boards"],
    priceNote: "Prices differ by country, and the App Store price applies. Pegcraft Coaching can be shared through Family Sharing.",
    limitsTitle: "What Pegcraft does not do",
    limits: [
      "It does not give you a chance of winning. Hand points are exact over 46 cuts, but the crib value is an average, so the net figure is an estimate of points per deal.",
      "There is no online play. You play against the computer.",
    ],
    privacyTitle: "Privacy",
    privacy: "Pegcraft sends no data to us and asks for no permissions. Your games and statistics stay on your device.",
    faqTitle: "Questions",
    faq: [
      { q: "Does the computer cheat?", a: "No. The cards are shuffled from a seed before play starts, and the computer opponent never sees your hand. The Fair Shuffle Inspector under Profile shows the seed of a game." },
      { q: "Can I check a hand from a real game?", a: "Yes. Enter any six cards in Discard Lab and say whose crib it is. It shares the free limit of three analyses a day." },
      { q: "Is it readable without glasses?", a: "Card faces come in four sizes, four-colour suits are optional, and the app supports Dynamic Type and VoiceOver. There is also a left-handed layout." },
      { q: "Does it need internet?", a: "No. Games, lessons, analysis and the Daily Hand all work offline." },
    ],
  },
};

export const privacy: Record<string, LegalCopy> = {
  en: privacyDoc("en", { app, paid,
    onDevice: ["Your games, saved hands, Daily Hand results, statistics and settings are stored only on your iPhone or iPad."],
    leaves: ["Only when you share a Daily Hand result card. You decide where it goes. The card does not reveal the hand."],
    del: ["Under Profile, open Settings and choose “Reset All Progress” to erase your games, figures and Daily Hands. Deleting the app removes everything stored in it. Copies in your device backup are not affected."],
  }),
};

export const support: Record<string, LegalCopy> = {
  en: supportDoc("en", { app,
    intro: `Write to ${MAIL}. Please include your iPhone or iPad model, the iOS version, the Pegcraft version and what happened. For a scoring question, add the cards, the starter and whose crib it was.`,
    topics: [
      { h: "A score looks wrong to me", p: ["In the crib, a flush counts only if all five cards share a suit. In the hand, four cards are enough. If the count still looks wrong, email us the four cards and the starter."] },
      { h: "How the coach works out a discard", p: ["It scores the four cards you keep against all 46 cards that could be cut, then adds the average crib value of the two you lay away, or subtracts it when the crib is your opponent’s. The guide explains it with an example: https://enciworks.top/pegcraft/cribbage-discard-guide/"] },
      { h: "Checking the shuffle", p: ["Under Profile, open “Fair Shuffle Inspector” to see the seed a game was dealt from."] },
      { h: "Daily limit reached", p: ["The free version includes three full discard analyses and five Muggins hands a day. Discard Lab uses the same three analyses. Games against the Club opponent are unlimited."] },
    ],
    restore: { where: "Profile, then Settings,", label: "Restore Purchases", paid },
    newDevice: ["Use “Restore Purchases” on the new device. Games and statistics move only with a device backup, because we do not have a copy."],
    del: ["“Reset All Progress” under Profile, Settings erases games, figures and Daily Hands. Your purchase is not affected."],
  }),
};
