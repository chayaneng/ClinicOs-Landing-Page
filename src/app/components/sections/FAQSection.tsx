import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Component: FAQ Item
function FaqItem({ question, answer, isOpen, onToggle }: { question: string, answer: string, isOpen: boolean, onToggle: () => void }) {
  return (
    <motion.div
      className="rounded-2xl overflow-hidden bg-white"
      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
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
    </motion.div>
  );
}

export default function FAQSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const { t } = useTranslation();

  return (
    <section className="py-18">
      <div className="max-w-[800px] mx-auto px-6">
        <h2 className="text-center mb-16" style={{ fontSize: '44px', fontWeight: 700, color: '#1F2937' }}>
          {t('faq.title')}
        </h2>

        <div className="space-y-4">
          <FaqItem
            question={t('faq.items.0.question')}
            answer={t('faq.items.0.answer')}
            isOpen={openFaqIndex === 0}
            onToggle={() => setOpenFaqIndex(openFaqIndex === 0 ? null : 0)}
          />
          <FaqItem
            question={t('faq.items.1.question')}
            answer={t('faq.items.1.answer')}
            isOpen={openFaqIndex === 1}
            onToggle={() => setOpenFaqIndex(openFaqIndex === 1 ? null : 1)}
          />
          <FaqItem
            question={t('faq.items.2.question')}
            answer={t('faq.items.2.answer')}
            isOpen={openFaqIndex === 2}
            onToggle={() => setOpenFaqIndex(openFaqIndex === 2 ? null : 2)}
          />
          <FaqItem
            question={t('faq.items.3.question')}
            answer={t('faq.items.3.answer')}
            isOpen={openFaqIndex === 3}
            onToggle={() => setOpenFaqIndex(openFaqIndex === 3 ? null : 3)}
          />
        </div>
      </div>
    </section>
  );
}
