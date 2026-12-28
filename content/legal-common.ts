import type { Block, LegalCopy } from "./types";

export const MAIL = "wecwinning@gmail.com";
const REFUND = "https://reportaproblem.apple.com";
const APPLE = "https://www.apple.com/legal/privacy/";

interface Common {
  privacyTitle: (app: string) => string; supportTitle: (app: string) => string;
  effective: string; updated: string;
  noData: (app: string) => string;
  onDevice: string; backup: string;
  permissions: string; noPermissions: (app: string) => string;
  leaves: string;
  purchases: string; purchase: (paid: string) => string; noPurchase: string;
  del: string;
  email: string; emailText: string;
  changes: string; changesText: string;
  contact: string;
  restore: string; restoreText: (where: string, label: string) => string;
  refund: string; refundText: string;
  family: string; familyText: (paid: string) => string;
  /** For upgrades without Family Sharing. Written only in the languages that need it. */
  noFamily?: string;
  newDevice: string;
}

/** Sentences that are the same for every app. They avoid addressing the reader, so they fit formal and informal pages. */
export const common: Record<string, Common> = {
  en: {
    privacyTitle: (a) => `${a} privacy policy`, supportTitle: (a) => `${a} support`,
    effective: "Effective {effective}. Last updated {updated}.", updated: "Last updated {updated}.",
    noData: (a) => `${a} does not send any data to us. There is no account, no advertising, no analytics and no tracking, and the app contains no third-party SDKs.`,
    onDevice: "What stays on your device", backup: "If the device is backed up, Apple includes the app’s data in that backup under Apple’s own terms.",
    permissions: "Permissions", noPermissions: (a) => `${a} does not ask for any system permissions.`,
    leaves: "When something leaves your device",
    purchases: "Purchases", purchase: (p) => `Purchases are handled by Apple. The app only learns whether ${p} is unlocked and never sees payment details. Apple’s privacy policy applies: ${APPLE}`,
    noPurchase: `The app is free and has no in-app purchases. Downloads are handled by Apple under Apple’s privacy policy: ${APPLE}`,
    del: "Deleting your data",
    email: "If you email us", emailText: "Your address and message are used only to reply. Email is handled by Google (Gmail). You can ask at any time to have the conversation deleted.",
    changes: "Changes", changesText: "If the app starts handling data differently, this page will be updated before that version is released.",
    contact: "Contact",
    restore: "Restore a purchase", restoreText: (w, l) => `In the app, open ${w} and tap “${l}” while signed in with the Apple Account that made the purchase. It is a one-time purchase and is not charged again.`,
    refund: "Refunds", refundText: `Apple handles billing and refunds. Requests go through ${REFUND}. We cannot issue refunds ourselves.`,
    family: "Family Sharing", familyText: (p) => `${p} can be shared with your family group through Apple’s Family Sharing.`,
    noFamily: "Family Sharing is not available for this purchase. Each person buys it with their own Apple Account.",
    newDevice: "Moving to a new iPhone or iPad",
  },
  de: {
    privacyTitle: (a) => `Datenschutzerklärung für ${a}`, supportTitle: (a) => `Support für ${a}`,
    effective: "Gültig ab {effective}. Zuletzt geändert am {updated}.", updated: "Zuletzt geändert am {updated}.",
    noData: (a) => `${a} sendet uns keine Daten. Es gibt kein Konto, keine Werbung, keine Analyse und kein Tracking, und die App enthält keine SDKs von Dritten.`,
    onDevice: "Was auf dem Gerät bleibt", backup: "Bei einem Backup des Geräts nimmt Apple die Daten der App nach den eigenen Bedingungen von Apple mit auf.",
    permissions: "Berechtigungen", noPermissions: (a) => `${a} verlangt keine Systemberechtigungen.`,
    leaves: "Wann etwas das Gerät verlässt",
    purchases: "Käufe", purchase: (p) => `Käufe wickelt Apple ab. Die App erfährt nur, ob ${p} freigeschaltet ist, und sieht nie Zahlungsdaten. Es gilt die Datenschutzrichtlinie von Apple: ${APPLE}`,
    noPurchase: `Die App ist kostenlos und hat keine In-App-Käufe. Downloads wickelt Apple nach der eigenen Datenschutzrichtlinie ab: ${APPLE}`,
    del: "Daten löschen",
    email: "Bei Anfragen per E-Mail", emailText: "Adresse und Nachricht werden nur für die Antwort verwendet. Unsere E-Mail läuft über Google (Gmail). Auf Wunsch löschen wir die Unterhaltung jederzeit.",
    changes: "Änderungen", changesText: "Wenn die App künftig anders mit Daten umgeht, wird diese Seite aktualisiert, bevor die neue Version erscheint.",
    contact: "Kontakt",
    restore: "Kauf wiederherstellen", restoreText: (w, l) => `In der App ${w} öffnen und „${l}“ antippen, angemeldet mit dem Apple Account, mit dem gekauft wurde. Es ist ein einmaliger Kauf und wird nicht noch einmal berechnet.`,
    refund: "Erstattung", refundText: `Abrechnung und Erstattung übernimmt Apple. Anträge laufen über ${REFUND}. Wir selbst können nichts erstatten.`,
    family: "Familienfreigabe", familyText: (p) => `${p} lässt sich über Apples Familienfreigabe mit der Familiengruppe teilen.`,
    newDevice: "Wechsel auf ein neues iPhone oder iPad",
  },
  fr: {
    privacyTitle: (a) => `Politique de confidentialité de ${a}`, supportTitle: (a) => `Assistance ${a}`,
    effective: "En vigueur depuis le {effective}. Dernière mise à jour : {updated}.", updated: "Dernière mise à jour : {updated}.",
    noData: (a) => `${a} ne nous envoie aucune donnée. Pas de compte, pas de publicité, pas d’analyse d’audience, pas de suivi, et aucun SDK tiers dans l’app.`,
    onDevice: "Ce qui reste sur l’appareil", backup: "Si l’appareil est sauvegardé, Apple inclut les données de l’app dans cette sauvegarde, selon ses propres conditions.",
    permissions: "Autorisations", noPermissions: (a) => `${a} ne demande aucune autorisation système.`,
    leaves: "Quand quelque chose quitte l’appareil",
    purchases: "Achats", purchase: (p) => `Les achats sont gérés par Apple. L’app sait seulement si ${p} est débloquée et ne voit jamais les données de paiement. La politique de confidentialité d’Apple s’applique : ${APPLE}`,
    noPurchase: `L’app est gratuite et sans achat intégré. Le téléchargement est géré par Apple selon sa politique de confidentialité : ${APPLE}`,
    del: "Supprimer les données",
    email: "En cas d’e-mail", emailText: "L’adresse et le message servent uniquement à répondre. Nos e-mails passent par Google (Gmail). La conversation peut être supprimée à tout moment sur simple demande.",
    changes: "Modifications", changesText: "Si l’app traite un jour les données autrement, cette page sera mise à jour avant la sortie de la version concernée.",
    contact: "Contact",
    restore: "Restaurer un achat", restoreText: (w, l) => `Dans l’app, ouvrir ${w} et toucher « ${l} », avec le compte Apple utilisé pour l’achat. C’est un achat unique, il n’est pas facturé une seconde fois.`,
    refund: "Remboursement", refundText: `Apple gère la facturation et les remboursements. La demande se fait sur ${REFUND}. Nous ne pouvons pas rembourser nous-mêmes.`,
    family: "Partage familial", familyText: (p) => `${p} est compatible avec le partage familial d’Apple.`,
    noFamily: "Cet achat n’est pas compatible avec le partage familial. Chaque personne l’effectue avec son propre compte Apple.",
    newDevice: "Passer à un nouvel iPhone ou iPad",
  },
  it: {
    privacyTitle: (a) => `Informativa sulla privacy di ${a}`, supportTitle: (a) => `Assistenza per ${a}`,
    effective: "In vigore dal {effective}. Ultimo aggiornamento: {updated}.", updated: "Ultimo aggiornamento: {updated}.",
    noData: (a) => `${a} non ci invia alcun dato. Nessun account, nessuna pubblicità, nessuna analisi, nessun tracciamento e nessun SDK di terze parti nell’app.`,
    onDevice: "Che cosa resta sul dispositivo", backup: "Se si esegue il backup del dispositivo, Apple vi include i dati dell’app secondo le proprie condizioni.",
    permissions: "Autorizzazioni", noPermissions: (a) => `${a} non chiede alcuna autorizzazione di sistema.`,
    leaves: "Quando qualcosa lascia il dispositivo",
    purchases: "Acquisti", purchase: (p) => `Gli acquisti sono gestiti da Apple. L’app sa solo se ${p} è attiva e non vede mai i dati di pagamento. Vale l’informativa sulla privacy di Apple: ${APPLE}`,
    noPurchase: `L’app è gratuita e senza acquisti in-app. Il download è gestito da Apple secondo la propria informativa: ${APPLE}`,
    del: "Eliminare i dati",
    email: "Se ci si scrive", emailText: "Indirizzo e messaggio servono solo per rispondere. La nostra email passa da Google (Gmail). Su richiesta cancelliamo la conversazione in qualsiasi momento.",
    changes: "Modifiche", changesText: "Se in futuro l’app tratterà i dati in modo diverso, questa pagina verrà aggiornata prima dell’uscita di quella versione.",
    contact: "Contatti",
    restore: "Ripristinare un acquisto", restoreText: (w, l) => `Nell’app, aprire ${w} e toccare “${l}”, con l’Apple Account usato per l’acquisto. È un acquisto unico e non viene addebitato di nuovo.`,
    refund: "Rimborsi", refundText: `Fatturazione e rimborsi sono gestiti da Apple. Le richieste si fanno su ${REFUND}. Noi non possiamo emettere rimborsi.`,
    family: "In famiglia", familyText: (p) => `${p} si può condividere con il gruppo tramite “In famiglia” di Apple.`,
    noFamily: "Questo acquisto non si può condividere con “In famiglia”. Ogni persona lo effettua con il proprio Apple Account.",
    newDevice: "Passare a un nuovo iPhone o iPad",
  },
  es: {
    privacyTitle: (a) => `Política de privacidad de ${a}`, supportTitle: (a) => `Soporte de ${a}`,
    effective: "En vigor desde el {effective}. Última actualización: {updated}.", updated: "Última actualización: {updated}.",
    noData: (a) => `${a} no nos envía ningún dato. No hay cuentas, publicidad, analíticas ni seguimiento, y la app no incluye SDK de terceros.`,
    onDevice: "Qué se queda en el dispositivo", backup: "Si se hace una copia de seguridad del dispositivo, Apple incluye en ella los datos de la app según sus propias condiciones.",
    permissions: "Permisos", noPermissions: (a) => `${a} no pide ningún permiso del sistema.`,
    leaves: "Cuándo sale algo del dispositivo",
    purchases: "Compras", purchase: (p) => `Apple gestiona las compras. La app solo sabe si ${p} está desbloqueada y nunca ve los datos de pago. Se aplica la política de privacidad de Apple: ${APPLE}`,
    noPurchase: `La app es gratuita y no tiene compras dentro de la app. Apple gestiona la descarga según su política de privacidad: ${APPLE}`,
    del: "Borrar los datos",
    email: "Si nos llega un correo", emailText: "La dirección y el mensaje se usan solo para responder. Nuestro correo funciona con Google (Gmail). La conversación se puede borrar en cualquier momento si se nos pide.",
    changes: "Cambios", changesText: "Si la app empieza a tratar los datos de otra forma, esta página se actualizará antes de publicar esa versión.",
    contact: "Contacto",
    restore: "Restaurar una compra", restoreText: (w, l) => `En la app, abrir ${w} y tocar “${l}” con la cuenta de Apple con la que se compró. Es un pago único y no se vuelve a cobrar.`,
    refund: "Reembolsos", refundText: `Apple gestiona los cobros y los reembolsos. Se solicitan en ${REFUND}. Nosotros no podemos hacer reembolsos.`,
    family: "En familia", familyText: (p) => `${p} se puede compartir con el grupo mediante “En familia” de Apple.`,
    newDevice: "Cambiar a un iPhone o iPad nuevo",
  },
  nl: {
    privacyTitle: (a) => `Privacybeleid van ${a}`, supportTitle: (a) => `Hulp bij ${a}`,
    effective: "Geldig vanaf {effective}. Laatst bijgewerkt op {updated}.", updated: "Laatst bijgewerkt op {updated}.",
    noData: (a) => `${a} stuurt ons geen gegevens. Er is geen account, geen reclame, geen analyse en geen tracking, en de app bevat geen SDK’s van derden.`,
    onDevice: "Wat op het apparaat blijft", backup: "Als er een reservekopie van het apparaat wordt gemaakt, neemt Apple de gegevens van de app daarin op volgens de eigen voorwaarden van Apple.",
    permissions: "Toestemmingen", noPermissions: (a) => `${a} vraagt geen systeemtoestemmingen.`,
    leaves: "Wanneer iets het apparaat verlaat",
    purchases: "Aankopen", purchase: (p) => `Apple verwerkt de aankopen. De app weet alleen of ${p} ontgrendeld is en ziet nooit betaalgegevens. Het privacybeleid van Apple is van toepassing: ${APPLE}`,
    noPurchase: `De app is gratis en heeft geen in-app-aankopen. Apple verwerkt de download volgens het eigen privacybeleid: ${APPLE}`,
    del: "Gegevens verwijderen",
    email: "Bij een e-mail aan ons", emailText: "Adres en bericht worden alleen gebruikt om te antwoorden. Onze e-mail loopt via Google (Gmail). Op verzoek verwijderen we het gesprek op elk moment.",
    changes: "Wijzigingen", changesText: "Als de app anders met gegevens omgaat, wordt deze pagina bijgewerkt voordat die versie uitkomt.",
    contact: "Contact",
    restore: "Een aankoop herstellen", restoreText: (w, l) => `Open in de app ${w} en tik op ‘${l}’, ingelogd met het Apple Account waarmee is gekocht. Het is een eenmalige aankoop en wordt niet opnieuw in rekening gebracht.`,
    refund: "Terugbetaling", refundText: `Apple regelt de facturering en terugbetaling. Aanvragen lopen via ${REFUND}. Wij kunnen zelf niets terugbetalen.`,
    family: "Delen met gezin", familyText: (p) => `${p} is te delen met de gezinsgroep via ‘Delen met gezin’ van Apple.`,
    newDevice: "Overstappen op een nieuwe iPhone of iPad",
  },
  "pt-BR": {
    privacyTitle: (a) => `Política de privacidade do ${a}`, supportTitle: (a) => `Suporte do ${a}`,
    effective: "Em vigor desde {effective}. Última atualização: {updated}.", updated: "Última atualização: {updated}.",
    noData: (a) => `O ${a} não nos envia nenhum dado. Não há conta, anúncios, análise de uso nem rastreamento, e o app não inclui SDKs de terceiros.`,
    onDevice: "O que fica no aparelho", backup: "Se houver backup do aparelho, a Apple inclui nele os dados do app, conforme os próprios termos da Apple.",
    permissions: "Permissões", noPermissions: (a) => `O ${a} não pede nenhuma permissão do sistema.`,
    leaves: "Quando algo sai do aparelho",
    purchases: "Compras", purchase: (p) => `As compras são processadas pela Apple. O app só sabe se ${p} está desbloqueada e nunca vê dados de pagamento. Vale a política de privacidade da Apple: ${APPLE}`,
    noPurchase: `O app é gratuito e não tem compras dentro do app. O download é processado pela Apple conforme a política de privacidade dela: ${APPLE}`,
    del: "Apagar os dados",
    email: "Se recebermos um e-mail", emailText: "O endereço e a mensagem são usados só para responder. Nosso e-mail funciona pelo Google (Gmail). A conversa pode ser apagada a qualquer momento, basta pedir.",
    changes: "Alterações", changesText: "Se o app passar a tratar dados de outra forma, esta página será atualizada antes do lançamento dessa versão.",
    contact: "Contato",
    restore: "Restaurar uma compra", restoreText: (w, l) => `No app, abra ${w} e toque em “${l}” com a Conta Apple usada na compra. É uma compra única e não é cobrada de novo.`,
    refund: "Reembolso", refundText: `A Apple cuida da cobrança e dos reembolsos. Os pedidos são feitos em ${REFUND}. Nós não podemos fazer reembolsos.`,
    family: "Compartilhamento Familiar", familyText: (p) => `O Compartilhamento Familiar da Apple está disponível para ${p}.`,
    newDevice: "Mudar para um novo iPhone ou iPad",
  },
  ja: {
    privacyTitle: (a) => `${a} プライバシーポリシー`, supportTitle: (a) => `${a} サポート`,
    effective: "発効日：{effective}　最終更新日：{updated}", updated: "最終更新日：{updated}",
    noData: (a) => `${a}が開発者にデータを送ることはありません。アカウント、広告、利用状況の分析、トラッキングはなく、第三者のSDKも含まれていません。`,
    onDevice: "端末に保存されるもの", backup: "端末をバックアップしている場合は、Appleの規約に従ってアプリのデータもバックアップに含まれます。",
    permissions: "使用する権限", noPermissions: (a) => `${a}がシステムの権限を求めることはありません。`,
    leaves: "端末の外に出るとき",
    purchases: "購入", purchase: (p) => `購入の手続きはAppleが行います。アプリが受け取るのは${p}が購入済みかどうかの情報だけで、支払い情報を見ることはありません。Appleのプライバシーポリシーが適用されます：${APPLE}`,
    noPurchase: `無料のアプリで、アプリ内課金はありません。ダウンロードにはAppleのプライバシーポリシーが適用されます：${APPLE}`,
    del: "データの削除",
    email: "メールをいただいた場合", emailText: "アドレスと内容は返信のためだけに使います。メールはGoogle（Gmail）を利用しています。ご希望があれば、やり取りをいつでも削除します。",
    changes: "変更について", changesText: "データの扱いが変わる場合は、そのバージョンを公開する前にこのページを更新します。",
    contact: "お問い合わせ",
    restore: "購入の復元", restoreText: (w, l) => `購入時と同じApple Accountでサインインし、アプリの${w}を開いて「${l}」をタップしてください。お支払いは一度だけで、再び請求されることはありません。`,
    refund: "返金", refundText: `お支払いと返金はAppleが扱います。お手続きはこちらから：${REFUND} 開発者から返金することはできません。`,
    family: "ファミリー共有", familyText: (p) => `${p}はAppleのファミリー共有に対応しています。`,
    noFamily: "この購入はファミリー共有の対象外です。お使いになる方ごとのApple Accountでご購入ください。",
    newDevice: "新しいiPhoneやiPadに移るとき",
  },
  ko: {
    privacyTitle: (a) => `${a} 개인정보 처리방침`, supportTitle: (a) => `${a} 지원`,
    effective: "시행일: {effective}. 최종 업데이트: {updated}.", updated: "최종 업데이트: {updated}.",
    noData: (a) => `${a}는 개발자에게 어떤 데이터도 보내지 않습니다. 계정, 광고, 사용 분석, 추적이 없으며 타사 SDK도 포함하지 않습니다.`,
    onDevice: "기기에 저장되는 내용", backup: "기기를 백업하면 Apple의 약관에 따라 앱 데이터도 백업에 포함됩니다.",
    permissions: "권한", noPermissions: (a) => `${a}는 시스템 권한을 요청하지 않습니다.`,
    leaves: "기기 밖으로 나가는 경우",
    purchases: "구입", purchase: (p) => `구입은 Apple이 처리합니다. 앱은 ${p}의 잠금 해제 여부만 확인하며 결제 정보는 볼 수 없습니다. Apple의 개인정보 처리방침이 적용됩니다: ${APPLE}`,
    noPurchase: `무료 앱이며 앱 내 구입이 없습니다. 다운로드에는 Apple의 개인정보 처리방침이 적용됩니다: ${APPLE}`,
    del: "데이터 삭제",
    email: "이메일을 보내신 경우", emailText: "주소와 내용은 답장에만 사용합니다. 이메일은 Google(Gmail)을 통해 처리됩니다. 요청하시면 언제든지 대화를 삭제합니다.",
    changes: "변경", changesText: "앱이 데이터를 다루는 방식이 바뀌면 해당 버전이 나오기 전에 이 페이지를 먼저 업데이트합니다.",
    contact: "문의",
    restore: "구입 복원", restoreText: (w, l) => `구입할 때 사용한 Apple 계정으로 로그인한 뒤 앱에서 ${w} 화면을 열고 ‘${l}’을 탭하세요. 한 번만 결제하는 구입이며 다시 청구되지 않습니다.`,
    refund: "환불", refundText: `결제와 환불은 Apple이 처리합니다. 다음 주소에서 신청하세요: ${REFUND} 개발자가 직접 환불할 수는 없습니다.`,
    family: "가족 공유", familyText: (p) => `${p}은 Apple의 가족 공유를 지원합니다.`,
    newDevice: "새 iPhone이나 iPad로 옮길 때",
  },
  "zh-Hant": {
    privacyTitle: (a) => `${a} 隱私權政策`, supportTitle: (a) => `${a} 支援`,
    effective: "生效日期：{effective}。最後更新：{updated}。", updated: "最後更新：{updated}。",
    noData: (a) => `${a} 不會傳送任何資料給我們。沒有帳號、廣告、使用分析或追蹤，App 內也沒有第三方 SDK。`,
    onDevice: "哪些內容留在你的裝置上", backup: "如果你備份裝置，Apple 會依照自己的條款把 App 的資料包含在備份中。",
    permissions: "權限", noPermissions: (a) => `${a} 不會要求任何系統權限。`,
    leaves: "什麼時候會離開裝置",
    purchases: "購買", purchase: (p) => `購買由 Apple 處理。App 只會得知${p}是否已解鎖，不會看到付款資料。適用 Apple 的隱私權政策：${APPLE}`,
    noPurchase: `App 完全免費，沒有 App 內購買。下載由 Apple 處理，適用 Apple 的隱私權政策：${APPLE}`,
    del: "刪除資料",
    email: "如果你寫信給我們", emailText: "你的信箱地址和內容只用於回覆。我們的電子郵件使用 Google（Gmail）。你可以隨時要求我們刪除往來信件。",
    changes: "變更", changesText: "如果 App 處理資料的方式有變，我們會在該版本推出前先更新本頁。",
    contact: "聯絡方式",
    restore: "回復購買", restoreText: (w, l) => `使用當初購買的 Apple 帳號登入，在 App 內打開${w}，點一下「${l}」。這是一次性購買，不會再次收費。`,
    refund: "退款", refundText: `付款與退款由 Apple 處理，請到這裡申請：${REFUND} 我們無法自行退款。`,
    family: "家人共享", familyText: (p) => `${p}支援 Apple 的家人共享。`,
    newDevice: "換到新的 iPhone 或 iPad",
  },
  "zh-Hans": {
    privacyTitle: (a) => `${a} 隐私政策`, supportTitle: (a) => `${a} 支持`,
    effective: "生效日期：{effective}。最后更新：{updated}。", updated: "最后更新：{updated}。",
    noData: (a) => `${a} 不会向我们发送任何数据。没有账户、广告、使用分析或跟踪，App 内也没有第三方 SDK。`,
    onDevice: "哪些内容留在你的设备上", backup: "如果你备份设备，Apple 会按自己的条款把 App 的数据包含在备份中。",
    permissions: "权限", noPermissions: (a) => `${a} 不会请求任何系统权限。`,
    leaves: "什么时候会离开设备",
    purchases: "购买", purchase: (p) => `购买由 Apple 处理。App 只会得知${p}是否已解锁，不会看到付款信息。适用 Apple 的隐私政策：${APPLE}`,
    noPurchase: `App 完全免费，没有内购。下载由 Apple 处理，适用 Apple 的隐私政策：${APPLE}`,
    del: "删除数据",
    email: "如果你给我们发邮件", emailText: "你的邮箱地址和内容只用于回复。我们的邮箱使用 Google（Gmail）。你可以随时要求我们删除往来邮件。",
    changes: "变更", changesText: "如果 App 处理数据的方式有变，我们会在该版本发布前先更新本页。",
    contact: "联系方式",
    restore: "恢复购买", restoreText: (w, l) => `使用当初购买的 Apple 账户登录，在 App 内打开${w}，轻点“${l}”。这是一次性购买，不会再次收费。`,
    refund: "退款", refundText: `付款与退款由 Apple 处理，请在这里申请：${REFUND} 我们无法自行退款。`,
    family: "家人共享", familyText: (p) => `${p}支持 Apple 的家人共享。`,
    noFamily: "这项购买不支持家人共享，需要使用各自的 Apple 账户购买。",
    newDevice: "换到新的 iPhone 或 iPad",
  },
};

interface PrivacyInput {
  app: string;
  /** How the paid upgrade is called inside a sentence. Leave out for free apps. */
  paid?: string;
  dated?: boolean;
  onDevice: string[];
  permissions?: Block[];
  leaves: string[];
  del: string[];
}

export function privacyDoc(lang: string, d: PrivacyInput): LegalCopy {
  const c = common[lang];
  return {
    title: c.privacyTitle(d.app), meta: d.dated === false ? c.updated : c.effective, intro: c.noData(d.app),
    blocks: [
      { h: c.onDevice, p: [...d.onDevice, c.backup] },
      ...(d.permissions ?? [{ h: c.permissions, p: [c.noPermissions(d.app)] }]),
      { h: c.leaves, p: d.leaves },
      { h: c.purchases, p: [d.paid ? c.purchase(d.paid) : c.noPurchase] },
      { h: c.del, p: d.del },
      { h: c.email, p: [c.emailText] },
      { h: c.changes, p: [c.changesText] },
      { h: c.contact, p: [`Enci Wang, ${MAIL}`] },
    ],
  };
}

interface SupportInput {
  app: string;
  intro: string;
  topics: Block[];
  /** Paid apps only: where the restore button is, what it says, and the name of the upgrade at the start of a sentence. */
  restore?: { where: string; label: string; paid: string; family?: false };
  newDevice: string[];
  del: string[];
}

function missing(lang: string): never { throw new Error(`No text about Family Sharing in ${lang}`); }

export function supportDoc(lang: string, d: SupportInput): LegalCopy {
  const c = common[lang];
  return {
    title: c.supportTitle(d.app), meta: c.updated, intro: d.intro,
    blocks: [
      ...d.topics,
      ...(d.restore ? [
        { h: c.restore, p: [c.restoreText(d.restore.where, d.restore.label)] },
        { h: c.refund, p: [c.refundText] },
        { h: c.family, p: [d.restore.family === false ? c.noFamily ?? missing(lang) : c.familyText(d.restore.paid)] },
      ] : []),
      { h: c.newDevice, p: d.newDevice },
      { h: c.del, p: d.del },
    ],
  };
}
