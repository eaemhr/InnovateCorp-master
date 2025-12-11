import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Pricing from './components/Pricing'
import Insights from './components/Insights'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import FAQ from './components/Faq'
function App() {


  return (
    <div className="bg-[url('/bg.svg')] bg-cover">
      <Navbar />
      <Hero />
      <Pricing />
      <Insights />
      <Testimonials />
      <FAQ />
      <Footer />
    
    </div>
  )
}

export default App
