import React from 'react'
import {Link} from 'react-router-dom'

const Back = () => {
  return (
    <div>
      <Link to='/'>
        <Button variant="secondary">Back</Button>
      </Link>
    </div>
  )
}

export default Back
