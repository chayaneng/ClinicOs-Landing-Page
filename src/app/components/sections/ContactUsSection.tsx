import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ContactUsSection() {
  const { t } = useTranslation();
  const contactCards = [
    {
      icon: Phone,
      title: t('contact.cards.call.title'),
      detail: t('contact.cards.call.detail'),
      subtitle: t('contact.cards.call.subtitle')
    },
    {
      icon: MessageCircle,
      title: t('contact.cards.whatsapp.title'),
      detail: t('contact.cards.whatsapp.detail'),
      subtitle: t('contact.cards.whatsapp.subtitle')
    },
    {
      icon: Mail,
      title: t('contact.cards.email.title'),
      detail: t('contact.cards.email.detail'),
      subtitle: t('contact.cards.email.subtitle')
    },
    {
      icon: MapPin,
      title: t('contact.cards.office.title'),
      detail: t('contact.cards.office.detail'),
      subtitle: t('contact.cards.office.subtitle')
    }
  ];

  return (
    <section className="py-24">
      <div className="max-w-[var(--section-max-width)] mx-auto px-6">
        <div
          className="overflow-hidden rounded-[32px] border p-8 md:p-12"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
            borderColor: 'rgba(47, 128, 237, 0.12)',
            boxShadow: '0 24px 60px rgba(47, 128, 237, 0.10)'
          }}
        >
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-4" style={{ fontSize: '14px', fontWeight: 700, color: '#2F80ED', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {t('contact.badge')}
              </p>
              <h2 className="mb-5" style={{ fontSize: '44px', fontWeight: 700, lineHeight: '1.15', color: '#1F2937' }}>
                {t('contact.title')}
              </h2>
              <p className="mb-8 max-w-[540px]" style={{ fontSize: '18px', color: '#6B7280', lineHeight: '1.7' }}>
                {t('contact.subtitle')}
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  className="rounded-xl px-8 py-4 text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: '#2F80ED', fontSize: '16px', fontWeight: 600 }}
                >
                  {t('contact.primary')}
                </button>
                <button
                  className="rounded-xl px-8 py-4 transition-all hover:opacity-85"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #2F80ED',
                    color: '#2F80ED',
                    fontSize: '16px',
                    fontWeight: 600
                  }}
                >
                  {t('contact.secondary')}
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {contactCards.map(({ icon: Icon, title, detail, subtitle }) => (
                <div
                  key={title}
                  className="rounded-2xl border p-5"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E5E7EB',
                    boxShadow: '0 10px 24px rgba(15, 23, 42, 0.06)'
                  }}
                >
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ backgroundColor: '#EAF3FF' }}
                  >
                    <Icon className="h-6 w-6" style={{ color: '#2F80ED' }} />
                  </div>
                  <h3 className="mb-2" style={{ fontSize: '18px', fontWeight: 700, color: '#1F2937' }}>
                    {title}
                  </h3>
                  <p className="mb-2" style={{ fontSize: '15px', fontWeight: 600, color: '#111827' }}>
                    {detail}
                  </p>
                  <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: '1.6' }}>
                    {subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
