import {createClient} from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import {Col, Row, Button} from 'react-bootstrap';


const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY
)

const PasswordReset=()=>{    
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [message, setMessage] = useState(null)
    const [authSuccess, setAuthSuccess] = useState(false)
const [claims, setClaims] = useState(null)


useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const token_hash = params.get('token_hash')
    const type = params.get('type')

    if (token_hash) {
      supabase.auth
        .verifyOtp({
          token_hash,
          type: type || 'password',
        })
        .then(({ error }) => {
          if (error) {
            setError(error.message)
          } else {
            setAuthSuccess(true)
            window.history.replaceState({}, document.title, '/')
          }
        })
    }

     supabase.auth.getClaims().then(({ data: { claims } }) => {
      setClaims(claims)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      supabase.auth.getClaims().then(({ data: { claims } }) => {
        setClaims(claims)
      })
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])





    const handleSubmit = async (e) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }
        setLoading(true)  
        const { user, error } = await supabase.auth.updateUser({
            email,
            password,
        })
        if (error) {
            alert(error.error_description || error.message)
             alert("anythingwentwrong")
        } else {
           alert('Registration successful! Please check your email to confirm your account.')
        }
        setLoading(false)   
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
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />
        <input
            type="password"
            placeholder="Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
        /> </Row>
        <Col align="center" style={{marginTop: '20px'}}>      <Button size="sm"type="submit">Register</Button>     </Col>
       
     
        {error && <p>{error}</p>}
    </form> 




)


}}



export default PasswordReset

