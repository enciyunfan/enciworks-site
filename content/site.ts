import { developer, otherApps } from "@/lib/data";
import type { Block } from "./types";

const MAIL = "wecwinning@gmail.com";
export const SITE_UPDATED = "2026-12-27";

export const home = {
  title: "Enci Works — iPhone and iPad apps that keep data on your device",
  description: "Apps for iPhone and iPad by independent developer Enci Wang. No accounts, no ads, no tracking, and paid upgrades you buy once.",
  h1: "iPhone and iPad apps that keep your data on your device",
  lead: "Enci Works is where Enci Wang, an independent developer, publishes apps for home energy, track days, card games and crafts. None of them asks for an account, shows ads or tracks you. Paid upgrades are bought once.",
};

export const about: { title: string; description: string; h1: string; blocks: Block[] } = {
  title: "About the developer — Enci Works",
  description: "Enci Works is the website of Enci Wang, an independent developer of iPhone and iPad apps. How the apps are made and how to get in touch.",
  h1: "About Enci Works",
  blocks: [
    { h: "Who makes these apps", p: [`Enci Wang is an independent developer. The App Store lists the same developer under the seller name ${developer.storeSellerName}: ${developer.developerPage}`] },
    { h: "How the apps are built", ul: ["What you do in an app stays on your device unless you choose to share it.", "No account, no advertising and no tracking in any app on this site.", "Paid upgrades are one-time purchases. There are no subscriptions.", "Each app page says what the app cannot do, next to what it can."] },
    { h: "Other apps", p: ["Enci Wang also publishes these apps. They have their own websites and privacy policies, and some of them use AI features, so what this site says about data does not apply to them."],
      ul: otherApps.map((a) => `${a.name}, ${a.site}`) },
    { h: "Contact", p: [`Write to ${MAIL} for support, press or anything else.`] },
  ],
};

export const supportHub: { title: string; description: string; h1: string; lead: string; blocks: Block[] } = {
  title: "App support and refunds — Enci Works",
  description: "Get help with an app from Enci Works, restore a purchase or request a refund from Apple.",
  h1: "Support",
  lead: `Write to ${MAIL} with the app name, your device model, the iOS version, the app version and what happened.`,
  blocks: [
    { h: "Restore a purchase", p: ["Every app with a paid upgrade has a button to restore it. The support page of the app says where to find it. Use the Apple Account you bought the upgrade with."] },
    { h: "Refunds", p: ["Apple handles billing and refunds. Request one at https://reportaproblem.apple.com. We cannot issue refunds ourselves."] },
  ],
};

export const sitePrivacy: { title: string; description: string; h1: string; intro: string; blocks: Block[] } = {
  title: "Website privacy — Enci Works",
  description: "How enciworks.top handles visitor data: no cookies, no analytics, no third-party content. Links to the privacy policy of each app.",
  h1: "Website privacy",
  intro: "This page covers enciworks.top. Each app has its own privacy policy, listed below.",
  blocks: [
    { h: "What this site does not do", p: ["This site sets no cookies and uses no analytics, advertising or embedded third-party content."] },
    { h: "Hosting", p: ["The site is hosted on GitHub Pages. GitHub logs visitors’ IP addresses for security purposes, whether or not you are signed in to GitHub. See GitHub’s privacy statement: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"] },
    { h: "If you email us", p: ["We use your address and message only to reply. Email is handled by Google (Gmail). Ask us at any time to delete the conversation."] },
    { h: "Links to other sites", p: ["Links to the App Store and other sites lead to services with their own privacy policies."] },
    { h: "Contact", p: [`Enci Wang, ${MAIL}`] },
  ],
};

export const terms: { title: string; description: string; h1: string; blocks: Block[] } = {
  title: "Terms of use — Enci Works",
  description: "Terms for apps by Enci Wang: Apple’s Standard License Agreement, purchases and refunds through Apple, and use of this website.",
  h1: "Terms of use",
  blocks: [
    { h: "The apps", p: ["Our apps are licensed under Apple’s Standard License Agreement: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/", "Nothing on this page replaces that agreement or limits rights you have under the law where you live."] },
    { h: "Purchases and refunds", p: ["Apps are sold and billed by Apple. Paid upgrades listed on this site are one-time purchases, not subscriptions. Prices shown here may differ from your country’s App Store; the App Store price applies.", "To request a refund, use https://reportaproblem.apple.com. We cannot issue refunds ourselves."] },
    { h: "What the apps are not", ul: ["Wattpane is for information only and is not a billing-grade meter. It does not send safety or outage alerts.", "Keypane depends on the local interface of your Harmony Hub. We cannot promise that the hub will keep offering it.", "SplitLap is for looking back at a session. Its 3D view and theoretical lap are illustrations, not advice on how fast to drive.", "Pegcraft, Jass Coach, Scopa Chiara and Belote Claire are card games without stakes. Their analysis is an estimate, not a promise of winning.", "Amizu checks stitch counts and connections in a chart. It does not predict the size or look of the finished piece.", "Evenhead compares the pitch at the lugs of one drumhead. It does not measure tension.", "HoopProof estimates when the next thread change is due. It is not connected to the embroidery machine and does not watch over it.", "PaperHex calculates papers and fabric from the measurements you enter. The amounts include nothing extra for matching prints, mistakes or shrinking.", "Kimariji Keiko is for practicing alone. Its results are not official karuta records."] },
    { h: "This website", p: ["You may link to and quote these pages. App names, icons, screenshots and text belong to Enci Wang unless stated otherwise."] },
    { h: "Trademarks", p: ["Product names such as Fronius, KOSTAL, go-e, sonnen, Logitech, Harmony, GoPro and AiM belong to their owners. They are used only to describe compatibility. We are not affiliated with or endorsed by these companies.", "Apple, the Apple logo, iPhone, iPad and App Store are trademarks of Apple Inc."] },
    { h: "Contact", p: [`Enci Wang, ${MAIL}`] },
  ],
};
