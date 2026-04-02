import {createClient} from '@supabase/supabase-js';
import { useState } from 'react';
import {Col, Row, Button} from 'react-bootstrap';


const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY
)

const PasswordReset=()=>{    
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [message, setMessage] = useState(null)
    const [authSuccess, setAuthSuccess] = useState(false)
const [claims, setClaims] = useState(null)

supabase.auth.getClaims().then(({ data: { claims } }) => {
    console.log(claims)
}

)



    const handleSubmit = async (e) => {
        e.preventDefault()
        const { user, error } = await supabase.auth.updateUser({
            email,
            password,
        })
        if (error) {
            setError(error.message)
        } else {
           setMessage('Registration successful! Please check your email to confirm your account.')
        }
    }


    if (error)  {
        return <p>{error}</p>
    }

    if(claims) {

        return (
  <form onSubmit={handleSubmit}>
        <Col style={{marginTop:"30px"}} align="center"><h2>Update</h2></Col>
        <Row md={6} style={{marginTop:"20px"}} align="center">  
        <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        />
        <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        /> </Row>
        <Col align="center" style={{marginTop: '20px'}}>      <Button size="sm"type="submit">Register</Button>     </Col>
       
     
        {error && <p>{error}</p>}
    </form> 




)


}}



export default PasswordReset

