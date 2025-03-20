import React from 'react'
import { useEffect, useState } from 'react'

const Leisure = ({ value = 0 }) => {


    const [percent, setPrecent] = useState(value);

    useEffect(() => {
        setPrecent(Math.min(2, Math.max(value, 0)))
    }, [value]);


    return (
        <div className="multirightprograssbar">


            <div className="leright-progress">
                <div />
            </div>
            <div className='right-pracantage'>
                <p>{percent.toFixed()}%  Leisure</p>
            </div>

        </div>

    )
}

export default Leisure