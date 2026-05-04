"use client"
import { supabase } from "../../lib/supabase"
import { useEffect, useState } from "react"

export default function Dashboard() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    location.reload()
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome!</h1>
      <p>{user?.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}