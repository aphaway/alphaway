import { motion } from 'framer-motion'

const WhatWeDo = () => {
  const services = [
    {
      icon: '🤝',
      title: 'Influencer Marketing',
      description: 'Strategic partnerships with top creators to amplify your brand message and reach your target audience authentically.',
      features: ['Creator partnerships', 'Campaign strategy', 'Brand alignment']
    },
    {
      icon: '🎬',
      title: 'Video Editing',
      description: 'Professional video production and editing services that create compelling content for all your marketing needs.',
      features: ['Professional editing', 'Motion graphics', 'Brand consistency']
    },
    {
      icon: '🎯',
      title: 'Ads Management',
      description: 'Data-driven advertising campaigns across platforms to maximize your ROI and drive meaningful conversions.',
      features: ['Targeted campaigns', 'Performance optimization', 'ROI tracking']
    },
    {
      icon: '📱',
      title: 'Social Media Management',
      description: 'Complete social media strategy and management to build your online presence and engage your community.',
      features: ['Content strategy', 'Community management', 'Growth optimization']
    }
  ]

  return (
    <section className="py-32 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">
            What We Do
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive media and marketing solutions to grow your brand
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-white rounded-3xl hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-start gap-6">
                <div className="text-4xl flex-shrink-0">{service.icon}</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-secondary mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/20"
          >
            View All Services
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default WhatWeDo