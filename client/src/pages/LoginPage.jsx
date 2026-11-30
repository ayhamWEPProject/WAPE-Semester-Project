import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx';

// Milestone 1: placeholder form with client-side validation only (no real authentication yet).
function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setStatus('');
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) newErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email address.';
    if (!form.password) newErrors.password = 'Password is required.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setStatus('Login is not active yet — it will be connected to the server in Milestone 2.');
    }
  };

  return (
    <section className="form-card">
      <h1>Login</h1>
      <form onSubmit={handleSubmit} noValidate>
        <FormField id="email" label="Email" type="email" value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
        <FormField id="password" label="Password" type="password" value={form.password} onChange={handleChange} error={errors.password} autoComplete="current-password" />
        <button type="submit" className="btn btn-primary btn-block">Login</button>
      </form>
      {status && <p className="status-message info" role="status">{status}</p>}
      <p className="form-footer">
        No account yet? <Link to="/register">Register here</Link>
      </p>
    </section>
  );
}

export default LoginPage;
