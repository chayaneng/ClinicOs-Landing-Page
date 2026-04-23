import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

// Component: Testimonial Card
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
      className="relative overflow-hidden rounded-2xl backdrop-blur-sm p-6 border border-white/30 transition-all duration-300"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)'
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{
        y: -4,
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)'
      }}
    >
      {/* Top section: Avatar, Name, Role, Quote Icon */}
      <div className="flex justify-between items-start gap-4 mb-4">
        <div className="flex items-start gap-3 flex-1">
          {/* Avatar */}
          <motion.div
            className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-gray-100"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={avatar}
              alt={name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Name and role */}
          <div className="flex-1 min-w-0">
            <div style={{ fontWeight: 700, color: '#1F2937', fontSize: '14px' }} className="truncate">{name}</div>
            <div style={{ fontSize: '12px', color: '#6B7280', fontWeight: 500 }} className="truncate">{role}</div>
          </div>
        </div>

        {/* Quote icon */}
        <Quote className="w-5 h-5 flex-shrink-0" style={{ color: '#2F80ED', opacity: 0.4 }} />
      </div>

      {/* Star rating */}
      <div className="flex gap-0.5 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="w-3.5 h-3.5"
            style={{
              fill: i < rating ? '#FDB022' : '#E5E7EB',
              color: i < rating ? '#FDB022' : '#E5E7EB'
            }}
          />
        ))}
      </div>

      {/* Quote text */}
      <p style={{
        fontSize: '14px',
        color: '#4B5563',
        lineHeight: '1.6',
        fontWeight: 500
      }}>
        {quote}
      </p>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const testimonials = [
    {
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      name: "Dr. Rahman",
      role: "General Physician, Dhaka",
      quote: "ClinicOS saved me 3 hours every day. Now I can see more patients!",
      rating: 5
    },
    {
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      name: "Dr. Fatima",
      role: "Pediatrician, Chittagong",
      quote: "The patient records are so easy to manage now. I can access them from anywhere during emergencies and it has saved lives!",
      rating: 5
    },
    {
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      name: "Dr. Karim",
      role: "Dentist, Sylhet",
      quote: "Even my 60-year-old receptionist learned it in one day. Very simple!",
      rating: 5
    },
    {
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      name: "Dr. Sohana",
      role: "Cardiologist, Dhaka",
      quote: "The revenue dashboard gives me insights I never had before. It's a game-changer!",
      rating: 5
    },
    {
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      name: "Dr. Hasan",
      role: "Orthopedic Surgeon, Khulna",
      quote: "Patient management is seamless. My clinic is now fully digital!",
      rating: 5
    },
    {
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      name: "Dr. Priya",
      role: "Dermatologist, Sylhet",
      quote: "The SMS reminders have reduced no-shows significantly. Highly recommended!",
      rating: 5
    }
  ];

  return (
    <section className="py-24" style={{ backgroundColor: 'var(--bg-light-gray)' }}>
      <div className="max-w-[1140px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#2F80ED', marginBottom: '8px' }}>
              💬 Testimonials
            </p>

            <h2 style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937', marginBottom: '12px' }}>
              Public Cheers for Us!
            </h2>

            <p style={{ fontSize: '16px', color: '#6B7280', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto' }}>
              Find out how our users are spreading the word!
            </p>
          </motion.div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              avatar={testimonial.avatar}
              name={testimonial.name}
              role={testimonial.role}
              quote={testimonial.quote}
              rating={testimonial.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
}