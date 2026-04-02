import React from 'react'
import {createClient} from '@supabase/supabase-js';
import Back from "./components/Back";


const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY
)



const Profile = () => {

    const [claims, setClaims] = React.useState(null)

    React.useEffect(() => {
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
  return (
    <div>
      {claims && (
        <div>
          <h2>Profile</h2>
          <p>Email: {claims.email}</p>
          <Back />
        </div>
      )}    
    </div>
  )
}

export default Profile
