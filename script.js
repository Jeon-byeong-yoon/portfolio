const projects = [
  {
    categories: ["internship"],
    featured: true,
    badge: "2026년 광역이음 산업 인프라 연계 Pre-인턴십 · 2026.07.27 ~ 09.26 · Fold / 한일전기(주) · 수료 (융합인재센터 26-247호)",
    title: "리크 검사 대시보드 — 스마트팩토리 구축을 위한 생산·품질 현장 데이터 조사 및 표준화",
    role: "Fold 5인 팀 · 프론트엔드 메인 — 품질 분석 화면 6종과 알림 계산 계층 담당 (고용노동부·대전·세종·충북·충남 공동 주관 / 홍익대 세종 산학협력단 운영)",
    summary:
      "고용노동부·대전광역시·세종특별자치시·충청북도·충청남도가 공동 주관하고 홍익대학교 세종캠퍼스 산학협력단이 운영한 「2026년 광역이음 산업 인프라 연계 Pre-인턴십(충청권 성장산업 내일이음 프로젝트)」에서 한일전기(주)와 연계해 수행한 산학 프로젝트입니다. 펌프 리크 검사 결과가 일일보고서 엑셀로만 쌓여 추세를 볼 수 없던 현장 데이터를 조사·표준화하고, 모델별 불량률과 평소와 다른 변화를 짚어 주는 Windows 데스크톱 앱으로 만들었습니다. 저는 PySide6로 만든 품질 분석 화면 여섯과 알림을 만드는 계산 계층을 맡았습니다. 판정은 Laney p′ 관리도 원 공식을 그대로 쓰고, 앱은 표시만 하며 판단은 담당자가 합니다.",
    metrics: [
      { value: "6개", label: "PySide6 화면 구현" },
      { value: "8종", label: "항목별 관리도 판정" },
      { value: "766개", label: "전체 통과 시험" },
      { value: "108,124행", label: "기준선 재산출" },
    ],
    highlights: [
      "관리도는 QtCharts로 그리라고 명세에 적혀 있었지만 QPainter로 직접 그렸습니다. 중심선·주의선·관리상한 셋에 검사 수량 막대와 아직 안 끝난 주 표시까지 한 그림에서 맞춰야 하는데, 차트 위젯으로는 축이 따로 놀았습니다. 명세와 어긋나는 결정이라 개정 여부를 확인받는 항목으로 따로 적어 뒀습니다.",
      "현장 표시 화면은 집계를 한 줄도 하지 않습니다. 기본 화면이 이미 낸 주 판정과 모델별 실적을 받아 큰 글자로 다시 세우기만 합니다. 같은 값을 두 곳에서 만들면 현장 화면과 담당자 화면이 서로 다른 숫자를 말하게 됩니다.",
      "측정값 화면에서 절대값 999는 계측 한계 초과 코드라 값에서 빼되 건수는 반드시 적습니다. 리크 NG의 상당수가 거기 몰려 있어서 빼고 적지 않으면 화면이 NG를 실제보다 적게 보이는데, 음수는 계측 한계와 달리 실측값이라 그대로 둡니다.",
      "알림 등급이 주의에서 경고로 다시 판정되면 등급을 올리고 읽음을 되돌리게 했습니다. 명세에 없어서 제가 정한 규칙이고, 반대로 내려가는 쪽은 건드리지 않습니다. 한 번 경고로 본 주를 알림이 조용히 낮추면 담당자가 확인한 근거가 사라지기 때문이고, 이유를 모듈 첫머리에 적어 뒀습니다.",
      "알림은 스스로 판정하지 않고 관리도가 낸 결과를 옮기기만 합니다. 알림이 자기 기준을 가지면 헤더바 배지의 등급과 이상 경보 화면의 등급이 갈립니다.",
      "화면 점검용 데이터를 넣는 스크립트에서 판정 컬럼 하나만 싣고 돌렸다가, 이상 경보의 정상이 47건에서 40건으로 줄고 판정 불가가 6건 생기는 것을 보고 잡았습니다. 적재한 날짜는 기준선을 덮기 때문에 싣지 않은 항목은 그날 검사 0건이 됩니다. 여덟 항목을 모두 실어야 했습니다.",
    ],
    tags: ["Python", "PySide6", "QPainter", "SQLite", "pandas", "SPC", "unittest"],
    thumb: "leakdash",
    image: "assets/leakdash-dashboard.png",
  },
  {
    categories: ["ai", "competition"],
    featured: true,
    badge: "LG AI연구원 해커톤 · Phase Ⅱ",
    title: "LG Aimers 9기 — 야구 투구 제구 성공 확률 예측",
    role: "3인 팀 · 모델링 · 실험 설계 · 제출 파이프라인",
    summary:
      "KBO 리그 투구 데이터와 Trackman 측정 로그로 제구 성공 확률을 맞히는 이진 분류 과제입니다. 공식 Random Forest 베이스라인이 Public 900.7385였고, 210차례쯤 실험한 끝에 1083.2462까지 올렸습니다. 최종 구조는 6개 모델 가중 블렌드에 세그먼트 보정층을 얹은 것입니다. 참가자 2,403명 가운데 1,087팀 중 284위로 마쳤습니다.",
    metrics: [
      { value: "상위 26%", label: "1,087팀 중 284위" },
      { value: "1083.2462", label: "최종 Public Score" },
      { value: "+182.5", label: "베이스라인 대비" },
      { value: "210회", label: "누적 실험 V1~V208" },
      { value: "6성분", label: "가중 블렌드 + 보정층" },
    ],
    highlights: [
      "Form(HistGradientBoosting) 0.32 · CatBoost 0.27 · 엔티티 임베딩 신경망 0.20 · Context 0.14 · Factorization 0.07로 블렌드 가중치를 잡았습니다. 그 위에 볼카운트·투수 경험 구간·좌우스플릿 축으로 잔차를 깎는 보정층을 얹었습니다.",
      "제일 크게 먹힌 단일 아이디어는 투수 좌우스플릿 × 2스트라이크 교차 세그먼트 보정이었습니다. 누적 +14.65점. 두 번이나 닫혔다고 봤던 보정층을 상호작용 세그먼트 전수 조사로 되살린 것입니다.",
      "확률적 성분 다섯 개를 여러 시드로 평균 내 배포 분산을 줄였습니다. 누적 +15.38점입니다. 성분별 폴드 편차만 보면 평균을 내서 얼마나 벌지 미리 가늠할 수 있었습니다.",
      "2022·2023·2024 시간순 폴드 검증을 리더보드와 짝지어 효과의 부호와 유의성을 오차막대로 쟀는데, 이렇게 만든 판정 규칙이 나중에 16번 중 14번 리더보드 방향을 맞혔습니다. 쓸 실험과 버릴 실험을 여기서 갈랐습니다.",
      "평가 서버와 같은 numpy 1.26.4 환경에서만 아티팩트를 저장하도록 게이트를 걸었습니다. 모델을 못 읽어서 제출이 통째로 날아가는 일을 막으려고 둔 장치입니다.",
    ],
    tags: ["Python", "CatBoost", "HistGradientBoosting", "Entity Embedding", "Ensemble", "Calibration", "Time-Series CV"],
    thumb: "aimers",
    image: "assets/aimers-results-table.svg",
    links: [
      { label: "GitHub 레포", href: "https://github.com/Jeon-byeong-yoon/lg-aimers" },
      {
        label: "실험 기록 문서",
        href: "https://github.com/Jeon-byeong-yoon/lg-aimers/tree/main/docs",
      },
    ],
  },
  {
    categories: ["competition", "db"],
    featured: true,
    badge: "2026 세종 AX 해커톤 · SW융합클러스터 인재상 · 팀 Frame work on 5인",
    title: "착용형 UWB 실내 낙상 관제 시스템",
    role: "SW 2명 중 측위 파이프라인 · 경보 상태 UX 담당",
    summary:
      "노인요양시설에 쓰는 실내 위치·낙상 관제 시스템입니다. 카메라 대신 착용형 UWB 태그가 위치를, 내장 가속도계가 낙상을 잡습니다. CCTV를 법으로 못 다는 화장실·목욕실까지 범위에 들어가고, 사생활 구역에서는 좌표를 버리고 낙상만 감지합니다. 저는 태그 프레임 수신부터 화면 경보까지 서버 측위 파이프라인과 경보 상태 관리를 맡았습니다.",
    metrics: [
      { value: "50Hz", label: "원시 거리·가속도 수신" },
      { value: "2앵커", label: "반평면 삼각측량" },
      { value: "1mm", label: "좌표 복원 오차 검증" },
      { value: "115개", label: "통과 테스트 (누적)" },
    ],
    highlights: [
      "실기기가 오기 전에 50Hz 원시 거리·가속도 생성기와 NDJSON 리플레이 하네스를 먼저 만들었습니다. 덕분에 하드웨어 일정과 상관없이 측위 파이프라인을 끝냈습니다.",
      "POST /ingest 수신부에서 스키마 검증을 떼어내고 오류 계약을 400·413·415·405로 나눴습니다. Content-Length가 없어도 실제로 받은 바이트를 세어 본문 크기를 막습니다.",
      "방향 센서 없이 두 앵커까지의 거리만으로 평면 좌표를 구하는 반평면 삼각측량을 짰고, 노이즈 때문에 두 원이 안 만나는 프레임은 기준선 위로 붙이고 앵커가 하나뿐이면 좌표를 아예 내보내지 않게 했습니다. 틀린 좌표보다 없는 좌표가 낫습니다.",
      "초당 50번 들어오는 좌표는 그대로 그리면 제자리에서 떱니다. 태그별 이동평균으로 눌렀고, 윈도우를 태그마다 따로 둬서 여러 사람의 좌표가 섞이지 않게 했습니다.",
      "경보 UX를 DOM과 떼어놓은 상태 저장소로 다시 짰습니다. 후보에서 확진으로 넘어가며 이벤트 ID가 바뀌어도 태그 ID로 한 lifecycle에 묶습니다. 경보를 끄는 권한은 관제사에게만 있습니다.",
      "서버 진입점을 TypeScript로 옮기고 앵커 설정을 환경변수에서 필수 실행 인자로 뺐는데, 값이 틀린 채로 돌면 사고 기록에 엉뚱한 층이 박히기 때문에 앵커 ID·거리·반평면이 하나라도 어긋나면 서버가 아예 뜨지 않게 했습니다.",
    ],
    tags: ["TypeScript", "Node.js", "UWB", "Trilateration", "SSE", "Signal Smoothing", "node:test"],
    thumb: "fallwatch",
    image: "assets/uwb-fall-alert.png",
  },
  {
    categories: ["ai"],
    featured: true,
    badge: "개인 프로젝트 · 운영 중",
    title: "KBO AI Brief — 야구 경기 정보 대시보드",
    role: "혼자 기획하고 개발",
    summary:
      "KBO 리그 경기를 실시간으로 따라가고, 2008년부터의 기록실과 우승 확률 예측까지 한 화면에서 보는 대시보드입니다. 경기 상세는 볼카운트와 주자 상황을 10초마다 갱신하고, 구장에서 측정한 투구 추적 데이터로 투수별 투구 분포를 스트라이크존 위에 그립니다. 데이터는 전부 네이버 스포츠의 비공개 API에서 오는데 문서가 없어서, 응답을 하나씩 열어 보며 맞췄습니다.",
    metrics: [
      { value: "20,000회", label: "우승 확률 시뮬레이션" },
      { value: "9/9", label: "2017~2025 예측 1순위 적중" },
      { value: "85개", label: "계산 함수 테스트" },
      { value: "15개", label: "API 라우트" },
    ],
    highlights: [
      "우승 확률 모델이 여섯 시즌 동안 조용히 망가져 있었습니다. 네이버가 WAR을 2017년부터만 주는데 없는 값이 0으로 와서, 2013년 이전에는 열 팀의 선수 뎁스가 전부 0.299로 같아졌습니다. 가중치 30%짜리 항이 팀을 구분하지 못한 겁니다. 이미 '과거 18시즌 검증'이라고 문서에 써 둔 뒤에 찾았고, 그 18시즌은 사실 서로 다른 세 모델이었습니다. 없는 항을 상수로 때우는 대신 남은 항끼리 가중치를 다시 정규화하게 고치고, 검증도 뎁스가 온전한 2017~2025 아홉 시즌으로 다시 냈습니다.",
      "정규시즌 순위를 승÷(승+패)로 계산하고 있었는데 2009년만 어긋났습니다. 그해는 무승부를 승률에 넣던 해라, 실제 1위는 KIA(81승 48패 4무, .609)인데 제 계산은 SK를 1위로 올리고 있었습니다. 연도별로 규정을 하드코딩하는 대신 두 규정을 모두 계산해 네이버가 준 값과 맞는 쪽을 고르게 했습니다.",
      "모든 네이버 요청에 브라우저인 척하는 User-Agent와 Referer를 붙이고 있었습니다. 정말 필요한지 재보니 헤더를 전부 빼도 200이 옵니다. 막혀 있지도 않은데 숨기고 있었던 겁니다. 13개 파일에 흩어져 있던 사본을 한 곳으로 모으고 앱 이름을 그대로 보내도록 바꿨습니다.",
      "계산 함수 테스트 85개를 쓰고 나서, 통과만 하는 테스트는 아닌지 보려고 앞서 겪은 버그 네 개를 코드에 다시 심어 봤습니다. 이닝 문자열을 Number로 파싱하기, 뎁스가 없을 때 재정규화 빼기, 2009년 승률 규정 빼기, 매직넘버를 승수 기준으로 두기. 네 개 전부 빨간불이 떴습니다.",
      "일정 API가 시범경기·정규시즌·포스트시즌을 구분해 주지 않습니다. 다 더하면 2026년 종료 경기가 694건인데 정규시즌은 634건이라, 순위표의 공식 승·패·무와 정확히 맞아떨어지는 연속 구간을 찾아 잘라냅니다. 못 찾으면 집계를 포기합니다. 틀린 숫자를 띄우는 것보다 낫습니다.",
      "선수 비교는 시대가 다른 기록을 그대로 맞대지 않고, 그 선수가 뛴 각 시즌의 리그 평균으로 보정한 ERA+와 OPS+를 함께 놓습니다. 다만 누가 더 나은 선수인지는 앱이 정하지 않는데, 종합 점수로 뭉뚱그리면 가중치를 제가 정한 셈이 되고 그럴 근거가 없기 때문입니다.",
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind", "OpenAI API", "Monte Carlo", "Vitest"],
    thumb: "kbo",
    image: "assets/kbo-ai-brief.png",
    links: [
      { label: "라이브 데모", href: "https://kbo-ai-brief-three.vercel.app" },
      { label: "GitHub 레포", href: "https://github.com/Jeon-byeong-yoon/kbo-ai-brief" },
      {
        label: "예측 모델 문서",
        href: "https://github.com/Jeon-byeong-yoon/kbo-ai-brief/blob/main/docs/PREDICTION.md",
      },
    ],
  },
  {
    categories: ["ai"],
    featured: true,
    badge: "경진대회 · 2025.10 ~ 11 · 4인 팀",
    title: "딥페이크 범죄 대응 AI 탐지 모델 — 얼굴 진위 판별",
    role: "데이터 구축 · 전처리 · 모델 실험",
    summary:
      "공식 학습 데이터셋이 없는 대회라 데이터를 직접 만드는 것부터가 과제였습니다. AI-Hub·FaceForensics++(C23)·DFDC·generated.photos를 섞어 구형 face swap부터 최신 생성형 딥페이크까지 분포에 담았고, 최종 학습셋은 fake 15,646 / real 16,000으로 맞췄습니다. 주최는 행정안전부·한국지능정보사회진흥원, 주관은 국립과학수사연구원입니다.",
    metrics: [
      { value: "상위 45%", label: "266팀 중 121위" },
      { value: "0.6175", label: "최종 Macro F1" },
      { value: "0.289 → 0.592", label: "데이터 구성만 바꿔 얻은 변화" },
      { value: "6종", label: "비교한 모델 계열" },
    ],
    highlights: [
      "모델보다 데이터가 성능을 갈랐습니다. 같은 계열 모델에서 생성형 AI 데이터를 넣고 얼굴 중심 크롭을 적용했더니 Macro F1이 0.289에서 0.592로 올랐습니다. 구조가 아니라 모델이 볼 수 있는 단서의 질이 바뀐 결과로 봤습니다.",
      "전처리를 바꿔도 점수가 움직이지 않는 구간이 반복됐습니다. 원인을 Real 과다로 인한 Fake recall 저하로 보고 있었는데, 실제로는 정적 이미지와 영상 프레임의 분포 차이가 더 근본이었습니다. 프레임에는 압축·블러·모션이 섞여 정지 이미지와 질이 다릅니다.",
      "그래서 시간 축을 쓰는 모델이 가장 높았습니다. ViT-B/16 0.5133, ConvNeXt-Tiny 0.5476, Swin V2-B 0.5748, EfficientNet-B4 0.5935를 거쳐 프레임 간 temporal 정보를 학습하는 3D CNN이 0.6175로 최고점이었습니다.",
      "리더보드에서 쓸 수 없는 모델을 걸렀습니다. validation은 안정적인데 제출 점수가 크게 어긋나는 모델, Real을 과다 예측해 Fake recall이 무너지는 모델은 제외했습니다. 정확도가 좋아 보여도 Fake를 놓치면 대회 목적과 맞지 않습니다.",
      "목표로 잡았던 100위 안에는 들지 못했습니다. 다만 공식 데이터셋이 없는 상태에서 수집·전처리·모델 선정·반복 제출까지 전 과정을 끝까지 돌려본 것이 남았습니다.",
    ],
    tags: ["Python", "3D CNN", "EfficientNet", "ConvNeXt", "Swin Transformer", "ViT", "Face Crop", "Macro F1"],
    thumb: "ai-detect",
    links: [{ label: "회고 글", href: "https://byoon2.tistory.com/18" }],
  },
  {
    categories: ["ai"],
    featured: true,
    badge: "개인 사이드 프로젝트 · 데이터 파이프라인",
    title: "소프트웨어 요구사항 대조 학습 데이터셋 구축",
    role: "혼자 기획하고 개발 — 데이터 정제 · Hard Pair 증강 · 5-Seed 검증",
    summary:
      "소프트웨어 요구사항 분석·분류에 쓸 대조 학습(Contrastive Learning)용 문장 쌍 데이터셋을 구축하는 파이프라인입니다. 공개 요구사항 데이터셋(PROMISE·PURE·FNFC) 사이의 파생 관계와 중복을 먼저 걷어내고, 어휘 유사도(TF-IDF)와 의미 유사도(Sentence Embedding) 4분면 분석으로 Hard Positive/Negative 쌍을 구성해 누수 없는 분할과 5-seed 교차 평가까지 수행했습니다.",
    metrics: [
      { value: "11,842쌍", label: "대조 학습 데이터셋 구축" },
      { value: "+0.0216", label: "교차 LLM 평가셋 PR-AUC 개선" },
      { value: "80/80건", label: "블라인드 검수 의미 일치율" },
      { value: "5-Seed", label: "품질 게이트(G1~G5) 통과" },
    ],
    highlights: [
      "기존 규칙 기반 증강(단어 치환)은 평균 어휘 유사도가 0.988로 너무 높아 모델이 어휘 일치만 보고 맞히는 한계가 있었습니다. 어휘 유사도는 낮추고 의미 유사도는 유지하는 LLM Hard Positive와 Corpus Mining 기반 Hard Negative(TF-IDF ≥ 0.50)로 4분면을 다시 채웠습니다.",
      "조동사(Modal)만 바꾼 증강 400건을 실험했을 때는 자연스러움 검수가 20/50건에 그치고 5개 시드 모두에서 교차 평가셋 PR-AUC가 낮아져 해당 경로를 종료했습니다.",
      "시간 조건·수량·행위자·극성 등 4개 비-Modal 의미 슬롯과 구문 재배열을 결합한 대칭 쌍을 설계해 블라인드 검수 의미 일치율 100%(80/80건), 자연스러움 92.5%(74/80건)로 사전 등록 품질 게이트(G1~G5)를 통과했고, 교차 LLM 평가셋에서 5개 시드 모두 PR-AUC(+0.0216)를 개선했습니다.",
    ],
    tags: ["Python", "PyTorch", "Sentence-Transformers", "scikit-learn", "pandas", "Contrastive Learning"],
    thumb: "reqdataset",
    image: "assets/requirements-similarity-table.svg",
    links: [{ label: "GitHub 레포", href: "https://github.com/Jeon-byeong-yoon/requirements-dataset" }],
  },
  {
    categories: ["db", "ai"],
    featured: true,
    badge: "개인 사이드 프로젝트 · MCP stdio 서버",
    title: "Code Smell Detection MCP — Python 정적 분석 MCP 서버",
    role: "혼자 기획하고 개발 — JSON-RPC 2.0 stdio 브리지 · 무의존성 ZIP 패키징 · 응답 정규화",
    summary:
      "Claude Code·Cursor·Codex·Antigravity 같은 IDE 에이전트에서 로컬 Python 프로젝트의 코드 스멜 정적 분석을 곧바로 실행할 수 있게 만든 MCP(Model Context Protocol) stdio 서버입니다. 엔드유저 PC에 Python이나 분석기를 따로 설치하지 않아도 로컬 .py 소스를 수집·압축해 분석 서비스로 전달하고, 결과를 에이전트가 읽기 좋은 구조로 정규화해 돌려줍니다.",
    metrics: [
      { value: "4종 IDE", label: "Claude · Cursor · Codex · Antigravity 호환" },
      { value: "0개", label: "엔드유저 Python · 분석기 설치 의존성" },
      { value: "2모드", label: "HTTP 원격 분석 · CLI 로컬 실행" },
      { value: "2,000파일", label: "상한 초과 시 부분 분석 차단 가드" },
    ],
    highlights: [
      "외부 압축 라이브러리 없이 Node 내장 zlib DEFLATE만으로 로컬 .py 파일을 모아 ZIP 바이너리를 직접 조립합니다(src/zip.ts). .git·venv·node_modules·심링크는 제외해 순환 참조나 의도치 않은 외부 반출을 막았습니다.",
      "파일 수(2,000개)나 총 크기(20MB) 상한을 넘으면 일부만 잘라 분석하지 않고 즉시 실패시킵니다. 조용히 잘라내면 에이전트와 사용자가 '코드 스멜이 없다'고 오해하기 때문입니다.",
      "분석기 서버가 지원하지 않는 only(특정 스멜 필터)·summaryOnly(요약 전용)·limitPerGroup(그룹당 개수 제한) 옵션을 MCP 프록시 계층에서 후처리해 에이전트의 컨텍스트 윈도우 낭비를 줄였습니다.",
      "CLI 모드에서는 하이픈(-)으로 시작하는 projectPath를 거부하고 shell: false로만 프로세스를 띄워 플래그·셸 주입을 원천 차단했습니다.",
    ],
    tags: ["TypeScript", "Node.js", "MCP", "JSON-RPC 2.0", "zlib DEFLATE", "Static Analysis"],
    thumb: "codesmell",
    image: "assets/codesmell-mcp-flow.svg",
    links: [{ label: "GitHub 레포", href: "https://github.com/Jeon-byeong-yoon/code-smell-detection-mcp" }],
  },
  {
    categories: ["ai"],
    title: "119 신고 건수 예측",
    summary:
      "소방 데이터에 기상청 날씨 데이터를 붙이고, 12개 지점마다 전처리를 따로 짜서 LSTM 시계열 예측 모델을 만들었습니다.",
    tags: ["TensorFlow", "Keras", "LSTM"],
    thumb: "forecast",
  },
  {
    categories: ["db"],
    title: "헬스케어 DB 설계",
    summary:
      "사용자, 신체 정보, 활동, 수면, 영양, 체중을 각각 엔터티로 나누고 PK/FK 관계를 잡아 관계형 데이터베이스를 설계했습니다.",
    tags: ["MySQL", "ERD", "SQL"],
    thumb: "database",
  },
  {
    categories: ["design", "competition"],
    featured: true,
    badge: "제23회 학술제(졸업프로젝트 발표대회) 장려상 · 25팀 중 4위(상위 16%) · 5인 팀",
    title: "CodeVi — 코드 구조 시각화 플랫폼",
    role: "품질 메트릭 API와 상세 시각화 화면 담당",
    summary:
      "소스 코드에서 AST를 뽑아 디렉터리부터 함수까지의 계층을 인터랙티브 그래프로 그리고, 복잡도와 결합도 같은 품질 지표를 함께 얹는 플랫폼입니다. Jenkins가 빌드를 마치면 웹훅으로 스냅샷이 쌓입니다. 저는 백엔드의 품질 메트릭 API와, 그 결과를 그리는 상세 시각화 화면을 맡았습니다. 제23회 소프트웨어융합학과 학술제(졸업프로젝트 발표대회)에서 전체 25팀 중 4위로 장려상을 받았습니다.",
    metrics: [
      { value: "25팀 중 4위", label: "제23회 학술제 장려상 (상위 16%)" },
      { value: "4종", label: "AST 추출 언어" },
      { value: "9개", label: "코드 품질 메트릭" },
      { value: "2,600개", label: "검증한 노드 규모" },
      { value: "80노드", label: "초기 펼침 예산" },
    ],
    highlights: [
      "노드가 3,000개를 넘는 스냅샷에서 dagre가 형제를 전부 한 줄로 늘어놓아, 디렉터리 140개만으로도 폭이 수천 픽셀짜리 띠가 되고 화면을 맞추면 아무것도 읽히지 않았습니다. 자식 블록을 폭 기준으로 줄바꿈해 블록 비율을 2.4 대 1쯤으로 유지하는 레이아웃을 따로 짜서 갈아 끼웠습니다.",
      "전체 그래프는 스냅샷당 한 번만 계산하고 화면에는 펼쳐진 노드만 배치합니다. 처음에는 80노드 예산 안에서 디렉터리를 너비 우선으로 자동으로 펼쳐 두고, 노드의 +N 버튼이나 더블클릭으로 열고 닫습니다.",
      "검색은 접혀 있는 노드까지 포함해 전체 그래프를 훑습니다. 찾은 노드의 조상 경로를 자동으로 펼친 뒤 그 노드와 직계 자식이 화면에 꽉 차도록 맞춥니다. 접혀서 안 보이면 못 찾은 것이나 마찬가지입니다.",
      "처음 구현은 화면이 통째로 빈 채 Maximum update depth exceeded로 죽었습니다. React Flow가 prop의 identity가 바뀔 때마다 스토어를 동기로 갱신하는데, 페이지가 인라인 콜백을 넘기고 있어 렌더마다 순환이 돌았습니다. 넘기는 콜백을 전부 고정하고 객체 prop을 모듈 상수로 올려 끊었습니다.",
      "펼침이나 검색 직후 화면 맞추기가 빈 화면으로 가던 것은, 새로 추가된 노드가 아직 측정되기 전에 실행돼 경계가 어긋난 탓이었습니다. 맞추기 요청을 순번 상태로 두고 대상 노드의 폭이 채워진 뒤에만 소비하게 했습니다.",
      "백엔드에서는 API Key 인증 가드와 분석 실행·조회 API로 메트릭 서비스를 세우고, 에이전트가 같은 경로를 쓰도록 stdio 기반 MCP 래퍼까지 붙였습니다. 그 전에는 카카오 소셜 로그인과 전역 응답 포맷 통일, ZIP 업로드 분석 프록시를 맡았습니다.",
    ],
    tags: ["NestJS", "React 19", "TypeScript", "React Flow", "Tree-sitter", "MySQL", "MCP"],
    thumb: "codevi",
    image: "assets/codevi-metrics.png",
  },
  {
    categories: ["other"],
    featured: true,
    title: "뉴노멀 화재대피체험 시뮬레이터",
    role: "프로젝트",
    summary: "",
    tags: [],
    thumb: "newnormal",
    image: "assets/exrunner-hero.png",
  },
];

const projectGrid = document.querySelector("#projectGrid");
const categoryButtons = [...document.querySelectorAll(".tab")];

const projectDisplay = {
  leakdash: {
    title: "한일전기 품질 대시보드",
    intro: "펌프 리크 검사 기록을 표준화해 모델별 불량률과 품질 변화를 살펴보는 현장 대시보드입니다.",
  },
  aimers: {
    title: "투구 제구 성공 확률 예측",
    intro: "데이터와 실험을 다시 설계해 공식 기준 점수보다 182.5점 높였습니다.",
  },
  fallwatch: {
    title: "착용형 UWB 낙상 관제",
    intro: "층별 위치와 가속도·LightGBM 기반 낙상을 실시간 관제하고, 사생활 구역에서는 위치 정보 없이 낙상만 감지합니다.",
  },
  kbo: {
    title: "KBO AI Brief",
    intro: "실시간 경기, 기록실, 우승 확률을 한 화면에 모은 야구 대시보드입니다.",
  },
  "ai-detect": {
    title: "AI 딥페이크 탐지",
    intro: "데이터 구성과 얼굴 크롭을 바꿔 탐지 Macro F1을 0.289에서 0.592로 높였습니다.",
  },
  reqdataset: {
    title: "요구사항 대조 학습 데이터셋",
    intro: "공개 소프트웨어 요구사항의 중복을 제거하고, 표현이 달라도 의미가 같거나 표현이 비슷해도 의미가 다른 문장 쌍을 만들어 대조 학습용 데이터셋을 구축했습니다.",
  },
  codesmell: {
    title: "Code Smell Detection MCP",
    intro: "IDE 코딩 에이전트가 별도 분석기 설치 없이 로컬 Python 프로젝트의 코드 스멜 정적 분석을 호출하도록 연결하는 MCP stdio 서버입니다.",
  },
  forecast: {
    title: "119 신고량 예측",
    intro: "기상 데이터와 신고 이력으로 12개 지점의 수요를 예측했습니다.",
  },
  database: {
    title: "헬스케어 DB 설계",
    intro: "건강 기록을 관리하기 위한 관계형 데이터 구조를 설계했습니다.",
  },
  codevi: {
    title: "CodeVi — 코드 구조 시각화",
    intro: "소스 코드에서 추출한 AST(추상 구문 트리)를 인터랙티브 그래프로 시각화합니다. 개발자는 그래프에서 코드 구조와 의존성을 탐색하고 품질 지표를 확인할 수 있습니다.",
  },
  newnormal: {
    title: "뉴노멀 화재대피체험 시뮬레이터",
    intro: "2,824만 스플랫 실사 공간에 물리 기반 화재·연기를 구현하고, 운영자 통제 아래 체험자의 초기 진화와 대피를 훈련하는 UE5.8 시뮬레이터입니다.",
  },
};

const categoryLabels = {
  internship: "INDUSTRY",
  ai: "AI · DATA",
  competition: "CHALLENGE",
  db: "SYSTEMS",
  design: "PRODUCT",
  other: "PROJECT",
};

const smallProjectThumbs = new Set(["ai-detect", "forecast", "database"]);
const smallProjectList = document.querySelector("#smallProjectList");
const smallProjectsSection = document.querySelector("#smallProjects");

function createSmallProject(project) {
  const item = document.createElement("article");
  item.className = "small-project-item";

  const title = document.createElement("h4");
  title.textContent = projectDisplay[project.thumb].title;

  const summary = document.createElement("p");
  summary.textContent = projectDisplay[project.thumb].intro;

  const category = document.createElement("span");
  category.textContent = categoryLabels[project.categories[0]];
  if (project.links?.length) {
    item.replaceChildren(category, title, summary, createLinkList(project.links.slice(0, 1)));
  } else {
    item.replaceChildren(category, title, summary);
  }
  return item;
}

function createMetricList(metrics) {
  const list = document.createElement("dl");
  list.className = "project-metrics";

  metrics.forEach((metric) => {
    const item = document.createElement("div");
    const value = document.createElement("dt");
    value.textContent = metric.value;
    const label = document.createElement("dd");
    label.textContent = metric.label;
    item.replaceChildren(value, label);
    list.append(item);
  });

  return list;
}

function createHighlightList(highlights) {
  const list = document.createElement("ul");
  list.className = "project-highlights";
  list.replaceChildren(
    ...highlights.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }),
  );

  return list;
}

function createLinkList(links) {
  const list = document.createElement("div");
  list.className = "project-links";
  list.replaceChildren(
    ...links.map((link) => {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = link.label;

      const arrow = document.createElement("span");
      arrow.textContent = "↗";
      anchor.append(" ", arrow);

      return anchor;
    }),
  );

  return list;
}

function createProjectCard(project, positionIndex) {
  const card = document.createElement("article");
  card.className = "project-card is-featured";
  card.dataset.category = project.categories.join(" ");

  const thumb = document.createElement("div");
  thumb.className = `project-thumb ${project.thumb}`;
  thumb.setAttribute("role", "img");
  thumb.setAttribute("aria-label", `${projectDisplay[project.thumb].title} 대표 이미지 자리`);

  if (project.image) {
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `${projectDisplay[project.thumb].title} 프로젝트 화면`;
    thumb.append(image);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "project-image-placeholder";
    const number = document.createElement("span");
    number.className = "placeholder-number";
    number.textContent = String(positionIndex + 1).padStart(2, "0");
    const note = document.createElement("span");
    note.className = "placeholder-note";
    note.textContent = "대표 이미지 추가 예정";
    placeholder.replaceChildren(number, note);
    thumb.append(placeholder);
  }

  const content = document.createElement("div");
  content.className = "project-content";

  const index = document.createElement("p");
  index.className = "project-index";
  index.textContent = `PROJECT ${String(positionIndex + 1).padStart(2, "0")} · ${categoryLabels[project.categories[0]] || "PROJECT"}`;

  const title = document.createElement("h3");
  title.textContent = projectDisplay[project.thumb].title;

  const summary = document.createElement("p");
  summary.className = "project-summary";
  summary.textContent = projectDisplay[project.thumb].intro;

  const metric = project.metrics?.[0];
  if (metric) {
    const proof = document.createElement("p");
    proof.className = "project-proof";
    proof.innerHTML = `<strong>${metric.value}</strong><span>${metric.label}</span>`;
    content.append(index, title, summary, proof);
  } else {
    content.append(index, title, summary);
  }

  if (project.links) {
    content.append(createLinkList(project.links.slice(0, 1)));
  }

  card.replaceChildren(thumb, content);

  return card;
}

function renderProjects(category = "all") {
  const mainProjects = projects.filter((project) => !smallProjectThumbs.has(project.thumb));
  const visibleProjects =
    category === "all"
      ? mainProjects
      : mainProjects.filter((project) => project.categories.some((item) => item.trim().toLowerCase() === category));

  projectGrid.replaceChildren(...visibleProjects.map((project, index) => createProjectCard(project, index)));
  const secondary = projects.filter(
    (project) => smallProjectThumbs.has(project.thumb) && (category === "all" || project.categories.includes(category))
  );
  smallProjectList.replaceChildren(...secondary.map(createSmallProject));
  smallProjectsSection.hidden = secondary.length === 0;
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    categoryButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderProjects(category);
  });
});

renderProjects();
