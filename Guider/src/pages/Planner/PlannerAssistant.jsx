import { useEffect, useRef, useState } from 'react'
import { getReply } from '../../lib/planner/chatBrain.js'
import { loadPlan } from '../../lib/planner/client.js'
import { Button } from '../../components/ui/Button.jsx'

// The global Guider assistant talks to the existing chatbot service (POST
// /api/chat); when it is asleep or unreachable, the local helper answers.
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
const INPUT =
  'w-full rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary'

const LANGUAGE_STORAGE_KEY = 'guider-assistant-language'

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (saved === 'ar' || saved === 'en') return saved
  } catch {
    // The device language is still used when browser storage is unavailable.
  }

  const deviceLanguage = navigator.language || navigator.userLanguage || 'en'
  return deviceLanguage.toLowerCase().startsWith('ar') ? 'ar' : 'en'
}

// What the assistant is told about the plan on screen, so its answers agree
// with it instead of inventing a different trip.
function planContext() {
  const plan = loadPlan()
  if (!plan || !plan.days) return ''
  const stops = plan.days.flatMap((day) => day.items.map((item) => item.title)).slice(0, 12)
  return `My current Guider plan is: ${plan.title}. Governorates: ${(plan.govs || []).join(', ')}. ${plan.days.length} days. Estimated budget ${plan.budget && plan.budget.total}. Stops: ${stops.join('; ')}.`
}

export default function PlannerAssistant({ user, onRequireLogin }) {
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState(getInitialLanguage)
  const [messages, setMessages] = useState(() => {
    const initial = getInitialLanguage()
    return [{ from: 'ai', text: COPY[initial].intro }]
  })
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [waking, setWaking] = useState(false)
  const [offline, setOffline] = useState(false)
  const listRef = useRef(null)
  const requestRef = useRef(null)
  const userRef = useRef(user)
  userRef.current = user
  const copy = COPY[lang || 'en']

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, busy, open])

  useEffect(() => {
    if (user) return
    requestRef.current?.abort()
    requestRef.current = null
    setOpen(false)
    setDraft('')
    setBusy(false)
    setWaking(false)
    setOffline(false)
  }, [user])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const start = (chosen) => {
    if (chosen === lang && messages.length) return
    setLang(chosen)
    setMessages([{ from: 'ai', text: COPY[chosen].intro }])
    setDraft('')
    setOffline(false)
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, chosen)
    } catch {
      // Language switching still works for this session.
    }
  }

  const send = async (text) => {
    if (!user) {
      onRequireLogin()
      return
    }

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
    const requestEmail = user.email
    requestRef.current = controller
    const stop = setTimeout(() => controller.abort(), 60000)
    try {
      const response = await fetch(SERVICE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history, lang: lang || 'en' }),
        signal: controller.signal,
      })
      const data = response.ok ? await response.json() : null
      if (userRef.current?.email !== requestEmail) return
      if (data && data.text) {
        setMessages((list) => [...list, { from: 'ai', text: data.text }])
      } else {
        setOffline(true)
        setMessages((list) => [...list, { from: 'ai', text: getReply(body, lang || 'en') }])
      }
    } catch {
      if (userRef.current?.email !== requestEmail) return
      setOffline(true)
      setMessages((list) => [...list, { from: 'ai', text: getReply(body, lang || 'en') }])
    } finally {
      clearTimeout(wakingTimer)
      clearTimeout(stop)
      if (requestRef.current === controller) {
        requestRef.current = null
        setWaking(false)
        setBusy(false)
      }
    }
  }

  const openAssistant = () => {
    if (!user) {
      onRequireLogin()
      return
    }
    setOpen(true)
  }

  return (
    <>
      {!open && (
        <Button
          type="button"
          variant="accent"
          size="lg"
          onClick={openAssistant}
          aria-label={copy.open}
          className="fixed bottom-4 right-4 z-40 gap-gutter-sm rounded-full shadow-lg md:bottom-6 md:right-6"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">auto_awesome</span>
          <span className="hidden sm:inline">Guider Assistant</span>
        </Button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-scrim/30" onClick={() => setOpen(false)} role="presentation">
          <section
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            onClick={(event) => event.stopPropagation()}
            aria-label={copy.title}
            className={`flex h-full w-full flex-col border-l shadow-xl sm:h-[calc(100%-3rem)] sm:w-110 sm:max-w-[calc(100%-3rem)] sm:self-center sm:rounded-lg sm:me-6 ${PANEL} ${LINE}`}
          >
            <header className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant bg-accent-container dark:bg-dark-accent-container px-gutter-md py-gutter-sm text-on-accent-container dark:text-dark-on-accent-container">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-accent dark:text-dark-accent" aria-hidden="true">auto_awesome</span>
                <h2 className="font-headline text-title-md">{copy.title}</h2>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <button type="button" onClick={() => start(lang === 'ar' ? 'en' : 'ar')} aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'} className="inline-flex h-9 items-center rounded-full px-3 font-label text-label-md transition-colors duration-state-change hover:bg-on-accent-container/10 dark:hover:bg-dark-on-accent-container/10 cursor-pointer">
                  {lang === 'ar' ? 'EN' : 'AR'}
                </button>
                <button type="button" onClick={() => setOpen(false)} aria-label={copy.close} className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-state-change hover:bg-on-accent-container/10 dark:hover:bg-dark-on-accent-container/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-dark-accent cursor-pointer">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
                </button>
              </div>
            </header>

            {!lang ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-gutter-md p-gutter-lg">
                <p className={`font-label text-label-lg ${INK}`}>{COPY.en.pick}</p>
                <div className="flex gap-gutter-sm">
                  <Button variant="accent" size="md" onClick={() => start('ar')}>العربية</Button>
                  <Button variant="outline" size="md" onClick={() => start('en')}>English</Button>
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

                <div className={`flex items-end gap-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant p-gutter-md ${PANEL}`}>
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
                  <Button variant="accent" size="md" onClick={() => send()} disabled={busy}>
                    {copy.send}
                  </Button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </>
  )
}
