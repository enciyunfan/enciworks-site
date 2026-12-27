import type { GuideCopy } from "./types";

const NOTICE = "https://support.myharmony.com/en-ls/harmony-remote-manufacturing-update";
const OLD_SOFTWARE = "https://harmonyremote.com/";
const INCIDENT = "https://status.logitech.com/incidents/jx3py9j317wv";
const WESPEAK = "https://www.wespeakiot.com/logitech-harmony-cloud-outage/";
const SKIMWIRE = "https://www.skimwire.com/logitech-harmony-outage-not-working-what-to-do/";

export const harmonyStatus: Record<string, GuideCopy> = {
  en: {
    title: "Harmony Hub after discontinuation: what still works in 2026",
    description: "Logitech stopped making Harmony remotes in 2021. What a Harmony Hub still does, what depends on Logitech’s servers, and what the December 2026 outage showed.",
    h1: "What still works with a Harmony Hub, and what depends on Logitech",
    lead: "Logitech stopped making Harmony remotes in 2021, but its Harmony service was still running in late December 2026. A hub that is already set up can be controlled inside your home network. Setting up a hub, adding devices, the Harmony app and voice control all need Logitech’s servers.",
    blocks: [
      { h: "What needs Logitech’s servers", table: { stack: true, head: ["Task", "Needs Logitech’s servers", "During the December 2026 outage"], rows: [
        ["Set up a hub, or set it up again after a reset", "Yes", "Unavailable"],
        ["Add a device or change an activity", "Yes", "Unavailable"],
        ["Harmony mobile app", "Yes", "Unavailable"],
        ["Alexa and Google Assistant", "Yes", "Unavailable"],
        ["Start an activity or press a key inside your home network", "No", "Slow or not working for some owners"],
      ] }, after: ["The last column combines Logitech’s status page with what owners told the press. The sources are listed below."] },
      { h: "What Logitech has said and done", table: { stack: true, head: ["Date", "What happened"], rows: [
        ["April 10, 2021", "Logitech announces that it no longer makes Harmony remotes. It plans to continue service and support, and to maintain the database and software. It gives no end date."],
        ["May 28, 2025", "Support ends for the old Harmony Remote Software. About 40 older remotes keep their settings but can no longer be changed. The list runs from the Harmony 510 to the 1100i and does not include the Harmony Hub."],
        ["December 9 to 11, 2026", "Remote setup, the mobile app and voice control are unavailable for more than two days. Logitech calls it urgent system maintenance."],
        ["December 27, 2026", "Logitech’s status page lists all Harmony services as operational."],
      ] } },
      { h: "What the outage showed", p: [
        "Controlling a hub locally does not make it independent of the internet. During the outage some owners found that even their remote reacted late or not at all. According to press reports, the hub kept trying to reach servers that did not answer.",
        "Some owners got local control back by cutting the hub’s internet access and restarting it. Logitech has not confirmed that this works. Alexa and Google Assistant cannot reach the hub while it is blocked.",
      ] },
      { h: "What to do while everything works", ol: [
        "Check whether your remote is on Logitech’s list of models that can no longer be changed: https://harmonyremote.com/",
        "Add the devices and activities you need now. That is only possible while the servers are running.",
        "Do not reset a hub that works. Setting it up again needs Logitech’s servers.",
        "Reserve a fixed IP address for the hub in your router. You can then block its internet access quickly if the servers fail again, and lift the block afterwards.",
        "Try it once: disconnect the router from the internet for ten minutes and see which of your controls still react.",
        "Keep the original remote of every device.",
      ] },
      { h: "If the servers are switched off for good", p: [
        "Logitech has not announced this. If it happens, new devices could no longer be added with Logitech’s software. The activities already stored on the hub might go on working inside the home network, but nobody has promised that.",
        "Two open-source projects want to replace Logitech’s servers, Harmony-NG and Melodious. Both change the software on the hub, and an interrupted installation can leave it unusable. We have not tried either of them.",
      ] },
      { h: "Doing this from an iPhone or iPad", p: [
        "Keypane controls a hub inside your home network and does not use Logitech’s servers or an account. It cannot add devices to the hub. It was released after the December outage, so it has not been through one yet: https://enciworks.top/keypane/",
        "How the local connection works, with ports and router settings: https://enciworks.top/keypane/harmony-hub-local-control/",
      ] },
    ],
    sources: [
      { label: "Logitech: Harmony Remote Manufacturing, Service and Support Update", url: NOTICE },
      { label: "Logitech: Discontinuation of Logitech Harmony Remote Software, with the list of remotes", url: OLD_SOFTWARE },
      { label: "Logitech Status: Harmony incident, December 9 to 11, 2026", url: INCIDENT },
      { label: "WeSpeakIoT: Logitech Harmony cloud outage", url: WESPEAK },
      { label: "Skimwire: Logitech Harmony outage, what still works", url: SKIMWIRE },
      { label: "Harmony-NG on GitHub", url: "https://github.com/avias8/harmony-ng" },
      { label: "Melodious on GitHub", url: "https://github.com/schlambos/harmony-hub-control" },
    ],
    disclaimer: "Logitech and Harmony are trademarks of Logitech. This guide is independent and not affiliated with Logitech.",
  },
  de: {
    title: "Harmony Hub nach dem Aus: Was 2026 noch funktioniert",
    description: "Logitech baut seit 2021 keine Harmony-Fernbedienungen mehr. Was ein Harmony Hub noch kann, was an Logitechs Servern hängt und was der Ausfall im Dezember 2026 zeigte.",
    h1: "Was mit einem Harmony Hub noch geht und was von Logitech abhängt",
    lead: "Logitech stellt seit 2021 keine Harmony-Fernbedienungen mehr her, der Harmony-Dienst lief Ende Dezember 2026 aber noch. Ein eingerichteter Hub lässt sich im Heimnetz steuern. Für die Einrichtung, neue Geräte, die Harmony-App und die Sprachsteuerung braucht es Logitechs Server.",
    blocks: [
      { h: "Was Logitechs Server braucht", table: { stack: true, head: ["Aufgabe", "Braucht Logitechs Server", "Beim Ausfall im Dezember 2026"], rows: [
        ["Hub einrichten, auch nach dem Zurücksetzen", "Ja", "Nicht verfügbar"],
        ["Gerät hinzufügen oder Aktivität ändern", "Ja", "Nicht verfügbar"],
        ["Harmony-App", "Ja", "Nicht verfügbar"],
        ["Alexa und Google Assistant", "Ja", "Nicht verfügbar"],
        ["Im Heimnetz eine Aktivität starten oder eine Taste drücken", "Nein", "Bei manchen verzögert oder ohne Reaktion"],
      ] }, after: ["Die letzte Spalte verbindet Logitechs Statusseite mit Berichten von Nutzern in der Presse. Die Quellen stehen unten."] },
      { h: "Was Logitech gesagt und getan hat", table: { stack: true, head: ["Datum", "Was geschah"], rows: [
        ["10. April 2021", "Logitech gibt bekannt, keine Harmony-Fernbedienungen mehr herzustellen. Service und Support sollen weitergehen, Datenbank und Software weiter gepflegt werden. Ein Enddatum nennt Logitech nicht."],
        ["28. Mai 2025", "Der Support für die alte Harmony Remote Software endet. Rund 40 ältere Fernbedienungen behalten ihre Einstellungen, lassen sich aber nicht mehr ändern. Die Liste reicht von der Harmony 510 bis zur 1100i, der Harmony Hub steht nicht darauf."],
        ["9. bis 12. Dezember 2026", "Einrichtung, App und Sprachsteuerung fallen für mehr als zwei Tage aus. Logitech spricht von dringenden Wartungsarbeiten."],
        ["27. Dezember 2026", "Logitechs Statusseite meldet alle Harmony-Dienste als verfügbar."],
      ] } },
      { h: "Was der Ausfall gezeigt hat", p: [
        "Lokale Steuerung macht einen Hub nicht unabhängig vom Internet. Während des Ausfalls reagierte bei manchen selbst die Fernbedienung verspätet oder gar nicht. Laut Presseberichten versuchte der Hub immer wieder, Server zu erreichen, die nicht antworteten.",
        "Einige bekamen die lokale Steuerung zurück, indem sie dem Hub den Internetzugang sperrten und ihn neu starteten. Logitech hat nicht bestätigt, dass das funktioniert. Solange die Sperre besteht, erreichen Alexa und Google Assistant den Hub nicht.",
      ] },
      { h: "Was Sie jetzt tun können, solange alles läuft", ol: [
        "Prüfen Sie, ob Ihre Fernbedienung auf Logitechs Liste der Modelle steht, die sich nicht mehr ändern lassen: https://harmonyremote.com/",
        "Legen Sie benötigte Geräte und Aktivitäten jetzt an. Das geht nur, solange die Server laufen.",
        "Setzen Sie einen funktionierenden Hub nicht zurück. Für die neue Einrichtung braucht es Logitechs Server.",
        "Reservieren Sie im Router eine feste IP-Adresse für den Hub. Dann können Sie ihm beim nächsten Ausfall schnell das Internet sperren und die Sperre danach wieder aufheben.",
        "Probieren Sie es einmal aus: Trennen Sie den Router für zehn Minuten vom Internet und sehen Sie nach, was noch reagiert.",
        "Heben Sie die Originalfernbedienung jedes Geräts auf.",
      ] },
      { h: "Falls die Server endgültig abgeschaltet werden", p: [
        "Angekündigt hat Logitech das nicht. In diesem Fall ließen sich mit Logitechs Software keine neuen Geräte mehr hinzufügen. Die auf dem Hub gespeicherten Aktivitäten könnten im Heimnetz weiter funktionieren, versprochen hat das aber niemand.",
        "Zwei Open-Source-Projekte wollen Logitechs Server ersetzen, Harmony-NG und Melodious. Beide verändern die Software auf dem Hub, und eine unterbrochene Installation kann ihn unbrauchbar machen. Wir haben keines davon ausprobiert.",
      ] },
      { h: "Mit iPhone oder iPad", p: [
        "Keypane steuert einen Hub im Heimnetz, ohne Logitechs Server und ohne Konto. Neue Geräte kann die App nicht auf dem Hub anlegen. Sie erschien erst nach dem Ausfall im Dezember und hat deshalb noch keinen miterlebt: https://enciworks.top/keypane/de/",
        "Wie die lokale Verbindung funktioniert, mit Ports und Router-Einstellungen: https://enciworks.top/keypane/de/harmony-hub-local-control/",
      ] },
    ],
    sources: [
      { label: "Logitech: Harmony Remote Manufacturing, Service and Support Update, englisch", url: NOTICE },
      { label: "Logitech: Ende der Harmony Remote Software, mit Modellliste, englisch", url: OLD_SOFTWARE },
      { label: "Logitech Status: Harmony-Störung im Dezember 2026, englisch", url: INCIDENT },
      { label: "WeSpeakIoT: Ausfall der Harmony-Cloud, englisch", url: WESPEAK },
      { label: "Skimwire: Was beim Harmony-Ausfall noch funktionierte, englisch", url: SKIMWIRE },
      { label: "Harmony-NG auf GitHub", url: "https://github.com/avias8/harmony-ng" },
      { label: "Melodious auf GitHub", url: "https://github.com/schlambos/harmony-hub-control" },
    ],
    disclaimer: "Logitech und Harmony sind Marken von Logitech. Diese Anleitung ist unabhängig und steht nicht mit Logitech in Verbindung.",
  },
};
