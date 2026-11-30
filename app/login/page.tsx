'use client';
import { useState, FormEvent } from 'react';
import { supabaseBrowser } from '../../lib/supabase/client';
import { Music2, Eye, EyeOff } from 'lucide-react';
import './login.css';

export default function LoginPage() {
  const [mode, setMode] = useState<'login'|'signup'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMessage(''); setBusy(true);
    try {
      const supabase = supabaseBrowser();
      if (mode === 'signup') {
        if (!username.trim()) { setMessage('กรุณากรอกชื่อผู้ใช้'); setBusy(false); return; }
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { username } } });
        if (error) throw error;
        if (data.user && data.session) {
          const { error: profileError } = await supabase.from('tbluser').insert({ username: username.trim(), email, auth_uid: data.user.id, password: null });
          if (profileError) throw profileError;
          window.location.href = '/';
        } else setMessage('สมัครสมาชิกสำเร็จ กรุณาตรวจสอบอีเมลเพื่อยืนยันก่อนเข้าสู่ระบบ');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.href = '/';
      }
    } catch (err: unknown) { setMessage(err instanceof Error ? err.message : 'เกิดข้อผิดพลาด โปรดลองใหม่'); }
    finally { setBusy(false); }
  }
  return <main className="login-shell"><section className="login-card"><div className="login-logo"><span><Music2/></span><strong>pastelmusic</strong></div><p className="eyebrow">YOUR MUSIC, YOUR MOMENT</p><h1>{mode==='login'?'ยินดีต้อนกลับ':'สร้างบัญชีใหม่'}</h1><p className="sub">{mode==='login'?'เข้าสู่ระบบเพื่อไปต่อในโลกของเสียงเพลง':'สมัครสมาชิก Pastel Music'}</p>
    <form onSubmit={handleSubmit} className="login-form">{mode==='signup'&&<label>ชื่อผู้ใช้<input value={username} onChange={e=>setUsername(e.target.value)} placeholder="username" required autoComplete="username"/></label>}<label>อีเมล<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" required autoComplete="email"/></label><label>รหัสผ่าน<div className="password-wrap"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="รหัสผ่าน" required minLength={6} autoComplete={mode==='login'?'current-password':'new-password'}/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label="toggle password">{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>
    {message&&<p className="login-message">{message}</p>}<button className="login-submit" disabled={busy}>{busy?'กำลังดำเนินการ...':mode==='login'?'เข้าสู่ระบบ':'สมัครสมาชิก'}</button></form><p className="login-switch">{mode==='login'?'ยังไม่มีบัญชี?':'มีบัญชีอยู่แล้ว?'} <button onClick={()=>{setMode(mode==='login'?'signup':'login');setMessage('')}}>{mode==='login'?'สมัครสมาชิก':'เข้าสู่ระบบ'}</button></p></section></main>;
}
