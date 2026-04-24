import { useState } from "react";
import { supabase } from "../services/supabaseclient";
import "./register.css";

function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Email/Password Registration Logic
  async function handleRegister(e) {
  e.preventDefault()

  setLoading(true)

  try {
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName
        }
      }
    })

    if (error) throw error

    alert("Account created! Check your email.")

    setFirstName("")
    setLastName("")
    setEmail("")
    setPassword("")

  } catch (err) {
    console.error("Signup error:", err)
    alert(err.message)
  }

  setLoading(false)
}

  // 2. Google Login Logic
  async function handleGoogleLogin() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
    });
    if (error) alert(error.message);
  }

  async function signInUser() {

  const { error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  })

  if (error) {
    alert(error.message)
  } else {
    alert("Login successful")
  }

}

  return (
    <div className="register-page-bg">
      <div className="register-card">
        
        {/* LEFT SECTION: Image (Blank for you to add) */}
        <div className="register-image-area">
          {/* <img src="your-image.jpg" alt="hero" /> */}
        </div>

        {/* RIGHT SECTION: Form */}
        <div className="register-form-area">
          <button className="back-btn" onClick={() => window.history.back()}>
            ←
          </button>

          <h1 className="form-title">Create an Account</h1>

          <form onSubmit={handleRegister}>
            <div className="name-row">
              <div className="input-field">
                <label>First Name</label>
                <input 
                  type="text" 
                  placeholder="First Name" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required 
                />
              </div>
              <div className="input-field">
                <label>Last Name</label>
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="input-field">
              <label>Email</label>
              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>

            <div className="input-field">
              <label>Password</label>
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>

            <button type="submit" className="main-submit-btn" disabled={loading}>
              {loading ? "Creating..." : "Create Account"}
            </button>

            <div className="terms-container">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">I agree to the <span>Terms & Conditions</span></label>
            </div>

            <div className="divider">
              <span>or</span>
            </div>

            <div className="social-actions">
              <button type="button" className="google-btn" onClick={handleGoogleLogin}>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="G" />
                Continue with Google
              </button>

              <button className="signin" onClick={signInUser}>
              Sign in →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;