import { motion } from 'framer-motion'

const CaseStudies = () => {
  const cases = [
    {
      brand: 'TechFlow',
      category: 'SaaS',
      image: '🚀',
      metric: '340%',
      metricLabel: 'ROI increase',
      description: 'Scaled from 0 to 50K users through strategic micro-influencer partnerships.',
      stats: [
        { label: 'Reach', value: '12M' },
        { label: 'Engagement', value: '8.5%' },
        { label: 'Conversions', value: '24K' }
      ]
    },
    {
      brand: 'EcoStyle',
      category: 'E-commerce',
      image: '🌿',
      metric: '2.8M',
      metricLabel: 'in revenue',
      description: 'Sustainable fashion brand launch with authentic creator partnerships.',
      stats: [
        { label: 'Reach', value: '8M' },
        { label: 'Engagement', value: '12.3%' },
        { label: 'Conversions', value: '18K' }
      ]
    },
    {
      brand: 'FitLife',
      category: 'Health & Wellness',
      image: '💪',
      metric: '500K',
      metricLabel: 'app downloads',
      description: 'Fitness app growth through targeted fitness influencer campaigns.',
      stats: [
        { label: 'Reach', value: '15M' },
        { label: 'Engagement', value: '9.2%' },
        { label: 'Conversions', value: '32K' }
      ]
    },
  ]

  return (
    <section id="work" className="py-32 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">
            Campaigns that deliver
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real results from brands we've helped grow
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              {/* Image placeholder */}
              <div className="h-64 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-8xl">
                {caseStudy.image}
              </div>
              
              <div className="p-8">
                <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                  {caseStudy.category}
                </div>
                <h3 className="text-3xl font-bold text-secondary mb-3">{caseStudy.brand}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{caseStudy.description}</p>
                
                <div className="mb-6 p-4 bg-primary/5 rounded-2xl">
                  <div className="text-4xl font-bold text-primary">{caseStudy.metric}</div>
                  <div className="text-sm text-gray-600">{caseStudy.metricLabel}</div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {caseStudy.stats.map((stat, i) => (
                    <div key={i}>
                      <div className="text-lg font-bold text-secondary">{stat.value}</div>
                      <div className="text-xs text-gray-500">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            View all case studies
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default CaseStudies
