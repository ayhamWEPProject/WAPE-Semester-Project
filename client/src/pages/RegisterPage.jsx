import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx';

const emptyForm = { name: '', email: '', password: '', confirmPassword: '' };

// Milestone 1: placeholder form with client-side validation only (no account is created yet).
function RegisterPage() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setStatus('');
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.email.trim()) newErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email address.';
    if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters.';
    if (form.confirmPassword !== form.password) newErrors.confirmPassword = 'Passwords do not match.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setStatus('Registration is not active yet — it will be connected to the server in Milestone 2.');
      setForm(emptyForm);
    }
  };

  return (
    <section className="form-card">
      <h1>Create an account</h1>
      <form onSubmit={handleSubmit} noValidate>
        <FormField id="name" label="Full name" value={form.name} onChange={handleChange} error={errors.name} autoComplete="name" />
        <FormField id="email" label="Email" type="email" value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
        <FormField id="password" label="Password" type="password" value={form.password} onChange={handleChange} error={errors.password} autoComplete="new-password" />
        <FormField id="confirmPassword" label="Confirm password" type="password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} autoComplete="new-password" />
        <button type="submit" className="btn btn-primary btn-block">Register</button>
      </form>
      {status && <p className="status-message info" role="status">{status}</p>}
      <p className="form-footer">
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </section>
  );
}

export default RegisterPage;
