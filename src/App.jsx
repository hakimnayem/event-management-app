import { useEffect, useState } from "react"
import { supabase } from "./services/supabaseclient"
import Register from "./pages/register"
import Events from "./pages/Events" // Import Events component

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null)
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
  }

  if (loading) return <p>Loading...</p>

  // Show Events page when logged in, Register when not
  if (user) {
    return (
      <div>
        <button onClick={handleLogout}>Logout</button>
        <Events />
      </div>
    )
  }

  return <Register />
}

export default App
