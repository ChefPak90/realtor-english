# 매일 새 연습 만드는 규칙 (예약 작업이 이 파일을 읽고 따른다)

## 누구를 위한 연습인가
- 토론토(GTA) 한국인 리얼터 Kay(박셰프). 영어로 **상대 리얼터·영어 쓰는 고객**과 일한다.
- 목표: 현장에서 바로 입에서 나오는 짧고 자연스러운 업무 영어. 캐나다 철자(neighbourhood, centre).

## 7일 치를 미리 채워 둔다
- 컴퓨터가 꺼져 있는 날에도 휴대폰에 새 연습이 열리도록, **오늘부터 6일 뒤까지(7일)** 날짜가 모두 있게 채운다.
- 이미 있는 날짜는 건드리지 않고, **빠진 날짜만** 날짜 순서대로 하나씩 만든다. 오늘보다 지난 빠진 날짜는 만들지 않는다.
- 사이트는 그날이 되기 전에는 앞날 연습을 보여 주지 않는다.
- 여러 날을 한 번에 만들 때도 날마다 주제를 바꾸고(주제 돌림), 앞에서 만든 날의 단어와 겹치지 않게 한다.

## 하루 분량 (lessons.js 맨 위에 객체 하나 추가, 맨 위가 가장 늦은 날짜)
- `date`: 그 연습이 열릴 날짜 (토론토 시간, YYYY-MM-DD). 같은 날짜가 이미 있으면 **만들지 않는다.**
- `title`: 그날 주제 한 줄 (한국어)
- `sentences` 5개: `{src:"Claude 초안", en, ko, tip}` — tip에는 강세(`<b>강세</b>`)와 한국인이 틀리기 쉬운 발음 한 가지
- `words` 6개: `{w, say, mean, ex:[[en,ko],[en,ko]], src:"Claude 초안"}` — 뜻은 한국어 한 줄, 예문은 **정확히 2개**, 실제 업무에서 쓰는 문장
- `dialogues` 2개: `{name, src:"Claude 초안", other, lines:[[화자,en,ko],...]}` — 화자는 `"Kay"`와 상대 이름. 6~10줄.
  - 하나는 **상대 리얼터**(전화·문자·오퍼·쇼잉 예약 등), 하나는 **고객 또는 쇼잉 현장**.
  - Kay 줄에 **지난 연습의 단어 2~3개를 다시 섞는다** (복습 겸, 다른 문맥에서 다시 만나기).

## 주제 돌림 (아래 순서로 돌고, 앞뒤 7일 안의 title에 나온 주제는 건너뛴다)
1. 쇼잉 예약·변경 (showing request, lockbox, showing instructions)
2. 쇼잉 현장 — 집 설명 (layout, upgrades, basement, ensuite)
3. 오퍼 등록·제출·결과 통보 (register, irrevocable, multiple offers, bully offer)
4. 협상·카운터 오퍼 (sign back, counter, conditions, deposit)
5. 조건 — 인스펙션·파이낸싱·변호사 검토 (waive, fulfil, home inspection)
6. 클로징 준비 (closing date, final walkthrough, keys, lawyer)
7. 렌트 — 세입자 신청·집주인 (rental application, credit check, first and last)
8. 콘도 (maintenance fees, status certificate, locker, parking)
9. 리스팅 상담 — 셀러 (CMA, list price, staging, photos)
10. 모기지·금융 대화 (pre-approval, down payment, appraisal)
11. 동네·입지 설명 (amenities, transit, catchment, ravine)
12. 문제 상황 — 지연·취소·사과 (running late, reschedule, apologize)

## 지켜야 할 것
- **이 저장소는 공개다.** 실제 고객 이름·주소·금액·메일 내용·거래 정보는 절대 넣지 않는다. 이름은 Mike, Sarah, Daniel 같은 흔한 가명, 주소는 "12 Maple Ave" 같은 지어낸 것.
- 이미 나온 단어(`w`)는 새 단어로 다시 넣지 않는다 (다시 섞는 건 대화 속에서만).
- 법·세금·수수료 숫자는 넣지 않는다(틀리면 현장에서 해가 된다). 시간·요일 같은 일상 숫자만.
- 문장은 짧게(한 문장 20단어 이하). 원어민 리얼터가 실제로 쓰는 말투.
- 새로 쓴 것은 모두 `src:"Claude 초안"`.

## 올리기 전 검사
`node check.js` 를 돌려 「OK」가 나와야만 커밋·푸시한다.
커밋 메시지: `Add lessons YYYY-MM-DD..YYYY-MM-DD` (하루면 `Add lesson YYYY-MM-DD: <주제>`)
