import React, { useState } from 'react'
import { AccordionData } from '../Pages/constants/AccordionData.js'

function Accordion() {
    const [openId, setOpenId] = useState(null)

    function handleToggle(id) {
        setOpenId(openId === id ? null : id)
    }
    return (
    <section className='mt-12'>
    <div className='w-4/5 grid grid-cols-2 gap-5'>
                {AccordionData.map((item) => {
                    return (
                        <div key={item.id} className="border-b border-b-gray-500 text-white p-4">
                            <div className="flex justify-between items-center cursor-pointer" onClick={() => handleToggle(item.id)}>
                                <h2 className="font-bold text-lg">{item.title}</h2>
                                <span className="text-2xl">{openId === item.id ? '-' : '+'}</span>
                            </div>

                            {openId === item.id ? (
                                <div className="mt-2 text-gray-300">
                                    {item.description}
                                </div>
                            ) : null}
                        </div>
                    )
                })}

            </div>
        </section>

    )
}



export default Accordion
