import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Pricing from '../components/Pricing'
import Footer from '../components/Footer'
import HowItWorks from '../components/HowItworks'

const HomePage = () => {
  return (
    <div>

        <Navbar/>

        <div className="pt-20">
          <Hero/>
          <Features/>
          <HowItWorks/>
          <Pricing/>
          <Footer/>
        </div>

    </div>
  )
}

export default HomePage