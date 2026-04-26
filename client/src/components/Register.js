import { useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";

const Register = ({ registerUser, openLogin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please enter all fields");
      return;
    }
    await registerUser(name, email, password);
  };

  return (
    <div className="auth-container" style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
      <form className="modal-form auth-form" style={{ width: '100%', maxWidth: '500px', padding: '15px 40px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderRadius: '8px', background: 'var(--card-bg, #fff)' }} onSubmit={handleSubmit}>
        <h2 style={{marginTop: 0, textAlign: 'center', marginBottom: '25px'}}>Register</h2>
        <div className="form-group" style={{ marginBottom: '20px'}}>
          <label className="form-label" htmlFor="register-name">Name</label>
          <input id="register-name" className="form-input" style={{ padding: '10px' }} type="text" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="form-group" style={{ marginBottom: '20px'}}>
          <label className="form-label" htmlFor="register-email">Email</label>
          <input id="register-email" className="form-input" style={{ padding: '10px' }} type="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="form-group" style={{ marginBottom: '25px'}}>
          <label className="form-label" htmlFor="register-password">Password</label>
          <input id="register-password" className="form-input" style={{ padding: '10px' }} type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button className="btn-primary" type="submit" style={{width: '100%', padding: '12px', fontSize: '16px', marginBottom: '15px'}}>Register</button>
        <p style={{textAlign: 'center', marginBottom: 0}}>Already have an account? <span className="auth-link" style={{color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 'bold'}} onClick={openLogin}>Login</span></p>
      </form>
    </div>
  );
};

Register.propTypes = {
  registerUser: PropTypes.func.isRequired,
  openLogin: PropTypes.func.isRequired
};

export default Register;
