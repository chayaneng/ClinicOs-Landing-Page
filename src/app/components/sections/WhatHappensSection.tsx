import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import {
  BellRing,
  CalendarDays,
  Coins,
  MonitorCheck,
  RefreshCw,
  Stethoscope,
  UserRound,
} from 'lucide-react';

type WorkflowCard = {
  role: string;
  title: string;
  note: string;
  icon: typeof UserRound;
  accent: string;
  bg: string;
  tasks: string[];
};

export default function WhatHappensSection() {
  const { t } = useTranslation();

  const workflowCards: WorkflowCard[] = [
    {
      role: t('whatHappens.cards.reception.role'),
      title: t('whatHappens.cards.reception.title'),
      note: t('whatHappens.cards.reception.note'),
      icon: UserRound,
      accent: '#2F80ED',
      bg: '#EFF6FF',
      tasks: [
        t('whatHappens.cards.reception.tasks.0'),
        t('whatHappens.cards.reception.tasks.1'),
        t('whatHappens.cards.reception.tasks.2'),
        t('whatHappens.cards.reception.tasks.3'),
      ],
    },
    {
      role: t('whatHappens.cards.doctor.role'),
      title: t('whatHappens.cards.doctor.title'),
      note: t('whatHappens.cards.doctor.note'),
      icon: Stethoscope,
      accent: '#0F766E',
      bg: '#ECFDF5',
      tasks: [
        t('whatHappens.cards.doctor.tasks.0'),
        t('whatHappens.cards.doctor.tasks.1'),
        t('whatHappens.cards.doctor.tasks.2'),
        t('whatHappens.cards.doctor.tasks.3'),
      ],
    },
    {
      role: t('whatHappens.cards.billing.role'),
      title: t('whatHappens.cards.billing.title'),
      note: t('whatHappens.cards.billing.note'),
      icon: Coins,
      accent: '#C2410C',
      bg: '#FFF7ED',
      tasks: [
        t('whatHappens.cards.billing.tasks.0'),
        t('whatHappens.cards.billing.tasks.1'),
        t('whatHappens.cards.billing.tasks.2'),
        t('whatHappens.cards.billing.tasks.3'),
      ],
    },
    {
      role: t('whatHappens.cards.admin.role'),
      title: t('whatHappens.cards.admin.title'),
      note: t('whatHappens.cards.admin.note'),
      icon: MonitorCheck,
      accent: '#7C3AED',
      bg: '#F5F3FF',
      tasks: [
        t('whatHappens.cards.admin.tasks.0'),
        t('whatHappens.cards.admin.tasks.1'),
        t('whatHappens.cards.admin.tasks.2'),
        t('whatHappens.cards.admin.tasks.3'),
        t('whatHappens.cards.admin.tasks.4'),
      ],
    },
  ];

  return (
    <section className="relative py-22">
      <div className="relative z-10 mx-auto max-w-[var(--section-max-width)] px-6">
        <motion.div
          className="mb-12 max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2"
            style={{ backgroundColor: 'var(--bg-light-blue)', color: 'var(--bg-blue-primary)' }}
          >
            <RefreshCw className="h-4 w-4" />
            <span className="text-sm font-semibold">{t('whatHappens.badge')}</span>
          </div>

          <h2
            className="max-w-3xl"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3rem)', lineHeight: '1.08', fontWeight: 700, color: '#1F2937' }}
          >
            {t('whatHappens.title')}
          </h2>

          <p className="mt-4 max-w-2xl" style={{ fontSize: '17px', lineHeight: '1.6', color: '#4B5563' }}>
            {t('whatHappens.subtitle')}
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {workflowCards.map((card, index) => (
            <motion.article
              key={card.role}
              className="rounded-[24px] border p-5"
              style={{
                backgroundColor: 'rgba(255,255,255,0.94)',
                borderColor: 'rgba(15, 23, 42, 0.08)',
                boxShadow: '0 16px 40px rgba(15, 23, 42, 0.06)',
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
            >
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: card.bg }}
                >
                  <card.icon className="h-6 w-6" style={{ color: card.accent }} />
                </div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: card.accent }}>
                    {card.role}
                  </div>
                  <div className="text-[1.05rem] font-semibold leading-tight text-gray-900">
                    {card.title}
                  </div>
                </div>
              </div>

              <div
                className="mb-4 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold"
                style={{ backgroundColor: card.bg, color: card.accent }}
              >
                {card.note}
              </div>

              <div className="flex flex-wrap gap-2">
                {card.tasks.map((task) => (
                  <div
                    key={task}
                    className="rounded-full px-3 py-2 text-sm font-medium"
                    style={{ backgroundColor: '#F8FAFC', color: '#475569' }}
                  >
                    {task}
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="mt-6 rounded-[26px] border p-5 sm:p-6"
          style={{
            background: 'linear-gradient(180deg, #0F172A 0%, #16243D 100%)',
            borderColor: 'rgba(255,255,255,0.08)',
            boxShadow: '0 20px 48px rgba(15, 23, 42, 0.18)',
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.18 }}
        >
          <div className="flex items-center gap-3 text-white">
            <CalendarDays className="h-5 w-5 text-sky-300" />
            <span className="text-sm font-semibold uppercase tracking-[0.08em] text-slate-300">
              {t('whatHappens.flow.label')}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="rounded-full bg-white/8 px-4 py-2 text-sm font-medium text-white">
              {t('whatHappens.flow.steps.0')}
            </div>
            <div className="rounded-full bg-white/8 px-4 py-2 text-sm font-medium text-white">
              {t('whatHappens.flow.steps.1')}
            </div>
            <div className="rounded-full bg-white/8 px-4 py-2 text-sm font-medium text-white">
              {t('whatHappens.flow.steps.2')}
            </div>
            <div className="rounded-full bg-white/8 px-4 py-2 text-sm font-medium text-white">
              {t('whatHappens.flow.steps.3')}
            </div>
            <div className="rounded-full bg-white/8 px-4 py-2 text-sm font-medium text-white">
              {t('whatHappens.flow.steps.4')}
            </div>
            <div className="rounded-full bg-sky-400/15 px-4 py-2 text-sm font-medium text-sky-100">
              <BellRing className="mr-2 inline h-4 w-4" />
              {t('whatHappens.flow.steps.5')}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
