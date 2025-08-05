import React, { useState } from 'react';
import './SignupForm.css';

const SignupForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [emailValid, setEmailValid] = useState(null);
  const [passwordValid, setPasswordValid] = useState(null);
  const [confirmPasswordValid, setConfirmPasswordValid] = useState(null);

  const [errors, setErrors] = useState({});

  // Email validation
  const validateEmail = (value) => {
    setEmail(value);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = regex.test(value);
    setEmailValid(isValid);
    setErrors((prev) => ({ ...prev, email: isValid ? '' : 'Invalid email format' }));
  };

  // Password validation
  const validatePassword = (value) => {
    setPassword(value);
    const isValid = value.length >= 8;
    setPasswordValid(isValid);
    setErrors((prev) => ({ ...prev, password: isValid ? '' : 'Password must be at least 8 characters' }));
  };

  // Confirm Password validation
  const validateConfirmPassword = (value) => {
    setConfirmPassword(value);
    const isValid = value === password;
    setConfirmPasswordValid(isValid);
    setErrors((prev) => ({ ...prev, confirmPassword: isValid ? '' : 'Passwords do not match' }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (emailValid && passwordValid && confirmPasswordValid) {
      alert('Form submitted successfully');
    } else {
      alert("Can't submit the form");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} noValidate>
        <h2>Signup Form</h2>

        {/* Email Field */}
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => validateEmail(e.target.value)}
            className={emailValid === null ? '' : emailValid ? 'valid' : 'invalid'}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        {/* Password Field */}
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => validatePassword(e.target.value)}
            className={passwordValid === null ? '' : passwordValid ? 'valid' : 'invalid'}
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>

        {/* Confirm Password Field */}
        <div className="form-group">
          <label>Confirm Password:</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => validateConfirmPassword(e.target.value)}
            className={confirmPasswordValid === null ? '' : confirmPasswordValid ? 'valid' : 'invalid'}
          />
          {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
        </div>

        {/* Submit Button */}
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default SignupForm;
