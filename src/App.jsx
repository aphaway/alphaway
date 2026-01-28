import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatWeDo from './components/WhatWeDo'
import HowItWorks from './components/HowItWorks'
import Footer from './components/Footer'
import { motion } from 'framer-motion'

function App() {
  const aboutServices = [
    {
      icon: '🎬',
      title: 'Video Editing',
      description: 'Professional video editing for ads and social platforms'
    },
    {
      icon: '📊',
      title: 'Paid Ads Management',
      description: 'Strategic planning and management of paid advertising campaigns'
    },
    {
      icon: '📱',
      title: 'Social Media Management',
      description: 'Content creation and growth management across social platforms'
    },
    {
      icon: '🤝',
      title: 'Influencer Marketing',
      description: 'End-to-end influencer campaign management and execution'
    },
  ]

  const whyChooseUs = [
    {
      title: 'Team-based execution',
      description: 'Not a solo freelancer - reliable multi-skill execution'
    },
    {
      title: 'Clear communication',
      description: 'On-time delivery with transparent project updates'
    },
    {
      title: 'Custom strategy',
      description: 'Tailored approach for every brand and business goal'
    },
    {
      title: 'Affordable pricing',
      description: 'Professional quality without the high agency costs'
    },
    {
      title: 'Long-term focused',
      description: 'Growth partnerships, not just one-off projects'
    },
  ]

  const clientTypes = [
    { name: 'Brands & Businesses', icon: '🏢' },
    { name: 'Startups & Founders', icon: '🚀' },
    { name: 'Creators & Influencers', icon: '✨' },
    { name: 'Local Businesses', icon: '🏪' },
    { name: 'E-commerce Brands', icon: '🛒' },
    { name: 'Service Providers', icon: '⚡' },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <WhatWeDo />
      <HowItWorks />
      
      {/* What We Do */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 text-secondary">What We Do</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Complete media and marketing workflows from planning to execution
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-3xl p-8 text-center hover:shadow-xl transition-all"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold mb-6 text-secondary">Who We Are</h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  We are a team of skilled creatives, marketers, and strategists working together to execute projects smoothly and professionally.
                </p>
                <p>
                  Unlike individual freelancers, we offer reliability and multi-skill execution. Unlike high-priced agencies, we keep our pricing practical and transparent.
                </p>
                <p className="text-xl font-semibold text-secondary">
                  Our focus is simple: Do honest work, deliver quality, and help our clients grow.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 bg-gradient-to-br from-primary/5 to-accent/5"
            >
              <div className="text-center">
                <div className="text-6xl mb-4">🎯</div>
                <h3 className="text-2xl font-bold text-secondary mb-4">Our Approach</h3>
                <p className="text-gray-600 leading-relaxed">
                  We take responsibility from planning to execution, so our clients don't have to manage multiple people. 
                  One team, complete solutions, consistent results.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8"
            >
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-3xl font-bold text-secondary mb-4">Our Mission</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                To help brands build a strong digital presence through impactful content, smart marketing, and reliable execution.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass rounded-3xl p-8"
            >
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-3xl font-bold text-secondary mb-4">Our Vision</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                To become a trusted media and marketing partner for businesses looking for growth without overpaying or compromising on quality.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 text-secondary">Why Choose Alphaway Media</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              What makes us different from freelancers and expensive agencies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 text-secondary">Who We Work With</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              If your goal is reach, leads, or sales — we can help
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {clientTypes.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-2xl p-6 text-center hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-3">{client.icon}</div>
                <div className="text-sm font-medium text-secondary">{client.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-6 text-secondary">Let's Grow Together</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              At Alphaway Media, we believe in partnerships, not just projects. If you're looking for a reliable team to manage your media and marketing, we're ready to work with you.
            </p>
            <p className="text-2xl font-semibold text-secondary mb-8">
              Let's create, market, and grow — together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-secondary text-white rounded-full font-medium hover:bg-secondary/90 transition-all hover:shadow-xl"
              >
                Start Your Project
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default App
