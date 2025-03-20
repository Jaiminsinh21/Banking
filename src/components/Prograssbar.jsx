import React from 'react'
import { useEffect, useState } from 'react'

const prograssbar = ({ value = 0 }) => {


  const [percent, setPrecent] = useState(value);

  useEffect(() => {
    setPrecent(Math.min((1485 / 2385) * 100, Math.max(value, 0)))
  }, [value]);


  return (
    <div className="leftprograssbar">
      <span>{percent.toFixed()}% reached</span>
      <div className="progress">
        <div />
        <p>$1,485 out of $2,385</p>
      </div>
    </div>

  )
}

export default prograssbar