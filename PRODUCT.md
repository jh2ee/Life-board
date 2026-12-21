# Life-board — 목표·설계·페이즈 계획

작성: 2026-12-22. 운영: lee 지시에 따라 뮤즈뇽 단독 진행(dot 협업 없음).
저장소: https://github.com/jh2ee/Life-board

## 1. 제품 목표
운동·식단·체중·수면·습관·계획·자세를 한 화면 흐름에서 기록하고, 매일 다시 열고 싶게 만드는 개인용 라이프 보드.
핵심 약속: **기록은 빠르게, 변화는 한눈에, 데이터는 내 기기에.**

## 2. 사용자
- 1차: lee 본인. PC와 휴대전화를 오가며 운동/식단/체중을 기록한다.
- 2차: 같은 방식의 자기 기록을 원하는 개인 사용자(공개 저장소 방문자).
- 의료 진단·처방을 원하는 사용자는 대상이 아니다.

## 3. 성공 기준
| 기준 | 측정 |
|---|---|
| 매일 열기 쉬움 | Today 첫 화면에서 오늘 할 일·에너지·습관·운동 요약을 스크롤 없이 파악 |
| 기록 속도 | 우선순위/습관/운동/식단 추가가 각 3탭 이내 |
| 데이터 신뢰 | 백업 상태·저장 용량·기록 수를 앱 안에서 확인 가능, 가져오기 실패 시 기존 데이터 무손상 |
| 반응형 | 390px 모바일 가로 넘침 0, PC 균일 그리드(2열 1:1·3열 동일 너비, 카드 하단 빈 공간 없음) |
| 프라이버시 | 계정·서버·업로드 없음. 영상·사진·건강 파일은 기기 안에서만 처리 |
| 유지보수 | 단일 HTML + 명세/변경 로그/스모크 테스트로 회귀 확인 가능 |

## 4. 범위 / 비범위
범위: Today, Plan, Health log(Strength studio 포함), Growth, Pose check, Apple Health 파일 가져오기, 식단 사진, 동기화 패킷, 주간 리포트, PWA 설치/오프라인 셸.
비범위: 하이브리드 정원안(폐기), 의료 진단·영양 자동 추정, 계정/클라우드 자동 동기화, 소셜/랭킹, 결제.
차단 조건: HealthKit 직접 연동은 네이티브 iOS 앱 필요. 자동 동기화는 lee 소유 저장소 결정 전 금지.

## 5. 정보구조
- Today: 인사말 → 시작 체크리스트(미완료 시) → 주간 미니/링 → 우선순위/습관 → Training 요약 → Journal
- Plan: 주간 시간 그리드, 블록 드래그 이동/길이 조절(마우스·터치), 빠른 입력·반복 추가, .ics 내보내기/가져오기·Google Calendar 링크 (계정 동기화는 OAuth/CalDAV 서버 결정 전 차단)
- 시작 상태: 더미 데이터 없이 빈 상태+온보딩, 기존 사용자 데이터 보존, 스타터는 opt-in
- Health: Strength studio(루틴/가이드 운동/근육 맵 3모드/PR/활동 히트맵) → Training/Fueling/Body/Readiness/Goals + Apple Health/동기화
- Growth: Challenges, Big goal, Weekly reset/report, Timer, Year, Vision, Search
- Pose: 종목 선택 → 영상 → 각도/피드백/반복 → 세션 리포트

## 6. 디자인 시스템
SPEC.md §1이 원본이다. 크림 배경, 다크 브라운 사이드바, Fraunces+Inter, 핑크/그린/오렌지/버건디 컬러 카드 최대 4개.
원칙: 컬러는 의미가 있을 때만, 모든 점수 아래 해석 문장, 빈 상태는 다음 행동 안내, 터치 타깃 40px 이상, focus-visible 필수, reduced-motion 존중.

## 7. 데이터 모델
localStorage 단일 키 + 스키마 버전. 로그는 id+updatedAt 보유(동기화 병합 기준), 날짜 키 맵은 ISO 날짜.
백업 메타데이터(마지막 내보내기 시각)는 본 데이터와 분리 저장해 백업 파일에 섞지 않는다.

## 8. 개발 페이즈 프로세스
각 페이즈: 구현 → 검증(스모크 테스트/수동 흐름) → 자체 비판 → 개선 → SPEC/CHANGELOG 기록 → 커밋.
- Phase 1 Foundation: 목표/설계 문서, PWA 메타데이터 정정, 테스트 하네스
- Phase 2 Data trust: 백업 상태·저장 용량·기록 수, 내보내기 기록
- Phase 3 Daily use: 시작 체크리스트, 전역 검색, 키보드 단축키, 접근성 보강
- Phase 4 Release: README/CHANGELOG 정리, 비밀값·개인 데이터 스캔, GitHub 푸시, 단일 파일 복사본 갱신
- 다음 후보(미착수): GitHub Pages 배포 결정, lee 실기기 검증, 실제 운동 영상 자세 정확도, 개인 사진 콜라주 교체

## 9. 자체 비판 기준
lee가 지적하기 전에 스스로 폐기한다: 색만 바꾼 재설계, 타이포 전용 장면, 의미 없는 컬러 카드, 추정값을 기록처럼 표시, 백업 없는 데이터 손실 경로, 모바일 가로 넘침.

## 10. openGym 연결 원칙 (2026-12-22 lee 확정)
- 연결은 서버/API 연동이 아니라 기능 구성 레퍼런스다. 데이터는 Life-board localStorage 안에서만 흐른다.
- 디자인 일관성은 레이아웃·색만 Life-board를 따르고, 기능과 운동 에셋 수준은 openGym 수준을 유지한다.
- 라이선스(2026-12-22 lee 확정): openGym 코드 복사를 허용하고 AGPL 의무를 수용해 Life-board도 AGPL-3.0으로 공개한다(`LICENSE`/`NOTICE.md`). 근육 도형 원본(MuscleMap MIT)은 고지와 함께 원본 패스를 쓴다. 운동 사진/애니메이션은 Gym visual 전용이라 AGPL과 별개로 가져오지 않는다. 상세는 SPEC.md §3.8.
- 기능 명세는 구현 변경 때마다 SPEC.md/PRODUCT.md/CHANGELOG.md를 같은 커밋에서 최신화한다(lee 지시).

- Exercise catalogue: 41 exercises with original animated SVG form guides, search/filters/favorites, and add-to-session. No Gym visual media is copied.
- Phase 6 Remaining: Device check(실기기 측정·설치 프롬프트), 콜라주 개인 사진 타일별 교체, lee 소유 HTTPS 엔드포인트 대상 AES-GCM 암호화 자동 동기화(세션 자격, 평문 업로드 없음), Pages 배포 조건 문서화(`DEPLOY.md`, private 저장소는 Pro 이상 + 사이트 공개 주의).
