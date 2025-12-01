import React from 'react'
import Button from './Button'
function Infoma() {
    return(
    <>
    <div className='text-center space-y-4 mt-30' >
        <p className='text-gray-300 mb-1'>📍 Maraba, AAAbuja</p>

        <h1 className="text-white text-6xl font-bold">I'M DESTINY IMAFIDOR</h1>
        <p className='text-white text-6xl font-bold'>web developer</p>

        <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
        I enjoy building digital experiences — turning ideas into websites, interfaces, and tools that people can actually use. Coding challenges me, pushes me to solve problems, and allows me to keep learning new things every day. Beyond the lines of code, I’m also a gamer at heart.
        </p>
                <div className="flex justify-center gap-4 mt-10" >
                    <Button
                        Name="Get yours now"
                        style="bg-white text-black font-semibold px-4 py-2 rounded-md shadow-lg"
                    />
                    <Button
                        Name="See my works"
                        style="bg-gray-400 px-5 px-3 rounded-md border border-white/5 backdrop-blur-sm"
                    />
                </div>
                <div className='flex justify-center text-gray-200 text-base mt-50 font-medium'>
                    <span>Technologies I use</span>
                </div>
    </div>
    </>
    )
}
export default Infoma