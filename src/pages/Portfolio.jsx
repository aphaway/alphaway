import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Portfolio = () => {
  const [loading, setLoading] = useState(true)

  // Your actual video data - separated by type
  const shortVideos = [
    { id: 'H5j4hjaNKV4', type: 'short', aspect: 'vertical' },
    { id: 'Obf9VF350mw', type: 'short', aspect: 'vertical' },
    { id: 'le_3k0mKlt8', type: 'short', aspect: 'vertical' },
    { id: 'Bqsxqg_Y-4w', type: 'short', aspect: 'vertical' },
    { id: 'lGekWaLmZh4', type: 'short', aspect: 'vertical' },
    { id: 'S8WSe4NrZd0', type: 'short', aspect: 'vertical' },
    { id: '69YGhc_rJDc', type: 'short', aspect: 'vertical' },
    { id: 'ZhqfSj3sSgY', type: 'short', aspect: 'vertical' },
    { id: 'bS65wW6bqco', type: 'short', aspect: 'vertical' },
    { id: 'gDJXg7Vh26U', type: 'short', aspect: 'vertical' },
    { id: 'ZbGcNmfjdww', type: 'short', aspect: 'vertical' },
    { id: 'YyEQSkR-f1s', type: 'short', aspect: 'vertical' },
    { id: 'udkyNwsxtoE', type: 'short', aspect: 'vertical' },
    { id: 'j9yUFfv_tWg', type: 'short', aspect: 'vertical' },
    { id: 'pDtyBsrqVGE', type: 'short', aspect: 'vertical' },
    { id: 'Lv1gpniiMcw', type: 'short', aspect: 'vertical' },
    { id: '6a-2rAp0fsY', type: 'short', aspect: 'vertical' },
    { id: '0PT5-rWqU3g', type: 'short', aspect: 'vertical' },
    { id: 'OLDGOznl2ig', type: 'short', aspect: 'vertical' }
  ]

  const longVideos = [
    { id: 'Efl7vgYcymM', type: 'long', aspect: 'horizontal' },
    { id: 'b4xr4C-iBWk', type: 'long', aspect: 'horizontal' },
    { id: 'qBzE-hu3hy4', type: 'long', aspect: 'horizontal' }
  ]

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 500)
    
    return () => clearTimeout(timer)
  }, [])

  // Video card component - native YouTube embed
  const VideoCard = ({ video }) => (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className={`relative overflow-hidden rounded-lg ${
        video.aspect === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'
      }`}
    >
      <iframe
        src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
        title="Video Player"
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </motion.div>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Main Content */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Short Videos Section */}
          <div className="mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-secondary mb-8"
            >
              Short Videos
            </motion.h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {shortVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                />
              ))}
            </div>
          </div>

          {/* Long Videos Section */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-secondary mb-8"
            >
              Long Videos
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {longVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Portfolio