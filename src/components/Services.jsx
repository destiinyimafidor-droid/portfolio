import React from 'react'
import Button from './Button.jsx'
import {Laptop,Server,Brush,Zap, Icon} from 'lucide-react'


const data = [
  {
    td : 1,
    tittle: "font-end Dev",
    description: "I create responsive and visually appealing user interfaces using React.js and modern front-end technologies.",
    icon: <Laptop />,
  },
{
  id : 2,
    tittle: "Back-end Dev",
    description: 'I build robust and scalable server-side applications using Node.js, Express, and databases.',
        icons: <Server/>
},
{
  id : 3,
    tittle: "UI/UX Designer",
    description:'I design intuitive and engaging user experiences with a focus on usability and aesthetics.',
    icon: <Brush/>
},
{
  id : 4,
    tittle: "Performance Optimization",
    description: 'I optimize web applications for speed and performance to ensure a smooth user experience.',
    icon: <Zap />,
}

]





function Services() {
  return (
    <section className='flex'>
          <div className='text-white p-30'>
            <h2 className='text-4xl'>My services</h2>
            <p>Lorem ipsum dolor sit consectetor adipisping Elit. <br />   Delectus soluta, molttia neccessitatibus</p>
              <Button Name='learn more' style='bg-gray-500 px-4  py-1 rounded-sm'/>
          </div>


    <div className='text-white p-30'>
            {data.map((item)=>{
              return(
              <div key={item.id} className='flex'>
                <span >{item.icon}</span>
                <span>
                  <h2 className='text-2xl'>{item.tittle}</h2>
                  <p>{item.description}</p>
                </span>
              </div>
            )})}
            </div>   
    </section>
  
  )
}

export default Services
