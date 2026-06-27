import React, { useEffect, useState } from 'react'
import Tour from './Tour';

const Tours = ({ tours, removeTour }) => {

    return (
        <div>
            <h1>Tours Data</h1>
            <div className='tours'>
                {tours.map((obj) => {

                    return (
                        <section key={obj.id}>
                            <div><Tour tour={obj} removeTour={removeTour} /></div>
                        </section>
                    )
                })}
            </div>

        </div>
    )
}

export default Tours