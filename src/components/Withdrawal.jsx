import React from 'react'
import { useEffect, useState } from 'react'

const Withdrawal = ({ value = 0 }) => {


    const [percent, setPrecent] = useState(value);

    useEffect(() => {
        setPrecent(Math.min(20, Math.max(value, 0)))
    }, [value]);


    return (
        <div className="multirightprograssbar">


            <div className="wtright-progress">
                <div />
            </div>
            <div className='right-pracantage'>
                <p>{percent.toFixed()}% Withdrawal</p>
            </div>

        </div>

    )
}

export default Withdrawal