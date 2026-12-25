import { MAIL, privacyDoc, supportDoc } from "./legal-common";
import type { LegalCopy } from "./types";

const app = "Evenhead";

/** Specific sentences per language: [microphone heading, microphone, saved data, leaves, delete]. */
interface P { paid: string; micH: string; mic: string; saved: string; leaves: string; del: string }
const P: Record<string, P> = {
  en: { paid: "the full version", micH: "Microphone", mic: "Evenhead uses the microphone only while you measure a drum and asks for permission first. Sound is analysed in memory on your device. It is not recorded, stored or sent. Without the permission, the app cannot measure.",
    saved: "Your drums, their names, their readings and your settings are stored only on your iPhone or iPad.", leaves: "Evenhead does not send your drums or readings anywhere. They leave the device only as part of a backup you make.",
    del: "You can delete any measurement, drum or kit in the app. Deleting the app removes everything stored in it. Copies in your device backup are not affected." },
  de: { paid: "die Vollversion", micH: "Mikrofon", mic: "Evenhead nutzt das Mikrofon nur, während du eine Trommel misst, und fragt vorher um Erlaubnis. Der Klang wird im Arbeitsspeicher deines Geräts ausgewertet und weder aufgezeichnet noch gespeichert oder verschickt. Ohne die Erlaubnis kann die App nicht messen.",
    saved: "Deine Trommeln, ihre Namen, ihre Werte und deine Einstellungen liegen nur auf deinem iPhone oder iPad.", leaves: "Evenhead verschickt deine Trommeln und Werte nicht. Sie verlassen das Gerät nur als Teil eines Backups, das du selbst machst.",
    del: "Du kannst jede Messung, jede Trommel und jedes Set in der App löschen. Mit der App wird alles gelöscht, was darin gespeichert ist. Kopien in deinem Geräte-Backup bleiben erhalten." },
  fr: { paid: "la version complète", micH: "Micro", mic: "Evenhead n’utilise le micro que pendant la mesure d’un fût et demande d’abord votre autorisation. Le son est analysé en mémoire sur votre appareil. Il n’est ni enregistré, ni conservé, ni envoyé. Sans cette autorisation, l’app ne peut pas mesurer.",
    saved: "Vos fûts, leurs noms, leurs mesures et vos réglages sont enregistrés uniquement sur votre iPhone ou iPad.", leaves: "Evenhead n’envoie vos fûts et vos mesures nulle part. Ils ne quittent l’appareil que dans une sauvegarde que vous faites vous-même.",
    del: "Vous pouvez supprimer chaque mesure, fût ou batterie dans l’app. Supprimer l’app efface tout ce qu’elle contient. Les copies dans la sauvegarde de l’appareil restent." },
  es: { paid: "la versión completa", micH: "Micrófono", mic: "Evenhead usa el micrófono solo mientras mides un tambor y antes pide permiso. El sonido se analiza en la memoria de tu dispositivo. No se graba, no se guarda y no se envía. Sin el permiso, la app no puede medir.",
    saved: "Tus tambores, sus nombres, sus mediciones y tus ajustes se guardan solo en tu iPhone o iPad.", leaves: "Evenhead no envía tus tambores ni tus mediciones a ningún sitio. Solo salen del dispositivo dentro de una copia de seguridad que hagas tú.",
    del: "Puedes eliminar cualquier medición, tambor o batería en la app. Al eliminar la app se borra todo lo que contiene. Las copias en la copia de seguridad del dispositivo se conservan." },
  it: { paid: "la versione completa", micH: "Microfono", mic: "Evenhead usa il microfono solo mentre misuri un tamburo e prima chiede il permesso. Il suono viene analizzato nella memoria del dispositivo. Non viene registrato, conservato o inviato. Senza il permesso l’app non può misurare.",
    saved: "I tuoi tamburi, i loro nomi, le misure e le impostazioni sono salvati solo sul tuo iPhone o iPad.", leaves: "Evenhead non invia tamburi e misure da nessuna parte. Lasciano il dispositivo solo all’interno di un backup fatto da te.",
    del: "Puoi eliminare qualsiasi misura, tamburo o batteria nell’app. Eliminando l’app si cancella tutto ciò che contiene. Le copie nel backup del dispositivo restano." },
  "pt-BR": { paid: "a versão completa", micH: "Microfone", mic: "O Evenhead usa o microfone só enquanto você mede um tambor e pede permissão antes. O som é analisado na memória do seu aparelho. Ele não é gravado, guardado nem enviado. Sem a permissão, o app não consegue medir.",
    saved: "Seus tambores, os nomes, as medições e os ajustes ficam salvos só no seu iPhone ou iPad.", leaves: "O Evenhead não envia seus tambores nem suas medições a lugar nenhum. Eles só saem do aparelho dentro de um backup feito por você.",
    del: "Você pode apagar qualquer medição, tambor ou bateria no app. Apagar o app remove tudo o que está guardado nele. As cópias no backup do aparelho continuam lá." },
  nl: { paid: "de volledige versie", micH: "Microfoon", mic: "Evenhead gebruikt de microfoon alleen terwijl je een trommel meet en vraagt eerst toestemming. Het geluid wordt in het geheugen van je apparaat geanalyseerd. Het wordt niet opgenomen, bewaard of verstuurd. Zonder toestemming kan de app niet meten.",
    saved: "Je trommels, hun namen, metingen en je instellingen staan alleen op je iPhone of iPad.", leaves: "Evenhead stuurt je trommels en metingen nergens heen. Ze verlaten het apparaat alleen in een reservekopie die je zelf maakt.",
    del: "Je kunt elke meting, elke trommel en elk drumstel in de app verwijderen. Verwijder je de app, dan verdwijnt alles wat erin staat. Kopieën in de reservekopie van je apparaat blijven bestaan." },
  ja: { paid: "フルバージョン", micH: "マイク", mic: "マイクを使うのはドラムを測定している間だけで、事前に許可を求めます。音はデバイスのメモリ上で解析され、録音、保存、送信は行いません。許可がない場合は測定できません。",
    saved: "ドラムとその名前、測定値、設定は、お使いのiPhoneやiPadの中にだけ保存されます。", leaves: "Evenheadがドラムや測定値を送信することはありません。端末の外に出るのは、ご自身で作成したバックアップに含まれる場合だけです。",
    del: "測定、ドラム、セットはアプリ内でいつでも削除できます。アプリを削除すると、保存されている内容もすべて削除されます。端末のバックアップにある控えは残ります。" },
  ko: { paid: "정식 버전", micH: "마이크", mic: "드럼을 측정하는 동안에만 마이크를 사용하며 먼저 허용을 요청합니다. 소리는 기기의 메모리에서 분석되며 녹음하거나 저장하거나 전송하지 않습니다. 허용하지 않으면 측정할 수 없습니다.",
    saved: "드럼과 이름, 측정값, 설정은 사용 중인 iPhone이나 iPad에만 저장됩니다.", leaves: "Evenhead는 드럼이나 측정값을 어디에도 보내지 않습니다. 직접 만든 백업에 포함될 때만 기기 밖으로 나갑니다.",
    del: "측정, 드럼, 세트는 앱에서 언제든 삭제할 수 있습니다. 앱을 삭제하면 저장된 내용이 모두 지워집니다. 기기 백업에 있는 사본은 그대로 남습니다." },
  "zh-Hant": { paid: "完整版", micH: "麥克風", mic: "只有在測量鼓的時候才會使用麥克風，而且會先徵求你的同意。聲音只在裝置的記憶體中分析，不會錄音、儲存或傳送。沒有這項權限就無法測量。",
    saved: "你的鼓、名稱、讀數和設定都只儲存在你的 iPhone 或 iPad 上。", leaves: "Evenhead 不會把你的鼓或讀數傳送到任何地方。只有在你自己製作的備份裡，它們才會離開裝置。",
    del: "你可以在 App 內刪除任何測量、鼓或鼓組。刪除 App 會移除其中儲存的全部內容。裝置備份裡的副本不受影響。" },
  "zh-Hans": { paid: "完整版", micH: "麦克风", mic: "只有在测量鼓的时候才会使用麦克风，并且会先征求你的同意。声音只在设备的内存中分析，不会录音、存储或发送。没有这项权限就无法测量。",
    saved: "你的鼓、名称、读数和设置都只保存在你的 iPhone 或 iPad 上。", leaves: "Evenhead 不会把你的鼓或读数发送到任何地方。只有在你自己制作的备份里，它们才会离开设备。",
    del: "你可以在 App 内删除任何测量、鼓或鼓组。删除 App 会移除其中保存的全部内容。设备备份里的副本不受影响。" },
};

export const privacy: Record<string, LegalCopy> = Object.fromEntries(Object.entries(P).map(([lang, t]) => [lang, privacyDoc(lang, {
  app, paid: t.paid, dated: false, onDevice: [t.saved], permissions: [{ h: t.micH, p: [t.mic] }], leaves: [t.leaves], del: [t.del],
})]));

/** Topics: taps not counted, where to put the phone, two lugs read the same, tension. */
interface S { intro: string; topics: [q: string, a: string][]; where: string; label: string; paid: string; newDevice: string; del: string }
const S: Record<string, S> = {
  en: { intro: `Write to ${MAIL}. Please include your iPhone or iPad model, the iOS version, the Evenhead version, the size of the drum with its number of lugs, and what happened.`,
    topics: [
      ["My taps aren’t counted", "Tap once with a stick, two fingers in from the rim, and let the drum ring. The circle in the middle of the screen should move when you tap. If it doesn’t, check microphone access in Settings, end any call and disconnect other microphones."],
      ["Where do I put the phone?", "By the rim next to lug 1. With 4, 8 or 12 lugs, put it between lugs 1 and 2. Leave it there for the whole head."],
      ["Two lugs read the same, but only one is off", "Lugs across from each other ring together. Adjust one of the pair, then recheck both."],
      ["Does it measure tension?", "No. It compares the pitch beside each lug on one head."],
    ], where: "Settings", label: "Restore purchase", paid: "The full version",
    newDevice: "Use “Restore purchase” on the new device. Your drums and readings move only with a device backup, because we do not have a copy.", del: "You can delete any measurement, drum or kit in the app. Deleting the app deletes everything." },
  de: { intro: `Schreib an ${MAIL}. Hilfreich sind dein iPhone- oder iPad-Modell, die iOS-Version, die Version von Evenhead, die Größe der Trommel mit der Zahl der Schrauben und was passiert ist.`,
    topics: [
      ["Meine Schläge werden nicht gezählt", "Schlage einmal mit dem Stick an, zwei Finger breit vom Rand, und lass die Trommel ausklingen. Der Kreis in der Mitte sollte sich dabei bewegen. Wenn nicht: Mikrofonzugriff in den Einstellungen prüfen, Anrufe beenden und andere Mikrofone trennen."],
      ["Wohin mit dem iPhone?", "An den Rand neben Schraube 1. Bei 4, 8 oder 12 Schrauben zwischen Schraube 1 und 2. Lass es dort liegen, bis das ganze Fell gemessen ist."],
      ["Zwei Schrauben zeigen dasselbe, aber nur eine weicht ab", "Gegenüberliegende Schrauben klingen zusammen. Stelle eine davon nach und miss dann beide neu."],
      ["Misst die App die Spannung?", "Nein. Sie vergleicht die Tonhöhe neben jeder Schraube eines Fells."],
    ], where: "die Einstellungen", label: "Kauf wiederherstellen", paid: "Die Vollversion",
    newDevice: "Nutze auf dem neuen Gerät „Kauf wiederherstellen“. Trommeln und Werte ziehen nur mit einem Geräte-Backup um, denn wir haben keine Kopie.", del: "Du kannst jede Messung, jede Trommel und jedes Set in der App löschen. Mit der App wird alles gelöscht." },
  fr: { intro: `Écrivez à ${MAIL}. Merci d’indiquer le modèle de votre iPhone ou iPad, la version d’iOS, la version d’Evenhead, la taille du fût avec son nombre de tirants et ce qui s’est passé.`,
    topics: [
      ["Mes frappes ne sont pas comptées", "Frappez une fois avec une baguette, à deux doigts du bord, et laissez résonner. Le cercle au centre de l’écran doit bouger. Sinon, vérifiez l’accès au micro dans Réglages, terminez tout appel et déconnectez les autres micros."],
      ["Où poser le téléphone ?", "Près du bord, à côté du tirant 1. Avec 4, 8 ou 12 tirants, posez-le entre les tirants 1 et 2. Laissez-le là pour toute la peau."],
      ["Deux tirants donnent la même valeur, mais un seul est faux", "Les tirants opposés résonnent ensemble. Réglez-en un, puis revérifiez les deux."],
      ["L’app mesure-t-elle la tension ?", "Non. Elle compare la hauteur du son près de chaque tirant d’une même peau."],
    ], where: "les réglages", label: "Restaurer l’achat", paid: "La version complète",
    newDevice: "Utilisez « Restaurer l’achat » sur le nouvel appareil. Les fûts et les mesures ne suivent qu’avec une sauvegarde de l’appareil, car nous n’en avons aucune copie.", del: "Vous pouvez supprimer chaque mesure, fût ou batterie dans l’app. Supprimer l’app efface tout." },
  es: { intro: `Escribe a ${MAIL}. Indica el modelo de tu iPhone o iPad, la versión de iOS, la versión de Evenhead, el tamaño del tambor con su número de tornillos y qué ha pasado.`,
    topics: [
      ["Mis golpes no cuentan", "Golpea una vez con la baqueta, a dos dedos del aro, y deja que suene. El círculo del centro de la pantalla debe moverse. Si no se mueve, comprueba el acceso al micrófono en Ajustes, termina cualquier llamada y desconecta otros micrófonos."],
      ["¿Dónde pongo el teléfono?", "Junto al aro, al lado del tornillo 1. Con 4, 8 o 12 tornillos, entre el 1 y el 2. Déjalo ahí durante todo el parche."],
      ["Dos tornillos dan lo mismo, pero solo uno está desafinado", "Los tornillos opuestos vibran juntos. Ajusta uno y vuelve a medir los dos."],
      ["¿Mide la tensión?", "No. Compara el tono junto a cada tornillo de un mismo parche."],
    ], where: "los ajustes", label: "Restaurar compra", paid: "La versión completa",
    newDevice: "Usa “Restaurar compra” en el dispositivo nuevo. Los tambores y las mediciones solo se trasladan con una copia de seguridad del dispositivo, porque nosotros no tenemos copia.", del: "Puedes eliminar cualquier medición, tambor o batería en la app. Al eliminar la app se borra todo." },
  it: { intro: `Scrivi a ${MAIL}. Indica il modello di iPhone o iPad, la versione di iOS, la versione di Evenhead, la misura del tamburo con il numero di tiranti e che cosa è successo.`,
    topics: [
      ["I miei colpi non vengono contati", "Colpisci una volta con la bacchetta, a due dita dal bordo, e lascia risuonare. Il cerchio al centro dello schermo deve muoversi. Se non si muove, controlla l’accesso al microfono in Impostazioni, chiudi eventuali chiamate e scollega altri microfoni."],
      ["Dove metto il telefono?", "Vicino al bordo, accanto al tirante 1. Con 4, 8 o 12 tiranti, tra il tirante 1 e il 2. Lascialo lì per tutta la pelle."],
      ["Due tiranti danno lo stesso valore, ma solo uno è fuori", "I tiranti opposti risuonano insieme. Regolane uno, poi ricontrolla entrambi."],
      ["Misura la tensione?", "No. Confronta l’altezza del suono vicino a ogni tirante di una stessa pelle."],
    ], where: "le impostazioni", label: "Ripristina acquisto", paid: "La versione completa",
    newDevice: "Usa “Ripristina acquisto” sul nuovo dispositivo. Tamburi e misure passano solo con un backup del dispositivo, perché noi non ne abbiamo copia.", del: "Puoi eliminare qualsiasi misura, tamburo o batteria nell’app. Eliminando l’app si cancella tutto." },
  "pt-BR": { intro: `Escreva para ${MAIL}. Informe o modelo do iPhone ou iPad, a versão do iOS, a versão do Evenhead, o tamanho do tambor com o número de parafusos e o que aconteceu.`,
    topics: [
      ["Minhas batidas não contam", "Bata uma vez com a baqueta, a dois dedos do aro, e deixe soar. O círculo no centro da tela deve se mover. Se não se mover, confira o acesso ao microfone em Ajustes, encerre ligações e desconecte outros microfones."],
      ["Onde coloco o telefone?", "Perto do aro, ao lado do parafuso 1. Com 4, 8 ou 12 parafusos, entre o 1 e o 2. Deixe-o ali durante toda a pele."],
      ["Dois parafusos dão o mesmo valor, mas só um está fora", "Parafusos opostos vibram juntos. Ajuste um e meça os dois de novo."],
      ["Ele mede a tensão?", "Não. Ele compara a afinação perto de cada parafuso de uma mesma pele."],
    ], where: "os ajustes", label: "Restaurar compra", paid: "a versão completa",
    newDevice: "Use “Restaurar compra” no novo aparelho. Tambores e medições só passam com um backup do aparelho, porque nós não temos cópia.", del: "Você pode apagar qualquer medição, tambor ou bateria no app. Apagar o app remove tudo." },
  nl: { intro: `Schrijf naar ${MAIL}. Vermeld het model van je iPhone of iPad, de iOS-versie, de versie van Evenhead, de maat van de trommel met het aantal schroeven en wat er gebeurde.`,
    topics: [
      ["Mijn tikken tellen niet mee", "Tik één keer met een stok, twee vingers vanaf de rand, en laat uitklinken. De cirkel in het midden van het scherm moet bewegen. Zo niet, controleer dan de microfoontoegang in Instellingen, beëindig gesprekken en ontkoppel andere microfoons."],
      ["Waar leg ik de telefoon?", "Bij de rand naast schroef 1. Met 4, 8 of 12 schroeven tussen schroef 1 en 2. Laat hem daar liggen voor het hele vel."],
      ["Twee schroeven meten hetzelfde, maar er wijkt er maar één af", "Schroeven tegenover elkaar trillen samen. Stel er één bij en meet beide opnieuw."],
      ["Meet de app spanning?", "Nee. Hij vergelijkt de toonhoogte bij elke schroef van één vel."],
    ], where: "de instellingen", label: "Herstel aankoop", paid: "De volledige versie",
    newDevice: "Gebruik ‘Herstel aankoop’ op het nieuwe apparaat. Trommels en metingen gaan alleen mee met een reservekopie van het apparaat, want wij hebben geen kopie.", del: "Je kunt elke meting, elke trommel en elk drumstel in de app verwijderen. Verwijder je de app, dan is alles weg." },
  ja: { intro: `お問い合わせは ${MAIL} まで。端末の機種、iOSのバージョン、Evenheadのバージョン、ドラムのサイズとラグの数、起きたことを書いてお送りください。`,
    topics: [
      ["たたいても数えられません", "リムから指2本分内側をスティックで1回たたき、響かせてください。画面中央の円が動くはずです。動かない場合は、「設定」でマイクの許可を確認し、通話を終了して、ほかのマイクの接続を解除してください。"],
      ["iPhoneはどこに置きますか？", "ラグ1の横のリム際に置きます。4、8、12ラグの場合は、ラグ1と2の間に置きます。その面の測定が終わるまで動かさないでください。"],
      ["2つのラグが同じ値ですが、ずれているのは片方だけです", "向かい合うラグは一緒に響きます。片方を調整してから、両方を再測定してください。"],
      ["張力を測れますか？", "いいえ。1つの面で各ラグ付近の音の高さを比較します。"],
    ], where: "設定", label: "購入を復元", paid: "フルバージョン",
    newDevice: "新しい端末で「購入を復元」を使ってください。ドラムと測定値は端末のバックアップでのみ移せます。開発者側に控えはありません。", del: "測定、ドラム、セットはアプリ内で削除できます。アプリを削除するとすべて消去されます。" },
  ko: { intro: `${MAIL} 로 문의하세요. iPhone 또는 iPad 모델, iOS 버전, Evenhead 버전, 드럼 크기와 러그 수, 발생한 문제를 함께 적어 주세요.`,
    topics: [
      ["쳐도 횟수가 올라가지 않습니다", "림에서 손가락 두 개 안쪽을 스틱으로 한 번 치고 울리게 두세요. 화면 가운데 원이 움직여야 합니다. 움직이지 않으면 설정에서 마이크 접근을 확인하고, 통화를 끝내고, 다른 마이크 연결을 해제하세요."],
      ["iPhone은 어디에 놓나요?", "러그 1 옆의 림 가까이에 놓으세요. 러그가 4, 8, 12개면 러그 1과 2 사이에 놓으세요. 헤드 측정이 끝날 때까지 그대로 두세요."],
      ["두 러그의 값이 같은데 하나만 어긋났습니다", "마주 보는 러그는 함께 울립니다. 하나를 조절한 뒤 둘 다 다시 측정하세요."],
      ["장력을 재나요?", "아니요. 한 헤드에서 각 러그 옆의 음높이를 비교합니다."],
    ], where: "설정", label: "구입 항목 복원", paid: "정식 버전",
    newDevice: "새 기기에서 ‘구입 항목 복원’을 사용하세요. 드럼과 측정값은 기기 백업으로만 옮길 수 있습니다. 개발자는 사본을 가지고 있지 않습니다.", del: "측정, 드럼, 세트는 앱에서 삭제할 수 있습니다. 앱을 삭제하면 모두 지워집니다." },
  "zh-Hant": { intro: `請寫信到 ${MAIL}，附上 iPhone 或 iPad 型號、iOS 版本、Evenhead 版本、鼓的尺寸與鼓耳數量，以及發生了什麼事。`,
    topics: [
      ["敲擊沒有被計入", "用鼓棒敲一下，距離鼓邊兩指寬，讓它響完。畫面中央的圓應該會動。如果沒有，請在「設定」檢查麥克風權限、結束通話，並中斷其他麥克風的連線。"],
      ["手機要放在哪裡？", "放在 1 號鼓耳旁的鼓邊。如果是 4、8 或 12 顆鼓耳，請放在 1 號和 2 號之間。整面鼓皮測完前不要移動。"],
      ["兩顆鼓耳讀數相同，但只有一顆沒調準", "相對的鼓耳會一起振動。先調其中一顆，再重測兩顆。"],
      ["可以測量張力嗎？", "不行。它比較的是同一面鼓皮上各顆鼓耳旁的音高。"],
    ], where: "設定", label: "回復購買項目", paid: "完整版",
    newDevice: "請在新裝置上使用「回復購買項目」。鼓和讀數只會隨裝置備份轉移，我們沒有你的資料副本。", del: "你可以在 App 內刪除任何測量、鼓或鼓組。刪除 App 會移除全部內容。" },
  "zh-Hans": { intro: `请写信到 ${MAIL}，附上 iPhone 或 iPad 型号、iOS 版本、Evenhead 版本、鼓的尺寸与鼓耳数量，以及发生了什么。`,
    topics: [
      ["敲击没有被计入", "用鼓棒敲一下，距离鼓边两指宽，让它响完。屏幕中央的圆应该会动。如果没有，请在“设置”中检查麦克风权限、结束通话，并断开其他麦克风。"],
      ["手机要放在哪里？", "放在 1 号鼓耳旁的鼓边。如果是 4、8 或 12 颗鼓耳，请放在 1 号和 2 号之间。整面鼓皮测完前不要移动。"],
      ["两颗鼓耳读数相同，但只有一颗没调准", "相对的鼓耳会一起振动。先调其中一颗，再重测两颗。"],
      ["可以测量张力吗？", "不可以。它比较的是同一面鼓皮上各颗鼓耳旁的音高。"],
    ], where: "设置", label: "恢复购买", paid: "完整版",
    newDevice: "请在新设备上使用“恢复购买”。鼓和读数只会随设备备份转移，我们没有你的数据副本。", del: "你可以在 App 内删除任何测量、鼓或鼓组。删除 App 会移除全部内容。" },
};

export const support: Record<string, LegalCopy> = Object.fromEntries(Object.entries(S).map(([lang, t]) => [lang, supportDoc(lang, {
  app, intro: t.intro, topics: t.topics.map(([h, a]) => ({ h, p: [a] })),
  restore: { where: t.where, label: t.label, paid: t.paid }, newDevice: [t.newDevice], del: [t.del],
})]));
