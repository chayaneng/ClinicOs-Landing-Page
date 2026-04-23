import { useState } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

function ClinicLossCalculator() {
  const [patientsPerDay, setPatientsPerDay] = useState(30);
  const [avgFee, setAvgFee] = useState(300);
  const [missedBillingPercent, setMissedBillingPercent] = useState(15);
  const [timePerPatient, setTimePerPatient] = useState(3);
  const { t, i18n } = useTranslation();

  const dailyRevenue = patientsPerDay * avgFee;
  const dailyIncomeLoss = dailyRevenue * (missedBillingPercent / 100);
  const monthlyIncomeLoss = dailyIncomeLoss * 30;
  const yearlyIncomeLoss = monthlyIncomeLoss * 12;

  const dailyTimeWasteMinutes = patientsPerDay * timePerPatient;
  const dailyTimeWasteHours = dailyTimeWasteMinutes / 60;
  const monthlyTimeWaste = dailyTimeWasteHours * 30;
  const yearlyTimeWaste = monthlyTimeWaste * 12;

  const numberLocale = i18n.language === 'bn' ? 'bn-BD' : 'en-US';
  const formatNumber = (value: number) => value.toLocaleString(numberLocale);

  return (
    <motion.div
      className="rounded-2xl bg-white p-8"
      style={{
        boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
        borderRadius: '16px',
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="mb-8 text-center">
        <h3 className="mb-2 text-3xl font-bold" style={{ color: '#1F2937' }}>
          {t('clinicLossCalculator.title')}
        </h3>
        <p className="text-lg" style={{ color: '#6B7280' }}>
          {t('clinicLossCalculator.subtitle')}
        </p>
      </div>

      <div className="mb-8 grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium" style={{ color: '#1F2937' }}>
            {t('clinicLossCalculator.fields.patientsPerDay')}
          </label>
          <input
            type="number"
            value={patientsPerDay}
            onChange={(e) => setPatientsPerDay(Number(e.target.value) || 0)}
            className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2"
            style={{
              borderColor: '#E5E7EB',
              fontSize: '16px',
              backgroundColor: 'var(--bg-white)',
            }}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium" style={{ color: '#1F2937' }}>
            {t('clinicLossCalculator.fields.avgFee')}
          </label>
          <input
            type="number"
            value={avgFee}
            onChange={(e) => setAvgFee(Number(e.target.value) || 0)}
            className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2"
            style={{
              borderColor: '#E5E7EB',
              fontSize: '16px',
              backgroundColor: 'var(--bg-white)',
            }}
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium" style={{ color: '#1F2937' }}>
            {t('clinicLossCalculator.fields.missedBillingPercent', { value: missedBillingPercent })}
          </label>
          <input
            type="range"
            min="5"
            max="30"
            value={missedBillingPercent}
            onChange={(e) => setMissedBillingPercent(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg"
            style={{
              background: `linear-gradient(to right, #DC2626 0%, #DC2626 ${((missedBillingPercent - 5) / 25) * 100}%, #FECACA ${((missedBillingPercent - 5) / 25) * 100}%, #FECACA 100%)`,
            }}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium" style={{ color: '#1F2937' }}>
            {t('clinicLossCalculator.fields.timePerPatient')}
          </label>
          <input
            type="number"
            value={timePerPatient}
            onChange={(e) => setTimePerPatient(Number(e.target.value) || 0)}
            className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2"
            style={{
              borderColor: '#E5E7EB',
              fontSize: '16px',
              backgroundColor: 'var(--bg-white)',
            }}
          />
        </div>
      </div>

      <motion.div
        className="mb-6 rounded-xl p-6"
        style={{
          background: 'linear-gradient(180deg, #FFF1F2 0%, #FFE4E6 100%)',
          border: '2px solid #F87171',
          boxShadow: '0 18px 40px rgba(220, 38, 38, 0.12)',
        }}
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          className="mb-5 rounded-xl px-4 py-3 text-center"
          style={{
            backgroundColor: '#FEE2E2',
            border: '1px solid #F87171',
          }}
        >
          <p style={{ color: '#991B1B', fontSize: '13px', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {t('clinicLossCalculator.warning.label')}
          </p>
          <p style={{ color: '#7F1D1D', fontSize: '18px', fontWeight: 700, lineHeight: '1.5' }}>
            {t('clinicLossCalculator.warning.message', { amount: formatNumber(yearlyIncomeLoss) })}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="text-center">
            <div className="mb-2 text-4xl">💸</div>
            <div className="mb-1 text-sm font-medium" style={{ color: '#B91C1C' }}>
              {t('clinicLossCalculator.metrics.moneyLossLabel')}
            </div>
            <motion.div
              className="text-3xl font-bold"
              style={{ color: '#B91C1C' }}
              key={monthlyIncomeLoss}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {t('clinicLossCalculator.metrics.moneyLossValue', { amount: formatNumber(monthlyIncomeLoss) })}
            </motion.div>
          </div>

          <div className="text-center">
            <div className="mb-2 text-4xl">⏱</div>
            <div className="mb-1 text-sm font-medium" style={{ color: '#B91C1C' }}>
              {t('clinicLossCalculator.metrics.timeWasteLabel')}
            </div>
            <motion.div
              className="text-3xl font-bold"
              style={{ color: '#B91C1C' }}
              key={monthlyTimeWaste}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {t('clinicLossCalculator.metrics.timeWasteValue', { hours: formatNumber(Math.round(monthlyTimeWaste)) })}
            </motion.div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm" style={{ color: '#991B1B', fontWeight: 700 }}>
            {t('clinicLossCalculator.footer', { hours: formatNumber(Math.round(yearlyTimeWaste)) })}
          </p>
        </div>
      </motion.div>

      <div className="text-center">
        <button
          className="w-full rounded-xl px-8 py-4 font-semibold text-white transition-all hover:opacity-90 md:w-auto"
          style={{ backgroundColor: '#DC2626' }}
          type="button"
        >
          {t('clinicLossCalculator.cta')}
        </button>
      </div>
    </motion.div>
  );
}

export default function ClinicLossCalculatorSection() {
  return (
    <section className="py-18">
      <div className="mx-auto max-w-[800px] px-6">
        <ClinicLossCalculator />
      </div>
    </section>
  );
}
