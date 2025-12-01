

import React from 'react'
import Navbar from '../components/Navbar'
import SkillsCarousel from '../components/SkillsCarousel'
import Infoma from '../components/Infoma'
import Services from '../components/Services'
import Accordion from '../components/accordion.jsx'


function Home() {
  return (
    <div className='bg-black min-h-screen w-full'>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Infoma />
        <div className="mt-8">
          <SkillsCarousel />
        </div>
       
      </main>
      <div>
        <Services/>
      </div>
     <Accordion/>
    </div>
      
  )
}

export default Home


