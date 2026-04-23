import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

type PaymentMethod = {
  name: string;
  color: string;
  image: string;
};

function createPlaceholderImage(label: string, bg: string, text: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200">
      <rect width="320" height="200" rx="28" fill="${bg}" />
      <rect x="22" y="22" width="276" height="156" rx="22" fill="rgba(255,255,255,0.78)" />
      <text x="160" y="90" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="${text}">
        ${label}
      </text>
      <text x="160" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="${text}">
        Replace with logo image
      </text>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const paymentMethods: PaymentMethod[] = [
  {
    name: 'bKash',
    color: '#E2136E',
    image: './assets/BKash-Logo.wine.png',
  },
  {
    name: 'Nagad',
    color: '#F47920',
    image: './assets/Nagad-Logo.wine.png',
  },
  {
    name: 'Rocket',
    color: '#8B1E3F',
    image: './assets/vecteezy_rocket-color-logo-mobile-banking-icon_68706013.png',
  },
  {
    name: 'Bank',
    color: '#2563EB',
    image: './assets/bank-icon-logo-design-vector.jpg',
  },
  {
    name: 'SSL Commerz',
    color: '#0F766E',
    image: './assets/SSL-Commerz-Logo.png',
  },
];

export default function TrustSection() {
  const { t } = useTranslation();

  return (
    <section className="relative py-24">
      <div className="relative z-10 mx-auto max-w-[var(--section-max-width)] px-6">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
          >
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-2"
              style={{ backgroundColor: 'var(--bg-light-blue)', color: 'var(--bg-blue-primary)' }}
            >
              <ShieldCheck className="h-4 w-4" />
              <span className="text-sm font-semibold">{t('trust.badge')}</span>
            </div>

            <h2
              className="mt-5 max-w-lg"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', lineHeight: '1.08', fontWeight: 700, color: '#1F2937' }}
            >
              {t('trust.title')}
            </h2>

            <p className="mt-4 max-w-md text-[17px] leading-7 text-gray-600">
              {t('trust.subtitle')}
            </p>

            <div
              className="mt-8 rounded-[28px] border p-6"
              style={{
                backgroundColor: 'rgba(255,255,255,0.88)',
                borderColor: 'rgba(39, 174, 96, 0.18)',
                boxShadow: '0 18px 40px rgba(15, 23, 42, 0.06)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: 'rgba(39, 174, 96, 0.12)' }}
                >
                  <ShieldCheck className="h-6 w-6" style={{ color: '#27AE60' }} />
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-900">{t('trust.security.title')}</div>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {t('trust.security.description')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            {paymentMethods.map((method, index) => (
              <motion.article
                key={method.name}
                className="overflow-hidden rounded-[26px] border bg-white"
                style={{
                  borderColor: 'rgba(15, 23, 42, 0.08)',
                  boxShadow: '0 16px 40px rgba(15, 23, 42, 0.06)',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: 0.12 + index * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-50">
                  <img
                    src={method.image}
                    alt={t('trust.logos.logoAlt', { name: method.name })}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex items-center justify-between px-5 py-4">
                  <div className="text-base font-semibold text-gray-900">{method.name}</div>
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: method.color }}
                  />
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
