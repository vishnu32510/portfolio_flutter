import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, Check, Copy, ExternalLink, Play, Radio, Tv, X } from 'lucide-react'
import {
  WEDDING_CONFIG,
  downloadWeddingIcs,
  getLivestreamState,
  getYoutubeEmbedUrl,
} from '../data/weddingConfig'
import { KuthuvilakkuIcon, ZariLotusDivider } from './TraditionalMotifs'
import { logInteraction } from '../services/analytics'

function getStatusCopy(status) {
  if (status === 'coming_soon') {
    return {
      dotColor: 'bg-[#C5A059]',
      pulse: false,
      showPlayIcon: false,
      ribbonLabel: 'Wedding Livestream • Link Coming Soon',
      ribbonShort: 'Live Link Coming Soon',
      ribbonCta: 'Details',
      heroCta: 'Livestream Link Coming Soon',
      modalOverline: 'Upcoming Broadcast • நேரலை ஒளிபரப்பு',
      modalHeading: 'Livestream Link Coming Soon',
      modalSubtitle:
        'Our Subha Muhurtham ceremony will be streamed live on YouTube from Serene Springs Farm. Please check back here on Sunday, December 13, 2026!',
      placeholderTag: 'DEC 13, 2026 • 10:00 AM EST',
    }
  }
  if (status === 'pre') {
    return {
      dotColor: 'bg-amber-400',
      pulse: false,
      showPlayIcon: true,
      ribbonLabel: 'Wedding Livestream • Dec 13 · 10:00 AM EST',
      ribbonShort: 'Livestream • Dec 13 · 10 AM',
      ribbonCta: 'Watch',
      heroCta: 'Watch Livestream • Dec 13',
      modalOverline: 'Wedding Livestream • நேரலை ஒளிபரப்பு',
      modalHeading: 'Join Us Virtually',
      modalSubtitle:
        'Our Subha Muhurtham ceremony will stream live on YouTube from Serene Springs Farm on Sunday, December 13, 2026 at 10:00 AM EST. Tap Notify Me on YouTube so you don’t miss it!',
      placeholderTag: 'UPCOMING • DEC 13 · 10:00 AM EST',
    }
  }
  if (status === 'replay') {
    return {
      dotColor: 'bg-[#C5A059]',
      pulse: false,
      showPlayIcon: true,
      ribbonLabel: 'Wedding Ceremony Replay Available',
      ribbonShort: 'Ceremony Replay',
      ribbonCta: 'Watch',
      heroCta: 'Watch Wedding Replay',
      modalOverline: 'Wedding Recording • திருமண பதிவு',
      modalHeading: 'Relive Our Celebration',
      modalSubtitle:
        'Thank you for celebrating with us! Watch the recorded Subha Muhurtham ceremony from Serene Springs Farm below.',
      placeholderTag: 'FULL CEREMONY REPLAY',
    }
  }
  return {
    dotColor: 'bg-red-500',
    pulse: true,
    showPlayIcon: true,
    ribbonLabel: 'Live Now • Subha Muhurtham',
    ribbonShort: 'Live Now • Muhurtham',
    ribbonCta: 'Watch Live',
    heroCta: 'Watch Live Ceremony',
    modalOverline: 'Live Now • நேரலை ஒளிபரப்பு',
    modalHeading: 'Watch Our Wedding Live',
    modalSubtitle:
      'Streaming live from Serene Springs Farm, NJ. Celebrate our Subha Muhurtham with us from wherever you are!',
    placeholderTag: 'LIVE BROADCAST • SERENE SPRINGS FARM',
  }
}

function StatusDot({ color, pulse }) {
  return (
    <span className="relative inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center" aria-hidden="true">
      {pulse && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
      )}
      <span className={`relative inline-flex h-2 w-2 rounded-full ${color}`} />
    </span>
  )
}

/**
 * Slim, refined sticky top ribbon that stays gently accessible as guests scroll.
 */
export function LivestreamTopRibbon({ onOpenTheater }) {
  const [dismissed, setDismissed] = useState(false)
  const { active, status } = getLivestreamState()

  if (!active || dismissed) return null
  const copy = getStatusCopy(status)

  const handleOpen = () => {
    logInteraction('open_livestream_theater', { source: 'sticky_top_ribbon', status })
    onOpenTheater()
  }

  return (
    <motion.div
      initial={{ y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-40 border-b border-[#C5A059]/45 bg-[#163E26]/92 backdrop-blur-md shadow-[0_4px_20px_rgba(10,7,5,0.28)]"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 sm:px-5 py-2">
        <button
          type="button"
          onClick={handleOpen}
          className="group flex min-w-0 flex-1 items-center justify-center sm:justify-start gap-2.5 text-left cursor-pointer select-none"
        >
          <StatusDot color={copy.dotColor} pulse={copy.pulse} />
          <span className="truncate text-[0.62rem] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#FAF6EE]">
            <span className="sm:hidden">{copy.ribbonShort}</span>
            <span className="hidden sm:inline">{copy.ribbonLabel}</span>
          </span>
          <span
            lang="ta"
            className="hidden md:inline font-tamil text-xs text-[#E6D7B8]/85 border-l border-[#C5A059]/40 pl-2.5"
          >
            {WEDDING_CONFIG.livestream.tamilLabel}
          </span>
          <span className="ml-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C5A059]/70 bg-[#FAF6EE]/12 group-hover:bg-[#C5A059]/25 px-2.5 py-0.5 text-[0.62rem] sm:text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBD8] transition-colors">
            {copy.showPlayIcon ? (
              <Play className="h-2.5 w-2.5 fill-current text-[#C5A059]" aria-hidden="true" />
            ) : (
              <Radio className="h-2.5 w-2.5 text-[#C5A059]" aria-hidden="true" />
            )}
            <span>{copy.ribbonCta}</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss livestream banner"
          className="shrink-0 rounded-full p-1 text-[#E6D7B8]/70 hover:bg-white/10 hover:text-[#FAF6EE] transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  )
}

/**
 * Refined Page 1 Hero CTA pill placed cleanly above "Scroll to enter".
 */
export function LivestreamHeroButton({ onOpenTheater }) {
  const { active, status } = getLivestreamState()
  if (!active) return null
  const copy = getStatusCopy(status)

  const handleOpen = () => {
    logInteraction('open_livestream_theater', { source: 'page1_hero_pill', status })
    onOpenTheater()
  }

  return (
    <motion.button
      type="button"
      onClick={handleOpen}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25 }}
      className="group mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#C5A059]/85 bg-[#163E26]/92 hover:bg-[#1E5233] backdrop-blur-md px-5 sm:px-7 py-2.5 sm:py-3 text-[0.68rem] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#FAF6EE] shadow-[0_10px_30px_rgba(10,7,5,0.5)] hover:shadow-[0_12px_36px_rgba(22,62,38,0.55)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer select-none"
    >
      <StatusDot color={copy.dotColor} pulse={copy.pulse} />
      <span>{copy.heroCta}</span>
      {copy.showPlayIcon ? (
        <Play className="h-3.5 w-3.5 fill-current text-[#C5A059] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
      ) : (
        <Radio className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
      )}
    </motion.button>
  )
}

/**
 * Luxury Wedding Theater Modal with embedded 16:9 YouTube player (autoplays on click)
 * or graceful "Livestream Link Coming Soon" card when the URL has not been added yet.
 */
export function LivestreamTheaterModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false)
  const { status } = getLivestreamState()
  const copy = getStatusCopy(status)
  const { youtubeUrl, backupUrl, scheduleDisplay } = WEDDING_CONFIG.livestream
  const isMobileDevice =
    typeof navigator !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
  const embedUrl = getYoutubeEmbedUrl(youtubeUrl, {
    autoplay: true,
    mute: isMobileDevice,
  })

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const shareUrl = youtubeUrl || (typeof window !== 'undefined' ? window.location.href : '')

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      logInteraction('copy_livestream_link', { hasYoutubeUrl: Boolean(youtubeUrl) })
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="livestream-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
          />

          {/* Cream & Antique Gold Theater Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative z-10 my-auto w-full max-w-2xl rounded-3xl border border-[#C5A059]/55 bg-[#FAF6EE] p-5 sm:p-7 text-center shadow-[0_28px_70px_rgba(10,7,5,0.55)] overflow-hidden"
          >
            {/* Subtle ambient gold glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#C5A059]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-[#163E26]/10 blur-3xl"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close livestream dialog"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 rounded-full p-2 text-[#7A5A18]/75 hover:bg-[#C5A059]/15 hover:text-[#163E26] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Auspicious Header */}
            <div className="relative z-10 flex flex-col items-center px-7">
              <KuthuvilakkuIcon className="mb-1.5 h-6 w-4.5 text-[#8C6A14]" />
              <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[0.58rem] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#8C6A14]">
                <StatusDot color={copy.dotColor} pulse={copy.pulse} />
                <span>{copy.modalOverline}</span>
              </div>
              <h3
                id="livestream-modal-title"
                className="mt-1 font-cursive text-3xl sm:text-4xl font-bold text-[#B83227] leading-tight"
              >
                {copy.modalHeading}
              </h3>
              <p className="mt-1.5 max-w-lg font-editorial text-xs sm:text-sm text-[#163E26]/85 leading-relaxed">
                {copy.modalSubtitle}
              </p>
            </div>

            {/* 16:9 YouTube Player (when URL exists) or Coming Soon Broadcast Card */}
            <div className="relative z-10 mt-4 sm:mt-5 w-full overflow-hidden rounded-2xl border border-[#C5A059]/55 bg-[#0A0705] shadow-[0_12px_32px_rgba(22,62,38,0.22)] aspect-video">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title="Noviya and Vishnu Wedding Livestream"
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div
                  className="relative flex h-full w-full flex-col items-center justify-between p-3 sm:p-5 text-[#FAF6EE] select-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 45%, rgba(197,160,89,0.22) 0%, rgba(22,62,38,0.52) 55%, rgba(10,7,5,0.96) 100%)',
                  }}
                >
                  <div className="flex w-full items-center justify-start">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 sm:py-1 text-[0.55rem] sm:text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] backdrop-blur-sm">
                      <StatusDot color={copy.dotColor} pulse={false} />
                      <span>{copy.placeholderTag}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center my-auto px-2">
                    <div className="flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#C5A059]/60 bg-[#163E26]/90 shadow-[0_6px_24px_rgba(197,160,89,0.25)]">
                      <Radio className="h-5 w-5 sm:h-6 sm:w-6 text-[#C5A059]" aria-hidden="true" />
                    </div>
                    <p className="mt-2 sm:mt-3 font-editorial text-sm sm:text-xl font-semibold text-[#FAF6EE] leading-tight">
                      Noviya weds Vishnu Priyan
                    </p>
                    <p className="mt-0.5 text-[0.65rem] sm:text-xs text-[#E6D7B8]/90">
                      {scheduleDisplay}
                    </p>
                  </div>

                  <p className="max-w-md rounded-full border border-[#C5A059]/40 bg-black/45 px-3 py-1 text-[0.6rem] sm:text-xs text-[#F3EBD8]/95">
                    YouTube Live link will appear right here on wedding morning
                  </p>
                </div>
              )}
            </div>

            {/* Subtle Lotus Divider */}
            <div className="mx-auto my-4 max-w-[180px] opacity-80">
              <ZariLotusDivider />
            </div>

            {/* Primary & Secondary Actions */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
              {embedUrl ? (
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => logInteraction('open_youtube_app', { status })}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A059]/80 bg-[#163E26] hover:bg-[#1E5233] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6EE] shadow-[0_6px_22px_rgba(22,62,38,0.28)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Tv className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                  <span>Open in YouTube App</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    logInteraction('download_calendar_ics', { source: 'livestream_coming_soon' })
                    downloadWeddingIcs()
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A059]/80 bg-[#163E26] hover:bg-[#1E5233] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6EE] shadow-[0_6px_22px_rgba(22,62,38,0.28)] transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Calendar className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
                  <span>Add Wedding to Calendar</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopyLink}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#8C6A14]/45 bg-white/80 hover:bg-[#F4EAD4] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#163E26] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#8C6A14]" aria-hidden="true" />
                    <span>{embedUrl ? 'Share Stream Link' : 'Share Invitation Link'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Footer Note */}
            <p className="relative z-10 mt-3 text-[0.7rem] sm:text-xs text-[#6D5537]">
              {embedUrl ? (
                <>
                  Watching with family on a Smart TV? Tap <strong>Open in YouTube App</strong> for fullscreen, live chat &amp; TV casting.
                  {backupUrl && (
                    <>
                      {' '}
                      Having trouble?{' '}
                      <a
                        href={backupUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#163E26] underline underline-offset-2 hover:text-[#8C6A14]"
                      >
                        Try backup link
                      </a>
                      .
                    </>
                  )}
                </>
              ) : (
                <>
                  Save the date in your calendar and revisit this link on <strong>December 13 at 10:00 AM EST</strong> to watch live with family!
                </>
              )}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
