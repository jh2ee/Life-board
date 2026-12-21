# Life-board — 디자인·기능 세부 명세 (최신화 2026-12-22)

작성: 2026-12-22 (Asia/Seoul). 대상: `index.html` 단일 파일 웹앱.
근거: 레퍼런스 4개 중 프레임 확인 3개(`FRAME-EVIDENCE.md`), 서술 분석(`REFERENCE-ANALYSIS.md`), 비교 스크린샷(`screenshots/comparison.jpg`).
원칙: 문장·사진 자산 복사 금지. 색감·레이아웃·컴포넌트 문법만 충실히 따른다. 프레임 미확인 릴스2 색감은 주장하지 않는다.

---

## 1. 디자인 명세

### 1.1 디자인 언어 한 줄
라이트 크림 플래너 + 다크 브라운 사이드바 + 사진 콜라주 + 세리프 인사말 + 핑크/그린/오렌지/버건디 컬러 카드. 다크 대시보드 금지(폐기된 방향).

### 1.2 색상 토큰
| 토큰 | 값 | 용도 |
|---|---|---|
| --bg | #f1ede5 | 페이지 배경(웜 크림) |
| --card | #fffdf9 | 기본 카드 |
| --border | #e3dccf | 헤어라인 |
| --ink | #241a12 | 본문 |
| --muted | #7d6e5c | 보조 텍스트(대비 확보 위해 기존 #8a7d6d보다 진하게) |
| --brown | #211309 | 사이드바/primary 버튼 |
| --pale-blue | #d9e7f3 | 활성 내비 pill, 이벤트 블록 |
| --pink | #f0a6c0 | 스텝 바, 진행 셀 |
| --hot | #cf1f5f | 오늘 표시, 완료/CTA 강조, 마지막 바 |
| --green | #173d2a | Schedule 카드, 화살표 버튼 |
| --orange | #c85a1e | Calories 카드, Energy 링 |
| --burgundy | #6d1230 | Mobility 카드 |
| mint | #d7ecdd / #27573a | 이벤트·피드백 배경/글자 |
| amber | #f5e3c2 / #74531a | 이벤트 블록 |
| pink-soft | #f7dce7 / #7d2347 | 우선순위 행, 경고 피드백 |

규칙: 컬러 카드는 화면당 최대 4개(Schedule 그린, Next workout 사진, Calories 오렌지, Mobility 버건디). 나머지는 크림/화이트. 그라데이션은 컬러 카드 내부에서만.

### 1.3 타이포
- Display: Fraunces(세리프) — 인사말 h1, 날짜 숫자, 카드 내 큰 제목, 타이머, 비전 문장. 이탤릭은 이름/부제 강조에만.
- UI/숫자: Inter 400–800. 큰 숫자는 800, letter-spacing -.03em, tabular-nums.
- Eyebrow: 10.5px, 700, letter-spacing .2em, uppercase, muted.
- 스케일: h1 clamp(32,4.6vw,48) / 섹션 h2 32(모바일 27) + 세리프 부제 26 / 카드 제목 13·700 / 큰 숫자 38 / 본문 14 / 보조 11.5 / 태그 9.5 uppercase.
- 언어: UI 영어. 날짜 en-US 표기.

### 1.4 레이아웃 그리드
- 앱: flex. 사이드바 218px 고정(sticky, 100vh, 하단 카드 고정으로 빈 공간 제거) + 메인 max-width 1400, padding 18/26/110.
- Today: 콜라주 스트립(동일 크기 타일 5장, 겹침·회전·흰 테두리 3px·테이프 라벨) → 인사말 행 → grid-top 1fr:1fr(주간 미니 + 링) → grid-mid 1fr:1fr(우선순위 + 습관) → Training → grid-train 3열 동일 너비 → Journal 풀폭. PC(>1020px) 모든 2열 그리드는 1fr:1fr로 세로 이음선이 정렬되고, 3열은 repeat(3,1fr), 폼/통계/리포트/각도는 4열 고정, 시작 체크리스트는 5열 고정이다(auto-fit으로 마지막 행만 넓어지는 것 금지).
- 카드: radius 20, padding 18, 그림자 약하게 2단, 헤어라인 보더. 카드 1개념.
- 간격: 그리드 gap 16, 섹션 헤드 margin 26/14, 카드 내부 행 padding 10–13. 같은 행 카드는 높이 동일(stretch)하고 내부 콘텐츠가 flex로 남은 높이를 나눠 가져 카드 하단 빈 공간을 만들지 않는다(우선순위/습관 행 확장, 입력 행 하단 고정, 링 박스·요일 칸 전체 높이, 막대/셀 영역 확장, 루틴 박스 확장, 근육 막대 중앙 분산 + 인사이트 문장 하단 고정).

### 1.5 컴포넌트 상태 명세
- Primary 버튼(.btn): 브라운 배경, 크림 글자, radius 12, padding 10/16, 12.5px·700. hover 밝기+, active scale .98, focus-visible 2px hot 아웃라인 offset 2, disabled opacity .45.
- Hot 버튼: #cf1f5f 배경 흰 글자 — 카드당 최대 1개(완료/시작 액션).
- Light 버튼: 흰 배경 헤어라인.
- Chip: 흰 pill + 그림자, hover translateY(-1px). dark 칩은 브라운.
- 탭/세그먼트: 베이지 트랙 pill, 활성 흰(탭)/브라운(세그먼트) pill.
- 태그: 9.5px uppercase pill, 흰 배경 헤어라인 또는 카테고리 틴트.
- 체크 토글: 23px 원, 2px 잉크 보더, 완료 시 잉크 채움+흰 체크, 제목 취소선+muted. aria-pressed 필수.
- 스테퍼: 26px 원형 버튼(터치 영역은 패딩으로 36px 확보), 값 tabular.
- 입력: 흰 배경, radius 11–12, focus 보더 #c9b48d + 링. 라벨은 10.5px uppercase. 오류 시 토스트 + 입력 흔들림 없이 보더 hot.
- 삭제 버튼: muted ×, hover hot, aria-label 필수.
- 토스트: 하단 중앙 브라운 pill, 2.4초, 실행취소 액션 포함 가능.
- 빈 상태: 이탤릭 muted 문장 1줄 + 다음 행동 안내. 빈 카드 금지.

### 1.5b Glass 모드 (테마 옵션, 2026-12-22 lee 지시)
- 레퍼런스: clevr_ai frosted glass sidebar 릴스(2026-12-04) 실제 썸네일 프레임 확인 — 반투명 다크 플로팅 패널, backdrop blur, 상단/좌측 밝은 엣지 하이라이트, 빛나는 활성 pill, 배경 색이 비쳐 보이는 앰비언트 글로우. 라임/블랙 색은 복사하지 않고 Life-board 팔레트(크림/브라운/핑크)로 번역한다.
- 토글: 사이드바 Appearance > Glass mode 스위치 + 모바일 하단 내비 ✦ Glass 버튼. `aria-pressed` 동기화, 선택은 localStorage `life-board-glass`(`1`/`0`)에 저장돼 새로고침·재방문에도 유지된다. 기본값 ON(기존 glass 레이어 유지). `<head>` 인라인 스크립트가 첫 페인트 전에 `html.glass`를 적용해 깜빡임이 없다.
- ON: 페이지 배경에 핑크/pale-blue/앰버 앰비언트 글로우, 사이드바는 반투명 다크 브라운 frosted 패널(blur 18px+saturate, 밝은 엣지), 카드/칩/모바일 내비는 반투명 크림 glass(blur 14px, inset 하이라이트), 활성 내비는 핑크→hot 글로우 pill, hover 리프트+샤인 스윕+포인터 스포트라이트, 콜라주 float. 프로젝트 보드 레일/열/작업 카드/Copilot/capacity도 같은 frosted 처리.
- OFF: glass 레이어 전체 제거, §1.2 플랫 크림 토큰만 적용(활성 내비 pale-blue, 카드 불투명). 레이아웃·구성·기능은 두 모드 동일하다.
- `prefers-reduced-motion`에서는 샤인/리프트/float 비활성. blur 미지원 브라우저에서는 반투명 배경만으로 동작한다.

### 1.6 PC/모바일 배치 — iPhone 우선 반응형 (2026-12-22 lee: "모바일로 보면 너무 깨진다", "반응형으로 잘 만들어봐 아이폰부터")
- 설계 순서: iPhone 폭(320/360/375/390/393/430px)을 먼저 맞추고 넓힌다. 페이지 가로 스크롤 금지(`overflow-x:clip`); 내부 스크롤은 주간 시간 그리드 셸과 탭 행만 허용한다.
- ≤820px: 사이드바 숨김 → 하단 내비는 좌우 10px 풀폭 6열 그리드(320px에서도 Today/Plan/Health/Growth/Pose/✦Glass 전부 표시, safe-area 반영). 본문 패딩 12px, 카드 15–16px.
- 입력은 16px(iOS 포커스 자동 줌 방지), 버튼·칩·스테퍼 터치 타깃 44–48px. Quick add는 입력+버튼 세로 스택, add-row는 줄바꿈해 버튼이 잘리지 않고, form-grid는 2열 고정이다.
- Today: 콜라주 104px+테이프 중앙, 칩 균등 줄바꿈(가장자리 잘림 없음), 주간 미니는 가로 스크롤 없이 7일 전부 표시(축소 셀), Energy/Today 링 2개 나란히, Progress 셀 7열.
- 히트맵(Year/PR 활동)은 카드 폭에 맞춰 셀이 축소돼 오른쪽이 잘리지 않는다. 통계/리포트/각도 박스는 2열.
- Health: 운동 카탈로그 모바일 2열(검색 풀폭, 필터 2열, Add/Form/♥ 한 줄), 근육 맵은 지도 위·바 아래 세로 배치, 세트 행은 44px 입력 유지.
- Plan: 시간 그리드는 42px 거터+78px×7일 내부 스크롤+스냅, 동기화 서버 URL/비밀번호 풀폭. Kanbo는 레일 내비 3열, 프로젝트 카드 가로 스와이프, 지표 2열+Invite 풀폭(아바타 숨김), 탭 스와이프, 세그먼트+New task 한 줄, Copilot 오브 92px, 보드 1열.
- Growth: 동기화 패킷/자동 동기화/Device check/Vision에 실제 스택 레이아웃 적용(이전에는 스타일 없어 텍스트가 붙어 보였다). Device check는 2열 타일.
- Pose: 업로드/재생/리셋 버튼이 잘리지 않게 줄바꿈, 스테이지 4/5.
- 검증: 320/360/375/390/393/430px × 5개 뷰 헤드리스 렌더에서 document 너비=뷰포트 너비, 의도한 내부 스크롤(시간 그리드·탭 행) 외 뷰포트 밖 요소 0. 스크린샷은 렌더 이미지이며 lee 실기기 확인을 대체하지 않는다.
- ≤1020px: grid-train 2열, Plan 보드 4열(PC 규칙 유지).

### 1.7 화면별 구성
- Today: §1.4 순서 고정. 링 2개(Energy 오렌지, Today done 핑크), 우선순위 핑크/그레이 교차 행, 습관 정량 바.
- Plan: 세리프 h1, 추가 폼 카드, 7열 보드(오늘 hot 보더), 이벤트 틴트 블록, 주 이동 버튼.
- Health: Training/Fueling/Body/Readiness/Goals 카드. 각 점수 아래 해석 문장 1줄.
- Growth: Challenges, Big goal→Tiny actions, Weekly reset 통계, Timer, Year 히트맵, Vision 보드.
- Pose: 다크 브라운 스테이지, 각도 박스 4개, 피드백 배너(mint/warn), 개인정보 문구.

---

## 2. 기능 명세

### 2.1 공통
- 저장: localStorage 단일 키 `lee-health-studio-v2`, 스키마 버전 필드, 손상 시 시드로 복구하되 토스트 고지.
- 내보내기/가져오기: JSON 다운로드·파일 가져오기(스키마 검증, 실패 시 기존 데이터 유지). 전체 초기화는 확인 후.
- 날짜: 로컬 타임존 기준 ISO(YYYY-MM-DD). 주 시작 월요일.
- 삭제는 실행취소 토스트 5초 제공(우선순위/계획/로그/습관/챌린지).
- 모든 수치 입력 범위 검증, 범위 밖이면 저장하지 않고 사유 토스트.
- 의료 진단 표현 금지. Readiness/자세는 개인 기록 기반 힌트임을 명시.

### 2.2 Today
- 인사말: 시간대별 Good morning/afternoon/evening + 모멘텀 문장(완료율 구간별).
- 주간 미니: 이번 주 7일 + 계획 이벤트 최대 3개/일, 오늘 강조, 클릭 시 Plan 이동.
- Energy: 1–10 스테퍼, Readiness 기록(수면·피로) 있으면 자동 산출값 제안 표시.
- Today done 링: (완료 우선순위 + 습관 달성률 평균) 가중.
- 우선순위: 추가/토글/삭제/태그, 최대 표시 무제한, 완료 하단 정렬 옵션 없이 순서 유지.
- 습관: 정량(n/target·단위) 스테퍼, 바, 추가/삭제, 연속일(streak) 표시.
- Training 요약: 걸음 7일 바(오늘 hot), Schedule 다음 4개 계획, Next workout(가장 가까운 Workout 계획), Calories(오늘 식단 합/목표, 매크로 4칸), Mobility 부위별 분 +5 버튼, Progress 셀(주간/일간 토글).
- Journal: 오늘 노트 저장, 최근 기록일 수 표시, 자동 저장 아님(명시 저장).

### 2.3 Plan
- 주 이동(이전/이번/다음), 요일·시간·종류·제목 추가, 이벤트 삭제·완료 토글, 종류별 틴트.
- Today 주간 미니/Schedule/Next workout과 동일 데이터 공유.

### 2.4 Health log
- Training: 종목·분·강도·날짜 로그, 주간 횟수/분 합계, 삭제.
- Fueling: 식사명·kcal·탄단지·물 로그, 오늘 합계와 목표 대비, 삭제.
- Body: 체중·체지방·날짜, 캔버스 라인 차트(축·최소/최대 라벨), 7일 평균·시작 대비 증감, 삭제.
- Readiness: 수면 시간·피로 1–10·날짜, 점수 산출식 공개(수면 60% + 피로 역산 40%), 해석 문장.
- Goals: 체중 목표·주간 운동·일일 kcal 저장, 진행 바 3종.

### 2.5 Habits (Today 내장 + Growth 연동)
- 습관 정의: 이름·목표·단위·색. 일별 기록 맵. streak는 목표 달성 연속일.

### 2.6 Pose Check
- 영상 업로드 → 브라우저 내 MediaPipe Pose Landmarker(CDN, 최초 1회 모델 다운로드 고지), 서버 업로드 없음.
- 스켈레톤 오버레이, 무릎/고관절/팔꿈치 각도, 종목(스쿼트/푸시업/데드리프트)별 피드백 문장, 반복 추정(각도 임계 히스테리시스).
- 세션 저장: 날짜·종목·반복·최소 각도 기록, 목록 표시·삭제.
- 예외: 모델 로드 실패/랜드마크 미검출 시 사유와 촬영 가이드(전신·측면·조명) 표시. 재생/일시정지/리셋.

### 2.7 Growth
- Challenges: 이름·목표일, 진행 +1/−1, 진행률 바, 완료 상태.
- Big goal → Tiny actions 체크리스트, 완료율.
- Weekly reset: 이번 주 운동 횟수·분, 평균 체중 변화, 습관 달성률, 수면 평균 + 회고 문장.
- Timer: 25분 집중/90초 휴식/2분 리셋 프리셋, 시작/일시정지/리셋, 완료 토스트.
- Year: 연간 히트맵(활동일 강도), 기록일 수.
- Vision: 정체성 문장 + 로컬 사진 추가/삭제(용량 초과 시 고지).

### 2.8 데이터 모델 (요약)
```json
{ "v":2, "energy":7, "priorities":[], "habits":[], "habitLog":{},
  "plan":[], "workouts":[], "meals":[], "body":[], "sleep":[],
  "steps":{}, "mobility":{}, "journal":{}, "goals":{},
  "challenges":[], "bigGoal":"", "tiny":[], "vision":[], "poseSessions":[] }
```
마이그레이션: v1 키 존재 시 읽어 v2로 변환, 원본 보존.

### 2.9 검증 기준
- JS 문법, ID 중복/누락 0, 로컬 서버 200.
- 헤드리스 스크린샷 PC(1440)/모바일(390) — 가로 넘침 0, 레퍼런스 비교 이미지 갱신.
- 핵심 흐름 수동 테스트: 우선순위 추가→링 변화, 계획 추가→Today 반영, 식단→Calories 반영, 체중→차트, 내보내기→가져오기 왕복.
- 미확인으로 남길 것: 실기기, 실제 운동 영상 자세 정확도.

---

## 3. 고도화 명세 v3 (2026-12-22)

하이브리드 정원안은 폐기됐다. 넣지 않는다. 기존 크림 플래너 디자인 언어(§1)를 유지한다.

### 3.1 Apple Health 연동
- 차단 조건: 웹앱은 HealthKit에 직접 접근할 수 없다(네이티브 iOS 앱 + HealthKit 권한 필요). 계정 연결·서버 수집은 하지 않는다.
- 로컬 구현: iPhone 건강 앱에서 내보낸 `export.xml`(또는 압축 해제본)을 사용자가 직접 선택하면 브라우저 안에서만 파싱한다. 파일은 업로드하지 않는다.
- 가져오기 항목: 걸음수(StepCount, 일별 합산), 체중(BodyMass), 체지방(BodyFatPercentage), 수면(SleepAnalysis, InBed/Asleep 구간 일별 합산), 운동(Workout, 종류·분).
- 정책: 미리보기로 건수·기간을 먼저 보여주고, 사용자가 확정해야 반영한다. 같은 날짜 체중/수면은 가져온 값으로 교체, 걸음은 일별 합산값으로 교체, 운동은 날짜+종류+분 중복이면 건너뛴다. 출처를 `source:'apple-health'`로 남긴다.
- 향후 네이티브 전환 시: HealthKit 읽기 권한(걸음·체중·수면·운동)만 요청, 쓰기 권한 없음, 기기 내 저장 원칙 유지.

### 3.2 식단 사진 기록
- 식사 로그에 사진 1장 첨부 가능. 선택 즉시 캔버스로 최대 800px·JPEG 품질 0.72로 축소해 dataURL로 localStorage에 저장한다(원본 보관 안 함, 업로드 없음).
- 목록에는 44px 썸네일, 클릭 시 크게 보기(새 탭 아님, 오버레이). 사진 삭제는 식사 삭제와 동일하게 실행취소 대상.
- 용량: 저장 실패(quota) 시 사진 없이 식사만 저장하고 사유를 토스트로 고지한다. 사진 포함 내보내기 JSON 용량이 커질 수 있음을 명시한다.
- 자동 영양 추정(사진→kcal)은 하지 않는다. 추정 오류를 기록으로 확정하지 않기 위함이며, 수동 입력값만 저장한다.

### 3.3 자세 분석 고도화
- 좌우 비대칭: 양쪽 무릎·고관절·팔꿈치 각도를 모두 계산해 차이(°)를 표시한다. 12° 초과면 주의 문구, 단 측면 촬영에서는 반대쪽 가시성이 낮아 오차가 큼을 함께 표시한다.
- 템포: 반복별 하강/상승 구간 시간을 추정해 평균 템포(초/회)와 가장 빠른 반복을 세션 리포트에 남긴다.
- 깊이 일관성: 반복별 최소 각도의 표준편차를 계산해 일관성 등급(안정/보통/들쭉날쭉)으로 표시한다. 의료 판정 표현 금지.
- 세션 리포트: 날짜·종목·반복·최소 각도·평균 템포·비대칭 최대값·일관성을 저장하고, 직전 동일 종목 세션과 비교 문장 1줄을 제공한다.
- 바벨 궤적·3D 각도는 단일 카메라 한계로 범위 밖. 명시한다.

### 3.4 기기 간 동기화
- 차단 조건: 계정·서버가 없으므로 자동 클라우드 동기화는 하지 않는다. 개인정보를 제3자 서버에 올리는 설계는 lee 승인 전 금지.
- 로컬 구현: 동기화 패킷(JSON) 내보내기/가져오기. 패킷에는 기기 ID, 내보낸 시각, 스키마 버전, 전체 데이터가 들어간다.
- 병합 규칙: ID가 있는 로그(운동/식단/체중/수면/계획/습관/챌린지/자세 세션)는 합집합으로 병합하고, 같은 ID는 `updatedAt`이 늦은 쪽을 택한다(없으면 가져온 쪽 유지). 날짜 키 맵(걸음/저널/습관 기록)은 키 단위 병합, 충돌 시 가져온 쪽 우선이되 미리보기에서 충돌 건수를 보여준다. 목표·에너지 같은 단일값은 가져온 쪽으로 교체하되 미리보기에 표시한다.
- 향후: 종단간 암호화 + lee 소유 저장소(WebDAV/iCloud 파일 등) 방식만 검토한다. 서버 운영·계정 시스템은 별도 결정 사항.

### 3.5 주간 리포트
- 최근 7일(오늘 포함) 기준 자동 생성: 운동 횟수·분, 평균 걸음, 식단 기록일·평균 kcal·단백질, 체중 변화(기간 내 처음↔마지막), 수면 평균, 습관 달성률, 자세 세션 수.
- 지난주 같은 기간과 비교해 증감 화살표와 한 줄 해석을 제공한다. 데이터가 없는 항목은 '기록 없음'으로 표시하고 추정하지 않는다.
- 마크다운으로 복사/다운로드 가능. 의료 진단·처방 표현 금지, 개인 기록 요약임을 명시.

### 3.6 Git 공개 준비
- `.gitignore`를 먼저 작성한다: `.env*`(예외 `.env.example`), 키/토큰 패턴, `node_modules`, 개인 데이터 내보내기(`health-studio-*.json`, `export.xml`), 스크린샷 원본 중 개인 사진, `archive-old/`는 포함 여부를 명시한다.
- 저장소에 넣을 것: `index.html`, `SPEC.md`, `README.md`, `manifest.webmanifest`, `sw.js`, `assets/`(생성 자산), `FRAME-EVIDENCE.md`, `REFERENCE-ANALYSIS.md`.
- 넣지 않을 것: 레퍼런스 릴스 프레임 원본(`reference-frames/`)은 타인 콘텐츠이므로 공개 저장소 제외를 기본값으로 한다. 개인 기록·사진·토큰 절대 금지.
- 공개/비공개와 저장소 이름은 lee 결정 후 업로드한다. 임의 공개 업로드 금지.

---

## 4. Life-board 페이즈 실행 기록 (2026-12-22, 단독 진행)

목표·설계·성공 기준·범위는 `PRODUCT.md`가 원본이다. 하이브리드 정원안은 폐기 상태 유지.
- Phase 1 Foundation: PRODUCT.md 수립, PWA 메타데이터를 폐기된 다크 FORM에서 Life-board 크림/브라운으로 정정, `icon.svg`, 서비스워커 캐시 `life-board-v4`, `tests/smoke.mjs` 하네스.
- Phase 2 Data trust: 사이드바에 기록 수·저장 용량·마지막 백업·7일 경과 경고 표시. JSON/동기화 패킷 내보내기 시 백업 시각을 본 데이터와 분리 저장.
- Phase 3 Daily use: Today 시작 체크리스트(목표/운동/식단/습관/백업, 완료·닫기 시 숨김), Growth 전역 검색(우선순위·계획·운동·식단·저널·챌린지), 키보드 1–5 화면 이동·`/` 검색, skip link, aria-current, reduced-motion.
- Phase 4 Release: README/CHANGELOG 정리, 비밀값·개인 데이터 스캔, GitHub 푸시, 단일 파일 복사본 갱신.
- 검증: `node tests/smoke.mjs` 전 항목 통과, 로컬 서버 index/manifest/sw HTTP 200.
- 자체 비판으로 고친 것: 체크리스트 5초 재렌더가 포커스를 뺏을 수 있어 상태 서명이 바뀔 때만 다시 그림.
- 미확인: lee 실기기 화면, 실제 운동 영상 자세 정확도, 실제 Apple Health 파일, GitHub Pages 배포 여부(lee 결정).

- Phase 5 Effects: 레퍼런스 릴스(code.xr Dashboard V22)의 글래스모피즘·파란 글로우·광택 pill 내비 느낌을 자체 CSS/JS로 구현. 카드 포인터 스포트라이트, 샤인 스윕, 활성 내비 블루 글로우, 모바일 내비 블러. reduced-motion 존중, hover는 fine pointer만, 모바일은 그림자 축소·플로팅 애니메이션 끔.


### 3.7 Strength studio (openGym 기능군 + 원본 근육 패스)
- 레퍼런스 릴스의 openGym 기능군(루틴·가이드 운동·세트/슈퍼세트/워밍업·근육 히트맵·PR·활동 히트맵)을 Life-board 디자인 언어(크림 카드·브라운/핑크/그린 토큰·Fraunces 제목)로 구현한다. 디자인 일관성은 레이아웃·색만 해당하고 기능·운동 에셋은 openGym 원본 수준을 유지한다(lee 확정).
- 루틴: 기본 루틴 3종(Pull + chest / Lower strength / Push + arms), 시작·삭제(실행취소), 빈 세션에서 만든 구성을 새 루틴으로 저장.
- 가이드 운동: 종목 추가(직접 입력·빠른 추가 칩), 근육 부위, 슈퍼세트 그룹(A/B/C, 같은 문자끼리 묶음 표시), 워밍업/본세트 추가·삭제, kg·reps 인라인 수정, 세트 완료 체크 시 90초 휴식 타이머 자동 시작(60/90/180초 수동 선택 가능), 세션 취소·완료 저장.
- 볼륨/PR: 본세트 완료분만 볼륨(kg×reps)과 PR에 반영하고 워밍업은 제외한다. PR은 종목별 최대 kg×reps, 추정 1RM(Epley), 날짜를 표시하며 완료 시 새 PR을 토스트로 알린다.
- 근육 히트맵: 최근 7/28일 부위별 본세트 볼륨·세트 수를 전면/후면 SVG와 막대로 표시한다. 진행 중 세션의 완료 세트도 포함한다.
- 활동 히트맵: 최근 12주 일별 근력 볼륨 강도. 완료 세션은 기존 Workout 로그·주간 리포트(Strength volume)·전역 검색·동기화 패킷 병합(routines/strengthSessions)에도 반영한다.
- 데이터: `routines`, `strengthSessions`, `activeStrength`를 기존 localStorage 스키마에 추가하고, 기존 사용자는 기본 루틴만 마이그레이션받는다. 서버·계정 없음.

### 3.8 openGym 연결 방식 (2026-12-22 lee 지시로 명시)
연결 방식: openGym 서버/계정/API와 연결하지 않는다. Life-board는 단일 HTML + localStorage 앱으로 독립 동작하고, openGym은 기능 구성의 레퍼런스로만 사용했다. 데이터 흐름은 Life-board 내부에서만 돈다: 루틴 시작 → 가이드 세션(activeStrength) → 세트 완료 체크 → 완료 시 strengthSessions 저장 + Workout 로그/주간 리포트/전역 검색/동기화 패킷에 반영. 외부로 나가는 데이터는 없다.

가져온 것:
- 기능 구성: 루틴(기본 3종·저장·삭제), 가이드 운동(종목 추가·빠른 추가, 슈퍼세트 그룹, 워밍업/본세트, kg·reps 인라인 수정, 세트 완료 시 휴식 타이머), 근육 맵 3모드(Volume/Recovering/Untrained + 7/28일), PR(종목별 최대·추정 1RM·새 PR 알림), 12주 활동 히트맵, 워밍업 볼륨/PR 제외
- 원본 소스/에셋(2026-12-22 lee 승인): openGym `frontend/src/lib/body-paths.js` 원본을 `vendor/opengym/body-paths.js`에 그대로 복사하고 단일 파일 빌드를 위해 `index.html`에도 임베드했다. 남성/여성 × 전면/후면 4뷰 원본 패스를 Life-board 9개 근육 그룹(Chest/Back/Shoulders/Arms/Core/Quads/Glutes/Hamstrings/Calves)에 매핑해 색만 Life-board 팔레트로 칠한다. 머리·손·발 등 비근육 부위는 실루엣으로만 그린다. 남/여 토글 선택은 `bodyFigure`로 localStorage에 저장한다.
- 디자인 일관성의 범위(lee 확정): 레이아웃·색만 Life-board 디자인(크림 카드·브라운/핑크/그린 토큰·Fraunces 제목)을 따르고, 기능 자체와 운동 에셋은 openGym 원본을 유지한다.

라이선스 결정 (2026-12-22 lee 확정):
- lee 지시: "openGym 코드 복사해 써도 된다. 우리도 오픈할 것이다." AGPL 의무를 수용하고 Life-board 라이선스를 **GNU AGPL v3.0**으로 맞춘다. 저장소 루트 `LICENSE`에 AGPL 전문, `NOTICE.md`에 openGym/MuscleMap 고지를 둔다. 저장소: https://github.com/DuarteSantos8/openGym (확인 커밋 1160bc0, body-paths blob 7c9853a)
- 근육 도형 원본은 MuscleMap(Melih Colpan) MIT 파생이라 MIT 고지를 `NOTICE.md`에 전문 포함했다.
- 운동 사진·애니메이션: Gym visual(© Aliaksandr Makatserchyk) 전용 라이선스는 AGPL과 별개로 독립 앱 재사용이 금지돼 있어 **가져오지 않는다**(lee 지시). 종목 시각 요소는 근육 맵과 빠른 추가 칩으로 대체한다.

### 3.9 PC 그리드 균일화 (2026-12-22)
- 문제: grid-top 1.55:1과 grid-mid 1:1의 이음선 불일치, Strength 1:1.25, auto-fit 마지막 행 확장, 행 높이 차이로 생긴 카드 하단 빈 공간, 유리 효과 레이어가 Schedule/Calories/Mobility 컬러 카드 배경을 덮어 흰 글자가 씻기던 문제.
- 해결: §1.4 규칙대로 열 너비 균일화 + 카드 내부 flex 분산 + 컬러 카드 배경 재선언. 검증은 실제 렌더링 스크린샷과 카드 너비 측정값으로 한다(1440px에서 2열 577px×2, 3열 379px×3, 체크리스트 220px×5, 콜라주 246px×5).

### 3.10 Exercise catalogue + original animated form guides (2026-12-22)
- openGym 대비 빠졌던 종목 카탈로그를 추가한다: 41개 종목, 검색, 근육/장비 필터, 이름·근육·난이도·즐겨찾기 정렬, 즐겨찾기 저장(`favoriteExercises`), 카탈로그에서 가이드 세션으로 바로 추가.
- 각 종목은 주동근·보조근·장비·난이도·템포·자세 큐 3개·주의점·시작 세트·진행법을 가진다. 상세 패널에서 큰 애니메이션과 함께 본다.
- 운동 GIF 수준의 시각 요소는 Gym visual 원본을 복사하지 않고 Life-board 자체 제작 SVG 애니메이션으로 제공한다. 패턴별(squat/hinge/press/overhead/pulldown/row/fly/raise/curl/extension/thrust/lunge/calf/core/carry) 관절 좌표를 SMIL로 보간하고 장비(바벨/케이블/머신/덤벨)를 함께 그린다. `prefers-reduced-motion`에서는 애니메이션을 끈다.
- 라이선스: 자체 제작 에셋이므로 AGPL-3.0 프로젝트에 포함 가능. Gym visual 미디어는 계속 제외한다.
- PC 카탈로그 4열, 태블릿 3열, 모바일 2열→1열. 카드 너비 균일, 가로 넘침 0을 스크린샷으로 검증한다.

### 3.11 Sync packet v4 (서버 동기화 차단 조건 유지)
- 자동 서버 동기화는 계정·서버·암호화 결정 전에는 켜지 않는다. 개인정보를 제3자 서버에 올리지 않는다.
- 가능한 범위 고도화: 패킷 v4에 체크섬(FNV-1a)과 레코드 수 요약을 넣고, 가져오기 전 체크섬을 검증한다. 파일뿐 아니라 클립보드 복사/붙여넣기 가져오기를 지원한다.
- 병합 대상에 `customExercises`와 `favoriteExercises`(합집합)를 추가하고, 미리보기에 신규/갱신/즐겨찾기/날짜 충돌 건수를 표시한다. 마지막 병합 시각을 기기에 남긴다.
- 향후 서버 동기화 조건: lee 소유 저장소 또는 종단간 암호화, 계정 복구 정책, 충돌 해결 규칙 확정 후에만 검토한다.

### 3.12 남은 개발: 실기기·사진·자동 동기화·Pages (2026-12-22)
- 실기기 확인 가능한 범위: Growth의 Device check가 뷰포트/DPR, 모바일·데스크톱 레이아웃, 터치 포인트, standalone/PWA 모드, 온라인 상태, 서비스워커 오프라인 셸, 저장 공간 사용량/한도, 카메라 API, 가로 넘침, 보안 컨텍스트를 실제 기기에서 측정한다. `beforeinstallprompt`가 오면 Install app 버튼을 노출하고, iOS Safari는 공유 → 홈 화면에 추가 안내를 표시한다. PNG 아이콘 192/512와 apple-touch-icon을 추가했다. lee 실기기 최종 확인은 여전히 필요하며, 헤드리스 검증으로 대체했다고 주장하지 않는다.
- 개인 사진 교체 구조: Today 콜라주 타일 5장을 각각 탭/Enter/Space로 교체할 수 있다. 사진은 최대 900px JPEG로 축소해 `S.collagePhotos[5]`에 기기 내 저장하고, Growth Vision board에서 전체 초기화할 수 있다. 동기화 패킷/JSON 내보내기에도 포함되므로 백업 파일 용량이 커질 수 있다. 개인 사진을 저장소에 커밋하지 않는다.
- 자동 서버 동기화 가능한 범위: lee 소유 HTTPS 엔드포인트(WebDAV 등 GET/PUT 허용, CORS 허용)에 한해 자동 동기화를 구현했다. 업로드 전 브라우저에서 PBKDF2-SHA256(210,000회)+AES-GCM으로 동기화 패킷을 암호화한다. 엔드포인트 비밀번호와 암호화 패스프레이즈는 sessionStorage에만 보관해 탭을 닫으면 사라지고, URL/활성 여부만 localStorage에 남는다. 자동 푸시는 탭이 열려 있고 자격이 세션에 있을 때 5분 간격이다. 평문 업로드 경로는 없다. 서버 계정 생성, 제3자 클라우드 선택, CORS 서버 운영은 lee 결정/소유 인프라가 필요해 범위 밖이다.
- GitHub Pages: 저장소는 현재 private이다. GitHub 공식 문서 기준 private 저장소에서 Pages를 게시하려면 개인 계정은 GitHub Pro 이상이 필요하고, 그래도 게시된 사이트는 기본적으로 인터넷에 공개된다(사이트 자체 비공개는 Enterprise Cloud 조직 기능). 현재 토큰은 Pages API 접근 권한이 없어(403) 이 환경에서 활성화/상태 조회를 할 수 없다. `.nojekyll`과 루트 `index.html` 구조는 Pages 게시 준비 상태이며, 활성화는 lee가 플랜 확인 후 Settings → Pages에서 main/root를 선택하거나 Pages 권한 토큰을 제공해야 한다. 상세는 `DEPLOY.md`.


### 3.13 빈 상태·빠른 추가·주간 시간 그리드·캘린더 연동 (2026-12-22 lee 피드백)
- 초기 더미 제거: 첫 실행과 Reset은 `emptyState()`로 시작한다. 에너지·걸음·목표·습관·우선순위·일정·운동·식단·체중·수면·루틴·챌린지·진행 히트맵에 가짜 기록/의사 난수 활동을 넣지 않는다. 기존 localStorage 사용자 데이터는 삭제·교체하지 않고 `normalizeState()`로 누락 필드만 채운다. 스타터 루틴 3종과 추천 습관 3종은 명시적 opt-in 버튼으로만 추가된다.
- 빠른 추가: Today Quick add 한 줄 입력이 `18:30 Upper body`, `tomorrow 07:00 Easy run`, `meal Chicken bowl 640`, `priority ...`, `workout ... 45min`, `steps 8200`, `body 72.4`, `sleep 7.5`를 해석하고 `;`로 여러 건을 한 번에 추가한다. 원탭 칩, 최근 운동/식단/일정 반복, Enter 제출, 추가 후 입력칸 유지·재포커스를 제공한다. 플래너 기본값은 오늘/다음 정시/제목 기반 유형 추론/60분이며 내일 추가와 주간 ×4 반복을 지원한다.
- 주간 시간 그리드(기능만 애플/구글 캘린더식, 디자인은 Life-board 유지): 시간 거터+7일 열, 오늘 열·현재 시각선, 일정 블록의 시작/길이 비례 배치, 겹침 레인, Pointer Events 기반 마우스·터치 드래그 이동(15분 스냅, 고스트, 드롭 하이라이트, 실행 취소), 하단 가장자리 드래그 길이 조절, 템플릿 칩 드래그로 생성/탭으로 폼 채우기, 빈 슬롯 탭으로 날짜·시간 채우기, 포커스 블록 화살표 이동·Enter 완료·Delete 삭제. 모바일은 시간 거터 고정 + 가로 스크롤이다.
- 캘린더 연동 가능한 범위: 전체 일정 `.ics` 내보내기(Apple/Google Calendar 가져오기용), `.ics` 가져오기(중복 제외), 일정 블록별 Google Calendar 추가 링크(GCal ↗). 계정 자동 동기화 차단 조건: Google은 OAuth 클라이언트+토큰 보관 서버, Apple은 CalDAV 자격/앱 암호와 서버 중계가 필요해 정적 단일 HTML·무서버 구조에서는 안전하게 구현할 수 없다. 가짜 연동을 만들지 않으며, lee가 OAuth/CalDAV 서버 운영을 승인하면 별도 단계로 진행한다.

### 3.14 프로젝트 계획: Kanbo 레퍼런스 구성 재구현 (2026-12-22 lee 피드백)
- 레퍼런스: buildindex.dev Kanbo 릴스(2026-12-18) 실제 프레임을 확대 분석했다. 이전 구현은 폼+4열만 있어 구성이 다르다는 lee 피드백으로 전체를 다시 만들었다. 문장·코드·이미지는 복사하지 않고 구성/배치/버튼 위치를 Life-board 데이터로 재현했다.
- 구성(왼쪽→오른쪽, 위→아래): 내부 프로젝트 레일(검색, My tasks/Activity/Starred 카운트, PROJECTS +, 프로젝트별 색 점·완료율·진행바·open 수, 하단 "This week wraps" 카드) → 메인 헤더(브레드크럼+On track/At risk 칩, 큰 프로젝트 제목, Sprint progress 링+pts, Days left+요일 점, 아바타, Invite 버튼) → 탭 행(Board/Timeline/Team/Inbox+연체 배지, 오른쪽 All/Mine/Bugs 세그먼트++ New task) → 히어로 행(Copilot 패널: 점묘 오브, Planning 칩, 프롬프트 입력+↵ 버튼, "Read N backlog items" 칩 / capacity 게이지+Apply plan) → 4열(열 헤더 아이콘·카운트 pill·+/···, Done은 Fan out pill).
- 카드: 태그 칩 2개+LB-ID, 제목, 6칸 세그먼트 진행바+분수, 날짜 칩(Today/Tomorrow/Overdue), 시간, 아바타, ‹ › 이동·삭제. In progress 첫 카드는 hot 테두리+"You are editing" 태그. Done 카드는 겹친 스택 그림자, 열 하단에 Shipped this week 막대 차트.
- 디자인 일관성(2026-12-22 lee 피드백): 구성은 유지하고 색/폰트/카드/버튼은 §1.2–1.5 토큰만 쓴다. 레일 크림(#faf6ec)+헤어라인, 브랜드 마크는 로고와 같은 핑크 그라데이션, 프로젝트 제목·Copilot·wrap 제목은 Fraunces 600, 본문 Inter 400–800(850/900 금지). Invite/New task/프롬프트 버튼은 .btn 문법(브라운, radius 12), 세그먼트는 베이지 트랙+흰 활성 pill, 검색/입력 radius 12. Copilot은 pink-soft→크림→pale-blue, capacity는 Mobility 버건디 카드 문법(핑크 게이지), 4열은 pink-soft/pale-blue/amber/mint 틴트, 작업 카드는 --card+헤어라인+radius 16+소프트 섀도, 태그는 pink-soft/amber, 프로젝트 색 점은 hot/그린/오렌지/버건디/앰버/네이비. 보라·라벤더·검은 pill·네오브루탈 그림자는 쓰지 않는다. Glass 모드에서는 레일/열/카드가 §1.5b frosted 처리된다.
- 기능 연결: 레일 프로젝트 클릭=필터(재클릭=전체), 검색=카드 필터, 탭 전환(Board/Timeline=로드맵/Team=워크로드/Inbox=연체+백로그 목록에서 Start), Bugs=태그 필터, + New task/열 +=컴포저 열기(해당 열에 추가), Copilot 프롬프트=백로그 빠른 추가, Read backlog=Inbox 열기, Apply plan=용량 안에서 백로그를 In progress로 이동, Invite=보드 링크 복사, Fan out=Done 부채꼴. 드래그앤드롭 열 이동 유지.
- 섹션 위치 수정(2026-12-22 lee 피드백): Apple Health import와 Device sync packet이 어떤 `.view`에도 속하지 않아 모든 메뉴 아래 푸터처럼 떠 있던 것을, Apple Health import는 Health log 메뉴 안으로, Device sync packet(+암호화 자동 동기화)은 Growth 메뉴의 Device check 위로 이동했다. 다른 메뉴에서는 보이지 않는다.
- 데이터: `S.projects[]`, `S.projectTasks[]`, `S.projectFilter`. 초기 더미 없음(빈 상태). 동기화 패킷 병합·전역 검색에 포함. 외부 전송 없음.

### 3.15 동기화 서버: 구글/애플 캘린더 계정 연동 (2026-12-22 lee 지시, 무료 조건)
- 구성: `server/worker.mjs` Cloudflare Workers 무료 플랜(일 10만 요청) + D1 무료 플랜 + 무료 cron. 유료 플랜·카드 불필요. 배포 절차는 `server/README.md`.
- 인증: 단일 운영자. `APP_PASSWORD` 확인 후 HMAC 서명 HttpOnly 세션 쿠키(30일). `/api/login`·`/health` 외 전 라우트 세션 필수.
- 토큰 보관: Google refresh token과 Apple 앱 암호는 `TOKEN_ENCRYPTION_KEY`(Worker secret)로 AES-GCM 암호화해 D1에 저장. 평문 저장·로그 금지. 비밀값은 `wrangler secret`/`.dev.vars`(git 제외)에만 둔다.
- Google: OAuth 2.0 authorization code + offline refresh, scope는 `calendar.events`만. 동기화는 저장된 event id 기준 upsert, `lifeboardId` 확장 속성으로 식별.
- Apple: CalDAV PUT(UID `lifeboard-<id>`)으로 일정 반영. 앱 전용 암호 사용, 기본 Apple ID 암호 금지.
- 프론트: Plan 화면에서 서버 URL+비밀번호로 연결하고 Sync now로 `S.plan`을 전송. 브라우저는 캘린더 자격을 보유하지 않는다.
- lee 승인 분리 지점: Cloudflare 계정 로그인·배포, Google OAuth 클라이언트 생성과 동의, Apple 앱 암호 발급은 lee가 직접 수행한다. 그 전까지 서버는 코드·테스트까지만 준비 상태이며 실제 계정 연결은 하지 않는다.
- 검증: `node server/test.mjs`(Google/CalDAV 목킹, 암호화 저장·인증 게이트·양쪽 푸시·연결 해제).
