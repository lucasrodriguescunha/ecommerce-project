import { useState } from 'react';
import Button from './Button'
import './LoginForm.css'

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  function toggleHidePassword() {
    setShowPassword(!showPassword);
  }

  return (
    <>
      <div className="login-form-container">
        <div>
          <input
            placeholder="Email"
            className="input-field"
          />
        </div>

        <div>
          <input
            placeholder="Password"
            type={showPassword ? 'text' : 'password'}
            className="input-field"
          />
          <button
            onClick={toggleHidePassword}
            className="toggle-hide-password"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      <div className="button-container">
        <Button
          text="Login"
          className="login-button"
        />
        <Button
          text="Sign up"
          className="sign-in-button"
        />
      </div>
    </>
  );
}
