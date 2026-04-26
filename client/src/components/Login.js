import { useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";

const Login = ({ logIn, openRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }
    await logIn(email, password);
  };

  return (
    <div className="auth-container" style={{ display: 'flex', justifyContent: 'center', marginTop: '60px' }}>
      <form className="modal-form auth-form" style={{ width: '100%', maxWidth: '400px', padding: '30px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderRadius: '8px', background: 'var(--card-bg, #fff)' }} onSubmit={handleSubmit}>
        <h2 style={{marginTop: 0, textAlign: 'center', marginBottom: '25px'}}>Login</h2>
        <div className="form-group" style={{ marginBottom: '20px'}}>
          <label className="form-label" htmlFor="login-email">Email</label>
          <input id="login-email" className="form-input" style={{ padding: '10px' }} type="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="form-group" style={{ marginBottom: '25px'}}>
          <label className="form-label" htmlFor="login-password">Password</label>
          <input id="login-password" className="form-input" style={{ padding: '10px' }} type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button className="btn-primary" type="submit" style={{width: '100%', padding: '12px', fontSize: '16px', marginBottom: '15px'}}>Login</button>
        <p style={{textAlign: 'center', marginBottom: 0}}>Don't have an account? <span className="auth-link" style={{color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 'bold'}} onClick={openRegister}>Register</span></p>
      </form>
    </div>
  );
};

Login.propTypes = {
  logIn: PropTypes.func.isRequired,
  openRegister: PropTypes.func.isRequired
};

export default Login;
