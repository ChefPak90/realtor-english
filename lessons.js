// 날마다 하나씩 추가합니다. 맨 위가 가장 최근 날짜.
// src: "12/8 듣기" = 12월 8일 「부동산 영어 듣기」 페이지에 있던 내용
//      "Claude 초안" = 이번에 새로 쓴 내용 (박셰프 확인 전)
window.LESSONS = [
{
  date: "2027-01-07",
  title: "리스팅 상담 — 가격 조정·간단한 손질·쇼잉 기간 집 관리",
  sentences: [
    {src:"Claude 초안", en:"If the home is overpriced, buyers may skip it.", ko:"가격이 너무 높으면 바이어들이 그냥 지나칠 수 있어요.", tip:"oh-ver-<b>PRYST</b> · overpriced의 v는 B가 아님, 끝 ed는 t 소리"},
    {src:"Claude 초안", en:"Let's talk about a price adjustment if we don't get any offers.", ko:"오퍼가 안 들어오면 가격 조정을 이야기해 봐요.", tip:"uh-<b>JUST</b>-ment · adjustment의 d는 소리 안 남"},
    {src:"Claude 초안", en:"A few paint touch-ups will make a big difference.", ko:"페인트를 몇 군데만 손봐도 확 달라 보일 거예요.", tip:"<b>TUCH</b>-ups · touch-ups는 '터첩스'처럼 이어서"},
    {src:"Claude 초안", en:"Please try to keep the house show-ready for the first two weeks.", ko:"처음 2주 동안은 언제든 보여 줄 수 있게 집을 정돈해 주세요.", tip:"<b>SHOH</b>-<b>RED</b>-ee · ready의 r은 혀를 입천장에 대지 않기"},
    {src:"Claude 초안", en:"Your listing will go live on Thursday morning.", ko:"리스팅은 목요일 아침에 올라갈 거예요.", tip:"goh <b>LYVE</b> · 여기서 live는 '리브'가 아니라 '라이브', 끝은 v 소리"}
  ],
  words: [
    {w:"overpriced", say:"oh-ver-<b>PRYST</b>", mean:"(시세보다) 가격이 너무 높은", src:"Claude 초안",
      ex:[["My buyers feel the house is a little overpriced.","제 바이어는 그 집 가격이 좀 높다고 느껴요."],["An overpriced home can sit on the market for a long time.","가격이 너무 높은 집은 시장에 오래 남아 있을 수 있어요."]]},
    {w:"price adjustment", say:"<b>PRYSS</b> uh-<b>JUST</b>-ment", mean:"가격 조정 — 리스팅 가격을 바꾸는 것 (보통 내린다는 말을 부드럽게 할 때 씀)", src:"Claude 초안",
      ex:[["The sellers agreed to a price adjustment this morning.","셀러가 오늘 아침 가격 조정에 동의했어요."],["We had more showings after the price adjustment.","가격을 조정한 뒤에 쇼잉이 늘었어요."]]},
    {w:"touch-ups", say:"<b>TUCH</b>-ups", mean:"간단한 손질 — 페인트 벗겨진 곳처럼 작은 흠을 고치는 것", src:"Claude 초안",
      ex:[["The hallway needs a few touch-ups before the photos.","사진 찍기 전에 복도를 몇 군데 손봐야 해요."],["I know a painter who does small touch-ups.","작은 손질도 해 주는 페인트 기사를 알아요."]]},
    {w:"show-ready", say:"<b>SHOH</b>-<b>RED</b>-ee", mean:"언제든 집을 보여 줄 수 있게 정돈된", src:"Claude 초안",
      ex:[["Is the house show-ready for tomorrow?","내일 바로 보여 줄 수 있게 집이 정돈돼 있나요?"],["It's hard to stay show-ready with young kids.","어린아이들이 있으면 늘 정돈해 두기가 쉽지 않죠."]]},
    {w:"go live", say:"goh <b>LYVE</b>", mean:"(리스팅이) 시스템에 올라가 공개되다", src:"Claude 초안",
      ex:[["When does your new listing go live?","새 리스팅은 언제 올라가요?"],["We can go live as soon as the photos are ready.","사진만 준비되면 바로 올릴 수 있어요."]]},
    {w:"net proceeds", say:"<b>NET</b> <b>PROH</b>-seedz", mean:"순수령액 — 모기지와 비용을 다 빼고 셀러 손에 남는 돈", src:"Claude 초안",
      ex:[["Your lawyer can confirm your net proceeds before closing.","클로징 전에 변호사가 순수령액을 확인해 줄 수 있어요."],["They'll use the net proceeds to buy a smaller home.","그분들은 순수령액으로 더 작은 집을 살 거예요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 내 리스팅 쇼잉 의견 듣기", src:"Claude 초안", other:"Scott", lines:[
      ["Kay","Hi Scott, it's Kay. Thanks for showing my listing yesterday. Any feedback?","안녕하세요 스콧, Kay예요. 어제 제 리스팅을 보여 주셔서 고마워요. 의견 있으세요?"],
      ["Scott","My buyers liked the layout, but they feel it's a bit overpriced.","바이어가 구조는 좋아했는데 가격이 좀 높다고 느껴요."],
      ["Kay","Thanks for being honest. Which comparables are they looking at?","솔직하게 말씀해 주셔서 고마워요. 어떤 비교 매물을 보고 계세요?"],
      ["Scott","Two homes on the next street. Both sold last month.","바로 옆길에 있는 두 집이요. 둘 다 지난달에 팔렸어요."],
      ["Kay","I know those two. Neither one has a finished basement.","그 두 집 알아요. 둘 다 지하가 마감돼 있지 않아요."],
      ["Scott","That's a fair point. Is the seller planning a price adjustment?","맞는 말씀이네요. 셀러가 가격을 조정할 계획이 있나요?"],
      ["Kay","I can't speak to that, but I'd be happy to present an offer.","그건 제가 말씀드릴 수 없지만, 오퍼를 주시면 기꺼이 전달할게요."],
      ["Scott","Okay. Let me talk to my buyers again tonight.","알겠어요. 오늘 밤 바이어와 다시 얘기해 볼게요."],
      ["Kay","Great. I'll email you the feature sheet with all the upgrades.","좋아요. 업그레이드 내용이 다 있는 집 소개지를 메일로 보낼게요."]]},
    {name:"셀러 상담 — 리스팅 올리기 전 마지막 준비", src:"Claude 초안", other:"Martha", lines:[
      ["Martha","Kay, when will our listing go live?","Kay, 저희 리스팅은 언제 올라가요?"],
      ["Kay","Thursday morning, if the touch-ups are done by Tuesday.","화요일까지 손질이 끝나면 목요일 아침이요."],
      ["Martha","The painter is coming on Monday. What else should we do?","페인트 기사가 월요일에 와요. 또 뭘 해야 해요?"],
      ["Kay","Try to keep the house show-ready. Some requests come on short notice.","언제든 보여 줄 수 있게 정돈해 두세요. 급하게 들어오는 요청도 있거든요."],
      ["Martha","That's hard with two kids, but we'll try.","아이가 둘이라 쉽지 않지만 해 볼게요."],
      ["Kay","Just do your best. A basket for the toys really helps.","하실 수 있는 만큼만 하세요. 장난감 담을 바구니 하나만 있어도 큰 도움이 돼요."],
      ["Martha","Good tip. What if we don't get any offers?","좋은 방법이네요. 오퍼가 하나도 안 들어오면요?"],
      ["Kay","We'll go over the feedback together, then decide on a price adjustment.","쇼잉 의견을 같이 살펴본 다음에 가격 조정을 할지 정해요."],
      ["Martha","Okay. And how much will we have left after everything?","알겠어요. 다 빼고 나면 저희에게 얼마가 남을까요?"],
      ["Kay","I'll prepare an estimate. Your lawyer can confirm the net proceeds before closing.","제가 대략 계산해 드릴게요. 순수령액은 클로징 전에 변호사가 확인해 줄 수 있어요."]]}
  ]
},
{
  date: "2027-01-06",
  title: "콘도 — 건물 규칙·단기 임대·소음·전기차 충전기",
  sentences: [
    {src:"Claude 초안", en:"Do the condo rules allow barbecues on the balcony?", ko:"콘도 규칙상 발코니에서 바비큐를 해도 되나요?", tip:"<b>BAL</b>-kuh-nee · balcony의 l을 빼먹지 않기, 강세는 맨 앞 ('발코니'처럼 고르게 읽지 않기)"},
    {src:"Claude 초안", en:"Does the building allow short-term rentals?", ko:"이 건물은 단기 임대를 허용하나요?", tip:"<b>SHORT</b>-turm <b>REN</b>-tulz · rentals의 r은 혀를 입천장에 대지 않기"},
    {src:"Claude 초안", en:"The soundproofing is good, so you won't hear much from next door.", ko:"방음이 잘돼서 옆집 소리가 별로 안 들려요.", tip:"<b>SOWND</b>-proo-fing · proofing의 p와 f를 또렷이 구분하기"},
    {src:"Claude 초안", en:"Can an EV charger be installed at this parking spot?", ko:"이 주차 자리에 전기차 충전기를 설치할 수 있나요?", tip:"ee-<b>VEE</b> <b>CHAR</b>-jer · EV의 V는 B가 아님 (윗니를 아랫입술에)"},
    {src:"Claude 초안", en:"It's a well-managed building, and the lobby is always clean.", ko:"관리가 잘되는 건물이고 로비가 늘 깨끗해요.", tip:"<b>WEL</b>-<b>MAN</b>-ijd · managed의 끝 ed는 짧은 d 소리 ('매니지드' 네 박자 아님)"}
  ],
  words: [
    {w:"condo rules", say:"<b>KON</b>-doh <b>ROOLZ</b>", mean:"콘도 규칙 — 반려동물·소음·발코니 사용 등 건물에서 지켜야 하는 규칙", src:"Claude 초안",
      ex:[["Please read the condo rules before you move in.","입주하시기 전에 콘도 규칙을 읽어 보세요."],["Do the condo rules say anything about large dogs?","콘도 규칙에 큰 개에 대한 내용이 있나요?"]]},
    {w:"short-term rental", say:"<b>SHORT</b>-turm <b>REN</b>-tul", mean:"단기 임대 — 며칠이나 몇 주씩 짧게 빌려주는 것", src:"Claude 초안",
      ex:[["This building doesn't allow short-term rentals.","이 건물은 단기 임대를 허용하지 않아요."],["My buyer is worried about short-term rentals on the same floor.","제 바이어는 같은 층에 단기 임대가 있을까 봐 걱정해요."]]},
    {w:"balcony", say:"<b>BAL</b>-kuh-nee", mean:"발코니", src:"Claude 초안",
      ex:[["The balcony is big enough for a small table.","발코니가 작은 테이블을 놓을 만큼 넓어요."],["You can walk out to the balcony from the living room.","거실에서 발코니로 바로 나갈 수 있어요."]]},
    {w:"soundproofing", say:"<b>SOWND</b>-proo-fing", mean:"방음 — 옆집·위층·바깥 소리를 막는 것", src:"Claude 초안",
      ex:[["How's the soundproofing between the units?","유닛 사이 방음은 어때요?"],["Let's be quiet for a minute and check the soundproofing.","잠깐 조용히 하고 방음이 어떤지 확인해 봐요."]]},
    {w:"EV charger", say:"ee-<b>VEE</b> <b>CHAR</b>-jer", mean:"전기차 충전기", src:"Claude 초안",
      ex:[["The parking spot already has an EV charger.","주차 자리에 전기차 충전기가 이미 있어요."],["Ask property management about installing an EV charger.","전기차 충전기 설치는 관리사무소에 문의해 보세요."]]},
    {w:"well-managed", say:"<b>WEL</b>-<b>MAN</b>-ijd", mean:"관리가 잘되는 (건물)", src:"Claude 초안",
      ex:[["My clients want a well-managed building with a good reserve fund.","제 고객은 관리가 잘되고 수선 적립금이 넉넉한 건물을 원해요."],["The hallways are spotless, so it looks well-managed.","복도가 아주 깨끗한 걸 보니 관리가 잘되는 것 같아요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 콘도 규칙과 충전기 묻기", src:"Claude 초안", other:"Sandra", lines:[
      ["Kay","Hi Sandra, it's Kay. I have a few questions about your condo listing.","안녕하세요 산드라, Kay예요. 콘도 리스팅에 대해 몇 가지 여쭤볼게요."],
      ["Sandra","Sure, Kay. What would you like to know?","네, Kay. 뭐가 궁금하세요?"],
      ["Kay","My buyer drives an electric car. Is there an EV charger at the parking spot?","제 바이어가 전기차를 타요. 주차 자리에 전기차 충전기가 있나요?"],
      ["Sandra","Not at that spot, but there are two shared chargers in visitor parking.","그 자리에는 없지만 방문자 주차장에 공용 충전기가 두 대 있어요."],
      ["Kay","Okay. That may not be a deal breaker. Could the owner install one?","알겠어요. 그것 때문에 안 사지는 않을 것 같아요. 소유주가 설치할 수도 있나요?"],
      ["Sandra","You'd have to ask property management. I'll send you their email.","관리사무소에 물어보셔야 해요. 메일 주소를 보내드릴게요."],
      ["Kay","Thanks. Does the building allow short-term rentals?","고마워요. 이 건물은 단기 임대를 허용하나요?"],
      ["Sandra","I don't believe so, but please check the condo rules.","제가 알기로는 안 되는데, 콘도 규칙을 확인해 보세요."],
      ["Kay","Will do. We'll also have a lawyer review the status certificate.","그럴게요. status certificate도 변호사에게 검토를 맡길 거예요."]]},
    {name:"쇼잉 — 바이어와 소음·발코니 확인하기", src:"Claude 초안", other:"Greg", lines:[
      ["Greg","I like this unit, but I work from home. Is it noisy?","이 유닛은 마음에 드는데, 제가 집에서 일해요. 시끄러울까요?"],
      ["Kay","Let's close the windows and listen for a minute.","창문을 닫고 잠깐 들어 봐요."],
      ["Greg","It's pretty quiet. I can't hear the neighbours at all.","꽤 조용하네요. 이웃 소리가 전혀 안 들려요."],
      ["Kay","The soundproofing seems good, but let's come back during rush hour.","방음이 좋은 것 같은데, 출퇴근 시간에 다시 와 봐요."],
      ["Greg","Good idea. Can I put a barbecue on the balcony?","좋은 생각이에요. 발코니에 바비큐 그릴을 놓아도 돼요?"],
      ["Kay","I'm not sure. I'll check the condo rules and get back to you.","확실하지 않아요. 콘도 규칙을 확인하고 다시 알려 드릴게요."],
      ["Greg","Thanks. Does the building seem well-managed to you?","고마워요. 보시기에 관리가 잘되는 건물 같아요?"],
      ["Kay","The lobby and hallways look great. I didn't see any red flags today.","로비와 복도는 아주 좋아 보여요. 오늘 본 데서는 위험 신호가 없었어요."],
      ["Greg","Great. What should we do next?","좋네요. 다음엔 뭘 할까요?"],
      ["Kay","I'll ask about special assessments and book a second showing.","특별 부과금이 있는지 물어보고 두 번째 쇼잉을 잡을게요."]]}
  ]
},
{
  date: "2027-01-05",
  title: "렌트 — 반려동물·집 안 세탁기·재계약과 이사 통보",
  sentences: [
    {src:"Claude 초안", en:"My client has a small dog. Is the building pet-friendly?", ko:"제 고객이 작은 개를 키워요. 반려동물을 키우기 괜찮은 건물인가요?", tip:"<b>PET</b>-frend-lee · friendly의 f를 p로 하지 않기"},
    {src:"Claude 초안", en:"She's hoping to find a place with in-unit laundry.", ko:"집 안에 세탁기가 있는 곳을 찾고 싶어 하세요.", tip:"<b>LAWN</b>-dree · laundry의 l은 혀끝을 윗잇몸에, dr은 붙여서"},
    {src:"Claude 초안", en:"The unit is vacant, so it's available immediately.", ko:"지금 비어 있는 집이라 바로 입주하실 수 있어요.", tip:"ih-<b>MEE</b>-dee-ut-lee · available의 v는 B가 아님 (윗니를 아랫입술에)"},
    {src:"Claude 초안", en:"Would your tenants like to renew the lease for another year?", ko:"세입자분들이 리스를 1년 더 재계약하고 싶어 하시나요?", tip:"ri-<b>NOO</b> · renew의 r은 혀를 입천장에 대지 않기"},
    {src:"Claude 초안", en:"Please talk to me before you give notice to your landlord.", ko:"집주인에게 나가겠다고 통보하시기 전에 저와 먼저 얘기해요.", tip:"give <b>NOH</b>-tiss · give의 v는 윗니를 아랫입술에 대고 짧게"}
  ],
  words: [
    {w:"pet-friendly", say:"<b>PET</b>-<b>FREND</b>-lee", mean:"반려동물을 반기는, 함께 살기 좋은 (집·건물)", src:"Claude 초안",
      ex:[["We're looking for a pet-friendly building near a park.","공원 근처에 반려동물과 살기 좋은 건물을 찾고 있어요."],["The listing says it's pet-friendly, but let me double-check.","리스팅에는 반려동물이 괜찮다고 나와 있는데 다시 확인해 볼게요."]]},
    {w:"in-unit laundry", say:"<b>IN</b>-yoo-nit <b>LAWN</b>-dree", mean:"집 안 세탁 시설 — 공용 세탁실이 아니라 유닛 안에 세탁기·건조기가 있는 것", src:"Claude 초안",
      ex:[["Does it have in-unit laundry, or is there a shared laundry room?","집 안에 세탁기가 있나요, 아니면 공용 세탁실을 쓰나요?"],["In-unit laundry is a must for this family.","이 가족에게는 집 안 세탁기가 꼭 필요해요."]]},
    {w:"available immediately", say:"uh-<b>VAY</b>-luh-bul ih-<b>MEE</b>-dee-ut-lee", mean:"바로 입주할 수 있는 — 렌트 광고에 자주 나오는 말", src:"Claude 초안",
      ex:[["Is the basement unit available immediately?","그 지하 유닛은 바로 입주할 수 있나요?"],["It's available immediately, but the landlord can wait a few weeks.","바로 입주할 수 있지만 집주인이 몇 주는 기다려 줄 수 있어요."]]},
    {w:"renew the lease", say:"ri-<b>NOO</b> the <b>LEESS</b>", mean:"리스를 재계약하다, 계약 기간을 더 늘리다", src:"Claude 초안",
      ex:[["The tenants want to renew the lease for one more year.","세입자가 1년 더 재계약하고 싶어 해요."],["Let's talk about your plans before you renew the lease.","재계약하시기 전에 앞으로의 계획을 얘기해 봐요."]]},
    {w:"give notice", say:"give <b>NOH</b>-tiss", mean:"(집을 비우겠다고) 정식으로 미리 통보하다", src:"Claude 초안",
      ex:[["Did the tenant give notice in writing?","세입자가 서면으로 통보했나요?"],["Check your lease before you give notice.","통보하시기 전에 리스 계약서를 확인하세요."]]},
    {w:"wear and tear", say:"<b>WAIR</b> and <b>TAIR</b>", mean:"생활 마모 — 평범하게 살면서 자연스럽게 생기는 흠이나 낡음", src:"Claude 초안",
      ex:[["The small marks on the wall look like normal wear and tear.","벽의 작은 자국들은 평범한 생활 마모로 보여요."],["The carpet shows some wear and tear, but it's clean.","카펫이 조금 닳았지만 깨끗해요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 렌트 리스팅 조건 묻기", src:"Claude 초안", other:"Amanda", lines:[
      ["Kay","Hi Amanda, it's Kay. Is your rental on Pine Street still available?","안녕하세요 아만다, Kay예요. Pine Street 렌트 아직 나와 있나요?"],
      ["Amanda","Yes, it is. It's vacant, so it's available immediately.","네, 있어요. 비어 있는 집이라 바로 입주할 수 있어요."],
      ["Kay","Great. My client has an older cat. Is the building pet-friendly?","좋네요. 제 고객이 나이 든 고양이를 키워요. 반려동물이 괜찮은 건물인가요?"],
      ["Amanda","Yes, lots of people there have pets. I'll let the landlord know.","네, 거기 반려동물 키우는 분이 많아요. 집주인에게도 말해 둘게요."],
      ["Kay","Thanks. Does the unit have in-unit laundry?","고마워요. 집 안에 세탁기가 있나요?"],
      ["Amanda","It does. The washer and dryer are in the hall closet.","있어요. 세탁기와 건조기가 복도 벽장 안에 있어요."],
      ["Kay","Perfect. I know it's short notice, but could you squeeze us in tonight?","좋아요. 급한 부탁인 건 아는데, 오늘 저녁에 저희를 끼워 넣어 주실 수 있어요?"],
      ["Amanda","How about six thirty? Just buzz me when you get here.","6시 반 어때요? 도착하시면 인터폰을 눌러 주세요."],
      ["Kay","That works. If she likes it, I'll send the rental application tomorrow.","좋아요. 고객이 마음에 들어 하면 내일 렌트 신청서를 보낼게요."]]},
    {name:"세입자 고객과 통화 — 재계약할까, 이사할까", src:"Claude 초안", other:"Jenny", lines:[
      ["Jenny","Kay, my landlord asked if I want to renew the lease.","Kay, 집주인이 재계약하고 싶은지 물어봤어요."],
      ["Kay","Okay. Are you happy there, or are you still on the fence?","그렇군요. 지금 집이 마음에 드세요, 아니면 아직 망설여지세요?"],
      ["Jenny","I like it, but I'd love a place with in-unit laundry.","좋긴 한데, 집 안에 세탁기가 있는 곳이면 정말 좋겠어요."],
      ["Kay","Is that a deal breaker, or just nice to have?","그게 없으면 절대 안 되는 거예요, 아니면 있으면 좋은 정도예요?"],
      ["Jenny","Just nice to have. Should I give notice now, to be safe?","있으면 좋은 정도예요. 혹시 모르니 지금 나간다고 통보할까요?"],
      ["Kay","Not yet. Let's see what's out there first, and read your lease carefully.","아직은 하지 마세요. 먼저 어떤 집이 나와 있는지 보고, 리스 계약서도 꼼꼼히 읽어 봐요."],
      ["Jenny","Good idea. I'm also worried about the marks on my floor.","좋은 생각이에요. 바닥에 난 자국도 걱정돼요."],
      ["Kay","It may just be wear and tear. Do you have photos from your move-in inspection?","그냥 생활 마모일 수도 있어요. 입주 점검 때 찍은 사진이 있으세요?"],
      ["Jenny","Yes, I took photos of every room.","네, 방마다 찍어 뒀어요."],
      ["Kay","Great, keep those. I'll send you a few listings tonight.","좋아요, 잘 보관하세요. 오늘 밤 리스팅 몇 개를 보내드릴게요."]]}
  ]
},
{
  date: "2027-01-04",
  title: "클로징 준비 — 잔금 준비·우편물 주소 변경·집 비우기",
  sentences: [
    {src:"Claude 초안", en:"Please get the bank draft ready a day before closing.", ko:"클로징 하루 전에 bank draft를 준비해 주세요.", tip:"<b>BANK</b> <b>DRAFT</b> · draft의 f를 p로 하지 않기, 끝 t는 살짝"},
    {src:"Claude 초안", en:"Your lawyer will explain how title insurance works.", ko:"title insurance가 어떤 보험인지는 변호사가 설명해 줄 거예요.", tip:"<b>TY</b>-tul in-<b>SHOOR</b>-unss · title의 가운데 t는 가볍게 굴려서"},
    {src:"Claude 초안", en:"Don't forget to forward your mail to the new address.", ko:"우편물이 새 주소로 가게 신청하는 것 잊지 마세요.", tip:"<b>FOR</b>-werd · forward의 f는 윗니를 아랫입술에, w는 입술을 둥글게"},
    {src:"Claude 초안", en:"The sellers will leave the house in broom-swept condition.", ko:"셀러가 짐을 빼고 바닥까지 쓸어 둔 상태로 집을 비워 줄 거예요.", tip:"<b>BROOM</b>-swept · broom의 r을 l로 하지 않기 (bloom처럼 들림)"},
    {src:"Claude 초안", en:"We just have a few loose ends to tie up this week.", ko:"이번 주에 마무리할 자잘한 일이 몇 가지 남았어요.", tip:"<b>LOOSS</b> <b>ENDZ</b> · loose의 끝은 s 소리 (z로 하면 lose처럼 들림)"}
  ],
  words: [
    {w:"bank draft", say:"<b>BANK</b> <b>DRAFT</b>", mean:"은행 보증 수표 — 은행이 지급을 보증하는 수표 (디파짓·잔금에 자주 씀)", src:"Claude 초안",
      ex:[["Who should the bank draft be payable to?","bank draft 받는 사람은 누구로 할까요?"],["You can pick up a bank draft at your branch.","거래하시는 은행 지점에서 bank draft를 받으실 수 있어요."]]},
    {w:"title insurance", say:"<b>TY</b>-tul in-<b>SHOOR</b>-unss", mean:"소유권 보험 — 집 소유권에 관련된 문제에 대비하는 보험", src:"Claude 초안",
      ex:[["Ask your lawyer what the title insurance covers.","title insurance로 무엇이 보장되는지 변호사에게 물어보세요."],["Title insurance is different from home insurance.","소유권 보험은 주택 보험과 달라요."]]},
    {w:"forward your mail", say:"<b>FOR</b>-werd yor <b>MAYL</b>", mean:"우편물이 새 주소로 가게 신청하다", src:"Claude 초안",
      ex:[["You can ask the post office to forward your mail.","우체국에 우편물을 새 주소로 보내 달라고 신청할 수 있어요."],["Did the sellers forward their mail yet?","셀러가 우편물 주소 이전을 신청하셨나요?"]]},
    {w:"broom-swept", say:"<b>BROOM</b>-swept", mean:"짐을 다 빼고 바닥을 쓸어 둔 (상태)", src:"Claude 초안",
      ex:[["Please leave the garage broom-swept too.","차고도 비우고 바닥을 쓸어 놔 주세요."],["Broom-swept doesn't mean professionally cleaned.","바닥을 쓸어 둔다는 게 전문 청소를 했다는 뜻은 아니에요."]]},
    {w:"loose ends", say:"<b>LOOSS</b> <b>ENDZ</b>", mean:"아직 마무리 안 된 자잘한 일들", src:"Claude 초안",
      ex:[["Are there any loose ends on your side?","그쪽에 아직 마무리 안 된 일이 있나요?"],["Let's tie up the loose ends before the long weekend.","연휴 전에 남은 일들을 마무리해요."]]},
    {w:"garage remote", say:"guh-<b>RAZH</b> ri-<b>MOHT</b>", mean:"차고 리모컨", src:"Claude 초안",
      ex:[["How many garage remotes come with the house?","이 집에 차고 리모컨이 몇 개 딸려 오나요?"],["The garage remote needs a new battery.","차고 리모컨 건전지를 갈아야 해요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 클로징 전 남은 일 정리", src:"Claude 초안", other:"Alan", lines:[
      ["Kay","Hi Alan, it's Kay. We close on Friday, so let's tie up the loose ends.","안녕하세요 앨런, Kay예요. 금요일이 클로징이니 남은 일들을 마무리해요."],
      ["Alan","Good idea. What's on your list?","좋은 생각이에요. 어떤 게 남았어요?"],
      ["Kay","At the final walkthrough, we saw some old paint cans in the garage.","마지막 방문 때 보니 차고에 오래된 페인트 통이 있었어요."],
      ["Alan","Sorry about that. The sellers will take them away tomorrow.","죄송해요. 셀러가 내일 치울 거예요."],
      ["Kay","Thanks. So the whole house will be broom-swept by Thursday night?","고마워요. 그럼 목요일 밤까지 집 전체를 비우고 쓸어 두시는 거죠?"],
      ["Alan","Yes, that's the plan. Anything else?","네, 그럴 계획이에요. 또 있나요?"],
      ["Kay","Just the garage remotes. We only saw one, so I want to avoid a mix-up.","차고 리모컨만요. 하나밖에 못 봐서 착오가 없었으면 해요."],
      ["Alan","There are two. I'll ask them to leave both on the kitchen counter.","두 개예요. 둘 다 주방 조리대 위에 두시라고 할게요."],
      ["Kay","Perfect. If anything comes up, just give me a heads-up.","좋아요. 무슨 일이 생기면 미리 알려 주세요."]]},
    {name:"고객과 통화 — 클로징 주간에 할 일", src:"Claude 초안", other:"Rebecca", lines:[
      ["Rebecca","Kay, we close on Friday, and I'm getting nervous!","Kay, 금요일이 클로징인데 점점 긴장돼요!"],
      ["Kay","That's normal. Have you signed the closing documents?","다들 그러세요. 클로징 서류에는 서명하셨어요?"],
      ["Rebecca","Yes, yesterday. The lawyer also asked for a bank draft.","네, 어제요. 변호사가 bank draft도 달라고 했어요."],
      ["Kay","Call the office to confirm the amount before you go to the bank.","은행에 가시기 전에 사무실에 전화해서 금액을 확인하세요."],
      ["Rebecca","Okay. What if I get an email with new payment instructions?","알겠어요. 돈 보내는 방법이 바뀌었다는 메일이 오면요?"],
      ["Kay","Don't send anything. Call your lawyer first, using a number you already have.","아무것도 보내지 마세요. 이미 알고 계신 번호로 변호사에게 먼저 전화하세요."],
      ["Rebecca","Good to know. Am I forgetting anything else?","알아 두면 좋겠네요. 제가 또 잊은 게 있을까요?"],
      ["Kay","Forward your mail, and make sure your utilities start on Friday.","우편물 주소를 옮기시고, 공과금 계정이 금요일부터 시작되는지 확인하세요."],
      ["Rebecca","I'll do both tonight. When will you have the keys?","오늘 밤 둘 다 할게요. 열쇠는 언제 받으세요?"],
      ["Kay","Probably in the afternoon. I'll call you as soon as the lawyers are done.","아마 오후일 거예요. 변호사들 일이 끝나는 대로 전화드릴게요."]]}
  ]
},
{
  date: "2027-01-03",
  title: "조건 — 살던 집 매매 조건·업자 견적·조건 충족 통지서",
  sentences: [
    {src:"Claude 초안", en:"Our offer is conditional on the sale of my buyers' home.", ko:"저희 오퍼는 바이어가 살던 집이 팔리는 것을 조건으로 해요.", tip:"<b>SAYL</b> · sale의 끝 l은 혀끝을 윗잇몸에 (sell처럼 짧게 하지 않기)"},
    {src:"Claude 초안", en:"The seller will accept that condition with an escape clause.", ko:"셀러가 escape clause를 넣으면 그 조건을 받아들이겠대요.", tip:"ih-<b>SKAYP</b> <b>KLAWZ</b> · clause의 끝은 z 소리"},
    {src:"Claude 초안", en:"The inspector found some old wiring in the basement.", ko:"인스펙터가 지하에서 오래된 전기 배선을 발견했어요.", tip:"<b>WYR</b>-ing · wiring의 w는 입술을 둥글게 내밀고 시작"},
    {src:"Claude 초안", en:"Let's get a quote before we decide on the condition.", ko:"조건을 어떻게 할지 정하기 전에 견적을 받아 봐요.", tip:"<b>KWOHT</b> · quote의 qu는 '쿠오'로 나누지 말고 kw로 붙여서"},
    {src:"Claude 초안", en:"My buyers just signed the notice of fulfilment.", ko:"바이어가 방금 조건 충족 통지서에 서명했어요.", tip:"ful-<b>FIL</b>-ment · f 두 번 모두 윗니를 아랫입술에"}
  ],
  words: [
    {w:"escape clause", say:"ih-<b>SKAYP</b> <b>KLAWZ</b>", mean:"조건부 계약 중에도 셀러가 다른 오퍼를 받을 수 있게 하는 조항 — 그때 첫 바이어는 정해진 시간 안에 조건을 풀지 결정", src:"Claude 초안",
      ex:[["With an escape clause, the seller can keep showing the house.","escape clause가 있으면 셀러가 집을 계속 보여 줄 수 있어요."],["Let me explain how the escape clause works.","escape clause가 어떻게 작동하는지 설명해 드릴게요."]]},
    {w:"notice of fulfilment", say:"<b>NOH</b>-tiss of ful-<b>FIL</b>-ment", mean:"조건 충족 통지서 — 조건이 충족됐다고 상대 쪽에 알리는 서류", src:"Claude 초안",
      ex:[["Please send the notice of fulfilment before the deadline.","기한 전에 조건 충족 통지서를 보내 주세요."],["We received your notice of fulfilment, so the deal is firm.","조건 충족 통지서를 받았으니 거래가 확정됐어요."]]},
    {w:"quote", say:"<b>KWOHT</b>", mean:"견적(서) — 공사나 수리에 드는 비용을 미리 받아 보는 것", src:"Claude 초안",
      ex:[["The roofer will send us a quote tomorrow.","지붕 업자가 내일 견적을 보내 줄 거예요."],["I'd get at least two quotes for the repair.","수리 견적은 적어도 두 군데서 받아 보시는 게 좋아요."]]},
    {w:"red flag", say:"<b>RED</b> <b>FLAG</b>", mean:"위험 신호 — 더 확인해 봐야 할 문제의 조짐", src:"Claude 초안",
      ex:[["Fresh paint on one basement wall can be a red flag.","지하 벽 한 곳만 새로 칠한 건 위험 신호일 수 있어요."],["The inspector didn't see any major red flags.","인스펙터가 보기에 큰 위험 신호는 없었어요."]]},
    {w:"foundation", say:"fown-<b>DAY</b>-shun", mean:"(집의) 기초 — 건물을 받치는 맨 아래 구조", src:"Claude 초안",
      ex:[["There's a small crack in the foundation.","기초에 작은 금이 하나 있어요."],["Has the seller done any work on the foundation?","셀러가 기초 공사를 한 적이 있나요?"]]},
    {w:"wiring", say:"<b>WYR</b>-ing", mean:"전기 배선", src:"Claude 초안",
      ex:[["The sellers updated the wiring when they renovated.","셀러가 집을 고칠 때 배선도 새로 했어요."],["Your insurance company may ask about the wiring.","보험사에서 배선에 대해 물어볼 수 있어요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 살던 집 매매 조건과 escape clause", src:"Claude 초안", other:"Diane", lines:[
      ["Kay","Hi Diane, it's Kay. Did the seller have a chance to look at our offer?","안녕하세요 다이앤, Kay예요. 셀러가 저희 오퍼를 보셨나요?"],
      ["Diane","Yes. They like the price, but the condition on your buyers' sale worries them.","네. 가격은 마음에 들어 하는데, 바이어분들 집이 팔려야 한다는 조건을 걱정하세요."],
      ["Kay","I understand. Their home is already listed, and the feedback has been good.","이해해요. 바이어 집은 이미 리스팅돼 있고, 보고 간 분들 반응도 좋아요."],
      ["Diane","The seller would accept it with an escape clause.","escape clause를 넣으면 셀러가 받아들이겠대요."],
      ["Kay","So you'd keep showing the house, and we'd get notice of another offer?","그럼 집은 계속 보여 주시고, 다른 오퍼가 들어오면 저희에게 통지해 주시는 거죠?"],
      ["Diane","Exactly. Then your buyers would have two days to decide.","맞아요. 그러면 바이어분들이 이틀 안에 결정하셔야 해요."],
      ["Kay","That sounds like a fair compromise. Let me go over it with them tonight.","서로 양보한 좋은 안 같아요. 오늘 밤 바이어와 살펴볼게요."],
      ["Diane","Great. I'll send you the wording this afternoon.","좋아요. 오늘 오후에 문구를 보내드릴게요."],
      ["Kay","Thanks. I'll confirm receipt and call you before the deadline.","고마워요. 받으면 확인해 드리고 기한 전에 전화드릴게요."]]},
    {name:"고객과 통화 — 인스펙션 뒤 견적 받고 조건 정하기", src:"Claude 초안", other:"Sophie", lines:[
      ["Sophie","Kay, the inspector mentioned a crack in the foundation. Is that a red flag?","Kay, 인스펙터가 기초에 금이 있다고 했어요. 위험 신호인가요?"],
      ["Kay","It could be minor, but I'm not an expert. Let's ask a foundation specialist.","별것 아닐 수도 있지만 저는 전문가가 아니에요. 기초 전문가에게 물어봐요."],
      ["Sophie","Okay. What about the old wiring?","알겠어요. 오래된 배선은요?"],
      ["Kay","I'd have an electrician look at it and give us a quote.","전기 기사에게 보이고 견적을 받는 게 좋겠어요."],
      ["Sophie","Do we have enough time for all that?","그걸 다 할 시간이 있을까요?"],
      ["Kay","It's tight, so I'll ask for a short extension today.","빠듯해서 오늘 짧게 연장을 요청할게요."],
      ["Sophie","And if everything looks fine?","다 괜찮으면요?"],
      ["Kay","Then you sign the notice of fulfilment, and that condition is done.","그럼 조건 충족 통지서에 서명하시면 그 조건은 끝나요."],
      ["Sophie","What if the repairs cost too much?","수리비가 너무 많이 나오면요?"],
      ["Kay","Then we can try to negotiate, or you can walk away. Don't waive anything yet.","그럼 협상해 보거나 물러나실 수 있어요. 아직 어떤 조건도 포기하지 마세요."]]}
  ]
},
{
  date: "2027-01-02",
  title: "협상 — 양보할 것과 못 할 것·망설이는 상대·조건 더 얹기",
  sentences: [
    {src:"Claude 초안", en:"The closing date is a deal breaker for my clients.", ko:"클로징 날짜가 안 맞으면 제 고객은 이 거래를 할 수 없어요.", tip:"<b>DEEL</b> <b>BRAY</b>-ker · breaker의 ea는 '에이' 소리 ('브리커' 아님)"},
    {src:"Claude 초안", en:"Would your seller be open to a compromise?", ko:"셀러분이 서로 조금씩 양보하실 생각이 있을까요?", tip:"<b>KOM</b>-pruh-myze · 강세는 맨 앞, 끝은 z 소리 ('프로미스' 아님)"},
    {src:"Claude 초안", en:"We can sweeten the deal with a larger deposit.", ko:"디파짓을 더 올려서 조건을 더 좋게 해 드릴 수 있어요.", tip:"<b>SWEE</b>-tun · larger의 l은 혀끝을 윗잇몸에, r은 혀를 대지 않기"},
    {src:"Claude 초안", en:"My buyers are still on the fence about the price.", ko:"제 바이어가 가격 때문에 아직 망설이고 있어요.", tip:"on the <b>FENSS</b> · fence의 f를 p로 하지 않기"},
    {src:"Claude 초안", en:"Is that offer still on the table?", ko:"그 제안은 아직 유효한가요?", tip:"on the <b>TAY</b>-bul · still의 끝 l은 혀끝을 윗잇몸에"}
  ],
  words: [
    {w:"deal breaker", say:"<b>DEEL</b> <b>BRAY</b>-ker", mean:"거래를 깨는 요소 — 이게 안 맞으면 거래를 안 하겠다는 점", src:"Claude 초안",
      ex:[["Is the small backyard a deal breaker for you?","뒷마당이 작으면 이 집은 안 되시겠어요?"],["The old roof isn't a deal breaker, but it affects our price.","지붕이 오래됐다고 거래를 접지는 않겠지만, 저희 가격에는 영향이 있어요."]]},
    {w:"compromise", say:"<b>KOM</b>-pruh-myze", mean:"타협(하다) — 서로 조금씩 양보해 합의하는 것", src:"Claude 초안",
      ex:[["We found a compromise on the closing date.","클로징 날짜는 서로 양보해서 합의했어요."],["My sellers will compromise on the dates, but not on the price.","제 셀러는 날짜는 양보해도 가격은 양보하지 않을 거예요."]]},
    {w:"sweeten the deal", say:"<b>SWEE</b>-tun the <b>DEEL</b>", mean:"조건을 더 얹어 제안을 매력 있게 만들다", src:"Claude 초안",
      ex:[["The seller added the patio set to sweeten the deal.","셀러가 조건을 더 좋게 하려고 파티오 세트를 얹어 줬어요."],["What could we do to sweeten the deal?","어떻게 하면 조건을 더 매력 있게 만들 수 있을까요?"]]},
    {w:"on the fence", say:"on the <b>FENSS</b>", mean:"(결정을 못 하고) 망설이는", src:"Claude 초안",
      ex:[["If you're on the fence, let's see the house one more time.","망설여지시면 집을 한 번 더 봐요."],["The seller is on the fence about your offer.","셀러가 보내 주신 오퍼를 두고 망설이고 있어요."]]},
    {w:"bottom line", say:"<b>BOT</b>-um <b>LYNE</b>", mean:"마지노선 — 더는 양보할 수 없는 가격이나 조건", src:"Claude 초안",
      ex:[["Let's agree on your bottom line before I call them.","제가 전화하기 전에 고객님의 마지노선을 정해 둬요."],["I can't share my client's bottom line.","제 고객의 마지노선은 말씀드릴 수 없어요."]]},
    {w:"on the table", say:"on the <b>TAY</b>-bul", mean:"(제안이) 아직 유효한, 논의 중인", src:"Claude 초안",
      ex:[["Our offer is on the table until eight tonight.","저희 오퍼는 오늘 밤 8시까지 유효해요."],["Is a later closing still on the table?","클로징을 늦추는 것도 아직 논의할 수 있나요?"]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 클로징 날짜를 두고 양보안 찾기", src:"Claude 초안", other:"Monica", lines:[
      ["Kay","Hi Monica, it's Kay. My buyers read the sign back, and they like the price.","안녕하세요 모니카, Kay예요. 바이어가 수정해서 보내 주신 오퍼를 봤는데 가격은 마음에 든대요."],
      ["Monica","Great. So do we have a deal?","좋네요. 그럼 합의된 건가요?"],
      ["Kay","Almost. The closing date is a deal breaker. It's too early for them.","거의요. 그런데 클로징 날짜가 걸려요. 그분들께는 너무 일러서 그대로는 어려워요."],
      ["Monica","I see. My sellers don't want to wait too long.","그렇군요. 제 셀러는 너무 오래 기다리고 싶어 하지 않으세요."],
      ["Kay","Would they be open to a compromise? Maybe two weeks later?","서로 조금씩 양보하면 어떨까요? 2주쯤 뒤로요?"],
      ["Monica","Maybe. What can you offer in return?","될 수도 있죠. 대신 뭘 해 주실 수 있어요?"],
      ["Kay","We can sweeten the deal with a larger deposit.","디파짓을 더 올려서 조건을 더 좋게 해 드릴 수 있어요."],
      ["Monica","That could work. I'll talk to them tonight.","그러면 될 것 같아요. 오늘 밤 셀러와 얘기해 볼게요."],
      ["Kay","Thanks. If they're flexible on the date, we can sign before the deadline.","고마워요. 날짜만 맞춰 주시면 기한 전에 서명할 수 있어요."]]},
    {name:"고객 상담 — 망설이는 바이어와 기준 정하기", src:"Claude 초안", other:"Eric", lines:[
      ["Eric","Kay, I'm still on the fence. I like the house, but the price worries me.","Kay, 아직 망설여져요. 집은 좋은데 가격이 걱정돼요."],
      ["Kay","That's okay. What do you like most about it?","괜찮아요. 어떤 점이 제일 마음에 드세요?"],
      ["Eric","It's bright, and there's lots of room for our things.","집이 환하고 짐 넣을 자리도 많아요."],
      ["Kay","Right. It has great storage space, and it's move-in ready.","맞아요. 수납공간이 아주 좋고 바로 입주할 수 있는 집이에요."],
      ["Eric","Is their last offer still on the table?","그쪽이 마지막으로 낸 제안은 아직 유효해요?"],
      ["Kay","Yes, until nine tonight. Let's decide your bottom line first.","네, 오늘 밤 9시까지요. 먼저 고객님의 마지노선을 정해요."],
      ["Eric","Okay. And if they won't accept it?","알겠어요. 그쪽에서 안 받아들이면요?"],
      ["Kay","Then we can walk away. There's no pressure to buy this one.","그럼 물러나면 돼요. 꼭 이 집을 사셔야 하는 건 아니에요."],
      ["Eric","That makes me feel better. Let me talk to my wife.","그 말을 들으니 마음이 놓이네요. 아내와 얘기해 볼게요."],
      ["Kay","Take your time. Just call me by eight, so I can prepare the paperwork.","천천히 얘기하세요. 서류를 준비할 수 있게 8시까지만 전화 주세요."]]}
  ]
},
{
  date: "2027-01-01",
  title: "오퍼 제출 — 서명 빠진 곳·오퍼 올리기·백업 오퍼",
  sentences: [
    {src:"Claude 초안", en:"We're sending you a clean offer with no conditions.", ko:"조건 없는 깔끔한 오퍼를 보내드릴게요.", tip:"<b>KLEEN</b> <b>OF</b>-er · clean의 ee는 길게, l은 혀끝을 윗잇몸에"},
    {src:"Claude 초안", en:"Our offer expires at nine tonight, so please call me before then.", ko:"저희 오퍼는 오늘 밤 9시에 만료되니 그 전에 전화 주세요.", tip:"ek-<b>SPY</b>-erz · expires의 p를 f로 하지 않기"},
    {src:"Claude 초안", en:"Your buyers missed one spot. Could they initial page three?", ko:"바이어분들이 한 군데를 빠뜨리셨어요. 3페이지에 이니셜을 해 주실 수 있을까요?", tip:"ih-<b>NISH</b>-ul · 가운데 ti는 sh 소리 ('이니셜'의 '니'에 강세)"},
    {src:"Claude 초안", en:"The seller is giving everyone a chance to improve their offers.", ko:"셀러가 모두에게 오퍼를 올릴 기회를 주고 있어요.", tip:"im-<b>PROOV</b> · improve의 v는 B가 아님 (윗니를 아랫입술에)"},
    {src:"Claude 초안", en:"Would the seller consider a backup offer from my clients?", ko:"셀러가 제 고객의 백업 오퍼를 고려해 주실까요?", tip:"<b>BAK</b>-up · 이어서 '배컵'처럼, k 뒤에 '으'를 넣지 않기"}
  ],
  words: [
    {w:"clean offer", say:"<b>KLEEN</b> <b>OF</b>-er", mean:"깔끔한 오퍼 — 조건이 없거나 아주 적은 오퍼", src:"Claude 초안",
      ex:[["The seller chose the clean offer over the higher one.","셀러가 가격이 더 높은 오퍼 대신 조건 없는 오퍼를 골랐어요."],["A clean offer is strong, but it carries more risk for you.","조건 없는 오퍼는 강하지만 고객님께는 위험이 더 커요."]]},
    {w:"expire", say:"ek-<b>SPY</b>-er", mean:"만료되다 — 정한 시각이 지나 효력이 끝나다", src:"Claude 초안",
      ex:[["The offer will expire at midnight.","오퍼는 자정에 만료돼요."],["We didn't hear back in time, so our offer expired.","제때 답을 못 받아서 저희 오퍼가 만료됐어요."]]},
    {w:"initial", say:"ih-<b>NISH</b>-ul", mean:"이니셜로 서명하다 — 페이지나 고친 곳 옆에 이름 첫 글자를 적다", src:"Claude 초안",
      ex:[["Please initial the bottom of each page.","페이지마다 맨 아래에 이니셜을 해 주세요."],["Both buyers need to initial the change.","바이어 두 분 모두 고친 곳에 이니셜을 하셔야 해요."]]},
    {w:"clause", say:"<b>KLAWZ</b>", mean:"조항 — 계약서에 넣는 조건이나 약속 한 항목", src:"Claude 초안",
      ex:[["Let me explain this clause before you sign.","서명하시기 전에 이 조항을 설명해 드릴게요."],["We added a clause about two visits before closing.","클로징 전에 두 번 방문한다는 조항을 넣었어요."]]},
    {w:"improve an offer", say:"im-<b>PROOV</b> an <b>OF</b>-er", mean:"오퍼를 더 좋게 고치다 — 가격을 올리거나 조건을 줄이는 것", src:"Claude 초안",
      ex:[["You have until eight to improve your offer.","8시까지 오퍼를 더 좋게 고치실 수 있어요."],["My buyers would like to improve their offer.","제 바이어가 오퍼를 더 좋게 고치고 싶어 해요."]]},
    {w:"backup offer", say:"<b>BAK</b>-up <b>OF</b>-er", mean:"백업 오퍼 — 먼저 받아들인 오퍼가 무산될 때를 대비해 넣어 두는 오퍼", src:"Claude 초안",
      ex:[["The first deal fell through, so they went with the backup offer.","첫 거래가 무산돼서 백업 오퍼로 진행했어요."],["Are you open to a backup offer?","백업 오퍼도 받으실 생각이 있나요?"]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 보낸 오퍼 확인과 다시 올리기", src:"Claude 초안", other:"Victor", lines:[
      ["Kay","Hi Victor, it's Kay. I just emailed you our offer package.","안녕하세요 빅터, Kay예요. 방금 오퍼 서류를 메일로 보냈어요."],
      ["Victor","Got it, thanks. It looks good, but one initial is missing on page three.","받았어요, 고마워요. 좋아 보이는데 3페이지에 이니셜 하나가 빠졌어요."],
      ["Kay","Thanks for catching that. My buyers will initial it right now.","알려 주셔서 고마워요. 바이어가 지금 바로 이니셜을 할 거예요."],
      ["Victor","Great. We have multiple offers, so the seller will review them at seven.","좋아요. 오퍼가 여러 개라서 셀러가 7시에 검토해요."],
      ["Kay","Okay. Will we get a chance to improve our offer?","알겠어요. 저희가 오퍼를 더 좋게 고칠 기회가 있을까요?"],
      ["Victor","Maybe, but I can't promise. I'd send your best now.","그럴 수도 있지만 장담은 못 해요. 지금 가장 좋은 오퍼를 보내시는 게 좋아요."],
      ["Kay","Understood. Ours is a clean offer, and it's irrevocable until eleven tonight.","알겠어요. 저희는 조건 없는 오퍼이고, 오늘 밤 11시까지 철회 불가예요."],
      ["Victor","Perfect. I'll call you once the seller decides.","좋아요. 셀러가 결정하면 전화드릴게요."],
      ["Kay","Thanks. I'll send the corrected page soon. Please confirm receipt.","고마워요. 고친 페이지를 곧 보낼게요. 받으시면 확인 부탁드려요."]]},
    {name:"고객 상담 — 서명 전에 오퍼 같이 읽기", src:"Claude 초안", other:"Natalie", lines:[
      ["Kay","Natalie, let's go over the offer before you sign anything.","나탈리, 서명하시기 전에 오퍼를 같이 살펴봐요."],
      ["Natalie","Good. What does this clause mean?","좋아요. 이 조항은 무슨 뜻이에요?"],
      ["Kay","It makes the offer conditional on a home inspection.","홈 인스펙션을 조건으로 건다는 뜻이에요."],
      ["Natalie","Would we have a better chance without it?","그걸 빼면 가능성이 더 커질까요?"],
      ["Kay","A clean offer is stronger, but the condition gives you time for due diligence.","조건 없는 오퍼가 더 강하지만, 조건이 있으면 꼼꼼히 확인할 시간이 생겨요."],
      ["Natalie","I'd rather keep it. What if they choose someone else?","그냥 두는 게 좋겠어요. 다른 사람을 고르면 어떡하죠?"],
      ["Kay","Then we can ask about a backup offer, in case the first deal falls through.","그러면 첫 거래가 무산될 때를 대비해 백업 오퍼를 물어볼 수 있어요."],
      ["Natalie","Okay. Where do I sign?","알겠어요. 어디에 서명해요?"],
      ["Kay","Sign here, and initial each page. I'll call you before the offer expires.","여기 서명하시고 페이지마다 이니셜을 해 주세요. 오퍼가 만료되기 전에 전화드릴게요."]]}
  ]
},
{
  date: "2026-12-31",
  title: "쇼잉 현장 — 채광·바닥재·수납·바로 입주할 수 있는 집",
  sentences: [
    {src:"Claude 초안", en:"This room gets a lot of natural light in the morning.", ko:"이 방은 아침에 햇빛이 아주 잘 들어요.", tip:"<b>NACH</b>-er-ul <b>LYT</b> · light의 l은 혀끝을 윗잇몸에 (right처럼 하지 않기)"},
    {src:"Claude 초안", en:"There's hardwood flooring throughout the main floor.", ko:"1층 전체에 원목 마루가 깔려 있어요.", tip:"<b>HARD</b>-wuud <b>FLOR</b>-ing · flooring의 fl을 pl로 하지 않기"},
    {src:"Claude 초안", en:"There's a powder room by the front entrance for guests.", ko:"현관 옆에 손님이 쓰기 좋은 간이 화장실이 있어요.", tip:"<b>POW</b>-der room · powder의 p를 f로 하지 않기"},
    {src:"Claude 초안", en:"You'll have plenty of storage space under the stairs.", ko:"계단 밑에 수납공간이 넉넉해요.", tip:"<b>STOR</b>-ij · storage를 '스토리지' 네 박자로 늘리지 않기 (두 박자)"},
    {src:"Claude 초안", en:"The house is move-in ready, so you won't need to renovate.", ko:"바로 들어가 살 수 있는 집이라 따로 고치실 필요가 없어요.", tip:"<b>MOOV</b>-in <b>RED</b>-ee · renovate의 v는 B가 아님"}
  ],
  words: [
    {w:"natural light", say:"<b>NACH</b>-er-ul <b>LYT</b>", mean:"자연광, 채광 — 창으로 들어오는 햇빛", src:"Claude 초안",
      ex:[["The big windows bring in lots of natural light.","큰 창문으로 햇빛이 많이 들어와요."],["My buyers are looking for a home with good natural light.","제 바이어는 채광이 좋은 집을 찾고 있어요."]]},
    {w:"hardwood flooring", say:"<b>HARD</b>-wuud <b>FLOR</b>-ing", mean:"원목 마루 (바닥재)", src:"Claude 초안",
      ex:[["Is that hardwood flooring or laminate?","저건 원목 마루예요, 아니면 라미네이트예요?"],["The sellers put in new hardwood flooring last year.","셀러가 작년에 원목 마루를 새로 깔았어요."]]},
    {w:"high ceilings", say:"<b>HY</b> <b>SEE</b>-lingz", mean:"높은 천장", src:"Claude 초안",
      ex:[["The high ceilings make the living room feel bigger.","천장이 높아서 거실이 더 넓게 느껴져요."],["Does the basement have high ceilings too?","지하도 천장이 높은가요?"]]},
    {w:"powder room", say:"<b>POW</b>-der room", mean:"간이 화장실 — 샤워나 욕조 없이 변기와 세면대만 있는 화장실", src:"Claude 초안",
      ex:[["The powder room is just off the hallway.","간이 화장실은 복도 바로 옆에 있어요."],["There's no powder room on the main floor.","1층에는 간이 화장실이 없어요."]]},
    {w:"storage space", say:"<b>STOR</b>-ij spayss", mean:"수납공간", src:"Claude 초안",
      ex:[["The garage has extra storage space on the back wall.","차고 뒷벽 쪽에 수납공간이 더 있어요."],["Is there enough storage space for your family?","가족이 쓰시기에 수납공간이 충분한가요?"]]},
    {w:"move-in ready", say:"<b>MOOV</b>-in <b>RED</b>-ee", mean:"바로 입주할 수 있는 — 따로 고치지 않아도 되는 상태", src:"Claude 초안",
      ex:[["They want something move-in ready, not a project.","그분들은 손볼 집 말고 바로 들어가 살 집을 원해요."],["The home was freshly painted and is move-in ready.","페인트를 새로 칠해서 바로 입주할 수 있는 집이에요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 쇼잉 끝나고 집 상태 묻기", src:"Claude 초안", other:"Peter", lines:[
      ["Kay","Hi Peter, it's Kay. We just finished our showing at your listing on Elm Street.","안녕하세요 피터, Kay예요. 방금 Elm Street 리스팅 쇼잉을 마쳤어요."],
      ["Peter","Hi Kay. Do you have any feedback for me?","안녕하세요 Kay. 의견 좀 들려주실래요?"],
      ["Kay","My buyers loved the natural light and the high ceilings.","바이어가 채광과 높은 천장을 정말 좋아했어요."],
      ["Peter","That's great to hear. Any concerns?","반가운 말씀이네요. 걱정되는 점은요?"],
      ["Kay","Just one. Is that hardwood flooring under the bedroom carpet?","하나만요. 침실 카펫 밑도 원목 마루인가요?"],
      ["Peter","I believe so, but let me check with the sellers.","그런 걸로 아는데, 셀러에게 확인해 볼게요."],
      ["Kay","Thanks. Also, are the new windows still under warranty?","고마워요. 그리고 새 창문은 아직 보증 기간인가요?"],
      ["Peter","Yes, they are. I'll send you the paperwork tonight.","네, 맞아요. 오늘 밤 서류를 보내드릴게요."],
      ["Kay","Perfect. If it all looks good, we'd like to book a second showing.","좋아요. 다 괜찮으면 두 번째 쇼잉을 잡고 싶어요."]]},
    {name:"쇼잉 — 바이어와 방마다 둘러보기", src:"Claude 초안", other:"Hannah", lines:[
      ["Kay","Come on in, Hannah. Here's the feature sheet for the house.","들어오세요 해나. 이 집 소개지예요."],
      ["Hannah","Thanks. It feels so bright in here!","고마워요. 집 안이 정말 환하네요!"],
      ["Kay","The living room faces south, so it gets natural light most of the day.","거실이 남향이라 거의 하루 종일 햇빛이 들어요."],
      ["Hannah","I love that. Is there a bathroom on this floor?","정말 좋네요. 이 층에 화장실이 있어요?"],
      ["Kay","Yes, there's a powder room down the hall. The full bathrooms are upstairs.","네, 복도 끝에 간이 화장실이 있어요. 샤워까지 되는 욕실은 위층에 있어요."],
      ["Hannah","We have a lot of stuff. Where would it all go?","저희가 짐이 많거든요. 그게 다 어디로 들어갈까요?"],
      ["Kay","The finished basement has plenty of storage space. Let me show you.","마감된 지하에 수납공간이 넉넉해요. 보여 드릴게요."],
      ["Hannah","Great. Would we have to fix anything before moving in?","좋네요. 이사 들어오기 전에 고쳐야 할 게 있을까요?"],
      ["Kay","It looks move-in ready to me, but a home inspection will tell us more.","제가 보기엔 바로 입주할 수 있을 것 같은데, 홈 인스펙션을 해 보면 더 정확히 알 수 있어요."]]}
  ]
},
{
  date: "2026-12-30",
  title: "쇼잉 예약 — 두 번째 쇼잉·급한 요청·출입 방법 확인",
  sentences: [
    {src:"Claude 초안", en:"My buyers loved the house and would like a second showing.", ko:"제 바이어가 집을 정말 마음에 들어 해서 한 번 더 보고 싶어 해요.", tip:"<b>SEK</b>-und <b>SHOH</b>-ing · loved의 v는 B가 아님 (윗니를 아랫입술에)"},
    {src:"Claude 초안", en:"I know it's short notice, but could we come by at five?", ko:"급하게 말씀드리는 건 아는데, 5시에 들러도 될까요?", tip:"<b>SHORT</b> <b>NOH</b>-tiss · notice의 끝은 s 소리 ('노티즈' 아님)"},
    {src:"Claude 초안", en:"Can you squeeze us in between the other showings?", ko:"다른 쇼잉 사이에 저희를 끼워 넣어 주실 수 있어요?", tip:"<b>SKWEEZ</b> us <b>IN</b> · squeeze의 끝은 z 소리, 앞에 '스'를 길게 넣지 않기"},
    {src:"Claude 초안", en:"Is there an alarm code, or will the system be off?", ko:"경보 해제 코드가 있나요, 아니면 경보를 꺼 두시나요?", tip:"uh-<b>LARM</b> <b>KOHD</b> · alarm의 l은 혀끝을 윗잇몸에"},
    {src:"Claude 초안", en:"Please buzz me when you arrive, and I'll let you in.", ko:"도착하시면 인터폰을 눌러 주세요. 문 열어 드릴게요.", tip:"<b>BUZ</b> me · buzz의 끝은 z 소리 (s로 하면 bus처럼 들림)"}
  ],
  words: [
    {w:"second showing", say:"<b>SEK</b>-und <b>SHOH</b>-ing", mean:"두 번째 쇼잉 — 마음에 든 집을 다시 보러 가는 것", src:"Claude 초안",
      ex:[["We'd like to book a second showing for Thursday evening.","목요일 저녁으로 두 번째 쇼잉을 잡고 싶어요."],["A second showing is a good time to measure the rooms.","두 번째 쇼잉은 방 크기를 재 보기 좋은 때예요."]]},
    {w:"short notice", say:"<b>SHORT</b> <b>NOH</b>-tiss", mean:"급한 통보 — 미리 알리지 못하고 촉박하게 알리는 것", src:"Claude 초안",
      ex:[["Sorry for the short notice.","급하게 말씀드려 죄송해요."],["Thanks for fitting us in on such short notice.","이렇게 급하게 부탁드렸는데 시간을 내주셔서 고마워요."]]},
    {w:"squeeze in", say:"<b>SKWEEZ</b> <b>IN</b>", mean:"(바쁜 일정 사이에) 끼워 넣다", src:"Claude 초안",
      ex:[["I can squeeze in one more showing before dinner.","저녁 식사 전에 쇼잉을 하나 더 끼워 넣을 수 있어요."],["Could you squeeze us in tomorrow morning?","내일 아침에 저희를 끼워 넣어 주실 수 있어요?"]]},
    {w:"alarm code", say:"uh-<b>LARM</b> <b>KOHD</b>", mean:"경보 해제 코드 — 집 보안 경보를 끄는 번호", src:"Claude 초안",
      ex:[["The alarm code is in the showing confirmation.","경보 해제 코드는 쇼잉 확인서에 있어요."],["Please use the same alarm code to set the alarm when you leave.","나가실 때 같은 코드로 경보를 다시 켜 주세요."]]},
    {w:"buzz", say:"<b>BUZ</b>", mean:"(건물 입구에서) 인터폰을 누르다, buzz in은 문을 열어 들여보내다", src:"Claude 초안",
      ex:[["Buzz unit 805, and the tenant will let you in.","805호 인터폰을 누르시면 세입자가 문을 열어 줄 거예요."],["The concierge can buzz you in.","concierge가 문을 열어 드릴 수 있어요."]]},
    {w:"no-show", say:"<b>NOH</b>-shoh", mean:"노쇼 — 연락 없이 약속에 나타나지 않는 것 (또는 그런 사람)", src:"Claude 초안",
      ex:[["The two o'clock showing was a no-show.","2시 쇼잉은 연락도 없이 안 왔어요."],["Please cancel in the app so you're not marked as a no-show.","노쇼로 처리되지 않게 앱에서 취소해 주세요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터에게 전화 — 급하게 두 번째 쇼잉 잡기", src:"Claude 초안", other:"Mark", lines:[
      ["Kay","Hi Mark, it's Kay. My buyers saw your listing on Cedar Court yesterday.","안녕하세요 마크, Kay예요. 제 바이어가 어제 Cedar Court 리스팅을 봤어요."],
      ["Mark","Hi Kay. What did they think?","안녕하세요 Kay. 어떻대요?"],
      ["Kay","They loved the layout. They'd like a second showing today, if possible.","구조를 정말 좋아했어요. 가능하면 오늘 한 번 더 보고 싶어 해요."],
      ["Mark","Today is pretty busy. We're almost fully booked.","오늘은 꽤 바빠요. 예약이 거의 다 찼어요."],
      ["Kay","I know it's short notice. Could you squeeze us in for twenty minutes?","급한 부탁인 건 알아요. 20분만 끼워 넣어 주실 수 있을까요?"],
      ["Mark","Let me look. Someone just cancelled their six o'clock. Does that work?","한번 볼게요. 방금 6시 팀이 취소했네요. 그때 괜찮으세요?"],
      ["Kay","Six is perfect. Is the alarm code the same as yesterday?","6시 딱 좋아요. 경보 해제 코드는 어제와 같나요?"],
      ["Mark","Yes, and the key is still in the lockbox.","네, 열쇠도 그대로 lockbox에 있어요."],
      ["Kay","Thanks, Mark. If we're running late, I'll text you right away.","고마워요 마크. 늦어지면 바로 문자 드릴게요."]]},
    {name:"고객과 통화 — 콘도 쇼잉 만날 곳과 들어가는 방법", src:"Claude 초안", other:"Julia", lines:[
      ["Kay","Hi Julia, your second showing is confirmed for tomorrow at eleven.","안녕하세요 줄리아, 두 번째 쇼잉이 내일 11시로 확정됐어요."],
      ["Julia","Great! Can I bring my parents this time?","좋아요! 이번에는 부모님을 모시고 가도 될까요?"],
      ["Kay","Of course. They can use visitor parking behind the building.","그럼요. 건물 뒤 방문자 주차를 쓰시면 돼요."],
      ["Julia","Where should we meet you?","어디서 만날까요?"],
      ["Kay","I'll go up first to turn on the lights. Just buzz unit 1204.","제가 먼저 올라가서 불을 켜 둘게요. 1204호 인터폰을 눌러 주세요."],
      ["Julia","Okay. Can we stay a bit longer than last time?","알겠어요. 지난번보다 조금 더 오래 봐도 돼요?"],
      ["Kay","Yes, I booked a longer time slot, so you can measure everything.","네, 시간대를 더 길게 잡아서 다 재 보실 수 있어요."],
      ["Julia","Perfect. I'll bring a tape measure.","좋아요. 줄자 가져갈게요."],
      ["Kay","Good idea. I'll print the floor plan, so we can write the sizes on it.","좋은 생각이에요. 크기를 적을 수 있게 평면도를 뽑아 갈게요."]]}
  ]
},
{
  date: "2026-12-29",
  title: "문제 상황 — 겹친 예약·갑작스러운 취소·착오 바로잡기",
  sentences: [
    {src:"Claude 초안", en:"I'm so sorry, I double-booked myself this afternoon.", ko:"정말 죄송해요, 제가 오늘 오후 약속을 겹치게 잡았어요.", tip:"<b>DUB</b>-ul-<b>BUUKT</b> · booked의 끝 ed는 t 소리"},
    {src:"Claude 초안", en:"There was a mix-up with the lockbox code.", ko:"lockbox 코드에 착오가 있었어요.", tip:"<b>MIKS</b>-up · 이어서 '믹섭'처럼, x 뒤에 '으'를 넣지 않기"},
    {src:"Claude 초안", en:"The seller had to cancel at the last minute.", ko:"셀러가 직전에 취소할 수밖에 없었어요.", tip:"<b>KAN</b>-sul · last의 l은 혀끝을 윗잇몸에"},
    {src:"Claude 초안", en:"Give me a few minutes, and I'll sort it out.", ko:"몇 분만 주시면 제가 해결할게요.", tip:"sort it <b>OWT</b> · 세 단어를 이어서, sort의 t는 가볍게 굴려서"},
    {src:"Claude 초안", en:"That was my mistake, and I'll make it up to you.", ko:"제 실수였어요. 꼭 만회할게요.", tip:"mih-<b>STAYK</b> · make it up은 '메이키럽'처럼 이어서"}
  ],
  words: [
    {w:"double-booked", say:"<b>DUB</b>-ul-<b>BUUKT</b>", mean:"예약이 겹친 — 같은 시간에 약속이 두 개 잡힌", src:"Claude 초안",
      ex:[["The two o'clock showing was double-booked.","2시 쇼잉 예약이 겹쳤어요."],["I think we're double-booked. Can you come at three instead?","예약이 겹친 것 같아요. 대신 3시에 오실 수 있어요?"]]},
    {w:"mix-up", say:"<b>MIKS</b>-up", mean:"착오, 혼선 — 시간·주소·서류 등이 뒤바뀐 일", src:"Claude 초안",
      ex:[["Sorry about the mix-up with the address.","주소에 착오가 있어서 죄송해요."],["There was a mix-up, and we got the wrong form.","착오가 있어서 다른 양식을 받았어요."]]},
    {w:"last-minute", say:"<b>LAST</b>-<b>MIN</b>-it", mean:"직전의, 막판의", src:"Claude 초안",
      ex:[["Thanks for fitting in a last-minute showing.","직전에 부탁드렸는데 쇼잉을 넣어 주셔서 고마워요."],["The seller made a last-minute change to the offer.","셀러가 막판에 오퍼 내용을 바꿨어요."]]},
    {w:"sort out", say:"sort <b>OWT</b>", mean:"(문제를) 해결하다, 정리하다", src:"Claude 초안",
      ex:[["Let's sort out the paperwork before Friday.","금요일 전에 서류를 정리해요."],["The lawyers are sorting out a small problem.","변호사들이 작은 문제를 해결하고 있어요."]]},
    {w:"fall through", say:"fawl <b>THROO</b>", mean:"(거래·계획이) 무산되다", src:"Claude 초안",
      ex:[["Their first deal fell through because of financing.","그분들의 첫 거래는 파이낸싱 때문에 무산됐어요."],["If this one falls through, we'll keep looking.","이번 건이 무산되면 계속 찾아볼게요."]]},
    {w:"make it up to you", say:"make it <b>UP</b> to yoo", mean:"(실수나 불편을) 만회하다, 보상하다", src:"Claude 초안",
      ex:[["I'm sorry about today. Let me make it up to you.","오늘 일은 죄송해요. 제가 만회할게요."],["We missed your call, but we'll make it up to you.","전화를 못 받았지만 꼭 만회할게요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터에게 전화 — 문 앞에서 lockbox가 안 열릴 때", src:"Claude 초안", other:"Tony", lines:[
      ["Kay","Hi Tony, it's Kay. I'm at your listing, but the lockbox won't open.","안녕하세요 토니, Kay예요. 리스팅 집 앞인데 lockbox가 안 열려요."],
      ["Tony","Oh no. Which code are you using?","이런. 어떤 코드를 쓰고 계세요?"],
      ["Kay","The one in the showing instructions. Could there be a mix-up?","쇼잉 안내에 있는 코드요. 혹시 착오가 있었을까요?"],
      ["Tony","Yes, sorry. We changed it this morning. I'll text you the new one.","네, 죄송해요. 오늘 아침에 바꿨어요. 새 코드를 문자로 보낼게요."],
      ["Kay","Thanks. There's another agent here too. Are we double-booked?","고마워요. 다른 에이전트도 와 있어요. 예약이 겹쳤나요?"],
      ["Tony","It looks like it. Let me sort it out with my office.","그런 것 같네요. 사무실과 얘기해서 해결할게요."],
      ["Kay","No problem. They can go first if we can keep our time slot after them.","괜찮아요. 그다음 시간대를 저희가 쓸 수 있으면 그분들이 먼저 보셔도 돼요."],
      ["Tony","That's very kind. Take all the time you need.","정말 친절하시네요. 필요한 만큼 천천히 보세요."],
      ["Kay","Thanks, Tony. I'll send you feedback tonight.","고마워요 토니. 오늘 밤 의견 보내드릴게요."]]},
    {name:"고객에게 전화 — 쇼잉이 직전에 취소됐을 때", src:"Claude 초안", other:"Linda", lines:[
      ["Kay","Hi Linda, I'm sorry, but the seller just cancelled our showing.","안녕하세요 린다, 죄송한데 셀러가 방금 쇼잉을 취소했어요."],
      ["Linda","Really? We're already in the car.","정말요? 저희 벌써 차에 탔는데요."],
      ["Kay","I know, and I'm sorry it's so last-minute. They accepted a conditional offer today.","그러시죠, 이렇게 직전에 알려 드려 죄송해요. 오늘 조건부 오퍼를 수락했대요."],
      ["Linda","Oh. So the house is gone?","아. 그럼 그 집은 끝난 거예요?"],
      ["Kay","Not completely. It isn't firm yet, so the deal could still fall through.","완전히는 아니에요. 아직 확정이 아니라서 거래가 무산될 수도 있어요."],
      ["Linda","Will you let us know if that happens?","그렇게 되면 알려 주실 거죠?"],
      ["Kay","Of course. I've asked the listing agent to call me right away.","그럼요. 리스팅 에이전트에게 바로 전화해 달라고 했어요."],
      ["Linda","Okay. We were really looking forward to today.","알겠어요. 오늘을 정말 기대했는데요."],
      ["Kay","Let me make it up to you. There's an open house nearby with a similar layout.","제가 만회할게요. 근처에 구조가 비슷한 집이 오픈 하우스를 하고 있어요."],
      ["Linda","That sounds good. Send me the address, and we'll meet you there.","좋아요. 주소 보내 주시면 거기서 봬요."]]}
  ]
},
{
  date: "2026-12-28",
  title: "동네·입지 설명 — 걷기 좋은 동네·길가 주차·집 뒤쪽 환경",
  sentences: [
    {src:"Claude 초안", en:"This area is very walkable, so you may not need a second car.", ko:"이 동네는 걸어 다니기 좋아서 차가 두 대까지는 필요 없을 수도 있어요.", tip:"<b>WAW</b>-kuh-bul · walk의 l은 소리 안 남, 끝의 -able은 약하게"},
    {src:"Claude 초안", en:"The backyard backs onto a park, so there are no houses behind you.", ko:"뒷마당이 공원과 맞닿아 있어서 뒤에 집이 없어요.", tip:"<b>BAKS</b> on-too · park의 p를 f로 하지 않기"},
    {src:"Claude 초안", en:"I love the mature trees on this street.", ko:"이 길은 크게 자란 나무들이 있어서 정말 좋아요.", tip:"muh-<b>CHOOR</b> <b>TREEZ</b> · trees의 끝 s는 z 소리"},
    {src:"Claude 초안", en:"Let's check the street parking rules with the city.", ko:"길가 주차 규정은 시청에 확인해 봐요.", tip:"<b>STREET</b> <b>PAR</b>-king · street을 '스트리트' 네 박자로 늘리지 않기 (한 박자)"},
    {src:"Claude 초안", en:"It's an up-and-coming area with a lot of new shops.", ko:"새 가게가 많이 생기며 떠오르는 동네예요.", tip:"up-and-<b>KUM</b>-ing · and는 약하게 '언'처럼 붙여서"}
  ],
  words: [
    {w:"walkable", say:"<b>WAW</b>-kuh-bul", mean:"걸어 다니기 좋은 — 가게·학교·정류장 등을 걸어서 갈 수 있는", src:"Claude 초안",
      ex:[["My buyers are looking for a walkable area.","제 바이어는 걸어 다니기 좋은 동네를 찾고 있어요."],["It's one of the most walkable parts of the city.","이 도시에서 걸어 다니기 가장 좋은 곳 중 하나예요."]]},
    {w:"backs onto", say:"<b>BAKS</b> on-too", mean:"(집 뒤쪽이) ~와 맞닿아 있다", src:"Claude 초안",
      ex:[["The house backs onto a school field.","이 집은 뒤쪽이 학교 운동장과 맞닿아 있어요."],["Does the property back onto a busy road?","그 집 뒤쪽이 차가 많은 큰길과 맞닿아 있나요?"]]},
    {w:"mature trees", say:"muh-<b>CHOOR</b> <b>TREEZ</b>", mean:"크게 자란 나무 — 오래된 동네의 장점으로 자주 말함", src:"Claude 초안",
      ex:[["The mature trees give the backyard a lot of shade.","큰 나무들 덕분에 뒷마당에 그늘이 많아요."],["Older streets often have mature trees and bigger lots.","오래된 길에는 큰 나무가 많고 대지도 더 넓은 편이에요."]]},
    {w:"street parking", say:"<b>STREET</b> <b>PAR</b>-king", mean:"길가 주차 — 집 앞 도로에 차를 세우는 것", src:"Claude 초안",
      ex:[["Is overnight street parking allowed here?","여기는 밤새 길가 주차가 되나요?"],["You may need a permit for street parking.","길가 주차에는 허가증이 필요할 수 있어요."]]},
    {w:"up-and-coming", say:"up-and-<b>KUM</b>-ing", mean:"떠오르는, 앞으로 좋아질 것 같은 (동네)", src:"Claude 초안",
      ex:[["Many first-time buyers are looking at up-and-coming areas.","첫 집을 사는 많은 분들이 떠오르는 동네를 보고 있어요."],["A few years ago, people called this area up-and-coming.","몇 년 전에는 이곳을 떠오르는 동네라고들 했어요."]]},
    {w:"daycare", say:"<b>DAY</b>-kair", mean:"어린이집", src:"Claude 초안",
      ex:[["Is there a daycare close to this house?","이 집 가까이에 어린이집이 있나요?"],["Call the daycare early, because there may be a waiting list.","대기자가 있을 수 있으니 어린이집에 일찍 전화해 보세요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 집 뒤쪽과 주차 묻기", src:"Claude 초안", other:"Steve", lines:[
      ["Kay","Hi Steve, it's Kay. I have a few questions about your listing on Willow Lane.","안녕하세요 스티브, Kay예요. Willow Lane 리스팅에 대해 몇 가지 여쭤볼게요."],
      ["Steve","Sure, go ahead.","네, 말씀하세요."],
      ["Kay","What does the property back onto?","그 집 뒤쪽은 뭐와 맞닿아 있나요?"],
      ["Steve","It backs onto a park. There's a trail back there too.","공원과 맞닿아 있어요. 그쪽에 산책로도 있어요."],
      ["Kay","Nice. My buyers have two cars. How's the street parking?","좋네요. 바이어가 차가 두 대예요. 길가 주차는 어때요?"],
      ["Steve","It's usually easy, but check the overnight rules with the city.","보통은 쉬운데, 밤샘 주차 규정은 시청에 확인해 보세요."],
      ["Kay","Will do. Does it get noisy during rush hour?","그럴게요. 출퇴근 시간에는 시끄러운가요?"],
      ["Steve","Not really. The main road is a few blocks away.","별로요. 큰길은 몇 블록 떨어져 있어요."],
      ["Kay","Great. I'll send a showing request for Saturday and give you feedback after.","좋아요. 토요일로 쇼잉 요청을 보내고, 끝나면 의견 드릴게요."]]},
    {name:"쇼잉 — 바이어와 동네 걸어 보기", src:"Claude 초안", other:"Megan", lines:[
      ["Megan","This street is beautiful. Look at those trees!","이 길 정말 예쁘네요. 저 나무들 좀 보세요!"],
      ["Kay","I love the mature trees here. They really add to the curb appeal.","여기 큰 나무들이 참 좋아요. 집의 첫인상도 훨씬 좋아 보이고요."],
      ["Megan","Can we walk to any shops?","걸어갈 만한 가게가 있어요?"],
      ["Kay","Yes, it's very walkable. The plaza is just around the corner.","네, 걸어 다니기 아주 좋아요. 모퉁이만 돌면 plaza예요."],
      ["Megan","Great. We'll also need a daycare for our daughter.","좋네요. 딸이 다닐 어린이집도 필요해요."],
      ["Kay","There's one near the rec centre. I'd call and ask about the waiting list.","rec centre 근처에 하나 있어요. 전화해서 대기자가 있는지 물어보시는 게 좋아요."],
      ["Megan","My friend says this area is up-and-coming. Is that true?","친구가 이 동네가 떠오르는 곳이래요. 정말이에요?"],
      ["Kay","There are a lot of new shops, but nobody can promise future prices.","새 가게는 많이 생겼지만, 앞으로의 가격은 아무도 장담할 수 없어요."],
      ["Megan","That's fair. Could we come back in the evening?","맞는 말씀이에요. 저녁에 다시 와 볼 수 있을까요?"],
      ["Kay","Good idea. We can check the noise and the street parking then.","좋은 생각이에요. 그때 소음과 길가 주차를 확인해 보면 돼요."]]}
  ]
},
{
  date: "2026-12-27",
  title: "모기지·금융 — 고정·변동 금리·월 납입금·브리지론",
  sentences: [
    {src:"Claude 초안", en:"Are you leaning toward a fixed rate or a variable rate?", ko:"고정 금리와 변동 금리 중 어느 쪽으로 마음이 기우세요?", tip:"<b>VAIR</b>-ee-uh-bul · variable의 v는 B가 아님 (윗니를 아랫입술에)"},
    {src:"Claude 초안", en:"What monthly payment would you be comfortable with?", ko:"매달 얼마 정도 내시면 부담이 없으시겠어요?", tip:"<b>MUNTH</b>-lee · monthly의 th는 혀끝을 이 사이에"},
    {src:"Claude 초안", en:"Don't forget to set aside some money for closing costs.", ko:"클로징 비용으로 쓸 돈도 잊지 말고 따로 챙겨 두세요.", tip:"<b>KLOH</b>-zing <b>KOSTS</b> · costs의 o를 coast처럼 '오우'로 하지 않기"},
    {src:"Claude 초안", en:"A longer amortization usually means a lower monthly payment.", ko:"상환 기간이 길면 보통 월 납입금이 줄어요.", tip:"am-er-tih-<b>ZAY</b>-shun · 강세는 뒤쪽 '제이'에, z 소리를 또렷이"},
    {src:"Claude 초안", en:"If your closing dates don't line up, ask about a bridge loan.", ko:"두 집 클로징 날짜가 안 맞으면 브리지론을 문의해 보세요.", tip:"<b>BRIJ</b> <b>LOHN</b> · loan의 l은 혀끝을 윗잇몸에 (r로 하지 않기)"}
  ],
  words: [
    {w:"fixed rate", say:"<b>FIKST</b> <b>RAYT</b>", mean:"고정 금리 — 약정 기간 동안 바뀌지 않는 금리", src:"Claude 초안",
      ex:[["With a fixed rate, your payment stays the same during the term.","고정 금리는 약정 기간 동안 납입금이 그대로예요."],["My clients feel safer with a fixed rate.","제 고객은 고정 금리가 더 마음이 놓인대요."]]},
    {w:"variable rate", say:"<b>VAIR</b>-ee-uh-bul <b>RAYT</b>", mean:"변동 금리 — 시장 상황에 따라 오르내리는 금리", src:"Claude 초안",
      ex:[["A variable rate can go up or down over time.","변동 금리는 시간이 지나면서 오르거나 내릴 수 있어요."],["Ask your broker how a variable rate would affect your budget.","변동 금리면 예산이 어떻게 달라지는지 브로커에게 물어보세요."]]},
    {w:"monthly payment", say:"<b>MUNTH</b>-lee <b>PAY</b>-ment", mean:"월 납입금 — 매달 갚는 모기지 금액", src:"Claude 초안",
      ex:[["Your broker can estimate the monthly payment for this house.","브로커가 이 집의 월 납입금을 어림해 줄 수 있어요."],["Remember to add the maintenance fees to your monthly payment.","월 납입금에 관리비도 더해서 생각하세요."]]},
    {w:"amortization", say:"am-er-tih-<b>ZAY</b>-shun", mean:"(모기지) 상환 기간 — 대출을 다 갚는 데 걸리는 전체 기간", src:"Claude 초안",
      ex:[["What amortization did your lender offer you?","대출 기관이 상환 기간을 얼마로 제안했어요?"],["A shorter amortization means you pay less interest overall.","상환 기간이 짧으면 내는 이자가 전체로는 줄어요."]]},
    {w:"closing costs", say:"<b>KLOH</b>-zing <b>KOSTS</b>", mean:"클로징 비용 — 변호사비·세금처럼 집값 말고 클로징 때 드는 돈", src:"Claude 초안",
      ex:[["Your lawyer can give you an estimate of the closing costs.","변호사가 클로징 비용을 어림잡아 알려 줄 수 있어요."],["Closing costs are separate from your down payment.","클로징 비용은 다운페이먼트와 별개예요."]]},
    {w:"bridge loan", say:"<b>BRIJ</b> <b>LOHN</b>", mean:"브리지론 — 살던 집 매매 대금이 들어오기 전에 새 집을 클로징할 때 잠깐 쓰는 대출", src:"Claude 초안",
      ex:[["They need a bridge loan for about two weeks.","그분들은 2주 정도 브리지론이 필요해요."],["Does your lender offer bridge loans?","거래하시는 대출 기관에서 브리지론을 해 주나요?"]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 클로징 날짜와 브리지론", src:"Claude 초안", other:"Karen", lines:[
      ["Karen","Hi Kay, my sellers like your offer, but they need an earlier closing.","안녕하세요 Kay, 셀러가 오퍼는 마음에 들어 하는데 클로징을 더 앞당겨야 한대요."],
      ["Kay","Thanks, Karen. How much earlier are they thinking?","고마워요 캐런. 얼마나 앞당기고 싶어 하세요?"],
      ["Karen","About two weeks. Is that possible?","2주쯤이요. 가능할까요?"],
      ["Kay","Maybe. My buyers' current home closes at the end of the month.","될 수도 있어요. 바이어가 지금 사는 집이 월말에 클로징이거든요."],
      ["Karen","So they'd own both homes for a short time?","그럼 잠깐 집 두 채를 갖게 되는 거네요?"],
      ["Kay","Right. They would need a bridge loan, so I'll check with their mortgage broker.","맞아요. 브리지론이 필요할 테니 모기지 브로커에게 확인해 볼게요."],
      ["Karen","Okay. Is their sale firm?","알겠어요. 그쪽 집 매매는 확정됐나요?"],
      ["Kay","Yes, it went firm last week. Their lender will want to see the paperwork.","네, 지난주에 확정됐어요. 대출 기관에서 서류를 보자고 할 거예요."],
      ["Karen","Great. Can you let me know by tomorrow?","좋아요. 내일까지 알려 주실 수 있어요?"],
      ["Kay","Will do. If it works, please send the sign back with the new date.","그럴게요. 가능하면 새 날짜로 수정한 오퍼를 보내 주세요."]]},
    {name:"고객 상담 — 월 납입금과 금리 고르기", src:"Claude 초안", other:"Brian", lines:[
      ["Brian","Kay, we got our pre-approval, but now I'm confused about the rates.","Kay, 사전승인은 받았는데 이제 금리가 헷갈려요."],
      ["Kay","That's normal. Did your broker explain fixed and variable rates?","다들 그러세요. 브로커가 고정 금리와 변동 금리를 설명해 줬어요?"],
      ["Brian","A little. Which one should we choose?","조금요. 어느 쪽을 골라야 할까요?"],
      ["Kay","That's a question for your broker. I can't give mortgage advice.","그건 브로커에게 물어보셔야 해요. 저는 모기지 조언을 드릴 수 없어요."],
      ["Brian","Fair enough. What should I ask?","그렇겠네요. 뭘 물어보면 될까요?"],
      ["Kay","Ask for the monthly payment with each one, and if there's a rate hold.","각각 월 납입금이 얼마인지, 금리 보장이 있는지 물어보세요."],
      ["Brian","Good idea. Is the down payment all we need to save?","좋은 생각이에요. 다운페이먼트만 모아 두면 되나요?"],
      ["Kay","No, you'll also need money for closing costs. Your lawyer can give you an estimate.","아니요, 클로징 비용도 필요해요. 변호사가 어림잡아 알려 줄 수 있어요."],
      ["Brian","Okay. I'll call them both on Monday.","알겠어요. 월요일에 두 분 모두에게 전화할게요."],
      ["Kay","Perfect. Once you know your budget, I'll book some showings.","좋아요. 예산이 정해지면 쇼잉을 잡을게요."]]}
  ]
},
{
  date: "2026-12-26",
  title: "리스팅 상담 — 리스팅 계약·오픈 하우스·온라인 투어",
  sentences: [
    {src:"Claude 초안", en:"Once you sign the listing agreement, I'll book the photographer.", ko:"리스팅 계약서에 서명하시면 사진 촬영을 예약할게요.", tip:"uh-<b>GREE</b>-ment · agreement의 첫 a는 약하게 '어'"},
    {src:"Claude 초안", en:"We'll hold an open house on Saturday and Sunday afternoon.", ko:"토요일과 일요일 오후에 오픈 하우스를 열 거예요.", tip:"<b>OH</b>-pun <b>HOWSS</b> · 명사 house의 끝 s는 s 소리 (z로 하지 않기)"},
    {src:"Claude 초안", en:"The virtual tour lets buyers walk through the home online.", ko:"온라인 투어로 바이어가 집 안을 걸어 보듯 볼 수 있어요.", tip:"<b>VUR</b>-choo-ul · virtual의 v는 B가 아님 (윗니를 아랫입술에)"},
    {src:"Claude 초안", en:"I'll put all the upgrades on the feature sheet.", ko:"업그레이드한 내용을 집 소개지(feature sheet)에 다 넣을게요.", tip:"<b>FEE</b>-cher <b>SHEET</b> · sheet의 ee는 길게 늘이기 (짧게 하면 다른 단어)"},
    {src:"Claude 초안", en:"Homes that are priced right usually spend fewer days on market.", ko:"가격을 잘 잡은 집은 보통 시장에 나와 있는 기간이 짧아요.", tip:"<b>DAYZ</b> on <b>MAR</b>-kit · days의 끝 s는 z 소리"}
  ],
  words: [
    {w:"listing agreement", say:"<b>LIS</b>-ting uh-<b>GREE</b>-ment", mean:"리스팅 계약 — 셀러가 리얼터에게 집 판매를 맡기며 서명하는 계약", src:"Claude 초안",
      ex:[["Let's go over the listing agreement together before you sign.","서명하시기 전에 리스팅 계약서를 같이 살펴봐요."],["The listing agreement shows the start and end dates.","리스팅 계약서에 시작일과 종료일이 나와 있어요."]]},
    {w:"open house", say:"<b>OH</b>-pun <b>HOWSS</b>", mean:"오픈 하우스 — 정해진 시간에 누구나 와서 집을 볼 수 있게 여는 것", src:"Claude 초안",
      ex:[["We had a busy open house on Sunday.","일요일 오픈 하우스에 사람이 많이 왔어요."],["Would you like to come to the open house this weekend?","이번 주말 오픈 하우스에 오시겠어요?"]]},
    {w:"virtual tour", say:"<b>VUR</b>-choo-ul <b>TOOR</b>", mean:"온라인 투어 — 사진·영상으로 집 안을 걸어 보듯 보는 것", src:"Claude 초안",
      ex:[["The virtual tour will go live with the listing.","온라인 투어는 리스팅과 함께 올라가요."],["Buyers from out of town love a virtual tour.","다른 지역에 사는 바이어들이 온라인 투어를 아주 좋아해요."]]},
    {w:"feature sheet", say:"<b>FEE</b>-cher <b>SHEET</b>", mean:"집 소개지 — 집의 장점과 업그레이드를 한 장에 정리한 안내지", src:"Claude 초안",
      ex:[["Please take a feature sheet on your way out.","나가실 때 집 소개지 한 장 가져가세요."],["I'll add the new roof to the feature sheet.","새 지붕도 집 소개지에 넣을게요."]]},
    {w:"days on market", say:"<b>DAYZ</b> on <b>MAR</b>-kit", mean:"매물이 시장에 나와 있던 기간 (줄여서 DOM)", src:"Claude 초안",
      ex:[["How many days on market does that listing have?","그 리스팅은 시장에 나온 지 며칠 됐어요?"],["More days on market can make buyers ask questions.","시장에 오래 나와 있으면 바이어가 이유를 궁금해할 수 있어요."]]},
    {w:"pre-listing inspection", say:"<b>PREE</b>-lis-ting in-<b>SPEK</b>-shun", mean:"리스팅 전 인스펙션 — 셀러가 집을 내놓기 전에 미리 받는 주택 점검", src:"Claude 초안",
      ex:[["A pre-listing inspection can help us avoid surprises.","리스팅 전 인스펙션을 받아 두면 뜻밖의 문제를 피할 수 있어요."],["We can share the pre-listing inspection with buyers.","리스팅 전 인스펙션 보고서를 바이어에게 보여 줄 수 있어요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 새 리스팅 쇼잉과 오픈 하우스", src:"Claude 초안", other:"Rachel", lines:[
      ["Rachel","Hi Kay, it's Rachel. I saw your new listing on Oak Crescent.","안녕하세요 Kay, 레이철이에요. Oak Crescent 새 리스팅 봤어요."],
      ["Kay","Hi Rachel. Thanks for calling. It just went live this morning.","안녕하세요 레이철. 전화 고마워요. 오늘 아침에 막 올라갔어요."],
      ["Rachel","My buyers love the photos. Is there an open house?","제 바이어가 사진을 아주 좋아해요. 오픈 하우스 해요?"],
      ["Kay","Yes, Saturday and Sunday from two to four. The virtual tour is up too.","네, 토요일과 일요일 2시부터 4시까지요. 온라인 투어도 올라가 있어요."],
      ["Rachel","Great. Are you holding offers?","좋아요. 오퍼는 모아 두시나요?"],
      ["Kay","We are. The offer date is next Wednesday at seven.","네. 오퍼 날짜는 다음 주 수요일 7시예요."],
      ["Rachel","Can we book a private showing before that?","그 전에 따로 쇼잉을 잡을 수 있을까요?"],
      ["Kay","Of course. Please read the showing instructions. The lockbox is on the side door.","그럼요. 쇼잉 안내를 읽어 주세요. lockbox는 옆문에 있어요."],
      ["Rachel","Will do. Did the seller do a pre-listing inspection?","그럴게요. 셀러가 리스팅 전 인스펙션을 받았나요?"],
      ["Kay","Yes, it's attached to the listing. I'll email the feature sheet too. Please send me feedback after.","네, 리스팅에 첨부돼 있어요. 집 소개지도 메일로 보낼게요. 보시고 의견 보내 주세요."]]},
    {name:"셀러 상담 — 리스팅 계약과 내놓기 전 준비", src:"Claude 초안", other:"Helen", lines:[
      ["Helen","Kay, we're ready to sign the listing agreement.","Kay, 리스팅 계약서에 서명할 준비가 됐어요."],
      ["Kay","Great. Before we list, I'd recommend a pre-listing inspection.","좋아요. 내놓기 전에 리스팅 전 인스펙션을 받아 보시길 권해요."],
      ["Helen","Why do we need that?","그게 왜 필요해요?"],
      ["Kay","If we get multiple offers, buyers can offer with more confidence.","오퍼가 여러 개 들어올 때 바이어가 더 안심하고 오퍼를 넣을 수 있어요."],
      ["Helen","Makes sense. When will the photos be taken?","그렇네요. 사진은 언제 찍어요?"],
      ["Kay","Next Tuesday, once you declutter and the staging is done.","다음 주 화요일이요. 짐 정리와 스테이징이 끝나면요."],
      ["Helen","And the open house?","오픈 하우스는요?"],
      ["Kay","The first weekend. The virtual tour will help buyers from out of town too.","첫 주말에 해요. 온라인 투어는 다른 지역 바이어에게도 도움이 될 거예요."],
      ["Helen","What if it sits on the market for a long time?","시장에 오래 남아 있으면 어떡해요?"],
      ["Kay","If the days on market go up, we'll review the comparables together and adjust.","나와 있는 기간이 길어지면 비교 매물을 같이 다시 보고 조정할게요."]]}
  ]
},
{
  date: "2026-12-25",
  title: "콘도 — 특별 부과금·출입 카드·전망 확인",
  sentences: [
    {src:"Claude 초안", en:"Has the building had any special assessments recently?", ko:"최근에 건물에 특별 부과금이 있었나요?", tip:"uh-<b>SESS</b>-ment · assessment의 ss는 s 소리 (sh로 하지 않기)"},
    {src:"Claude 초안", en:"The condo board is planning to replace the windows next year.", ko:"콘도 이사회가 내년에 창문을 교체할 계획이에요.", tip:"<b>BORD</b> · board의 oa는 '보어'처럼 길게, 끝 d는 살짝"},
    {src:"Claude 초안", en:"You'll get two fobs and one parking spot with the unit.", ko:"이 유닛에는 출입 카드(fob) 두 개와 주차 자리 하나가 딸려 와요.", tip:"<b>FOB</b> · fob의 f를 p로 하지 않기 ('폽' 아님)"},
    {src:"Claude 초안", en:"Is there visitor parking for my family on weekends?", ko:"주말에 가족이 쓸 방문자 주차가 있나요?", tip:"<b>VIZ</b>-it-er · visitor의 v는 B가 아님, s는 z 소리"},
    {src:"Claude 초안", en:"This unit faces south and has an unobstructed view of the lake.", ko:"이 유닛은 남향이고 호수 쪽 전망이 막힘 없이 트여 있어요.", tip:"un-ub-<b>STRUK</b>-tid · view의 v는 윗니를 아랫입술에"}
  ],
  words: [
    {w:"special assessment", say:"<b>SPESH</b>-ul uh-<b>SESS</b>-ment", mean:"특별 부과금 — 수선 적립금이 모자랄 때 소유주들에게 따로 걷는 돈", src:"Claude 초안",
      ex:[["Are there any special assessments coming up?","앞으로 예정된 특별 부과금이 있나요?"],["The status certificate will show any special assessment.","특별 부과금이 있으면 status certificate에 나와요."]]},
    {w:"condo board", say:"<b>KON</b>-doh <b>BORD</b>", mean:"콘도 이사회 — 소유주들이 뽑아 건물 운영을 정하는 모임", src:"Claude 초안",
      ex:[["The condo board decides on major repairs.","큰 수리는 콘도 이사회가 정해요."],["The condo board recently approved a new gym.","콘도 이사회가 얼마 전에 새 헬스장을 승인했어요."]]},
    {w:"fob", say:"<b>FOB</b>", mean:"출입 카드·키 태그 — 건물 문과 엘리베이터를 여는 작은 전자 열쇠", src:"Claude 초안",
      ex:[["You'll need a fob to use the elevator.","엘리베이터를 쓰려면 fob이 있어야 해요."],["The seller will leave two fobs with the concierge.","셀러가 fob 두 개를 concierge에게 맡겨 둘 거예요."]]},
    {w:"visitor parking", say:"<b>VIZ</b>-it-er <b>PAR</b>-king", mean:"방문자 주차 (자리)", src:"Claude 초안",
      ex:[["Visitor parking is on the first level underground.","방문자 주차는 지하 1층에 있어요."],["Please register your car for visitor parking at the front desk.","방문자 주차는 프런트에서 차를 등록해 주세요."]]},
    {w:"unobstructed view", say:"un-ub-<b>STRUK</b>-tid <b>VYOO</b>", mean:"막힘 없는 전망 — 앞을 가리는 건물이 없는 전망", src:"Claude 초안",
      ex:[["This unit has an unobstructed view of the city.","이 유닛은 도시 전망이 막힘 없이 트여 있어요."],["Will the new tower next door block the unobstructed view?","옆에 새로 짓는 건물이 이 트인 전망을 가릴까요?"]]},
    {w:"floor plan", say:"<b>FLOR</b> plan", mean:"평면도 — 방 배치와 크기를 그린 도면", src:"Claude 초안",
      ex:[["Could you send me the floor plan for this unit?","이 유닛 평면도를 보내 주실 수 있나요?"],["The floor plan shows two bedrooms and a den.","평면도를 보면 침실 둘에 작은 방(den)이 하나 있어요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 콘도 쇼잉 전 서류 확인", src:"Claude 초안", other:"Lisa", lines:[
      ["Kay","Hi Lisa, it's Kay. I just sent a showing request for your condo listing.","안녕하세요 리사, Kay예요. 방금 콘도 리스팅에 쇼잉 요청을 보냈어요."],
      ["Lisa","Thanks, Kay. Saturday morning should be fine.","고마워요 Kay. 토요일 오전이면 괜찮을 거예요."],
      ["Kay","Great. Could you also send me the floor plan? My buyers want to check the bedroom sizes.","좋아요. 평면도도 보내 주실 수 있어요? 바이어가 침실 크기를 확인하고 싶어 해요."],
      ["Lisa","Sure. It's attached to the listing, but I'll email it to you too.","그럼요. 리스팅에 첨부돼 있는데 메일로도 보내드릴게요."],
      ["Kay","Thanks. Have there been any special assessments lately?","고마워요. 최근에 특별 부과금이 있었나요?"],
      ["Lisa","Not that I know of. The seller already has the status certificate.","제가 알기로는 없어요. 셀러가 status certificate를 이미 받아 뒀어요."],
      ["Kay","Perfect. My buyers' lawyer will want to review it. And how many fobs come with the unit?","좋아요. 바이어 쪽 변호사가 검토하고 싶어 할 거예요. 그리고 유닛에 fob은 몇 개 딸려 오나요?"],
      ["Lisa","Two fobs and one parking spot. I'll send the status certificate tonight.","fob 두 개와 주차 자리 하나요. status certificate는 오늘 밤 보내드릴게요."],
      ["Kay","Got it. Please send everything in one email, and I'll confirm receipt.","알겠어요. 한 메일로 다 보내 주시면 받았다고 확인할게요."]]},
    {name:"쇼잉 — 바이어와 콘도 유닛 둘러보기", src:"Claude 초안", other:"Tom", lines:[
      ["Kay","Here's your visitor parking pass. Just leave it on the dashboard.","방문자 주차권이에요. 대시보드 위에 올려 두세요."],
      ["Tom","Thanks. I wasn't sure where to park.","고마워요. 어디에 세워야 할지 몰랐어요."],
      ["Kay","The concierge gave me a fob for the elevator. The unit is on the twentieth floor.","concierge가 엘리베이터용 fob을 줬어요. 유닛은 20층이에요."],
      ["Tom","Wow, look at that view!","와, 전망 좀 보세요!"],
      ["Kay","It's an unobstructed view of the lake. And the layout has no wasted space.","호수 쪽 전망이 막힘 없이 트여 있어요. 구조도 버리는 공간이 없어요."],
      ["Tom","Could anything be built in front of it?","앞에 뭐가 지어질 수도 있나요?"],
      ["Kay","Good question. I'll check with the city and get back to you.","좋은 질문이에요. 시청에 확인해서 다시 알려 드릴게요."],
      ["Tom","What about the condo board? Are they planning any big repairs?","콘도 이사회는요? 큰 수리 계획이 있나요?"],
      ["Kay","We'll see that in the status certificate. Just a heads-up, the maintenance fees went up a little this year.","status certificate에서 확인할 수 있어요. 미리 말씀드리면 올해 관리비가 조금 올랐어요."]]}
  ]
},
{
  date: "2026-12-24",
  title: "렌트 — 집주인 쪽 리스 계약·보증인·입주 점검",
  sentences: [
    {src:"Claude 초안", en:"The landlord would like to meet your client before signing the lease.", ko:"집주인이 리스 계약 전에 고객분을 만나 보고 싶어 해요.", tip:"<b>LEESS</b> · lease의 끝은 s 소리 (z로 흐리지 않기)"},
    {src:"Claude 초안", en:"Since she's a student, the landlord is asking for a guarantor.", ko:"학생이라서 집주인이 보증인을 요청하고 있어요.", tip:"gair-un-<b>TOR</b> · guarantor의 gu는 '구'로 읽지 않고 g 소리만"},
    {src:"Claude 초안", en:"Is the unit furnished, or will they need to bring their own bed?", ko:"가구가 딸린 집인가요, 아니면 침대를 직접 가져와야 하나요?", tip:"<b>FUR</b>-nisht · furnished의 f를 p로 하지 않기, 끝 ed는 t 소리"},
    {src:"Claude 초안", en:"Can the move-in date be the first of the month?", ko:"입주일을 그달 1일로 할 수 있을까요?", tip:"<b>FURST</b> of the <b>MUNTH</b> · month의 th는 혀끝을 이 사이에"},
    {src:"Claude 초안", en:"Let's do a move-in inspection and take photos of every room.", ko:"입주 점검을 하면서 방마다 사진을 찍어 둬요.", tip:"in-<b>SPEK</b>-shun · photos의 ph는 f 소리"}
  ],
  words: [
    {w:"lease", say:"<b>LEESS</b>", mean:"임대 계약(서) — 집주인과 세입자가 서명하는 계약", src:"Claude 초안",
      ex:[["The lease starts on the first of February.","리스는 2월 1일에 시작해요."],["Please read the whole lease before you sign.","서명하기 전에 리스 계약서를 끝까지 읽어 보세요."]]},
    {w:"landlord", say:"<b>LAND</b>-lord", mean:"집주인 — 세를 주는 사람", src:"Claude 초안",
      ex:[["The landlord lives in the same neighbourhood.","집주인이 같은 동네에 살아요."],["The landlord would prefer a one-year lease.","집주인은 1년 계약을 더 원해요."]]},
    {w:"guarantor", say:"gair-un-<b>TOR</b>", mean:"보증인 — 세입자가 렌트비를 못 내면 대신 책임지는 사람", src:"Claude 초안",
      ex:[["Her father agreed to be the guarantor.","아버지가 보증인이 되어 주시기로 했어요."],["The guarantor will need to sign the lease too.","보증인도 리스 계약서에 서명해야 해요."]]},
    {w:"move-in date", say:"<b>MOOV</b>-in <b>DAYT</b>", mean:"입주일", src:"Claude 초안",
      ex:[["Is the move-in date flexible?","입주일 조정이 가능한가요?"],["My client would like a move-in date of March first.","제 고객은 입주일이 3월 1일이면 좋겠대요."]]},
    {w:"furnished", say:"<b>FUR</b>-nisht", mean:"가구가 딸린 (반대말 unfurnished)", src:"Claude 초안",
      ex:[["The unit comes fully furnished.","이 집은 가구가 다 갖춰져 있어요."],["Are you looking for something furnished or unfurnished?","가구 딸린 집을 찾으세요, 아니면 가구 없는 집을 찾으세요?"]]},
    {w:"move-in inspection", say:"<b>MOOV</b>-in in-<b>SPEK</b>-shun", mean:"입주 점검 — 입주할 때 집 상태를 함께 확인하고 기록하는 것", src:"Claude 초안",
      ex:[["We'll do the move-in inspection with the landlord on Saturday.","토요일에 집주인과 입주 점검을 해요."],["Write down every scratch during the move-in inspection.","입주 점검 때 긁힌 자국 하나까지 적어 두세요."]]}
  ],
  dialogues: [
    {name:"세입자 쪽 리얼터와 통화 — 신청서와 보증인", src:"Claude 초안", other:"Nadia", lines:[
      ["Nadia","Hi Kay, it's Nadia. I sent you a rental application for your listing on Birch Street.","안녕하세요 Kay, 나디아예요. Birch Street 리스팅에 렌트 신청서를 보냈어요."],
      ["Kay","Thanks, Nadia. I got it, and I'll confirm receipt by email too.","고마워요 나디아. 받았어요. 메일로도 받았다고 확인해 드릴게요."],
      ["Nadia","Great. My client is a student, so her credit history is a bit short.","좋아요. 제 고객이 학생이라 신용 기록이 좀 짧아요."],
      ["Kay","I see. The landlord will likely ask for a guarantor.","그렇군요. 집주인이 보증인을 요청할 것 같아요."],
      ["Nadia","Her father can be the guarantor. He has a stable job.","아버지가 보증인이 될 수 있어요. 직장이 안정적이세요."],
      ["Kay","Perfect. Is the move-in date still the first of the month?","좋아요. 입주일은 여전히 그달 1일이죠?"],
      ["Nadia","Yes, but she can move a few days either way.","네, 그런데 앞뒤로 며칠은 맞출 수 있어요."],
      ["Kay","Good. Just a heads-up, the landlord's deadline to sign the lease is Friday.","좋아요. 미리 알려 드리면, 집주인이 정한 리스 서명 기한은 금요일이에요."],
      ["Nadia","That works. I'll send her father's documents tonight.","괜찮아요. 오늘 밤 아버지 서류를 보낼게요."]]},
    {name:"집주인 고객과 통화 — 세입자 입주 준비", src:"Claude 초안", other:"Paul", lines:[
      ["Paul","Kay, the tenant moves in on Saturday. What do I need to do?","Kay, 세입자가 토요일에 입주해요. 제가 뭘 해야 하죠?"],
      ["Kay","Let's do a move-in inspection together with the tenant.","세입자와 함께 입주 점검을 해요."],
      ["Paul","Is that really necessary?","꼭 필요한가요?"],
      ["Kay","It protects you both. We'll take photos of every room and note any damage.","두 분 모두를 보호해 줘요. 방마다 사진을 찍고 손상된 곳을 적어 둘 거예요."],
      ["Paul","Okay. The unit is furnished, so should we list the furniture too?","알겠어요. 가구 딸린 집인데 가구 목록도 적어야 할까요?"],
      ["Kay","Yes. A simple list with photos is enough. Leave the appliance warranties in a drawer too.","네. 사진과 함께 간단한 목록이면 충분해요. 가전 보증서도 서랍에 넣어 두세요."],
      ["Paul","What about the keys?","열쇠는요?"],
      ["Kay","Have two sets ready. I'd also recommend you change the locks before Saturday.","두 벌 준비해 두세요. 토요일 전에 자물쇠를 바꾸시는 것도 권해요."],
      ["Paul","Good idea. Should the tenant set up the hydro?","좋은 생각이에요. 전기는 세입자가 신청해야 하나요?"],
      ["Kay","That depends on the lease. Let me check who pays the utilities and get back to you.","리스 계약 내용에 따라 달라요. 공과금을 누가 내는지 확인하고 다시 연락드릴게요."]]}
  ]
},
{
  date: "2026-12-23",
  title: "클로징 준비 — 보험·서류·열쇠 받는 날",
  sentences: [
    {src:"Claude 초안", en:"Please set up your home insurance before the closing day.", ko:"클로징 날 전에 주택 보험을 준비해 주세요.", tip:"in-<b>SHOOR</b>-unss · home은 '홈'으로 끊지 말고 '호옴'처럼 길게"},
    {src:"Claude 초안", en:"Your lawyer will ask you to sign the closing documents next week.", ko:"다음 주에 변호사가 클로징 서류에 서명하라고 연락할 거예요.", tip:"<b>DOK</b>-yuh-ments · documents의 u는 '유' 소리"},
    {src:"Claude 초안", en:"Take a photo of the meter readings when you get the keys.", ko:"열쇠를 받으면 계량기 숫자를 사진으로 찍어 두세요.", tip:"<b>MEE</b>-ter · meter의 t는 가볍게 굴려서"},
    {src:"Claude 초안", en:"I'd recommend changing the locks on your first day.", ko:"입주 첫날 자물쇠를 바꾸시길 권해요.", tip:"<b>LOKS</b> · locks를 rocks처럼 하지 않기 (l은 혀끝을 윗잇몸에)"},
    {src:"Claude 초안", en:"The sellers left the manuals and warranties in the kitchen drawer.", ko:"셀러가 설명서와 보증서를 주방 서랍에 두고 갔어요.", tip:"<b>WOR</b>-un-teez · warranties의 w는 입술을 둥글게 내밀고 시작"}
  ],
  words: [
    {w:"home insurance", say:"<b>HOHM</b> in-<b>SHOOR</b>-unss", mean:"주택 보험 — 클로징 전에 들어 두는 집 보험", src:"Claude 초안",
      ex:[["Your lawyer will ask for proof of home insurance.","변호사가 주택 보험 가입 증명을 달라고 할 거예요."],["Have you got a quote for home insurance yet?","주택 보험 견적은 받아 보셨어요?"]]},
    {w:"closing documents", say:"<b>KLOH</b>-zing <b>DOK</b>-yuh-ments", mean:"클로징 서류 — 클로징 전에 변호사 사무실에서 서명하는 서류", src:"Claude 초안",
      ex:[["When can you sign the closing documents?","클로징 서류에 언제 서명하실 수 있어요?"],["The lawyer's office will email you about the closing documents.","변호사 사무실에서 클로징 서류 관련 메일이 갈 거예요."]]},
    {w:"meter reading", say:"<b>MEE</b>-ter <b>REE</b>-ding", mean:"계량기 숫자 — 전기·가스·수도 계량기에 찍힌 사용량", src:"Claude 초안",
      ex:[["Please take the meter readings on closing day.","클로징 날 계량기 숫자를 찍어 두세요."],["The utility company asked for a meter reading.","공과금 회사에서 계량기 숫자를 알려 달래요."]]},
    {w:"change the locks", say:"<b>CHAYNJ</b> the <b>LOKS</b>", mean:"자물쇠를 바꾸다", src:"Claude 초안",
      ex:[["Many buyers change the locks right after closing.","많은 바이어가 클로징 직후에 자물쇠를 바꿔요."],["I can recommend a locksmith to change the locks.","자물쇠 바꿀 열쇠공을 추천해 드릴 수 있어요."]]},
    {w:"warranty", say:"<b>WOR</b>-un-tee", mean:"보증(서) — 가전·공사 등에 대한 품질 보증", src:"Claude 초안",
      ex:[["Is the furnace still under warranty?","난방기(furnace)가 아직 보증 기간인가요?"],["Could the sellers leave the warranties for the new windows?","셀러가 새 창문 보증서를 두고 가 주실 수 있을까요?"]]},
    {w:"moving company", say:"<b>MOO</b>-ving <b>KUM</b>-puh-nee", mean:"이삿짐센터", src:"Claude 초안",
      ex:[["Have you booked a moving company yet?","이삿짐센터는 예약하셨어요?"],["Book the moving company early, because weekends fill up fast.","주말은 금방 차니까 이삿짐센터를 일찍 예약하세요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 클로징 전 확인", src:"Claude 초안", other:"Chris", lines:[
      ["Kay","Hi Chris, it's Kay. Just a heads-up, my buyers are booking movers for closing day.","안녕하세요 크리스, Kay예요. 미리 알려 드리면, 바이어가 클로징 날로 이사를 잡고 있어요."],
      ["Chris","Great. Is everything on track with the lawyers?","좋아요. 변호사 쪽은 다 순조롭죠?"],
      ["Kay","Yes. My buyers sign the closing documents on Tuesday.","네. 바이어가 화요일에 클로징 서류에 서명해요."],
      ["Chris","Perfect. The sellers are moving out the day before closing.","좋아요. 셀러는 클로징 전날 이사 나가요."],
      ["Kay","Could they leave the manuals and warranties for the appliances?","가전 설명서와 보증서를 두고 가 주실 수 있을까요?"],
      ["Chris","Sure. They'll put them in a kitchen drawer, with the two garage remotes.","그럼요. 차고 리모컨 두 개와 같이 주방 서랍에 넣어 둘 거예요."],
      ["Kay","Thanks. And all the chattels are staying, right? The fridge, stove, and washer?","고마워요. 포함 물건은 다 남는 거죠? 냉장고, 레인지, 세탁기요?"],
      ["Chris","Yes, nothing has changed.","네, 바뀐 건 없어요."],
      ["Kay","Perfect. Please put that in an email, and I'll confirm receipt.","좋아요. 그 내용을 메일로 보내 주시면 받았다고 확인할게요."]]},
    {name:"클로징 날 — 고객에게 열쇠 전하기", src:"Claude 초안", other:"Olivia", lines:[
      ["Kay","Congratulations, Olivia! The lawyers just released the keys.","축하드려요 올리비아! 방금 변호사들이 열쇠를 넘겨줬어요."],
      ["Olivia","Finally! Can we go to the house now?","드디어요! 지금 집에 가도 돼요?"],
      ["Kay","Yes. I'm on my way with the keys. My ETA is about twenty minutes.","네. 열쇠 갖고 가는 중이에요. 20분쯤 뒤에 도착해요."],
      ["Olivia","See you there. What should we do first?","거기서 봬요. 뭐부터 해야 해요?"],
      ["Kay","First, take photos of the meter readings. Then call your utility companies.","먼저 계량기 숫자를 사진으로 찍으세요. 그다음 공과금 회사들에 전화하세요."],
      ["Olivia","Okay. Should we change the locks too?","알겠어요. 자물쇠도 바꿔야 할까요?"],
      ["Kay","I'd recommend it. You don't know how many copies of the keys are out there.","권해 드려요. 열쇠 복사본이 몇 개나 있는지 모르니까요."],
      ["Olivia","Good point. The moving company comes tomorrow morning.","맞네요. 이삿짐센터는 내일 아침에 와요."],
      ["Kay","Great. The warranties are in the kitchen drawer. If the movers push back their time, just text me.","좋아요. 보증서는 주방 서랍에 있어요. 이삿짐센터가 시간을 미루면 문자 주세요."],
      ["Olivia","Thank you, Kay. We couldn't have done it without you.","고마워요 Kay. 덕분에 여기까지 왔어요."]]}
  ]
},
{
  date: "2026-12-22",
  title: "조건 — 인스펙션 보고서·기한 연장·수정서",
  sentences: [
    {src:"Claude 초안", en:"Our offer is conditional, but we're happy to keep the conditions short.", ko:"저희 오퍼는 조건부지만 조건 기간은 짧게 잡을 수 있어요.", tip:"<b>SHORT</b> · conditions의 ti는 sh 소리"},
    {src:"Claude 초안", en:"The inspection report came back, and there are a few concerns.", ko:"인스펙션 보고서가 나왔는데 걱정되는 부분이 몇 가지 있어요.", tip:"kun-<b>SURNZ</b> · concerns의 끝 s는 z 소리"},
    {src:"Claude 초안", en:"We'd like to ask for a short extension on the inspection condition.", ko:"인스펙션 조건 기한을 조금 연장해 달라고 요청하고 싶어요.", tip:"ek-<b>STEN</b>-shun · extension의 x는 '엑스'로 끊지 말고 ks로 붙여서"},
    {src:"Claude 초안", en:"I'll send over an amendment for the seller to sign.", ko:"셀러가 서명할 수 있게 수정서(amendment)를 보내드릴게요.", tip:"uh-<b>MEND</b>-munt · 첫 a는 약하게 '어'"},
    {src:"Claude 초안", en:"The deadline is tomorrow at six, so we need to decide tonight.", ko:"기한이 내일 6시라서 오늘 밤에 결정해야 해요.", tip:"<b>DED</b>-lyne · deadline의 ea는 '데'로 짧게 ('디드라인' 아님)"}
  ],
  words: [
    {w:"conditional offer", say:"kun-<b>DISH</b>-uh-nul <b>OF</b>-er", mean:"조건부 오퍼 — 인스펙션·파이낸싱 같은 조건이 붙은 오퍼", src:"Claude 초안",
      ex:[["The seller accepted our conditional offer.","셀러가 저희 조건부 오퍼를 받아들였어요."],["In multiple offers, a conditional offer can be harder to win.","오퍼가 여러 개일 때는 조건부 오퍼로 이기기가 더 어려울 수 있어요."]]},
    {w:"inspection report", say:"in-<b>SPEK</b>-shun ri-<b>PORT</b>", mean:"인스펙션 보고서 — 인스펙터가 집 상태를 정리한 보고서", src:"Claude 초안",
      ex:[["I'll email you the inspection report tonight.","오늘 밤 인스펙션 보고서를 메일로 보내드릴게요."],["The inspection report mentions some moisture in the basement.","인스펙션 보고서에 지하 습기 이야기가 있어요."]]},
    {w:"extension", say:"ek-<b>STEN</b>-shun", mean:"(기한) 연장", src:"Claude 초안",
      ex:[["Would the seller agree to a two-day extension?","셀러가 이틀 연장에 동의해 줄까요?"],["We got the extension until Friday evening.","금요일 저녁까지 연장을 받았어요."]]},
    {w:"amendment", say:"uh-<b>MEND</b>-munt", mean:"계약 수정서 — 날짜·조건 등을 바꿀 때 양쪽이 서명하는 서류", src:"Claude 초안",
      ex:[["Both sides need to sign the amendment.","양쪽 모두 수정서에 서명해야 해요."],["I've sent the amendment to extend the financing condition.","파이낸싱 조건을 연장하는 수정서를 보냈어요."]]},
    {w:"deadline", say:"<b>DED</b>-lyne", mean:"기한, 마감 시각", src:"Claude 초안",
      ex:[["What's the deadline for the inspection condition?","인스펙션 조건 기한이 언제예요?"],["Let's not wait until the deadline to decide.","기한까지 기다리지 말고 미리 결정해요."]]},
    {w:"due diligence", say:"<b>DOO</b> <b>DIL</b>-uh-junss", mean:"사전 확인 — 사기 전에 집과 서류를 꼼꼼히 알아보는 일", src:"Claude 초안",
      ex:[["The conditions give you time to do your due diligence.","조건 기간 동안 꼼꼼히 확인할 시간이 생겨요."],["Checking the permits for the basement is part of your due diligence.","지하 공사 허가를 확인하는 것도 사전 확인의 일부예요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 인스펙션 조건 연장 요청", src:"Claude 초안", other:"Ryan", lines:[
      ["Kay","Hi Ryan, it's Kay. Just a heads-up about the inspection condition.","안녕하세요 라이언, Kay예요. 인스펙션 조건 관련해서 미리 알려 드리려고요."],
      ["Ryan","Sure. Is everything okay?","네. 별일 없죠?"],
      ["Kay","The inspection report says the furnace is quite old. My buyers want a contractor to look at it.","인스펙션 보고서에 난방기(furnace)가 꽤 오래됐다고 나와요. 바이어가 업자에게 한번 보이고 싶어 해요."],
      ["Ryan","The deadline is tomorrow at six, though.","그런데 기한이 내일 6시잖아요."],
      ["Kay","I know. Would the seller agree to a two-day extension?","알아요. 셀러가 이틀 연장에 동의해 줄까요?"],
      ["Ryan","Possibly. When can the contractor come?","그럴 수도 있어요. 업자는 언제 올 수 있어요?"],
      ["Kay","Thursday morning. I'll read the showing instructions and pick a time slot.","목요일 오전이요. 쇼잉 안내를 읽어 보고 시간대를 고를게요."],
      ["Ryan","Okay. Send me the amendment, and I'll get it signed.","좋아요. 수정서 보내 주시면 서명 받을게요."],
      ["Kay","Thanks, Ryan. I'll email it within the hour. Please confirm receipt.","고마워요 라이언. 한 시간 안에 메일로 보낼게요. 받으시면 확인 부탁드려요."]]},
    {name:"고객과 통화 — 인스펙션 보고서 보고 결정하기", src:"Claude 초안", other:"Grace", lines:[
      ["Grace","Kay, I read the inspection report. It's long and a bit scary.","Kay, 인스펙션 보고서 읽었어요. 길고 좀 겁나네요."],
      ["Kay","That's normal. Most of it is small maintenance items.","흔한 일이에요. 대부분은 소소한 관리 항목이에요."],
      ["Grace","What about the furnace?","난방기는요?"],
      ["Kay","That's the big one. I asked for an extension, so a contractor can check it on Thursday.","그게 제일 큰 문제예요. 연장을 요청해 뒀으니 목요일에 업자가 볼 수 있어요."],
      ["Grace","And if it needs to be replaced?","교체해야 하면요?"],
      ["Kay","Then we can ask for a price reduction, or you can walk away.","그럼 가격을 깎아 달라고 하거나, 물러나실 수도 있어요."],
      ["Grace","Should I tell my mortgage broker?","모기지 브로커에게도 말해야 할까요?"],
      ["Kay","Yes. The lender may ask about it, so give your broker a heads-up.","네. 대출 기관이 물어볼 수 있으니 브로커에게 미리 알려 두세요."],
      ["Grace","Okay. This is a lot of due diligence.","알겠어요. 확인할 게 정말 많네요."],
      ["Kay","It is, but that's what the conditions are for. We'll only waive it once you're comfortable.","맞아요, 그래서 조건이 있는 거예요. 마음이 놓이실 때만 조건을 포기할 거예요."]]}
  ]
},
{
  date: "2026-12-21",
  title: "협상 — 가격 조정·최종 제안·물러나기",
  sentences: [
    {src:"Claude 초안", en:"Your buyers' offer is well below the asking price.", ko:"바이어분들 오퍼가 요청 가격보다 한참 낮아요.", tip:"<b>ASK</b>-ing · asking의 sk를 '스크'로 끊지 않기"},
    {src:"Claude 초안", en:"Is the seller willing to come down a little on the price?", ko:"셀러가 가격을 조금 내려 줄 의향이 있나요?", tip:"<b>WIL</b>-ing · willing의 w는 입술을 둥글게 내밀고 시작"},
    {src:"Claude 초안", en:"This is our best and final, so please present it to the seller.", ko:"이게 저희 최종 제안이니 셀러에게 전달해 주세요.", tip:"<b>FY</b>-nul · final의 f를 p로 하지 않기"},
    {src:"Claude 초안", en:"My buyers would like to add the patio furniture to the chattels.", ko:"제 바이어가 파티오 가구를 포함 물건에 넣고 싶어 해요.", tip:"<b>CHAT</b>-ulz · chattels의 tt는 가볍게 굴려서"},
    {src:"Claude 초안", en:"If they won't move on price, my clients are ready to walk away.", ko:"가격을 전혀 안 움직이면 고객은 물러날 생각이에요.", tip:"<b>WOHNT</b> · won't를 want처럼 하지 않기 ('오'로 길게)"}
  ],
  words: [
    {w:"asking price", say:"<b>ASK</b>-ing price", mean:"요청 가격 — 셀러가 내놓은 희망 가격 (list price와 거의 같은 뜻)", src:"Claude 초안",
      ex:[["They paid over the asking price.","그분들은 요청 가격보다 더 주고 샀어요."],["Is the seller firm on the asking price?","셀러가 요청 가격에서 안 물러서나요?"]]},
    {w:"lowball offer", say:"<b>LOH</b>-bawl <b>OF</b>-er", mean:"터무니없이 낮은 오퍼", src:"Claude 초안",
      ex:[["A lowball offer might upset the seller.","너무 낮은 오퍼는 셀러 기분을 상하게 할 수 있어요."],["The seller didn't respond to the lowball offer.","셀러가 너무 낮은 오퍼에는 답하지 않았어요."]]},
    {w:"come down", say:"come <b>DOWN</b>", mean:"(가격을) 내리다", src:"Claude 초안",
      ex:[["The seller came down a little overnight.","셀러가 밤사이 가격을 조금 내렸어요."],["If we come down, will your buyers come up?","저희가 내리면 바이어분들도 올려 주실까요?"]]},
    {w:"best and final", say:"<b>BEST</b> and <b>FY</b>-nul", mean:"최종 제안 — 더는 조정하지 않는 마지막 오퍼", src:"Claude 초안",
      ex:[["The listing agent asked everyone for their best and final.","리스팅 에이전트가 모두에게 최종 제안을 달라고 했어요."],["Is this your best and final?","이게 최종 제안이에요?"]]},
    {w:"chattels", say:"<b>CHAT</b>-ulz", mean:"포함 물건 — 냉장고·세탁기처럼 옮길 수 있는데 집과 함께 넘기는 것 (온타리오 계약서 용어)", src:"Claude 초안",
      ex:[["Please list all the chattels in the offer.","오퍼에 포함 물건을 빠짐없이 적어 주세요."],["The washer and dryer are included in the chattels.","세탁기와 건조기는 포함 물건이에요."]]},
    {w:"walk away", say:"walk uh-<b>WAY</b>", mean:"(거래를) 포기하고 물러나다", src:"Claude 초안",
      ex:[["My buyers are prepared to walk away.","제 바이어는 물러날 각오가 돼 있어요."],["Don't be afraid to walk away from a bad deal.","안 좋은 거래라면 물러나는 걸 두려워하지 마세요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 셀러의 수정 제안 받기", src:"Claude 초안", other:"Laura", lines:[
      ["Laura","Hi Kay, I presented your offer. The seller is signing it back.","안녕하세요 Kay, 오퍼 전달했어요. 셀러가 수정해서 돌려보낼 거예요."],
      ["Kay","Thanks, Laura. We were below the asking price. How far did they come down?","고마워요 로라. 저희가 요청 가격보다 낮았죠. 얼마나 내려 줬어요?"],
      ["Laura","Only a little. They felt it was a lowball offer.","조금만요. 너무 낮은 오퍼라고 느끼셨대요."],
      ["Kay","I understand. My buyers based it on the comparables, but they can increase the deposit.","이해해요. 바이어는 비교 매물을 근거로 했지만 디파짓은 올릴 수 있어요."],
      ["Laura","That helps. The seller also wants to take the dining room light fixture.","도움이 돼요. 셀러는 식당 조명도 가져가고 싶어 해요."],
      ["Kay","That's fine. Please make sure the fridge and stove stay in the chattels.","괜찮아요. 냉장고와 레인지는 포함 물건에 꼭 남겨 주세요."],
      ["Laura","Of course. The sign back is irrevocable until nine tonight.","물론이죠. 수정본은 오늘 밤 9시까지 철회 불가예요."],
      ["Kay","Got it. Please send it over, and I'll confirm receipt.","알겠어요. 보내 주시면 받았다고 확인할게요."]]},
    {name:"고객에게 전화 — 최종 제안 정하기", src:"Claude 초안", other:"Andrew", lines:[
      ["Kay","Andrew, the seller signed back. They came down, but not by much.","앤드루, 셀러가 수정해서 보냈어요. 내리긴 했는데 많이는 아니에요."],
      ["Andrew","Hmm. Should we go up again?","음. 저희가 또 올려야 할까요?"],
      ["Kay","We could meet in the middle. Your pre-approval still gives us some room.","중간에서 만날 수도 있어요. 사전승인으로 보면 아직 여유가 조금 있어요."],
      ["Andrew","Okay, but I don't want to keep going back and forth.","알겠어요, 그런데 계속 주고받고 싶지는 않아요."],
      ["Kay","Then let's make this our best and final, and say so clearly.","그럼 이걸 최종 제안으로 하고 분명히 말해요."],
      ["Andrew","And if they say no?","거절하면요?"],
      ["Kay","Then we walk away. There are other homes, and the market analysis supports our price.","그럼 물러나요. 다른 집도 있고, 시장 분석도 저희 가격을 뒷받침해요."],
      ["Andrew","You're right. Let's send it tonight.","맞아요. 오늘 밤 보내요."],
      ["Kay","I'll update the offer and send it to you to sign within the hour.","오퍼를 고쳐서 한 시간 안에 서명하시게 보내드릴게요."]]}
  ]
},
{
  date: "2026-12-20",
  title: "오퍼 제출 — 복수 오퍼·불리 오퍼·결과 통보",
  sentences: [
    {src:"Claude 초안", en:"Are you holding offers, or will you review them as they come in?", ko:"오퍼를 모아 두셨다가 보시나요, 아니면 들어오는 대로 보시나요?", tip:"<b>HOHL</b>-ding · offers의 f는 윗니를 아랫입술에"},
    {src:"Claude 초안", en:"When is the offer date, and what time are you reviewing offers?", ko:"오퍼 날짜는 언제고, 몇 시에 오퍼를 검토하세요?", tip:"ri-<b>VYOO</b>-ing · reviewing의 v는 B가 아님"},
    {src:"Claude 초안", en:"We're expecting multiple offers, so please send your best price.", ko:"오퍼가 여러 개 들어올 것 같으니 최선의 가격으로 보내 주세요.", tip:"<b>MUL</b>-tuh-pul · multiple의 끝 l은 혀끝을 윗잇몸에"},
    {src:"Claude 초안", en:"My buyers would like to send a bully offer before the offer date.", ko:"제 바이어가 오퍼 날짜 전에 불리 오퍼를 넣고 싶어 해요.", tip:"<b>BUL</b>-ee · bully의 u는 put의 u처럼 짧게 ('버리' 아님)"},
    {src:"Claude 초안", en:"I'm sorry to say your offer was unsuccessful this time.", ko:"아쉽지만 이번에는 오퍼가 채택되지 않았어요.", tip:"un-suk-<b>SESS</b>-ful · 첫 c는 k, 둘째 c는 s 소리"}
  ],
  words: [
    {w:"holding offers", say:"<b>HOHL</b>-ding <b>OF</b>-erz", mean:"오퍼 보류 — 정한 날까지 오퍼를 검토하지 않고 모아 두는 것", src:"Claude 초안",
      ex:[["The seller is holding offers until Monday evening.","셀러는 월요일 저녁까지 오퍼를 모아 두고 있어요."],["Are you still holding offers, or can we send one now?","아직 오퍼를 모아 두고 계세요, 아니면 지금 보내도 될까요?"]]},
    {w:"offer date", say:"<b>OF</b>-er <b>DAYT</b>", mean:"오퍼 날짜 — 셀러가 오퍼를 한꺼번에 받아 검토하기로 정한 날", src:"Claude 초안",
      ex:[["The offer date is next Tuesday at seven.","오퍼 날짜는 다음 주 화요일 7시예요."],["Can we see the house again before the offer date?","오퍼 날짜 전에 집을 한 번 더 볼 수 있을까요?"]]},
    {w:"multiple offers", say:"<b>MUL</b>-tuh-pul <b>OF</b>-erz", mean:"복수 오퍼 — 한 집에 오퍼가 여러 개 들어온 상황", src:"Claude 초안",
      ex:[["The seller received multiple offers last night.","셀러가 어젯밤 오퍼를 여러 개 받았어요."],["In multiple offers, a clean offer really stands out.","오퍼가 여러 개일 때는 조건이 깔끔한 오퍼가 확 눈에 띄어요."]]},
    {w:"bully offer", say:"<b>BUL</b>-ee <b>OF</b>-er", mean:"불리 오퍼 — 오퍼 날짜 전에 먼저 넣는 강한 오퍼 (받을지는 셀러가 정함)", src:"Claude 초안",
      ex:[["Is the seller open to a bully offer?","셀러가 불리 오퍼를 받아 볼 생각이 있나요?"],["The seller turned down the bully offer and waited for the offer date.","셀러는 불리 오퍼를 거절하고 오퍼 날짜를 기다렸어요."]]},
    {w:"offer package", say:"<b>OF</b>-er <b>PAK</b>-ij", mean:"오퍼 서류 묶음 — 오퍼 서류와 사전승인서 등 함께 보내는 서류", src:"Claude 초안",
      ex:[["I'll email the offer package by six.","6시까지 오퍼 서류를 메일로 보낼게요."],["Let's add the pre-approval letter to the offer package.","사전승인서도 오퍼 서류에 넣어요."]]},
    {w:"unsuccessful", say:"un-suk-<b>SESS</b>-ful", mean:"(오퍼가) 채택되지 않은", src:"Claude 초안",
      ex:[["Unfortunately, your offer was unsuccessful.","아쉽게도 오퍼가 채택되지 않았어요."],["I'll call the unsuccessful agents after the seller signs.","셀러가 서명하면 채택 안 된 에이전트들에게 전화할게요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 오퍼 날짜 전에 불리 오퍼 묻기", src:"Claude 초안", other:"Daniel", lines:[
      ["Kay","Hi Daniel, it's Kay. Are you still holding offers on your listing?","안녕하세요 다니엘, Kay예요. 리스팅 오퍼 아직 모아 두고 계세요?"],
      ["Daniel","We are. The offer date is Tuesday at seven.","네. 오퍼 날짜는 화요일 7시예요."],
      ["Kay","My buyers love the house. Would the seller consider a bully offer?","제 바이어가 집을 정말 좋아해요. 셀러가 불리 오퍼를 검토해 줄까요?"],
      ["Daniel","Possibly, but it would have to be strong.","그럴 수도 있는데, 강한 오퍼여야 해요."],
      ["Kay","Understood. They have a pre-approval, and the deposit is ready.","알겠어요. 사전승인도 있고 디파짓도 준비돼 있어요."],
      ["Daniel","Okay. Send it over, and I'll present it to the seller tonight.","좋아요. 보내 주시면 오늘 밤 셀러에게 전달할게요."],
      ["Kay","Great. Please call me as soon as the seller decides.","좋아요. 셀러가 결정하면 바로 전화 주세요."],
      ["Daniel","Will do. It might be late tonight.","그럴게요. 밤늦게일 수도 있어요."],
      ["Kay","That's fine. I'll email the offer package now. Could you confirm receipt?","괜찮아요. 지금 오퍼 서류를 메일로 보낼게요. 받으시면 확인해 주실래요?"]]},
    {name:"고객에게 전화 — 오퍼 결과 알리기", src:"Claude 초안", other:"Kevin", lines:[
      ["Kay","Hi Kevin, I just heard back from the listing agent.","안녕하세요 케빈, 방금 리스팅 에이전트에게서 연락 받았어요."],
      ["Kevin","And? Did we get it?","그래서요? 된 거예요?"],
      ["Kay","I'm sorry. There were multiple offers, and ours was unsuccessful.","죄송해요. 오퍼가 여러 개 들어왔는데 저희 오퍼는 채택되지 않았어요."],
      ["Kevin","Oh no. Was ours close?","아이고. 저희 것도 근접했나요?"],
      ["Kay","I asked for feedback. The winning offer had no conditions.","의견을 물어봤어요. 채택된 오퍼는 조건이 없었대요."],
      ["Kevin","We weren't ready to waive the inspection.","저희는 인스펙션 조건을 포기할 준비가 안 됐었죠."],
      ["Kay","That was the right call for you. Next time, we can book a home inspection before the offer date.","그건 맞는 결정이었어요. 다음엔 오퍼 날짜 전에 홈 인스펙션을 미리 받아 볼 수 있어요."],
      ["Kevin","Okay. Are there other houses like that one?","알겠어요. 그런 집이 또 있어요?"],
      ["Kay","Two new listings came out today. I'll send you the comparables and book showings for the weekend.","오늘 새 리스팅이 두 개 나왔어요. 비교 매물 자료를 보내드리고 주말 쇼잉을 잡을게요."]]}
  ]
},
{
  date: "2026-12-19",
  title: "쇼잉 현장 — 구조·업그레이드·지하 설명",
  sentences: [
    {src:"Claude 초안", en:"It's an open-concept layout, so the kitchen flows into the living room.", ko:"오픈형 구조라 주방이 거실로 자연스럽게 이어져요.", tip:"<b>LAY</b>-owt · flows의 fl을 pl로 하지 않기"},
    {src:"Claude 초안", en:"The sellers upgraded the kitchen two years ago.", ko:"셀러가 2년 전에 주방을 업그레이드했어요.", tip:"up-<b>GRAYD</b>-id · 동사는 뒤에 강세, 명사 upgrades는 앞에 강세"},
    {src:"Claude 초안", en:"The primary bedroom has its own ensuite bathroom.", ko:"안방에 전용 욕실이 딸려 있어요.", tip:"<b>ON</b>-sweet · ensuite을 '엔수이트'로 읽지 않기"},
    {src:"Claude 초안", en:"The basement is finished and has a separate entrance.", ko:"지하는 마감돼 있고 별도 출입구가 있어요.", tip:"<b>SEP</b>-ruht · separate의 가운데 a는 거의 안 들림"},
    {src:"Claude 초안", en:"Take your time, and feel free to open the closets.", ko:"천천히 보시고 옷장도 편하게 열어 보세요.", tip:"<b>KLOZ</b>-its · closet의 s는 z 소리"}
  ],
  words: [
    {w:"layout", say:"<b>LAY</b>-owt", mean:"집 구조, 방 배치", src:"Claude 초안",
      ex:[["The layout works well for a growing family.","이 구조는 식구가 늘어나는 가족에게 잘 맞아요."],["Do you prefer this layout or the last one?","이 집 구조가 좋으세요, 아까 집 구조가 좋으세요?"]]},
    {w:"open concept", say:"<b>OH</b>-pun <b>KON</b>-sept", mean:"오픈형 구조 — 벽 없이 주방·거실·식당이 트인 구조", src:"Claude 초안",
      ex:[["Open concept is great for entertaining.","오픈형 구조는 손님 초대하기에 좋아요."],["The sellers removed a wall to make it open concept.","셀러가 벽을 하나 터서 오픈형으로 만들었어요."]]},
    {w:"upgrades", say:"<b>UP</b>-graydz", mean:"업그레이드 항목 — 집을 고치거나 새로 바꾼 부분", src:"Claude 초안",
      ex:[["Could you send me a list of the upgrades?","업그레이드 목록을 보내 주실 수 있나요?"],["The upgrades include a new furnace and new windows.","업그레이드 항목에 새 난방기(furnace)와 새 창문이 있어요."]]},
    {w:"ensuite", say:"<b>ON</b>-sweet", mean:"방에 딸린 전용 욕실", src:"Claude 초안",
      ex:[["Every bedroom upstairs has an ensuite.","위층 침실마다 전용 욕실이 있어요."],["The ensuite has a glass shower and double sinks.","전용 욕실에 유리 샤워부스와 세면대 두 개가 있어요."]]},
    {w:"finished basement", say:"<b>FIN</b>-isht <b>BAYS</b>-ment", mean:"마감된 지하 — 바닥·벽·천장 공사가 끝나 생활 공간으로 쓰는 지하", src:"Claude 초안",
      ex:[["The finished basement would make a great playroom.","마감된 지하는 놀이방으로 쓰기 좋겠어요."],["The finished basement has a bedroom and a full bathroom.","마감된 지하에 침실과 샤워까지 되는 욕실이 있어요."]]},
    {w:"separate entrance", say:"<b>SEP</b>-ruht <b>EN</b>-trunss", mean:"별도 출입구", src:"Claude 초안",
      ex:[["The basement has a separate entrance at the side.","지하는 옆쪽에 별도 출입구가 있어요."],["A separate entrance gives your parents more privacy.","별도 출입구가 있으면 부모님이 사생활을 더 지키실 수 있어요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 쇼잉 전 집 정보 묻기", src:"Claude 초안", other:"Jason", lines:[
      ["Kay","Hi Jason, it's Kay. I'm showing your listing at three today.","안녕하세요 제이슨, Kay예요. 오늘 3시에 리스팅 쇼잉해요."],
      ["Jason","Great. Do you need anything from me?","좋아요. 제가 드릴 게 있나요?"],
      ["Kay","Could you tell me about the upgrades? My buyers will ask.","업그레이드 내역 알려 주실래요? 바이어가 물어볼 거예요."],
      ["Jason","New kitchen last year, and the roof was done in the spring.","작년에 주방을 새로 했고, 지붕은 봄에 했어요."],
      ["Kay","Nice. Is the basement finished?","좋네요. 지하는 마감돼 있어요?"],
      ["Jason","Yes, with a separate entrance and a full bathroom.","네, 별도 출입구와 샤워까지 되는 욕실이 있어요."],
      ["Kay","Perfect. Is there anything in the showing instructions I should know?","좋아요. 쇼잉 안내에서 제가 알아야 할 게 있나요?"],
      ["Jason","Just turn off the lights when you leave.","나가실 때 불만 꺼 주세요."],
      ["Kay","Will do. I'll send you feedback tonight.","그럴게요. 오늘 밤 의견 보내드릴게요."]]},
    {name:"쇼잉 — 바이어에게 집 안내하기", src:"Claude 초안", other:"Emily", lines:[
      ["Kay","Welcome in. This house has a great layout, so let's start on the main floor.","어서 오세요. 이 집은 구조가 좋아요. 1층부터 볼게요."],
      ["Emily","Oh, it's so bright and open.","와, 정말 밝고 탁 트였네요."],
      ["Kay","It's open concept. The sellers took out a wall to open up the kitchen.","오픈형 구조예요. 셀러가 벽을 하나 터서 주방을 넓게 열었어요."],
      ["Emily","I love it. What's upstairs?","좋아요. 위층엔 뭐가 있어요?"],
      ["Kay","Three bedrooms. The primary bedroom has its own ensuite.","침실 셋이에요. 안방에는 전용 욕실이 있어요."],
      ["Emily","And the basement? My parents might live with us.","지하는요? 부모님이 같이 사실 수도 있어요."],
      ["Kay","It's finished, with a separate entrance. Let's go down and take a look.","마감돼 있고 별도 출입구가 있어요. 내려가서 봐요."],
      ["Emily","This could really work. What about the outside?","이거 정말 괜찮겠네요. 바깥은요?"],
      ["Kay","The curb appeal is great. Before you decide, I'd also recommend a home inspection.","밖에서 보는 첫인상도 좋아요. 결정하시기 전에 홈 인스펙션도 받아 보시길 권해요."]]}
  ]
},
{
  date: "2026-12-18",
  title: "쇼잉 예약 — 요청·시간대·쇼잉 안내",
  sentences: [
    {src:"Claude 초안", en:"I just sent a showing request for Saturday at two.", ko:"방금 토요일 2시로 쇼잉 요청을 보냈어요.", tip:"<b>SHOH</b>-ing ri-<b>KWEST</b> · Saturday의 t는 가볍게 굴려서"},
    {src:"Claude 초안", en:"Is that time slot still open, or should I pick another one?", ko:"그 시간대 아직 비어 있나요, 아니면 다른 시간을 고를까요?", tip:"<b>TYM</b> slot · slot의 l은 혀끝을 윗잇몸에"},
    {src:"Claude 초안", en:"Are there any special showing instructions I should know about?", ko:"제가 알아야 할 특별한 쇼잉 안내가 있나요?", tip:"in-<b>STRUK</b>-shunz · special의 sh를 s로 하지 않기"},
    {src:"Claude 초안", en:"The property is tenant-occupied, so please knock before going in.", ko:"세입자가 살고 있는 집이라 들어가기 전에 노크해 주세요.", tip:"<b>OK</b>-yuh-pyde · knock의 k는 소리 안 남"},
    {src:"Claude 초안", en:"We'd really appreciate any feedback after the showing.", ko:"쇼잉 후에 의견을 주시면 정말 감사하겠어요.", tip:"<b>FEED</b>-bak · appreciate의 ci는 sh 소리"}
  ],
  words: [
    {w:"showing request", say:"<b>SHOH</b>-ing ri-<b>KWEST</b>", mean:"쇼잉 요청 — 집을 보여 달라고 리스팅 쪽에 보내는 예약 신청", src:"Claude 초안",
      ex:[["Your showing request has been approved.","쇼잉 요청이 승인됐어요."],["I'll put in a showing request for Sunday morning.","일요일 오전으로 쇼잉 요청을 넣을게요."]]},
    {w:"time slot", say:"<b>TYM</b> slot", mean:"(예약) 시간대", src:"Claude 초안",
      ex:[["The four o'clock time slot is already taken.","4시 시간대는 이미 찼어요."],["Which time slot works best for your clients?","고객분들께 어느 시간대가 제일 좋으세요?"]]},
    {w:"showing instructions", say:"<b>SHOH</b>-ing in-<b>STRUK</b>-shunz", mean:"쇼잉 안내 — 출입 방법·주의 사항 등 리스팅 쪽 지시", src:"Claude 초안",
      ex:[["Please read the showing instructions before you go.","가시기 전에 쇼잉 안내를 읽어 주세요."],["The showing instructions say to keep the cat inside.","쇼잉 안내에 고양이가 밖에 나가지 않게 하라고 돼 있어요."]]},
    {w:"tenant-occupied", say:"<b>TEN</b>-unt <b>OK</b>-yuh-pyde", mean:"세입자가 살고 있는 (집)", src:"Claude 초안",
      ex:[["The unit is tenant-occupied until the end of the month.","이 유닛은 월말까지 세입자가 살고 있어요."],["Tenant-occupied homes need more notice for showings.","세입자가 사는 집은 쇼잉 전에 더 미리 알려야 해요."]]},
    {w:"back-to-back", say:"<b>BAK</b>-tuh-<b>BAK</b>", mean:"연달아, 쉬지 않고 이어서", src:"Claude 초안",
      ex:[["I have three showings back-to-back this afternoon.","오늘 오후에 쇼잉이 세 건 연달아 있어요."],["Please don't book showings back-to-back at this house.","이 집은 쇼잉을 연달아 잡지 말아 주세요."]]},
    {w:"feedback", say:"<b>FEED</b>-bak", mean:"(쇼잉 후) 의견, 반응", src:"Claude 초안",
      ex:[["Do you have any feedback from your buyers?","바이어분들 의견이 있으세요?"],["The feedback so far has been very positive.","지금까지 반응이 아주 좋아요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터에게 전화 — 쇼잉 예약 잡기", src:"Claude 초안", other:"Sarah", lines:[
      ["Kay","Hi Sarah, it's Kay. I just sent a showing request for your listing.","안녕하세요 사라, Kay예요. 방금 리스팅에 쇼잉 요청을 보냈어요."],
      ["Sarah","Thanks, Kay. Which time slot did you ask for?","고마워요 Kay. 어느 시간대로 요청하셨어요?"],
      ["Kay","Saturday at two, but my buyers are flexible.","토요일 2시인데, 바이어분들은 시간을 맞출 수 있어요."],
      ["Sarah","Two is fine. Just a note, it's tenant-occupied.","2시 괜찮아요. 참고로 세입자가 살고 있어요."],
      ["Kay","Got it. Are there any special showing instructions?","알겠어요. 특별한 쇼잉 안내가 있나요?"],
      ["Sarah","Please knock first. The key is in the lockbox on the side door.","먼저 노크해 주세요. 열쇠는 옆문 lockbox에 있어요."],
      ["Kay","Perfect. If anything changes, I'll give you a heads-up.","좋아요. 뭐가 바뀌면 미리 알려 드릴게요."],
      ["Sarah","Thanks. Could you send me feedback after?","고마워요. 끝나고 의견 보내 주실래요?"],
      ["Kay","Of course. Please confirm receipt of my request when you get a chance.","그럼요. 시간 되실 때 요청 받으셨는지 확인 부탁드려요."]]},
    {name:"고객과 문자·통화 — 쇼잉 일정 맞추기", src:"Claude 초안", other:"Mike", lines:[
      ["Mike","Hi Kay, can we see a few houses this weekend?","안녕하세요 Kay, 이번 주말에 집 몇 군데 볼 수 있을까요?"],
      ["Kay","Sure. I've booked three showings back-to-back on Saturday.","그럼요. 토요일에 쇼잉 세 건을 연달아 잡았어요."],
      ["Mike","Great. What time do we start?","좋아요. 몇 시에 시작해요?"],
      ["Kay","At one. The first house is tenant-occupied, so we'll be quick.","1시요. 첫 집은 세입자가 살고 있어서 빨리 볼 거예요."],
      ["Mike","Okay. Can my wife join us at the second house?","알겠어요. 아내가 두 번째 집에서 합류해도 될까요?"],
      ["Kay","Of course. Have her text me her ETA, and I'll wait at the door.","그럼요. 도착 시간을 문자로 보내 달라고 해 주세요. 문 앞에서 기다릴게요."],
      ["Mike","Thanks. Should we bring anything?","고마워요. 뭘 가져가야 하나요?"],
      ["Kay","Just your questions. I'll also show you the amenities nearby, and I'd love your honest feedback.","궁금한 것만 가져오세요. 근처 편의시설도 보여 드릴게요. 솔직한 의견 꼭 들려주세요."]]}
  ]
},
{
  date: "2026-12-17",
  title: "문제 상황 — 늦음·일정 변경·사과",
  sentences: [
    {src:"Claude 초안", en:"I'm running about ten minutes late. Sorry about that.", ko:"10분쯤 늦을 것 같아요. 죄송해요.", tip:"<b>RUN</b>-ing <b>LAYT</b> · late의 l은 혀끝을 윗잇몸에"},
    {src:"Claude 초안", en:"Would it be possible to reschedule for tomorrow morning?", ko:"내일 아침으로 일정을 다시 잡을 수 있을까요?", tip:"ree-<b>SKED</b>-jool · possible의 p를 f로 하지 않기"},
    {src:"Claude 초안", en:"Just a heads-up, the seller has asked to push back the showing.", ko:"미리 알려 드려요, 셀러가 쇼잉을 미뤄 달라고 했어요.", tip:"<b>HEDZ</b>-up · heads의 ea는 '헤'로 짧게"},
    {src:"Claude 초안", en:"I apologize for the inconvenience, and thank you for your patience.", ko:"불편을 드려 죄송하고, 기다려 주셔서 감사해요.", tip:"in-kun-<b>VEEN</b>-yunss · patience의 ti는 sh 소리"},
    {src:"Claude 초안", en:"I'll text you my ETA once I'm on the road.", ko:"출발하면 도착 예정 시간을 문자로 보낼게요.", tip:"<b>EE</b>-tee-<b>AY</b> · road의 r을 l로 하지 않기"}
  ],
  words: [
    {w:"running late", say:"<b>RUN</b>-ing <b>LAYT</b>", mean:"(약속 시간에) 늦어지고 있다", src:"Claude 초안",
      ex:[["Sorry, I'm running late because of traffic.","죄송해요, 차가 막혀서 늦어지고 있어요."],["Please let me know if you're running late.","늦어지시면 알려 주세요."]]},
    {w:"reschedule", say:"ree-<b>SKED</b>-jool", mean:"일정을 다시 잡다", src:"Claude 초안",
      ex:[["Can we reschedule the showing to Sunday?","쇼잉을 일요일로 다시 잡을 수 있을까요?"],["The inspector had to reschedule.","인스펙터가 일정을 바꿔야 했어요."]]},
    {w:"heads-up", say:"<b>HEDZ</b>-up", mean:"미리 알림, 귀띔", src:"Claude 초안",
      ex:[["Thanks for the heads-up.","미리 알려 주셔서 고마워요."],["Just a heads-up, the driveway is icy.","미리 말씀드리면, 진입로가 얼어 있어요."]]},
    {w:"push back", say:"push <b>BACK</b>", mean:"(일정을) 뒤로 미루다", src:"Claude 초안",
      ex:[["Can we push back the showing by half an hour?","쇼잉을 30분 미룰 수 있을까요?"],["The movers had to push back their arrival.","이삿짐센터가 도착 시간을 미뤄야 했어요."]]},
    {w:"inconvenience", say:"in-kun-<b>VEEN</b>-yunss", mean:"불편, 번거로움", src:"Claude 초안",
      ex:[["Sorry for the inconvenience.","불편을 드려 죄송해요."],["We'll keep the inconvenience to a minimum.","불편이 최소한이 되도록 할게요."]]},
    {w:"ETA", say:"<b>EE</b>-tee-<b>AY</b>", mean:"도착 예정 시간 (estimated time of arrival)", src:"Claude 초안",
      ex:[["What's your ETA?","언제쯤 도착하세요?"],["My ETA is about a quarter past two.","2시 15분쯤 도착해요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터에게 전화 — 쇼잉에 늦을 때", src:"Claude 초안", other:"Jason", lines:[
      ["Kay","Hi Jason, just a heads-up. I'm running about fifteen minutes late.","안녕하세요 제이슨, 미리 알려 드려요. 15분쯤 늦을 것 같아요."],
      ["Jason","No worries. Is it traffic?","괜찮아요. 차가 막혀요?"],
      ["Kay","Yes, there's an accident on the highway. My ETA is 3:45.","네, 고속도로에 사고가 났어요. 3시 45분쯤 도착해요."],
      ["Jason","The problem is, there's another showing at four.","문제는 4시에 다른 쇼잉이 있다는 거예요."],
      ["Kay","I understand. Could we reschedule for later today? My buyers are flexible.","이해해요. 오늘 늦게로 다시 잡을 수 있을까요? 바이어분들은 시간을 맞출 수 있어요."],
      ["Jason","Let me check with the seller and get back to you.","셀러에게 확인하고 다시 연락드릴게요."],
      ["Kay","Thanks, and sorry for the inconvenience.","감사해요, 번거롭게 해서 죄송해요."],
      ["Jason","The seller says 5:30 works. The lockbox code is the same.","셀러가 5시 반 괜찮대요. lockbox 코드는 그대로예요."],
      ["Kay","Perfect. Please email me the new time, and I'll confirm receipt.","좋아요. 새 시간을 메일로 보내 주시면 받았다고 확인할게요."]]},
    {name:"고객에게 전화 — 쇼잉이 미뤄졌을 때", src:"Claude 초안", other:"Emily", lines:[
      ["Kay","Hi Emily, I'm sorry, but I have some bad news about today's showing.","안녕하세요 에밀리, 죄송한데 오늘 쇼잉 관련해서 안 좋은 소식이 있어요."],
      ["Emily","Oh no. What happened?","어머. 무슨 일이에요?"],
      ["Kay","Something came up for the seller, and they need to push back today's showings.","셀러에게 갑자기 일이 생겨서 오늘 쇼잉을 미뤄야 한대요."],
      ["Emily","That's too bad. We took the afternoon off.","아쉽네요. 오후에 휴가까지 냈는데요."],
      ["Kay","I know, and I apologize for the inconvenience. Can we reschedule for Saturday?","그러셨죠, 불편 드려 죄송해요. 토요일로 다시 잡을 수 있을까요?"],
      ["Emily","Saturday morning works. Is the house still available?","토요일 오전 괜찮아요. 집은 아직 나와 있죠?"],
      ["Kay","Yes, and no offers are registered so far. I'll send you the comparables in the meantime.","네, 지금까지 등록된 오퍼도 없어요. 그동안 비교 매물 자료를 보내드릴게요."],
      ["Emily","Thank you. That helps.","고마워요. 도움 돼요."],
      ["Kay","I'll text you the night before to confirm the time.","전날 밤에 문자로 시간 확인해 드릴게요."]]}
  ]
},
{
  date: "2026-12-16",
  title: "동네·입지 설명 — 교통·공원·생활 편의",
  sentences: [
    {src:"Claude 초안", en:"You can walk to the grocery store from here.", ko:"여기서 마트까지 걸어갈 수 있어요.", tip:"<b>GROH</b>-suh-ree · walk의 l은 소리 안 남"},
    {src:"Claude 초안", en:"There's a bus stop just around the corner.", ko:"모퉁이만 돌면 버스 정류장이 있어요.", tip:"a-<b>ROUND</b> the <b>KOR</b>-ner · there's의 th는 혀끝을 이 사이에"},
    {src:"Claude 초안", en:"It's only a few minutes' drive to the highway.", ko:"고속도로까지 차로 몇 분이면 가요.", tip:"<b>HY</b>-way · drive의 v는 B가 아님"},
    {src:"Claude 초안", en:"This street is really quiet, especially in the evenings.", ko:"이 길은 정말 조용해요, 특히 저녁에요.", tip:"<b>KWY</b>-ut · quiet을 quite(꽤)처럼 하지 않기"},
    {src:"Claude 초안", en:"I'd suggest visiting at different times to get a feel for the area.", ko:"시간대를 바꿔 가며 와 보면 동네 분위기를 알 수 있어요.", tip:"get a <b>FEEL</b> · feel의 f를 p로 하지 않기"}
  ],
  words: [
    {w:"transit", say:"<b>TRAN</b>-zit", mean:"대중교통 — 버스·지하철 등", src:"Claude 초안",
      ex:[["Is transit important to you?","대중교통이 중요하세요?"],["The area has good transit into downtown.","이 지역은 다운타운까지 대중교통이 잘 돼 있어요."]]},
    {w:"walking distance", say:"<b>WAW</b>-king <b>DIS</b>-tunss", mean:"걸어서 갈 수 있는 거리", src:"Claude 초안",
      ex:[["The elementary school is within walking distance.","초등학교가 걸어갈 수 있는 거리에 있어요."],["Is the subway within walking distance?","지하철역까지 걸어갈 수 있나요?"]]},
    {w:"highway access", say:"<b>HY</b>-way <b>AK</b>-sess", mean:"고속도로 접근성 — 고속도로를 타기 쉬운 정도", src:"Claude 초안",
      ex:[["You get easy highway access from this street.","이 길에서는 고속도로를 타기 쉬워요."],["Highway access is a big plus if you drive to work.","차로 출근하시면 고속도로 접근성이 큰 장점이에요."]]},
    {w:"rec centre", say:"<b>REK</b> <b>SEN</b>-ter", mean:"주민 체육·문화 센터 (recreation centre의 줄임말)", src:"Claude 초안",
      ex:[["The rec centre has a pool and a skating rink.","rec centre에 수영장과 스케이트장이 있어요."],["Your kids can take swimming lessons at the rec centre.","아이들이 rec centre에서 수영 강습을 받을 수 있어요."]]},
    {w:"trail", say:"<b>TRAYL</b>", mean:"산책로", src:"Claude 초안",
      ex:[["There's a walking trail right behind the park.","공원 바로 뒤에 산책로가 있어요."],["The trail is popular with joggers and dog owners.","그 산책로는 조깅하는 사람과 개 키우는 분들에게 인기예요."]]},
    {w:"rush hour", say:"<b>RUSH</b> ow-er", mean:"출퇴근 혼잡 시간 (hour의 h는 소리 안 남)", src:"Claude 초안",
      ex:[["Traffic gets heavy here during rush hour.","출퇴근 시간에는 여기 차가 많이 막혀요."],["Let's drive the route during rush hour.","출퇴근 시간에 그 길을 한번 달려 봐요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 리스팅 주변 환경 묻기", src:"Claude 초안", other:"Priya", lines:[
      ["Kay","Hi Priya, my buyers have a few questions about the area around your listing.","안녕하세요 프리야, 저희 바이어가 리스팅 주변에 대해 궁금한 게 있어요."],
      ["Priya","Sure. What would they like to know?","네. 뭐가 궁금하대요?"],
      ["Kay","They don't drive. How's the transit?","그분들은 운전을 안 해요. 대중교통은 어때요?"],
      ["Priya","Very good. The bus stop is a two-minute walk.","아주 좋아요. 버스 정류장이 걸어서 2분이에요."],
      ["Kay","Great. Do you know which school catchment it's in?","좋네요. 어느 학교 학군인지 아세요?"],
      ["Priya","I'd double-check with the school board, just to be safe.","확실하게 교육청에 다시 확인해 보시는 게 좋아요."],
      ["Kay","Will do. Could we book a showing for Saturday? I'll check the lockbox instructions.","그럴게요. 토요일에 쇼잉 잡을 수 있을까요? lockbox 안내는 제가 확인할게요."],
      ["Priya","Saturday works. I'll send you the details.","토요일 괜찮아요. 자세한 내용 보내드릴게요."]]},
    {name:"쇼잉 — 바이어에게 동네 설명하기", src:"Claude 초안", other:"Daniel", lines:[
      ["Daniel","The house is nice, but we don't know this area at all.","집은 좋은데 저희가 이 동네를 전혀 몰라요."],
      ["Kay","No problem. The main amenities are all within walking distance.","괜찮아요. 주요 편의시설이 다 걸어갈 거리에 있어요."],
      ["Daniel","What is there for the kids to do?","아이들이 할 만한 건 뭐가 있어요?"],
      ["Kay","There's a rec centre down the street and a trail along the ravine.","길 아래쪽에 rec centre가 있고 ravine을 따라 산책로가 있어요."],
      ["Daniel","Nice. I drive to work. Is it hard to get out of here?","좋네요. 저는 차로 출근해요. 여기서 빠져나가기 힘든가요?"],
      ["Kay","Highway access is easy, but your commute will be longer during rush hour.","고속도로 타기는 쉬운데, 출퇴근 시간엔 시간이 더 걸려요."],
      ["Daniel","Could we come back and see it in the morning?","아침에 다시 와서 볼 수 있을까요?"],
      ["Kay","Of course. Let's drive around the area after the showing too.","그럼요. 쇼잉 끝나고 동네도 차로 한 바퀴 돌아봐요."]]}
  ]
},
{
  date: "2026-12-15",
  title: "모기지·금융 — 사전승인과 다운페이먼트",
  sentences: [
    {src:"Claude 초안", en:"Have you been pre-approved for a mortgage yet?", ko:"모기지 사전승인은 이미 받으셨나요?", tip:"<b>MOR</b>-gij · mortgage의 t는 소리 안 남"},
    {src:"Claude 초안", en:"I'd recommend speaking with a mortgage broker before we start looking.", ko:"집을 보러 다니기 전에 모기지 브로커와 상담해 보시길 권해요.", tip:"<b>BROH</b>-ker · broker의 r을 또렷이"},
    {src:"Claude 초안", en:"How much are you planning to put down?", ko:"다운페이먼트는 얼마쯤 생각하세요?", tip:"put <b>DOWN</b> · put의 t는 가볍게 붙여서"},
    {src:"Claude 초안", en:"The lender will send an appraiser to value the home.", ko:"대출 기관이 감정사를 보내 집값을 평가할 거예요.", tip:"uh-<b>PRAY</b>-zer · appraiser의 pr을 p-r로 끊지 않기"},
    {src:"Claude 초안", en:"Please send me the approval letter as soon as you get it.", ko:"승인서를 받는 대로 저한테 보내 주세요.", tip:"uh-<b>PROO</b>-vul <b>LET</b>-er · letter의 tt는 가볍게"}
  ],
  words: [
    {w:"pre-approval", say:"pree-uh-<b>PROO</b>-vul", mean:"모기지 사전승인 — 대출 가능한 한도를 미리 확인받는 것", src:"Claude 초안",
      ex:[["A pre-approval shows sellers that you're serious.","사전승인이 있으면 셀러에게 진지한 바이어라는 걸 보여 줄 수 있어요."],["Is your pre-approval still valid?","사전승인이 아직 유효한가요?"]]},
    {w:"down payment", say:"<b>DOWN</b> <b>PAY</b>-ment", mean:"계약 시 처음 내는 자기 자금 (다운페이먼트)", src:"Claude 초안",
      ex:[["Where is the down payment coming from?","다운페이먼트는 어디서 나오나요?"],["Your down payment will be due on closing day.","다운페이먼트는 클로징 날에 필요해요."]]},
    {w:"appraisal", say:"uh-<b>PRAY</b>-zul", mean:"감정 평가 — 대출 기관이 집값을 확인하는 절차", src:"Claude 초안",
      ex:[["The appraisal came in right on the price.","감정가가 거래 가격과 딱 맞게 나왔어요."],["We're waiting on the appraisal before the approval.","승인 전에 감정 결과를 기다리고 있어요."]]},
    {w:"mortgage broker", say:"<b>MOR</b>-gij <b>BROH</b>-ker", mean:"모기지 브로커 — 여러 대출 기관 중에서 조건을 비교해 주는 중개인", src:"Claude 초안",
      ex:[["I can introduce you to a mortgage broker.","모기지 브로커를 소개해 드릴 수 있어요."],["Her mortgage broker is very responsive.","그분 모기지 브로커는 응답이 빨라요."]]},
    {w:"lender", say:"<b>LEN</b>-der", mean:"대출 기관 — 은행 등 돈을 빌려주는 곳", src:"Claude 초안",
      ex:[["The lender needs one more document from you.","대출 기관에서 서류 하나가 더 필요하대요."],["Which lender are you working with?","어느 대출 기관과 진행 중이세요?"]]},
    {w:"rate hold", say:"<b>RAYT</b> <b>HOHLD</b>", mean:"금리 보장 — 정해진 기간 동안 승인 때 금리를 유지해 주는 것", src:"Claude 초안",
      ex:[["Does your pre-approval include a rate hold?","사전승인에 금리 보장이 포함돼 있나요?"],["The rate hold gives you some peace of mind.","금리 보장이 있으면 마음이 한결 놓여요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 바이어의 대출 상황 확인", src:"Claude 초안", other:"Mike", lines:[
      ["Mike","Hi Kay, thanks for the offer. Are your buyers pre-approved?","안녕하세요 Kay, 오퍼 감사해요. 바이어분들 사전승인은 받으셨어요?"],
      ["Kay","Yes, they have a pre-approval, and I can send you the letter.","네, 사전승인이 있고 승인서를 보내드릴 수 있어요."],
      ["Mike","Great. Is the offer conditional on financing?","좋아요. 오퍼에 파이낸싱 조건이 들어 있나요?"],
      ["Kay","It is, for three business days. The lender is booking the appraisal.","네, 영업일 사흘이에요. 대출 기관이 감정을 잡고 있어요."],
      ["Mike","Is the down payment already in their account?","다운페이먼트는 이미 계좌에 있나요?"],
      ["Kay","Yes, and the deposit is ready. I'll confirm receipt with you once it's in.","네, 디파짓도 준비됐어요. 들어오면 받았다고 확인해 드릴게요."],
      ["Mike","Perfect. Let me know if the dates need to be flexible.","좋아요. 날짜를 조정해야 하면 알려 주세요."]]},
    {name:"고객 상담 — 집 보기 전 대출 준비", src:"Claude 초안", other:"Sarah", lines:[
      ["Sarah","We want to start looking at houses this month.","이번 달부터 집을 보러 다니고 싶어요."],
      ["Kay","Great. Have you spoken with a mortgage broker?","좋아요. 모기지 브로커와 얘기해 보셨어요?"],
      ["Sarah","Not yet. What should we ask?","아직요. 뭘 물어봐야 하죠?"],
      ["Kay","Ask about the pre-approval and whether it comes with a rate hold.","사전승인이 어떤지, 금리 보장이 있는지 물어보세요."],
      ["Sarah","And how much should we put down?","다운페이먼트는 얼마나 해야 해요?"],
      ["Kay","That depends on your budget. Your broker can go over the options.","예산에 따라 달라요. 브로커가 선택지를 설명해 줄 거예요."],
      ["Sarah","Okay. Is the appraisal something we pay attention to?","알겠어요. 감정 평가도 신경 써야 하나요?"],
      ["Kay","Yes. If it comes in low, we may need to negotiate or add a condition.","네. 감정가가 낮게 나오면 협상하거나 조건을 넣어야 할 수 있어요."]]}
  ]
},
{
  date: "2026-12-14",
  title: "리스팅 상담 — 셀러와 가격·집 단장",
  sentences: [
    {src:"Claude 초안", en:"Thanks for having me over. Could you show me around first?", ko:"초대해 주셔서 감사해요. 먼저 집 좀 둘러볼 수 있을까요?", tip:"<b>SHOW</b> me a-<b>ROUND</b> · Thanks의 th는 혀끝을 이 사이에"},
    {src:"Claude 초안", en:"I've prepared a market analysis based on recent sales nearby.", ko:"근처 최근 거래를 바탕으로 시장 분석을 준비했어요.", tip:"a-<b>NAL</b>-uh-sis · sales는 '세일즈'처럼 끝이 z 소리"},
    {src:"Claude 초안", en:"If we price it right, we'll get more people through the door.", ko:"가격을 잘 잡으면 보러 오는 사람이 늘어요.", tip:"<b>PRICE</b> it <b>RIGHT</b> · right는 입술을 둥글게 시작하는 R"},
    {src:"Claude 초안", en:"A little decluttering will make the rooms look much bigger.", ko:"짐을 조금만 정리해도 방이 훨씬 넓어 보여요.", tip:"dee-<b>KLUT</b>-er-ing · rooms를 looms처럼 하지 않기"},
    {src:"Claude 초안", en:"We'll book the photographer once the staging is done.", ko:"스테이징이 끝나면 사진 촬영을 예약할게요.", tip:"fuh-<b>TOG</b>-ruh-fer · photo와 강세 자리가 다름"}
  ],
  words: [
    {w:"market analysis", say:"<b>MAR</b>-kit uh-<b>NAL</b>-uh-sis", mean:"시장 분석 (CMA) — 비슷한 집 거래를 비교해 가격을 잡는 자료", src:"Claude 초안",
      ex:[["I'll walk you through the market analysis.","시장 분석 자료를 차근차근 설명해 드릴게요."],["Can I send you an updated market analysis next week?","다음 주에 새로 업데이트한 시장 분석을 보내드릴까요?"]]},
    {w:"comparables", say:"<b>KOM</b>-pruh-bulz", mean:"비교 매물 — 줄여서 comps", src:"Claude 초안",
      ex:[["These three comparables sold in the last two months.","이 비교 매물 세 곳은 최근 두 달 안에 팔렸어요."],["The closest comparable has a finished basement.","가장 비슷한 비교 매물은 지하가 마감돼 있어요."]]},
    {w:"list price", say:"<b>LIST</b> price", mean:"리스팅 가격 — 시장에 내놓는 가격", src:"Claude 초안",
      ex:[["Let's agree on a list price today.","오늘 리스팅 가격을 정해 봐요."],["The list price is only part of the strategy.","리스팅 가격은 전략의 일부일 뿐이에요."]]},
    {w:"staging", say:"<b>STAY</b>-jing", mean:"집 꾸미기 — 잘 팔리도록 가구·소품을 배치하는 것", src:"Claude 초안",
      ex:[["Staging helps buyers picture themselves living here.","스테이징을 하면 바이어가 여기 사는 모습을 그리기 쉬워요."],["I can recommend a staging company.","스테이징 업체를 추천해 드릴 수 있어요."]]},
    {w:"declutter", say:"dee-<b>KLUT</b>-er", mean:"짐을 치워 깔끔하게 하다", src:"Claude 초안",
      ex:[["Could you declutter the kitchen counters before the photos?","사진 찍기 전에 주방 조리대 위를 정리해 주실래요?"],["We should declutter the front hall first.","현관부터 먼저 정리하는 게 좋겠어요."]]},
    {w:"curb appeal", say:"<b>KURB</b> uh-peel", mean:"밖에서 본 첫인상", src:"Claude 초안",
      ex:[["Fresh mulch would really add curb appeal.","새 멀치를 깔면 첫인상이 확 좋아져요."],["This house has great curb appeal.","이 집은 밖에서 보는 첫인상이 아주 좋아요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 새 리스팅 미리 알리기", src:"Claude 초안", other:"Jason", lines:[
      ["Kay","Hi Jason, it's Kay. I have a new listing coming up this week.","안녕하세요 제이슨, Kay예요. 이번 주에 새 리스팅이 나와요."],
      ["Jason","Oh nice. What can you tell me about it?","오, 좋네요. 어떤 집이에요?"],
      ["Kay","It's a detached home on a cul-de-sac, in a quiet neighbourhood.","막다른 골목에 있는 단독주택이고, 조용한 동네예요."],
      ["Jason","My buyers might like that. Do you have the list price yet?","제 바이어가 좋아할 수도 있겠네요. 리스팅 가격은 나왔어요?"],
      ["Kay","Not yet. I'm still going over the comparables with the seller.","아직요. 셀러와 비교 매물을 검토하는 중이에요."],
      ["Jason","When can we see it?","언제 볼 수 있어요?"],
      ["Kay","Showings start Friday. The lockbox will be on the side door.","쇼잉은 금요일부터예요. lockbox는 옆문에 둘게요."]]},
    {name:"셀러 상담 — 집에서 가격과 준비 이야기", src:"Claude 초안", other:"Emily", lines:[
      ["Emily","So what do you think we should do before listing?","내놓기 전에 뭘 해야 할까요?"],
      ["Kay","First, let's declutter. Then we can talk about staging.","먼저 짐부터 정리해요. 그다음에 스테이징을 이야기하죠."],
      ["Emily","Do we really need staging?","스테이징이 꼭 필요해요?"],
      ["Kay","Not every room. The living room and the front entrance matter most.","모든 방은 아니에요. 거실과 현관이 가장 중요해요."],
      ["Emily","What about the outside?","바깥은요?"],
      ["Kay","A little yard work will help your curb appeal.","마당을 조금만 손봐도 첫인상이 좋아져요."],
      ["Emily","And the price?","가격은요?"],
      ["Kay","Here's the market analysis. Buyers also pay attention to the ravine behind you.","여기 시장 분석이에요. 바이어들은 뒤쪽 ravine도 눈여겨봐요."],
      ["Emily","Okay. Let me talk it over with my husband tonight.","알겠어요. 오늘 밤 남편과 상의해 볼게요."]]}
  ]
},
{
  date: "2026-12-13",
  title: "콘도 — 관리비·서류·주차와 창고",
  sentences: [
    {src:"Claude 초안", en:"What's included in the maintenance fees?", ko:"관리비에 뭐가 포함돼 있나요?", tip:"<b>MAIN</b>-tuh-nunss · fees의 f를 p로 하지 않기"},
    {src:"Claude 초안", en:"Does the unit come with a parking spot and a locker?", ko:"이 유닛에 주차 자리와 창고가 딸려 있나요?", tip:"<b>PAR</b>-king · <b>LOK</b>-er · locker를 rocker처럼 하지 않기"},
    {src:"Claude 초안", en:"We'll have your lawyer review the status certificate.", ko:"status certificate는 변호사가 검토하게 할게요.", tip:"ser-<b>TIF</b>-uh-kit · review의 v는 B가 아님"},
    {src:"Claude 초안", en:"You'll need to book the elevator before moving day.", ko:"이사 날 전에 엘리베이터를 예약하셔야 해요.", tip:"<b>EL</b>-uh-vay-ter · v는 윗니를 아랫입술에"},
    {src:"Claude 초안", en:"Let me check with property management and get back to you.", ko:"관리사무소에 확인하고 다시 연락드릴게요.", tip:"<b>PROP</b>-er-tee <b>MAN</b>-ij-ment · get back to you는 이어서"}
  ],
  words: [
    {w:"maintenance fees", say:"<b>MAIN</b>-tuh-nunss feez", mean:"콘도 관리비", src:"Claude 초안",
      ex:[["Are utilities part of the maintenance fees?","공과금이 관리비에 포함되나요?"],["The maintenance fees cover the common areas.","관리비로 공용 공간을 관리해요."]]},
    {w:"status certificate", say:"<b>STAT</b>-us ser-<b>TIF</b>-uh-kit", mean:"콘도 현황 증명서 — 건물 재정·규정 등을 담은 서류 묶음", src:"Claude 초안",
      ex:[["We've ordered the status certificate.","status certificate를 신청했어요."],["The lawyer is reviewing the status certificate now.","변호사가 지금 status certificate를 검토 중이에요."]]},
    {w:"reserve fund", say:"ri-<b>ZERV</b> fund", mean:"수선 적립금 — 큰 수리에 대비해 건물이 모아 두는 돈", src:"Claude 초안",
      ex:[["The building has a healthy reserve fund.","이 건물은 수선 적립금이 넉넉해요."],["Your lawyer will look at the reserve fund.","변호사가 수선 적립금을 살펴볼 거예요."]]},
    {w:"locker", say:"<b>LOK</b>-er", mean:"콘도 개인 창고", src:"Claude 초안",
      ex:[["The locker is on the same level as your parking spot.","창고는 주차 자리와 같은 층에 있어요."],["Is the locker owned or rented?","창고는 소유인가요, 빌리는 건가요?"]]},
    {w:"property management", say:"<b>PROP</b>-er-tee <b>MAN</b>-ij-ment", mean:"건물 관리 회사·관리사무소", src:"Claude 초안",
      ex:[["Property management handles the elevator bookings.","엘리베이터 예약은 관리사무소에서 받아요."],["I'll email property management about the fob.","출입 카드 건은 관리사무소에 메일 보낼게요."]]},
    {w:"concierge", say:"kon-see-<b>AIRZH</b>", mean:"콘도 로비 안내·보안 직원", src:"Claude 초안",
      ex:[["Please sign in with the concierge.","concierge에게 방문 등록해 주세요."],["The concierge is available around the clock.","concierge는 24시간 있어요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터에게 질문 — 콘도 리스팅", src:"Claude 초안", other:"Priya", lines:[
      ["Kay","Hi Priya, a quick question about your condo listing.","안녕하세요 프리야, 콘도 리스팅 관련해서 간단히 여쭐게요."],
      ["Priya","Sure, go ahead.","네, 말씀하세요."],
      ["Kay","Does it include parking and a locker?","주차와 창고가 포함되나요?"],
      ["Priya","One parking spot, yes. No locker, unfortunately.","주차 한 자리는 있어요. 아쉽게도 창고는 없어요."],
      ["Kay","Got it. And are utilities included in the maintenance fees?","알겠어요. 공과금은 관리비에 포함돼요?"],
      ["Priya","Water and heat are included, but hydro is extra.","수도와 난방은 포함이고 전기는 별도예요."],
      ["Kay","Thanks. If we make an offer, can the closing date be flexible?","감사해요. 저희가 오퍼를 넣으면 클로징 날짜는 조정 가능할까요?"],
      ["Priya","The seller can be flexible by a couple of weeks.","셀러가 2주 정도는 맞춰 줄 수 있어요."]]},
    {name:"쇼잉 — 바이어와 콘도 둘러보기", src:"Claude 초안", other:"Daniel", lines:[
      ["Kay","Let's sign in with the concierge first.","먼저 concierge에게 방문 등록할게요."],
      ["Daniel","Sure. This lobby looks really nice.","네. 로비가 정말 좋네요."],
      ["Kay","The amenities include a gym, a party room, and a rooftop patio.","편의시설로 헬스장, 파티룸, 옥상 테라스가 있어요."],
      ["Daniel","Are the maintenance fees high here?","여기 관리비가 높은 편인가요?"],
      ["Kay","They're about average for the area. I'll send you a comparison.","이 지역 평균 정도예요. 비교 자료 보내드릴게요."],
      ["Daniel","What if the building needs a big repair?","건물에 큰 수리가 필요하면요?"],
      ["Kay","That's why we check the reserve fund in the status certificate.","그래서 status certificate에서 수선 적립금을 확인해요."],
      ["Daniel","Good to know. I like the commute from here too.","알아 두면 좋겠네요. 여기서 출퇴근하는 것도 마음에 들어요."]]}
  ]
},
{
  date: "2026-12-12",
  title: "렌트 — 세입자 신청서와 집주인 답변",
  sentences: [
    {src:"Claude 초안", en:"My clients would like to apply for the rental on Maple Avenue.", ko:"제 고객이 Maple Avenue 렌트에 신청하고 싶어 하세요.", tip:"<b>REN</b>-tul · apply의 p와 rental의 R을 또렷이"},
    {src:"Claude 초안", en:"Could you send the credit report and an employment letter?", ko:"신용 보고서와 재직 증명서를 보내 주시겠어요?", tip:"em-<b>PLOY</b>-ment · report의 p를 f로 하지 않기"},
    {src:"Claude 초안", en:"The landlord is reviewing the application this evening.", ko:"집주인이 오늘 저녁에 신청서를 검토해요.", tip:"ap-luh-<b>KAY</b>-shun · landlord의 두 l은 혀끝을 윗잇몸에"},
    {src:"Claude 초안", en:"We'll need first and last month's rent with the offer.", ko:"오퍼와 함께 첫 달·마지막 달 렌트비가 필요해요.", tip:"<b>FIRST</b> and <b>LAST</b> · first의 f를 p로 하지 않기"},
    {src:"Claude 초안", en:"Please arrange tenant insurance before you get the keys.", ko:"열쇠 받기 전에 세입자 보험을 준비해 주세요.", tip:"<b>TEN</b>-unt in-<b>SHOOR</b>-unss · tenant는 '테넌트'"}
  ],
  words: [
    {w:"rental application", say:"<b>REN</b>-tul ap-luh-<b>KAY</b>-shun", mean:"렌트 신청서", src:"Claude 초안",
      ex:[["Please fill out the rental application completely.","렌트 신청서를 빠짐없이 작성해 주세요."],["I've attached my client's rental application.","제 고객의 렌트 신청서를 첨부했어요."]]},
    {w:"credit report", say:"<b>KRED</b>-it ri-<b>PORT</b>", mean:"신용 보고서", src:"Claude 초안",
      ex:[["Do you have a recent credit report?","최근 신용 보고서 있으세요?"],["The landlord will look at the credit report first.","집주인은 신용 보고서를 먼저 볼 거예요."]]},
    {w:"employment letter", say:"em-<b>PLOY</b>-ment <b>LET</b>-er", mean:"재직 증명서", src:"Claude 초안",
      ex:[["Could your manager sign an employment letter?","매니저분이 재직 증명서에 서명해 주실 수 있나요?"],["The employment letter should show your position and start date.","재직 증명서에는 직책과 입사일이 나와야 해요."]]},
    {w:"first and last", say:"<b>FIRST</b> and <b>LAST</b>", mean:"첫 달과 마지막 달 렌트비", src:"Claude 초안",
      ex:[["You can pay first and last by bank draft.","첫 달·마지막 달 비용은 bank draft로 내시면 돼요."],["The landlord has received first and last.","집주인이 첫 달·마지막 달 비용을 받았어요."]]},
    {w:"references", say:"<b>REF</b>-run-siz", mean:"추천인 — 이전 집주인이나 직장에서 확인해 줄 사람", src:"Claude 초안",
      ex:[["Can you provide two references?","추천인 두 분을 알려 주실 수 있나요?"],["I've already called the references.","추천인들에게는 이미 전화했어요."]]},
    {w:"tenant insurance", say:"<b>TEN</b>-unt in-<b>SHOOR</b>-unss", mean:"세입자 보험", src:"Claude 초안",
      ex:[["Tenant insurance protects your belongings.","세입자 보험은 본인 물건을 보호해 줘요."],["Could you send me proof of tenant insurance?","세입자 보험 가입 증명을 보내 주실래요?"]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 렌트 신청", src:"Claude 초안", other:"Sarah", lines:[
      ["Kay","Hi Sarah, is your rental on Maple Avenue still available?","안녕하세요 사라, Maple Avenue 렌트 아직 가능한가요?"],
      ["Sarah","It is, but we've had a few showings today.","네, 그런데 오늘 쇼잉이 몇 건 있었어요."],
      ["Kay","My clients want to apply. I'll send the rental application tonight.","제 고객이 신청하려고 해요. 오늘 밤 신청서를 보낼게요."],
      ["Sarah","Great. Please include a credit report and an employment letter.","좋아요. 신용 보고서와 재직 증명서도 넣어 주세요."],
      ["Kay","Of course. The deposit will be first and last.","그럼요. 디파짓은 첫 달·마지막 달 비용이에요."],
      ["Sarah","Perfect. Any references?","좋아요. 추천인은요?"],
      ["Kay","Two of them. Could you confirm receipt once you get everything?","두 분 있어요. 다 받으시면 확인해 주실래요?"]]},
    {name:"고객 상담 — 렌트 집 보고 나서", src:"Claude 초안", other:"Jason", lines:[
      ["Jason","We really liked that unit. What do we do next?","그 집 정말 마음에 들었어요. 다음엔 뭘 하죠?"],
      ["Kay","Let's fill out the rental application today.","오늘 렌트 신청서를 작성해요."],
      ["Jason","What documents do you need?","어떤 서류가 필요해요?"],
      ["Kay","A credit report, an employment letter, and references.","신용 보고서, 재직 증명서, 추천인이요."],
      ["Jason","Is it close to a grocery store?","마트는 가까워요?"],
      ["Kay","Yes, there's a plaza nearby, and your commute is short.","네, 근처에 plaza가 있고 출퇴근 거리도 짧아요."],
      ["Jason","Can we paint the bedroom?","침실 페인트칠해도 돼요?"],
      ["Kay","I'll ask. The landlord may be flexible if we put it in writing.","물어볼게요. 서면으로 남기면 집주인이 맞춰 줄 수도 있어요."]]}
  ]
},
{
  date: "2026-12-11",
  title: "클로징 준비 — 마지막 방문과 열쇠",
  sentences: [
    {src:"Claude 초안", en:"Your closing date is coming up, so let's go over a few things.", ko:"클로징 날짜가 다가오니 몇 가지 같이 확인해요.", tip:"<b>KLOH</b>-zing · closing의 s는 z 소리"},
    {src:"Claude 초안", en:"Can we book a final walkthrough for Thursday afternoon?", ko:"목요일 오후에 마지막 방문을 잡을 수 있을까요?", tip:"<b>WAWK</b>-throo · walk의 l은 소리 안 남"},
    {src:"Claude 초안", en:"Remember to set up your utilities before you move in.", ko:"이사 들어가기 전에 공과금 계정을 꼭 만들어 두세요.", tip:"yoo-<b>TIL</b>-uh-teez · move의 v는 B가 아님"},
    {src:"Claude 초안", en:"The lawyers will release the keys once the deal closes.", ko:"거래가 마감되면 변호사들이 열쇠를 넘겨줄 거예요.", tip:"ri-<b>LEESS</b> · release의 r과 l을 구분하기"},
    {src:"Claude 초안", en:"Congratulations! You're officially the new owners.", ko:"축하드려요! 이제 정식으로 새 주인이세요.", tip:"kun-grach-uh-<b>LAY</b>-shunz · officially의 ff는 입술로"}
  ],
  words: [
    {w:"closing date", say:"<b>KLOH</b>-zing date", mean:"잔금·소유권 이전 날짜", src:"Claude 초안",
      ex:[["Is the closing date flexible?","클로징 날짜 조정이 가능한가요?"],["Let's put the closing date in your calendar.","클로징 날짜를 캘린더에 적어 두세요."]]},
    {w:"final walkthrough", say:"<b>FY</b>-nul <b>WAWK</b>-throo", mean:"클로징 전 마지막 집 확인 방문", src:"Claude 초안",
      ex:[["We'll test the appliances during the final walkthrough.","마지막 방문 때 가전제품을 켜 볼게요."],["The final walkthrough took about half an hour.","마지막 방문은 30분쯤 걸렸어요."]]},
    {w:"utilities", say:"yoo-<b>TIL</b>-uh-teez", mean:"공과금 — 전기·수도·가스 등", src:"Claude 초안",
      ex:[["Have you transferred the utilities yet?","공과금 명의 이전 하셨어요?"],["The sellers will cancel their utilities on closing day.","셀러는 클로징 날에 공과금 계정을 해지할 거예요."]]},
    {w:"vacant possession", say:"<b>VAY</b>-kunt puh-<b>ZESH</b>-un", mean:"빈집 상태로 인도 — 사람과 짐이 모두 나간 상태", src:"Claude 초안",
      ex:[["The buyers are expecting vacant possession.","바이어는 빈집 상태로 인도받기를 기대해요."],["Will the seller provide vacant possession on closing?","셀러가 클로징 때 집을 비워 주나요?"]]},
    {w:"adjustments", say:"uh-<b>JUST</b>-ments", mean:"정산 항목 — 미리 낸 비용 등을 클로징 때 나눠 계산하는 것", src:"Claude 초안",
      ex:[["Your lawyer will explain the adjustments.","변호사가 정산 항목을 설명해 드릴 거예요."],["Property taxes often show up in the adjustments.","재산세는 정산 항목에 자주 들어가요."]]},
    {w:"key release", say:"<b>KEE</b> ri-leess", mean:"열쇠 인도", src:"Claude 초안",
      ex:[["I'll call you as soon as I hear about key release.","열쇠 인도 연락을 받는 대로 전화드릴게요."],["Key release usually happens in the afternoon.","열쇠 인도는 보통 오후에 이뤄져요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 마지막 방문 잡기", src:"Claude 초안", other:"Daniel", lines:[
      ["Kay","Hi Daniel, can we book the final walkthrough for Thursday?","안녕하세요 다니엘, 목요일에 마지막 방문 잡을 수 있을까요?"],
      ["Daniel","Thursday works. Say around four?","목요일 좋아요. 4시쯤 어때요?"],
      ["Kay","Perfect. Will the key be in the lockbox?","좋아요. 열쇠는 lockbox에 있나요?"],
      ["Daniel","Yes, same code as before.","네, 코드는 전과 같아요."],
      ["Kay","Great. Will the sellers be fully moved out by closing?","좋아요. 셀러분들은 클로징까지 이사를 다 마치시나요?"],
      ["Daniel","They will. The movers are coming the day before.","네. 이삿짐센터가 전날 와요."],
      ["Kay","Good. And the washer and dryer are part of the inclusions, right?","좋네요. 세탁기와 건조기는 포함 품목 맞죠?"],
      ["Daniel","That's right. They're staying.","맞아요. 두고 가요."]]},
    {name:"고객 통화 — 클로징 전 안내", src:"Claude 초안", other:"Priya", lines:[
      ["Priya","Hi Kay, is there anything I need to do before closing?","안녕하세요 Kay, 클로징 전에 제가 할 일이 있나요?"],
      ["Kay","Yes. Please set up your utilities and home insurance.","네. 공과금 계정과 주택 보험을 준비해 주세요."],
      ["Priya","Okay. When do I see the lawyer?","알겠어요. 변호사는 언제 만나요?"],
      ["Kay","Their office will contact you. Please confirm receipt of their email.","사무실에서 연락할 거예요. 메일 받으면 받았다고 답해 주세요."],
      ["Priya","And when do I get the keys?","열쇠는 언제 받아요?"],
      ["Kay","On closing day, usually in the afternoon.","클로징 당일, 보통 오후예요."],
      ["Priya","I'm so excited. We love the neighbourhood.","정말 설레요. 동네가 너무 좋아요."],
      ["Kay","You're going to enjoy it. The deal's firm, so now we just prepare.","즐겁게 지내실 거예요. 거래는 확정됐으니 이제 준비만 하면 돼요."]]}
  ]
},
{
  date: "2026-12-10",
  title: "조건 — 인스펙션·파이낸싱·변호사 검토",
  sentences: [
    {src:"Claude 초안", en:"The offer is conditional on financing and a home inspection.", ko:"이 오퍼는 파이낸싱과 홈 인스펙션 조건부입니다.", tip:"kun-<b>DISH</b>-uh-nul · financing의 f를 p로 하지 않기"},
    {src:"Claude 초안", en:"Could we get access on Friday for the inspector?", ko:"금요일에 인스펙터가 들어갈 수 있을까요?", tip:"<b>AK</b>-sess · Friday의 Fr은 f 뒤에 바로 r"},
    {src:"Claude 초안", en:"My clients need a little more time to get approval.", ko:"고객이 승인받는 데 시간이 조금 더 필요해요.", tip:"uh-<b>PROO</b>-vul · v는 B가 아님"},
    {src:"Claude 초안", en:"We've fulfilled the financing condition, and I'll send the notice shortly.", ko:"파이낸싱 조건이 충족됐고, 통지서를 곧 보낼게요.", tip:"ful-<b>FILD</b> · ful과 fild 두 번 다 f"},
    {src:"Claude 초안", en:"Good news. All conditions are done, so the deal is firm.", ko:"좋은 소식이에요. 조건이 다 끝나서 거래가 확정됐어요.", tip:"<b>FURM</b> · firm을 farm처럼 하지 않기"}
  ],
  words: [
    {w:"home inspection", say:"<b>HOHM</b> in-<b>SPEK</b>-shun", mean:"주택 점검", src:"Claude 초안",
      ex:[["The home inspection takes about three hours.","홈 인스펙션은 세 시간쯤 걸려요."],["I strongly recommend a home inspection.","홈 인스펙션을 꼭 받아 보시길 권해요."]]},
    {w:"financing condition", say:"<b>FY</b>-nan-sing kun-<b>DISH</b>-un", mean:"파이낸싱 조건 — 대출이 승인돼야 진행한다는 조건", src:"Claude 초안",
      ex:[["We'd like to include a financing condition.","파이낸싱 조건을 넣고 싶어요."],["The financing condition expires on Friday.","파이낸싱 조건 기한은 금요일까지예요."]]},
    {w:"lawyer review", say:"<b>LOY</b>-er ri-<b>VYOO</b>", mean:"변호사 검토 (조건)", src:"Claude 초안",
      ex:[["The offer includes a condition for lawyer review.","오퍼에 변호사 검토 조건이 들어 있어요."],["The lawyer review is still in progress.","변호사 검토는 아직 진행 중이에요."]]},
    {w:"waive", say:"<b>WAYV</b>", mean:"조건을 포기하다 — 그 조건 없이 진행하겠다고 하는 것", src:"Claude 초안",
      ex:[["My clients are ready to waive the inspection condition.","고객이 인스펙션 조건을 포기할 준비가 됐어요."],["Please don't waive anything until you're comfortable.","마음이 놓이기 전에는 어떤 조건도 포기하지 마세요."]]},
    {w:"fulfil", say:"ful-<b>FIL</b>", mean:"조건을 충족하다 (캐나다 철자는 fulfil)", src:"Claude 초안",
      ex:[["We need a few more days to fulfil the conditions.","조건을 충족하려면 며칠 더 필요해요."],["Once you fulfil this condition, we can move ahead.","이 조건을 충족하면 다음으로 넘어갈 수 있어요."]]},
    {w:"firm", say:"<b>FURM</b>", mean:"확정된 — 남은 조건이 없는 상태", src:"Claude 초안",
      ex:[["Is the deal firm yet?","거래 확정됐나요?"],["The seller prefers a firm offer.","셀러는 조건 없는 확정 오퍼를 더 좋아해요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 인스펙션 예약과 연장 요청", src:"Claude 초안", other:"Emily", lines:[
      ["Kay","Hi Emily, can our inspector come Friday at ten?","안녕하세요 에밀리, 인스펙터가 금요일 10시에 가도 될까요?"],
      ["Emily","Let me check with the seller. Ten should be fine.","셀러에게 확인할게요. 10시면 괜찮을 거예요."],
      ["Kay","Thanks. We may also need an extension on the financing condition.","감사해요. 파이낸싱 조건 연장도 필요할 수 있어요."],
      ["Emily","How long are you thinking?","얼마나요?"],
      ["Kay","Two more business days. The lender is still waiting for the appraisal.","영업일 이틀 더요. 대출 기관이 아직 감정을 기다리고 있어요."],
      ["Emily","Send me the amendment, and I'll present it to the seller.","amendment 보내 주시면 셀러에게 전달할게요."],
      ["Kay","You'll have it within the hour. The deposit is already in.","한 시간 안에 보낼게요. 디파짓은 이미 들어갔어요."]]},
    {name:"고객 상담 — 조건 포기 전에", src:"Claude 초안", other:"Mike", lines:[
      ["Mike","The inspection looked okay. What happens now?","인스펙션은 괜찮아 보였어요. 이제 어떻게 되죠?"],
      ["Kay","Read the report first. Do you have any concerns?","먼저 보고서를 읽어 보세요. 걱정되는 부분 있으세요?"],
      ["Mike","Just the roof. The inspector said it's getting old.","지붕만요. 인스펙터가 오래돼 간대요."],
      ["Kay","Let's get a roofer's opinion before you waive that condition.","그 조건을 포기하기 전에 지붕 업자 의견을 들어 봐요."],
      ["Mike","Good idea. And the mortgage?","좋은 생각이에요. 모기지는요?"],
      ["Kay","Your broker says approval is close. We'll wait for it in writing.","브로커 말로는 승인이 거의 됐대요. 서면으로 올 때까지 기다려요."],
      ["Mike","So we're not firm yet?","그럼 아직 확정은 아닌 거죠?"],
      ["Kay","Not yet. When the approval letter arrives, I'll confirm receipt and call you.","아직이요. 승인서가 오면 받았다고 확인하고 전화드릴게요."]]}
  ]
},
{
  date: "2026-12-09",
  title: "협상 — 카운터 오퍼와 sign back",
  sentences: [
    {src:"Claude 초안", en:"The seller signed back a few minutes ago.", ko:"셀러가 몇 분 전에 수정해서 돌려보냈어요.", tip:"signed <b>BACK</b> · sign의 g는 소리 안 남"},
    {src:"Claude 초안", en:"My clients are firm on price, but flexible on the closing.", ko:"고객은 가격은 못 바꾸지만 클로징은 조정할 수 있어요.", tip:"<b>FLEK</b>-suh-bul · flexible의 fl을 pl로 하지 않기"},
    {src:"Claude 초안", en:"Is there any room to move on the price?", ko:"가격에서 조정할 여지가 있나요?", tip:"<b>ROOM</b> to <b>MOOV</b> · room을 loom처럼 하지 않기"},
    {src:"Claude 초안", en:"Can we meet in the middle and wrap this up tonight?", ko:"중간에서 만나서 오늘 밤에 마무리할 수 있을까요?", tip:"<b>MID</b>-ul · wrap의 w는 소리 안 남"},
    {src:"Claude 초안", en:"Let me take this back to my clients and call you.", ko:"고객에게 가져가 상의하고 전화드릴게요.", tip:"<b>KLY</b>-ents · take this back은 이어서"}
  ],
  words: [
    {w:"sign back", say:"sign <b>BACK</b>", mean:"받은 오퍼를 고쳐 서명해 돌려보내다", src:"Claude 초안",
      ex:[["The seller is going to sign back tonight.","셀러가 오늘 밤 수정해서 돌려보낼 거예요."],["Do you want to sign back or accept it as is?","수정해서 돌려보낼까요, 그대로 수락할까요?"]]},
    {w:"counter-offer", say:"<b>KOWN</b>-ter <b>OF</b>-er", mean:"수정 제안 — 상대 오퍼에 다시 내는 제안", src:"Claude 초안",
      ex:[["We just received a counter-offer.","방금 카운터 오퍼를 받았어요."],["Let's prepare a counter-offer together.","같이 카운터 오퍼를 준비해요."]]},
    {w:"deposit", say:"dih-<b>POZ</b>-it", mean:"계약금 (디파짓)", src:"Claude 초안",
      ex:[["The buyers can increase the deposit.","바이어가 디파짓을 올릴 수 있어요."],["Please bring the deposit by bank draft.","디파짓은 bank draft로 가져와 주세요."]]},
    {w:"inclusions", say:"in-<b>KLOO</b>-zhunz", mean:"포함 품목 — 집과 함께 넘기는 가전·설비 등", src:"Claude 초안",
      ex:[["Is the fridge listed in the inclusions?","냉장고가 포함 품목에 적혀 있나요?"],["We'd like to add the window coverings to the inclusions.","블라인드·커튼을 포함 품목에 넣고 싶어요."]]},
    {w:"flexible", say:"<b>FLEK</b>-suh-bul", mean:"조정할 수 있는, 융통성 있는", src:"Claude 초안",
      ex:[["We're flexible on the dates.","날짜는 맞춰 드릴 수 있어요."],["Is your seller flexible at all?","셀러분이 조금이라도 조정해 주실 수 있나요?"]]},
    {w:"meet in the middle", say:"meet in the <b>MID</b>-ul", mean:"서로 양보해 중간에서 합의하다", src:"Claude 초안",
      ex:[["Maybe both sides can meet in the middle.","양쪽이 중간에서 만날 수도 있겠어요."],["We met in the middle and got it done.","중간에서 합의해서 마무리했어요."]]}
  ],
  dialogues: [
    {name:"상대 리얼터와 통화 — 카운터 오퍼", src:"Claude 초안", other:"Mike", lines:[
      ["Kay","Hi Mike, did you have a chance to present our offer?","안녕하세요 마이크, 저희 오퍼 전달하셨어요?"],
      ["Mike","I did. My seller is going to sign it back.","네. 셀러가 수정해서 돌려보낼 거예요."],
      ["Kay","Okay. What are they looking to change?","알겠어요. 뭘 바꾸고 싶어 하세요?"],
      ["Mike","The price, and they'd like a bigger deposit.","가격이요, 그리고 디파짓을 더 크게 원해요."],
      ["Kay","My clients may be flexible on the deposit. The price is harder.","디파짓은 조정할 수 있을 것 같아요. 가격은 더 어려워요."],
      ["Mike","Could they meet us in the middle?","중간에서 만날 수 있을까요?"],
      ["Kay","I'll ask. How long is the counter irrevocable?","물어볼게요. 카운터는 언제까지 철회 불가예요?"],
      ["Mike","Until ten o'clock tonight.","오늘 밤 10시까지요."],
      ["Kay","Got it. Send it over, and I'll confirm receipt.","알겠어요. 보내 주시면 받았다고 확인할게요."]]},
    {name:"고객 상담 — 카운터 오퍼 설명", src:"Claude 초안", other:"Sarah", lines:[
      ["Kay","Sarah, we got a counter-offer from the seller.","사라, 셀러에게서 카운터 오퍼가 왔어요."],
      ["Sarah","Oh no. Is it much higher?","어머. 많이 올랐나요?"],
      ["Kay","It's higher, but there's still room to talk.","오르긴 했지만 아직 협상할 여지는 있어요."],
      ["Sarah","Are the appliances still included?","가전은 그대로 포함인가요?"],
      ["Kay","Yes, the inclusions haven't changed.","네, 포함 품목은 그대로예요."],
      ["Sarah","We love that neighbourhood. We don't want to lose it.","그 동네가 정말 좋아요. 놓치고 싶지 않아요."],
      ["Kay","I understand. Let's decide your top number, and I won't go past it.","이해해요. 최대 금액을 정하면 그 이상은 넘기지 않을게요."],
      ["Sarah","Okay. Give us twenty minutes to talk.","좋아요. 20분만 상의할게요."]]}
  ]
},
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
