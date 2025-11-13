'use client';

import { motion } from 'framer-motion';
import { Target, Heart, Award, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            About <span className="gradient-text">FutureBank</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We're on a mission to revolutionize banking and make financial services
            accessible, transparent, and empowering for everyone.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-effect rounded-3xl p-8 md:p-12 max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
            Founded in 2020, FutureBank emerged from a simple belief: banking should be
            simple, transparent, and designed for the digital age. We saw an industry
            stuck in the past, burdened by legacy systems and outdated practices.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Today, we serve over 5 million customers worldwide, processing billions in
            transactions daily. But our mission remains unchanged: to build the bank of
            the future, today.
          </p>
        </motion.div>

        {/* Values Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {values.map((value, index) => (
            <ValueCard key={index} value={value} index={index} />
          ))}
        </div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <h2 className="text-4xl font-bold text-center mb-16">
            Our <span className="gradient-text">Journey</span>
          </h2>
          <div className="space-y-8 max-w-3xl mx-auto">
            {timeline.map((event, index) => (
              <TimelineItem key={index} event={event} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">
            Leadership <span className="gradient-text">Team</span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
            Meet the visionaries behind FutureBank
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <TeamCard key={index} member={member} index={index} />
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}

function ValueCard({ value, index }: { value: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="text-center"
    >
      <motion.div
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
        className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-4"
      >
        <value.icon size={36} color="white" />
      </motion.div>
      <h3 className="text-xl font-bold mb-2">{value.title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{value.description}</p>
    </motion.div>
  );
}

function TimelineItem({ event, index }: { event: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex gap-6"
    >
      <div className="flex flex-col items-center">
        <motion.div
          whileHover={{ scale: 1.2 }}
          className="w-4 h-4 bg-primary rounded-full glow-effect"
        />
        {index !== timeline.length - 1 && (
          <div className="w-0.5 h-full bg-gradient-to-b from-primary to-accent-teal" />
        )}
      </div>
      <div className="pb-8 flex-1">
        <div className="glass-effect rounded-2xl p-6">
          <span className="text-primary font-bold text-lg">{event.year}</span>
          <h3 className="text-xl font-bold mt-2 mb-2">{event.title}</h3>
          <p className="text-gray-600 dark:text-gray-300">{event.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function TeamCard({ member, index }: { member: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="glass-effect rounded-3xl p-8 text-center card-hover"
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-32 h-32 mx-auto mb-4 rounded-full gradient-bg flex items-center justify-center text-6xl"
      >
        {member.avatar}
      </motion.div>
      <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
      <p className="text-primary font-semibold mb-3">{member.role}</p>
      <p className="text-gray-600 dark:text-gray-300 text-sm">{member.bio}</p>
    </motion.div>
  );
}

const values = [
  {
    icon: Target,
    title: 'Innovation',
    description: 'Constantly pushing boundaries to create better banking experiences',
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Every decision we make is centered around our customers needs',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Committed to delivering the highest quality in everything we do',
  },
  {
    icon: Sparkles,
    title: 'Transparency',
    description: 'Open, honest communication and no hidden fees or surprises',
  },
];

const timeline = [
  {
    year: '2020',
    title: 'The Beginning',
    description: 'FutureBank was founded with a vision to transform digital banking.',
  },
  {
    year: '2021',
    title: 'First Million',
    description: 'Reached 1 million users and launched our mobile app.',
  },
  {
    year: '2022',
    title: 'Global Expansion',
    description: 'Expanded to 50 countries and introduced multi-currency accounts.',
  },
  {
    year: '2023',
    title: 'AI Integration',
    description: 'Launched AI-powered financial advisor and smart budgeting tools.',
  },
  {
    year: '2024',
    title: 'Leading the Future',
    description: 'Serving 5M+ customers with industry-leading technology and service.',
  },
];

const team = [
  {
    avatar: '👨‍💼',
    name: 'Alex Chen',
    role: 'Chief Executive Officer',
    bio: 'Former tech executive with 20+ years in fintech innovation',
  },
  {
    avatar: '👩‍💼',
    name: 'Sarah Johnson',
    role: 'Chief Technology Officer',
    bio: 'Leading our engineering team to build world-class banking infrastructure',
  },
  {
    avatar: '👨‍💼',
    name: 'Michael Brown',
    role: 'Chief Financial Officer',
    bio: 'Expert in financial strategy with a background in investment banking',
  },
];
