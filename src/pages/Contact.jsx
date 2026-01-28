import { motion } from 'framer-motion'
import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Contact = () => {
  // Load Calendly and Typeform scripts
  useEffect(() => {
    // Load Calendly script
    const calendlyScript = document.createElement('script')
    calendlyScript.src = 'https://assets.calendly.com/assets/external/widget.js'
    calendlyScript.async = true
    document.body.appendChild(calendlyScript)

    // Load Typeform script
    const typeformScript = document.createElement('script')
    typeformScript.src = '//embed.typeform.com/next/embed.js'
    typeformScript.async = true
    document.body.appendChild(typeformScript)

    return () => {
      // Cleanup scripts when component unmounts
      if (document.body.contains(calendlyScript)) {
        document.body.removeChild(calendlyScript)
      }
      if (document.body.contains(typeformScript)) {
        document.body.removeChild(typeformScript)
      }
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    // This is no longer needed since we're using Typeform
  }

  const handleChange = (e) => {
    // This is no longer needed since we're using Typeform
  }

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      details: 'contact@alphawaymedia.com',
      description: 'Send us an email anytime'
    },
    {
      icon: '📱',
      title: 'Phone',
      details: '+91 9405843584',
      description: 'Mon-Fri from 8am to 5pm'
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      details: 'Chat with us',
      description: 'Quick responses on WhatsApp',
      link: 'https://wa.link/9ytwmq'
    }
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
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              Get In Touch
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Let's <span className="gradient-text">Work Together</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Ready to grow your brand? We'd love to hear about your project and discuss how we can help you achieve your goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Typeform */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-8 lg:p-12 rounded-3xl"
            >
              <h2 className="text-3xl font-bold text-secondary mb-6">Send us a message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              {/* Typeform Embed */}
              <div 
                data-tf-live="01KG1W08J9KV7PF5XDNTN93G46"
                style={{ minHeight: '500px' }}
              ></div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-secondary mb-6">Get in touch</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We're here to help you grow your brand through creative media and strategic marketing. 
                  Let's discuss your project and see how we can work together.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="text-3xl flex items-center justify-center w-12 h-12">
                      {info.title === 'WhatsApp' ? (
                        <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                        </svg>
                      ) : (
                        info.icon
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-secondary mb-1">{info.title}</h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-lg font-medium text-primary hover:text-primary/80 transition-colors mb-1 block"
                        >
                          {info.details}
                        </a>
                      ) : (
                        <p className="text-lg font-medium text-secondary mb-1">{info.details}</p>
                      )}
                      <p className="text-sm text-gray-600">{info.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Response Time */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-primary/5 to-accent/5 p-6 rounded-2xl border border-primary/10"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <h3 className="font-bold text-secondary">Quick Response</h3>
                </div>
                <p className="text-gray-600">
                  We typically respond to all inquiries within 24 hours. For urgent matters, 
                  feel free to call us directly.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calendly Booking Section */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-secondary mb-6">Schedule a Call</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Prefer to talk directly? Book a 30-minute consultation call with our team to discuss your project in detail.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-lg overflow-hidden"
          >
            {/* Calendly inline widget */}
            <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/alphawayteam/30min" 
              style={{ minWidth: '320px', height: '700px' }}
            ></div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Contact