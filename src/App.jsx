import { useEffect, useState } from 'react'
import Character, { CATEGORY_CHARACTER } from './components/Character.jsx'
import { CATEGORIES, RULES, loadContent } from './data/meetups.js'

/* ---------------------------------- 공통 ---------------------------------- */

function CategoryChip({ category }) {
  const cat = CATEGORIES[category]
  return (
    <span
      className="inline-flex items-center gap-1.5 border-2 border-ink px-2.5 py-0.5 text-xs font-bold"
      style={{ backgroundColor: cat.color, color: category === 'kids' ? '#111' : '#fff' }}
    >
      {cat.label}
    </span>
  )
}

/* ---------------------------------- 헤더 ---------------------------------- */

function Header() {
  const nav = [
    { href: '#meetups', label: '이번 주 모임' },
    { href: '#missions', label: '온라인 미션' },
    { href: '#rules', label: '클럽 규칙' },
  ]
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <Character variant="mae" className="h-8 w-auto" title="애매하게 로고" />
          <span className="display text-xl font-black">애매하게</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-bold sm:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:underline hover:underline-offset-4">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#meetups"
          className="border-2 border-ink bg-ink px-4 py-1.5 text-sm font-bold text-white transition hover:bg-ae-red"
        >
          슬쩍 참여하기
        </a>
      </div>
    </header>
  )
}

/* ---------------------------------- 히어로 --------------------------------- */

function Curtain({ side }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-y-0 z-10 w-[14%] ${side === 'left' ? 'left-0' : 'right-0'}`}
      style={{
        background:
          'repeating-linear-gradient(90deg, var(--color-curtain) 0 18px, #7e130f 18px 34px)',
        borderRadius: side === 'left' ? '0 0 60% 0 / 0 0 18% 0' : '0 0 0 60% / 0 0 0 18%',
        boxShadow: 'inset 0 -40px 60px rgba(0,0,0,.35)',
      }}
    />
  )
}

function Hero() {
  const cast = [
    { variant: 'ae', h: 'h-40 sm:h-56' },
    { variant: 'mae', h: 'h-56 sm:h-80' },
    { variant: 'ha', h: 'h-52 sm:h-72' },
    { variant: 'ge', h: 'h-44 sm:h-64' },
  ]
  return (
    <section id="top" className="relative overflow-hidden bg-stage">
      <Curtain side="left" />
      <Curtain side="right" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'radial-gradient(80% 90% at 50% 20%, transparent, var(--color-stage-deep))' }}
      />

      <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-6 pt-14 sm:pt-20">
        <p className="mb-3 border-2 border-white/70 px-3 py-1 text-xs font-bold tracking-widest text-white/90">
          애매하게 착한 사람들의 느슨한 봉사 클럽
        </p>

        {/* 무대 위 4인방 + 겹쳐지는 타이틀 */}
        <div className="relative flex w-full items-end justify-center gap-2 sm:gap-5">
          {cast.map((c, i) => (
            <Character
              key={c.variant}
              variant={c.variant}
              className={`bob w-auto drop-shadow-[0_18px_14px_rgba(0,0,0,0.35)] ${c.h}`}
              title={`애매하게 멤버 ${i + 1}`}
            />
          ))}
          <h1
            className="display pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-[21vw] font-black text-white sm:text-[9.5rem]"
            style={{ textShadow: '0 6px 30px rgba(0,0,0,.35)' }}
          >
            애매하게
          </h1>
        </div>
      </div>

      {/* 무대 바닥 */}
      <div className="relative z-20 border-t-2 border-ink bg-stage-deep px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
          <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            엄청 착하진 않지만, 아주 나쁘지도 않은 우리.
            <br className="hidden sm:block" />
            매주는 부담스럽고 <b className="text-ae-yellow">이번 주 딱 한 번</b>이면 충분한 사람들의 모임입니다.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#meetups"
              className="border-2 border-white bg-white px-6 py-3 text-sm font-black text-ink transition hover:-translate-y-0.5"
            >
              이번 주 모임 구경하기
            </a>
            <a
              href="#missions"
              className="border-2 border-white px-6 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              집에서 조용히 참여하기
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const words = ['부담 없이', '단발로', '닉네임만', '뒤풀이 없음', '조용해도 OK', '혼자 와도 OK']
  const line = words.map((w) => `${w} ✶ `).join('')
  return (
    <div className="overflow-hidden border-b-2 border-ink bg-ae-yellow py-2.5" aria-hidden>
      <div className="marquee-track flex w-max whitespace-nowrap text-sm font-black tracking-wide">
        <span className="pr-4">{line}</span>
        <span className="pr-4">{line}</span>
      </div>
    </div>
  )
}

/* --------------------------------- 카테고리 -------------------------------- */

function Categories({ onPick }) {
  return (
    <section className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="display mb-2 text-4xl font-black sm:text-5xl">
          오늘은 어디에
          <br />
          애매하게 착해볼까요?
        </h2>
        <p className="mb-10 text-sm font-medium text-ink/60">카테고리를 고르면 이번 주 모임으로 데려다드려요.</p>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Object.values(CATEGORIES).map((cat) => (
            <button
              key={cat.id}
              onClick={() => onPick(cat.id)}
              className="group border-2 border-ink text-left transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--color-ink)]"
              style={{ backgroundColor: cat.color }}
            >
              <div className="flex h-40 items-end justify-center overflow-hidden pt-4 sm:h-48">
                <Character
                  variant={CATEGORY_CHARACTER[cat.id]}
                  outline="#111"
                  className="h-32 w-auto translate-y-4 transition group-hover:translate-y-1 sm:h-40"
                  title={`${cat.label} 담당`}
                />
              </div>
              <div
                className="border-t-2 border-ink bg-paper p-4"
              >
                <div className="flex items-baseline justify-between">
                  <span className="display text-2xl font-black">{cat.label}</span>
                  <span className="text-[10px] font-black tracking-[0.2em] text-ink/40">{cat.en}</span>
                </div>
                <p className="mt-1 text-xs font-medium text-ink/60">{cat.tagline}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------- 모임 리스트 ------------------------------- */

function MeetupCard({ meetup, onOpen }) {
  const cat = CATEGORIES[meetup.category]
  const left = meetup.capacity - meetup.joined
  const full = left <= 0
  return (
    <button
      onClick={() => onOpen(meetup)}
      className="flex flex-col border-2 border-ink bg-white text-left transition hover:-translate-y-1"
      style={{ boxShadow: `6px 6px 0 0 ${cat.color}` }}
    >
      <div className="flex items-center justify-between border-b-2 border-ink px-4 py-2.5">
        <CategoryChip category={meetup.category} />
        <span className={`text-xs font-black ${full ? 'text-ink/40' : 'text-ink'}`}>
          {full ? '마감 😌' : `${left}자리 남음`}
        </span>
      </div>
      <div className="flex grow flex-col p-4">
        <h3 className="display text-xl font-black leading-tight">{meetup.title}</h3>
        <p className="mt-1.5 text-sm text-ink/60">{meetup.oneLiner}</p>
        <dl className="mt-4 space-y-1 text-xs font-semibold text-ink/80">
          <div className="flex gap-2">
            <dt className="w-8 shrink-0 text-ink/40">일시</dt>
            <dd>
              {meetup.date} · {meetup.time}
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-8 shrink-0 text-ink/40">장소</dt>
            <dd>{meetup.place}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-8 shrink-0 text-ink/40">소요</dt>
            <dd>{meetup.duration} · 정원 {meetup.capacity}명</dd>
          </div>
        </dl>
        <span className="mt-4 inline-block text-xs font-black underline underline-offset-4">
          자세히 보기 →
        </span>
      </div>
    </button>
  )
}

function Meetups({ meetups, weekLabel, filter, setFilter, onOpen }) {
  const list = filter === 'all' ? meetups : meetups.filter((m) => m.category === filter)
  const chips = [{ id: 'all', label: '전부' }, ...Object.values(CATEGORIES)]
  return (
    <section id="meetups" className="border-b-2 border-ink bg-white scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            {weekLabel && (
              <p className="mb-2 inline-block border-2 border-ink bg-ae-yellow px-2.5 py-0.5 text-xs font-black">
                {weekLabel}
              </p>
            )}
            <h2 className="display text-4xl font-black sm:text-5xl">이번 주, 딱 한 번</h2>
            <p className="mt-2 text-sm font-medium text-ink/60">
              신청하고, 다녀오고, 깔끔하게 해산. 그게 전부입니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={`border-2 border-ink px-3.5 py-1.5 text-xs font-black transition ${
                  filter === c.id ? 'bg-ink text-white' : 'bg-white hover:bg-paper'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((m) => (
            <MeetupCard key={m.id} meetup={m} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------- 상세 모달 -------------------------------- */

function MeetupDetail({ meetup, settings, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!meetup) return null
  const cat = CATEGORIES[meetup.category]
  const left = meetup.capacity - meetup.joined
  const full = left <= 0
  const applyUrl = meetup.applyUrl || settings?.fallbackApplyUrl
  const isOpenChat = /open\.kakao\.com/.test(applyUrl ?? '')

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={meetup.title}
    >
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto border-2 border-ink bg-white shadow-[10px_10px_0_0_var(--color-ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 컬러 헤더 */}
        <div
          className="relative flex items-end justify-between overflow-hidden border-b-2 border-ink px-6 pt-6"
          style={{ backgroundColor: cat.color }}
        >
          <div className="pb-6 pr-4">
            <CategoryChip category={meetup.category} />
            <h3 className="display mt-3 text-3xl font-black text-white [text-shadow:0_2px_12px_rgba(0,0,0,.25)] sm:text-4xl">
              {meetup.title}
            </h3>
            <p className="mt-1 pb-1 text-sm font-semibold text-white/90">{meetup.oneLiner}</p>
          </div>
          <Character
            variant={CATEGORY_CHARACTER[meetup.category]}
            outline="#111"
            className="h-28 w-auto shrink-0 translate-y-2 sm:h-36"
          />
          <button
            onClick={onClose}
            aria-label="닫기"
            className="absolute right-3 top-3 border-2 border-ink bg-white px-2.5 py-0.5 text-sm font-black hover:bg-ink hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* 핵심 정보 */}
          <div className="grid grid-cols-2 gap-px border-2 border-ink bg-ink sm:grid-cols-4">
            {[
              ['일시', `${meetup.date}`, meetup.time],
              ['소요', meetup.duration, '늦참 OK'],
              ['장소', meetup.place, meetup.address],
              ['자리', full ? '마감' : `${left}자리 남음`, `정원 ${meetup.capacity}명`],
            ].map(([k, v, sub]) => (
              <div key={k} className="bg-white p-3">
                <dt className="text-[10px] font-black tracking-widest text-ink/40">{k}</dt>
                <dd className="mt-1 text-sm font-black leading-snug">{v}</dd>
                <dd className="mt-0.5 text-xs text-ink/50">{sub}</dd>
              </div>
            ))}
          </div>

          {/* 준비물 */}
          <div>
            <h4 className="mb-2 text-sm font-black tracking-wide">🎒 준비물</h4>
            <ul className="space-y-1.5">
              {meetup.supplies.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm font-medium">
                  <span className="mt-0.5 inline-block h-3.5 w-3.5 shrink-0 border-2 border-ink" style={{ backgroundColor: cat.color }} />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* 찾아오는 길 */}
          <div>
            <h4 className="mb-2 text-sm font-black tracking-wide">📍 찾아오는 길</h4>
            <p className="border-l-4 pl-3 text-sm leading-relaxed text-ink/80" style={{ borderColor: cat.color }}>
              {meetup.directions}
            </p>
          </div>

          {/* 호스트 노트 */}
          <div className="border-2 border-ink bg-paper p-4">
            <p className="text-xs font-black tracking-widest text-ink/40">호스트의 한마디</p>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed">“{meetup.note}”</p>
            <p className="mt-2 text-xs text-ink/50">이런 분께 추천 — {meetup.recommend}</p>
          </div>

          {/* 어색함 방지 규칙 */}
          <div>
            <h4 className="mb-2 text-sm font-black tracking-wide">🤫 혼자 와도 어색하지 않은 이유</h4>
            <div className="flex flex-wrap gap-2">
              {RULES.map((r) => (
                <span key={r.no} className="border-2 border-ink px-2.5 py-1 text-xs font-bold">
                  {r.title}
                </span>
              ))}
            </div>
          </div>

          {/* 신청 */}
          {full ? (
            <div className="border-2 border-ink bg-ink/5 px-6 py-4 text-center text-sm font-black text-ink/50">
              이번 모임은 마감됐어요 — 다음 주에 비슷한 판이 또 열립니다 😌
            </div>
          ) : (
            <a
              href={applyUrl}
              target="_blank"
              rel="noreferrer"
              className="block border-2 border-ink bg-ink px-6 py-4 text-center text-base font-black text-white transition hover:bg-ae-red"
            >
              슬쩍 같이 가기 →{' '}
              <span className="font-medium text-white/70">
                {isOpenChat ? '(카카오 오픈채팅으로 이동)' : '(신청 페이지로 이동)'}
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

/* -------------------------------- 온라인 미션 ------------------------------- */

function Missions({ missions }) {
  const [done, setDone] = useState({})
  return (
    <section id="missions" className="border-b-2 border-ink bg-stage scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex items-end gap-4">
          <Character variant="ge" className="hidden h-24 w-auto sm:block" />
          <div>
            <h2 className="display text-4xl font-black text-white sm:text-5xl">소리 없는 기여</h2>
            <p className="mt-2 text-sm font-medium text-white/70">
              오늘은 집 밖이 무리인 날. 그래도 괜찮아요 — 이번 주 온라인 미션으로 조용히 참여하세요.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {missions.map((m) => {
            const cat = CATEGORIES[m.category]
            const checked = !!done[m.id]
            return (
              <div key={m.id} className="flex flex-col border-2 border-ink bg-white">
                <div className="h-2.5 border-b-2 border-ink" style={{ backgroundColor: cat.color }} />
                <div className="flex grow flex-col p-4">
                  <CategoryChip category={m.category} />
                  <h3 className="display mt-3 text-lg font-black leading-tight">{m.title}</h3>
                  <p className="mt-1.5 grow text-xs leading-relaxed text-ink/60">{m.desc}</p>
                  <p className="mt-3 text-[11px] font-bold text-ink/40">
                    이번 주 {m.joined + (checked ? 1 : 0)}명이 조용히 참여했어요
                  </p>
                  {m.submitUrl ? (
                    <a
                      href={m.submitUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2.5 border-2 border-ink bg-white px-3 py-2 text-center text-xs font-black transition hover:bg-paper"
                    >
                      이번 주 인증하기 →
                    </a>
                  ) : (
                    <button
                      onClick={() => setDone((d) => ({ ...d, [m.id]: !d[m.id] }))}
                      className={`mt-2.5 border-2 border-ink px-3 py-2 text-xs font-black transition ${
                        checked ? 'bg-ae-green text-white' : 'bg-white hover:bg-paper'
                      }`}
                    >
                      {checked ? '✓ 인증 완료 (뿌듯)' : '이번 주 인증하기'}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* --------------------------------- 클럽 규칙 -------------------------------- */

function Rules() {
  return (
    <section id="rules" className="border-b-2 border-ink bg-paper scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="display text-4xl font-black sm:text-5xl">
          혼자 와도
          <br />
          전혀 어색하지 않은 규칙
        </h2>
        <p className="mt-2 text-sm font-medium text-ink/60">
          “가봤는데 나만 어색하면 어쩌지?” — 그 걱정, 규칙으로 없앴습니다.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {RULES.map((r, i) => {
            const colors = ['var(--color-ae-green)', 'var(--color-ae-blue)', 'var(--color-ae-red)']
            return (
              <div
                key={r.no}
                className="border-2 border-ink bg-white p-6"
                style={{ boxShadow: `6px 6px 0 0 ${colors[i]}` }}
              >
                <span className="display text-5xl font-black" style={{ color: colors[i] }}>
                  {r.no}
                </span>
                <h3 className="display mt-3 text-xl font-black">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{r.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------- 푸터 ---------------------------------- */

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="flex items-end justify-center gap-3 opacity-95">
          {['ae', 'mae', 'ha', 'ge'].map((v, i) => (
            <Character key={v} variant={v} className={`w-auto ${['h-16', 'h-24', 'h-20', 'h-14'][i]}`} />
          ))}
        </div>
      </div>
      <div className="border-t-2 border-white/20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center sm:px-6">
          <p className="display text-2xl font-black">애매하게</p>
          <p className="max-w-md text-xs leading-relaxed text-white/60">
            애매하게 착한 사람들의 느슨한 봉사 클럽. 모임 정보는 1365 자원봉사포털 공공 API와
            운영자의 손 큐레이션으로 채워질 예정입니다.
          </p>
          <p className="text-[11px] text-white/40">© 2026 amehagae club — 오늘도 애매하게 착했습니다.</p>
        </div>
      </div>
    </footer>
  )
}

/* ---------------------------------- 앱 ----------------------------------- */

function LoadingScreen({ error, onRetry }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <Character variant="mae" className="bob h-28 w-auto" />
      {error ? (
        <>
          <p className="text-sm font-black">모임 정보를 불러오지 못했어요 😥</p>
          <p className="max-w-sm text-xs text-ink/50">{error}</p>
          <button
            onClick={onRetry}
            className="border-2 border-ink bg-ink px-4 py-2 text-xs font-black text-white hover:bg-ae-red"
          >
            다시 시도하기
          </button>
        </>
      ) : (
        <p className="text-sm font-black text-ink/60">애매하게 판 깔고 있어요…</p>
      )}
    </div>
  )
}

export default function App() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [content, setContent] = useState(null)
  const [error, setError] = useState(null)

  const load = () => {
    setError(null)
    loadContent()
      .then(setContent)
      .catch((e) => setError(e.message))
  }
  useEffect(load, [])

  const pickCategory = (id) => {
    setFilter(id)
    document.getElementById('meetups')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        {content ? (
          <>
            <Categories onPick={pickCategory} />
            <Meetups
              meetups={content.meetups}
              weekLabel={content.settings.weekLabel}
              filter={filter}
              setFilter={setFilter}
              onOpen={setSelected}
            />
            <Missions missions={content.missions} />
            <Rules />
          </>
        ) : (
          <LoadingScreen error={error} onRetry={load} />
        )}
      </main>
      <Footer />
      {selected && (
        <MeetupDetail meetup={selected} settings={content?.settings} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
