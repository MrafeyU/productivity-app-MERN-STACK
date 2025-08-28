import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { register, loading } = useAuth();
  const [form, setForm] = useState({ name:'', email: '', password: '' });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const res = await register(form.name, form.email, form.password);
    if (res.ok) navigate('/dashboard');
    else alert(res.message);
  };

  return (
    <div className="min-h-screen grid place-items-center bg-bg">
      <form onSubmit={submit} className="bg-white p-8 rounded-xl2 shadow-soft w-[380px] space-y-4">
        <h1 className="text-xl font-semibold text-center">Signup</h1>
        <input className="w-full bg-bg rounded-lg px-3 py-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="w-full bg-bg rounded-lg px-3 py-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input type="password" className="w-full bg-bg rounded-lg px-3 py-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <button disabled={loading} className="w-full bg-primary text-white rounded-lg py-2">{loading?'Loading...':'Create account'}</button>
        <div className="text-sm text-center">Have an account? <Link className="text-primary" to="/login">Login</Link></div>
      </form>
    </div>
  );
}
