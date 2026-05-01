'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Wifi, Zap, Waves, Trees } from 'lucide-react'

const amenities = [
  { icon: Wifi, label: 'Smart Home', description: 'AI-controlled systems' },
  { icon: Zap, label: 'Solar Power', description: 'Eco-friendly energy' },
  { icon: Waves, label: 'Infinity Pool', description: 'Resort-style living' },
  { icon: Trees, label: 'Landscaping', description: 'Expert grounds' },
]

export default function PropertyShowcase() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* First Row: Content Left, Image Right */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-accent font-semibold text-lg">MODERN LIVING</p>
            <h3 className="text-4xl font-bold text-foreground">
              Urban Loft with City Views
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Experience the pinnacle of urban luxury. This contemporary loft features floor-to-ceiling windows showcasing stunning skyline views, exposed brick walls, and an open-concept design perfect for modern living.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-bold hover:shadow-lg hover:shadow-accent/50 transition-all w-fit"
            >
              Virtual Tour
            </motion.button>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-80 rounded-xl overflow-hidden"
          >
            <Image
              src="/property-loft.jpg"
              alt="Urban Loft"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Second Row: Image Left, Content Right */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-80 rounded-xl overflow-hidden order-2 md:order-1"
          >
            <Image
              src="/property-estate.jpg"
              alt="Grand Estate"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6 order-1 md:order-2"
          >
            <p className="text-accent font-semibold text-lg">GRAND ESTATES</p>
            <h3 className="text-4xl font-bold text-foreground">
              Historic Manor with Modern Amenities
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Blend timeless elegance with contemporary comfort. This sprawling estate features manicured gardens, classical architecture, and state-of-the-art facilities for the discerning homeowner.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-bold hover:shadow-lg hover:shadow-accent/50 transition-all w-fit"
            >
              Schedule Tour
            </motion.button>
          </motion.div>
        </div>

        {/* Amenities Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-secondary/50 to-secondary/20 rounded-2xl p-8 sm:p-12"
        >
          <h3 className="text-3xl font-bold text-foreground mb-12 text-center">
            Premium Amenities
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            {amenities.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="text-center space-y-4"
              >
                <div className="w-16 h-16 mx-auto bg-accent rounded-full flex items-center justify-center">
                  <item.icon className="text-accent-foreground" size={28} />
                </div>
                <h4 className="text-lg font-bold text-foreground">{item.label}</h4>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
