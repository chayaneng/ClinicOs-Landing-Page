import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  User,
  Calendar,
  Stethoscope,
  Banknote,
  CheckSquare,
  Clock,
  Users,
  Shield,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  PlayCircle,
  TrendingUp,
  FileText,
  Settings,
  X,
  ArrowRight,
  Bell,
  Database,
  BarChart3,
  MessageSquare,
  Package,
  CreditCard,
  Smartphone
} from 'lucide-react';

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

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);

  // Auto-transition workflow steps every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWorkflowStep((prev) => (prev + 1) % 5);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Section 1: Hero with Glass Workflow */}
      <section className="relative overflow-hidden pt-20 pb-32" style={{ backgroundColor: '#F7FAFC' }}>
        {/* Background Gradient Blob */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #2F80ED 0%, transparent 70%)' }}></div>

        <div className="max-w-[1140px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-block px-4 py-2 rounded-full mb-6"
                style={{ backgroundColor: '#EAF3FF', color: '#2F80ED' }}>
                Built for Bangladesh Clinics
              </div>

              <h1 className="mb-6" style={{ fontSize: '52px', fontWeight: 700, lineHeight: '1.2', color: '#1F2937' }}>
                Stop Losing Money in Your Clinic
              </h1>

              <p className="mb-8" style={{ fontSize: '20px', color: '#6B7280' }}>
                Manage patients, appointments & billing automatically
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6" style={{ color: '#27AE60' }} />
                  <span style={{ color: '#1F2937' }}>Auto billing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6" style={{ color: '#27AE60' }} />
                  <span style={{ color: '#1F2937' }}>bKash/Nagad support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6" style={{ color: '#27AE60' }} />
                  <span style={{ color: '#1F2937' }}>No computer skills needed</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="px-8 py-4 rounded-xl text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: '#2F80ED', fontSize: '16px', fontWeight: 600 }}>
                  See Live Demo
                </button>
                <button className="px-8 py-4 rounded-xl flex items-center gap-2 transition-all hover:opacity-80"
                  style={{ backgroundColor: 'white', border: '2px solid #2F80ED', color: '#2F80ED', fontSize: '16px', fontWeight: 600 }}>
                  <PlayCircle className="w-5 h-5" />
                  Watch Flow
                </button>
              </div>
            </div>

            {/* Right: Glass Workflow Panel */}
            <div className="relative">
              <div className="p-8 rounded-2xl backdrop-blur-[20px] border"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.6)',
                  borderColor: 'rgba(255,255,255,0.4)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
                }}>
                <div className="space-y-4">
                  {/* Workflow Steps */}
                  <WorkflowStep
                    icon={User}
                    label="Patient Registration"
                    active={activeWorkflowStep === 0}
                    popup="Add patient details in 30 seconds"
                  />
                  <WorkflowStep
                    icon={Calendar}
                    label="Appointment Scheduled"
                    active={activeWorkflowStep === 1}
                    popup="Book date & time instantly"
                  />
                  <WorkflowStep
                    icon={Stethoscope}
                    label="Doctor Consultation"
                    active={activeWorkflowStep === 2}
                    popup="View full patient history"
                  />
                  <WorkflowStep
                    icon={Banknote}
                    label="Bill Generated"
                    active={activeWorkflowStep === 3}
                    popup="Auto-calculate total bill"
                  />
                  <WorkflowStep
                    icon={CheckSquare}
                    label="Payment Complete"
                    active={activeWorkflowStep === 4}
                    popup="Accept cash, bKash, or Nagad"
                  />
                </div>
              </div>

              {/* Floating Mini Cards */}
              <motion.div
                className="absolute -right-6 top-20 p-4 rounded-xl bg-white"
                style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" style={{ color: '#27AE60' }} />
                  <div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>Today's Revenue</div>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#1F2937' }}>৳12,450</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -left-6 bottom-20 p-4 rounded-xl bg-white"
                style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5" style={{ color: '#EB5757' }} />
                  <div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>Unpaid Bills</div>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#EB5757' }}>3</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Problems vs Solutions */}
      <section className="py-24" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <h2 className="text-center mb-6" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
            From Chaos to Control
          </h2>
          <p className="text-center mb-16 max-w-2xl mx-auto" style={{ fontSize: '20px', color: '#6B7280' }}>
            See how ClinicOS transforms daily clinic struggles into smooth operations
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Problems Column */}
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: '#FEE2E2' }}>
                  <X className="w-5 h-5" style={{ color: '#EB5757' }} />
                  <span style={{ color: '#EB5757', fontWeight: 600 }}>Without ClinicOS</span>
                </div>
              </div>

              <ProblemCard
                icon={FileText}
                title="Lost Patient Files"
                description="Papers scattered, files missing, impossible to find patient history"
              />
              <ProblemCard
                icon={Clock}
                title="Missed Appointments"
                description="No reminders, patients forget, empty slots waste time and money"
              />
              <ProblemCard
                icon={Banknote}
                title="Revenue Leakage"
                description="Unpaid bills, no follow-up, manual tracking errors cost you thousands"
              />
              <ProblemCard
                icon={Users}
                title="Staff Confusion"
                description="Who's coming today? Which doctor? What time? Everyone asks the same questions"
              />
            </div>

            {/* Solutions Column */}
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: '#D1FAE5' }}>
                  <CheckCircle2 className="w-5 h-5" style={{ color: '#27AE60' }} />
                  <span style={{ color: '#27AE60', fontWeight: 600 }}>With ClinicOS</span>
                </div>
              </div>

              <SolutionCard
                icon={Database}
                title="Digital Patient Records"
                description="Every patient detail saved, search in 2 seconds, complete history always available"
              />
              <SolutionCard
                icon={Bell}
                title="Auto SMS Reminders"
                description="Patients get automatic reminders, 90% attendance rate, no empty slots"
              />
              <SolutionCard
                icon={TrendingUp}
                title="Track Every Taka"
                description="Auto-track all payments, instant reports, recover every missed payment"
              />
              <SolutionCard
                icon={Calendar}
                title="Everyone Stays Updated"
                description="Real-time schedule, instant notifications, team always knows what's happening"
              />
            </div>
          </div>

          {/* Center Arrow - Desktop Only */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full items-center justify-center"
            style={{ backgroundColor: '#2F80ED', boxShadow: '0 10px 30px rgba(47,128,237,0.3)' }}>
            <ArrowRight className="w-8 h-8 text-white" />
          </div>
        </div>
      </section>

      {/* Section 2.5: Clinic Loss Calculator */}
      <section className="py-24" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-[800px] mx-auto px-6">
          <ClinicLossCalculator />
        </div>
      </section>

      {/* Section 3: Features We Offer */}
      <section className="py-24" style={{ backgroundColor: '#F7FAFC' }}>
        <div className="max-w-[1140px] mx-auto px-6">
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

      {/* Section 4: What Happens to Your Clinic */}
      <section className="py-24 relative overflow-hidden" style={{ backgroundColor: '#F7FAFC' }}>
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-0 w-96 h-96 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, #2F80ED 0%, transparent 70%)' }}></div>
          <div className="absolute bottom-20 left-0 w-96 h-96 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, #27AE60 0%, transparent 70%)' }}></div>
        </div>

        <div className="max-w-[1140px] mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="mb-4" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
              What Happens to Your Clinic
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
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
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
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
              }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Ready to Transform Your Clinic?</h3>
              <p className="text-gray-600 mb-4">Join hundreds of clinics already using ClinicOS</p>
              <button
                className="px-8 py-3 rounded-xl text-white transition-all hover:opacity-90"
                style={{ backgroundColor: '#2F80ED', fontSize: '16px', fontWeight: 600 }}
              >
                Start Free Trial
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 5: Revenue Dashboard */}
      <section className="py-24" style={{ backgroundColor: '#F7FAFC' }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <h2 className="text-center mb-6" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
            Track Every Taka
          </h2>
          <p className="text-center mb-16 max-w-2xl mx-auto" style={{ fontSize: '20px', color: '#6B7280' }}>
            Real-time revenue tracking and financial insights
          </p>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Today's Earnings */}
            <motion.div
              className="p-8 rounded-2xl bg-white relative overflow-hidden"
              style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, #27AE60 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#D1FAE5' }}>
                  <TrendingUp className="w-6 h-6" style={{ color: '#27AE60' }} />
                </div>
                <div style={{ fontSize: '14px', color: '#6B7280' }}>Today's Earnings</div>
              </div>
              <div style={{ fontSize: '40px', fontWeight: 700, color: '#1F2937' }}>৳12,450</div>
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-2 rounded-full" style={{ backgroundColor: '#E5E7EB' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: '#27AE60' }}
                    initial={{ width: '0%' }}
                    whileInView={{ width: '75%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                <span style={{ fontSize: '12px', color: '#27AE60', fontWeight: 600 }}>+15%</span>
              </div>
              <div className="mt-2" style={{ fontSize: '12px', color: '#6B7280' }}>15 patients today</div>
            </motion.div>

            {/* Pending Payments */}
            <motion.div
              className="p-8 rounded-2xl bg-white relative overflow-hidden"
              style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, #EB5757 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#FEE2E2' }}>
                  <Clock className="w-6 h-6" style={{ color: '#EB5757' }} />
                </div>
                <div style={{ fontSize: '14px', color: '#6B7280' }}>Pending Payments</div>
              </div>
              <div style={{ fontSize: '40px', fontWeight: 700, color: '#EB5757' }}>৳3,200</div>
              <div className="mt-6 space-y-2">
                <div className="flex justify-between items-center" style={{ fontSize: '14px' }}>
                  <span style={{ color: '#6B7280' }}>Rashid Ahmed</span>
                  <span style={{ color: '#1F2937', fontWeight: 600 }}>৳1,500</span>
                </div>
                <div className="flex justify-between items-center" style={{ fontSize: '14px' }}>
                  <span style={{ color: '#6B7280' }}>Fatima Khan</span>
                  <span style={{ color: '#1F2937', fontWeight: 600 }}>৳1,700</span>
                </div>
              </div>
            </motion.div>

            {/* Monthly Summary */}
            <motion.div
              className="p-8 rounded-2xl bg-white relative overflow-hidden"
              style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, #2F80ED 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#EAF3FF' }}>
                  <BarChart3 className="w-6 h-6" style={{ color: '#2F80ED' }} />
                </div>
                <div style={{ fontSize: '14px', color: '#6B7280' }}>This Month</div>
              </div>
              <div style={{ fontSize: '40px', fontWeight: 700, color: '#1F2937' }}>৳2,85,000</div>
              <div className="mt-6 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#27AE60' }}></div>
                    <span style={{ fontSize: '14px', color: '#6B7280' }}>Consultations</span>
                  </div>
                  <span style={{ fontSize: '14px', color: '#1F2937', fontWeight: 600 }}>৳1,85,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#2F80ED' }}></div>
                    <span style={{ fontSize: '14px', color: '#6B7280' }}>Medicines</span>
                  </div>
                  <span style={{ fontSize: '14px', color: '#1F2937', fontWeight: 600 }}>৳1,00,000</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Payment Methods */}
          <div className="mt-8 p-6 rounded-2xl bg-white" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
            <h3 className="mb-6" style={{ fontSize: '20px', fontWeight: 600, color: '#1F2937' }}>
              Payment Breakdown
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#E8F5E9' }}>
                  <Banknote className="w-6 h-6" style={{ color: '#27AE60' }} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: '#6B7280' }}>Cash</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#1F2937' }}>৳8,200</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#FCE4EC' }}>
                  <CreditCard className="w-6 h-6" style={{ color: '#E2136E' }} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: '#6B7280' }}>bKash</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#1F2937' }}>৳3,250</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: '#FFF3E0' }}>
                  <CreditCard className="w-6 h-6" style={{ color: '#F47920' }} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: '#6B7280' }}>Nagad</div>
                  <div style={{ fontSize: '24px', fontWeight: 700, color: '#1F2937' }}>৳1,000</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Role Based */}
      <section className="py-24" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <h2 className="text-center mb-6" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
            Perfect For Every Role
          </h2>
          <p className="text-center mb-16 max-w-2xl mx-auto" style={{ fontSize: '20px', color: '#6B7280' }}>
            Designed for everyone in your clinic
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <RoleCardWithImage
              image="https://images.unsplash.com/photo-1758691462413-b07dee2933fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBleGFtaW5pbmclMjBwYXRpZW50JTIwY2xpbmljfGVufDF8fHx8MTc3NjY4MTE4NHww&ixlib=rb-4.1.0&q=80&w=1080"
              icon={Stethoscope}
              title="Doctor"
              description="Focus on patients, not paperwork"
              features={["Patient history at a glance", "Quick prescription", "Treatment tracking"]}
            />
            <RoleCardWithImage
              image="https://images.unsplash.com/photo-1672985020559-7ee234a5250f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWNlcHRpb25pc3QlMjBkZXNrJTIwbWVkaWNhbCUyMGNsaW5pY3xlbnwxfHx8fDE3NzY2ODExODR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              icon={User}
              title="Receptionist"
              description="Fast booking & billing"
              features={["Quick patient registration", "Easy appointment scheduling", "Instant bill generation"]}
            />
            <RoleCardWithImage
              image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMGFuYWx5dGljcyUyMGRhc2hib2FyZCUyMGNvbXB1dGVyfGVufDF8fHx8MTc3NjY1OTA5NHww&ixlib=rb-4.1.0&q=80&w=1080"
              icon={Settings}
              title="Admin"
              description="Full control & insights"
              features={["Revenue reports", "Staff management", "Complete clinic overview"]}
            />
          </div>
        </div>
      </section>

      {/* Section 7: Trust */}
      <section className="py-24" style={{ backgroundColor: '#F7FAFC' }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <Shield className="w-16 h-16 mx-auto mb-6" style={{ color: '#27AE60' }} />
            <h2 className="mb-6" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
              Built for Bangladesh
            </h2>
            <p className="mb-12" style={{ fontSize: '20px', color: '#6B7280' }}>
              Supporting local payment methods you already use
            </p>

            <div className="flex items-center justify-center gap-12">
              <div className="text-center">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center mb-4 bg-white"
                  style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
                  <div style={{ fontSize: '32px', fontWeight: 700, color: '#E2136E' }}>bKash</div>
                </div>
                <div style={{ color: '#6B7280' }}>Instant Payment</div>
              </div>

              <div className="text-center">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center mb-4 bg-white"
                  style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
                  <div style={{ fontSize: '32px', fontWeight: 700, color: '#F47920' }}>Nagad</div>
                </div>
                <div style={{ color: '#6B7280' }}>Quick Transfer</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Testimonials */}
      <section className="py-24" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <h2 className="text-center mb-16" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
            What Doctors Say
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard
              quote="ClinicOS saved me 3 hours every day. Now I can see more patients!"
              name="Dr. Rahman"
              role="General Physician, Dhaka"
            />
            <TestimonialCard
              quote="No more lost bills or forgotten payments. Everything is tracked automatically."
              name="Dr. Fatima"
              role="Pediatrician, Chittagong"
            />
            <TestimonialCard
              quote="Even my 60-year-old receptionist learned it in one day. Very simple!"
              name="Dr. Karim"
              role="Dentist, Sylhet"
            />
          </div>
        </div>
      </section>

      {/* Section 9: Pricing */}
      <section className="py-24" style={{ backgroundColor: '#F7FAFC' }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <h2 className="text-center mb-6" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
            Simple, Transparent Pricing
          </h2>
          <p className="text-center mb-16" style={{ fontSize: '20px', color: '#6B7280' }}>
            No hidden costs. Cancel anytime.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <PricingCard
              title="Monthly"
              price="৳2,500"
              period="per month"
              features={[
                "Unlimited patients",
                "Unlimited appointments",
                "bKash/Nagad integration",
                "Basic reports",
                "Phone support"
              ]}
            />
            <PricingCard
              title="Yearly"
              price="৳25,000"
              period="per year"
              features={[
                "Everything in Monthly",
                "Save ৳5,000 per year",
                "Priority support",
                "Advanced reports",
                "Free updates"
              ]}
              highlighted={true}
              badge="Save 17%"
            />
          </div>
        </div>
      </section>

      {/* Section 10: Final CTA */}
      <section className="py-32" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-[1140px] mx-auto px-6 text-center">
          <h2 className="mb-8" style={{ fontSize: '52px', fontWeight: 700, color: '#1F2937' }}>
            Your clinic, fully under control
          </h2>
          <p className="mb-12" style={{ fontSize: '20px', color: '#6B7280' }}>
            Join 500+ clinics already using ClinicOS
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button className="px-10 py-5 rounded-xl text-white transition-all hover:opacity-90"
              style={{ backgroundColor: '#2F80ED', fontSize: '18px', fontWeight: 600 }}>
              Book Free Demo
            </button>
            <button className="px-10 py-5 rounded-xl text-white flex items-center gap-3 transition-all hover:opacity-90"
              style={{ backgroundColor: '#25D366', fontSize: '18px', fontWeight: 600 }}>
              <Phone className="w-5 h-5" />
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>

      {/* Section 11: FAQ */}
      <section className="py-24" style={{ backgroundColor: '#F7FAFC' }}>
        <div className="max-w-[800px] mx-auto px-6">
          <h2 className="text-center mb-16" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
            Common Questions
          </h2>

          <div className="space-y-4">
            <FaqItem
              question="Do I need computer skills?"
              answer="No! ClinicOS is designed for everyone. If you can use a smartphone, you can use ClinicOS. We provide free training and support."
              isOpen={openFaqIndex === 0}
              onToggle={() => setOpenFaqIndex(openFaqIndex === 0 ? null : 0)}
            />
            <FaqItem
              question="Can I use it on mobile?"
              answer="Yes! ClinicOS works on any device - computer, tablet, or smartphone. Access your clinic data anywhere, anytime."
              isOpen={openFaqIndex === 1}
              onToggle={() => setOpenFaqIndex(openFaqIndex === 1 ? null : 1)}
            />
            <FaqItem
              question="Is my data safe?"
              answer="Absolutely! We use bank-level security. Your data is encrypted and backed up daily. Only you can access your clinic information."
              isOpen={openFaqIndex === 2}
              onToggle={() => setOpenFaqIndex(openFaqIndex === 2 ? null : 2)}
            />
            <FaqItem
              question="How long does setup take?"
              answer="Most clinics are up and running in less than 30 minutes. We provide free setup assistance and training for your staff."
              isOpen={openFaqIndex === 3}
              onToggle={() => setOpenFaqIndex(openFaqIndex === 3 ? null : 3)}
            />
          </div>
        </div>
      </section>

      {/* Section 12: Footer */}
      <footer className="py-16" style={{ backgroundColor: '#1F2937' }}>
        <div className="max-w-[1140px] mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="mb-4" style={{ fontSize: '24px', fontWeight: 700, color: '#FFFFFF' }}>
                ClinicOS
              </h3>
              <p style={{ color: '#9CA3AF' }}>
                Modern clinic management for Bangladesh
              </p>
            </div>

            <div>
              <h4 className="mb-4" style={{ fontSize: '18px', fontWeight: 600, color: '#FFFFFF' }}>
                Contact
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5" style={{ color: '#9CA3AF' }} />
                  <span style={{ color: '#9CA3AF' }}>+880 1XXX-XXXXXX</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5" style={{ color: '#25D366' }} />
                  <span style={{ color: '#9CA3AF' }}>WhatsApp Support</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-4" style={{ fontSize: '18px', fontWeight: 600, color: '#FFFFFF' }}>
                Email
              </h4>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" style={{ color: '#9CA3AF' }} />
                <span style={{ color: '#9CA3AF' }}>support@clinicos.com</span>
              </div>
            </div>

            <div>
              <h4 className="mb-4" style={{ fontSize: '18px', fontWeight: 600, color: '#FFFFFF' }}>
                Address
              </h4>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1" style={{ color: '#9CA3AF' }} />
                <span style={{ color: '#9CA3AF' }}>
                  Dhaka, Bangladesh
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t" style={{ borderColor: '#374151' }}>
            <p className="text-center" style={{ color: '#9CA3AF' }}>
              © 2026 ClinicOS. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Component: Workflow Step
function WorkflowStep({ icon: Icon, label, active, popup }: { icon: any, label: string, active: boolean, popup: string }) {
  return (
    <motion.div
      className="flex items-center gap-4 p-4 rounded-xl transition-all relative"
      style={{
        backgroundColor: active ? '#EAF3FF' : 'transparent',
        borderLeft: active ? '4px solid #2F80ED' : '4px solid transparent'
      }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center"
        style={{ backgroundColor: active ? '#2F80ED' : '#E5E7EB' }}>
        <Icon className="w-6 h-6" style={{ color: active ? '#FFFFFF' : '#6B7280' }} />
      </div>
      <div className="flex-1">
        <div style={{ fontWeight: 600, color: active ? '#2F80ED' : '#1F2937' }}>{label}</div>
        <AnimatePresence>
          {active && (
            <motion.div
              className="mt-2 text-sm"
              style={{ color: '#6B7280' }}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {popup}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {active && (
        <motion.div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: '#27AE60' }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}

// Component: Problem Card
function ProblemCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <motion.div
      className="p-6 rounded-2xl bg-white border-2"
      style={{ borderColor: '#FEE2E2', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: '#FEE2E2' }}>
          <Icon className="w-6 h-6" style={{ color: '#EB5757' }} />
        </div>
        <div>
          <h3 className="mb-2" style={{ fontSize: '18px', fontWeight: 600, color: '#1F2937' }}>{title}</h3>
          <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: '1.6' }}>{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Component: Solution Card
function SolutionCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <motion.div
      className="p-6 rounded-2xl bg-white border-2"
      style={{ borderColor: '#D1FAE5', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: '#D1FAE5' }}>
          <Icon className="w-6 h-6" style={{ color: '#27AE60' }} />
        </div>
        <div>
          <h3 className="mb-2" style={{ fontSize: '18px', fontWeight: 600, color: '#1F2937' }}>{title}</h3>
          <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: '1.6' }}>{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Component: Feature Card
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

// Component: Solution Step
function SolutionStep({ icon: Icon, label, color = '#2F80ED' }: { icon: any, label: string, color?: string }) {
  return (
    <div className="flex flex-col items-center gap-4 relative">
      <div className="w-24 h-24 rounded-full flex items-center justify-center bg-white relative z-10"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
        <Icon className="w-12 h-12" style={{ color }} />
      </div>
      <div className="absolute -bottom-8 w-6 h-6 rounded-full flex items-center justify-center"
        style={{ backgroundColor: color }}>
        <CheckCircle2 className="w-4 h-4 text-white" />
      </div>
      <div className="text-center mt-6" style={{ color: '#1F2937', fontWeight: 600 }}>{label}</div>
    </div>
  );
}

// Component: How It Works Card
function HowItWorksCard({ number, title, description, icon: Icon }: { number: string, title: string, description: string, icon: any }) {
  return (
    <div className="p-8 rounded-2xl bg-white relative"
      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
      <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl flex items-center justify-center"
        style={{ backgroundColor: '#2F80ED', fontSize: '24px', fontWeight: 700, color: '#FFFFFF' }}>
        {number}
      </div>
      <Icon className="w-12 h-12 mb-4" style={{ color: '#2F80ED' }} />
      <h3 className="mb-3" style={{ fontSize: '24px', fontWeight: 600, color: '#1F2937' }}>{title}</h3>
      <p style={{ color: '#6B7280' }}>{description}</p>
    </div>
  );
}

// Component: Revenue Step
function RevenueStep({ icon: Icon, label, showMoney, color = '#2F80ED' }: { icon: any, label: string, showMoney: boolean, color?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 relative">
      <div className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ backgroundColor: showMoney ? '#27AE60' : color === '#27AE60' ? color : '#EAF3FF' }}>
        <Icon className="w-8 h-8" style={{ color: showMoney || color === '#27AE60' ? '#FFFFFF' : color }} />
      </div>
      {showMoney && (
        <motion.div
          className="absolute -top-2 -right-2"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <Banknote className="w-6 h-6" style={{ color: '#27AE60' }} />
        </motion.div>
      )}
      <div className="text-center" style={{ fontSize: '14px', color: '#1F2937', fontWeight: 500 }}>{label}</div>
    </div>
  );
}

// Component: Arrow
function Arrow() {
  return (
    <div className="flex items-center">
      <div className="w-8 h-0.5" style={{ backgroundColor: '#27AE60' }}></div>
      <div className="w-0 h-0 border-t-4 border-b-4 border-l-8 border-transparent"
        style={{ borderLeftColor: '#27AE60' }}></div>
    </div>
  );
}

// Component: How It Works Slide
function HowItWorksSlide({
  step,
  image,
  title,
  description,
  icon: Icon,
  color
}: {
  step: number,
  image: string,
  title: string,
  description: string,
  icon: any,
  color: string
}) {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 25,
        mass: 1
      }}
    >
      <div className="w-full max-w-3xl">
        {/* Main Card */}
        <div className="relative rounded-3xl overflow-hidden"
          style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>

          {/* Background Image */}
          <div className="relative h-[400px]">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(47,128,237,0.4) 0%, rgba(0,0,0,0.6) 100%)'
              }}></div>

            {/* Floating Step Number */}
            <motion.div
              className="absolute top-8 left-8 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-xl"
              style={{
                backgroundColor: 'rgba(255,255,255,0.25)',
                border: '2px solid rgba(255,255,255,0.4)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
              }}
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            >
              <span style={{ fontSize: '28px', fontWeight: 700, color: '#FFFFFF' }}>
                {step + 1}
              </span>
            </motion.div>

            {/* Floating Icon */}
            <motion.div
              className="absolute top-8 right-8 w-20 h-20 rounded-full flex items-center justify-center backdrop-blur-xl"
              style={{
                backgroundColor: `${color}20`,
                border: `2px solid ${color}60`,
                boxShadow: `0 8px 32px ${color}40`
              }}
              initial={{ scale: 0, rotate: 90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
            >
              <Icon className="w-10 h-10" style={{ color: '#FFFFFF' }} />
            </motion.div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-2"
              style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}>
              <motion.div
                className="h-full"
                style={{ backgroundColor: color }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 4, ease: "linear" }}
              />
            </div>
          </div>

          {/* Glass Content Card */}
          <motion.div
            className="relative p-8 backdrop-blur-2xl"
            style={{
              backgroundColor: 'rgba(255,255,255,0.95)',
              borderTop: '1px solid rgba(255,255,255,0.5)'
            }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
          >
            {/* Decorative Element */}
            <div className="absolute top-0 left-8 w-16 h-1 -translate-y-1/2 rounded-full"
              style={{ backgroundColor: color }}></div>

            <h3 className="mb-3" style={{ fontSize: '32px', fontWeight: 700, color: '#1F2937' }}>
              {title}
            </h3>
            <p style={{ fontSize: '18px', color: '#6B7280', lineHeight: '1.7' }}>
              {description}
            </p>

            {/* Feature Tags */}
            <div className="flex gap-2 mt-6">
              {step === 0 && ['Quick', '30 Seconds', 'Simple Form'].map((tag, i) => (
                <motion.span
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    backgroundColor: `${color}15`,
                    color: color,
                    fontWeight: 600
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  {tag}
                </motion.span>
              ))}
              {step === 1 && ['Auto-Check', 'No Double Booking', 'Instant'].map((tag, i) => (
                <motion.span
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    backgroundColor: `${color}15`,
                    color: color,
                    fontWeight: 600
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  {tag}
                </motion.span>
              ))}
              {step === 2 && ['Digital Records', 'Smart Notes', 'History'].map((tag, i) => (
                <motion.span
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    backgroundColor: `${color}15`,
                    color: color,
                    fontWeight: 600
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  {tag}
                </motion.span>
              ))}
              {step === 3 && ['bKash', 'Nagad', 'Cash', 'Auto Receipt'].map((tag, i) => (
                <motion.span
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    backgroundColor: `${color}15`,
                    color: color,
                    fontWeight: 600
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Floating Particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-full"
            style={{
              backgroundColor: `${color}60`,
              top: `${15 + i * 15}%`,
              left: `${5 + i * 18}%`,
              filter: 'blur(1px)'
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// Component: Animated Step Card
function AnimatedStepCard({ number, title, description, icon: Icon, delay, highlight = false }: { number: string, title: string, description: string, icon: any, delay: number, highlight?: boolean }) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <div className="p-6 rounded-2xl bg-white hover:shadow-xl transition-all relative overflow-hidden"
        style={{
          boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
          border: highlight ? '2px solid #27AE60' : '2px solid transparent'
        }}>
        {/* Number Badge */}
        <div className="absolute -top-3 -right-3 w-14 h-14 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: highlight ? '#27AE60' : '#2F80ED',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}>
          <span style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF' }}>{number}</span>
        </div>

        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{ backgroundColor: highlight ? '#D1FAE5' : '#EAF3FF' }}>
          <Icon className="w-8 h-8" style={{ color: highlight ? '#27AE60' : '#2F80ED' }} />
        </div>

        {/* Content */}
        <h3 className="mb-3" style={{ fontSize: '20px', fontWeight: 600, color: '#1F2937' }}>{title}</h3>
        <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: '1.6' }}>{description}</p>

        {/* Progress Indicator */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 rounded-b-2xl"
          style={{ backgroundColor: highlight ? '#27AE60' : '#2F80ED' }}
          initial={{ width: '0%' }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.3 }}
        />
      </div>
    </motion.div>
  );
}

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
          style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}>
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

// Component: Role Card
function RoleCard({ icon: Icon, title, description, features }: { icon: any, title: string, description: string, features: string[] }) {
  return (
    <div className="p-8 rounded-2xl bg-white hover:shadow-xl transition-all"
      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        style={{ backgroundColor: '#EAF3FF' }}>
        <Icon className="w-8 h-8" style={{ color: '#2F80ED' }} />
      </div>
      <h3 className="mb-3" style={{ fontSize: '28px', fontWeight: 600, color: '#1F2937' }}>{title}</h3>
      <p className="mb-6" style={{ color: '#6B7280' }}>{description}</p>
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#27AE60' }} />
            <span style={{ color: '#1F2937' }}>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Component: Testimonial Card
function TestimonialCard({ quote, name, role }: { quote: string, name: string, role: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white"
      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
      <div className="mb-6" style={{ fontSize: '48px', color: '#2F80ED', lineHeight: '0.5' }}>"</div>
      <p className="mb-6" style={{ fontSize: '18px', color: '#1F2937', lineHeight: '1.6' }}>{quote}</p>
      <div>
        <div style={{ fontWeight: 600, color: '#1F2937' }}>{name}</div>
        <div style={{ fontSize: '14px', color: '#6B7280' }}>{role}</div>
      </div>
    </div>
  );
}

// Component: Pricing Card
function PricingCard({ title, price, period, features, highlighted = false, badge }: { title: string, price: string, period: string, features: string[], highlighted?: boolean, badge?: string }) {
  return (
    <div className="p-10 rounded-2xl relative"
      style={{
        backgroundColor: highlighted ? '#2F80ED' : '#FFFFFF',
        boxShadow: highlighted ? '0 10px 30px rgba(47,128,237,0.3)' : '0 4px 12px rgba(0,0,0,0.06)',
        border: highlighted ? 'none' : '2px solid #E5E7EB'
      }}>
      {badge && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full"
          style={{ backgroundColor: '#27AE60', color: '#FFFFFF', fontSize: '14px', fontWeight: 600 }}>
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
          backgroundColor: highlighted ? '#FFFFFF' : '#2F80ED',
          color: highlighted ? '#2F80ED' : '#FFFFFF',
          fontSize: '16px',
          fontWeight: 600
        }}>
        Start Now
      </button>
    </div>
  );
}

// Component: FAQ Item
function FaqItem({ question, answer, isOpen, onToggle }: { question: string, answer: string, isOpen: boolean, onToggle: () => void }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-white"
      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
      <button
        onClick={onToggle}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-50 transition-all"
      >
        <span style={{ fontSize: '18px', fontWeight: 600, color: '#1F2937' }}>{question}</span>
        <ChevronDown
          className="w-6 h-6 transition-transform duration-300"
          style={{
            color: '#2F80ED',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
          }}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: isOpen ? '200px' : '0',
          opacity: isOpen ? 1 : 0
        }}
      >
        <div className="px-6 pb-6" style={{ color: '#6B7280', lineHeight: '1.6' }}>
          {answer}
        </div>
      </div>
    </div>
  );
}

// Component: Clinic Loss Calculator
function ClinicLossCalculator() {
  const [patientsPerDay, setPatientsPerDay] = useState(30);
  const [avgFee, setAvgFee] = useState(300);
  const [missedBillingPercent, setMissedBillingPercent] = useState(15);
  const [timePerPatient, setTimePerPatient] = useState(3);

  // Calculations
  const dailyRevenue = patientsPerDay * avgFee;
  const dailyIncomeLoss = dailyRevenue * (missedBillingPercent / 100);
  const monthlyIncomeLoss = dailyIncomeLoss * 30;

  const dailyTimeWasteMinutes = patientsPerDay * timePerPatient;
  const dailyTimeWasteHours = dailyTimeWasteMinutes / 60;
  const monthlyTimeWaste = dailyTimeWasteHours * 30;

  return (
    <motion.div
      className="p-8 rounded-2xl bg-white"
      style={{
        boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
        borderRadius: '16px'
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Title */}
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold mb-2" style={{ color: '#1F2937' }}>
          See What You're Losing Every Month
        </h3>
        <p className="text-lg" style={{ color: '#6B7280' }}>
          Estimate your missed income and wasted time
        </p>
      </div>

      {/* Inputs */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Patients per day */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#1F2937' }}>
            Patients per day
          </label>
          <input
            type="number"
            value={patientsPerDay}
            onChange={(e) => setPatientsPerDay(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
            style={{
              borderColor: '#E5E7EB',
              fontSize: '16px',
              backgroundColor: '#FFFFFF'
            }}
          />
        </div>

        {/* Average fee per patient */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#1F2937' }}>
            Average fee per patient (BDT)
          </label>
          <input
            type="number"
            value={avgFee}
            onChange={(e) => setAvgFee(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
            style={{
              borderColor: '#E5E7EB',
              fontSize: '16px',
              backgroundColor: '#FFFFFF'
            }}
          />
        </div>

        {/* Missed billing percentage */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2" style={{ color: '#1F2937' }}>
            Missed billing percentage: {missedBillingPercent}%
          </label>
          <input
            type="range"
            min="5"
            max="30"
            value={missedBillingPercent}
            onChange={(e) => setMissedBillingPercent(Number(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #2F80ED 0%, #2F80ED ${(missedBillingPercent - 5) / 25 * 100}%, #E5E7EB ${(missedBillingPercent - 5) / 25 * 100}%, #E5E7EB 100%)`
            }}
          />
        </div>

        {/* Time spent per patient */}
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: '#1F2937' }}>
            Time spent per patient (minutes)
          </label>
          <input
            type="number"
            value={timePerPatient}
            onChange={(e) => setTimePerPatient(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
            style={{
              borderColor: '#E5E7EB',
              fontSize: '16px',
              backgroundColor: '#FFFFFF'
            }}
          />
        </div>
      </div>

      {/* Results */}
      <motion.div
        className="p-6 rounded-xl mb-6"
        style={{
          backgroundColor: '#FEF2F2',
          border: '2px solid #FEE2E2'
        }}
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="grid md:grid-cols-2 gap-6">
          {/* Money Loss */}
          <div className="text-center">
            <div className="text-4xl mb-2">💸</div>
            <div className="text-sm font-medium mb-1" style={{ color: '#EB5757' }}>
              Money Loss
            </div>
            <motion.div
              className="text-3xl font-bold"
              style={{ color: '#EB5757' }}
              key={monthlyIncomeLoss}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              ৳{monthlyIncomeLoss.toLocaleString()} / month
            </motion.div>
          </div>

          {/* Time Waste */}
          <div className="text-center">
            <div className="text-4xl mb-2">⏱</div>
            <div className="text-sm font-medium mb-1" style={{ color: '#EB5757' }}>
              Time Waste
            </div>
            <motion.div
              className="text-3xl font-bold"
              style={{ color: '#EB5757' }}
              key={monthlyTimeWaste}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {Math.round(monthlyTimeWaste)} hours / month
            </motion.div>
          </div>
        </div>

        <div className="text-center mt-4">
          <p className="text-sm" style={{ color: '#6B7280' }}>
            You may be losing this without a system
          </p>
        </div>
      </motion.div>

      {/* CTA */}
      <div className="text-center">
        <button
          className="w-full md:w-auto px-8 py-4 rounded-xl text-white font-semibold transition-all hover:opacity-90"
          style={{ backgroundColor: '#2F80ED' }}
        >
          Stop This Loss with ClinicOS
        </button>
      </div>
    </motion.div>
  );
}
