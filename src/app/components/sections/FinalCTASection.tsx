import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function FinalCTASection() {
  const { t } = useTranslation();

  return (
    <section className="py-18">
      <div className="max-w-[var(--section-max-width)] mx-auto px-6 text-center">
        <h2 className="mb-8" style={{ fontSize: '52px', fontWeight: 700, color: '#1F2937' }}>
          {t('finalCta.title')}
        </h2>
        <p className="mb-12" style={{ fontSize: '20px', color: '#6B7280' }}>
          {t('finalCta.subtitle')}
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <button className="px-10 py-5 rounded-xl text-white transition-all hover:opacity-90"
            style={{ backgroundColor: '#2F80ED', fontSize: '18px', fontWeight: 600 }}>
            {t('finalCta.primary')}
          </button>
          <button className="px-10 py-5 rounded-xl text-white flex items-center gap-3 transition-all hover:opacity-90"
            style={{ backgroundColor: '#25D366', fontSize: '18px', fontWeight: 600 }}>
            <Phone className="w-5 h-5" />
            {t('finalCta.secondary')}
          </button>
        </div>
      </div>
    </section>
  );
}
