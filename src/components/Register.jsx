import {createClient} from '@supabase/supabase-js';
import { useState } from 'react';
import {Col, Row, Button, ButtonGroup} from 'react-bootstrap';
import Back from './Back';


const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY
)

const Register=()=>{    
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [message, settMessage] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        const { user, error } = await supabase.auth.signUp({
            email,
            password,
        })
        if (error) {
            setError(error.message)
        } else {
           settMessage('Registration successful! Please check your email to confirm your account.')
        }
    }


return(
    <form onSubmit={handleSubmit}>
        <Col style={{marginTop:"30px"}} align="center"><h2>Register</h2></Col>
     
    <Col align="center">     <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        />
        <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}/>
        </Col> 
 
        <Col align="center" style={{marginTop: '20px'}}>    <ButtonGroup> <Button size="sm" variant="danger" type="submit">Register</Button>  
        
        <Button size="sm" onClick={()=>window.location.href='/login'}>Login</Button>  
        <Back/> </ButtonGroup> 
        
           </Col>
       
     
        {error && <p>{error}</p>}
    </form> 




)


}



export default Register

