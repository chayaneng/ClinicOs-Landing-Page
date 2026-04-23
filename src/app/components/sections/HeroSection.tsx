import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, PlayCircle, TrendingUp, FileText, User, Calendar, Stethoscope, Banknote, CheckSquare, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const FLOW_VIDEO_URL = 'https://youtu.be/QDnU1q64vvw?si=JZzWcok4eK-uIVS3';

function getEmbedVideoUrl(url: string) {
  const trimmedUrl = url.trim();

  if (!trimmedUrl) {
    return '';
  }

  const youtubeMatch = trimmedUrl.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^?&/]+)/
  );

  if (youtubeMatch?.[1]) {
    return `https://www.youtube.com/embed/${youtubeMatch[1]}?autoplay=1&rel=0`;
  }

  const vimeoMatch = trimmedUrl.match(/(?:vimeo\.com\/(?:video\/)?)(\d+)/);

  if (vimeoMatch?.[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
  }

  return trimmedUrl;
}

function WorkflowStep({
  icon: Icon,
  label,
  active,
  popup,
  stepNumber,
  desc,
}: {
  icon: any;
  label: string;
  active: boolean;
  popup: string;
  stepNumber: number;
  desc: string;
}) {
  return (
    <div className="relative">
      <motion.div
        className="relative flex items-center gap-4 rounded-xl p-4"
        animate={{
          backgroundColor: active ? 'var(--bg-light-blue)' : 'transparent',
        }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        <motion.div
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-bold text-white"
          animate={{
            backgroundColor: active ? 'var(--bg-blue-primary)' : 'var(--bg-gray-200)',
            scale: active ? 1.1 : 1,
          }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          {stepNumber}
        </motion.div>

        <motion.div
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl"
          animate={{
            backgroundColor: active ? 'var(--bg-blue-primary)' : 'var(--bg-gray-200)',
          }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          <Icon className="h-6 w-6" style={{ color: active ? '#FFFFFF' : '#6B7280' }} />
        </motion.div>

        <div className="flex-1">
          <motion.div
            style={{ fontWeight: 600 }}
            animate={{ color: active ? 'var(--bg-blue-primary)' : '#1F2937' }}
            transition={{ duration: 0.3 }}
          >
            {label}
          </motion.div>
        </div>

        {active && (
          <motion.div
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: 'var(--bg-green-success)' }}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
        )}
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="absolute -right-15 top-full z-10 mt-3 rounded-lg border-l-4 p-5 shadow-lg"
            style={{
              width: '380px',
              minHeight: '120px',
              backgroundColor: 'var(--bg-light-blue)',
              borderColor: 'var(--bg-blue-primary)',
              boxShadow: '0 8px 24px rgba(47, 128, 237, 0.2)',
            }}
            initial={{ opacity: 0, y: -15, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -15, x: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.1 }}
          >
            <div className="flex h-full items-start gap-3">
              <div className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ backgroundColor: 'var(--bg-green-success)' }} />
              <div className="flex-1">
                <p style={{ color: '#1F2937', fontSize: '14px', fontWeight: 600, margin: '0 0 8px 0', lineHeight: '1.4' }}>
                  {popup}
                </p>
                <p style={{ color: '#6B7280', fontSize: '13px', margin: 0, lineHeight: '1.5' }}>
                  {desc}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HeroSection() {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const { t } = useTranslation();

  const flowVideoEmbedUrl = getEmbedVideoUrl(FLOW_VIDEO_URL);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWorkflowStep((prev) => (prev + 1) % 5);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isVideoOpen) {
      document.body.style.overflow = '';
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsVideoOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isVideoOpen]);

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-32" style={{ backgroundColor: 'var(--bg-light-gray)' }}>
        <div
          className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #2F80ED 0%, transparent 70%)' }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div
                className="mb-6 inline-block rounded-full px-4 py-2"
                style={{ backgroundColor: 'var(--bg-light-blue)', color: 'var(--bg-blue-primary)' }}
              >
                {t('hero.badge')}
              </div>

              <h1 className="mb-6" style={{ fontSize: '52px', fontWeight: 700, lineHeight: '1.2', color: '#1F2937' }}>
                {t('hero.title')}
              </h1>

              <p className="mb-8" style={{ fontSize: '20px', color: '#6B7280' }}>
                {t('hero.subtitle')}
              </p>

              <div className="mb-10 space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6" style={{ color: '#27AE60' }} />
                  <span style={{ color: '#1F2937' }}>{t('hero.benefits.autoBilling')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6" style={{ color: '#27AE60' }} />
                  <span style={{ color: '#1F2937' }}>{t('hero.benefits.digitalPayments')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6" style={{ color: '#27AE60' }} />
                  <span style={{ color: '#1F2937' }}>{t('hero.benefits.easyToUse')}</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  className="rounded-xl px-8 py-4 text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: 'var(--bg-blue-primary)', fontSize: '16px', fontWeight: 600 }}
                >
                  {t('hero.ctaPrimary')}
                </button>
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  className="flex items-center gap-2 rounded-xl px-8 py-4 transition-all hover:opacity-80"
                  style={{
                    backgroundColor: 'white',
                    border: '2px solid var(--bg-blue-primary)',
                    color: 'var(--bg-blue-primary)',
                    fontSize: '16px',
                    fontWeight: 600,
                  }}
                >
                  <PlayCircle className="h-5 w-5" />
                  {t('hero.ctaSecondary')}
                </button>
              </div>
            </div>

            <div className="relative">
              <div
                className="rounded-2xl border p-8 backdrop-blur-[20px]"
                style={{
                  backgroundColor: 'var(--bg-white-60)',
                  borderColor: 'rgba(255,255,255,0.4)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                }}
              >
                <div className="space-y-3">
                  <WorkflowStep
                    icon={User}
                    label={t('hero.workflow.registration.label')}
                    active={activeWorkflowStep === 0}
                    popup={t('hero.workflow.registration.popup')}
                    desc={t('hero.workflow.registration.desc')}
                    stepNumber={1}
                  />
                  <WorkflowStep
                    icon={Calendar}
                    label={t('hero.workflow.appointment.label')}
                    active={activeWorkflowStep === 1}
                    popup={t('hero.workflow.appointment.popup')}
                    desc={t('hero.workflow.appointment.desc')}
                    stepNumber={2}
                  />
                  <WorkflowStep
                    icon={Stethoscope}
                    label={t('hero.workflow.consultation.label')}
                    active={activeWorkflowStep === 2}
                    popup={t('hero.workflow.consultation.popup')}
                    desc={t('hero.workflow.consultation.desc')}
                    stepNumber={3}
                  />
                  <WorkflowStep
                    icon={Banknote}
                    label={t('hero.workflow.billing.label')}
                    active={activeWorkflowStep === 3}
                    popup={t('hero.workflow.billing.popup')}
                    desc={t('hero.workflow.billing.desc')}
                    stepNumber={4}
                  />
                  <WorkflowStep
                    icon={CheckSquare}
                    label={t('hero.workflow.payment.label')}
                    active={activeWorkflowStep === 4}
                    popup={t('hero.workflow.payment.popup')}
                    desc={t('hero.workflow.payment.desc')}
                    stepNumber={5}
                  />
                </div>
              </div>

              <motion.div
                className="absolute -right-10 top-0 rounded-xl bg-white p-4"
                style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" style={{ color: '#27AE60' }} />
                  <div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>{t('hero.stats.revenueLabel')}</div>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#1F2937' }}>{t('hero.stats.revenueAmount')}</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -left-6 bottom-20 rounded-xl bg-white p-4"
                style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5" style={{ color: '#EB5757' }} />
                  <div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>{t('hero.stats.unpaidLabel')}</div>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#EB5757' }}>{t('hero.stats.unpaidCount')}</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isVideoOpen && flowVideoEmbedUrl && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-black shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
                aria-label={t('hero.video.close')}
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-video w-full">
                <iframe
                  src={flowVideoEmbedUrl}
                  title={t('hero.video.title')}
                  className="h-full w-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
