/* ════════════════════════════════════════════════════════════
   화면에 보이는 내용은 모두 이 파일에서 수정합니다.
   색과 글꼴: src/styles/global.css 맨 위
   사진: public/img (faces = 동그란 아바타, photos = 사진 묶음·폴라로이드,
   stickers = 누끼 사진, projects = 프로젝트 화면)
   ════════════════════════════════════════════════════════════ */

export const profile = {
  name: '김민희',
  full: '김민희',
  role: '백엔드 개발자',
  email: 'alsgmlwin513@gmail.com',
  intro: 'Java와 Spring을 중심으로 데이터를 신뢰할 수 있게 다룹니다.',
  github: 'https://github.com/kimini02',
  blog: 'https://mini-0923.tistory.com',
  resume: '', // 공개 배포에서는 숨김 (원본: private-pdfs/resume.pdf, 휴대폰 번호 포함)
  avatar: 'img/faces/minhee.jpg',
}

// 소개 문구 아래 숫자
export const heroCounts = [
  { value: '960시간', label: '웹 개발 양성과정 교육' },
  { value: '백엔드 인턴경험', label: '(주)펀웨이브' },
]

export const about = {
  photo: 'img/photos/minhee-portrait.jpg',
  role: ['저는', '백엔드 개발자'], // 사진 아래 [작은 글씨, 큰 글씨]
  // 첫 문단은 크게, 나머지는 본문 크기. **별표 두 개** 사이 글자는 굵게 표시됩니다
  paragraphs: [
    '저는 좋은 개발이 누군가의 불편을 이해하는 것에서 시작된다고 생각합니다.',
    '1년간 소품샵에서 아르바이트하며 사장님의 반복적인 매입·재고 관리 업무를 줄이고자 직접 프로그램을 개발했습니다.',
    '그 결과 매입 준비 시간은 약 60% 단축되었고, 도입 후 3개월간 매출도 약 15% 증가했습니다. 무엇보다 사장님의 일이 편해졌다는 말이 가장 큰 보람이었습니다.',
    '이 경험을 바탕으로 현재는 ERP와 그룹웨어를 개발하며, 실제 사용자의 업무를 더 편리하게 만드는 백엔드 개발자로 성장하고 있습니다.',
  ],
}

// detail: 카드를 눌렀을 때 열리는 상세 화면의 내용
// 기획 프로젝트(kind: 'plan') 상세 화면의 섹션 순서와 이름
export const planSections = [
  ['slides', '발표 자료'],
  ['background', '문제 정의'],
  ['architecture', '서비스 구조'],
  ['screens', '결과물'],
  ['ui', '화면 구현'],
  ['work', '내가 맡은 것'],
  ['troubles', '주요 의사결정'],
  ['stack', '사용 도구'],
]
// 기획 프로젝트 주요 의사결정 카드의 세 줄 제목
export const planCaseLabels = ['기존 방식', '차별점', '해결한 불편']

// 발표 자료 페이지 목록: public/img/decks/<이름>/01.jpg, 02.jpg ...
const deck = (name, count) => Array.from({ length: count }, (_, k) => `img/decks/${name}/${String(k + 1).padStart(2, '0')}.jpg`)

export const projects = [
  {
    title: 'ForenShield AI',
    slug: 'forenshield-ai',
    tag: '6인 팀 프로젝트 · 최우수상',
    image: 'img/projects/forenshield.jpg',
    text: 'AI 딥페이크 탐지부터 디지털 증거 무결성 검증, 검토·승인과 보고서 발행까지 연결한 플랫폼입니다. 사건 목록 조회, 검토·승인, 보고서 승인·발행 백엔드를 맡았습니다.',
    tech: ['Java', 'Spring Boot', 'JPA', 'PostgreSQL', 'RabbitMQ', 'Redis', 'AWS', 'Docker'],
    video: 'jiSKK2kp57U', // 상세 화면 위에 바로 보이는 YouTube 시연 영상
    links: [
      ['시연 영상', 'https://www.youtube.com/watch?v=jiSKK2kp57U'],
      ['GitHub', 'https://github.com/kimini02/forenshield-ai-portfolio'],
    ],
    color: '#E6EDF9',
    detail: {
      subtitle: 'AI 딥페이크 탐지 및 디지털 증거 무결성 검증 플랫폼',
      summary: '증거 등록부터 AI 분석, 검토·승인, PDF 보고서 발행과 외부 해시 검증까지 하나로 연결했습니다. 분석과 검토, 발행 단계가 나뉘어 대응이 늦어지던 과정을 하나의 플랫폼으로 통합했습니다.',
      meta: [
        ['기간', '2026.05.15 ~ 2026.07.31 (2.5개월)'],
        ['인원', '6인 팀'],
        ['담당', 'Backend · Frontend'],
        ['과정', 'SK쉴더스 루키즈 개발 트랙 5기 최종 프로젝트'],
        ['성과', '최우수상'],
      ],
      screens: [
        { src: 'img/projects/forenshield.jpg', title: 'AI 분석 결과', text: '원본·오버레이·히트맵을 같은 위치에서 비교하고, 위험 구간과 탐지 근거를 확인합니다.' },
        { src: 'img/projects/forenshield/screen-viewer.jpg', title: '증거 열람', text: 'HLS 스트리밍과 동적 워터마크로 원본 파일을 노출하지 않고 영상을 열람합니다.' },
        { src: 'img/projects/forenshield/screen-integrity.jpg', title: '무결성 검증 결과', text: '원본 해시, 전자서명, 블록체인 앵커링, 증거 이력을 한 화면에서 확인합니다.' },
        { src: 'img/projects/forenshield/screen-coc.jpg', title: 'CoC 로그', text: '증거 등록 이후의 처리 이력을 단계별 해시와 함께 조회합니다.' },
        { src: 'img/projects/forenshield/screen-review.jpg', title: '검토 승인', text: '검토자가 분석 결과를 확인하고 의견과 승인 이력을 기록합니다.' },
        { src: 'img/projects/forenshield/screen-report.jpg', title: 'AI 분석 종합 보고서', text: '분석 결과, 검토 승인, 발행 이력을 PDF로 통합합니다.' },
        { src: 'img/projects/forenshield/screen-verify.jpg', title: 'QR 발행 등록 조회', text: 'QR로 발행 일시와 등록 정보를 조회합니다. 사용자가 가진 PDF는 별도 단계에서 SHA-256으로 비교합니다.' },
      ],
      architecture: [
        {
          title: '서비스 구성도',
          text: '증거 등록·보존 → AI 분석·XAI → 검토·승인 → 통합 보고서 발행 순으로 구성했습니다. 주요 해시와 검증 이력은 블록체인에 앵커링하고, 비교 검증으로 원본과 제출본의 무결성을 확인합니다.',
          image: 'img/projects/forenshield/service.jpg',
        },
        {
          title: '시스템 아키텍처',
          text: '실시간 API와 고비용 AI 분석을 같은 흐름에 두면 응답 지연과 장애 전파 가능성이 있어, Spring Boot와 AI Worker를 RabbitMQ로 분리했습니다. 데이터는 특성에 따라 PostgreSQL·S3·Redis·Fabric으로 나눴습니다.',
          image: 'img/projects/forenshield/system.jpg',
        },
        {
          title: '데이터 모델링',
          text: '총 19개 엔티티 중 핵심 9개입니다. 분석을 증거 → 요청 → 결과 → 모듈 결과로 나눠 특정 단계만 재시도하거나 모델을 추가할 수 있게 했고, 분석 결과와 발행물을 분리해 이미 발행된 문서는 스냅샷으로 보존합니다.',
          image: 'img/projects/forenshield/data-model.jpg',
        },
      ],
      stackNote: 'AI 분석 지연과 대용량 증거 파일이 웹 서비스 응답에 영향을 주지 않도록, 분석 작업은 RabbitMQ로 비동기화하고 영상은 S3에 분리 저장했습니다. 아래는 팀 전체 기술 스택이며, 직접 다룬 영역에 담당 표시를 했습니다.',
      stack: [
        { group: 'Backend', mine: true, items: ['Java 17', 'Spring Boot 3', 'Spring Security', 'JWT', 'Spring Data JPA', 'PostgreSQL', 'JUnit 5', 'MockMvc', 'OpenAPI'] },
        { group: 'Frontend', mine: true, items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Chart.js'] },
        { group: 'Messaging·Storage', items: ['RabbitMQ', 'Redis', 'Amazon S3', 'Hyperledger Fabric'] },
        { group: 'AI', items: ['FastAPI', 'PyTorch', 'OpenCV', 'Xception', 'TimeSformer', 'GMFlow', 'TruFor'] },
        { group: 'Infra', items: ['AWS EKS', 'ELB', 'ECR', 'RDS', 'Route 53', 'Argo CD', 'Terraform', 'Docker', 'GitHub Actions'] },
      ],
      work: [
        {
          group: 'Backend',
          // [이름, 한 줄 설명, API (여러 개면 배열)]
          items: [
            ['사건 목록 조회', '권한·검색·정렬을 DB에서 적용해 필요한 사건만 페이징합니다. p95 3.2초 → 0.4초', 'GET /api/v1/cases/me'],
            ['검토 승인', 'PDF·Blockchain 발급을 트랜잭션 밖 Worker로 분리했습니다. 승인 트랜잭션 5,172ms → 16ms', 'POST /api/v1/cases/review-decision'],
            ['대시보드 통계', 'COUNT 4개를 FILTER 집계 하나로 합치고, 동시 요청은 Single-flight로 결과를 공유합니다. SQL 40회 → 1회', 'GET /api/v1/evidences/stats'],
            ['보고서 공개 검증', 'QR로 발행 등록을 조회하는 단계와 사용자 PDF 해시를 비교하는 단계를 나눴습니다.', ['GET /api/v1/public/reports/verify', 'POST /api/v1/public/reports/verify-file-hash']],
          ],
        },
        {
          group: 'Frontend',
          items: [
            ['업무 화면', '사건·증거 관리, AI 분석 결과, 검토·승인, 관리자, 보고서·비교검증 화면을 구현했습니다.'],
            ['분석 진행 상태', '2초 polling, 숨김 탭 요청 생략, 연속 실패·timeout 안내, 완료 후 결과 재조회를 구현했습니다.'],
            ['PDF 무결성 비교', 'Web Crypto API로 브라우저에서 SHA-256을 계산해 파일 대신 해시만 서버로 보냅니다.'],
          ],
        },
        {
          group: '협업',
          items: [
            ['요구사항 추적', 'RQ-ID와 FN-ID를 WBS·Jira에 연결하고 2주 단위 Sprint로 범위와 진행 상황을 공유했습니다.'],
          ],
        },
      ],
      workNote: '영상 업로드, S3, RabbitMQ 파이프라인, AI 모델, AWS 인프라는 팀 구현 범위라 제외했습니다.',
      troubles: [
        {
          title: '10건을 보여 주려고 157,500행을 읽던 사건 목록 조회',
          problem: 'API는 page·size를 받았지만 Repository에는 페이지 조건이 적용되지 않아, 접근 가능한 데이터를 전부 가져온 뒤 Java에서 그룹화·검색·정렬·페이징을 수행했습니다. 요청당 SELECT는 약 7회로 N+1이 아니었고, 병목은 과도한 조회 범위와 객체 변환 비용이었습니다.',
          solution: '사건 식별자 우선 페이징, 단일 DTO Projection, Case Read Model을 비교했습니다. DTO Projection은 SQL과 DTO의 결합도가 커지고 Read Model은 변경 범위가 커서, 기존 Page·DTO 계약을 유지하며 전체 조회만 제거할 수 있는 사건 키 페이징과 상세 Batch 조회를 선택했습니다.',
          result: 'SELECT는 약 7회에서 약 8회로 늘었지만 응답 시간은 크게 줄었습니다. 쿼리 수만으로 목록 API 성능을 판단할 수 없다는 점을 확인했습니다.',
          numbers: [
            ['p95 응답 시간', '3.234초', '0.401초'],
            ['처리 도메인 행', '157,500건', '139건'],
            ['요청당 JVM Allocation', '276.3MiB', '0.933MiB'],
          ],
          condition: '측정 환경: PostgreSQL 16 · 사건 1만 건 · k6 3회 실행 중앙값',
          link: 'https://mini-0923.tistory.com/9',
        },
        {
          title: '외부 응답을 기다리며 DB 연결을 잡고 있던 승인 트랜잭션',
          problem: '승인 상태 변경부터 PDF 생성, Blockchain 호출까지 하나의 @Transactional 안에서 실행되어, 외부 응답을 기다리는 동안에도 트랜잭션과 DB 연결이 유지됐습니다. DB가 롤백돼도 이미 만든 PDF와 외부 요청은 되돌릴 수 없어 정합성 문제도 남았습니다.',
          solution: '범용 브로커나 Outbox를 새로 도입하는 대신 필요한 발급 작업만 DB에 남겼습니다. 승인 트랜잭션은 상태 변경과 ReportIssueTask(PENDING) 등록만 처리하고, Worker가 FOR UPDATE SKIP LOCKED로 작업을 가져가 PDF·Blockchain 작업을 트랜잭션 밖에서 수행합니다. 실패 시 attemptCount, lastError, nextRetryAt을 남기고, 성공 여부가 불확실한 Blockchain 호출은 무조건 재시도하지 않게 했습니다.',
          result: 'pg_stat_activity와 Hikari 지표로 외부 응답 대기 중 DB 연결이 유지되지 않는 것을 확인했습니다. 이 수치는 승인 트랜잭션 시간이며 전체 발급 완료 시간은 아닙니다.',
          numbers: [['승인 트랜잭션 시간', '5,172ms', '16ms']],
          condition: '측정 환경: Blockchain 응답에 5초 지연을 준 환경',
          link: 'https://mini-0923.tistory.com/15',
        },
        {
          title: '캐시가 비어 있는 순간 몰린 통계 요청의 중복 계산',
          problem: '대시보드 통계 4개를 각각 COUNT 쿼리로 계산했습니다. 30초 TTL Local Cache가 있어도 같은 사용자의 요청 10개가 동시에 캐시 MISS를 만나면 통계 SQL이 40회 실행됐습니다.',
          solution: '같은 테이블을 조건만 달리해 세는 COUNT 4개를 PostgreSQL FILTER 집계 하나로 합쳤습니다. 이미 계산 중이면 뒤따라온 요청이 CompletableFuture 결과를 공유하도록 userId 기반 Single-flight를 적용했습니다. Redis도 비교했지만 약 30초의 stale을 허용할 수 있는 파생 데이터여서, 네트워크 비용과 장애 대응이 추가되지 않는 Local Cache를 유지했습니다.',
          result: '기존 개별 쿼리와 통합 쿼리의 집계 결과가 같음을 검증했습니다. 프로세스 안의 중복 실행 제어이며, 여러 서버 사이의 전역 제어는 아닙니다.',
          numbers: [['통계 SQL 실행 횟수', '40회', '1회']],
          condition: '측정 환경: 동일 사용자 VU 10 · Cold Cache',
          link: 'https://mini-0923.tistory.com/14',
        },
        {
          title: '완료·실패한 분석까지 취소 경로에 들어가던 상태 조건',
          problem: '기존 로직은 COMPLETED만 취소 불가로 처리해 FAILED 같은 다른 종료 상태도 삭제 경로에 들어갈 수 있었습니다.',
          solution: '취소할 수 없는 상태를 나열하는 대신, 취소할 수 있는 상태를 QUEUED·ANALYZING으로 명시했습니다. 새로운 상태가 추가돼도 보수적으로 동작합니다.',
          result: '완료·실패 요청이 ANALYSIS_NOT_CANCELABLE로 거절되고 DB 상태가 보존되는 것을 MockMvc 테스트로 검증했습니다.',
        },
        {
          title: '역할만 확인하던 검토자 배정에 기관·부서 범위 검증 추가',
          problem: '승인된 reviewer 역할이면 사건 담당자와 다른 부서 사용자도 검토자로 배정될 수 있었습니다. 일부 배정 경로에 사용자와 사건의 기관·부서 관계 검증이 없었습니다.',
          solution: '기관 유형과 정규화한 부서를 함께 비교하는 공통 검증(UserScopeSupport)을 만들어 v2·legacy 배정 경로에 적용했습니다.',
          result: '다른 부서 reviewer 배정이 HTTP 400 INVALID_REVIEWER_SCOPE로 거절되는 것을 통합 테스트로 검증했습니다.',
        },
      ],
    },
  },
  {
    title: '비공식 수사단',
    slug: 'kosac-campaign',
    kind: 'plan', // 기획 프로젝트: PlanDetail로 열림
    tag: 'KOSAC 코삭챌린저상 · 캠페인 기획',
    image: 'img/projects/kosac/key-visual.jpg',
    text: '1020세대가 AI가 만든 정보를 그대로 믿지 않고 직접 검증하는 습관을 기르도록 설계한 공익 캠페인 기획안입니다. 기획과 발표 자료 제작을 맡았습니다.',
    tech: ['상황 분석', '타깃 인사이트', '캠페인 컨셉', '매체 전략', 'PPT'],
    links: [['기획안 PDF', 'kosac.pdf']],
    color: '#E9EEF6',
    detail: {
      subtitle: '올바른 AI 사용 인식을 위한 1020 캠페인 제안서',
      slides: deck('kosac', 28),
      summary: 'AI를 편하게 쓰는 만큼 AI가 만든 정보를 그대로 믿는 1020세대에게, 직접 단서를 찾아 답을 얻는 "수사관"이 되자고 제안합니다.',
      meta: [
        ['대회', '대한민국 대학생 광고대회(KOSAC)'],
        ['성과', '코삭챌린저상 (2025.05.22)'],
        ['주최', '문화체육관광부'],
        ['인원', '2인 팀'],
        ['역할', '기획 · PPT 제작'],
      ],
      background: [
        ['상황', '1020세대의 AI 사용 비율은 2022년 33%에서 2024년 67.2%로 늘었지만, AI가 없는 정보를 사실처럼 제시하는 환각 현상은 잘 인식하지 못합니다. (출처: 한국인터넷진흥원)'],
        ['근거', '가짜 뉴스 식별 능력 조사에서 고득점자 비중은 18~29세가 65세 이상보다 낮았고, 우리나라의 비판적 사고교육 수준은 141개국 중 90위였습니다. (출처: 케임브리지대 연구팀, 2023 WEF 국가경쟁력 평가)'],
        ['문제', '정부와 교육기관은 AI 사용법 교육에 집중하고 있고, 정보를 비판적으로 받아들이는 교육은 거의 이뤄지지 않습니다. 문제의 본질은 기술이 아니라 사용자의 태도에 있습니다.'],
        ['인사이트', 'Z세대는 자신이 어떤 역할로 참여하는지 분명할 때 잘 반응하고, 탐정·수사관은 익숙한 문화 코드이며, 지시형 캠페인보다 스스로 선택하는 방식에 반응합니다.'],
      ],
      architecture: [
        {
          title: '캠페인 컨셉',
          text: '‘수사’는 AI의 오류 가능성과 한계를 직시한다는 뜻이고, ‘비’공식은 AI를 맹신하지 않는 반대 방향의 태도를 뜻합니다. 정보를 그대로 받아들이는 대신 직접 단서를 찾는 수사관이 되자는 메시지입니다.',
          image: 'img/projects/kosac/structure.jpg',
        },
        {
          title: '매체 구성',
          text: '알리고, 참여시키고, 직접 체험하게 하는 순서로 6개 매체를 1·2분기 타임테이블에 배치했습니다.',
          flow: [
            ['디지털 메시지', '생성형 AI·포털에서 정보를 얻으면 "검증하기" 팝업이 뜸'],
            ['유튜브 영상', '오류가 있는 시험지로 오류 찾기 챌린지 참여 유도'],
            ['포스터', '학교·도서관·카페에 QR 포스터'],
            ['옥외광고', '"AI, 제 말만 믿으세요?" 지하철 광고'],
            ['팝업스토어', '"비공식 경찰서" 체험존 3곳'],
            ['굿즈', '수사단 콘셉트 종이비누'],
          ],
        },
      ],
      screens: [
        { src: 'img/projects/kosac/key-visual.jpg', title: '키 비주얼', text: '"직접 의심하고 판단하라"는 메시지를 돋보기와 신문으로 표현했습니다.' },
        { src: 'img/projects/kosac/digital.jpg', title: '행동 참여형 디지털 메시지 광고', text: 'AI 답변 아래 검증하기 팝업과 사이트 신뢰도를 보여 주고, 사용자가 직접 출처를 확인하게 합니다.' },
        { src: 'img/projects/kosac/video.jpg', title: '유튜브 영상 광고', text: 'AI로 만든 시험지 속 오류를 찾는 장면으로 의심하고 검증하는 습관을 보여 줍니다.' },
        { src: 'img/projects/kosac/outdoor.jpg', title: '옥외광고', text: '지하철역 광고로 "AI, 제 말만 믿으세요?"라는 질문을 던집니다.' },
        { src: 'img/projects/kosac/popup-zones.jpg', title: '팝업스토어 체험존', text: '출처 심문실, 판단력 수집실, 오류 분석 사무실에서 직접 검증을 체험합니다.' },
        { src: 'img/projects/kosac/timetable.jpg', title: '캠페인 타임테이블', text: '매체별 운영 기간을 1·2분기로 나눠 배치했습니다.' },
      ],
      work: [
        {
          group: '기획',
          items: [
            ['제안서 기획', '상황 분석, 타깃 분석, 문제 도출, 인사이트, 캠페인 전략으로 이어지는 제안서 흐름을 기획했습니다.'],
          ],
        },
        {
          group: '발표 자료',
          items: [
            ['PPT 제작', '28쪽 제안서 발표 자료를 제작했습니다.'],
          ],
        },
      ],
      troubles: [
        {
          title: '사용법 교육이 아니라 검증하는 습관으로',
          problem: '정부와 교육기관의 AI 교육은 사용법에 집중돼 있고, 정보를 비판적으로 받아들이는 교육은 거의 없습니다. 우리나라의 비판적 사고교육 수준은 141개국 중 90위입니다.',
          solution: 'AI를 잘 쓰는 법 대신, AI가 준 정보를 의심하고 검증하는 태도를 바꾸는 캠페인으로 방향을 정했습니다.',
          result: 'AI 답변을 그대로 믿었다가 없는 정보를 사실로 받아들이게 되는 문제를 겨냥했습니다.',
        },
        {
          title: '지시하지 않고 수사관 역할을 줬다',
          problem: '지시형 캠페인으로는 Z세대의 참여를 끌어내기 어렵습니다. Z세대는 지시보다 스스로 선택하는 방식에, 자신의 역할이 분명할 때 반응합니다.',
          solution: '탐정·수사관이라는 익숙한 문화 코드로 "비공식 수사단" 역할을 주고, 오류 찾기 챌린지와 팝업스토어 체험처럼 직접 해 보는 매체로 구성했습니다.',
          result: '메시지를 듣고 끝나는 캠페인이 아니라, 참여하면서 검증하는 습관을 익히게 했습니다.',
        },
        {
          title: '검증을 따로 찾아보지 않아도 되게',
          problem: 'AI 답변을 검증하려면 사용자가 다른 사이트를 직접 찾아 다시 검색해야 합니다.',
          solution: '생성형 AI·포털과 협력해, 정보를 얻는 순간 "검증하기" 팝업과 사이트 신뢰도를 보여 주는 디지털 메시지 광고를 기획했습니다.',
          result: '클릭 한 번으로 출처를 확인하게 해 검증하는 수고를 줄이고, 반복해서 보면서 습관이 되게 했습니다.',
        },
      ],
    },
  },
  {
    title: '한옥 건축 시뮬레이션 XR',
    slug: 'hanok-xr',
    kind: 'plan', // 기획 프로젝트: PlanDetail로 열림
    tag: '개인 기획 · 장려상',
    image: 'img/projects/hanok/start.jpg',
    text: '전주 한옥마을 방문객이 한옥을 직접 지으며 역사와 건축 양식을 배우는 XR 콘텐츠 기획입니다. 통계와 관광객 리뷰로 문제를 정의하고, 콘텐츠 흐름과 실현 방안을 혼자 설계했습니다.',
    tech: ['문제 정의', '리뷰 분석', '콘텐츠 설계', '생성형 AI'],
    links: [],
    color: '#E6ECF5',
    detail: {
      subtitle: 'MZ세대가 다시 찾는 한옥 · 생성형 AI를 활용한 XR 콘텐츠 기획',
      slides: deck('hanok', 12),
      slidesTitle: '기획서',
      slidesNote: '공모전에 제출한 기획서(한글 문서) 내용과 그림을 넘겨 보기 쉽게 페이지로 옮겼습니다.',
      summary: '전주 한옥마을 방문객이 한옥의 역사와 건축 과정을 직접 체험하도록 설계한 XR 콘텐츠 기획서입니다.',
      meta: [
        ['공모전', '메타버스·XR 콘텐츠 아이디어 공모전'],
        ['성과', '장려상 (2024.11.07)'],
        ['주최', '전북문화산업진흥원'],
        ['인원', '개인'],
        ['역할', '기획서 작성 전체'],
      ],
      background: [
        ['문제', '전주 한옥마을은 먹거리, 한복 체험, 전동차, 소품숍 등 즐길 거리가 많지만, 정작 한옥 자체를 알리는 콘텐츠는 부족합니다.'],
        ['근거 ①', '지나친 상업화에 대한 부정 평가가 12%로 매년 제기되고, 전통문화 체험 프로그램 부족이 만족도 하락의 원인으로 언급됩니다.'],
        ['근거 ②', '한옥마을 연간 방문객 약 1,000만 명 중 역사관 방문객은 약 5만 명(0.5%)으로, 한옥의 유래와 가치를 알리는 공간이 제 역할을 못 하고 있습니다.'],
        ['근거 ③', '청소년 10명 중 8명 이상이 역사 수업을 다른 과목보다 중요하다고 답했습니다.'],
        ['방향', '한옥과 XR을 결합해 역사를 직접 체험하는 콘텐츠로 방문객의 관심을 한옥으로 이끕니다.'],
      ],
      architecture: [
        {
          title: '콘텐츠 흐름',
          text: '기존 VR·메타버스 콘텐츠가 관광지를 그대로 재현하는 데 초점을 둔다면, 이 콘텐츠는 이용자가 한옥을 직접 지으며 배우는 참여형 콘텐츠입니다.',
          flow: [
            ['시작 화면', '한옥마을 풍경과 튜토리얼'],
            ['기초 다지기', '돌·흙·목재를 고르며 자재 특징 학습'],
            ['뼈대 세우기', '흙벽돌과 나무 기둥 배치'],
            ['지붕 올리기', '기와 종류와 용도 학습'],
            ['완성·감상', '마을 안에 배치하고 감상'],
            ['확장', '경기전 부속 건물 짓기'],
          ],
        },
      ],
      screens: [
        { src: 'img/projects/hanok/start.jpg', title: '시작 화면', text: '전주 한옥마을을 배경으로 시작합니다.' },
        { src: 'img/projects/hanok/materials.jpg', title: '기초 다지기 시안', text: '돌·흙·목재 중 자재를 고릅니다. 화면 시안은 생성형 AI 이미지로 만들었습니다.' },
        { src: 'img/projects/hanok/frame.jpg', title: '뼈대 세우기 시안', text: '나무 기둥과 벽을 직접 배치하며 구조를 익힙니다.' },
        { src: 'img/projects/hanok/visitors.jpg', title: '관광객 현황 조사', text: '전주 한옥마을 연도별 관광객 수를 정리했습니다. (자료: 전주시)' },
        { src: 'img/projects/hanok/reviews.jpg', title: '관광객 리뷰 분석', text: '트립어드바이저와 구글 리뷰를 긍정·중립·부정으로 나눠 봤습니다.' },
        { src: 'img/projects/hanok/review-quotes.jpg', title: '부정 리뷰 키워드', text: '부정 리뷰에서 자주 나온 단어는 "체험"이었습니다.' },
      ],
      work: [
        {
          group: '개인 기획',
          items: [
            ['문제 정의', '관광객 통계, 리뷰, 청소년 역사 인식 조사로 근거를 모았습니다.'],
            ['콘텐츠 설계', '튜토리얼부터 경기전 부속 건물 확장까지 6단계 흐름을 설계했습니다.'],
            ['실현 방안', '기존 3D 모델 활용과 범위 축소로 제작 부담을 줄이고, 지역 사업과의 연계를 제안했습니다.'],
            ['화면 시안', '생성형 AI 이미지로 UI 시안을 만들었습니다.'],
          ],
        },
      ],
      troubles: [
        {
          title: '보는 VR이 아니라 직접 짓는 XR로',
          problem: '기존 VR·메타버스 관광 콘텐츠는 관광지를 그대로 재현하는 데 그쳤고, 지자체 메타버스가 찾는 사람 없이 방치된다는 지적도 나왔습니다.',
          solution: '이용자가 자재를 고르고 기둥과 지붕을 직접 올리며 배우는 참여형 시뮬레이션으로 설계했습니다.',
          result: '관광객 리뷰에서 "체험할 만한 것이 별로 없다"는 불만이 많았던 부분을 직접 해 보는 체험으로 채웠습니다.',
        },
        {
          title: '찾아가야 하는 역사관 대신 즐기며 배우는 체험으로',
          problem: '한옥마을 역사관은 연간 방문객 약 1,000만 명 중 약 5만 명(0.5%)만 찾을 정도로, 한옥의 가치를 알리는 역할을 못 하고 있습니다.',
          solution: '한옥의 역사와 건축 양식을 게임처럼 단계별로 배우는 XR 체험으로 바꾸고, 단계마다 자재 특징과 기와 종류 같은 학습 요소를 넣었습니다.',
          result: '먹거리·소품숍 위주라 한옥 자체를 알 기회가 없던 관광 경험에 한옥을 배우는 경험을 더했습니다.',
        },
        {
          title: '한옥마을 전체 대신 경기전 부속 건물부터',
          problem: '관광지 전체를 새로 3D로 만들면 제작 비용과 시간이 커서, 아이디어가 실제로 만들어지기 어렵습니다.',
          solution: '이미 제작된 한옥마을 메타버스의 3D 모델을 활용하고, 범위를 경기전 부속 건물 중심으로 좁혔습니다.',
          result: '한옥 한 채 모델로도 구현할 수 있게 해 제작 부담을 줄였고, 어진박물관 실감 콘텐츠나 초등 XR 교육으로 넓힐 수 있게 했습니다.',
        },
      ],
    },
  },
  {
    title: 'FPS 패치 데일리',
    slug: 'fps-patch-daily',
    hidden: true, // 잠시 숨김. 이 줄을 지우면 다시 보입니다
    tag: '개인 프로젝트',
    image: 'img/projects/fps.jpg',
    text: '오버워치 2·발로란트·배틀그라운드의 공식 한국어 패치 노트를 모아 6개 테마와 상향·하향으로 분류합니다. Node.js로 수집기를 만들고, 매일 실행되는 GitHub Actions 워크플로를 구성했습니다.',
    tech: ['Node.js', 'GitHub Actions', 'GitHub Pages'],
    links: [],
    status: '배포 준비 중',
    color: '#E1E9F7',
    detail: {
      subtitle: '공식 패치 노트 자동 수집·테마 분류 사이트',
      summary: '게임마다 형식이 다른 공식 패치 노트를 매일 모아, 무엇이 상향·하향됐고 이벤트·스킨은 무엇이 나왔는지 한 화면에서 볼 수 있게 정리합니다.',
      meta: [
        ['기간', '2026.10.19 ~ 2026.10.21'],
        ['인원', '1인'],
        ['담당', '기획 · 수집기 · 분류 규칙 · 화면 · 자동화'],
        ['상태', '배포 준비 중'],
      ],
      screens: [
        { src: 'img/projects/fps.jpg', title: '최근 패치 브리핑', text: '게임별 최신 패치의 변경 수, 상향·하향, 많이 바뀐 분야를 먼저 보여 줍니다.' },
        { src: 'img/projects/fps/feed.jpg', title: '패치 상세', text: '영웅·스킬별 변경 내용과 수치, 상향·하향 판단을 확인합니다.' },
        { src: 'img/projects/fps/pubg.jpg', title: '게임·테마 필터', text: '게임과 6개 테마를 조합해 필요한 변경 사항만 봅니다.' },
      ],
      architecture: [
        {
          title: '수집부터 화면까지의 흐름',
          text: '데이터가 하루 한 번만 바뀌므로 서버와 DB 없이 예약 실행 작업, JSON 파일, 정적 페이지로 구성했습니다. 워크플로는 작성을 마쳤고, 저장소 공개 전이라 지금까지는 로컬에서 수집을 실행해 확인했습니다.',
          flow: [
            ['GitHub Actions', '매일 09:00(KST) 실행'],
            ['게임별 수집기', '공식 한국어 페이지 3곳을 요청 간격 0.8초로 수집'],
            ['분류 규칙', '6개 테마 분류, 상향·하향과 수치 추출'],
            ['patches.json', '패치 ID로 합쳐 최근 120건 보관'],
            ['GitHub Pages', '빌드 없는 정적 화면으로 제공'],
          ],
        },
      ],
      stackNote: '수집 프로그램과 화면 모두 설치할 패키지 없이 Node.js 표준 기능과 HTML·CSS·JavaScript로 만들었습니다.',
      stack: [
        { group: '수집·분류', mine: true, items: ['Node.js 20', 'fetch', '정규식 규칙'] },
        { group: '화면', mine: true, items: ['HTML', 'CSS', 'JavaScript'] },
        { group: '자동화·배포', mine: true, items: ['GitHub Actions', 'GitHub Pages'] },
      ],
      work: [
        {
          group: '수집·분류',
          items: [
            ['게임별 수집기 3종', '오버워치는 페이지 구조, 발로란트는 사이트맵과 페이지 데이터, 배틀그라운드는 뉴스 목록을 읽어 같은 형식으로 변환합니다.'],
            ['HTML 파서', '외부 라이브러리 없이 제목과 목록을 문서 순서대로 뽑습니다.'],
            ['테마·상향/하향 분류', '변경 항목을 6개 테마로 나누고, 밸런스 항목의 방향과 수치를 추출합니다.'],
            ['누적 저장', '패치 ID로 중복을 합치고, 처음 발견한 날짜를 유지합니다.'],
          ],
        },
        {
          group: '화면·자동화',
          items: [
            ['패치 피드', '날짜별 피드, 게임·테마 필터, 영웅·요원 검색, 최근 2주 밸런스 요약을 구현했습니다.'],
            ['매일 수집 워크플로', '수집, 변경 데이터 커밋, GitHub Pages 배포를 순서대로 실행하도록 작성했습니다.'],
          ],
        },
      ],
      troubles: [
        {
          title: '‘증가’가 항상 상향은 아니었던 밸런스 판단',
          problem: '“재사용 대기시간이 12초에서 13초로 증가”처럼 값이 커질수록 손해인 능력치가 있고, “피해 감소 효과가 35%에서 40%로 증가”처럼 증가와 감소가 한 문장에 함께 나오기도 합니다.',
          solution: '한국어는 서술어가 문장 끝에 오므로 마지막에 나온 증가·감소를 기준으로 보고, 주어가 재사용 대기시간·비용·반동 같은 능력치면 방향을 뒤집었습니다. 판단 이유를 설명할 수 있도록 키워드 규칙으로 구성했습니다.',
          result: '위 두 문장은 각각 하향과 상향으로 판단됩니다. 2026.10.19 수집 기준 패치 11건, 변경 항목 648개를 분류했습니다. 표현이 특이한 문장은 어긋날 수 있어 규칙을 계속 보강해야 합니다.',
        },
        {
          title: '분류 이름이 변경 사항으로 집계되던 문제',
          problem: '패치 노트의 “경쟁전” 같은 짧은 줄은 하위 목록의 제목인데, 변경 항목 1건으로 집계되고 화면에도 변경 내용처럼 표시됐습니다.',
          solution: '바로 아래에 더 깊이 들여쓴 항목이 있는 14자 이하의 줄은 변경 사항에서 빼고, 하위 항목의 대상 이름으로 옮겼습니다.',
          result: '분류 이름은 화면에서 소제목으로 표시되고 변경 수에서 제외됩니다.',
        },
        {
          title: '한 게임의 수집 실패가 전체 갱신을 막지 않게',
          problem: '공식 사이트 구조가 바뀌면 해당 게임의 수집이 실패할 수 있고, 매일 같은 글을 다시 읽으면 오래된 글이 새 글로 표시될 수 있습니다.',
          solution: '게임별로 실패를 따로 처리해 나머지 결과는 저장하고 이전 데이터는 유지합니다. 세 게임이 모두 실패하면 실행을 실패로 끝내고, 패치 ID로 합칠 때 처음 발견한 날짜는 그대로 둡니다.',
          result: '게임별 수집 상태를 화면 상단에 정상·실패로 표시합니다.',
        },
      ],
    },
  },
].filter((p) => !p.hidden)

// photo가 없으면 fill 글자가 폴라로이드에 표시됩니다
export const journey = [
  { year: '2026', title: 'Java · Spring 보안 웹개발 과정', org: 'SK쉴더스 루키즈 개발 트랙 5기', text: '최종 프로젝트 ForenShield AI에서 사건 목록 조회, 검토·승인, 보고서 승인·발행 백엔드를 맡아 최우수상을 받았습니다.', photo: 'img/projects/forenshield.jpg', note: '최우수상' },
  { year: '2024', title: '백엔드 인턴', org: '(주)펀웨이브', text: 'PHP·SQL로 게임 상점 기능과 강화 시스템을 개발하고, 데이터 처리와 정합성을 다뤘습니다.', photo: 'img/photos/game-intern.jpg', note: '보안 유지를 위해 화면을 비식별 처리했습니다.', noteSmall: true },
  { year: '2024', title: '서비스 기획 · PM 실무 교육', org: 'VR·AR·AI PM 양성과정', text: '서비스 기획과 프로젝트 관리 실무를 학습했습니다.', photo: 'img/photos/pm-certificate.jpg', note: 'PM 과정' },
  { year: '2021', title: '게임콘텐츠(디지털콘텐츠)학과', org: '원광대학교', text: '디지털콘텐츠학과 입학 후 학과명이 변경되어 게임콘텐츠학과를 전공했습니다.', doodle: 'cap' },
]

export const skills = [
  'Java', 'Spring Boot', 'JPA', 'PostgreSQL', 'RabbitMQ',
  'Redis', 'Docker', 'AWS S3', 'React', 'Next.js',
  'TypeScript', 'PHP', 'SQL', 'Git', 'Jira',
]

// 숫자로 보기: value가 굴러가며 표시됩니다
export const scoreboard = [
  { label: '사건 목록 조회 p95', note: '3,234ms에서 단축', value: 401, suffix: 'ms' },
  { label: '승인 트랜잭션', note: '5,172ms에서 단축', value: 16, suffix: 'ms' },
  { label: '통계 SQL 실행', note: '40회에서 감소', value: 1, suffix: '회' },
  { label: '수상', note: '최우수상 포함', value: 4, suffix: '건' },
]

// [수상명, 주최, 날짜, 사진]
export const certifications = [
  ['루키즈 개발 트랙 5기 최우수상', 'SK쉴더스', '2026.07.31', 'img/awards/rookies.jpg'],
  ['대한민국 대학생 광고대회(KOSAC) 코삭챌린저상', '문화체육관광부', '2025.05.22', 'img/awards/kosac.jpg'],
  ['미래수송기기 아이디어 해커톤 우수상', 'JST 공유대학', '2025.02.12', 'img/awards/hackathon.jpg'],
  ['메타버스·XR 콘텐츠 아이디어 공모전 장려상', '전북문화산업진흥원', '2024.11.07', 'img/awards/hanok.jpg'],
]

// 첫 화면 누끼 사진. 고개 돌리는 영상 프레임을 넣으면 from/to 범위를 늘리면 됩니다
export const lookFrames = { from: 0, to: 0 }
export const contactSticker = 'img/stickers/lg/f000.webp'
