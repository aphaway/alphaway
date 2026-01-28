import { motion } from 'framer-motion'

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Brand Discovery',
      description: 'A detailed discussion to understand your objectives, audience, and campaign goals.'
    },
    {
      number: '02',
      title: 'Influencer Matching',
      description: 'Carefully selected creators based on niche, relevance, and engagement quality.'
    },
    {
      number: '03',
      title: 'Campaign Launch',
      description: 'End-to-end execution including coordination, approvals, and timely publishing.'
    },
    {
      number: '04',
      title: 'Performance Review',
      description: 'Insights, reporting, and optimisation to drive better results.'
    },
  ]

  return (
    <section id="process" className="py-32 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">
            Simple, transparent process
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From first call to campaign success in 4 easy steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="glass p-8 rounded-3xl h-full">
                <div className="text-5xl font-bold text-primary/20 mb-4">{step.number}</div>
                <h3 className="text-2xl font-bold text-secondary mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
              
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary/30 to-transparent"></div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/20"
          >
            Schedule a discovery call
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
