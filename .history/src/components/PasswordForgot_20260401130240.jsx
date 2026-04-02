import {createClient} from '@supabase/supabase-js';
import { useState } from 'react';
import {Col, Row, Button} from 'react-bootstrap';


const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY
)

const PasswordForgot=()=>{    
    const [email, setEmail] = useState('')
   
    const [error, setError] = useState(null)
    const [message, settMessage] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        const { user, error } = await supabase.auth.resetPasswordForEmail({
            email,
            
        })
        if (error) {
            setError(error.message)
        } else {
           settMessage('Password reset link sent! Please check your email.')
        }
    }


return(
    <form onSubmit={handleSubmit}>
        <Col style={{marginTop:"30px"}} align="center"><h2> Password Reset Link</h2></Col>
        <Row md={6} style={{marginTop:"20px"}} align="center">  
            <Col md={6} align="center"> 
        <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        /> </Col>
       </Row>
        <Col align="center" style={{marginTop: '20px'}}>      <Button size="sm"type="submit">Send</Button>     </Col>
       
     
        {error && <p>{error}</p>}
    </form> 




)


}



export default PasswordForgot

