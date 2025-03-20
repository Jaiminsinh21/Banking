import React from 'react'
import { useEffect, useState } from 'react'

const Retail = ({ value = 0 }) => {


    const [percent, setPrecent] = useState(value);

    useEffect(() => {
        setPrecent(Math.min(10, Math.max(value, 0)))
    }, [value]);


    return (
        <div className="multirightprograssbar">


            <div className="reright-progress">
                <div />
            </div>
            <div className='right-pracantage'>
                <p>{percent.toFixed()}% Retail</p>
            </div>

        </div>

    )
}

export default Retail