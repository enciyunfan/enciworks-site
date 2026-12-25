import { MAIL, privacyDoc, supportDoc } from "./legal-common";
import type { LegalCopy } from "./types";

const app = "Amizu";

export const privacy: Record<string, LegalCopy> = {
  ja: privacyDoc("ja", { app, paid: "買い切り版",
    onDevice: ["編み図、花様帳、設定は、お使いのiPhoneやiPadの中にだけ保存されます。"],
    leaves: ["ご自身で編み図を書き出し、共有、印刷したときだけです。送り先はご自身で選びます。"],
    del: ["編み図は一覧から削除できます。アプリを削除すると、アプリ内の編み図、花様帳、設定もすべて削除されます。書き出したファイルと端末のバックアップは残ります。"],
  }),
  en: privacyDoc("en", { app, paid: "the full version",
    onDevice: ["Your charts, the Pattern Book and your settings are stored only on your iPhone or iPad."],
    leaves: ["Only when you export, share or print a chart. You decide where it goes."],
    del: ["Charts can be deleted from the list. Deleting the app removes all charts, the Pattern Book and settings stored in it. Files you exported and device backups are not affected."],
  }),
};

export const support: Record<string, LegalCopy> = {
  ja: supportDoc("ja", { app,
    intro: `お問い合わせは ${MAIL} まで。端末の機種、iOSのバージョン、Amizuのバージョン、起きたことを書いてお送りください。日本語でどうぞ。`,
    topics: [
      { h: "検査で分かること", p: ["前の段の目がすべて使われているか、同じ目を重ねて使っていないか、段ごとの目数が合っているかを確かめます。つながりが切れた場所は「この場所を見る」で図の上に表示します。編み地の仕上がりや寸法は確かめません。"] },
      { h: "間違えて編集してしまったとき", p: ["「取り消す」で1つずつ戻せます。以前の図に戻すときは、編集画面のメニューから「前の版に戻す」を選びます。"] },
      { h: "無料で使える範囲", p: ["サンプルと、ご自身の編み図1つを使えます。検査と、図が1枚に収まるPDFの書き出しも無料です。買い切り版では編み図の数の制限がなくなり、大きな図の分割書き出しと花様帳が使えます。月額ではありません。"] },
      { h: "編み図の控えを残す", p: ["一覧で編み図を長押しし、「控えを書き出す」を選ぶとファイルに残せます。控えは「ファイルから読み込む」で戻せます。"] },
    ],
    restore: { where: "「設定」", label: "購入を復元", paid: "買い切り版" },
    newDevice: ["「購入を復元」を使ってください。編み図は端末のバックアップから移るほか、「控えを書き出す」で保存したファイルを新しい端末で読み込むこともできます。"],
    del: ["編み図は一覧から削除できます。アプリを削除すると編み図も消えるため、大切な図は先に控えを書き出してください。"],
  }),
  en: supportDoc("en", { app,
    intro: `Write to ${MAIL}. Please include your iPhone or iPad model, the iOS version, the Amizu version and what happened.`,
    topics: [
      { h: "What Check looks for", p: ["Whether every stitch of the round below is used, whether any is used twice, and whether each round has the right count. “Show Me” takes you to the break on the chart. It does not predict how the fabric will look or measure."] },
      { h: "I changed something by mistake", p: ["Undo steps back one change at a time. To return to an earlier state, open the menu in the editor and go back to an earlier version."] },
      { h: "What is free", p: ["The sample and one chart of your own, with full checking and PDF export when the chart fits on one sheet. The full version removes the chart limit and adds split export for large charts and the Pattern Book. It is not a subscription."] },
      { h: "Keep a copy of a chart", p: ["Touch and hold a chart in the list and choose “Export a Backup”. You can import the file again later."] },
    ],
    restore: { where: "Settings", label: "Restore Purchase", paid: "The full version" },
    newDevice: ["Use “Restore Purchase” on the new device. Charts move with a device backup, or you can export a backup of each chart and import the file on the new device."],
    del: ["Charts can be deleted from the list. Deleting the app deletes the charts too, so export a backup of any you want to keep first."],
  }),
};
