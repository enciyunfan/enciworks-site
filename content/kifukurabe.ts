import { MAIL, privacyDoc, supportDoc } from "./legal-common";
import type { LegalCopy, ProductCopy } from "./types";

const ja = "棋譜くらべ帳", en = "KifuKurabe";

export const product: Record<string, ProductCopy> = {
  ja: {
    title: "将棋の棋譜を2つ並べて、変化と講評を比べる — 棋譜くらべ帳",
    description: "自分の棋譜と先生から返ってきた棋譜を読み込み、指し手や評の違いを盤上で確認。気づいたことを局面ごとに書き留め、必要な手順を選んで書き出せます。",
    h1: "先生が足した一手は、どこだろう。",
    lead: "自分の棋譜と、講評の入った棋譜を一冊に。「次のちがいへ」を押すと、先生が変化を加えた局面や、評が増えた手に移ります。",
    heroAlt: "見本の一局の5手目。青い矢印が本譜の２五歩、赤い点線が先生の示した７八金を指しています。",
    demoNote: "画面にはアプリ用に作成した棋譜を使っています。",
    pricing: "見本のほかに一冊無料。複数の帳面を残したいときだけ、一度の購入で増やせます。",
    features: [
      { title: "２五歩と７八金、その先を並べる", text: "5手目に歩を伸ばすか、先に金を上がるか。見本では、別々の手順が7手目で同じ形になります。広い画面では二つの盤を並べ、左右を別々に進められます。", alt: "iPadの二つの盤と、5手目の分かれ道や14手目の講評などを示す一覧。" },
      { title: "最初の一手から違っても", text: "二つの本譜を青のAと赤のBで区別します。気になる局面で「この局面にメモを書く」を押せば、自分の考えを元の評と分けて残せます。", alt: "初手の候補を一枚の盤に重ねた画面。Aの７六歩とBの２六歩が別の色で示されています。" },
      { title: "渡す前に、評と名前を確かめる", text: "Aだけ、Bだけ、または両方を選んで、.kifuに書き出せます。自分のメモや対局者名を入れるか決めて、本文を確認してから共有します。", alt: "「書き出す」で両方の棋譜を選び、対局の情報がAから入ることを確認している画面。" },
    ],
    priceTitle: "一冊でできること", priceIntro: "見本の一局は冊数に含まれません。自分の一冊を削除すれば、別の一冊を無料で作れます。",
    freeTitle: "無料", free: ["一冊に最大2つの棋譜を取り込み、変化と評を比較", "局面ごとのメモ、保存の記録、書き出し", "もとの棋譜の取り出し"],
    paidTitle: "一度の購入", paid: ["複数の帳面を同時に保存し、対局ごとに整理"],
    priceNote: "サブスクリプションはありません。価格はApp Storeでご確認ください。ファミリー共有の対象外です。",
    limitsTitle: "読み込む前に",
    limits: ["平手の初形から始まるKIF形式のうち、対応する書き方に限ります。文字コードはUTF-8またはShift-JIS（CP932）です。", "棋力の判定、最善手の提案、勝敗の裁定は行いません。", "一度に比べられるのは2つまでです。画面は日本語です。"],
    privacyTitle: "棋譜とメモの保存先", privacy: "取り込んだ棋譜のコピーとメモは端末内に保存します。開発者に棋譜が送られることはありません。",
    faqTitle: "よくある質問",
    faq: [
      { q: "手元に棋譜がなくても試せますか？", a: "はい。「見本の一局」を開き、5手目の分かれ道や14手目の評を見比べてください。" },
      { q: "同じ手順で、評だけ違うときも使えますか？", a: "はい。本譜の指し手が同じでも、評や変化、終わり方の記録の違いを確認できます。" },
      { q: "書き出すと元のファイルが変わりますか？", a: "元のファイルは編集しません。書き出し先では別の名前で保存してください。" },
    ],
  },
  en: {
    title: "Compare two shogi game records and their comments — KifuKurabe",
    description: "Compare your KIF file with a teacher’s annotated copy. Step through shogi variations on two boards, add a note to a position and export the lines you select.",
    h1: "Where did your teacher add a move?",
    lead: "Put your game and the annotated copy in one workbook. Tap “次のちがいへ” to jump to the next change, even if all your teacher added was a comment.",
    heroAlt: "At move 5 of the sample game, a blue arrow shows the pawn advancing to 2e and a dashed red arrow shows the gold moving to 7h.",
    demoNote: "The screens use shogi records created for the app. The interface is in Japanese.",
    pricing: "Keep one workbook free in addition to the sample. A one-time purchase lets you keep more.",
    features: [
      { title: "Two moves, one position", text: "Push the pawn or bring up the gold first? In the sample, the lines split on move 5 and reach the same position on move 7. On a wide screen, advance each board independently to see how they meet.", alt: "Two shogi boards on iPad beside a list of differences, including the variation on move 5 and the comments on move 14." },
      { title: "Follow each line from the start", text: "Even if the first moves differ, blue A and red B mark which record each move came from. Attach a note to the position without changing the original comments.", alt: "A single board shows the opening moves P-7f and P-2f in different colours, with a field for a note." },
      { title: "Choose what to share", text: "Export A, B or both as a .kifu file. Choose whether to include your notes and player names, then read the preview before you send it.", alt: "Export preview with both records selected and game details taken from A." },
    ],
    priceTitle: "What fits in one workbook", priceIntro: "The sample is separate. Delete your own workbook and you can start a different one for free.",
    freeTitle: "Free", free: ["Compare variations and comments from up to two files in one workbook", "Add notes, revisit saved versions and export", "Retrieve the original files"],
    paidTitle: "One-time purchase", paid: ["Keep multiple workbooks at once, one for each game"],
    priceNote: "No subscription. The App Store shows the local price. Family Sharing is not available for this purchase.",
    limitsTitle: "Before you import",
    limits: ["The reader supports a subset of KIF notation starting from the standard even position. Use UTF-8 or Shift-JIS (CP932).", "There is no engine evaluation, best-move advice or adjudication.", "Compare up to two records at a time. The interface is in Japanese."],
    privacyTitle: "Your game records", privacy: "Copies of your files and notes stay on the device. The app sends no game records to the developer.",
    faqTitle: "Questions",
    faq: [
      { q: "Can I try it without my own files?", a: "Yes. Open “見本の一局” to compare a variation at move 5 and comments at move 14." },
      { q: "What if the main lines match?", a: "You can still find differences in comments, variations and recorded endings." },
      { q: "Does exporting change the source file?", a: "The app works on a copy. Choose a different name when saving your export." },
    ],
  },
};

export const privacy: Record<string, LegalCopy> = {
  ja: privacyDoc("ja", { app: ja, dated: false, paid: "複数の帳面を使う機能",
    onDevice: ["取り込んだ棋譜の原本のコピー、ファイル名、対局者名、評、メモ、保存の記録、設定を端末内に保存します。共有メニューで受け取った棋譜は、このアプリと共有機能が端末内で共用する受け取り場所に入ります。"],
    permissions: [{ h: "ファイルの読み込み", p: ["選んだファイル、貼り付けたテキスト、共有操作で渡した棋譜を読み込みます。"] }],
    leaves: ["書き出しや原本の取り出しで選んだ保存先や共有相手に、選択した内容が渡ります。対局者名を外しても、評やメモの本文に名前が残る場合があります。"],
    del: ["帳面のメニューで「この帳面を削除」を選ぶと、その帳面に保存した棋譜、メモ、保存の記録が消えます。未使用の受け取りは「手放す」で消せます。元のファイル、外部に保存したコピー、端末のバックアップは別に管理してください。"],
  }),
  en: privacyDoc("en", { app: en, dated: false, paid: "multiple workbooks",
    onDevice: ["The device stores copies of imported game records, file names, player names, comments, notes, saved revisions and settings. The share extension passes files to the app through an inbox on the same device."],
    permissions: [{ h: "File access", p: ["The app reads the files you choose, text you paste and game records you send to it through the share sheet."] }],
    leaves: ["Your chosen destination receives the file when you share an export or retrieve an original. Names may still appear in comments or notes even if you omit player names from the header."],
    del: ["“この帳面を削除” removes the workbook, its imported copies, notes and revisions. Use “手放す” for an unused item in the inbox. Manage source files, copies you saved elsewhere and device backups separately."],
  }),
};

export const support: Record<string, LegalCopy> = {
  ja: supportDoc("ja", { app: ja,
    intro: `お問い合わせは ${MAIL} へ。端末名、OSとアプリのバージョン、操作手順をお知らせください。棋譜の全文や対局者名は送らず、必要な場合だけ、個人情報を除いた短い例を添えてください。`,
    topics: [
      { h: "棋譜を読み込めない", p: ["平手の初形から始まる.kifまたは.kifuを選び、文字コードがUTF-8かShift-JIS（CP932）かをご確認ください。行番号が出た場合は、手数の抜けや変化の開始位置も確認します。独自の書式や駒落ちには対応していません。"] },
      { h: "共有した棋譜が見つからない", p: ["アプリを開き「受け取った棋譜」を確認してください。うまくいかないときはファイルを端末に保存し、アプリ内で選び直してください。"] },
      { h: "前の状態や原本に戻りたい", p: ["帳面右上のメニューで「保存の記録」を開き、「ここへ戻す」を選びます。原本のコピーは「ふたつの棋譜」から「もとの棋譜を取り出す」で保存できます。"] },
      { h: "名前を外して共有したい", p: ["「書き出す」で「対局者名・棋戦も入れる」をオフにします。本文中の名前は残るため、「送る」の前に評やメモもお読みください。"] },
    ],
    restore: { where: "「設定」から「帳面を何冊でも使う」", label: "購入を復元", paid: "複数の帳面", family: false },
    newDevice: ["購入の復元では帳面は移りません。元の端末が使えるうちに必要な棋譜を書き出し、端末のバックアップもご確認ください。"],
    del: ["「この帳面を削除」は取り消せません。保存の記録とメモも消えるので、必要な内容を先に取り出してください。"],
  }),
  en: supportDoc("en", { app: en,
    intro: `Email ${MAIL} with the device model, OS and app versions and the steps you took. Please omit player names and full game records. If needed, include a short anonymised example.`,
    topics: [
      { h: "A record will not open", p: ["Choose a .kif or .kifu file starting from the standard even position in UTF-8 or Shift-JIS (CP932). If you see a line number, check the move numbering and the start of each variation. Handicap starts and custom notation may fail."] },
      { h: "A shared file is missing", p: ["Check “受け取った棋譜” on the home screen. You can also save the file locally and select it from the app."] },
      { h: "Recover a version or an original", p: ["Open the workbook menu, choose “保存の記録” and tap “ここへ戻す” on a saved version. To retrieve an original copy, choose “ふたつの棋譜”, then “もとの棋譜を取り出す”."] },
      { h: "Leave names out of an export", p: ["In “書き出す”, switch off “対局者名・棋戦も入れる”. Check the comments and notes for names before tapping “送る”."] },
    ],
    restore: { where: "“設定” → “帳面を何冊でも使う”", label: "購入を復元", paid: "Multiple workbooks", family: false },
    newDevice: ["Restoring the purchase does not transfer workbooks. Export important records and check your device backup before changing devices."],
    del: ["“この帳面を削除” permanently deletes the workbook, including its notes and revision history. Retrieve what you need first."],
  }),
};
