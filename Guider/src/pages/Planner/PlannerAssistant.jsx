import { useEffect, useRef, useState } from 'react'
import { getReply } from '../../lib/planner/chatBrain.js'
import { loadPlan } from '../../lib/planner/client.js'

// The Guider assistant, opened from the planner screens. It talks to the same
// chatbot service the project already runs (POST /api/chat); when that service
// is asleep or unreachable the local helper answers instead, so the button
// always replies.
const SERVICE = (import.meta.env.VITE_CHAT_URL || 'https://guider-chatbot.onrender.com').replace(/\/$/, '') + '/api/chat'

const COPY = {
  en: {
    title: 'Guider Assistant',
    intro: 'Hello. Ask me about the platform, a city, places near your plan, or tell me about a problem.',
    placeholder: 'Type your message',
    send: 'Send',
    waking: 'Waking the assistant, this can take up to a minute on the free server…',
    offline: 'The AI is asleep, so this answer comes from the offline helper.',
    pick: 'Choose your language',
    open: 'Open the Guider assistant',
    close: 'Close',
  },
  ar: {
    title: 'مساعد جايدر',
    intro: 'أهلاً بك. اسألني عن المنصة أو عن مدينة أو عن أماكن قريبة من خطتك، أو اكتب لي أي مشكلة.',
    placeholder: 'اكتب رسالتك',
    send: 'إرسال',
    waking: 'بصحّي المساعد، ممكن ياخد دقيقة على السيرفر المجاني…',
    offline: 'المساعد نايم دلوقتي، فالرد ده من المساعد المحلي.',
    pick: 'اختار اللغة',
    open: 'افتح مساعد جايدر',
    close: 'إغلاق',
  },
}

const PANEL = 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest'
const LINE = 'border-outline-variant dark:border-dark-outline-variant'
const INK = 'text-on-surface dark:text-dark-on-surface'
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant'
const BRAND = 'bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary'
const INPUT =
  'w-full py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary'

// What the assistant is told about the plan on screen, so its answers agree
// with it instead of inventing a different trip.
function planContext() {
  const plan = loadPlan()
  if (!plan || !plan.days) return ''
  const stops = plan.days.flatMap((day) => day.items.map((item) => item.title)).slice(0, 12)
  return `My current Guider plan is: ${plan.title}. Governorates: ${(plan.govs || []).join(', ')}. ${plan.days.length} days. Estimated budget ${plan.budget && plan.budget.total}. Stops: ${stops.join('; ')}.`
}

export default function PlannerAssistant() {
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState('')
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [waking, setWaking] = useState(false)
  const [offline, setOffline] = useState(false)
  const listRef = useRef(null)
  const copy = COPY[lang || 'en']

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, busy, open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const start = (chosen) => {
    setLang(chosen)
    setMessages([{ from: 'ai', text: COPY[chosen].intro }])
  }

  const send = async (text) => {
    const body = (text || draft).trim()
    if (!body || busy) return
    const history = [
      ...(planContext() ? [{ who: 'user', text: planContext() }, { who: 'bot', text: 'Understood.' }] : []),
      ...messages.map((message) => ({ who: message.from === 'ai' ? 'bot' : 'user', text: message.text })),
      { who: 'user', text: body },
    ]
    setMessages((list) => [...list, { from: 'me', text: body }])
    setDraft('')
    setBusy(true)
    setOffline(false)
    const wakingTimer = setTimeout(() => setWaking(true), 6000)
    const controller = new AbortController()
    const stop = setTimeout(() => controller.abort(), 60000)
    try {
      const response = await fetch(SERVICE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history, lang: lang || 'en' }),
        signal: controller.signal,
      })
      const data = response.ok ? await response.json() : null
      if (data && data.text) {
        setMessages((list) => [...list, { from: 'ai', text: data.text }])
      } else {
        setOffline(true)
        setMessages((list) => [...list, { from: 'ai', text: getReply(body, lang || 'en') }])
      }
    } catch {
      setOffline(true)
      setMessages((list) => [...list, { from: 'ai', text: getReply(body, lang || 'en') }])
    } finally {
      clearTimeout(wakingTimer)
      clearTimeout(stop)
      setWaking(false)
      setBusy(false)
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={copy.open}
          className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 inline-flex items-center gap-2 rounded-full px-4 py-3 font-label text-label-lg shadow-lg transition-opacity hover:opacity-90 cursor-pointer ${BRAND}`}
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
          <span className="hidden sm:inline">Guider Assistant</span>
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={() => setOpen(false)} role="presentation">
          <section
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            onClick={(event) => event.stopPropagation()}
            aria-label={copy.title}
            className={`flex h-full w-full flex-col border-l shadow-xl sm:max-w-[400px] ${PANEL} ${LINE}`}
          >
            <header className={`flex items-center justify-between gap-2 px-4 py-3 ${BRAND}`}>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">auto_awesome</span>
                <h2 className="font-headline text-title-md">{copy.title}</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={copy.close} className="rounded-full p-1 hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
              </button>
            </header>

            {!lang ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-gutter-md p-6">
                <p className={`font-label text-label-lg ${INK}`}>{COPY.en.pick}</p>
                <div className="flex gap-gutter-sm">
                  <button type="button" onClick={() => start('ar')} className={`px-6 py-2.5 rounded font-label text-label-lg cursor-pointer ${BRAND}`}>العربية</button>
                  <button type="button" onClick={() => start('en')} className={`px-6 py-2.5 rounded border font-label text-label-lg cursor-pointer ${LINE} ${INK}`}>English</button>
                </div>
              </div>
            ) : (
              <>
                <div ref={listRef} className="flex flex-1 flex-col gap-2 overflow-y-auto bg-surface-container-low dark:bg-dark-surface-container-low px-4 py-4">
                  {messages.map((message, index) => (
                    <div key={index} className={message.from === 'ai' ? '' : 'flex justify-end'}>
                      <p
                        className={
                          message.from === 'ai'
                            ? `max-w-[92%] rounded-lg border px-3 py-2 font-body text-body-md leading-6 ${PANEL} ${LINE} ${INK}`
                            : 'max-w-[85%] rounded-lg bg-secondary dark:bg-dark-secondary px-3 py-2 font-body text-body-md leading-6 text-on-secondary dark:text-dark-on-secondary'
                        }
                      >
                        {message.text}
                      </p>
                    </div>
                  ))}
                  {busy && <p className={`font-body text-body-sm ${MUTED}`}>{waking ? copy.waking : '…'}</p>}
                  {offline && !busy && <p className={`font-body text-body-sm ${MUTED}`}>{copy.offline}</p>}
                </div>

                <div className={`flex items-end gap-2 border-t p-3 ${LINE} ${PANEL}`}>
                  <textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && !event.shiftKey) {
                        event.preventDefault()
                        send()
                      }
                    }}
                    rows={1}
                    placeholder={copy.placeholder}
                    className={`${INPUT} max-h-28 flex-1 resize-none`}
                  />
                  <button type="button" onClick={() => send()} disabled={busy} className={`shrink-0 rounded px-4 py-2.5 font-label text-label-lg cursor-pointer disabled:opacity-60 ${BRAND}`}>
                    {copy.send}
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </>
  )
}
