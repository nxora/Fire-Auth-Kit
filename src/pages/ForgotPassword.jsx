import { useState } from 'react';
import { useAuth } from './../context/AuthContext';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
    
    try {
      setError('');
      setMessage('');
      setLoading(true);
      await resetPassword(email);
      setMessage('Check your inbox for password reset instructions');
    } catch (err) {
      setError('Failed to reset password: ' + err.message);
    }
    setLoading(false);
  }

  return (
    <div className="auth-container">
      <h2>Reset Password</h2>
      {error && <div className="error">{error}</div>}
      {message && <div className="success">{message}</div>}
      
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />
        <button disabled={loading} type="submit">
          Reset Password
        </button>
      </form>

      <div className="links">
        <Link to="/login">Back to Login</Link>
      </div>
    <div style={{color: 'red', marginTop: '30em', textAlign: 'center', position: 'fixed', marginLeft: '8em'}}>Made By <a style={{color: 'red', textDecoration: 'none', marginTop: '10em'}} href="https://github.com/davex-ai">Nexora</a></div>
    </div>
  );
}
