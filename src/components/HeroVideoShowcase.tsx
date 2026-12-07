import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { RefObject, useEffect, useRef, useState } from 'react';
import { VIDEO_CHAPTERS, VIDEO_SRC } from '../data/pemdasData';

interface HeroVideoShowcaseProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  onSeekToChapter: (timestamp: number) => void;
}

export default function HeroVideoShowcase({
  videoRef,
  onSeekToChapter,
}: HeroVideoShowcaseProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const userToggledMuteRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let cleanupGestureListeners: (() => void) | null = null;

    const startPlayback = async () => {
      try {
        video.muted = false;
        video.volume = 1;
        await video.play();
        if (!cancelled) {
          setIsPlaying(true);
          setIsMuted(false);
        }
      } catch {
        // Fallback when browser blocks unmuted autoplay: play muted and unmute on first interaction
        try {
          video.muted = true;
          await video.play();
          if (!cancelled) {
            setIsPlaying(true);
            setIsMuted(true);
          }

          const handleFirstInteraction = (event: Event) => {
            const target = event.target as HTMLElement | null;
            if (target?.closest('[data-mute-toggle="true"]') || userToggledMuteRef.current) {
              return;
            }
            if (!videoRef.current) return;
            videoRef.current.muted = false;
            videoRef.current.volume = 1;
            setIsMuted(false);
            if (videoRef.current.paused) {
              videoRef.current.play().catch(() => {});
            }
            window.removeEventListener('pointerdown', handleFirstInteraction);
            window.removeEventListener('keydown', handleFirstInteraction);
          };

          window.addEventListener('pointerdown', handleFirstInteraction);
          window.addEventListener('keydown', handleFirstInteraction, { once: true });
          cleanupGestureListeners = () => {
            window.removeEventListener('pointerdown', handleFirstInteraction);
            window.removeEventListener('keydown', handleFirstInteraction);
          };
        } catch {
          if (!cancelled) {
            setIsPlaying(false);
          }
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
      cleanupGestureListeners?.();
    };
  }, [videoRef]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    userToggledMuteRef.current = true;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const restartVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play();
    setIsPlaying(true);
  };

  const activeChapter = [...VIDEO_CHAPTERS]
    .reverse()
    .find((ch) => currentTime >= ch.timestamp)?.id ?? VIDEO_CHAPTERS[0].id;

  return (
    <section
      id="hero-video"
      className="border-b border-emerald-950/10 bg-white pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Editorial Intro Above Video */}
        <div className="mb-6 grid gap-4 sm:mb-8 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-2.5 text-xs font-medium tracking-wide text-emerald-800 sm:mb-3">
              نظام تشغيل عربي · نواة Linux · توزيعة Ubuntu · الإصدار 1.0
            </p>
            <h1 className="max-w-4xl text-balance text-2xl font-extrabold leading-snug tracking-tight text-[#0F1D16] sm:text-4xl lg:text-5xl lg:leading-[1.2]">
              نظام التشغيل PEMDAS OS — مشروع مادة{' '}
              <span className="text-emerald-700" dir="ltr">
                Operating System
              </span>{' '}
              جامعة أسيوط الأهلية
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#475B50] sm:text-base">
              تجربة سطح مكتب عربية أصيلة مبنية فوق استقرار Ubuntu ونواة Linux، تمنح عملياتك النشطة الأولوية القصوى وفق قاعدة ترتيب العمليات الجبرية PEMDAS.
            </p>
          </div>
        </div>

        {/* Autoplay Showcase Video Container */}
        <div className="overflow-hidden rounded-2xl border border-emerald-950/15 bg-[#062417] shadow-sm">
          <div className="relative aspect-video w-full bg-[#062417]">
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              autoPlay
              loop
              playsInline
              controls
              preload="auto"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              className="h-full w-full object-cover"
              aria-label="فيديو استعراض نظام التشغيل PEMDAS OS"
            />
          </div>

          {/* Interactive Video Control Bar & Chapter Quick-Jump */}
          <div className="flex flex-col gap-3 border-t border-emerald-900/30 bg-[#F7FBF8] px-3.5 py-3.5 sm:gap-4 sm:px-5 sm:py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>إيقاف مؤقت</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>تشغيل العرض</span>
                  </>
                )}
              </button>

              <button
                type="button"
                data-mute-toggle="true"
                onClick={toggleMute}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-emerald-950/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F1D16] transition-colors hover:border-emerald-700/40 hover:text-emerald-800"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-emerald-700" />
                    <span>تشغيل الصوت</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-emerald-700" />
                    <span>كتم الصوت</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={restartVideo}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-emerald-950/10 bg-white px-3 py-2 text-xs font-medium text-[#475B50] transition-colors hover:text-emerald-800"
                title="إعادة من البداية"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>من البداية</span>
              </button>
            </div>

            {/* Chapter Jump Buttons */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
              role="group"
              aria-label="فصول الفيديو"
            >
              {VIDEO_CHAPTERS.map((chapter) => {
                const isActive = activeChapter === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => onSeekToChapter(chapter.timestamp)}
                    className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-700 text-white'
                        : 'bg-white text-[#475B50] border border-emerald-950/10 hover:border-emerald-700/30 hover:text-emerald-800'
                    }`}
                  >
                    <span>{chapter.label}</span>
                    <span className="mr-1.5 font-mono text-[11px] opacity-80 tabular-nums">
                      {chapter.formattedTime}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
