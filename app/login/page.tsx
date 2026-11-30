'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Music2, Eye, EyeOff, Mail, Lock, ArrowRight, Heart } from 'lucide-react';
import './login.css';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState('');

  function continueAsGuest() {
    localStorage.setItem('pastelMusicDemoUser', 'guest');
    sessionStorage.removeItem('pastelMusicDemoUser');
    router.push('/');
  }

  
function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setMessage('กรุณากรอกอีเมลและรหัสผ่านให้ครบ');
      return;
    }
    // Prototype-only sign-in: this does not verify credentials with a server.
    if (remember) localStorage.setItem('pastelMusicDemoUser', email.trim());
    else sessionStorage.setItem('pastelMusicDemoUser', email.trim());
    router.push('/');
  }

  return (
    <main className="login-page">
      <div className="login-noise" aria-hidden="true" />
      <section className="login-card">
        <div className="login-left">
          <div className="login-brand"><span className="login-brand-icon"><Music2 size={20}/></span>pastel<span>music</span></div>
          <div className="login-welcome">
            <span className="login-eyebrow">YOUR MUSIC, YOUR MOMENT</span>
            <h1>กลับมาเติมเต็ม<br/>ช่วงเวลาดี ๆ <em>ด้วยเสียงเพลง</em></h1>
            <p>เพลงโปรด บรรยากาศที่ใช่ และช่วงเวลาที่เป็นของคุณ เริ่มต้นได้ที่นี่</p>
          </div>
          <div className="login-art">
            <img src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85" alt="บรรยากาศท้องฟ้ายามค่ำคืน"/>
            <div className="login-art-overlay"/>
            <div className="login-art-caption"><Heart size={15} fill="currentColor"/><span>Music makes moments feel like home.</span></div>
          </div>
          <div className="login-left-foot">© 2026 Pastel Music · Listen to your mood</div>
        </div>
        <div className="login-right">
          <div className="login-form-top"><span>ยินดีต้อนรับ</span><button type="button" onClick={continueAsGuest} className="skip-login">ข้ามไปหน้าหลัก</button></div>
          <h2>เข้าสู่ระบบ</h2>
          <p className="login-subtitle">เข้าสู่บัญชีเพื่อไปต่อในโลกของเสียงเพลง</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">อีเมล</label>
            <div className="login-input-wrap"><Mail size={17}/><input id="login-email" type="email" placeholder="name@example.com" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></div>
            <label htmlFor="login-password">รหัสผ่าน</label>
            <div className="login-input-wrap"><Lock size={17}/><input id="login-password" type={showPassword?'text':'password'} placeholder="กรอกรหัสผ่าน" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/><button type="button" className="show-password" aria-label="แสดงหรือซ่อนรหัสผ่าน" onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div>
            <div className="login-options"><label className="remember-label"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/> จดจำฉัน</label><button type="button" className="forgot-link" onClick={()=>setMessage('Prototype นี้ยังไม่ได้เชื่อมระบบกู้คืนรหัสผ่าน')}>ลืมรหัสผ่าน?</button></div>
            {message && <div className="login-message" role="status">{message}</div>}
            <button className="login-submit" type="submit">เข้าสู่ระบบ <ArrowRight size={17}/></button>
          </form>
          <div className="login-divider"><span>หรือ</span></div>
          <button type="button" className="guest-button" onClick={continueAsGuest}>เข้าใช้งานโดยไม่เข้าสู่ระบบ</button>
          <div className="login-signup">ยังไม่มีบัญชี? <button type="button" onClick={()=>setMessage('ระบบสมัครสมาชิกยังไม่ได้เชื่อมต่อใน Prototype')}>สมัครสมาชิก</button></div>
          <p className="login-terms">การเข้าสู่ระบบแสดงว่าคุณยอมรับ <a href="#terms">ข้อกำหนดการใช้งาน</a> และ <a href="#privacy">นโยบายความเป็นส่วนตัว</a></p>
        </div>
      </section>
    </main>
  );
}
