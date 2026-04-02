import {createClient} from '@supabase/supabase-js';
import { useState } from 'react';
import {Col, Row, Button, ButtonGroup} from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Back from './Back';  


const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY
)

const Login=()=>{    
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [message, setMessage] = useState(null)

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        const { user, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })
        if (error) {
            setError(error.message)
        } else {
           setMessage('Login successful!')
           navigate ('/profile')
        }
    }


return(
    <form onSubmit={handleSubmit}>
        <Col style={{marginTop:"30px"}} align="center"><h2>Login</h2></Col>
       
    
        <Col align="center" style={{marginTop: '20px', marginBottom:"20px "}}>  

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
        /> </Col>


        <Col align="center" style={{marginTop: '20px'}}>    
        
         <ButtonGroup> <Button size="sm"type="submit"  variant="danger">Login</Button>  
        
         <Button size="sm" onClick={()=>window.location.href='/register'}>Register</Button> 
         <Back/></ButtonGroup>    </Col>
       
     
        {error && <p>{error}</p>}
    </form> 




)


}



export default Login

