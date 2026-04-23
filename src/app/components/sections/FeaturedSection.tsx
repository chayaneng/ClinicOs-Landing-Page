import { motion } from 'motion/react';
import {
  Users,
  Calendar,
  Banknote,
  CreditCard,
  Bell,
  BarChart3,
  Stethoscope,
  Package,
  Smartphone
} from 'lucide-react';

function FeatureCard({ icon: Icon, title, description, color }: { icon: any, title: string, description: string, color: string }) {
  return (
    <motion.div
      className="p-8 rounded-2xl bg-white hover:shadow-xl transition-all"
      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
        style={{ backgroundColor: color === '#27AE60' ? '#D1FAE5' : '#EAF3FF' }}>
        <Icon className="w-7 h-7" style={{ color }} />
      </div>
      <h3 className="mb-3" style={{ fontSize: '20px', fontWeight: 600, color: '#1F2937' }}>{title}</h3>
      <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: '1.6' }}>{description}</p>
    </motion.div>
  );
}

export default function FeaturedSection() {
  return (
    <section className="py-18">
      <div className="max-w-[var(--section-max-width)] mx-auto px-6">
        <h2 className="text-center mb-6" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
          Everything Your Clinic Needs
        </h2>
        <p className="text-center mb-16 max-w-2xl mx-auto" style={{ fontSize: '20px', color: '#6B7280' }}>
          All essential features in one simple system
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={Users}
            title="Patient Management"
            description="Complete digital records, search history, track treatments, everything in one place"
            color="#2F80ED"
          />
          <FeatureCard
            icon={Calendar}
            title="Smart Scheduling"
            description="Book appointments instantly, avoid double-booking, manage multiple doctors"
            color="#2F80ED"
          />
          <FeatureCard
            icon={Banknote}
            title="Billing & Invoices"
            description="Auto-generate bills, print receipts, track payments, no manual calculations"
            color="#27AE60"
          />
          <FeatureCard
            icon={CreditCard}
            title="bKash/Nagad Payment"
            description="Accept digital payments, instant confirmation, automatic receipt generation"
            color="#27AE60"
          />
          <FeatureCard
            icon={Bell}
            title="SMS Reminders"
            description="Automatic appointment reminders, reduce no-shows, improve attendance"
            color="#2F80ED"
          />
          <FeatureCard
            icon={BarChart3}
            title="Revenue Reports"
            description="Daily/monthly earnings, unpaid bills, patient statistics, growth tracking"
            color="#27AE60"
          />
          <FeatureCard
            icon={Stethoscope}
            title="Doctor Dashboard"
            description="Today's schedule, patient history, quick notes, prescription templates"
            color="#2F80ED"
          />
          <FeatureCard
            icon={Package}
            title="Medicine Inventory"
            description="Track stock levels, low stock alerts, medicine sales, expiry tracking"
            color="#2F80ED"
          />
          <FeatureCard
            icon={Smartphone}
            title="Mobile Access"
            description="Use on phone, tablet, or computer. Check your clinic from anywhere"
            color="#2F80ED"
          />
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 rounded-xl text-white transition-all hover:opacity-90"
            style={{ backgroundColor: '#2F80ED', fontSize: '16px', fontWeight: 600 }}>
            See All Features
          </button>
        </div>
      </div>
    </section>
  );
}