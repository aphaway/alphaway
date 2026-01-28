import { motion } from 'framer-motion'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Services = () => {
  const [openFaq, setOpenFaq] = useState(null)

  const services = [
    {
      number: '01',
      title: 'Influencer Marketing',
      description: 'We connect your brand with the right influencers to reach genuine audiences. From influencer selection to campaign execution, we manage the complete process to ensure authentic promotion and real results.',
      includes: ['Influencer research', 'Campaign planning', 'Execution', 'Reporting'],
      icon: '🤝'
    },
    {
      number: '02',
      title: 'Video Editing',
      description: 'We create high-quality, engaging videos that grab attention and keep viewers interested. From reels to long-form videos and ad creatives, our edits are optimized for each platform to increase reach, engagement, and conversions.',
      includes: ['Reels', 'Ads', 'YouTube videos', 'Brand videos'],
      icon: '🎬'
    },
    {
      number: '03',
      title: 'Ads Management',
      description: 'We plan, create, and manage paid ad campaigns that generate leads, traffic, and sales. Our team focuses on the right audience, strong creatives, and continuous optimization to get the best return on ad spend.',
      includes: ['Facebook', 'Instagram', 'Google', 'YouTube'],
      icon: '📊'
    },
    {
      number: '04',
      title: 'Social Media Management',
      description: 'We manage your social media presence to build brand trust and consistency. From content planning to posting and engagement, we handle everything so you can focus on your business.',
      includes: ['Content planning', 'Posting', 'Creatives', 'Growth strategy'],
      icon: '📱'
    },
  ]

  const faqs = [
    {
      question: 'Are you a freelancer or an agency?',
      answer: 'We are a professional team offering agency-level work at affordable pricing.'
    },
    {
      question: 'Do you handle complete projects?',
      answer: 'Yes, from scripting and editing to ads and marketing.'
    },
    {
      question: 'Is long-term contract required?',
      answer: 'No, we offer flexible plans based on your needs.'
    },
    {
      question: 'How fast do you deliver?',
      answer: 'Timelines depend on the project, but we always deliver on time.'
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-secondary leading-tight">
              Our <span className="gradient-text">Services</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We provide end-to-end media and influencer marketing services designed to deliver real growth and measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="grid lg:grid-cols-12 gap-8 items-center"
              >
                {/* Service Number & Icon */}
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <div className="text-6xl lg:text-8xl font-bold text-primary/20">
                      {service.number}
                    </div>
                    <div className="text-5xl">{service.icon}</div>
                  </div>
                </div>

                {/* Service Content */}
                <div className="lg:col-span-10">
                  <div className="glass rounded-3xl p-8 lg:p-12">
                    <h3 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                      {service.title}
                    </h3>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-secondary mb-3 uppercase tracking-wider">
                        {service.title === 'Ads Management' ? 'Platforms:' : 'Includes:'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.includes.map((item, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {index === 0 || index === 3 ? (
                      <div className="bg-primary/5 rounded-2xl p-4">
                        <p className="text-sm text-secondary font-medium">
                          Complete media and marketing solutions, handled by a dedicated team — not a single freelancer.
                        </p>
                      </div>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 text-secondary">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-secondary">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-primary transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-8 text-secondary">
              Let's Build Your Brand with the <span className="gradient-text">Right Strategy</span>
            </h2>
            
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-secondary text-white rounded-full font-medium hover:bg-secondary/90 transition-all hover:shadow-xl"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Services