/**
 * 카테고리·클럽 규칙 같은 '사이트의 뼈대'는 여기(코드)에,
 * 매주 바뀌는 모임·미션 데이터는 public/content.json에 있습니다.
 * 운영 중 내용 수정은 content.json만 고치면 됩니다 (docs/OPERATIONS.md 참고).
 *
 * 실서비스 확장 시에는 content.json 대신 1365 자원봉사포털 API
 * (공공데이터포털 '행정안전부_자원봉사정보') + 큐레이션 DB를 붙입니다.
 */

export const CATEGORIES = {
  env: {
    id: 'env',
    label: '환경',
    en: 'PLANET',
    color: 'var(--color-ae-green)',
    tagline: '줍고, 나누고, 조용히 뿌듯해하기',
  },
  kids: {
    id: 'kids',
    label: '아동',
    en: 'KIDS',
    color: 'var(--color-ae-yellow)',
    tagline: '아이들 곁에 잠깐, 딱 좋은 만큼',
  },
  dogs: {
    id: 'dogs',
    label: '유기견',
    en: 'DOGS',
    color: 'var(--color-ae-red)',
    tagline: '산책 한 번이 누군가의 하루',
  },
  local: {
    id: 'local',
    label: '로컬',
    en: 'LOCAL',
    color: 'var(--color-ae-blue)',
    tagline: '우리 동네를 아주 조금 좋게',
  },
}

/** 혼자 와도 전혀 어색하지 않은 규칙 */
export const RULES = [
  {
    no: '01',
    title: '닉네임만 부릅니다',
    desc: '본명, 나이, 직업 안 물어봐요. 궁금해도 참는 게 우리의 예의.',
  },
  {
    no: '02',
    title: '뒤풀이 강요 없음',
    desc: '활동이 끝나면 쿨하게 해산. "밥이라도…"는 금지어입니다.',
  },
  {
    no: '03',
    title: '조용히 있어도 됩니다',
    desc: '미션 리플렛만 따라가면 끝. 침묵은 어색함이 아니라 컨셉입니다.',
  },
]

/** public/content.json 로드 — 모임·미션·설정 */
export async function loadContent() {
  const res = await fetch(`${import.meta.env.BASE_URL}content.json`, { cache: 'no-cache' })
  if (!res.ok) throw new Error(`content.json 로드 실패 (${res.status})`)
  const data = await res.json()
  return {
    settings: data.settings ?? {},
    meetups: data.meetups ?? [],
    missions: data.missions ?? [],
  }
}
