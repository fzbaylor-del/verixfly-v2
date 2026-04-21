import { useState } from 'react'
import { motion } from 'framer-motion'

function App() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      alert(`Thanks ${email}! We'll notify you when VerixFLY launches.`)
      setEmail('')
    }
  }

  return (
    <div className="min-h-screen bg-verix-bg">
      {/* Main content container - responsive width */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        
        {/* Header */}
        <header className="flex justify-between items-center py-5 flex-wrap gap-4">
          <div className="text-2xl sm:text-3xl font-extrabold text-verix-text">
            Verix<span className="text-verix-gold">FLY</span>
          </div>
          <nav>
            <a href="/" className="ml-4 sm:ml-6 text-verix-text font-medium hover:text-verix-gold">Home</a>
          </nav>
        </header>

        {/* Hero Section */}
        <motion.section 
          className="text-center py-12 sm:py-16 md:py-20 px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block bg-verix-olive/10 text-verix-olive px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            Coming 2026
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-verix-text mb-5">
            Your Journey, <span className="text-verix-gold">Verified</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed px-4">
            The first flight booking platform built on trust, transparency, and verified reviews. 
            No hidden fees. No fake deals. Just honest travel.
          </p>
          
        </motion.section>

        {/* Features Grid - 4 cards, responsive grid */}
        <motion.section 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12 md:py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }} 
        >
          <div className="bg-white p-6 rounded-2xl text-center shadow-md">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-lg font-semibold mb-2">Verified Flights</h3>
            <p className="text-sm text-gray-500">Every listing is checked for accuracy</p>
          </div>
          <div className="bg-white p-6 rounded-2xl text-center shadow-md">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-lg font-semibold mb-2">Best Price Guarantee</h3>
            <p className="text-sm text-gray-500">We match or beat any competitor price</p>
          </div>
          <div className="bg-white p-6 rounded-2xl text-center shadow-md">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-lg font-semibold mb-2">Secure Booking</h3>
            <p className="text-sm text-gray-500">Your payments and data are protected</p>
          </div>
          <div className="bg-white p-6 rounded-2xl text-center shadow-md">
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="text-lg font-semibold mb-2">Real Reviews</h3>
            <p className="text-sm text-gray-500">From verified travelers, not bots</p>
          </div>
        </motion.section>

        {/* Why Join Section - 3 benefits, responsive grid */}
        <motion.section 
          className="text-center py-12 md:py-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-10">Why Join the Waitlist?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-3">Early Access</h3>
              <p className="text-sm text-gray-500">Be the first to book when we launch</p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-3">Launch Discount</h3>
              <p className="text-sm text-gray-500">Get 20% off your first booking</p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md">
              <div className="text-5xl mb-4">📢</div>
              <h3 className="text-xl font-semibold mb-3">Exclusive Updates</h3>
              <p className="text-sm text-gray-500">See features before launch</p>
            </div>
          </div>
        </motion.section>

        {/* Waitlist Section */}
        <motion.section 
          className="text-center bg-verix-text text-white p-8 md:p-12 rounded-3xl my-12 md:my-16 mx-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xl md:text-3xl font-bold mb-3">Be the first to know</h2>
          <p className="text-gray-400 mb-8 text-sm md:text-base">Get early access, launch discounts, and exclusive updates</p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-5 py-3 rounded-full text-verix-text outline-none min-w-[200px] sm:min-w-[250px]"
              required
            />
            <button>
            <a href="https://forms.gle/NK4KS4JpHV1zTcxv9" target="_blank" className="bg-verix-gold text-verix-text px-8 py-3 rounded-full font-semibold">
                Join Waitlist →
            </a>
            </button>
          </form>
          <p className="text-gray-500 text-xs mt-5">No spam. Unsubscribe anytime. 🔒</p>
        </motion.section>

        {/* Footer */}
        <footer className="text-center py-10 border-t border-gray-200 mt-8">
          <p className="text-gray-500 text-sm mb-4">© 2026 VerixFLY — Built with purpose</p>
         
        </footer>
      </div>
    </div>
  )
}

export default App