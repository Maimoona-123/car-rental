import React from 'react'
import Hero from '../../Components/Hero/Hero'
import FeatureSection from '../../Components/FeatureSection/FeatureSection'
import Banner from '../../Components/Banner/Banner'
import Testimonial from '../../Components/Testimonial/Testimonial'
import NewsLetter from '../../Components/NewsLetter/NewsLetter'

const Home = () => {
  return (
    <>
        <Hero/>
        <FeatureSection/>
        <Banner/>
        <Testimonial/>
        <NewsLetter/>
    </>
  )
}

export default Home