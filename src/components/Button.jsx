import React from 'react'

function Button({Name,style}){
    return (
    <button className={` ${style} text-black rounded-sm`}>
        {Name}
    </button>
    )
}

export default Button
