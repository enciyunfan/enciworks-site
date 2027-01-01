import { MAIL, privacyDoc, supportDoc } from "./legal-common";
import type { LegalCopy, ProductCopy } from "./types";

const app = "OcheRise";

export const product: Record<string, ProductCopy> = {
  en: {
    title: "OcheRise — An offline darts career for iPhone and iPad",
    description: "Play short double-out matches against nine fictional rivals. Revisit a missed checkout, compare the two throws and keep your original result.",
    h1: "One dart left. Can you take out 32?",
    lead: "You started on 62. A single 10 and a single 20 leave you double 16. Drag to aim, hold still and lift as the marker swings back over the wire. Miss it and you can practise that very dart after the match.",
    heroAlt: "The opening match against Tarn at sunset, with the dartboard above the harbour and the Step up button below.",
    demoNote: "The screens show example matches. The players and tournaments are fictional.",
    pricing: "The opening match and practice are free. Full Career is a one-time purchase.",
    features: [
      {
        title: "Three tournaments in one long night",
        text: "Start at the Harbour Open, play under the northern lights at the Northlight Cup and reach the Daybreak Crown at sunrise. Each stop has three opponents. The first player to win two legs takes the match.",
        alt: "The Northlight Cup on iPad. Wren is next in the semi-final, with the tournament ladder below a board lit by the aurora.",
      },
      {
        title: "Take that dart again",
        text: "When a missed finish comes up after the match, your first retry repeats the original sway. Change the timing and compare where both darts landed. Try again with a different sway whenever you like. The match result stands.",
        alt: "Orange and green paths over the board compare the match dart with the retry, showing the score and how far each landed from the target.",
      },
      {
        title: "Choose how your player improves",
        text: "See what each upgrade does on the board before you choose. Steadier narrows the sway, Slower gives you more time to release and Calmer reduces the extra movement in finals and deciding legs.",
        alt: "The Get better screen with Steadier selected beside Slower and Calmer, showing how the sway changes.",
      },
    ],
    priceTitle: "How far can I play for free?",
    priceIntro: "Play the opening match to the end. If Tarn wins, you can enter again for free. If you win, Full Career opens the next round.",
    freeTitle: "Free",
    free: ["The first round of the Harbour Open", "Practice targets and retries of a missed finish from the last match"],
    paidTitle: "Full Career",
    paid: ["The rest of the Harbour Open, the Northlight Cup and the Daybreak Crown", "New seasons against the same nine rivals as they improve"],
    priceNote: "Pay once through the App Store. There is no subscription or Family Sharing for this purchase.",
    limitsTitle: "Before you play",
    limits: [
      "You throw on screen. OcheRise cannot score darts thrown at a physical board.",
      "You play against fictional opponents on your device. There is no online multiplayer.",
      "The app is in English. There is no in-game account or progress sync between devices.",
    ],
    privacyTitle: "Privacy",
    privacy: "Your player name, career and practice results stay on your device. No account, advertising or tracking.",
    faqTitle: "Questions about the game",
    faq: [
      { q: "What counts as a finish?", a: "Reach exactly zero with a double or the inner bull. With 32 left, a single 16 leaves 16. Double 16 wins the leg." },
      { q: "Can a retry change the winner?", a: "No. The retry starts from the missed chance and counts only towards practice. The score and tournament result stay as they were." },
      { q: "Can I play offline?", a: "Yes. Matches and practice work offline. Connect to the internet to download the app, buy Full Career or restore it on another device." },
      { q: "Is there help with aiming?", a: "In Settings, turn on Suggest a finish for a route to a double. With Sound on, Hear your aim plays a rising tone as the marker moves closer to your aim point." },
    ],
  },
};

export const privacy: Record<string, LegalCopy> = {
  en: privacyDoc("en", { app, paid: "Full Career", dated: false,
    onDevice: ["Your optional player name, saved career, match and practice records, flights, settings and unlock status are kept on your device. The game also keeps a previous save to help recover progress if the latest save cannot be read."],
    leaves: ["OcheRise does not upload your play history. Choosing Support or Privacy in Settings opens this website in your browser."],
    del: ["In Settings, choose “Delete career” and confirm to start again. This does not cancel a purchase. Deleting the app removes its local files, including any previous or damaged saves. Existing device backups are separate."],
  }),
};

export const support: Record<string, LegalCopy> = {
  en: supportDoc("en", { app,
    intro: `Email ${MAIL} with your device model, iOS or iPadOS version, the version shown in Settings and what happened. If a score looks wrong, include the starting score and each dart in order.`,
    topics: [
      { h: "How do I throw?", p: ["Tap “Step up”. Drag to aim and hold still until the marker begins to sway. Lift your finger as the marker crosses the target. For an audio cue, turn on Sound and Hear your aim in Settings."] },
      { h: "Why did my score go back up?", p: ["Going below zero, leaving one, or reaching zero without a double or the inner bull is a bust. Your turn ends and the score returns to what it was before your first dart of that turn."] },
      { h: "How do I try a missed finish again?", p: ["On the result screen, tap “Throw it again” when offered. With “Again, new sway” you can practise a different movement. You can also choose “Back to your last match” on the tour screen before starting another match. Practice never changes the tournament result."] },
      { h: "How do I continue a match?", p: ["Tap pause to return to the tour. Choose “Carry on” to resume. If the save cannot be read, keep the app installed. Follow any prompt to retry. If a save failed, check free storage before trying again."] },
      { h: "Where is Full Career?", p: ["Beat Tarn in the opening match, tap “Carry on” and finish choosing your upgrade. Select “Carry on the career” on the tour screen to see the one-time purchase."] },
    ],
    restore: { where: "Settings using the gear on the tour screen", label: "Restore purchase", paid: "Full Career", family: false },
    newDevice: ["Restore Full Career with the same Apple Account. Restoring the purchase does not bring back your scores. To move your progress, use a device backup that includes the app’s data."],
    del: ["In Settings, tap “Delete career” and confirm. This resets your player’s career, including results, titles and flights. Your purchase stays unlocked."],
  }),
};
