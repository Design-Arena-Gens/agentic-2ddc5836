'use client';

import { motion } from 'framer-motion';
import { CreditCard, PiggyBank, LineChart, Users, Building, Plane } from 'lucide-react';

export default function Services() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive banking solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* Additional Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Premium <span className="gradient-text">Benefits</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <BenefitCard key={index} benefit={benefit} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}

function ServiceCard({ service, index }: { service: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ scale: 1.03 }}
      className="bg-white dark:bg-gray-800 rounded-3xl p-8 card-hover relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-40 h-40 gradient-bg opacity-10 rounded-full blur-3xl" />

      <motion.div
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.6 }}
        className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mb-6 relative z-10"
      >
        <service.icon size={40} color="white" />
      </motion.div>

      <h3 className="text-3xl font-bold mb-4 relative z-10">{service.title}</h3>
      <p className="text-gray-600 dark:text-gray-300 mb-6 relative z-10 text-lg">
        {service.description}
      </p>

      <ul className="space-y-3 relative z-10">
        {service.features.map((feature: string, idx: number) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 + idx * 0.1 }}
            className="flex items-center text-gray-600 dark:text-gray-300"
          >
            <span className="w-2 h-2 bg-primary rounded-full mr-3" />
            {feature}
          </motion.li>
        ))}
      </ul>

      <motion.button
        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(26, 115, 232, 0.5)' }}
        whileTap={{ scale: 0.95 }}
        className="mt-8 gradient-bg text-white px-6 py-3 rounded-2xl font-semibold w-full relative z-10"
      >
        Learn More
      </motion.button>
    </motion.div>
  );
}

function BenefitCard({ benefit, index }: { benefit: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="glass-effect p-6 rounded-2xl text-center"
    >
      <div className="text-4xl mb-3">{benefit.icon}</div>
      <h4 className="font-bold text-lg mb-2">{benefit.title}</h4>
      <p className="text-sm text-gray-600 dark:text-gray-300">{benefit.description}</p>
    </motion.div>
  );
}

const services = [
  {
    icon: CreditCard,
    title: 'Digital Banking',
    description: 'Modern banking at your fingertips with our award-winning platform.',
    features: [
      'Zero monthly fees',
      'Unlimited transactions',
      'Real-time notifications',
      'Virtual & physical cards',
      'Contactless payments',
    ],
  },
  {
    icon: PiggyBank,
    title: 'Savings & Goals',
    description: 'Grow your wealth with competitive interest rates and smart savings tools.',
    features: [
      'High-yield savings accounts',
      'Automated savings plans',
      'Goal tracking',
      'Round-up savings',
      'No minimum balance',
    ],
  },
  {
    icon: LineChart,
    title: 'Investment Services',
    description: 'Build your portfolio with AI-powered investment recommendations.',
    features: [
      'Robo-advisor technology',
      'Diversified portfolios',
      'Low management fees',
      'Tax optimization',
      'Real-time market data',
    ],
  },
  {
    icon: Building,
    title: 'Business Banking',
    description: 'Complete banking solutions for businesses of all sizes.',
    features: [
      'Business checking accounts',
      'Credit lines & loans',
      'Payroll services',
      'Invoice management',
      'Multi-user access',
    ],
  },
  {
    icon: Users,
    title: 'Wealth Management',
    description: 'Personalized wealth strategies from certified financial advisors.',
    features: [
      'Dedicated advisor',
      'Estate planning',
      'Retirement planning',
      'Portfolio management',
      'Tax consultation',
    ],
  },
  {
    icon: Plane,
    title: 'Global Transfers',
    description: 'Send and receive money worldwide with minimal fees.',
    features: [
      '150+ countries',
      'Instant transfers',
      'Competitive exchange rates',
      'Multi-currency accounts',
      'Business payments',
    ],
  },
];

const benefits = [
  {
    icon: '💳',
    title: '0% Foreign Fees',
    description: 'Use your card anywhere in the world without additional charges',
  },
  {
    icon: '🎁',
    title: 'Rewards Program',
    description: 'Earn points on every purchase and redeem for cash or travel',
  },
  {
    icon: '📱',
    title: '24/7 Support',
    description: 'Get help anytime through chat, phone, or video call',
  },
  {
    icon: '🔒',
    title: 'Fraud Protection',
    description: 'Advanced AI monitors your account for suspicious activity',
  },
  {
    icon: '⚡',
    title: 'Instant Alerts',
    description: 'Real-time notifications for every transaction and update',
  },
  {
    icon: '🌟',
    title: 'Premium Access',
    description: 'Exclusive access to airport lounges and partner benefits',
  },
];
