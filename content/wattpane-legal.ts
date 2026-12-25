import type { LegalCopy } from "./types";

const PRIVACY = "https://www.apple.com/legal/privacy/";
const REFUND = "https://reportaproblem.apple.com";
const MAIL = "wecwinning@gmail.com";

export const privacy: Record<string, LegalCopy> = {
  en: {
    title: "Wattpane privacy policy",
    meta: "Effective {effective}. Last updated {updated}.",
    intro: "Wattpane does not send any data to us. There is no account, no advertising, no analytics and no tracking, and the app contains no third-party SDKs.",
    blocks: [
      { h: "What stays on your device", p: ["Device addresses, settings, recorded readings and your electricity tariff are stored only on your iPhone or iPad. If you connect a sonnenBatterie, its access token is kept in the iOS Keychain, together with the certificates you chose to trust.", "If you back up your device, Apple includes the app’s stored data in your backup under Apple’s own terms. The token and certificates are marked for this device only and do not move to a new one."] },
      { h: "Local Network permission", p: ["Wattpane uses this permission to find and read the energy devices you add. It communicates only with those devices, on your own network, and only to read. Public internet addresses are refused.", "If you decline, the Demo House still works, but Wattpane cannot read real devices."] },
      { h: "When something leaves your device", p: ["Only when you choose to share a CSV file or a diagnostic snapshot. You decide where it goes. A CSV file contains your recorded readings. Tokens, serial numbers, MAC addresses and public IP addresses are removed from a snapshot before it is written."] },
      { h: "Purchases", p: [`Purchases are handled by Apple. The app only learns whether Wattpane Pro is unlocked. We never see your payment details. Apple’s privacy policy applies: ${PRIVACY}`] },
      { h: "Deleting your data", p: ["In Devices & Settings, “Delete recorded history” erases the readings. Open a device and choose “Remove Device” to delete its address, token and trusted certificate.", "Deleting the app removes the readings and settings stored in it. iOS may keep Keychain entries after an app is deleted, so remove your devices in Wattpane first. Copies you exported or backed up are not removed."] },
      { h: "If you email us", p: ["We use your address and message only to reply. Email is handled by Google (Gmail). Ask us at any time to delete the conversation."] },
      { h: "Changes", p: ["If the app starts handling data differently, we will update this page before that version is released."] },
      { h: "Contact", p: [`Enci Wang, ${MAIL}`] },
    ],
  },
  de: {
    title: "Datenschutzerklärung für Wattpane",
    meta: "Gültig ab {effective}. Zuletzt geändert am {updated}.",
    intro: "Wattpane sendet uns keine Daten. Es gibt kein Konto, keine Werbung, keine Analyse und kein Tracking, und die App enthält keine SDKs von Dritten.",
    blocks: [
      { h: "Was auf Ihrem Gerät bleibt", p: ["Geräteadressen, Einstellungen, aufgezeichnete Messwerte und Ihr Stromtarif werden nur auf Ihrem iPhone oder iPad gespeichert. Wenn Sie eine sonnenBatterie verbinden, liegt deren Zugangs-Token im iOS-Schlüsselbund, ebenso die Zertifikate, denen Sie vertraut haben.", "Wenn Sie Ihr Gerät sichern, nimmt Apple die gespeicherten Daten der App nach den eigenen Bedingungen von Apple in das Backup auf. Token und Zertifikate sind nur für dieses Gerät bestimmt und werden nicht auf ein neues übertragen."] },
      { h: "Berechtigung „Lokales Netzwerk“", p: ["Wattpane nutzt diese Berechtigung, um die von Ihnen hinzugefügten Energiegeräte zu finden und auszulesen. Die App kommuniziert nur mit diesen Geräten, nur in Ihrem eigenen Netz und nur lesend. Öffentliche Internetadressen werden abgelehnt.", "Wenn Sie ablehnen, funktioniert das Demo-Haus weiterhin, echte Geräte kann Wattpane dann aber nicht lesen."] },
      { h: "Wann etwas Ihr Gerät verlässt", p: ["Nur wenn Sie selbst eine CSV-Datei oder einen Diagnose-Schnappschuss teilen. Sie entscheiden, wohin. Eine CSV-Datei enthält Ihre aufgezeichneten Messwerte. Aus dem Schnappschuss werden Token, Seriennummern, MAC-Adressen und öffentliche IP-Adressen entfernt, bevor er geschrieben wird."] },
      { h: "Käufe", p: [`Käufe wickelt Apple ab. Die App erfährt nur, ob Wattpane Pro freigeschaltet ist. Ihre Zahlungsdaten sehen wir nie. Es gilt die Datenschutzrichtlinie von Apple: ${PRIVACY}`] },
      { h: "Daten löschen", p: ["Unter „Geräte & Optionen“ löscht „Aufzeichnungen löschen“ die Messwerte. Öffnen Sie ein Gerät und wählen Sie „Gerät entfernen“, um Adresse, Token und vertrautes Zertifikat zu löschen.", "Mit dem Löschen der App verschwinden die darin gespeicherten Messwerte und Einstellungen. Einträge im Schlüsselbund kann iOS auch danach behalten, entfernen Sie Ihre Geräte deshalb zuerst in Wattpane. Exportierte oder gesicherte Kopien bleiben erhalten."] },
      { h: "Wenn Sie uns schreiben", p: ["Wir verwenden Ihre Adresse und Nachricht nur für die Antwort. Unsere E-Mail läuft über Google (Gmail). Sie können uns jederzeit bitten, die Unterhaltung zu löschen."] },
      { h: "Änderungen", p: ["Wenn die App künftig anders mit Daten umgeht, aktualisieren wir diese Seite, bevor die neue Version erscheint."] },
      { h: "Kontakt", p: [`Enci Wang, ${MAIL}`] },
    ],
  },
  fr: {
    title: "Politique de confidentialité de Wattpane",
    meta: "En vigueur depuis le {effective}. Dernière mise à jour le {updated}.",
    intro: "Wattpane ne nous envoie aucune donnée. Il n’y a ni compte, ni publicité, ni statistiques, ni suivi, et l’app ne contient aucun SDK tiers.",
    blocks: [
      { h: "Ce qui reste sur votre appareil", p: ["Les adresses des appareils, les réglages, les relevés enregistrés et votre tarif d’électricité sont stockés uniquement sur votre iPhone ou iPad. Si vous connectez une sonnenBatterie, son jeton d’accès est conservé dans le trousseau iOS, avec les certificats que vous avez choisi d’approuver.", "Si vous sauvegardez votre appareil, Apple inclut les données de l’app dans la sauvegarde, selon ses propres conditions. Le jeton et les certificats sont réservés à cet appareil et ne sont pas transférés vers un nouveau."] },
      { h: "Autorisation Réseau local", p: ["Wattpane utilise cette autorisation pour trouver et lire les appareils d’énergie que vous ajoutez. L’app communique uniquement avec ces appareils, sur votre propre réseau et en lecture seule. Les adresses Internet publiques sont refusées.", "Si vous refusez, la maison démo fonctionne toujours, mais Wattpane ne peut pas lire d’appareils réels."] },
      { h: "Quand quelque chose quitte votre appareil", p: ["Uniquement lorsque vous choisissez de partager un fichier CSV ou un instantané de diagnostic. Vous décidez de sa destination. Un fichier CSV contient vos relevés enregistrés. Les jetons, numéros de série, adresses MAC et adresses IP publiques sont retirés de l’instantané avant son écriture."] },
      { h: "Achats", p: [`Les achats sont gérés par Apple. L’app sait seulement si Wattpane Pro est débloqué. Nous ne voyons jamais vos données de paiement. La politique de confidentialité d’Apple s’applique : ${PRIVACY}`] },
      { h: "Supprimer vos données", p: ["Dans « Appareils et réglages », « Supprimer l’historique enregistré » efface les relevés. Ouvrez un appareil et choisissez « Supprimer l’appareil » pour effacer son adresse, son jeton et le certificat approuvé.", "Supprimer l’app efface les relevés et réglages qu’elle contient. iOS peut conserver des éléments du trousseau après la suppression d’une app : supprimez donc d’abord vos appareils dans Wattpane. Les copies exportées ou sauvegardées ne sont pas effacées."] },
      { h: "Si vous nous écrivez", p: ["Nous utilisons votre adresse et votre message uniquement pour répondre. Nos e-mails passent par Google (Gmail). Vous pouvez nous demander à tout moment de supprimer la conversation."] },
      { h: "Modifications", p: ["Si l’app traite un jour les données autrement, nous mettrons cette page à jour avant la publication de la version concernée."] },
      { h: "Contact", p: [`Enci Wang, ${MAIL}`] },
    ],
  },
  it: {
    title: "Informativa sulla privacy di Wattpane",
    meta: "In vigore dal {effective}. Ultimo aggiornamento: {updated}.",
    intro: "Wattpane non ci invia alcun dato. Non ci sono account, pubblicità, statistiche o tracciamento e l’app non contiene SDK di terze parti.",
    blocks: [
      { h: "Che cosa resta sul tuo dispositivo", p: ["Indirizzi dei dispositivi, impostazioni, letture registrate e tariffa elettrica sono salvati solo sul tuo iPhone o iPad. Se colleghi una sonnenBatterie, il suo token di accesso è custodito nel Portachiavi di iOS insieme ai certificati che hai scelto di autorizzare.", "Se esegui il backup del dispositivo, Apple include i dati dell’app nel backup secondo le proprie condizioni. Token e certificati sono riservati a questo dispositivo e non passano a uno nuovo."] },
      { h: "Autorizzazione Rete locale", p: ["Wattpane usa questa autorizzazione per trovare e leggere i dispositivi energetici che aggiungi. Comunica solo con quei dispositivi, sulla tua rete e in sola lettura. Gli indirizzi internet pubblici vengono rifiutati.", "Se rifiuti, la casa demo continua a funzionare, ma Wattpane non può leggere dispositivi reali."] },
      { h: "Quando qualcosa lascia il dispositivo", p: ["Solo quando scegli di condividere un file CSV o un’istantanea diagnostica. Decidi tu dove inviarli. Un file CSV contiene le letture registrate. Token, numeri di serie, indirizzi MAC e indirizzi IP pubblici vengono rimossi dall’istantanea prima che sia scritta."] },
      { h: "Acquisti", p: [`Gli acquisti sono gestiti da Apple. L’app sa soltanto se Wattpane Pro è sbloccato. Non vediamo mai i tuoi dati di pagamento. Si applica l’informativa sulla privacy di Apple: ${PRIVACY}`] },
      { h: "Eliminare i tuoi dati", p: ["In «Dispositivi e opzioni», «Elimina la cronologia registrata» cancella le letture. Apri un dispositivo e scegli «Rimuovi dispositivo» per eliminarne indirizzo, token e certificato autorizzato.", "Eliminando l’app si cancellano le letture e le impostazioni salvate al suo interno. iOS può conservare elementi del Portachiavi anche dopo, quindi rimuovi prima i dispositivi in Wattpane. Le copie esportate o salvate nei backup non vengono cancellate."] },
      { h: "Se ci scrivi", p: ["Usiamo il tuo indirizzo e il messaggio solo per rispondere. La posta è gestita da Google (Gmail). Puoi chiederci in qualsiasi momento di eliminare la conversazione."] },
      { h: "Modifiche", p: ["Se l’app inizierà a trattare i dati in modo diverso, aggiorneremo questa pagina prima di pubblicare quella versione."] },
      { h: "Contatti", p: [`Enci Wang, ${MAIL}`] },
    ],
  },
  es: {
    title: "Política de privacidad de Wattpane",
    meta: "En vigor desde el {effective}. Última actualización: {updated}.",
    intro: "Wattpane no nos envía ningún dato. No hay cuenta, publicidad, analítica ni seguimiento, y la app no contiene SDK de terceros.",
    blocks: [
      { h: "Qué se queda en tu dispositivo", p: ["Las direcciones de los dispositivos, los ajustes, las lecturas registradas y tu tarifa eléctrica se guardan solo en tu iPhone o iPad. Si conectas una sonnenBatterie, su token de acceso se guarda en el llavero de iOS, junto con los certificados en los que hayas confiado.", "Si haces una copia de seguridad, Apple incluye en ella los datos de la app según sus propias condiciones. El token y los certificados son exclusivos de este dispositivo y no pasan a uno nuevo."] },
      { h: "Permiso de red local", p: ["Wattpane usa este permiso para encontrar y leer los dispositivos de energía que añades. Solo se comunica con ellos, en tu propia red y únicamente para leer. Rechaza las direcciones públicas de internet.", "Si no lo concedes, la casa demo sigue funcionando, pero Wattpane no puede leer dispositivos reales."] },
      { h: "Cuándo sale algo de tu dispositivo", p: ["Solo cuando decides compartir un archivo CSV o una captura de diagnóstico. Tú eliges el destino. Un CSV contiene tus lecturas registradas. Los tokens, números de serie, direcciones MAC y direcciones IP públicas se eliminan de la captura antes de escribirla."] },
      { h: "Compras", p: [`Apple gestiona las compras. La app solo sabe si Wattpane Pro está desbloqueado. Nunca vemos tus datos de pago. Se aplica la política de privacidad de Apple: ${PRIVACY}`] },
      { h: "Eliminar tus datos", p: ["En «Dispositivos y ajustes», «Eliminar el historial registrado» borra las lecturas. Abre un dispositivo y elige «Quitar dispositivo» para borrar su dirección, su token y el certificado de confianza.", "Al eliminar la app se borran las lecturas y los ajustes guardados en ella. iOS puede conservar elementos del llavero después, así que quita antes tus dispositivos en Wattpane. Las copias exportadas o incluidas en una copia de seguridad no se borran."] },
      { h: "Si nos escribes", p: ["Usamos tu dirección y tu mensaje solo para responder. El correo lo gestiona Google (Gmail). Puedes pedirnos en cualquier momento que borremos la conversación."] },
      { h: "Cambios", p: ["Si la app empieza a tratar los datos de otra forma, actualizaremos esta página antes de publicar esa versión."] },
      { h: "Contacto", p: [`Enci Wang, ${MAIL}`] },
    ],
  },
};

export const support: Record<string, LegalCopy> = {
  en: {
    title: "Wattpane support",
    meta: "Last updated {updated}.",
    intro: `Write to ${MAIL}. Please include your iPhone or iPad model, the iOS version, the Wattpane version, the brand and model of your energy device, and what happened.`,
    blocks: [
      { h: "Wattpane cannot reach my device", ul: ["In the iOS Settings app, open Privacy & Security, then Local Network, and make sure Wattpane is on.", "Check that the iPhone or iPad is on the same home network as the energy device.", "Switch on the local interface in the device: Solar API for Fronius, Modbus TCP for KOSTAL Plenticore, Local HTTP API v2 for go-e, or the JSON Read API for sonnenBatterie, which also needs its token.", "If the device answers but the values look wrong, export a diagnostic snapshot under Devices & Settings and attach it to your email."] },
      { h: "Restore a purchase", p: ["Open Devices & Settings and tap “Restore Purchases”. Use the Apple Account you bought Wattpane Pro with. It is a one-time purchase, so you do not pay again."] },
      { h: "Refunds", p: [`Apple handles billing and refunds. Request one at ${REFUND}. We cannot issue refunds ourselves.`] },
      { h: "Family Sharing", p: ["Family Sharing is not available for Wattpane Pro."] },
      { h: "Moving to a new iPhone or iPad", p: ["Use “Restore Purchases” on the new device. The sonnen token does not move with a backup, so enter it again."] },
      { h: "Delete readings or a device", p: ["Under Devices & Settings, “Delete recorded history” erases the readings and keeps your devices. To delete a device, open it and choose “Remove Device”."] },
      { h: "Alerts and control", p: ["Wattpane only reads. It cannot change settings on your equipment and does not send safety or outage alerts. It is not a billing-grade meter."] },
    ],
  },
  de: {
    title: "Support für Wattpane",
    meta: "Zuletzt geändert am {updated}.",
    intro: `Schreiben Sie an ${MAIL}. Bitte nennen Sie Ihr iPhone- oder iPad-Modell, die iOS-Version, die Wattpane-Version, Marke und Modell Ihres Energiegeräts und was passiert ist.`,
    blocks: [
      { h: "Wattpane erreicht mein Gerät nicht", ul: ["Öffnen Sie in den iOS-Einstellungen „Datenschutz & Sicherheit“ und dann „Lokales Netzwerk“. Wattpane muss dort eingeschaltet sein.", "Prüfen Sie, ob iPhone oder iPad im selben Heimnetz ist wie das Energiegerät.", "Schalten Sie die lokale Schnittstelle am Gerät ein: Solar API bei Fronius, Modbus TCP beim KOSTAL Plenticore, lokale HTTP API v2 bei go-e oder die JSON Read API bei der sonnenBatterie, die zusätzlich ihr Token benötigt.", "Antwortet das Gerät, aber die Werte wirken falsch, exportieren Sie unter „Geräte & Optionen“ einen Diagnose-Schnappschuss und hängen Sie ihn an die E-Mail an."] },
      { h: "Kauf wiederherstellen", p: ["Öffnen Sie „Geräte & Optionen“ und tippen Sie auf „Käufe wiederherstellen“. Verwenden Sie den Apple Account, mit dem Sie Wattpane Pro gekauft haben. Es ist ein einmaliger Kauf, Sie zahlen also nicht erneut."] },
      { h: "Erstattung", p: [`Abrechnung und Erstattung übernimmt Apple. Beantragen Sie sie unter ${REFUND}. Wir selbst können nichts erstatten.`] },
      { h: "Familienfreigabe", p: ["Die Familienfreigabe ist für Wattpane Pro nicht verfügbar."] },
      { h: "Wechsel auf ein neues iPhone oder iPad", p: ["Nutzen Sie auf dem neuen Gerät „Käufe wiederherstellen“. Das sonnen-Token wird nicht mit einem Backup übertragen, geben Sie es dort neu ein."] },
      { h: "Messwerte oder ein Gerät löschen", p: ["Unter „Geräte & Optionen“ löscht „Aufzeichnungen löschen“ die Messwerte, Ihre Geräte bleiben erhalten. Um ein Gerät zu löschen, öffnen Sie es und wählen „Gerät entfernen“."] },
      { h: "Warnungen und Steuerung", p: ["Wattpane liest nur. Die App kann keine Einstellungen an Ihrer Anlage ändern, warnt nicht bei Störungen oder Gefahren und ist kein geeichter Stromzähler."] },
    ],
  },
  fr: {
    title: "Assistance Wattpane",
    meta: "Dernière mise à jour le {updated}.",
    intro: `Écrivez à ${MAIL}. Indiquez le modèle de votre iPhone ou iPad, la version d’iOS, la version de Wattpane, la marque et le modèle de votre appareil d’énergie, et ce qui s’est passé.`,
    blocks: [
      { h: "Wattpane ne trouve pas mon appareil", ul: ["Dans l’app Réglages d’iOS, ouvrez « Confidentialité et sécurité », puis « Réseau local », et vérifiez que Wattpane est activé.", "Vérifiez que l’iPhone ou l’iPad est sur le même réseau domestique que l’appareil d’énergie.", "Activez l’interface locale de l’appareil : Solar API pour Fronius, Modbus TCP pour KOSTAL Plenticore, API HTTP locale v2 pour go-e, ou JSON Read API pour sonnenBatterie, qui demande aussi son jeton.", "Si l’appareil répond mais que les valeurs semblent fausses, exportez un instantané de diagnostic dans « Appareils et réglages » et joignez-le à votre e-mail."] },
      { h: "Restaurer un achat", p: ["Ouvrez « Appareils et réglages » et touchez « Restaurer les achats ». Utilisez le compte Apple avec lequel vous avez acheté Wattpane Pro. C’est un achat unique : vous ne payez pas une seconde fois."] },
      { h: "Remboursements", p: [`Apple gère la facturation et les remboursements. Faites votre demande sur ${REFUND}. Nous ne pouvons pas rembourser nous-mêmes.`] },
      { h: "Partage familial", p: ["Le partage familial n’est pas disponible pour Wattpane Pro."] },
      { h: "Changer d’iPhone ou d’iPad", p: ["Utilisez « Restaurer les achats » sur le nouvel appareil. Le jeton sonnen n’est pas transféré avec une sauvegarde : saisissez-le à nouveau."] },
      { h: "Supprimer les relevés ou un appareil", p: ["Dans « Appareils et réglages », « Supprimer l’historique enregistré » efface les relevés et conserve vos appareils. Pour supprimer un appareil, ouvrez-le et choisissez « Supprimer l’appareil »."] },
      { h: "Alertes et commande", p: ["Wattpane lit seulement. L’app ne peut modifier aucun réglage de votre installation, n’envoie pas d’alerte de sécurité ou de panne et ne remplace pas un compteur de facturation."] },
    ],
  },
  it: {
    title: "Assistenza Wattpane",
    meta: "Ultimo aggiornamento: {updated}.",
    intro: `Scrivi a ${MAIL}. Indica il modello di iPhone o iPad, la versione di iOS, la versione di Wattpane, marca e modello del dispositivo energetico e che cosa è successo.`,
    blocks: [
      { h: "Wattpane non raggiunge il mio dispositivo", ul: ["Nell’app Impostazioni di iOS apri «Privacy e sicurezza», poi «Rete locale», e controlla che Wattpane sia attiva.", "Controlla che iPhone o iPad sia sulla stessa rete di casa del dispositivo energetico.", "Attiva l’interfaccia locale del dispositivo: Solar API per Fronius, Modbus TCP per KOSTAL Plenticore, API HTTP locale v2 per go-e oppure JSON Read API per sonnenBatterie, che richiede anche il token.", "Se il dispositivo risponde ma i valori sembrano sbagliati, esporta un’istantanea diagnostica da «Dispositivi e opzioni» e allegala all’e-mail."] },
      { h: "Ripristinare un acquisto", p: ["Apri «Dispositivi e opzioni» e tocca «Ripristina acquisti». Usa l’account Apple con cui hai acquistato Wattpane Pro. È un acquisto una tantum, quindi non paghi di nuovo."] },
      { h: "Rimborsi", p: [`Fatturazione e rimborsi sono gestiti da Apple. Fai richiesta su ${REFUND}. Noi non possiamo emettere rimborsi.`] },
      { h: "In famiglia", p: ["«In famiglia» non è disponibile per Wattpane Pro."] },
      { h: "Passare a un nuovo iPhone o iPad", p: ["Usa «Ripristina acquisti» sul nuovo dispositivo. Il token sonnen non passa con il backup, quindi inseriscilo di nuovo."] },
      { h: "Eliminare le letture o un dispositivo", p: ["In «Dispositivi e opzioni», «Elimina la cronologia registrata» cancella le letture e conserva i dispositivi. Per eliminare un dispositivo, aprilo e scegli «Rimuovi dispositivo»."] },
      { h: "Avvisi e controllo", p: ["Wattpane legge soltanto. Non può modificare le impostazioni del tuo impianto, non invia avvisi di sicurezza o di guasto e non è un contatore omologato."] },
    ],
  },
  es: {
    title: "Soporte de Wattpane",
    meta: "Última actualización: {updated}.",
    intro: `Escribe a ${MAIL}. Indica el modelo de iPhone o iPad, la versión de iOS, la versión de Wattpane, la marca y el modelo de tu dispositivo de energía y qué ha ocurrido.`,
    blocks: [
      { h: "Wattpane no encuentra mi dispositivo", ul: ["En la app Ajustes de iOS, abre «Privacidad y seguridad» y después «Red local», y comprueba que Wattpane está activada.", "Comprueba que el iPhone o iPad está en la misma red doméstica que el dispositivo de energía.", "Activa la interfaz local del dispositivo: Solar API en Fronius, Modbus TCP en KOSTAL Plenticore, API HTTP local v2 en go-e o JSON Read API en sonnenBatterie, que además necesita su token.", "Si el dispositivo responde pero los valores parecen incorrectos, exporta una captura de diagnóstico desde «Dispositivos y ajustes» y adjúntala al correo."] },
      { h: "Restaurar una compra", p: ["Abre «Dispositivos y ajustes» y toca «Restaurar compras». Usa la cuenta de Apple con la que compraste Wattpane Pro. Es un pago único, así que no vuelves a pagar."] },
      { h: "Reembolsos", p: [`Apple gestiona los cobros y los reembolsos. Solicítalo en ${REFUND}. Nosotros no podemos emitir reembolsos.`] },
      { h: "En familia", p: ["«En familia» no está disponible para Wattpane Pro."] },
      { h: "Cambiar de iPhone o iPad", p: ["Usa «Restaurar compras» en el nuevo dispositivo. El token de sonnen no se transfiere con la copia de seguridad, así que introdúcelo de nuevo."] },
      { h: "Eliminar lecturas o un dispositivo", p: ["En «Dispositivos y ajustes», «Eliminar el historial registrado» borra las lecturas y conserva los dispositivos. Para eliminar un dispositivo, ábrelo y elige «Quitar dispositivo»."] },
      { h: "Avisos y control", p: ["Wattpane solo lee. No puede cambiar ajustes de tu instalación, no envía avisos de seguridad ni de averías y no es un contador homologado."] },
    ],
  },
};
