/**
 * "애매하게" 4인방 — 애(초록) · 매(파랑) · 하(빨강) · 게(노랑)
 * 젤리빈 모양 몸통에 동그란 눈, 얼빠진 입이 포인트.
 */

const BEAN_PATH =
  'M50 6 C73 6 87 31 87 70 L87 150 C87 173 70 186 50 186 C30 186 13 173 13 150 L13 70 C13 31 27 6 50 6 Z'

function Face({ browTilt = 0, pupilDx = 0, pupilDy = 0, mouthDx = 0, mouthDy = 0, mouthTilt = 0 }) {
  return (
    <g>
      {/* 눈썹 */}
      <path
        d={`M28 36 q10 ${-6 + browTilt} 18 -2`}
        fill="none"
        stroke="#111"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d={`M56 34 q10 ${-4 - browTilt} 18 0`}
        fill="none"
        stroke="#111"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* 눈 */}
      <ellipse cx="37" cy="55" rx="11.5" ry="13" fill="#fffdf5" />
      <ellipse cx="63" cy="55" rx="11.5" ry="13" fill="#fffdf5" />
      <circle cx={37 + pupilDx} cy={55 + pupilDy} r="4.6" fill="#111" />
      <circle cx={63 + pupilDx} cy={55 + pupilDy} r="4.6" fill="#111" />
      {/* 입 */}
      <ellipse
        cx={50 + mouthDx}
        cy={88 + mouthDy}
        rx="10"
        ry="12.5"
        fill="#111"
        transform={`rotate(${mouthTilt} ${50 + mouthDx} ${88 + mouthDy})`}
      />
    </g>
  )
}

export default function Character({ variant = 'ae', className = '', title, outline }) {
  const presets = {
    // 애 — 초록. 걱정 많은 첫째. 눈썹이 팔자.
    ae: { color: 'var(--color-ae-green)', face: { browTilt: 6, mouthDx: -8, mouthDy: 2, mouthTilt: -10 } },
    // 매 — 파랑. 늘 놀라 있는 둘째. 정면 응시.
    mae: { color: 'var(--color-ae-blue)', face: { browTilt: -2 } },
    // 하 — 빨강. 뭐든 일단 가보는 셋째.
    ha: { color: 'var(--color-ae-red)', face: { browTilt: 0, pupilDx: 1, mouthDy: 3 } },
    // 게 — 노랑. 딴청 부리는 막내. 시선과 입이 옆으로.
    ge: { color: 'var(--color-ae-yellow)', face: { browTilt: -4, pupilDx: -3, mouthDx: 12, mouthDy: -2, mouthTilt: 14 } },
  }
  const { color, face } = presets[variant] ?? presets.ae

  return (
    <svg
      viewBox="0 0 100 190"
      className={className}
      role="img"
      aria-label={title ?? '애매하게 캐릭터'}
    >
      {/* 배경색과 몸통색이 같을 때 실루엣을 살려주는 외곽선 */}
      {outline && <path d={BEAN_PATH} fill="none" stroke={outline} strokeWidth="5" />}
      <path d={BEAN_PATH} fill={color} />
      <Face {...face} />
    </svg>
  )
}

/** 카테고리 → 캐릭터 매핑 */
export const CATEGORY_CHARACTER = {
  env: 'ae',
  kids: 'ge',
  dogs: 'ha',
  local: 'mae',
}
