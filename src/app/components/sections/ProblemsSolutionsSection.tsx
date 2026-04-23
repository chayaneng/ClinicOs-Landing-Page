import { motion } from 'motion/react';
import { CheckCircle2, X, FileText, Clock, Banknote, Users, Database, Bell, TrendingUp, Calendar, ArrowRight } from 'lucide-react';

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
          style={{ backgroundColor: 'var(--bg-light-red)' }}>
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
          style={{ backgroundColor: 'var(--bg-light-green)' }}>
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

export default function ProblemsSolutionsSection() {
  return (
    <section className="py-18 relative" style={{ backgroundColor: 'var(--bg-white)' }}>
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: 'var(--bg-light-red)' }}>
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: 'var(--bg-light-green)' }}>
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
          style={{ backgroundColor: 'var(--bg-blue-primary)', boxShadow: '0 10px 30px rgba(47,128,237,0.3)' }}>
          <ArrowRight className="w-8 h-8 text-white" />
        </div>
      </div>
    </section>
  );
}