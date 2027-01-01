import { MAIL, supportDoc } from "./legal-common";
import type { LegalCopy, ProductCopy } from "./types";

const apple = "https://www.apple.com/legal/privacy/";
const refund = "https://reportaproblem.apple.com";

export const product: Record<string, ProductCopy> = {
  ja: {
    title: "おとマス — 音と位置を比べて、もう一度聴けるDual N-Back",
    description: "光ったマスと鳴った音を数拍前と比べる、ひとり用の記憶ゲーム。押しのがした拍を選び、比べる相手の拍と聴き比べられます。",
    h1: "5拍目、音も同じだった？",
    lead: "光った場所は覚えていた。音はどうだった？ おとマスなら、「3拍目」と「5拍目」を押して聴き比べられます。どちらも「弦」だったとわかったら、同じ並びでもう一度。",
    heroAlt: "「5拍目、音も同じでした」の下で、3拍目と5拍目の「弦」が黄色い線で結ばれています。",
    demoNote: "画面はルールの練習とプレイの例です。",
    pricing: "一度の有料ダウンロードで、すべて遊べます。アプリ内課金はありません。",
    features: [
      { title: "光るマスは一つ。聴こえる音も一つ。", text: "まずは1つ前の拍と比べます。場所が同じなら「位置」、音が同じなら「音」。両方同じなら両方押します。どちらも違うときは、そのまま次の拍へ。", alt: "iPadの九つのマスのうち右上が光り、その下に「位置」と「音」のキーが並ぶ画面。" },
      { title: "いくつ前と比べる？", text: "練習を終えたら、1つ前から3つ前まで選べます。テンポは「ゆっくり」「ふつう」「はやい」の3段階。まずは同じ速さで、比べる間隔だけを変えてみてください。", alt: "ホーム画面で「2つ前」を選択し、黄色の「はじめる」ボタンが見えています。" },
      { title: "最初の数拍は覚えるだけ", text: "2つ前と比べるなら、最初の2拍は押さずに見て、聴きます。通常の一局では、そのあと12拍に答えます。ふりかえりでは位置と音の結果を別々に確かめられます。", alt: "中央のマスが緑色に光り、「まず1拍、おぼえる」と表示された練習画面。" },
    ],
    priceTitle: "ダウンロードに含まれるもの", priceIntro: "おとマスは有料の買い切りゲームです。",
    freeTitle: "購入後に遊べる内容", free: ["五つの音の試聴とルールの練習", "1〜3つ前との比較と3段階のテンポ", "拍ごとの再生と同じ並びでの再挑戦"],
    priceNote: "価格はApp Storeでご確認ください。広告、サブスクリプション、アプリ内課金はありません。",
    limitsTitle: "遊ぶ前に",
    limits: ["音を聴いて遊びます。Bluetoothの遅れは機器によって異なります。", "次にアプリを開いてふりかえられるのは、最後に保存できた一局です。", "ひとり用のオフラインゲームです。画面は日本語です。"],
    privacyTitle: "端末の中で鳴る音", privacy: "五つの音は端末で合成します。マイクは使いません。プレイの記録や設定が開発者に送られることはありません。",
    faqTitle: "よくある質問",
    faq: [
      { q: "Dual N-Backとは？", a: "いまの位置と音を、それぞれN拍前のものと比べるゲームです。Nが2なら、5拍目に比べる相手は3拍目です。" },
      { q: "聴き直すと結果は変わりますか？", a: "再生だけでは結果は変わりません。「同じ並び」を選ぶと、新しい一局として挑戦できます。" },
      { q: "地下鉄でも遊べますか？", a: "ダウンロード後は通信なしで遊べます。周りに音を出したくないときは、先にイヤホンを接続してください。" },
    ],
  },
  en: {
    title: "OtoMasu — A Dual N-Back game with beat-by-beat replay",
    description: "Match a lit square and a sound to an earlier beat. Replay just the pair you missed, then try the same sequence again in this offline game for one player.",
    h1: "Did beat five sound the same, too?",
    lead: "You caught the matching square. What about the sound? Tap beat three, then beat five. Hear the plucked string on both, then try that sequence again.",
    heroAlt: "In the review, a yellow line joins the string sounds on beats three and five. Buttons replay either beat or the sequence from three to five.",
    demoNote: "The screens show examples from the tutorial and game. The interface is in Japanese.",
    pricing: "One paid download includes the full game. There are no in-app purchases.",
    features: [
      { title: "One square and one sound per beat", text: "Start by comparing each beat with the one before it. Press “位置” for a matching square and “音” for a matching sound. Press both if both match. If neither matches, wait.", alt: "The top right square glows on an iPad above the two buttons for position and sound." },
      { title: "How far back?", text: "Finish the tutorial to choose one, two or three beats back. There are three speeds. Try keeping the tempo steady while changing how far back you look.", alt: "The home screen with two beats back selected above the yellow start button." },
      { title: "Watch and listen before you tap", text: "For 2-back, let the first two beats pass. A regular round then gives you 12 beats to answer. See separate results for positions and sounds when the round ends.", alt: "The centre square lights up during the first beat of a practice round, before the player starts answering." },
    ],
    priceTitle: "What the download includes", priceIntro: "Pay once for the complete game.",
    freeTitle: "Included in the purchase", free: ["Five sounds to preview and a guided introduction", "1-back, 2-back and 3-back at three speeds", "Beat-by-beat replay and another go at the same sequence"],
    priceNote: "See the App Store for the local price. No ads, subscriptions or in-app purchases.",
    limitsTitle: "Before you play",
    limits: ["You need to hear the sounds to play. Bluetooth delay varies by device.", "Only the last successfully saved complete round is available for review after relaunch.", "This is an offline game for one player. The interface is in Japanese."],
    privacyTitle: "Sound stays local", privacy: "OtoMasu generates the five sounds on your device. It never uses the microphone or sends your settings or results to the developer.",
    faqTitle: "Questions",
    faq: [
      { q: "What is Dual N-Back?", a: "Compare the current square and sound independently with the ones N beats ago. In 2-back, you compare beat five with beat three." },
      { q: "Does replay change the result?", a: "Listening again leaves the result unchanged. Tap “同じ並び” to start a new attempt at the same sequence." },
      { q: "Can I play without a connection?", a: "Yes. Once the game is installed, it works offline. Connect earphones first if you want to keep the sounds to yourself." },
    ],
  },
};

export const privacy: Record<string, LegalCopy> = {
  ja: {
    title: "おとマス プライバシーポリシー", meta: "最終更新日：{updated}",
    intro: "おとマスはプレイ中のデータを開発者に送信しません。アカウント登録、広告、利用状況の分析、トラッキング、第三者のSDKはありません。",
    blocks: [
      { h: "端末内の記録", p: ["最後に保存できた一局の日時、位置と音の並び、キーを押した時点、遊び方の設定を端末に保存します。読み込めない記録は端末内に別に残る場合があります。端末の設定によってはバックアップにも含まれます。"] },
      { h: "音について", p: ["音は端末内で合成します。マイクを使わず、周囲の音や声を録音しません。端末の傾きは画面の演出にだけ使い、保存も送信もしません。"] },
      { h: "購入とダウンロード", p: [`有料ダウンロードの手続きはAppleが行います。アプリ内課金はなく、アプリが支払い情報を受け取ることはありません。Appleのプライバシーポリシーは ${apple} をご覧ください。`] },
      { h: "データを削除するには", p: ["端末の設定で「Appを削除」を選ぶと記録と設定が消えます。「Appを取り除く」ではデータが残ります。バックアップは別に管理してください。"] },
      { h: "お問い合わせと変更", p: [`Enci Wang（${MAIL}）へのメールはGoogleのGmailで受け取り、アドレスと本文は返信のために使います。削除をご希望の場合はご連絡ください。データの取り扱いを変更する場合は、このページを更新します。`] },
    ],
  },
  en: {
    title: "OtoMasu Privacy Policy", meta: "Last updated {updated}.",
    intro: "OtoMasu sends no gameplay data to the developer. There are no accounts, ads, analytics, tracking or third-party SDKs.",
    blocks: [
      { h: "On your device", p: ["The game keeps your preferences and the last successfully saved complete round, including its date, sequence of squares and sounds, and button timings. An unreadable file may be set aside locally. Device backups may include this data."] },
      { h: "Sound", p: ["The device generates the sounds. The game never uses the microphone or records your voice or surroundings. Device tilt is used only for visual effects. Tilt readings are neither saved nor sent anywhere."] },
      { h: "Purchasing the game", p: [`Apple handles payment for the download. OtoMasu has no in-app purchases and does not receive your payment details. See Apple’s privacy policy at ${apple}`] },
      { h: "Removing data", p: ["Choose Delete App in device settings to remove local rounds and preferences. Offloading keeps the data. Manage device backups separately."] },
      { h: "Contact and updates", p: [`Enci Wang receives support requests at ${MAIL} through Google’s Gmail. Your email address and message are used to reply. You can ask to have the conversation deleted. Changes to data handling will be reflected on this page.`] },
    ],
  },
};

export const support: Record<string, LegalCopy> = {
  ja: supportDoc("ja", { app: "おとマス",
    intro: `お問い合わせは ${MAIL} へ。端末名、OSとアプリのバージョン、音の出力先、どの場面で起きたかをお知らせください。`,
    topics: [
      { h: "音が出ない、または遅れる", p: ["音量を小さめにしてから出力先を選び、「五つの音」でマスを押して試します。「スピーカー」はサイレントモードでも鳴ります。イヤホンを使うときは先に接続してください。Bluetoothで遅れが気になるときは、有線かスピーカーでもお試しください。"] },
      { h: "電話やイヤホンの切断で止まった", p: ["途中の拍は数えません。終わった拍があればそこまでを確認し、出力先を確かめてから「最初から」で遊び直してください。"] },
      { h: "ルールをもう一度試したい", p: ["ホーム右上の「設定とふりかえり」で「ルールを試す」を選びます。練習は1つ前から始まり、続いて2つ前に進みます。"] },
      { h: "前回の結果が見つからない", p: ["ホーム右上の「前回をふりかえる」で、最後に保存できた一局を確認します。保存に失敗した場合は、アプリを閉じずに空き容量を確かめ、「もう一度保存」を押してください。"] },
      { h: "返金", p: [`購入と返金はAppleが扱います。返金の申請は ${refund} から行えます。`] },
    ],
    newDevice: ["購入時と同じApple AccountでApp Storeを開き、購入済みのアプリからおとマスを再ダウンロードします。再ダウンロードだけでは前回の記録や設定は移りません。"],
    del: ["端末の設定で「Appを削除」を選ぶと、前回の記録と設定を消せます。"],
  }),
  en: supportDoc("en", { app: "OtoMasu",
    intro: `Email ${MAIL} with your device model, OS and app versions, audio output and the point at which the problem occurred.`,
    topics: [
      { h: "No sound or delayed sound", p: ["Start at low volume, choose an output and tap the squares on “五つの音” to listen. The speaker plays even in Silent mode. Connect earphones before choosing “イヤホン”. If Bluetooth feels late, try wired earphones or the speaker."] },
      { h: "A call or an earphone disconnection stopped the game", p: ["An unfinished beat does not count. Review any completed beats, check the output and choose “最初から” to start again."] },
      { h: "Repeat the tutorial", p: ["Open the top right menu on the home screen and choose “ルールを試す”. Start with one beat back, then move on to two."] },
      { h: "Find the last round", p: ["Choose “前回をふりかえる” from the home menu for the last saved round. If saving failed, keep the app open, check available storage and tap “もう一度保存”."] },
      { h: "Refunds", p: [`Apple handles billing and refunds. To request a refund, visit ${refund}`] },
    ],
    newDevice: ["Sign in to the App Store with the Apple Account used for the purchase and download OtoMasu again from your purchased apps. Downloading alone does not transfer your round or preferences."],
    del: ["Use Delete App in device settings to remove your round and preferences."],
  }),
};
