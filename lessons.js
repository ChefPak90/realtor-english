// 날마다 하나씩 추가합니다. 맨 위가 가장 최근 날짜.
// src: "12/8 듣기" = 12월 8일 「부동산 영어 듣기」 페이지에 있던 내용
//      "Claude 초안" = 이번에 새로 쓴 내용 (박셰프 확인 전)
window.LESSONS = [
{
  date: "2026-12-08",
  title: "오퍼 등록 전화 · 동네·입지 단어 · 쇼잉",
  // 1) 따라 읽고 녹음하는 문장
  sentences: [
    {src:"12/8 듣기", en:"Hi, it's Kay from HomeLife Frontier. I'd like to register an offer on your listing.", ko:"안녕하세요, HomeLife Frontier의 Kay입니다. 리스팅에 오퍼 등록하려고요.", tip:"<b>REJ</b>-is-ter · Frontier의 F는 윗니를 아랫입술에"},
    {src:"12/8 듣기", en:"Are there any other offers registered so far?", ko:"지금까지 등록된 다른 오퍼가 있나요?", tip:"<b>OF</b>-fers · so far의 f도 입술로"},
    {src:"12/8 듣기", en:"Our offer is irrevocable until 11:59 tonight.", ko:"저희 오퍼는 오늘 밤 11시 59분까지 철회 불가입니다.", tip:"ih-<b>REV</b>-uh-kuh-bul · V는 B가 아님"},
    {src:"12/8 듣기", en:"Would your seller like us to present in person, or should I just email it over?", ko:"셀러분이 직접 프레젠테이션을 원하시나요, 아니면 이메일로 보내드릴까요?", tip:"pre-<b>ZENT</b> · email it over는 이어서"},
    {src:"12/8 듣기", en:"Just sent it over. Could you confirm receipt when you get a sec?", ko:"방금 보냈어요. 시간 되실 때 받으셨는지 확인 부탁드려요.", tip:"ri-<b>SEET</b> · p는 소리 안 남"}
  ],
  // 2) 리얼터 업무 단어: 뜻 + 예문 2개 (예문·뜻은 Claude 초안)
  words: [
    {w:"register an offer", say:"<b>REJ</b>-is-ter", mean:"오퍼 등록 — 오퍼를 넣겠다고 리스팅 쪽에 미리 알려 두는 것",
      ex:[["I'd like to register an offer on 12 Main Street.","12 Main Street에 오퍼 등록하려고요."],["How many offers are registered so far?","지금까지 오퍼 몇 개 등록됐어요?"]]},
    {w:"irrevocable", say:"ih-<b>REV</b>-uh-kuh-bul", mean:"철회 불가 (기한) — 그 시각까지 사는 쪽이 오퍼를 거둘 수 없음",
      ex:[["The offer is irrevocable until 11:59 p.m. tonight.","오퍼는 오늘 밤 11시 59분까지 철회 불가입니다."],["Can we shorten the irrevocable to 6 p.m.?","철회 불가 기한을 저녁 6시로 줄일 수 있을까요?"]]},
    {w:"present (an offer)", say:"pre-<b>ZENT</b>", mean:"오퍼를 셀러에게 직접 설명하며 전달하다",
      ex:[["Would the seller like me to present in person?","셀러분이 제가 직접 와서 설명하길 원하시나요?"],["I'll present your offer on your behalf.","제가 대신 오퍼를 설명해 드릴게요."]]},
    {w:"confirm receipt", say:"ri-<b>SEET</b>", mean:"받았다고 확인해 주다 (p 소리 없음)",
      ex:[["Could you confirm receipt of the offer?","오퍼 받으셨는지 확인해 주실래요?"],["Please confirm receipt of the deposit.","디파짓 받으셨는지 확인 부탁드려요."]]},
    {w:"ravine", say:"ruh-<b>VEEN</b> (러비인)", mean:"집 뒤 숲이 있는 골짜기 — 뒷집이 없음 (콩글리시: 라빈)",
      ex:[["This lot backs onto a ravine, so there are no neighbours behind.","이 집은 뒤가 ravine이라 뒷집이 없어요."],["Ravine lots usually sell at a premium.","ravine 쪽 집은 보통 더 비싸게 팔려요."]]},
    {w:"cul-de-sac", say:"<b>KUL</b>-duh-sak (컬-더-쌕)", mean:"막다른 골목 — 지나다니는 차가 적음 (콩글리시: 컬데삭)",
      ex:[["The house is at the end of a quiet cul-de-sac.","조용한 막다른 골목 끝 집이에요."],["Kids can play safely on a cul-de-sac.","막다른 골목이라 아이들이 안전하게 놀 수 있어요."]]},
    {w:"neighbourhood", say:"<b>NAY</b>-ber-hood (네이-버r-훋)", mean:"동네 (콩글리시: 네이버후드)",
      ex:[["It's a quiet, family-friendly neighbourhood.","조용하고 가족 살기 좋은 동네예요."],["Many people have lived in this neighbourhood for years.","이 동네는 오래 사신 분들이 많아요."]]},
    {w:"amenities", say:"uh-<b>MEN</b>-uh-teez (어-메-너-티즈)", mean:"주변 편의시설 (마트·은행·공원 등)",
      ex:[["All the amenities are within a five-minute walk.","편의시설이 다 걸어서 5분 안에 있어요."],["The condo has great amenities, like a gym and a pool.","이 콘도는 헬스장·수영장 같은 시설이 좋아요."]]},
    {w:"commute", say:"kuh-<b>MYOOT</b> (커-뮤웉)", mean:"출퇴근 (길·시간)",
      ex:[["Your commute downtown is about 40 minutes by GO train.","다운타운 출근은 GO 기차로 40분쯤이에요."],["How long is your commute right now?","지금 출퇴근 시간이 얼마나 되세요?"]]},
    {w:"catchment", say:"<b>KATCH</b>-ment (캐치-먼ㅌ)", mean:"학군 구역 — 그 주소가 갈 수 있는 학교 범위",
      ex:[["Let me check if this address is in the school's catchment.","이 주소가 그 학교 학군 안인지 확인해 볼게요."],["Catchment boundaries can change, so we'll confirm with the school board.","학군 경계는 바뀔 수 있어서 교육청에 확인할게요."]]},
    {w:"plaza", say:"<b>PLAH</b>-zuh (플라-저)", mean:"상가 단지 (콩글리시: 플라자)",
      ex:[["There's a plaza across the street with a Korean grocery store.","길 건너 plaza에 한국 마트가 있어요."],["The plaza has a bank, a pharmacy, and a few cafés.","그 plaza에 은행·약국·카페가 있어요."]]},
    {w:"lockbox", say:"<b>LOK</b>-boks", mean:"열쇠 보관함 — 쇼잉 때 열쇠를 꺼내는 상자",
      ex:[["The key is in the lockbox on the front door.","열쇠는 현관 lockbox에 있어요."],["What's the lockbox code?","lockbox 비밀번호가 뭐예요?"]]}
  ],
  // 3) 대화 연습: 상대 리얼터 / 쇼잉
  dialogues: [
    {name:"상대 리얼터와 통화 — 오퍼 등록", src:"12/8 듣기", other:"Mike", lines:[
      ["Kay","Hi Mike, it's Kay from HomeLife Frontier. Calling about your listing. I'd like to register an offer.","안녕하세요 마이크, HomeLife Frontier의 Kay예요. 리스팅 건으로 전화했어요. 오퍼 등록하려고요."],
      ["Mike","Great, thanks Kay. Offers are being reviewed tonight at 7.","좋아요, 고마워요. 오퍼는 오늘 저녁 7시에 검토합니다."],
      ["Kay","Perfect. How many offers do you have registered so far?","좋네요. 지금까지 등록된 오퍼는 몇 개예요?"],
      ["Mike","You're the third. Please send it through by 6:30 so we can prep.","세 번째예요. 준비할 수 있게 6시 반까지 보내주세요."],
      ["Kay","Will do. It'll be irrevocable until midnight. Would the seller like me to present in person?","그럴게요. 자정까지 철회 불가로 넣을게요. 셀러분이 직접 프레젠테이션을 원하시나요?"],
      ["Mike","Email's fine. I'll present on your behalf and call you right after.","이메일이면 돼요. 제가 대신 설명하고 끝나면 바로 전화드릴게요."],
      ["Kay","Sounds good. I'll send it over shortly. Could you confirm receipt when it comes in?","좋아요. 곧 보낼게요. 도착하면 받았다고 확인해주실 수 있나요?"],
      ["Mike","Absolutely. Good luck tonight!","물론이죠. 오늘 밤 행운을 빌어요!"]]},
    {name:"쇼잉 — 영어 쓰는 바이어와 집 보기", src:"Claude 초안", other:"Client", lines:[
      ["Kay","Welcome! The key's in the lockbox, so give me a second.","어서 오세요! 열쇠가 lockbox에 있어서 잠시만요."],
      ["Client","No problem. Wow, the backyard looks big.","괜찮아요. 와, 뒷마당 넓네요."],
      ["Kay","It backs onto a ravine, so there are no neighbours behind you.","뒤가 ravine이라 뒷집이 없어요."],
      ["Client","That's nice. Is it a busy street?","좋네요. 차 많이 다니는 길인가요?"],
      ["Kay","Not at all. It's a cul-de-sac, so traffic is very light.","전혀요. 막다른 골목이라 차가 아주 적어요."],
      ["Client","What about schools? Our son starts grade nine next year.","학교는요? 아들이 내년에 9학년이에요."],
      ["Kay","Good question. I'll confirm the high school catchment and email you tonight.","좋은 질문이에요. 고등학교 학군 확인해서 오늘 밤 메일 드릴게요."],
      ["Client","Great. And how's the commute to downtown?","좋아요. 다운타운 출근은 어때요?"],
      ["Kay","About 40 minutes by GO train. There's also a plaza nearby with all the amenities.","GO 기차로 40분쯤이요. 근처 plaza에 편의시설도 다 있어요."]]}
  ]
}
];
