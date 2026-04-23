import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function TestimonialCard({
  quote,
  name,
  role,
  avatar,
  rating = 5
}: {
  quote: string
  name: string
  role: string
  avatar: string
  rating?: number
}) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -5 }}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <motion.div
            className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 border-4 border-blue-100 shadow-md"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={avatar}
              alt={name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="flex-1">
            <h4 className="text-xl font-bold text-gray-900 mb-1">{name}</h4>
            <p className="text-sm text-gray-600 font-medium">{role}</p>
          </div>
        </div>

        <Quote className="w-8 h-8 text-blue-500 opacity-60 flex-shrink-0" />
      </div>

      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="w-5 h-5"
            style={{
              fill: i < rating ? '#FDB022' : '#E5E7EB',
              color: i < rating ? '#FDB022' : '#E5E7EB'
            }}
          />
        ))}
      </div>

      <blockquote className="text-gray-700 leading-relaxed text-base font-medium">
        "{quote}"
      </blockquote>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const { t } = useTranslation();
  const testimonials = [
    {
      avatar: 'https://www.doctorbangladesh.com/wp-content/uploads/2021/12/Dr.-Md.-Mahbubur-Rahman-Khan.jpg',
      name: t('testimonials.items.0.name'),
      role: t('testimonials.items.0.role'),
      quote: t('testimonials.items.0.quote'),
      rating: 5
    },
    {
      avatar: 'https://amzhospitalbd.com/storage/doctors/May2025/DcezPeqzq6pR5yMpfFzd.jpg',
      name: t('testimonials.items.1.name'),
      role: t('testimonials.items.1.role'),
      quote: t('testimonials.items.1.quote'),
      rating: 5
    }
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#2F80ED', marginBottom: '8px' }}>
              {t('testimonials.badge')}
            </p>

            <h2 style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937', marginBottom: '12px' }}>
              {t('testimonials.title')}
            </h2>

            <p style={{ fontSize: '16px', color: '#6B7280', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
              {t('testimonials.subtitle')}
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col gap-12 max-w-5xl mx-auto">
          <div className="flex justify-start">
            <div className="w-3/4">
              <TestimonialCard
                avatar={testimonials[0].avatar}
                name={testimonials[0].name}
                role={testimonials[0].role}
                quote={testimonials[0].quote}
                rating={testimonials[0].rating}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <div className="w-3/4">
              <TestimonialCard
                avatar={testimonials[1].avatar}
                name={testimonials[1].name}
                role={testimonials[1].role}
                quote={testimonials[1].quote}
                rating={testimonials[1].rating}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
