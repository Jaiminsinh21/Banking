import React from 'react'
import { useEffect, useState } from 'react'

const Multiprograssbar = ({ value = 0 }) => {


    const [percent, setPrecent] = useState(value);

    useEffect(() => {
        setPrecent(Math.min((1485 / 2385) * 100, Math.max(value, 0)))
    }, [value]);


    return (
        <div className="multirightprograssbar">


            <div className="right-progress">
                <div />
            </div>
            <div className='right-pracantage'>
                <p>{percent.toFixed()}% Groce</p>
            </div>

        </div>

    )
}

export default Multiprograssbar