import { useEffect, useState } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { authAtom } from "../atoms/authAtoms";
import { fetchProfileAtom, profileAtom, updateProfileAtom } from "../atoms/profileAtoms";

const Profile = () => {
  const currentUser = useAtomValue(authAtom).user;
  const { user, loading, error } = useAtomValue(profileAtom);
  const fetchProfile = useSetAtom(fetchProfileAtom);
  const updateProfile = useSetAtom(updateProfileAtom);
  const [form, setForm] = useState({ username: "", description: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchProfile().catch(() => {});
  }, [fetchProfile]);

  useEffect(() => {
    const source = user || currentUser;
    if (source) {
      setForm({ username: source.username, description: source.description || "" });
    }
  }, [user, currentUser]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaved(false);
    try {
      await updateProfile({ id: currentUser.id, ...form });
      setSaved(true);
    } catch {
      setSaved(false);
    }
  };

  return (
    <main className="container narrow">
      <h1>Profile</h1>
      <p className="page-intro">Edit the public fields attached to your account.</p>
      <form className="panel" onSubmit={handleSubmit}>
        <p className="readonly-field"><strong>Email</strong><span>{currentUser.email}</span></p>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            value={form.username}
            onChange={(event) => setForm({ ...form, username: event.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows="4"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />
        </div>
        {error && <p className="error">{error}</p>}
        {saved && <p className="success">Profile updated.</p>}
        <button type="submit" className="button" disabled={loading}>Save</button>
      </form>
    </main>
  );
};

export default Profile;
