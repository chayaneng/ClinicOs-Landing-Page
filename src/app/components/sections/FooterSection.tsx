import { Phone, Mail, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function FooterSection() {
  const { t } = useTranslation();

  return (
    <footer className="py-16" style={{ backgroundColor: 'var(--bg-dark-gray)' }}>
      <div className="max-w-[var(--section-max-width)] mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="mb-4" style={{ fontSize: '24px', fontWeight: 700, color: '#FFFFFF' }}>
              ClinicOS
            </h3>
            <p style={{ color: '#9CA3AF' }}>
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h4 className="mb-4" style={{ fontSize: '18px', fontWeight: 600, color: '#FFFFFF' }}>
              {t('footer.contact')}
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" style={{ color: '#9CA3AF' }} />
                <span style={{ color: '#9CA3AF' }}>+880 1XXX-XXXXXX</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" style={{ color: '#25D366' }} />
                <span style={{ color: '#9CA3AF' }}>{t('footer.whatsapp')}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-4" style={{ fontSize: '18px', fontWeight: 600, color: '#FFFFFF' }}>
              {t('footer.email')}
            </h4>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5" style={{ color: '#9CA3AF' }} />
              <span style={{ color: '#9CA3AF' }}>support@clinicos.com</span>
            </div>
          </div>

          <div>
            <h4 className="mb-4" style={{ fontSize: '18px', fontWeight: 600, color: '#FFFFFF' }}>
              {t('footer.address')}
            </h4>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 mt-1" style={{ color: '#9CA3AF' }} />
              <span style={{ color: '#9CA3AF' }}>
                {t('footer.location')}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t" style={{ borderColor: '#374151' }}>
          <p className="text-center" style={{ color: '#9CA3AF' }}>
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
