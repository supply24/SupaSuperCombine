import { useState, useEffect } from 'react'
import "./index.css"
import { createClient } from '@supabase/supabase-js'


const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY
const supabase = createClient(supabaseUrl, supabaseKey) 


export default function App() {
  const [loading, setLoading] = useState(false)
  const[email, setEmail] = useState('')
  const [claims, setClaims  ] = useState(null)

  const params = new URLSearchParams(window.location.search)
  const hasTokenHash = params.get("token_hash")

  const [verifying, setVerifying] = useState(!!hasTokenHash)
  const [authError, setAuthError] = useState(null)
  const [authSuccess, setAuthSuccess] = useState(false)


  useEffect(() => {
  const params= new URLSearchParams(window.location.search)
  const token_hash = params.get("token_hash")
  const type = params.get("type")

  if (token_hash) {
    supabase.auth.verifyOtp({ token: token_hash, type: type || "email" }).then(({ error }) => {
      if (error) {
        setAuthError(error.message)
      } else {
        setAuthSuccess(true)
        window.history.replaceState({}, document.title, "/")  
      }
      setVerifying(false)
    })}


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
    return () => subscription.unsubscribe()
  }, [])

   const handleLogin = async (event) => {
    event.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: window.location.origin,
      },
    })
    if (error) {
      alert(error.error_description || error.message)
    } else {
      alert('Check your email for the login link!')
    }
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setClaims(null)
  }
    if (verifying) {
    return (
    
    <div>
    <h1>Authenticating...</h1>
    <p> Confirming magic link....</p>
    <p>Loading.....</p>
</div>
    )
  }

  if (authError) {
    return (<div>
    <h1>Authentication </h1>
    <p>{authError}</p>
     <button
          onClick={() => {
            setAuthError(null)
            window.history.replaceState({}, document.title, '/')
          }}
        >
          Return to login
        </button>
        </div>)
  }
  if (authSuccess && claims) {
    return (<div>
    <h1>Authentication successful!</h1>
    <p>Loading your account</p>
     
        </div>
    )}

  
    if (claims) {
    return (
    <div>
    <h1>Welcome!</h1>
    <p>you are logged in as {claims. email}</p>
    <button onClick={handleLogout}>Logout</button>
    </div>)
    }

    return (
    <div>
    <h1>Login</h1>
    <form onSubmit={handleLogin}>
    <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
    <button type="submit" disabled={loading}>{loading ? "Loading..." : "Send magic link"}</button>
    </form>
    </div>
    )
  }



  