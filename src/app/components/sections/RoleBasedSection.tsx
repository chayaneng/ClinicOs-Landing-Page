import { motion } from 'motion/react';
import { Stethoscope, User, Settings, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Component: Role Card with Image
function RoleCardWithImage({ image, icon: Icon, title, description, features }: { image: string, icon: any, title: string, description: string, features: string[] }) {
  return (
    <motion.div
      className="rounded-2xl bg-white overflow-hidden hover:shadow-xl transition-all"
      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 100%)' }}></div>

        {/* Icon Badge on Image */}
        <div className="absolute bottom-4 left-4 w-14 h-14 rounded-xl flex items-center justify-center backdrop-blur-md"
          style={{ backgroundColor: 'var(--bg-white-90)' }}>
          <Icon className="w-7 h-7" style={{ color: '#2F80ED' }} />
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <h3 className="mb-2" style={{ fontSize: '24px', fontWeight: 600, color: '#1F2937' }}>{title}</h3>
        <p className="mb-6" style={{ fontSize: '15px', color: '#6B7280', lineHeight: '1.6' }}>{description}</p>

        <ul className="space-y-3">
          {features.map((feature, index) => (
            <motion.li
              key={index}
              className="flex items-start gap-2"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#27AE60' }} />
              <span style={{ fontSize: '14px', color: '#1F2937' }}>{feature}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function RoleBasedSection() {
  const { t } = useTranslation();

  return (
    <section className="py-18">
      <div className="max-w-[var(--section-max-width)] mx-auto px-6">
        <h2 className="text-center mb-6" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
          {t('roleBased.title')}
        </h2>
        <p className="text-center mb-16 max-w-2xl mx-auto" style={{ fontSize: '20px', color: '#6B7280' }}>
          {t('roleBased.subtitle')}
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <RoleCardWithImage
            image="https://images.unsplash.com/photo-1758691462413-b07dee2933fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBleGFtaW5pbmclMjBwYXRpZW50JTIwY2xpbmljfGVufDF8fHx8MTc3NjY4MTE4NHww&ixlib=rb-4.1.0&q=80&w=1080"
            icon={Stethoscope}
            title={t('roleBased.roles.doctor.title')}
            description={t('roleBased.roles.doctor.description')}
            features={t('roleBased.roles.doctor.features', { returnObjects: true }) as string[]}
          />
          <RoleCardWithImage
            image="https://images.unsplash.com/photo-1672985020559-7ee234a5250f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWNlcHRpb25pc3QlMjBkZXNrJTIwbWVkaWNhbCUyMGNsaW5pY3xlbnwxfHx8fDE3NzY2ODExODR8MA&ixlib=rb-4.1.0&q=80&w=1080"
            icon={User}
            title={t('roleBased.roles.receptionist.title')}
            description={t('roleBased.roles.receptionist.description')}
            features={t('roleBased.roles.receptionist.features', { returnObjects: true }) as string[]}
          />
          <RoleCardWithImage
            image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMGFuYWx5dGljcyUyMGRhc2hib2FyZCUyMGNvbXB1dGVyfGVufDF8fHx8MTc3NzY1OTA5NHww&ixlib=rb-4.1.0&q=80&w=1080"
            icon={Settings}
            title={t('roleBased.roles.admin.title')}
            description={t('roleBased.roles.admin.description')}
            features={t('roleBased.roles.admin.features', { returnObjects: true }) as string[]}
          />
        </div>
      </div>
    </section>
  );
}
