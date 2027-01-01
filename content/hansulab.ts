import { MAIL, privacyDoc, supportDoc } from "./legal-common";
import type { LegalCopy, ProductCopy } from "./types";

const ko = "장기 한수연구실", en = "HansuLab";

export const product: Record<string, ProductCopy> = {
  ko: {
    title: "장기 한수연구실 — 혼자 두는 장기와 내 기보 복기",
    description: "iPhone과 iPad에서 장기를 한 판 두고, 놓친 수를 직접 바꿔 보세요. 상대의 반격을 보고 다른 수로 대국을 이어 가도 처음 둔 기보가 남습니다.",
    h1: "병 대신 차를 움직였다면?",
    lead: "다섯 점 앞서던 58번째 수. 병을 전진시키자 상대의 반격이 이어졌습니다. 그 수를 두기 전으로 돌아가서, 이번엔 차를 움직여 보세요.",
    heroAlt: "한이 5점 앞선 58번째 수. 장기판 아래에 원래 둔 수순과 그 결과인 −3점이 보입니다.",
    demoNote: "화면은 예시 대국입니다.",
    pricing: "대국은 무료입니다. 모든 연습과 복기는 한 번만 결제하면 열립니다.",
    features: [
      { title: "마와 상부터 내 손으로", text: "초와 한 중 어느 쪽으로 둘지 정하고 마와 상을 짚어 자리를 바꿉니다. 상대의 세기는 일곱 단계 중에서 고를 수 있습니다.", alt: "iPad에서 대국을 준비하는 화면. 초의 마와 상 위에 자리를 바꾸는 화살표가 있고 상대의 세기는 3입니다." },
      { title: "아홉 점은 어디서 갈렸을까?", text: "대국이 끝나면 ‘복기’를 눌러 보세요. 놓친 자리를 최대 세 곳까지 짚어 줍니다. 이 판에서는 상대의 반격을 받고 나니 3점 뒤졌습니다. 다른 수를 뒀다면 6점 앞설 수 있었습니다.", alt: "장기판 위에 9점 차이가 표시되고, 아래에는 ‘이 수 바꾸기’와 ‘다음 자리’가 있습니다." },
      { title: "고친 수로 한 판 더", text: "‘이 수 바꾸기’를 눌러 더 나은 수를 찾아보세요. ‘이어서 대국’을 누르면 그 수부터 새 판이 시작됩니다. 처음 둔 판은 ‘지난 대국’에 그대로 남습니다.", alt: "고친 수는 6점 앞서고 원래 수는 3점 뒤처집니다. 두 수순 아래에 ‘이어서 대국’이 보입니다." },
    ],
    priceTitle: "무료 대국과 전체 이용",
    priceIntro: "원하는 만큼 대국하고 내 기보 한 판을 골라 복기해 보세요. 구독과 광고는 없습니다.",
    freeTitle: "무료",
    free: ["상대 세기 7단계, 대국 횟수 제한 없음", "‘첫 세 판’ 연습", "내 대국 한 판 복기와 그 판의 놓친 수 다시 두기"],
    paidTitle: "전체 이용 · 한 번 결제",
    paid: ["지키기 30문제", "외통 30문제", "내 대국 복기 횟수 제한 없음"],
    priceNote: "출시 후 App Store에서 지역별 가격을 확인할 수 있습니다. 이 구입은 가족 공유를 지원하지 않습니다.",
    limitsTitle: "복기 결과를 읽는 법",
    limits: [
      "복기에서 보여 주는 점수는 정해진 수까지 내다본 기물 점수입니다. 승률이나 최종 승패를 뜻하지 않습니다.",
      "빅장과 되풀이 규칙은 대회마다 다를 수 있습니다. 이 앱은 대회 판정을 대신하지 않습니다.",
      "기기 안의 상대와 둡니다. 온라인 대국과 급수 인증은 지원하지 않습니다.",
      "앱 화면은 한국어로만 제공됩니다.",
    ],
    privacyTitle: "기보는 어디에 남나요?",
    privacy: "기보와 연습 기록은 기기에 저장됩니다. 회원 가입이 필요 없고 개발자에게 기보를 보내지 않습니다.",
    faqTitle: "자주 묻는 질문",
    faq: [
      { q: "인터넷 없이도 둘 수 있나요?", a: "네. 대국, 복기, 연습은 모두 기기 안에서 진행됩니다. 구입이나 구매 복원에는 인터넷 연결이 필요합니다." },
      { q: "복기했는데 놓친 자리가 없어요.", a: "다른 수를 뒀을 때 이득이 뚜렷한 곳만 짚습니다. 다섯 수까지 비교하고 한 수 더 내다봐도 차이가 남는지 살핍니다. 표시가 없어도 더 나은 수가 있을 수 있습니다." },
      { q: "같은 국면이 나오면 바로 비기나요?", a: "아닙니다. ‘첫 세 판’의 세 번째 연습에서는 되풀이가 나타난 자리를 확인하고 다른 수를 둘 수 있습니다. 대국에 적용되는 규칙은 ‘설정’에서 볼 수 있습니다." },
      { q: "같은 판을 또 복기하려면요?", a: "‘지난 대국’에서 그 판을 다시 여세요. 무료 복기를 마친 한 판은 지우지 않는 한 여러 번 볼 수 있습니다." },
    ],
  },
  en: {
    title: "HansuLab — Play and review janggi on iPhone and iPad",
    description: "Play Korean chess offline. Revisit a turn in your own game, watch the reply and play on from a different move. The app interface is in Korean.",
    h1: "What if you moved the chariot instead?",
    lead: "Five points ahead on move 58, Han advanced a soldier. The reply turned the tables. Go back to that position in HansuLab and try moving the chariot instead.",
    heroAlt: "Han is five points ahead on move 58. The original line below the board ends at minus three.",
    demoNote: "The screens show a sample game. The app is in Korean.",
    pricing: "Play for free. One purchase unlocks all puzzles and unlimited game reviews.",
    features: [
      { title: "Set up your side", text: "Play as Cho or Han. Tap a horse or elephant to swap their starting squares, then choose one of seven opponent levels.", alt: "On iPad, arrows show where Cho can switch horses and elephants. Level three is selected." },
      { title: "Find the nine-point swing", text: "Review a finished game to see up to three moves worth another look. In this example, the reply left Han three points behind. Another move could have put Han six ahead.", alt: "The board shows a nine-point difference above the options to change this move or see the next position." },
      { title: "See where the other move leads", text: "Tap 이 수 바꾸기 to try again. Once you find a better move, choose 이어서 대국 to play on in a separate game. The original stays in 지난 대국.", alt: "Two lines end at plus six and minus three, with an option to play on from the new move." },
    ],
    priceTitle: "What you can play for free",
    priceIntro: "Play as often as you like and choose one game to review. No ads or subscriptions.",
    freeTitle: "Free",
    free: ["Unlimited games at all seven levels", "Three introductory exercises", "Review one of your games and retry its highlighted moves"],
    paidTitle: "One-time purchase",
    paid: ["30 puzzles about protecting your material", "30 checkmate puzzles", "Review as many games as you like"],
    priceNote: "Local prices will appear on the App Store at launch. Family Sharing is unavailable for this purchase.",
    limitsTitle: "What the review can tell you",
    limits: [
      "The points compare material over a limited number of moves. They do not predict the winner.",
      "Tournament rules on repetition and facing generals can differ from the rules used here.",
      "You play against the device. There are no online matches or official ranks.",
      "The app interface is in Korean only.",
    ],
    privacyTitle: "Where your games are kept",
    privacy: "Your games and puzzle progress stay on your device. You do not need an account. The app never sends us your games.",
    faqTitle: "Questions about janggi practice",
    faq: [
      { q: "Can I play offline?", a: "Yes. Your device runs the opponent, reviews and puzzles. Connect to the internet to buy or restore the full version." },
      { q: "Why did the review flag no moves?", a: "It only flags clear differences. It compares lines five moves deep and checks whether a difference still holds one move further. A better move can still exist." },
      { q: "Does a repeated position mean a draw?", a: "No. The third exercise in 첫 세 판 lets you see a repetition and try another move. The rules for full games are in 설정." },
      { q: "Can I go back to the game I reviewed for free?", a: "Yes. Keep the game in 지난 대국 and reopen it as often as you like." },
    ],
  },
};

const deleteKo = "‘설정’에서 ‘모든 대국 지우기’를 누르고 확인하면 저장된 대국이 지워집니다. 푼 연습 기록은 남습니다. 앱을 삭제하면 기기에 남은 앱 데이터도 지워집니다. 기존 백업에는 사본이 남을 수 있습니다.";
const deleteEn = "In 설정, choose 모든 대국 지우기 and confirm to erase saved games. Solved puzzles stay marked. Deleting the app removes its remaining local data. Existing backups may still contain copies.";

export const privacy: Record<string, LegalCopy> = {
  ko: {
    ...privacyDoc("ko", { app: ko, paid: "전체 이용", dated: false,
      onDevice: ["기보, 복기 결과, 푼 연습, 대국 설정과 전체 이용 여부를 기기에 저장합니다."],
      permissions: [{ h: "권한", p: ["장기 한수연구실은 별도의 시스템 권한을 요청하지 않습니다. 기기 기울기는 장기판의 빛을 표현하는 데만 쓰며 저장하거나 전송하지 않습니다."] }],
      leaves: ["기보를 개발자 서버로 전송하거나 다른 기기와 자동으로 동기화하지 않습니다. 앱에서 개인정보 처리방침이나 문의 링크를 열면 브라우저가 해당 웹사이트에 연결됩니다."],
      del: [deleteKo],
    }),
    intro: "장기 한수연구실은 개발자에게 데이터를 보내지 않습니다. 별도 계정, 광고, 사용 분석, 추적 및 타사 SDK가 없습니다.",
  },
  en: privacyDoc("en", { app: en, paid: "full access", dated: false,
    onDevice: ["Games, reviews, solved puzzles, settings and the unlock status are stored on your device. Device tilt changes the lighting on the board. Tilt readings are neither stored nor transmitted."],
    leaves: ["HansuLab does not upload your games or sync them across devices. Opening a support or privacy link connects your browser to the website."],
    del: [deleteEn],
  }),
};

export const support: Record<string, LegalCopy> = {
  ko: supportDoc("ko", { app: ko,
    intro: `문의는 ${MAIL} 로 보내 주세요. 기기 모델, 운영체제 버전, 앱 버전과 문제가 생기기 직전에 둔 수를 알려 주시면 도움이 됩니다.`,
    topics: [
      { h: "첫 화면에서 대국 시작하기", p: ["처음에는 연습판이 열립니다. 아래의 ‘끝내기’를 눌러 판을 고르는 화면으로 돌아간 다음 ‘새 대국’을 누르세요. 상대의 세기와 차림을 고르고 ‘시작’을 누릅니다."] },
      { h: "한 수를 바꾸고 원래 판으로 돌아가기", p: ["대국이 끝나면 ‘복기’를 누르세요. 놓친 자리가 있으면 ‘첫 자리 보기’에서 ‘이 수 바꾸기’를 누르고 다른 수를 둡니다. ‘이어서 대국’을 누르면 새 판이 열립니다. 원래 판은 ‘지난 대국’에서 다시 볼 수 있습니다."] },
      { h: "무료 복기 한 판은 언제 쓰이나요?", p: ["내가 여러 수 중 하나를 골라 둔 대국의 복기를 처음 끝냈을 때입니다. 놓친 자리가 없어도 그 판이 등록됩니다. 같은 판은 다시 볼 수 있고, 다른 판을 복기하려면 전체 이용이 필요합니다."] },
      { h: "대국을 저장할 수 없을 때", p: ["앱을 닫기 전에 기기의 빈 공간을 확인하고 ‘다시 저장’을 누르세요. 읽지 못한 원본은 앱 안에 따로 보관됩니다."] },
      { h: "구매 복원", p: ["구입할 때 사용한 Apple 계정으로 로그인하고 인터넷에 연결한 뒤 ‘설정’의 ‘전체 이용’에서 ‘구매 복원’을 누르세요. 다시 결제되지 않습니다."] },
      { h: "환불", p: ["결제와 환불은 Apple에서 처리합니다. 환불 신청은 https://reportaproblem.apple.com 에서 할 수 있습니다."] },
      { h: "가족 공유", p: ["전체 이용 구입은 가족 공유를 지원하지 않습니다."] },
    ],
    newDevice: ["새 기기에서 구매를 복원해도 기보는 옮겨지지 않습니다. 기기는 별도로 백업해 주세요. 개발자는 사본을 보관하지 않습니다."],
    del: [deleteKo],
  }),
  en: supportDoc("en", { app: en,
    intro: `Write to ${MAIL} with your device model, system version, app version and the move you played just before the problem.`,
    topics: [
      { h: "Start a game", p: ["The first launch opens a practice board. Tap 끝내기 at the bottom, then 새 대국. Choose your opponent level and starting formation and tap 시작."] },
      { h: "Try another move and find the original game", p: ["Tap 복기 after a game. If the app flags a move, choose 첫 자리 보기, then 이 수 바꾸기. Try another move. 이어서 대국 opens a separate game. Look in 지난 대국 for the original."] },
      { h: "When does the free review count?", p: ["It counts when you finish reviewing a game in which you had a choice of moves. It still counts if no moves are flagged. You can revisit that game. Reviewing another game requires full access."] },
      { h: "A game will not save", p: ["Check available storage and tap 다시 저장 before closing the app. The app sets aside unreadable originals."] },
    ],
    restore: { where: "설정 (Settings)", label: "구매 복원", paid: "Full access", family: false },
    newDevice: ["Restoring a purchase does not transfer game records. Back up your device separately. We do not keep a copy."],
    del: [deleteEn],
  }),
};
