import { useState } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { useNavigate } from "react-router";
import { authAtom, loginAtom } from "../atoms/authAtoms";

const Login = () => {
  const navigate = useNavigate();
  const { error: authError, loading } = useAtomValue(authAtom);
  const login = useSetAtom(loginAtom);
  const [form, setForm] = useState({ identifier: "", password: "" });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
      navigate("/");
    } catch {
      // The auth slice owns the visible error message.
    }
  };

  return (
    <main className="container narrow">
      <h1>Login</h1>
      <p className="page-intro">Access your local account and continue the exercise flow.</p>
      <form className="panel" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="identifier">Email or username</label>
          <input id="identifier" name="identifier" value={form.identifier} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={handleChange} />
        </div>
        {authError && <p className="error">{authError}</p>}
        <button type="submit" className="button" disabled={loading}>Login</button>
      </form>
    </main>
  );
};

export default Login;
