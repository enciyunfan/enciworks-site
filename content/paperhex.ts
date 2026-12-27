import { MAIL, privacyDoc, supportDoc } from "./legal-common";
import type { LegalCopy, ProductCopy } from "./types";

const app = "PaperHex";

export const product: Record<string, ProductCopy> = {
  en: {
    title: "EPP hexagon quilt planner with papers and yardage — PaperHex",
    description: "Drag out a hexie quilt, see how many papers and yards of fabric it needs, print the papers true to size and keep track of every flower you sew.",
    h1: "Plan a hexagon quilt and always know which flower is next",
    lead: "PaperHex is for English paper piecing. Drag a corner to size the quilt, see how many papers and how much fabric it takes, then tick off the flowers as you sew them.",
    heroAlt: "PaperHex on iPhone: a flower garden quilt, 50½ by 61½ inches, with 1,224 hexies in 102 flowers. A yellow handle in the corner changes its size, and fabrics are lined up below.",
    demoNote: "Screens show an example quilt.",
    pricing: "Free for quilts of up to 120 hexies. The full version is a one-time purchase.",
    features: [
      { title: "What to buy and how to cut it", text: "For every fabric you see the yards, the number of strips and how wide to cut them. Set the usable width of your cloth and how much to fold over. Later, switch to what is still left to sew.", alt: "The cutting list on iPad: strips 2¼ inches wide, a usable width of 42 inches, and yards and strips for nine fabrics, starting with 2 yards of muslin." },
      { title: "Pick up your basket and carry on", text: "PaperHex shows the next flower with its center, petals and path pieces. Mark it as made, join a few to the quilt, and see how many papers are free again.", alt: "Flower 49 of 102 on iPhone, with one butter yellow center, six bluebird posy petals and five muslin path pieces. 128 papers are in use and 484 are free." },
      { title: "Print fewer papers than hexies", text: "Papers come out as you sew and can be used again. PaperHex works out how many you need at once and prints them on Letter or A4. A test page shows whether your printer keeps the size.", alt: "The papers screen: 612 papers for 1,224 hexies when each paper is used twice, a printer check, and 30 sheets with 21 papers on each." },
    ],
    priceTitle: "What is free, what the full version adds",
    priceIntro: "The full version is a one-time purchase. There is no subscription. The price will be shown in the App Store.",
    freeTitle: "Free",
    free: ["Papers for any quilt, with the printer check", "Everything for quilts of up to 120 hexies", "One large quilt with all design tools, its first 10 flowers and the cutting list for its first fabric"],
    paidTitle: "Full version",
    paid: ["Every flower counted, in quilts of any size", "The cutting list for every fabric", "A printed layout map with numbered flowers", "As many large quilts as you like"],
    priceNote: "Prices differ by country, and the App Store price applies. Family Sharing is not available.",
    limitsTitle: "What PaperHex does not do",
    limits: [
      "It plans hexagons only, no diamonds, jewels or other shapes.",
      "Fabric amounts include nothing extra for matching prints, cutting mistakes or shrinking.",
      "Once you have sewn flowers, the hexie size and the layout can no longer be changed.",
      "Quilts do not sync between devices. You move them with a backup file.",
    ],
    privacyTitle: "Privacy",
    privacy: "PaperHex sends no data to us and asks for no permissions. Your quilts and fabric photos stay on your device until you print or share something yourself.",
    faqTitle: "Questions",
    faq: [
      { q: "Can I use my own fabrics?", a: "Yes. Pick a photo of the fabric and say how many inches of cloth it shows. The print then appears at its true size on the quilt." },
      { q: "I am already halfway through a quilt. Can I still use it?", a: "Yes. Set up the quilt, then slide a finger over the flowers you have already sewn." },
      { q: "How does the printer check work?", a: "It prints one page that you compare with a bank card, which has the same size everywhere. The card is only a ruler, and the app never asks for its number." },
      { q: "Inches or centimeters?", a: "Both. Papers print on Letter or A4." },
      { q: "Does it work offline?", a: "Yes. The Internet is needed only for the download and the purchase." },
    ],
  },
};

export const privacy: Record<string, LegalCopy> = {
  en: privacyDoc("en", { app, paid: "the full version", dated: false,
    onDevice: ["Your quilts, your progress, your fabric photos and your settings are stored only on your iPhone or iPad."],
    permissions: [{ h: "Permissions", p: ["PaperHex does not ask for any system permissions. Fabric photos come through Apple’s photo picker, so the app sees only the pictures you choose."] }],
    leaves: ["Only when you print, share a picture of a quilt or share a backup file. You decide where it goes. A backup contains the quilt and the fabric photos used in it."],
    del: ["Touch and hold a quilt in the list and choose “Delete”. Deleting the app removes everything stored in it. Backup files you shared and copies in your device backup are not affected."],
  }),
};

export const support: Record<string, LegalCopy> = {
  en: supportDoc("en", { app,
    intro: `Write to ${MAIL}. Please include your iPhone or iPad model, the iOS version, the PaperHex version and what happened. For printing problems, add the printer model and the paper size.`,
    topics: [
      { h: "The printed papers have the wrong size", p: ["Run the printer check on the Papers screen first. Print at 100 percent and turn off any setting that fits the page to the paper. Make sure that the paper size in the app matches the paper in the printer."] },
      { h: "Why are there fewer papers than hexies?", p: ["A paper comes out once all six of its sides are sewn, and then it can be used again. You can set how often you use each paper."] },
      { h: "I cannot change the hexie size", p: ["Once flowers are marked as sewn, the hexie size and the layout stay as they are, so the plan keeps matching your real quilt. Start a new quilt to try another size."] },
      { h: "Keep a copy of a quilt", p: ["Touch and hold the quilt in the list and share a backup. “Open a backup” brings it back."] },
      { h: "What is free", p: ["Papers and the printer check are free for any quilt, and so is everything for quilts of up to 120 hexies. You can also design one large quilt, with its first 10 flowers and the cutting list for its first fabric."] },
    ],
    restore: { where: "the quilts button, then the … menu and “Full version”", label: "Restore purchase", paid: "The full version", family: false },
    newDevice: ["Use “Restore purchase” on the new device. Quilts move with a device backup, or you can share a backup file of each quilt and open it on the new device."],
    del: ["Touch and hold a quilt in the list and choose “Delete”. Deleting the app deletes all quilts, so share a backup of any you want to keep first."],
  }),
};
