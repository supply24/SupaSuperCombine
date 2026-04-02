import React, {useState} from 'react'
import { Col, Form} from 'react-bootstrap'


const Register = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  
  return (
    <> 
    <Col align="center"></Col>
<Col>Register</Col>  
<Form method='post'  >
<Input type='email' name='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' required />
<Input type='password' name='password' value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' required />
<Button type='submit'>Register</Button>










</Form>
 </>
  )
}

export default Register
