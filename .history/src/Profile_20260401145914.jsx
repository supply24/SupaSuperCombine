import React from 'react'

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
        </div>
      )}    
    </div>
  )
}

export default Profile
