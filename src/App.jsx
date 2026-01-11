// 메인 대시보드 화면 컴포넌트
// Figma "TREND SCOPE"를 참고하여 실시간 검색어, 카테고리, 스포츠 랭킹을 표시합니다.

import { useEffect, useMemo, useState } from 'react'
import './App.css'

const MOCK_REALTIME_KEYWORDS = [
  { term: '넷플릭스 신규 OTT 드라마', change: '+4', tag: 'OTT · 화제' },
  { term: '틱톡 밈 #도시락챌린지', change: '+7', tag: 'SNS · 급상승' },
  { term: '유튜브 숏츠 신곡 요약', change: '+2', tag: 'YouTube · 음악' },
  { term: '주말 근교 카페 추천', change: '+5', tag: '위치 기반 · 라이프' },
  { term: '스포티파이 차트 역주행', change: '+1', tag: '음악 · 차트' },
  { term: 'OTT 다큐멘터리 1위', change: '+3', tag: 'OTT · 다큐' },
  { term: '틱톡 브랜드 챌린지', change: '+6', tag: 'SNS · 캠페인' },
  { term: '동네 맛집 실시간 예약', change: '+8', tag: '맛집 · 예약' },
  { term: 'K-리그 유망주 하이라이트', change: '+2', tag: '스포츠 · 영상' },
  { term: '메타버스 콘서트 일정', change: '+4', tag: '이슈 · 이벤트' },
]

const MOCK_DISCOVERY_CATEGORIES = [
  {
    id: 'ott',
    label: 'OTT',
    description: '플랫폼별 화제작 TOP10',
    iconLabel: 'OTT',
    iconAccent: '#8b5cf6',
    items: [
      {
        rank: 1,
        title: '더 퍼스트 미션',
        detail: '넷플릭스 · 98% 긍정 반응',
        delta: '+14,231 언급',
      },
      {
        rank: 2,
        title: '시그널 시즌2 티저',
        detail: '티빙 · 공개 임박',
        delta: '+9,820 언급',
      },
      {
        rank: 3,
        title: '우주를 건너는 아이',
        detail: '디즈니+ · 가족 판타지',
        delta: '+7,105 언급',
      },
      {
        rank: 4,
        title: '익명 인터뷰',
        detail: '웨이브 · 다큐멘터리',
        delta: '+5,011 언급',
      },
      {
        rank: 5,
        title: '공존 프로젝트',
        detail: '왓챠 · 환경 스토리',
        delta: '+4,233 언급',
      },
      {
        rank: 6,
        title: '코지 미스터리',
        detail: '넷플릭스 · 주간 3위',
        delta: '+3,104 언급',
      },
      {
        rank: 7,
        title: '라이브 온 스테이지',
        detail: '쿠팡플레이 · 콘서트 실황',
        delta: '+2,950 언급',
      },
      {
        rank: 8,
        title: '서늘한 총서',
        detail: '티빙 · 범죄 스릴러',
        delta: '+2,704 언급',
      },
      {
        rank: 9,
        title: '커넥션 아카이브',
        detail: '디즈니+ · SF 인사이트',
        delta: '+2,110 언급',
      },
      {
        rank: 10,
        title: '허니 브런치 클럽',
        detail: '웨이브 · 힐링 예능',
        delta: '+1,994 언급',
      },
    ],
  },
  {
    id: 'sns',
    label: 'SNS',
    description: 'SNS 챌린지 & 해시태그',
    iconLabel: 'SNS',
    iconAccent: '#06b6d4',
    items: [
      { rank: 1, title: '#오늘의도시락', detail: '틱톡 · 6.2억 뷰', delta: '+32,400 언급' },
      { rank: 2, title: '#썸머릴레이댄스', detail: '릴스 · 글로벌 참여', delta: '+21,310 언급' },
      { rank: 3, title: '#OOTD4컷', detail: '인스타그램 · 패션', delta: '+18,200 언급' },
      { rank: 4, title: '#브이로그30초', detail: '틱톡 · 숏폼', delta: '+14,900 언급' },
      { rank: 5, title: '#캠핑포토', detail: '핀터레스트 · 갤러리', delta: '+12,450 언급' },
      { rank: 6, title: '#디깅사운드', detail: '틱톡 · 음악', delta: '+10,050 언급' },
      { rank: 7, title: '#우리동네샵', detail: '인스타그램 · 로컬', delta: '+8,730 언급' },
      { rank: 8, title: '#슬로우모션챌린지', detail: '릴스 · 필터', delta: '+7,420 언급' },
      { rank: 9, title: '#브랜드합작', detail: '틱톡 · 캠페인', delta: '+6,180 언급' },
      { rank: 10, title: '#오늘음악', detail: '스레드 · 음악', delta: '+5,704 언급' },
    ],
  },
  {
    id: 'video',
    label: '유튜브·틱톡',
    description: '숏폼 & 롱폼 콘텐츠',
    iconLabel: 'YT/TK',
    iconAccent: '#ef4444',
    items: [
      { rank: 1, title: '하루 5분 셀프 리셋', detail: 'YouTube · well-being', delta: '+41,200 언급' },
      { rank: 2, title: '틱톡 과몰입 사운드', detail: 'TikTok · 트렌드', delta: '+28,950 언급' },
      { rank: 3, title: 'UHD 여행 브이로그', detail: 'YouTube · Travel', delta: '+24,180 언급' },
      { rank: 4, title: '게임 하이라이트 컷', detail: 'TikTok · eSports', delta: '+19,440 언급' },
      { rank: 5, title: '채식 레시피 10선', detail: 'YouTube · Food', delta: '+17,003 언급' },
      { rank: 6, title: '틱톡룩북 챌린지', detail: 'TikTok · Fashion', delta: '+15,603 언급' },
      { rank: 7, title: '스마트워크 루틴', detail: 'YouTube · Work', delta: '+12,230 언급' },
      { rank: 8, title: '숏폼 뉴스 브리핑', detail: 'TikTok · News', delta: '+11,504 언급' },
      { rank: 9, title: 'AI 커버 메들리', detail: 'YouTube · Music', delta: '+9,780 언급' },
      { rank: 10, title: '틱톡 펫 스토리', detail: 'TikTok · Pet', delta: '+8,941 언급' },
    ],
  },
  {
    id: 'music',
    label: '음악',
    description: '차트 역주행 & 신곡',
    iconLabel: 'MUSIC',
    iconAccent: '#22c55e',
    items: [
      { rank: 1, title: '밤의 산책', detail: '스포티파이 · 역주행', delta: '+59,210 스트리밍' },
      { rank: 2, title: 'WAVE (feat. you)', detail: '멜론 · 급상승', delta: '+33,980 스트리밍' },
      { rank: 3, title: '달빛에도 피는 꽃', detail: '지니 · 감성', delta: '+28,440 스트리밍' },
      { rank: 4, title: '기억의 파도', detail: '애플뮤직 · 플레이리스트', delta: '+24,100 스트리밍' },
      { rank: 5, title: 'RUN RUN RUN', detail: '벅스 · 운동', delta: '+20,890 스트리밍' },
      { rank: 6, title: 'Sunday Loop', detail: '유튜브뮤직 · Lo-fi', delta: '+19,203 스트리밍' },
      { rank: 7, title: '빛이 되는 말', detail: '플로 · 발라드', delta: '+17,555 스트리밍' },
      { rank: 8, title: 'City Dive', detail: '스포티파이 · EDM', delta: '+15,344 스트리밍' },
      { rank: 9, title: '미완성 편지', detail: '멜론 · OST', delta: '+14,011 스트리밍' },
      { rank: 10, title: 'Aurora Day', detail: '지니 · 팝', delta: '+12,770 스트리밍' },
    ],
  },
  {
    id: 'local',
    label: '주변 맛집',
    description: '위치 기반 예약 트렌드',
    iconLabel: 'LOCAL',
    iconAccent: '#f97316',
    items: [
      { rank: 1, title: '성수 해질녘 파스타', detail: '서울 · 예약 97%', delta: '+1,902 건' },
      { rank: 2, title: '홍대 스탠딩 스시바', detail: '서울 · 웨이팅', delta: '+1,544 건' },
      { rank: 3, title: '동탄 화덕 베이커리', detail: '경기 · 가족', delta: '+1,420 건' },
      { rank: 4, title: '광안리 비건 그릴', detail: '부산 · 여행', delta: '+1,288 건' },
      { rank: 5, title: '제주 숲속 카페', detail: '제주 · 힐링', delta: '+1,110 건' },
      { rank: 6, title: '압구정 다이닝 바', detail: '서울 · 야경', delta: '+1,002 건' },
      { rank: 7, title: '대구 24시 곰탕집', detail: '대구 · 로컬맛집', delta: '+921 건' },
      { rank: 8, title: '울산 동해안 횟집', detail: '울산 · 인기', delta: '+877 건' },
      { rank: 9, title: '천안 브런치 마켓', detail: '충청 · 주말', delta: '+822 건' },
      { rank: 10, title: '분당 루프탑 비스트로', detail: '경기 · 모임', delta: '+790 건' },
    ],
  },
]

const MOCK_SPORTS_RANKING = {
  ufc: {
    name: 'UFC',
    description: 'P4P 공식 랭킹',
    badge: '격투기',
    logoText: 'UFC',
    color: '#dc2626',
    listKey: 'fighters',
    data: {
      fighters: [
        { rank: 1, label: '알렉산더 볼카노프스키', meta: '26승 2패 · 페더급' },
        { rank: 2, label: '이슬람 마카체프', meta: '25승 1패 · 라이트급' },
        { rank: 3, label: '존 존스', meta: '27승 1패 · 헤비급' },
        { rank: 4, label: '숀 오말리', meta: '18승 1패 · 밴텀급' },
        { rank: 5, label: '레온 에드워즈', meta: '21승 3패 · 웰터급' },
        { rank: 6, label: '일리어 토푸리아', meta: '15승 무패 · 페더급' },
        { rank: 7, label: '알자메인 스털링', meta: '23승 4패 · 페더급' },
        { rank: 8, label: '맥스 할로웨이', meta: '26승 7패 · 페더급' },
        { rank: 9, label: '찰스 올리베이라', meta: '34승 9패 · 라이트급' },
        { rank: 10, label: '카마루 우스만', meta: '20승 4패 · 웰터급' },
      ],
    },
  },
  epl: {
    name: '잉글리시 프리미어리그',
    description: '2024-25 시즌',
    badge: '축구',
    logoText: 'EPL',
    color: '#7c3aed',
    tabs: [
      { value: 'teams', label: '팀' },
      { value: 'players', label: '선수' },
    ],
    data: {
      teams: [
        { rank: 1, label: '맨체스터 시티', meta: '승점 68 · 1위' },
        { rank: 2, label: '리버풀', meta: '승점 66 · 2위' },
        { rank: 3, label: '아스널', meta: '승점 64 · 3위' },
        { rank: 4, label: '토트넘', meta: '승점 60 · 4위' },
        { rank: 5, label: '맨체스터 Utd', meta: '승점 56 · 5위' },
        { rank: 6, label: '첼시', meta: '승점 54 · 6위' },
        { rank: 7, label: '뉴캐슬', meta: '승점 51 · 7위' },
        { rank: 8, label: '브라이튼', meta: '승점 48 · 8위' },
        { rank: 9, label: '웨스트햄', meta: '승점 47 · 9위' },
        { rank: 10, label: '애스턴빌라', meta: '승점 45 · 10위' },
      ],
      players: [
        { rank: 1, label: '얼링 홀란드', meta: '24골 · 맨시티' },
        { rank: 2, label: '손흥민', meta: '18골 · 토트넘' },
        { rank: 3, label: '모하메드 살라', meta: '17골 · 리버풀' },
        { rank: 4, label: '부카요 사카', meta: '15골 · 아스널' },
        { rank: 5, label: '다윈 누녜스', meta: '14골 · 리버풀' },
        { rank: 6, label: '필 포든', meta: '13골 · 맨시티' },
        { rank: 7, label: '올리 왓킨스', meta: '12골 · 애스턴빌라' },
        { rank: 8, label: '알렉산더 이삭', meta: '11골 · 뉴캐슬' },
        { rank: 9, label: '제임스 매디슨', meta: '10골 · 토트넘' },
        { rank: 10, label: '루이스 디아스', meta: '9골 · 리버풀' },
      ],
    },
  },
  mls: {
    name: '미국 사커 리그 (MLS)',
    description: '정규 시즌 동향',
    badge: '축구',
    logoText: 'MLS',
    color: '#0ea5e9',
    tabs: [
      { value: 'teams', label: '팀' },
      { value: 'players', label: '선수' },
    ],
    data: {
      teams: [
        { rank: 1, label: '인터 마이애미', meta: '승점 54 · 동부 1위' },
        { rank: 2, label: 'LA FC', meta: '승점 52 · 서부 1위' },
        { rank: 3, label: '애틀랜타 Utd', meta: '승점 49 · 동부' },
        { rank: 4, label: '시애틀 사운더스', meta: '승점 46 · 서부' },
        { rank: 5, label: '올랜도 시티', meta: '승점 44 · 동부' },
        { rank: 6, label: '휴스턴 다이너모', meta: '승점 42 · 서부' },
        { rank: 7, label: 'FC 신시내티', meta: '승점 41 · 동부' },
        { rank: 8, label: '필라델피아 유니온', meta: '승점 40 · 동부' },
        { rank: 9, label: '포틀랜드 팀버스', meta: '승점 38 · 서부' },
        { rank: 10, label: '뉴욕 레드불스', meta: '승점 36 · 동부' },
      ],
      players: [
        { rank: 1, label: '리오넬 메시', meta: '21골 · 인터 마이애미' },
        { rank: 2, label: '카를로스 벨라', meta: '17골 · LA FC' },
        { rank: 3, label: '조던 모리스', meta: '15골 · 시애틀' },
        { rank: 4, label: '루이스 수아레스', meta: '14골 · 인터 마이애미' },
        { rank: 5, label: '크리스티안 아란고', meta: '13골 · 휴스턴' },
        { rank: 6, label: '알미론 바레알', meta: '12골 · FC 신시내티' },
        { rank: 7, label: '디에고 로시', meta: '11골 · 콜럼버스' },
        { rank: 8, label: '하니 무크타르', meta: '10골 · 내슈빌' },
        { rank: 9, label: '브랜든 바스케스', meta: '9골 · 몬테레이' },
        { rank: 10, label: '다니엘 살로이', meta: '8골 · 스포팅KC' },
      ],
    },
  },
  bundesliga: {
    name: '분데스리가',
    description: '2024-25 시즌',
    badge: '축구',
    logoText: 'BL',
    color: '#ef4444',
    tabs: [
      { value: 'teams', label: '팀' },
      { value: 'players', label: '선수' },
    ],
    data: {
      teams: [
        { rank: 1, label: '바이에른 뮌헨', meta: '승점 67 · 1위' },
        { rank: 2, label: '바이어 레버쿠젠', meta: '승점 65 · 2위' },
        { rank: 3, label: 'RB 라이프치히', meta: '승점 60 · 3위' },
        { rank: 4, label: '슈투트가르트', meta: '승점 57 · 4위' },
        { rank: 5, label: '보루시아 도르트문트', meta: '승점 54 · 5위' },
        { rank: 6, label: '프라이부르크', meta: '승점 49 · 6위' },
        { rank: 7, label: '볼프스부르크', meta: '승점 45 · 7위' },
        { rank: 8, label: '호펜하임', meta: '승점 42 · 8위' },
        { rank: 9, label: '프랑크푸르트', meta: '승점 40 · 9위' },
        { rank: 10, label: '묀헨글라드바흐', meta: '승점 38 · 10위' },
      ],
      players: [
        { rank: 1, label: '해리 케인', meta: '25골 · 바이에른' },
        { rank: 2, label: '플로리안 비르츠', meta: '17골 · 레버쿠젠' },
        { rank: 3, label: '루카스 은메차', meta: '15골 · 볼프스부르크' },
        { rank: 4, label: '세르주 그나브리', meta: '14골 · 바이에른' },
        { rank: 5, label: '자말 무시알라', meta: '13골 · 바이에른' },
        { rank: 6, label: '로이스 오펜하임', meta: '12골 · 호펜하임' },
        { rank: 7, label: '유스파 우아', meta: '11골 · 슈투트가르트' },
        { rank: 8, label: '마르코 로이스', meta: '10골 · 도르트문트' },
        { rank: 9, label: '지오바니 레이나', meta: '9골 · 도르트문트' },
        { rank: 10, label: '케빈 볼란트', meta: '8골 · 우니온' },
      ],
    },
  },
  ligue1: {
    name: '리그 1',
    description: '프랑스 리그 · 2024-25',
    badge: '축구',
    logoText: 'L1',
    color: '#fde047',
    tabs: [
      { value: 'teams', label: '팀' },
      { value: 'players', label: '선수' },
    ],
    data: {
      teams: [
        { rank: 1, label: '파리 생제르맹', meta: '승점 70 · 1위' },
        { rank: 2, label: '모나코', meta: '승점 64 · 2위' },
        { rank: 3, label: '릴 OSC', meta: '승점 60 · 3위' },
        { rank: 4, label: '랭스', meta: '승점 55 · 4위' },
        { rank: 5, label: '니스', meta: '승점 52 · 5위' },
        { rank: 6, label: '리옹', meta: '승점 48 · 6위' },
        { rank: 7, label: '렌', meta: '승점 46 · 7위' },
        { rank: 8, label: '낭트', meta: '승점 44 · 8위' },
        { rank: 9, label: '몽펠리에', meta: '승점 42 · 9위' },
        { rank: 10, label: '브레스트', meta: '승점 40 · 10위' },
      ],
      players: [
        { rank: 1, label: '킬리안 음바페', meta: '26골 · PSG' },
        { rank: 2, label: '존나단 데이비드', meta: '19골 · 릴' },
        { rank: 3, label: '위삼 벤 예데르', meta: '16골 · 모나코' },
        { rank: 4, label: '테렘 모피', meta: '15골 · 니스' },
        { rank: 5, label: '올리비에 지루', meta: '13골 · 렌' },
        { rank: 6, label: '바페 팀비 고미스', meta: '12골 · 랭스' },
        { rank: 7, label: '브래들리 바콜라', meta: '11골 · PSG' },
        { rank: 8, label: '모제스 사이먼', meta: '10골 · 낭트' },
        { rank: 9, label: '가지노 라모스', meta: '9골 · 마르세유' },
        { rank: 10, label: '이즈마일라 사르', meta: '8골 · 마르세유' },
      ],
    },
  },
}

function App() {
  const [realtimeKeywords, setRealtimeKeywords] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('ott')
  const [sportsRanking, setSportsRanking] = useState({})
  const [sportsTabs, setSportsTabs] = useState({})

  useEffect(() => {
    // TODO: 실시간 API 연동 시 fetch/axios로 교체
    setRealtimeKeywords(MOCK_REALTIME_KEYWORDS)
    setCategories(MOCK_DISCOVERY_CATEGORIES)
    setSportsRanking(MOCK_SPORTS_RANKING)

    const initialTabs = Object.entries(MOCK_SPORTS_RANKING).reduce(
      (acc, [key, value]) => {
        if (value.tabs?.length) {
          acc[key] = value.tabs[0].value
        }
        return acc
      },
      {},
    )
    setSportsTabs(initialTabs)
  }, [])

  const currentCategory = useMemo(
    () => categories.find((category) => category.id === selectedCategory),
    [categories, selectedCategory],
  )

  const otherCategoryItems = currentCategory?.items.slice(1) ?? []

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId)
  }

  const handleSportsTabChange = (leagueKey, tabValue) => {
    setSportsTabs((prev) => ({
      ...prev,
      [leagueKey]: tabValue,
    }))
  }

  return (
    <div className="wgo-app">
      <header className="wgo-hero">
        <div className="wgo-hero-text">
          <div className="wgo-logo">
            <span className="wgo-logo-mark" aria-hidden="true">
              WGO
            </span>
            <div>
              <p className="wgo-logo-label">WGO</p>
              <p className="wgo-logo-desc">실시간 트렌드 대시보드</p>
            </div>
          </div>
          <p className="wgo-hero-heading">실시간 트렌드와 인기 순위를 한눈에</p>
          <p className="wgo-hero-sub">
            OTT · SNS · 음악 · 주변 맛집 · 글로벌 스포츠까지, 지금 가장 뜨거운 이슈를
            한 번에 확인해 보세요.
          </p>
        </div>
        <div className="wgo-hero-meta">
          <div className="wgo-hero-chip">데이터 자동 갱신 (1분)</div>
          <div className="wgo-hero-chip">맞춤 알림 베타</div>
        </div>
      </header>

      <main className="wgo-main">
        {/* 실시간 검색어 */}
        <section className="wgo-section">
          <div className="section-head">
            <div>
              <p className="section-label">실시간 검색어</p>
              <h2 className="section-title">TOP 10 키워드 스트림</h2>
            </div>
            <button className="secondary-link" type="button">
              전체 보기
            </button>
          </div>

          <ol className="realtime-list" aria-label="실시간 검색어 10위까지">
            {realtimeKeywords.map((keyword, index) => (
              <li key={keyword.term} className="realtime-item">
                <span className="realtime-rank">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="realtime-body">
                  <p className="realtime-term">{keyword.term}</p>
                  <p className="realtime-meta">{keyword.tag}</p>
                </div>
                <span className="realtime-change">{keyword.change}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 카테고리 탐색 */}
        <section className="wgo-section">
          <div className="section-head">
            <div>
              <p className="section-label">카테고리 탐색</p>
              <h2 className="section-title">OTT · SNS · 유튜브/틱톡 · 음악 · 주변 맛집</h2>
            </div>
          </div>

          <div className="category-tabs" role="tablist" aria-label="콘텐츠 카테고리">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`category-tab ${
                  selectedCategory === category.id ? 'active' : ''
                }`}
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => handleCategoryClick(category.id)}
              >
                <span
                  className="category-icon"
                  style={{ background: category.iconAccent }}
                  aria-hidden="true"
                >
                  {category.iconLabel}
                </span>
                <div className="category-tab-text">
                  <p className="category-tab-label">{category.label}</p>
                  <p className="category-tab-desc">{category.description}</p>
                </div>
              </button>
            ))}
          </div>

          {currentCategory && (
            <div className="category-content" role="tabpanel">
              <article className="category-featured">
                <div className="category-featured-badge">1위</div>
                <p className="category-featured-title">{currentCategory.items[0].title}</p>
                <p className="category-featured-detail">{currentCategory.items[0].detail}</p>
                <p className="category-featured-delta">{currentCategory.items[0].delta}</p>
              </article>

              <div className="category-rank-grid">
                {otherCategoryItems.map((item) => (
                  <article key={item.rank} className="category-rank-card">
                    <div className="category-rank-meta">
                      <span className="category-rank-number">#{item.rank}</span>
                      <p className="category-rank-title">{item.title}</p>
                    </div>
                    <p className="category-rank-detail">{item.detail}</p>
                    <p className="category-rank-delta">{item.delta}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 스포츠 랭킹 */}
        <section className="wgo-section">
          <div className="section-head">
            <div>
              <p className="section-label">스포츠 랭킹</p>
              <h2 className="section-title">UFC · EPL · MLS · 분데스리가 · 리그 1</h2>
            </div>
          </div>

          <div className="sports-grid">
            {Object.entries(sportsRanking).map(([leagueKey, league]) => {
              const currentTab = sportsTabs[leagueKey] ?? league.listKey ?? 'teams'
              const currentList =
                league.data[currentTab] ?? league.data[league.listKey] ?? []

              return (
                <article key={leagueKey} className="sports-card">
                  <header className="sports-card-head">
                    <div className="sports-brand">
                      <span
                        className="sports-logo"
                        style={{ borderColor: league.color }}
                        aria-hidden="true"
                      >
                        {league.logoText}
                      </span>
                      <div>
                        <p className="sports-league-name">{league.name}</p>
                        <p className="sports-league-desc">{league.description}</p>
                      </div>
                    </div>
                    {league.tabs?.length ? (
                      <div className="sports-tabs" role="tablist">
                        {league.tabs.map((tab) => (
                          <button
                            key={tab.value}
                            type="button"
                            className={`sports-tab ${
                              currentTab === tab.value ? 'active' : ''
                            }`}
                            role="tab"
                            aria-selected={currentTab === tab.value}
                            onClick={() => handleSportsTabChange(leagueKey, tab.value)}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span className="sports-badge">{league.badge}</span>
                    )}
                  </header>

                  <ol className="sports-list" aria-label={`${league.name} 순위`}>
                    {currentList.map((item) => (
                      <li key={`${leagueKey}-${currentTab}-${item.rank}`} className="sports-row">
                        <span className="sports-rank">{item.rank}</span>
                        <div className="sports-row-body">
                          <p className="sports-row-title">{item.label}</p>
                          <p className="sports-row-meta">{item.meta}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="trend-footer">
        <div className="trend-footer-inner">
          <span className="trend-footer-link">이용약관</span>
          <span className="trend-footer-meta">
            | 개인정보처리방침 | Contact | GitHub
          </span>
        </div>
      </footer>
    </div>
  )
}

export default App

