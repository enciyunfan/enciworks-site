import { MAIL, privacyDoc, supportDoc } from "./legal-common";
import type { LegalCopy, ProductCopy } from "./types";

const app = "HoopProof";

export const product: Record<string, ProductCopy> = {
  en: {
    title: "Embroidery hoop check and thread change timer — HoopProof",
    description: "See whether a machine embroidery design fits your hoop, to the tenth of a millimeter. Then watch a countdown to the next thread change while the machine runs.",
    h1: "Know when your embroidery machine needs the next thread",
    lead: "HoopProof checks that a design fits your hoop before you start. While the machine stitches, it counts down to the next thread change and tells you which color comes next.",
    heroAlt: "HoopProof on iPhone: a flower partly stitched, and below it on a pink band “Next thread change in about 9:38”, color 3 of 7, with Blush as the next thread.",
    demoNote: "Screens show a sample design. The timer is sped up for the demo.",
    pricing: "Free for hoop checks, recipe cards and your first 3 timed runs. Unlimited timing is a one-time purchase.",
    features: [
      { title: "Does it fit? Get the answer in millimeters", text: "Open a design and HoopProof measures it against 4×4, 5×7, 6×10 and 8×12 hoops, or a hoop you add yourself. If it is too wide, you see where it goes over and which of your hoops would work.", alt: "The hoop check on iPad: a flower design in a 4×4 hoop is too wide by 1.6 mm. Beside it are the other hoops with the space they leave, and the thread order with seven colors." },
      { title: "It learns the pace of your machine", text: "Tap “It stopped” when the machine stops for a thread change. HoopProof compares that with its estimate and adjusts the next countdown. You can also see the time on the Lock Screen.", alt: "The timer on iPhone after the estimate has passed: “Should have stopped 7 min ago”, with Blush as the next thread and the button It stopped." },
      { title: "Remember what worked", text: "Keep a recipe card for a finished piece with its fabric, stabilizer, needle and a photo. Print it, save it as a PDF, or stitch the design again from the card.", alt: "A recipe card named Jacket back: cotton twill, medium cut-away stabilizer and a 75/11 embroidery needle, with the button Stitch it again." },
    ],
    compat: {
      title: "Designs and hoops",
      intro: "HoopProof works from the design file, so it does not matter which brand of machine you own.",
      head: ["What", "In HoopProof"],
      rows: [
        ["DST", "", "Supported"],
        ["PES, JEF, EXP", "", "Still being tested"],
        ["VP3", "", "Not supported"],
        ["ZIP downloads", "", "Opened directly, with the designs sorted by hoop"],
        ["No file at hand", "", "Type in the colors and stitch counts"],
        ["Hoops", "", "4×4, 5×7, 6×10, 8×12 and your own sizes"],
      ],
    },
    priceTitle: "What is free, what you pay for",
    priceIntro: "Unlimited timing is a one-time purchase. There is no subscription. The price will be shown in the App Store.",
    freeTitle: "Free",
    free: ["The hoop check for every design", "Recipe cards with photos, printing and PDF", "Your first 3 finished timed runs"],
    paidTitle: "Unlimited timing",
    paid: ["Countdowns and alerts for every run", "The countdown on the Lock Screen", "Several machines at once, and several pieces per run"],
    priceNote: "Prices differ by country, and the App Store price applies. Family Sharing is not available.",
    limitsTitle: "What HoopProof does not do",
    limits: [
      "It is not connected to your machine. Every time is an estimate based on the stitch count and the stops you tap.",
      "It cannot tell when a thread breaks or the bobbin runs out. Stay near the machine while it runs.",
      "It reads DST files. PES, JEF and EXP are still being tested, and VP3 is not supported.",
      "It does not turn photos into embroidery, and it does not edit or convert designs.",
    ],
    privacyTitle: "Privacy",
    privacy: "HoopProof sends no data to us. Your designs, photos and recipe cards stay on your device until you print or share something yourself.",
    faqTitle: "Questions",
    faq: [
      { q: "Does it work with my embroidery machine?", a: "It does not connect to the machine, so the brand does not matter. What matters is the design file: DST works, while PES, JEF and EXP are still being tested." },
      { q: "How accurate is the countdown?", a: "The first one is an estimate from the stitch count and speed. It gets closer when you tap “It stopped” at each thread change. Pauses, thread breaks and slower stitching still shift it." },
      { q: "How will I be told about the next change?", a: "With a notification, and with the countdown on the Lock Screen. On iOS 26.1 or later you can choose an alarm instead." },
      { q: "Do I need an account or the Internet?", a: "No account. The Internet is needed only to download the app and to buy unlimited timing." },
    ],
    disclaimer: "DST, PES, JEF, EXP and VP3 are names of embroidery file formats and are used only to describe compatibility. HoopProof is an independent app and is not affiliated with any maker of embroidery machines.",
  },
};

export const privacy: Record<string, LegalCopy> = {
  en: privacyDoc("en", { app, paid: "unlimited timing", dated: false,
    onDevice: ["Your designs, hoops, machines, timed runs, recipe cards, photos and settings are stored only on your iPhone or iPad. Photos on recipe cards are saved in a smaller size and without their location."],
    permissions: [{ h: "Permissions", p: ["HoopProof asks for a permission only when you use the feature that needs it."],
      ul: ["Notifications: to tell you about the next thread change.", "Alarms, on iOS 26.1 or later: if you choose an alarm instead of a notification.", "Camera: only to take a photo for a recipe card.", "Live Activities: to show the countdown on the Lock Screen. You can turn them off in the iOS settings."],
      after: ["Photos you pick from your library come through Apple’s photo picker. HoopProof has no access to the rest of the library."] }],
    leaves: ["When you print or share a recipe card.", "When you choose to share your timing results. They contain the machine model, speed, stitch counts and times. They do not contain file names, designs or dates."],
    del: ["Deleting a design removes the copy kept in HoopProof and its recipe cards. Your original file is not touched. Deleting the app removes everything stored in it. Copies in your device backup are not affected."],
  }),
};

export const support: Record<string, LegalCopy> = {
  en: supportDoc("en", { app,
    intro: `Write to ${MAIL}. Please include your iPhone or iPad model, the iOS version, the HoopProof version, what happened and, if it is about a design, the file format.`,
    topics: [
      { h: "A design does not open", p: ["HoopProof reads DST files. PES, JEF and EXP are still being tested, so some of them may not open or may show the wrong colors. VP3 is not supported. If your design came as a ZIP file, you can open the ZIP itself."] },
      { h: "The colors are not the ones I see on my machine", p: ["DST files contain the stops but no thread colors. Change the colors in the thread order, and HoopProof uses them in the countdown."] },
      { h: "The countdown is too fast or too slow", p: ["Tap “It stopped” at the moment the machine stops for a thread change. HoopProof uses the difference to adjust the next countdown. If the machine is waiting for another reason, enter it as a pause."] },
      { h: "I get no alert", p: ["Check in the iOS settings that HoopProof may send notifications. A Focus can silence them unless time-sensitive notifications are allowed."] },
      { h: "My hoop is not in the list", p: ["Tap “Add a hoop” and enter the area your machine can stitch. It is often smaller than the hoop’s name suggests, so check the manual."] },
    ],
    restore: { where: "“Machines and alerts” from the gear button", label: "Restore purchase", paid: "Unlimited timing", family: false },
    newDevice: ["Use “Restore purchase” on the new device. Designs, runs and recipe cards move only with a device backup, because we do not have a copy."],
    del: ["Deleting a design also deletes its recipe cards. Print or share any card you want to keep first. Deleting the app deletes everything stored in it."],
  }),
};
