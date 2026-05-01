'use client'

import { motion } from 'framer-motion'
import { Shield, Award, Zap, Users } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Expert Agents',
    description: 'Seasoned professionals with decades of experience in luxury real estate.',
  },
  {
    icon: Shield,
    title: 'Verified Listings',
    description: 'All properties thoroughly inspected and authenticated for your peace of mind.',
  },
  {
    icon: Zap,
    title: 'Fast Process',
    description: 'Streamlined buying and selling process with state-of-the-art technology.',
  },
  {
    icon: Users,
    title: 'Dedicated Support',
    description: '24/7 customer service team ready to assist you every step of the way.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent font-semibold text-lg mb-4">WHY CHOOSE US</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            The Difference You Can Trust
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We deliver unparalleled service and expertise to make your real estate journey seamless and rewarding.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -8 }}
              className="group relative"
            >
              {/* Glass Card */}
              <div className="h-full p-8 rounded-2xl bg-card border border-border backdrop-blur-md hover:border-accent transition-all duration-300">
                {/* Icon */}
                <div className="mb-6 relative">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center group-hover:from-accent/50 group-hover:to-accent/20 transition-all duration-300">
                    <feature.icon className="text-accent" size={28} />
                  </div>
                  {/* Background glow */}
                  <div className="absolute inset-0 rounded-xl bg-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mt-16"
        >
          {[
            { number: '500+', label: 'Properties Sold' },
            { number: '$2B+', label: 'Total Sales Value' },
            { number: '98%', label: 'Client Satisfaction' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-accent mb-2">{stat.number}</div>
              <p className="text-muted-foreground text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
