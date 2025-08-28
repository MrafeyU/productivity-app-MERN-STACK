
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const [form, setForm] = useState({ name: "", email: "", avatar: "" });
  const [pwd, setPwd] = useState({ oldPassword: "", newPassword: "" });
  const { setUser } = useAuth();

  useEffect(() => {
    (async () => {
      const { data } = await api.get("/api/users/me");
      setForm({
        name: data.name,
        email: data.email,
        avatar: data.avatar || "",
      });
    })();
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    const { data } = await api.put("/api/users/me", form);
    setUser(data);
    alert("Profile updated");
  };

  const changePassword = async (e) => {
    e.preventDefault();
    await api.post("/api/users/change-password", pwd);
    setPwd({ oldPassword: "", newPassword: "" });
    alert("Password changed");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[70%_28%] gap-6">
      {/* Profile Form */}
      <form
        onSubmit={saveProfile}
        className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow-soft space-y-4"
      >
        <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Profile
        </div>
        <input
          className="w-full bg-gray-50 dark:bg-gray-600 dark:text-gray-200 rounded-lg px-3 py-2 outline-none"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="w-full bg-gray-50 dark:bg-gray-600 dark:text-gray-200 rounded-lg px-3 py-2 outline-none"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="w-full bg-gray-50 dark:bg-gray-600 dark:text-gray-200 rounded-lg px-3 py-2 outline-none"
          placeholder="Avatar URL"
          value={form.avatar}
          onChange={(e) => setForm({ ...form, avatar: e.target.value })}
        />
        <button className="w-full bg-primary text-white rounded-lg py-2 hover:bg-primary/90 transition">
          Save
        </button>
      </form>

      {/* Password Form */}
      <form
        onSubmit={changePassword}
        className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow-soft space-y-4"
      >
        <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Change Password
        </div>
        <input
          type="password"
          className="w-full bg-gray-50 dark:bg-gray-600 dark:text-gray-200 rounded-lg px-3 py-2 outline-none"
          placeholder="Old Password"
          value={pwd.oldPassword}
          onChange={(e) => setPwd({ ...pwd, oldPassword: e.target.value })}
        />
        <input
          type="password"
          className="w-full bg-gray-50 dark:bg-gray-600 dark:text-gray-200 rounded-lg px-3 py-2 outline-none"
          placeholder="New Password"
          value={pwd.newPassword}
          onChange={(e) => setPwd({ ...pwd, newPassword: e.target.value })}
        />
        <button className="w-full bg-primary text-white rounded-lg py-2 hover:bg-primary/90 transition">
          Update
        </button>
      </form>
    </div>
  );
}
