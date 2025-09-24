// import React from 'react'
import About from "../components/About"
import BusinessPartners from "../components/BusineesPartner"
import Home from "../components/Home"
import OurServices from "../components/OurServices"
import WhyChooseAmoha from "../components/WhyChooseAmoha"
import OurLearners from "../components/OurLearners"
import OurTeam from "../components/MyTeam"
import FAQ from "../components/FrequentlyAskedQuestion"
const Homepage = () => {
  return (
    <>
   <Home darkMode={false}/>
   <About darkMode={false}/>
   <BusinessPartners darkMode={false}/>
   <OurServices darkMode={false}/>
   <WhyChooseAmoha/>
   <OurLearners darkMode={false}/>
   <OurTeam darkMode={false}/>
   <FAQ/>


   </>
  )
}

export default Homepage
