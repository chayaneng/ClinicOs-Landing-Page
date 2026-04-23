import { motion } from 'motion/react';
import { User, Calendar, Stethoscope, CheckCircle2 } from 'lucide-react';

const howItWorksSteps = [
  {
    image: "https://images.unsplash.com/photo-1639182697243-9641e4b2f4b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    title: "Patients Register Instantly",
    shortTitle: "Self-Service",
    description: "Patients register themselves in seconds, reducing your front desk workload by 80%. No more paper forms or manual data entry.",
    icon: User,
    color: "#2F80ED"
  },
  {
    image: "https://images.unsplash.com/photo-1633526543814-9718c8922b7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    title: "Zero Scheduling Conflicts",
    shortTitle: "Smart Booking",
    description: "System automatically prevents double bookings and optimizes doctor schedules. Your clinic runs like clockwork.",
    icon: Calendar,
    color: "#2F80ED"
  },
  {
    image: "https://images.unsplash.com/photo-1758691462413-b07dee2933fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    title: "Better Patient Care",
    shortTitle: "Digital Records",
    description: "Doctors access complete patient history instantly, leading to faster diagnoses and more personalized treatment plans.",
    icon: Stethoscope,
    color: "#2F80ED"
  },
  {
    image: "https://images.unsplash.com/photo-1603899122361-e99b4f6fecf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    title: "95% Payment Collection",
    shortTitle: "Revenue Boost",
    description: "Automated billing with multiple payment options (cash, bKash, Nagad) increases your revenue collection rate dramatically.",
    icon: CheckCircle2,
    color: "#27AE60"
  }
];

export default function WhatHappensSection() {
  return (
    <section className="py-18 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-white)' }}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, #2F80ED 0%, transparent 70%)' }}></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, #27AE60 0%, transparent 70%)' }}></div>
      </div>

      <div className="max-w-[var(--section-max-width)] mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="mb-4" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
            A Day Inside Your Clinic
          </h2>
          <p className="max-w-2xl mx-auto" style={{ fontSize: '20px', color: '#6B7280' }}>
            See how ClinicOS transforms your daily operations and boosts your revenue
          </p>
        </div>

        {/* Glassmorphism Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {howItWorksSteps.map((step, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div
                className="p-8 rounded-3xl backdrop-blur-xl border relative overflow-hidden h-full"
                style={{
                  backgroundColor: 'var(--bg-white-70)',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              >
                {/* Background Gradient */}
                <div
                  className="absolute inset-0 opacity-10 rounded-3xl"
                  style={{
                    background: `linear-gradient(135deg, ${step.color}20 0%, transparent 50%)`
                  }}
                ></div>

                {/* Floating Icon */}
                <motion.div
                  className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{
                    backgroundColor: step.color,
                    boxShadow: `0 8px 24px ${step.color}40`
                  }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${step.color}20` }}
                    >
                      <step.icon className="w-6 h-6" style={{ color: step.color }} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">{step.title}</h3>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-6">{step.description}</p>

                  {/* Benefit Highlight */}
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: step.color }}
                    ></div>
                    <span className="text-sm font-medium" style={{ color: step.color }}>
                      Immediate impact on your clinic
                    </span>
                  </div>
                </div>

                {/* Subtle Border Animation */}
                <motion.div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: `linear-gradient(45deg, transparent, ${step.color}10, transparent)`,
                    opacity: 0
                  }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div
            className="inline-block p-6 rounded-2xl backdrop-blur-xl"
            style={{
              backgroundColor: 'var(--bg-white-80)',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
            }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Ready to Transform Your Clinic?</h3>
            <p className="text-gray-600 mb-4">Join hundreds of clinics already using ClinicOS</p>
            <button
              className="px-8 py-3 rounded-xl text-white transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--bg-blue-primary)', fontSize: '16px', fontWeight: 600 }}
            >
              Start Free Trial (No Credit Card)
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}