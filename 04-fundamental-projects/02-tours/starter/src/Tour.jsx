import React, { useState } from 'react'

const Tour = ({tour,removeTour}) => {

    const {id,name,info,image,price} = tour
    const [read, setread] = useState(false);

    return (
        <div className='single-tour'>
            <img className='img' src={image} alt={name} />
            <h4>{read ? info : `${info.substring(0, 200)}...`}</h4><button className='btn' onClick={()=>setread(!read)}>{read ? 'Minimize' : 'READ More'}</button>
            <h4>{name}</h4>
            <h4>{price}</h4>
            <button className='btn' onClick={() => removeTour(id)}>Remove</button>
            <br/><br/>
        </div>
    )
}

export default Tour