import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, Clock, BarChart3, Banknote, CreditCard } from 'lucide-react';

export default function RevenueDashboardSection() {
  const { t } = useTranslation();

  return (
    <section className="py-18">
      <div className="mx-auto max-w-[var(--section-max-width)] px-6">
        <h2 className="mb-6 text-center" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
          {t('revenueDashboard.title')}
        </h2>
        <p className="mx-auto mb-16 max-w-2xl text-center" style={{ fontSize: '20px', color: '#6B7280' }}>
          {t('revenueDashboard.subtitle')}
        </p>

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            className="relative overflow-hidden rounded-2xl bg-white p-8"
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="absolute right-0 top-0 h-32 w-32 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, #27AE60 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
            />
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: 'var(--bg-light-green)' }}>
                <TrendingUp className="h-6 w-6" style={{ color: '#27AE60' }} />
              </div>
              <div style={{ color: '#6B7280' }}>{t('revenueDashboard.cards.earnings.label')}</div>
            </div>
            <div style={{ fontSize: '40px', fontWeight: 700, color: '#1F2937' }}>{t('revenueDashboard.cards.earnings.amount')}</div>
            <div className="mt-4 flex items-center gap-2">
              <div className="h-2 flex-1 rounded-full" style={{ backgroundColor: 'var(--bg-gray-200)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: 'var(--bg-green-success)' }}
                  initial={{ width: '0%' }}
                  whileInView={{ width: '75%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
              <span style={{ fontSize: '12px', color: '#27AE60', fontWeight: 600 }}>{t('revenueDashboard.cards.earnings.growth')}</span>
            </div>
            <div className="mt-2" style={{ fontSize: '14px', color: '#6B7280' }}>{t('revenueDashboard.cards.earnings.footer')}</div>
          </motion.div>

          <motion.div
            className="relative overflow-hidden rounded-2xl bg-white p-8"
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div
              className="absolute right-0 top-0 h-32 w-32 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, #EB5757 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
            />
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: 'var(--bg-light-red)' }}>
                <Clock className="h-6 w-6" style={{ color: '#EB5757' }} />
              </div>
              <div style={{ color: '#6B7280' }}>{t('revenueDashboard.cards.pending.label')}</div>
            </div>
            <div style={{ fontSize: '40px', fontWeight: 700, color: '#EB5757' }}>{t('revenueDashboard.cards.pending.amount')}</div>
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between">
                <span style={{ color: '#6B7280' }}>{t('revenueDashboard.cards.pending.items.0.name')}</span>
                <span style={{ color: '#1F2937', fontWeight: 600 }}>{t('revenueDashboard.cards.pending.items.0.amount')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ color: '#6B7280' }}>{t('revenueDashboard.cards.pending.items.1.name')}</span>
                <span style={{ color: '#1F2937', fontWeight: 600 }}>{t('revenueDashboard.cards.pending.items.1.amount')}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative overflow-hidden rounded-2xl bg-white p-8"
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div
              className="absolute right-0 top-0 h-32 w-32 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, #2F80ED 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
            />
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: 'var(--bg-light-blue)' }}>
                <BarChart3 className="h-6 w-6" style={{ color: '#2F80ED' }} />
              </div>
              <div style={{ color: '#6B7280' }}>{t('revenueDashboard.cards.monthly.label')}</div>
            </div>
            <div style={{ fontSize: '40px', fontWeight: 700, color: '#1F2937' }}>{t('revenueDashboard.cards.monthly.amount')}</div>
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: 'var(--bg-green-success)' }} />
                  <span style={{ color: '#6B7280' }}>{t('revenueDashboard.cards.monthly.items.0.label')}</span>
                </div>
                <span style={{ color: '#1F2937', fontWeight: 600 }}>{t('revenueDashboard.cards.monthly.items.0.amount')}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: 'var(--bg-blue-primary)' }} />
                  <span style={{ fontSize: '14px', color: '#6B7280' }}>{t('revenueDashboard.cards.monthly.items.1.label')}</span>
                </div>
                <span style={{ fontSize: '14px', color: '#1F2937', fontWeight: 600 }}>{t('revenueDashboard.cards.monthly.items.1.amount')}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-6" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
          <h3 className="mb-6" style={{ fontSize: '20px', fontWeight: 600, color: '#1F2937' }}>
            {t('revenueDashboard.paymentBreakdown.title')}
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: 'var(--bg-green-50)' }}>
                <Banknote className="h-6 w-6" style={{ color: '#27AE60' }} />
              </div>
              <div>
                <div style={{ color: '#6B7280' }}>{t('revenueDashboard.paymentBreakdown.methods.cash.label')}</div>
                <div style={{ fontSize: '24px', fontWeight: 700, color: '#1F2937' }}>{t('revenueDashboard.paymentBreakdown.methods.cash.amount')}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: 'var(--bg-pink-50)' }}>
                <CreditCard className="h-6 w-6" style={{ color: '#E2136E' }} />
              </div>
              <div>
                <div style={{ color: '#6B7280' }}>{t('revenueDashboard.paymentBreakdown.methods.bkash.label')}</div>
                <div style={{ fontSize: '24px', fontWeight: 700, color: '#1F2937' }}>{t('revenueDashboard.paymentBreakdown.methods.bkash.amount')}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: 'var(--bg-orange-50)' }}>
                <CreditCard className="h-6 w-6" style={{ color: '#F47920' }} />
              </div>
              <div>
                <div style={{ color: '#6B7280' }}>{t('revenueDashboard.paymentBreakdown.methods.nagad.label')}</div>
                <div style={{ fontSize: '24px', fontWeight: 700, color: '#1F2937' }}>{t('revenueDashboard.paymentBreakdown.methods.nagad.amount')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
