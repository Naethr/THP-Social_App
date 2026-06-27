import { useState } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { useNavigate } from "react-router";
import { authAtom, registerAtom } from "../atoms/authAtoms";

const Register = () => {
  const navigate = useNavigate();
  const { error: authError, loading } = useAtomValue(authAtom);
  const register = useSetAtom(registerAtom);
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await register(form);
      navigate("/");
    } catch {
      // The auth slice owns the visible error message.
    }
  };

  return (
    <main className="container narrow">
      <h1>Register</h1>
      <p className="page-intro">Create a local account stored in SQLite. No external service is used.</p>
      <form className="panel" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" name="username" value={form.username} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={handleChange} />
        </div>
        {authError && <p className="error">{authError}</p>}
        <button type="submit" className="button" disabled={loading}>Create account</button>
      </form>
    </main>
  );
};

export default Register;
