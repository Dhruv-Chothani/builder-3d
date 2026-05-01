'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Eye, MapPin } from 'lucide-react'

const properties = [
  {
    id: 1,
    title: 'Luxury Penthouse',
    location: 'Downtown, Manhattan',
    price: '$2,500,000',
    image: '/property-penthouse.jpg',
    specs: '3 bed • 2 bath • 2000 sqft',
  },
  {
    id: 2,
    title: 'Modern Villa',
    location: 'Beverly Hills',
    price: '$4,200,000',
    image: '/property-villa.jpg',
    specs: '5 bed • 4 bath • 4500 sqft',
  },
  {
    id: 3,
    title: 'Beachfront Estate',
    location: 'Malibu, California',
    price: '$6,800,000',
    image: '/property-beachfront.jpg',
    specs: '6 bed • 5 bath • 5200 sqft',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

export default function FeaturedProperties() {
  return (
    <section id="properties" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background to-secondary/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent font-semibold text-lg tracking-wide mb-4">FEATURED COLLECTIONS</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Curated Premium Properties
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our handpicked selection of luxury homes offering breathtaking views and world-class amenities.
          </p>
        </motion.div>

        {/* Properties Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {properties.map((property) => (
            <motion.div
              key={property.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group rounded-xl overflow-hidden bg-card border border-border hover:border-accent transition-all duration-300 hover:shadow-2xl hover:shadow-accent/20"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-lg font-bold">
                  {property.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{property.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin size={18} className="text-accent" />
                    <span>{property.location}</span>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm">{property.specs}</p>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-4 flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/80 text-foreground py-3 rounded-lg transition-all duration-300 font-medium group-hover:bg-accent group-hover:text-accent-foreground"
                >
                  <Eye size={18} />
                  View in 3D
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* See All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 border-2 border-accent text-accent rounded-lg font-bold text-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300">
            View All Properties
          </button>
        </motion.div>
      </div>
    </section>
  )
}
