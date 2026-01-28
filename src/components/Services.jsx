import { motion } from 'framer-motion'

const Services = () => {
  const services = [
    {
      title: 'Creator Discovery',
      description: 'AI-powered matching to find creators who authentically align with your brand and audience.',
      features: ['10M+ creator database', 'Audience analytics', 'Authenticity scoring']
    },
    {
      title: 'Campaign Management',
      description: 'Full-service campaign execution from brief to delivery, with real-time optimization.',
      features: ['End-to-end execution', 'Content approval', 'Performance tracking']
    },
    {
      title: 'Performance Analytics',
      description: 'Deep insights into campaign performance with actionable recommendations.',
      features: ['Real-time dashboards', 'ROI tracking', 'Competitor benchmarks']
    },
  ]

  return (
    <section id="services" className="py-32 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">
            Everything you need to succeed
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A complete platform for modern influencer marketing
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 glass rounded-3xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <div className="w-6 h-6 bg-primary rounded-lg"></div>
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
              
              <ul className="space-y-3">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Additional features grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { label: 'Contract Management', icon: '📄' },
            { label: 'Payment Processing', icon: '💳' },
            { label: 'Content Rights', icon: '©️' },
            { label: '24/7 Support', icon: '💬' },
          ].map((item, index) => (
            <div key={index} className="p-6 glass rounded-2xl text-center">
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="font-medium text-secondary">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
