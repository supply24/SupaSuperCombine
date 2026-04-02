import React from 'react'
import {Link} from 'react-router-dom'

const Back = () => {
  return (
    <div>
      <Link to='/'>
        <button className='back-btn'>Back</button>
      </Link>
    </div>
  )
}

export default Back
