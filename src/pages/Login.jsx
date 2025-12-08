import { useState } from 'react';
import { useAuth } from './../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Failed to sign in: ' + err.message);
    }
    setLoading(false);
  }

  async function handleGoogleSignIn() {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate('/');
    } catch (err) {
      setError('Google sign in failed: ' + err.message);
    }
    setLoading(false);
  }

  return (
    <div className="auth-container">
      <h2>Log In</h2>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button disabled={loading} type="submit">
          Log In
        </button>
      </form>

      <button onClick={handleGoogleSignIn} disabled={loading} className="google-btn">
        Sign in with Google
      </button>

      <div className="links">
        <Link to="/forgot-password">Forgot Password?</Link>
        <Link to="/signup">Need an account? Sign Up</Link>
      </div>
    <div style={{color: 'red', marginTop: '20em', textAlign: 'center', position: 'fixed', marginLeft: '8em'}}>Made By <a style={{color: 'red', textDecoration: 'none', marginTop: '10em'}} href="https://github.com/davex-ai">Nexora</a></div>

    </div>
  );
}
