import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passError, setPassError] = useState('');

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid university email address');
      valid = false;
    } else {
      setEmailError('');
    }
    if (password.length < 8) {
      setPassError('Password must be at least 8 characters');
      valid = false;
    } else {
      setPassError('');
    }
    if (valid) {
      onLogin(); // Callback to parent to switch to main page
    }
  };

  return (
    <div className="login-container" style={styles.container}>
      <h1 style={styles.title}>Welcome to Uni-Talk</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div style={styles.formGroup}>
          <label htmlFor="email">University Email</label>
          <input
            type="email"
            id="email"
            className="form-control"
            placeholder="your.email@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={emailError ? styles.inputError : styles.input}
            required
          />
          {emailError && (
            <div style={styles.errorMessage}>{emailError}</div>
          )}
        </div>
        <div style={styles.formGroup}>
          <label htmlFor="password">Password</label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPass ? 'text' : 'password'}
              id="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={passError ? styles.inputError : styles.input}
              minLength={8}
              required
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              aria-label={showPass ? 'Hide password' : 'Show password'}
              style={styles.toggleButton}
            >
              {showPass ? '🔒' : '👁'}
            </button>
          </div>
          {passError && (
            <div style={styles.errorMessage}>{passError}</div>
          )}
        </div>
        <button type="submit" style={styles.submitBtn}>
          Login
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 380,
    margin: '2rem auto',
    padding: '2.5rem',
    background: 'rgba(255,255,255,0.96)',
    borderRadius: 16,
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    fontFamily: "'Poppins', sans-serif",
    color: '#333',
    textAlign: 'center',
  },
  title: {
    color: '#008080',
    marginBottom: '1.5rem',
  },
  formGroup: {
    marginBottom: '1.2rem',
    textAlign: 'left',
  },
  input: {
    width: '100%',
    padding: '0.8rem 1rem',
    fontSize: 16,
    borderRadius: 8,
    border: '1px solid #e0e0e0',
  },
  inputError: {
    width: '100%',
    padding: '0.8rem 1rem',
    fontSize: 16,
    borderRadius: 8,
    border: '1px solid #e74c3c',
  },
  toggleButton: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#757575',
    fontSize: 18,
  },
  errorMessage: {
    color: '#e74c3c',
    fontSize: 14,
    marginTop: 4,
  },
  submitBtn: {
    width: '100%',
    padding: '0.9rem',
    backgroundColor: '#008080',
    color: 'white',
    border: 'none',
    borderRadius: 8,
    fontWeight: 600,
    fontSize: 16,
    cursor: 'pointer',
  },
};
