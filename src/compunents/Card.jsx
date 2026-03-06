import React from 'react'
import App from '../App'

const Card = (props) => {
    return (
        <div>
            <a href={props.elem.url} target='blank'>
            <div className="h-45 w-46  overflow-hidden rounded-xl  ">
                <img className='h-full  w-full object-cover' src={props.elem.download_url} alt="" />
            </div>
            <h1 className='font-bold text-white'>{props.elem.author}</h1>
        </a>
        </div>
    )
}

export default Card