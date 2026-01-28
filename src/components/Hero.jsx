import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-white py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Main Content - Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight text-secondary">
              Grow faster with
              <span className="block gradient-text mt-2">creator marketing</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl">
              From influencer collaborations and video production to ads management and social media growth, we deliver campaigns that drive real reach, engagement, and results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="/contact"
                className="px-8 py-4 bg-secondary text-white rounded-full font-medium hover:bg-secondary/90 transition-all text-center"
              >
                Get started
              </a>
            </div>

            {/* Mini stats */}
            <div className="flex gap-8">
              <div>
                <div className="text-3xl font-bold text-secondary">4</div>
                <div className="text-sm text-gray-600">Years</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">713+</div>
                <div className="text-sm text-gray-600">Projects</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">11</div>
                <div className="text-sm text-gray-600">Specialist</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">27+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
            </div>
          </motion.div>

          {/* Bento Grid - Right */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="col-span-2 glass rounded-3xl p-6 h-48 bg-gradient-to-br from-primary/10 to-accent/10"
            >
              <div className="text-4xl mb-3">🎬</div>
              <div className="text-lg font-bold text-secondary">Video Production</div>
              <div className="text-sm text-gray-600 mt-2">Professional content that captivates your audience</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-3xl p-6 h-56 bg-gradient-to-br from-purple-500/10 to-primary/10"
            >
              <div className="text-3xl mb-3">🤝</div>
              <div className="font-bold text-secondary mb-2">Influencer Collaborations</div>
              <div className="text-sm text-gray-600">Strategic partnerships with top creators</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass rounded-3xl p-6 h-56 bg-gradient-to-br from-accent/10 to-purple-500/10"
            >
              <div className="text-3xl mb-3">📱</div>
              <div className="font-bold text-secondary mb-2">Social Media Growth</div>
              <div className="text-sm text-gray-600">Organic growth strategies that work</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="col-span-2 glass rounded-3xl p-6 h-32 flex items-center justify-between"
            >
              <div>
                <div className="text-2xl font-bold text-primary">Ads Management</div>
                <div className="text-sm text-gray-600">Targeted campaigns that deliver ROI</div>
              </div>
              <div className="text-4xl">🎯</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
