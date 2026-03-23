import { useState } from 'react';
import toast from 'react-hot-toast';
import './register.css';

const RegistrationForm = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const getErrors = (form) => {
    const newErrors = {};

    if (!form.name) {
      newErrors.name = 'Name is required';
    } else if (form.name.length <= 2) {
      newErrors.name = 'Name must be more than 2 characters';
    }

    if (!form.email.includes('@')) {
      newErrors.email = 'Email must contain @';
    }

    if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (form.confirmPassword.length < 6) {
      newErrors.confirmPassword = 'Confirm password must be at least 6 characters';
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextForm = { ...form, [name]: value };
    setForm(nextForm);

    const newErrors = getErrors(nextForm);
    setErrors(newErrors);
  };

  const validate = () => {
    const tempErrors = getErrors(form);

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setErrors({});
    toast.success(`Registered: ${form.name} (${form.email})`);
    console.log('Form Data:', form);
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2 className="form-title">Registration</h2>

      <div className="input-group">
        <label htmlFor="name">name</label>
        <input 
          id="name"
          type="text" 
          name="name" 
          value={form.name} 
          onChange={handleChange}
          placeholder="Enter your name"
          className={errors.name ? 'input-error' : ''}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="email">email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="example@mail.com"
          className={errors.email ? 'input-error' : ''}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="password">password</label>
        <input
          id="password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Minimum 6 characters"
          className={errors.password ? 'input-error' : ''}
        />
        {errors.password && <span className="error-text">{errors.password}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="confirmPassword">confirm password</label>
        <input
          id="confirmPassword"
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Repeat password"
          className={errors.confirmPassword ? 'input-error' : ''}
        />
        {errors.confirmPassword && (
          <span className="error-text">{errors.confirmPassword}</span>
        )}
      </div>

      <button type="submit">submit</button>
    </form>
  );
};

export default RegistrationForm;