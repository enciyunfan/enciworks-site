import type { GuideCopy } from "./types";

const FRONIUS = "https://www.fronius.com/en/~/downloads/Solar%20Energy/Operating%20Instructions/42,0410,2012.pdf";
const FRONIUS_GEN24 = "https://manuals.fronius.com/html/4204260315/en-US.html";
const KOSTAL = "https://documents.kostal.com/PLENTICORE-G3/BA/en-GB/473015051.html";
const KOSTAL_PDF = "https://www.kostal-solar-electric.com/fileadmin/downloadcenter/kse/BA/Protokollbeschreibung/BA_KOSTAL_Interface_MODBUS-TCP_SunSpec_with_Control.pdf";
const GOE = "https://github.com/goecharger/go-eCharger-API-v2/blob/main/http-en.md";
const GOE_DE = "https://github.com/goecharger/go-eCharger-API-v2/blob/main/http-de.md";
const LOGITECH = "https://support.myharmony.com/en-ls/harmony-remote-manufacturing-update";
const PAGAT = "https://www.pagat.com/adders/crib6.html";
const GPMF = "https://github.com/gopro/gpmf-parser";
const AIM = "https://www.aim-sportline.com/docs/racestudio3/html/index.html";

export const supportedInverters: Record<string, GuideCopy> = {
  en: {
    title: "Local interfaces of Fronius, KOSTAL, go-e and sonnen",
    description: "How to switch on and read the local interfaces of Fronius, KOSTAL Plenticore, go-e Charger and sonnenBatterie: paths, ports, tokens and limits.",
    h1: "How to read Fronius, KOSTAL, go-e and sonnen over your own network",
    lead: "All four makes answer requests inside the home network, without their cloud. You have to switch the interface on first. The table shows what each one is called and where it listens.",
    blocks: [
      { h: "At a glance", table: { stack: true, head: ["Device", "Interface", "Address", "Needs"], rows: [
        ["Fronius Symo, Primo, GEN24", "Solar API v1", "`GET /solar_api/v1/GetPowerFlowRealtimeData.fcgi`", "Solar API switched on"],
        ["KOSTAL Plenticore", "Modbus TCP", "port `1502`, unit ID `71`", "Modbus switched on"],
        ["go-e Charger", "HTTP API v2", "`GET /api/status`", "HTTP API v2 switched on"],
        ["sonnenBatterie", "Read API v2", "`GET /api/v2/latestdata`", "Read API switched on, and its token"],
      ] } },
      { h: "Fronius", ol: ["Type the inverter’s IP address into a browser on the same Wi-Fi.", "Open Communication, then Solar API, and switch on “Activate communication via Solar API”.", "Open the address from the table. The reply is JSON."],
        after: ["On GEN24 inverters with newer firmware, the interface is off when the inverter is delivered.", "The site values are `P_PV` for generation, `P_Grid` for the grid, `P_Akku` for the battery and `P_Load` for consumption. GEN24 inverters may redirect to HTTPS with a certificate they issued themselves, so a client has to let you confirm it."] },
      { h: "KOSTAL Plenticore", ol: ["Open the inverter’s web interface and sign in as plant owner.", "Open Settings, then Modbus/SunSpec (TCP), and activate Modbus.", "Connect to port 1502 with unit ID 71."],
        after: ["KOSTAL’s default byte order is little-endian. If the values look impossible, the inverter may be set to big-endian. The inverter answers with registers rather than text, so you need a program that speaks Modbus."] },
      { h: "go-e Charger", p: ["Switch on the HTTP API v2 in the go-e app. A request can be limited to the values you need, which go-e recommends to reduce the load on the charger:"], code: "http://<charger-ip>/api/status?filter=car,nrg,alw,amp", after: ["Older chargers without API v2 answer at `/status` instead."] },
      { h: "sonnenBatterie", ol: ["Type the battery’s IP address into a browser on the same Wi-Fi and sign in.", "Open Software-Integration, switch on the Read API and copy the token.", "Send the token with each request in the header `Auth-Token`."],
        after: ["The reply contains two charge levels. `USOC` is the part you can use, `RSOC` the level of the cells."] },
      { h: "If a device does not answer", ul: ["Check that both are on the same network. Guest Wi-Fi is often separated.", "Give the device a fixed address in the router, so that it does not change.", "Do not open these ports to the internet. To look in from outside, connect to your home network through your router’s VPN first."] },
      { h: "Where this stops", p: ["The steps cover reading values, not control. Menu names can differ between firmware versions. We do not list KOSTAL series other than the Plenticore, and we found no public interface document from sonnen to link to."] },
      { h: "Seeing the values on an iPhone or iPad", p: ["Wattpane reads these four interfaces and shows them as one picture. One device is free: https://enciworks.top/wattpane/"] },
    ],
    sources: [
      { label: "Fronius: Solar API V1, PDF", url: FRONIUS },
      { label: "Fronius: Symo GEN24 operating instructions", url: FRONIUS_GEN24 },
      { label: "KOSTAL: Modbus/SunSpec (TCP), Plenticore G3 manual", url: KOSTAL },
      { label: "KOSTAL: interface description Modbus (TCP) and SunSpec, PDF", url: KOSTAL_PDF },
      { label: "go-e: HTTP API v2", url: GOE },
    ],
    disclaimer: "Fronius, KOSTAL, go-e and sonnen are trademarks of their owners. This guide is independent and not affiliated with any of them.",
  },
  de: {
    title: "Lokale Schnittstellen von Fronius, KOSTAL, go-e und sonnen",
    description: "So schalten Sie die lokalen Schnittstellen von Fronius, KOSTAL Plenticore, go-e Charger und sonnenBatterie ein und lesen sie aus: Pfade, Ports, Token.",
    h1: "Fronius, KOSTAL, go-e und sonnen im eigenen Netz auslesen",
    lead: "Alle vier Marken antworten im Heimnetz auch ohne ihre Cloud. Die Schnittstelle muss vorher eingeschaltet werden. Die Tabelle zeigt, wie sie jeweils heißt und wo sie zu erreichen ist.",
    blocks: [
      { h: "Auf einen Blick", table: { stack: true, head: ["Gerät", "Schnittstelle", "Adresse", "Voraussetzung"], rows: [
        ["Fronius Symo, Primo, GEN24", "Solar API v1", "`GET /solar_api/v1/GetPowerFlowRealtimeData.fcgi`", "Solar API eingeschaltet"],
        ["KOSTAL Plenticore", "Modbus TCP", "Port `1502`, Unit-ID `71`", "Modbus eingeschaltet"],
        ["go-e Charger", "HTTP API v2", "`GET /api/status`", "HTTP API v2 eingeschaltet"],
        ["sonnenBatterie", "Read API v2", "`GET /api/v2/latestdata`", "Read API eingeschaltet, dazu das Token"],
      ] } },
      { h: "Fronius", ol: ["Geben Sie die IP-Adresse des Wechselrichters in einen Browser im selben WLAN ein.", "Öffnen Sie Kommunikation, dann Solar API, und schalten Sie die Kommunikation über Solar API ein.", "Rufen Sie die Adresse aus der Tabelle auf. Die Antwort ist JSON."],
        after: ["Bei GEN24-Geräten mit neuerer Firmware ist die Schnittstelle ab Werk ausgeschaltet.", "Die Anlagenwerte heißen `P_PV` für die Erzeugung, `P_Grid` für das Netz, `P_Akku` für den Speicher und `P_Load` für den Verbrauch. GEN24-Geräte leiten unter Umständen auf HTTPS mit einem selbst ausgestellten Zertifikat um. Das Programm muss Ihnen dann erlauben, es zu bestätigen."] },
      { h: "KOSTAL Plenticore", ol: ["Öffnen Sie die Weboberfläche des Wechselrichters und melden Sie sich als Anlagenbetreiber an.", "Öffnen Sie Einstellungen, dann Modbus/SunSpec (TCP), und aktivieren Sie Modbus.", "Verbinden Sie sich mit Port 1502 und Unit-ID 71."],
        after: ["Ab Werk nutzt KOSTAL die Byte-Reihenfolge Little-Endian. Wirken die Werte unmöglich, ist am Wechselrichter vielleicht Big-Endian eingestellt. Er antwortet mit Registern statt mit Text, Sie brauchen also ein Programm, das Modbus spricht."] },
      { h: "go-e Charger", p: ["Schalten Sie in der go-e App die HTTP API v2 ein. Eine Anfrage lässt sich auf die benötigten Werte beschränken. go-e empfiehlt das, um den Charger zu entlasten:"], code: "http://<charger-ip>/api/status?filter=car,nrg,alw,amp", after: ["Ältere Charger ohne API v2 antworten stattdessen unter `/status`."] },
      { h: "sonnenBatterie", ol: ["Geben Sie die IP-Adresse der Batterie in einen Browser im selben WLAN ein und melden Sie sich an.", "Öffnen Sie Software-Integration, schalten Sie die Read API ein und kopieren Sie das Token.", "Senden Sie das Token bei jeder Anfrage im Header `Auth-Token` mit."],
        after: ["Die Antwort enthält zwei Ladestände. `USOC` ist der nutzbare Anteil, `RSOC` der Stand der Zellen."] },
      { h: "Wenn ein Gerät nicht antwortet", ul: ["Prüfen Sie, ob beide im selben Netz sind. Ein Gast-WLAN ist oft getrennt.", "Vergeben Sie im Router eine feste Adresse, damit sie sich nicht ändert.", "Öffnen Sie diese Ports nicht ins Internet. Für den Blick von unterwegs verbinden Sie sich zuerst über das VPN Ihres Routers mit dem Heimnetz."] },
      { h: "Was diese Anleitung nicht abdeckt", p: ["Es geht um das Auslesen, nicht um die Steuerung. Menüs können je nach Firmware anders heißen. Andere KOSTAL-Reihen als den Plenticore führen wir nicht auf, und von sonnen haben wir kein öffentliches Schnittstellendokument gefunden, auf das wir verweisen könnten."] },
      { h: "Die Werte auf iPhone oder iPad sehen", p: ["Wattpane liest diese vier Schnittstellen und zeigt sie in einem Bild. Ein Gerät ist kostenlos: https://enciworks.top/wattpane/de/"] },
    ],
    sources: [
      { label: "Fronius: Solar API V1, PDF, englisch", url: FRONIUS },
      { label: "Fronius: Bedienungsanleitung Symo GEN24, englisch", url: FRONIUS_GEN24 },
      { label: "KOSTAL: Modbus/SunSpec (TCP), Handbuch Plenticore G3, englisch", url: KOSTAL },
      { label: "KOSTAL: Schnittstellenbeschreibung Modbus (TCP) und SunSpec, PDF, englisch", url: KOSTAL_PDF },
      { label: "go-e: HTTP API v2", url: GOE_DE },
    ],
    disclaimer: "Fronius, KOSTAL, go-e und sonnen sind Marken ihrer Inhaber. Diese Anleitung ist unabhängig und steht mit keinem der Hersteller in Verbindung.",
  },
};

export const harmonyHub: Record<string, GuideCopy> = {
  en: {
    title: "Control a Harmony Hub locally, without the cloud (port 8088)",
    description: "What a Logitech Harmony Hub can still do inside your home network, how port 8088 works, what to set in the router, and what still needs Logitech.",
    h1: "How to control a Harmony Hub locally, without the cloud",
    lead: "A Harmony Hub that has been set up once accepts commands inside your home network on TCP port 8088. Starting activities and pressing keys needs neither internet nor a login. Changing what is stored on the hub still needs Logitech’s own software.",
    blocks: [
      { h: "What works locally, and what does not", table: { head: ["Task", "On your own network", "With Logitech’s software"], rows: [
        ["Start or switch an activity", "Yes", "Yes"],
        ["Turn everything off", "Yes", "Yes"],
        ["Press or hold a key of a saved device", "Yes", "Yes"],
        ["See which activity is running", "Yes", "Yes"],
        ["Add a new device or brand", "No", "Yes"],
        ["Change infrared codes or an activity’s steps", "No", "Yes"],
      ] } },
      { h: "How the local connection works", ol: [
        "An HTTP `POST` to `http://<hub-ip>:8088/` asks for `setup.account?getProvisionInfo`. The reply contains `activeRemoteId`, which the next step needs.",
        "A WebSocket on the same port carries the rest: the list of activities and devices, key presses, and starting an activity.",
        "The hub also sends a `stateDigest` message when something changes, for example when someone uses the physical remote.",
      ], after: ["The first reply also contains the email address of the Harmony account. A program that only wants to control the hub has no reason to keep it.", "The device list can be large in a home cinema. Make sure your program accepts WebSocket messages larger than 1 MB."] },
      { h: "Setting it up", ol: ["Check that the hub is powered and on your Wi-Fi.", "In the router, reserve a fixed IP address for the hub.", "If the hub is on a separate VLAN, allow TCP port 8088 from your phone’s network to the hub.", "Do not open port 8088 to the internet. The interface asks for no password."],
        after: ["The older XMPP interface on port 5222 is a different route and has to be switched on in the hub’s settings. Port 8088 does not depend on it."] },
      { h: "What Logitech has said", p: ["Logitech announced that it no longer makes Harmony remotes. The same notice says it plans to keep maintaining the Harmony database and software. That is a plan, not a date, so set up the devices you need while the software is available."] },
      { h: "Where this stops", p: ["The port 8088 interface is not officially documented, and a firmware update could change it. It does not work from outside your home network."] },
      { h: "Doing this from an iPhone or iPad", p: ["Keypane uses this interface. Activities and All Off are free for one hub: https://enciworks.top/keypane/"] },
    ],
    sources: [{ label: "Logitech: Harmony Remote Manufacturing, Service and Support Update", url: LOGITECH }],
    disclaimer: "Logitech and Harmony are trademarks of Logitech. This guide is independent and not affiliated with Logitech.",
  },
  de: {
    title: "Harmony Hub lokal steuern, ohne Cloud (Port 8088)",
    description: "Was ein Logitech Harmony Hub im Heimnetz noch kann, wie Port 8088 funktioniert, was im Router einzustellen ist und wofür Sie weiter Logitech brauchen.",
    h1: "Einen Harmony Hub lokal steuern, ohne Cloud",
    lead: "Ein einmal eingerichteter Harmony Hub nimmt Befehle im Heimnetz über TCP-Port 8088 an. Aktivitäten starten und Tasten drücken geht ohne Internet und ohne Anmeldung. Um zu ändern, was auf dem Hub gespeichert ist, brauchen Sie weiterhin die Software von Logitech.",
    blocks: [
      { h: "Was lokal geht und was nicht", table: { head: ["Aufgabe", "Im eigenen Netz", "Mit der Logitech-Software"], rows: [
        ["Aktivität starten oder wechseln", "Ja", "Ja"],
        ["Alles ausschalten", "Ja", "Ja"],
        ["Taste eines gespeicherten Geräts drücken oder halten", "Ja", "Ja"],
        ["Sehen, welche Aktivität läuft", "Ja", "Ja"],
        ["Neues Gerät oder neue Marke hinzufügen", "Nein", "Ja"],
        ["Infrarotcodes oder den Ablauf einer Aktivität ändern", "Nein", "Ja"],
      ] } },
      { h: "So funktioniert die lokale Verbindung", ol: [
        "Ein HTTP-`POST` an `http://<hub-ip>:8088/` fragt `setup.account?getProvisionInfo` ab. Die Antwort enthält die `activeRemoteId`, die der nächste Schritt braucht.",
        "Über einen WebSocket auf demselben Port läuft alles Weitere: die Liste der Aktivitäten und Geräte, Tastendrücke und das Starten einer Aktivität.",
        "Ändert sich etwas, schickt der Hub zusätzlich eine `stateDigest`-Nachricht, etwa wenn jemand die echte Fernbedienung benutzt.",
      ], after: ["Die erste Antwort enthält auch die E-Mail-Adresse des Harmony-Kontos. Ein Programm, das den Hub nur steuern soll, hat keinen Grund, sie zu behalten.", "In einem Heimkino kann die Geräteliste groß werden. Ihr Programm sollte WebSocket-Nachrichten von mehr als 1 MB annehmen."] },
      { h: "Einrichten", ol: ["Prüfen Sie, ob der Hub Strom hat und im WLAN ist.", "Reservieren Sie im Router eine feste IP-Adresse für den Hub.", "Steht der Hub in einem eigenen VLAN, erlauben Sie TCP-Port 8088 vom Netz Ihres iPhones zum Hub.", "Öffnen Sie Port 8088 nicht ins Internet. Die Schnittstelle fragt kein Passwort ab."],
        after: ["Die ältere XMPP-Schnittstelle auf Port 5222 ist ein anderer Weg und muss in den Einstellungen des Hubs eingeschaltet werden. Port 8088 hängt nicht davon ab."] },
      { h: "Was Logitech dazu sagt", p: ["Logitech hat angekündigt, keine Harmony-Fernbedienungen mehr herzustellen. In derselben Mitteilung steht, dass die Harmony-Datenbank und die Software weiter gepflegt werden sollen. Das ist eine Absicht ohne Datum. Richten Sie benötigte Geräte also ein, solange es die Software gibt."] },
      { h: "Was diese Anleitung nicht abdeckt", p: ["Die Schnittstelle auf Port 8088 ist nicht offiziell dokumentiert, ein Firmware-Update könnte sie ändern. Von außerhalb des Heimnetzes funktioniert sie nicht."] },
      { h: "Mit iPhone oder iPad", p: ["Keypane nutzt diese Schnittstelle. Aktivitäten und „Alles aus“ sind für einen Hub kostenlos: https://enciworks.top/keypane/de/"] },
    ],
    sources: [{ label: "Logitech: Harmony Remote Manufacturing, Service and Support Update, englisch", url: LOGITECH }],
    disclaimer: "Logitech und Harmony sind Marken von Logitech. Diese Anleitung ist unabhängig und steht nicht mit Logitech in Verbindung.",
  },
};

export const discardGuide: Record<string, GuideCopy> = {
  en: {
    title: "Which cards to discard in cribbage: the maths with an example",
    description: "How to compare all 15 cribbage discards: score four cards over 46 cuts, then add or subtract the crib. One hand worked through with every number.",
    h1: "How to work out the best cribbage discard",
    lead: "Score the four cards you would keep against each of the 46 cards that could be cut, and take the average. Then add the average value of your two discards if the crib is yours, or subtract it if it is your opponent’s. The highest result is the best discard on average.",
    blocks: [
      { h: "Why there are 690 counts in one decision", p: ["You hold six cards and lay away two, which gives 15 possible discards. That leaves 52 − 6 = 46 cards that could turn up as the starter. Checking every case means counting 15 × 46 = 690 five-card hands."] },
      { h: "A hand, worked through", p: ["You are dealt 5♣ 5♦ 6♥ 7♥ J♥ K♦, and the crib is your opponent’s. These are the four best discards and two poor ones:"],
        table: { head: ["Lay away", "Keep", "Hand average", "Crib", "Net"], rows: [
          ["J♥ K♦", "5♣ 5♦ 6♥ 7♥", "12.22", "−4.00", "8.22"],
          ["6♥ 7♥", "5♣ 5♦ J♥ K♦", "12.39", "−5.25", "7.14"],
          ["7♥ K♦", "5♣ 5♦ 6♥ J♥", "9.48", "−3.10", "6.38"],
          ["6♥ K♦", "5♣ 5♦ 7♥ J♥", "8.96", "−3.10", "5.86"],
          ["5♣ K♦", "5♦ 6♥ 7♥ J♥", "7.96", "−6.50", "1.46"],
          ["5♣ 5♦", "6♥ 7♥ J♥ K♦", "2.09", "−8.60", "−6.51"],
        ] },
        after: ["The hand average is exact. For 5♣ 5♦ 6♥ 7♥ the 46 cuts add up to 562 points, and 562 ÷ 46 = 12.22. It never scores less than 8: a pair for 2, and two runs of three for 6.", "Keeping 5♣ 5♦ J♥ K♦ scores slightly more in the hand. It still loses, because 6♥ 7♥ is a good start for your opponent’s crib."] },
      { h: "The same cards when the crib is yours", p: ["Now the crib is added. Laying away 6♥ 7♥ gives 12.39 + 5.25 = 17.64, and J♥ K♦ gives 12.22 + 4.00 = 16.22. The best discard changes, although the cards are the same. Always ask whose crib it is first."] },
      { h: "What the numbers cannot tell you", ul: ["The crib figures are averages from a table for two cards. What really goes into the crib depends on your opponent, so the net figure is an estimate.", "The result is points per deal, not a chance of winning. Near 121, a safe eight can be worth more than a higher average.", "Pegging is not included. Cards that peg well can be worth keeping when two choices are close."] },
      { h: "Rules used in the count", p: ["Fifteens and pairs score 2. A run scores one point per card. Four cards of one suit in the hand score 4, or 5 with the starter. In the crib, a flush needs all five cards. The jack of the starter’s suit scores 1."] },
      { h: "Checking your own hands", p: ["Discard Lab in Pegcraft does this for any six cards. Three analyses a day are free: https://enciworks.top/pegcraft/"] },
    ],
    sources: [{ label: "Pagat: rules of six-card cribbage", url: PAGAT }, { label: "American Cribbage Congress: rules", url: "https://www.cribbage.org/NewSite/rules/default.php" }],
  },
};

const HEADER = "session_id,layout_id,vehicle_id,lap,valid,distance_m,elapsed_s,speed_kmh,x_m,y_m,video_time_s,throttle_pct,brake_bar,gear";
const SAMPLE = `${HEADER}
S1,VALLE-GP,CAR7,2,1,0.0,0.000,182.4,0.0,0.0,312.400,100,0,5
S1,VALLE-GP,CAR7,2,1,25.0,0.493,182.9,24.9,1.8,312.893,100,0,5
S1,VALLE-GP,CAR7,2,1,50.0,0.985,183.3,49.8,4.0,313.385,100,0,5`;

export const videoCsv: Record<string, GuideCopy> = {
  en: {
    title: "Track-day video and timing CSV: format for SplitLap",
    description: "How to compare two onboard clips by landmark, and the 14 CSV columns SplitLap reads: units, limits, video sync and AiM files. Header file included.",
    h1: "How to compare onboard clips and prepare a timing CSV",
    lead: "Two ordinary clips are enough to compare a corner: stop both at the same landmark and play them together. To add lap times and 3D, SplitLap needs a point-by-point CSV with ten required columns, not a list of lap times.",
    blocks: [
      { h: "With video only", ol: ["Import the MP4 or MOV file. The original is not changed.", "Step frame by frame to the corner that felt slow, and save the frame with a braking point, gear and a short note.", "Choose one corner to work on in the next session.", "Afterwards, import the new clip. Stop both clips at the same brake board or the start of the same kerb, and play them together. Correct by one frame if needed."],
        after: ["Some GoPro cameras write a GPS track into the MP4 file. If both clips have a usable track, SplitLap suggests the matching place."] },
      { h: "The CSV columns", p: ["Save the file as UTF-8 with commas and decimal points. One file holds one session, one track layout and one car."],
        table: { head: ["Column", "Required", "Content"], rows: [
          ["`session_id`, `layout_id`, `vehicle_id`", "Yes", "Up to 64 letters, digits, dots, hyphens or underscores"],
          ["`lap`", "Yes", "Lap number, from 1"],
          ["`valid`", "Yes", "1 for a complete clean lap, 0 for in, out and traffic laps"],
          ["`distance_m`", "Yes", "Metres along the same reference line, always increasing, no more than 50 m between points"],
          ["`elapsed_s`", "Yes", "Seconds since the start of the lap, from 0"],
          ["`speed_kmh`", "Yes", "Speed. m/s and mph can be chosen when matching columns"],
          ["`x_m`, `y_m`", "Yes", "Position in metres. `latitude` and `longitude` in decimal degrees also work"],
          ["`video_time_s`", "No", "Seconds since the first frame of the video"],
          ["`throttle_pct`, `brake_bar`, `gear`", "No", "Throttle 0–100, brake pressure in bar, gear"],
        ] },
        file: { href: "/assets/split-csv-header.csv", label: "Download the header row (CSV)" } },
      { h: "What the rows look like", p: ["Made-up values that show the format:"], code: SAMPLE },
      { h: "Limits", ul: ["The file may be up to 50 MiB or 500,000 rows.", "Each lap needs at least three points.", "All valid laps must cover the same distance, because they are compared point by point.", "`distance_m` and `elapsed_s` must increase within a lap."] },
      { h: "Matching data and video", p: ["With `video_time_s`, SplitLap suggests the match itself if at least three points agree within 10 milliseconds and drift by less than 0.1%. The time counts from the first frame, not from the time of day.", "Without that column, stop the video at the start line or at any known lap time and set the match by hand."] },
      { h: "Files from AiM and other loggers", p: ["From AiM Race Studio, export the full session as CSV with GPS and with a start/finish line set. SplitLap recognises the columns. This import is new in version 1.1.0 and preliminary.", "For other loggers you match the columns yourself when importing. We have not confirmed ready-made settings for them."] },
      { h: "The app", p: ["SplitLap is free and works offline: https://enciworks.top/split/"] },
    ],
    sources: [{ label: "GoPro: GPMF, the telemetry format inside GoPro MP4 files", url: GPMF }, { label: "AiM: RaceStudio 3 documentation", url: AIM }],
    disclaimer: "GoPro and AiM are trademarks of their owners. This guide is independent and not affiliated with either.",
  },
  "zh-Hans": {
    title: "车载视频与计时 CSV：SPLIT 的文件要求",
    description: "怎样用同一地标对照两段车载视频，以及 SPLIT 读取的 14 列计时 CSV：单位、限制、视频对齐和 AiM 文件。附表头下载。",
    h1: "怎样对照车载视频，怎样准备计时 CSV",
    lead: "两段普通视频就能对照一个弯：各停在同一个地标，然后同步播放。要再加上圈速和 3D，SPLIT 需要逐点记录的 CSV，其中 10 列必填。单圈成绩汇总表不能代替。",
    blocks: [
      { h: "只有视频时", ol: ["导入 MP4 或 MOV，原片不会被改动。", "逐帧找到感觉慢的那个弯，把画面和刹车点、档位、一句笔记存下来。", "选一个弯，作为下一节要改的重点。", "跑完后导入新视频。两段视频各停在同一块刹车牌或同一段路肩的起点，再同步播放，需要时逐帧微调。"],
        after: ["部分 GoPro 相机会把定位轨写进 MP4。两段视频都有可用的定位轨时，SPLIT 会建议对应的位置。"] },
      { h: "CSV 的列", p: ["文件用 UTF-8 编码，逗号分隔，小数点用“.”。一个文件只放同一节、同一赛道布局、同一台车。"],
        table: { head: ["列名", "必填", "内容"], rows: [
          ["`session_id`、`layout_id`、`vehicle_id`", "是", "最多 64 个字母、数字、点、连字符或下划线"],
          ["`lap`", "是", "圈号，从 1 开始"],
          ["`valid`", "是", "完整的干净圈填 1，进出站圈和受阻圈填 0"],
          ["`distance_m`", "是", "沿同一条参考线的里程，单位米，只增不减，相邻两点不超过 50 米"],
          ["`elapsed_s`", "是", "本圈已用秒数，从 0 开始"],
          ["`speed_kmh`", "是", "车速。核对列名时也可以选 m/s 或 mph"],
          ["`x_m`、`y_m`", "是", "位置，单位米。也可以用十进制度的 `latitude`、`longitude`"],
          ["`video_time_s`", "否", "从视频第一帧起的秒数"],
          ["`throttle_pct`、`brake_bar`、`gear`", "否", "油门 0–100，刹车压力（bar），档位"],
        ] },
        file: { href: "/assets/split-csv-header.csv", label: "下载表头文件（CSV）" } },
      { h: "数据行示例", p: ["以下数值是虚构的，只用来说明格式："], code: SAMPLE },
      { h: "限制", ul: ["文件不超过 50 MiB 或 50 万行。", "每圈至少 3 个点。", "各圈要逐点对比，所以有效圈的总里程必须一致。", "同一圈内，`distance_m` 和 `elapsed_s` 必须递增。"] },
      { h: "数据与视频对齐", p: ["有 `video_time_s` 时，只要至少 3 个点的偏差在 10 毫秒以内、漂移小于 0.1%，SPLIT 就会自动建议对齐。时间从视频第一帧算起，不是钟表时间。", "没有这一列时，把视频停在起点线，或任何一个已知的圈内时刻，手动对齐。"] },
      { h: "AiM 与其他设备的文件", p: ["在 AiM Race Studio 中设好起终点线，导出带 GPS 的整节 CSV，SPLIT 能直接识别列名。这是 1.1.0 的新功能，目前是初步支持。", "其他设备的文件需要在导入时自己核对列名，我们还没有确认过现成的对应设置。"] },
      { h: "关于 App", p: ["SPLIT 免费，离线可用：https://enciworks.top/split/zh-hans/"] },
    ],
    sources: [{ label: "GoPro：GPMF，GoPro MP4 内的遥测数据格式（英文）", url: GPMF }, { label: "AiM：RaceStudio 3 文档（英文）", url: AIM }],
    disclaimer: "GoPro 和 AiM 是其各自所有者的商标。本指南独立编写，与两家公司没有隶属关系。",
  },
};
