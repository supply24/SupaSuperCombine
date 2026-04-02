import React from 'react'
import {Link} from 'react-router-dom'
import { Button } from 'react-bootstrap';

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
