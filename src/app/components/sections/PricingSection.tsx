import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function PricingCard({ title, price, period, features, highlighted = false, badge }: { title: string, price: string, period: string, features: string[], highlighted?: boolean, badge?: string }) {
  const { t } = useTranslation();

  return (
    <motion.div
      className="p-10 rounded-2xl relative"
      style={{
        backgroundColor: highlighted ? 'var(--bg-blue-primary)' : 'var(--bg-white)',
        boxShadow: highlighted ? '0 10px 30px rgba(47,128,237,0.3)' : '0 4px 12px rgba(0,0,0,0.06)',
        border: highlighted ? 'none' : '2px solid #E5E7EB'
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {badge && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full"
          style={{ backgroundColor: 'var(--bg-green-success)', color: '#FFFFFF', fontSize: '14px', fontWeight: 600 }}>
          {badge}
        </div>
      )}
      <h3 className="mb-2" style={{ fontSize: '24px', fontWeight: 600, color: highlighted ? '#FFFFFF' : '#1F2937' }}>{title}</h3>
      <div className="mb-6">
        <span style={{ fontSize: '48px', fontWeight: 700, color: highlighted ? '#FFFFFF' : '#1F2937' }}>{price}</span>
        <span style={{ fontSize: '18px', color: highlighted ? '#EAF3FF' : '#6B7280' }}> {period}</span>
      </div>
      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: highlighted ? '#FFFFFF' : '#27AE60' }} />
            <span style={{ color: highlighted ? '#FFFFFF' : '#1F2937' }}>{feature}</span>
          </li>
        ))}
      </ul>
      <button className="w-full py-4 rounded-xl transition-all hover:opacity-90"
        style={{
          backgroundColor: highlighted ? 'var(--bg-white)' : 'var(--bg-blue-primary)',
          color: highlighted ? '#2F80ED' : '#FFFFFF',
          fontSize: '16px',
          fontWeight: 600
        }}>
        {t('pricing.cta')}
      </button>
    </motion.div>
  );
}

export default function PricingSection() {
  const { t } = useTranslation();

  return (
    <section className="py-18">
      <div className="max-w-[var(--section-max-width)] mx-auto px-6">
        <h2 className="text-center mb-6" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
          {t('pricing.title')}
        </h2>
        <p className="text-center mb-16" style={{ fontSize: '20px', color: '#6B7280' }}>
          {t('pricing.subtitle')}
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <PricingCard
            title={t('pricing.plans.monthly.title')}
            price={t('pricing.plans.monthly.price')}
            period={t('pricing.plans.monthly.period')}
            features={t('pricing.plans.monthly.features', { returnObjects: true }) as string[]}
          />
          <PricingCard
            title={t('pricing.plans.yearly.title')}
            price={t('pricing.plans.yearly.price')}
            period={t('pricing.plans.yearly.period')}
            features={t('pricing.plans.yearly.features', { returnObjects: true }) as string[]}
            highlighted={true}
            badge={t('pricing.plans.yearly.badge')}
          />
        </div>
      </div>
    </section>
  );
}
