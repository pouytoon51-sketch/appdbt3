'use client';

import { useEffect, useMemo, useState } from 'react';
import { supabaseBrowser } from '../lib/supabase/client';
import {
  Home, Search, Library, UserRound, Bell, SlidersHorizontal, Heart, Play, Pause,
  SkipBack, SkipForward, Shuffle, Repeat, MoreVertical, ChevronRight, ChevronDown,
  Download, Plus, Share2, Clock3, Music2, Flame, Moon, ListMusic, Settings,
  Volume2, Headphones, Disc3, X, Check, Mic2, LogOut
} from 'lucide-react';

type Song = { title: string; artist: string; cover: string; duration: string; mood: string };
const songs: Song[] = [
  { title: 'คืนที่ดาวเต็มฟ้า', artist: 'fellow fellow', cover: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700&q=85', duration: '04:29', mood: 'Chill' },
  { title: 'ดาวหางฮัลเลย์', artist: ' fellow fellow', cover: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700&q=85', duration: '03:52', mood: 'Dreamy' },
  { title: 'ถ้าเราเจอกันอีก', artist: 'Tilly Birds', cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700&q=85', duration: '04:18', mood: 'Pop' },
  { title: 'ท้องฟ้าจำลอง', artist: 'fellow fellow', cover: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=700&q=85', duration: '03:41', mood: 'Chill' },
  { title: 'รักแรก', artist: 'นนท์ ธนนท์', cover: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=700&q=85', duration: '04:06', mood: 'Love' },
  { title: 'คืนที่ดาวเต็มฟ้า', artist: 'POLYCAT', cover: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700&q=85', duration: '03:36', mood: 'Indie' },
];
const playlists = [
  { name: 'Chill Vibes', desc: 'เพลงฟังสบาย ๆ', count: '50 เพลง', cover: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700&q=85' },
  { name: 'Night Drive', desc: 'ขับรถยามค่ำคืน', count: '45 เพลง', cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700&q=85' },
  { name: 'Study With Me', desc: 'โฟกัสไปกับเสียงเพลง', count: '30 เพลง', cover: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700&q=85' },
  { name: 'Sad Songs', desc: 'เพลงเศร้าในวันที่เหงา', count: '60 เพลง', cover: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700&q=85' },
];
const artists = [
  { name: 'BILLKIN', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=85' },
  { name: 'Ink Waruntorn', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=85' },
  { name: 'MILLI', image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&q=85' },
  { name: 'Tilly Birds', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=85' },
];

export default function Page() {
  const [tab, setTab] = useState<'home'|'search'|'library'|'profile'>('home');
  const [playing, setPlaying] = useState(true);
  const [current, setCurrent] = useState(0);
  const [liked, setLiked] = useState<number[]>([1]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('ทั้งหมด');
  const [showQueue, setShowQueue] = useState(false);
  const [toast, setToast] = useState('');
  const [progress, setProgress] = useState(36);
  const [activeMood, setActiveMood] = useState('แนะนำ');
  const [accountEmail, setAccountEmail] = useState('');
  const [accountMenu, setAccountMenu] = useState(false);

  useEffect(() => {
    let mounted = true;
    const supabase = supabaseBrowser();
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (!data.session) { window.location.replace('/login'); return; }
      setAccountEmail(data.session.user.email || data.session.user.user_metadata?.username || 'สมาชิก');
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      if (!session) window.location.replace('/login');
      else setAccountEmail(session.user.email || session.user.user_metadata?.username || 'สมาชิก');
    });
    return () => { mounted = false; listener.subscription.unsubscribe(); };
  }, []);

  const accountName = accountEmail && accountEmail !== 'guest' ? (accountEmail.split('@')[0] || 'สมาชิก') : 'Guest';
  const accountLabel = accountEmail && accountEmail !== 'guest' ? accountEmail : 'เข้าใช้งานแบบ Guest';
  const signOut = async (switchAccount = false) => {
    setAccountMenu(false);
    await supabaseBrowser().auth.signOut();
    setAccountEmail('');
    window.location.href = switchAccount ? '/login?switch=1' : '/login';
  };

  const filteredSongs = useMemo(() => songs.filter(s => `${s.title} ${s.artist}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 1800); };
  const toggleLike = (i: number) => setLiked(old => old.includes(i) ? old.filter(x => x !== i) : [...old, i]);
  const changeSong = (direction: number) => { setCurrent(old => (old + direction + songs.length) % songs.length); setPlaying(true); setProgress(0); };

  const nav = [
    { id: 'home', label: 'หน้าหลัก', icon: Home }, { id: 'search', label: 'ค้นหา', icon: Search },
    { id: 'library', label: 'คลังเพลง', icon: Library }, { id: 'profile', label: 'โปรไฟล์', icon: UserRound },
  ] as const;

  return <main className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><Music2 size={19}/></span><span>pastel<span className="brand-light">music</span></span></div>
      <div className="side-label">เมนูหลัก</div>
      {nav.map(item => { const Icon = item.icon; return <button key={item.id} className={`side-link ${tab===item.id?'active':''}`} onClick={()=>setTab(item.id)}><Icon size={19}/>{item.label}</button>; })}
      <div className="side-label side-gap">เพลย์ลิสต์ของคุณ <button className="tiny-add" onClick={()=>notify('สร้างเพลย์ลิสต์ใหม่แล้ว') }><Plus size={15}/></button></div>
      {playlists.map((p,i)=><button className="side-playlist" key={p.name} onClick={()=>{setTab('library');notify(`เปิด ${p.name}`)}}><img src={p.cover} alt=""/><span>{p.name}</span></button>)}
      <div className="sidebar-bottom"><div className="upgrade-card"><Headphones size={22}/><b>เพลงที่ใช่ ในทุกช่วงเวลา</b><span>ค้นพบเพลงใหม่ที่เข้ากับคุณ</span><button onClick={()=>setTab('search')}>เริ่มค้นหา</button></div><button className="mini-user account-mini" onClick={()=>setTab('profile')}><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=85" alt="Profile"/><span><b>{accountName}</b><small>{accountEmail || 'Guest account'}</small></span><MoreVertical size={17}/></button></div>
    </aside>

    <section className="main-column">
      <header className="topbar"><div className="mobile-brand"><span className="brand-mark"><Music2 size={17}/></span>pastelmusic</div><div className="breadcrumb">{tab==='home'?'หน้าหลัก':tab==='search'?'ค้นหาเพลง':tab==='library'?'คลังเพลง':'โปรไฟล์'}</div><div className="top-actions"><button className="icon-button" onClick={()=>notify('ไม่มีการแจ้งเตือนใหม่')} aria-label="Notifications"><Bell size={19}/><i/></button><div className="top-account-wrap"><button className="top-account-button" onClick={()=>setAccountMenu(v=>!v)} aria-label="User menu"><span className="top-account-avatar"><UserRound size={17}/></span><span className="top-account-name">{accountName}</span><ChevronDown size={14}/></button>{accountMenu && <div className="top-account-menu"><div className="account-menu-heading"><b>{accountName}</b><small>{accountEmail || 'บัญชีผู้ใช้งาน'}</small></div><button onClick={()=>{setAccountMenu(false);setTab('profile')}}><UserRound size={16}/> โปรไฟล์และบัญชี</button><button onClick={()=>signOut(true)}><UserRound size={16}/> สลับบัญชี</button><button className="menu-logout" onClick={()=>signOut(false)}><LogOut size={16}/> ออกจากระบบ</button></div>}</div></div></header>
      <div className="content-area">
        {tab==='home' && <>
          <section className="welcome-row"><div><p className="eyebrow">GOOD EVENING ✨</p><h1>ฟังเพลงที่คุณชอบ<br/>ได้ทุกที่ ทุกเวลา <span>♫</span></h1><p className="muted">เติมช่วงเวลาของคุณให้พิเศษกว่าที่เคย</p></div><div className="welcome-orb"><Music2 size={32}/></div></section>
          <div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ค้นหาเพลง ศิลปิน หรือเพลย์ลิสต์..."/><button onClick={()=>setTab('search')}><SlidersHorizontal size={18}/></button></div>
          <section className="hero-card"><img src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1400&q=90" alt="Chill night sky"/><div className="hero-shade"/><div className="hero-copy"><span className="hero-tag">PLAYLIST OF THE DAY</span><h2>Chill Vibes<br/>Playlist</h2><p>เพลงชิล ๆ ฟังสบาย<br/>ตลอดทั้งวัน</p><button className="round-play" onClick={()=>{setCurrent(0);setPlaying(true)}}><Play size={22} fill="currentColor"/></button></div><div className="hero-dots"><i className="selected"/><i/><i/><i/></div></section>
          <section className="section-block"><div className="section-head"><div><h2>หมวดหมู่</h2><p>เลือกอารมณ์ที่ใช่สำหรับคุณ</p></div><button className="text-link" onClick={()=>setTab('search')}>ดูทั้งหมด <ChevronRight size={15}/></button></div><div className="mood-grid">{[{name:'เพลงฮิต',icon:Music2,cls:'blue'},{name:'มาแรง',icon:Flame,cls:'orange'},{name:'ฟังตอนกลางคืน',icon:Moon,cls:'indigo'},{name:'ความรัก',icon:Heart,cls:'pink'}].map(m=>{const I=m.icon;return <button key={m.name} className={`mood-card ${m.cls}`} onClick={()=>{setActiveMood(m.name);setTab('search')}}><I size={21} fill={m.cls==='pink'?'currentColor':'none'}/><span>{m.name}</span></button>})}</div></section>
          <section className="section-block"><div className="section-head"><div><h2>เพลย์ลิสต์แนะนำ</h2><p>คัดสรรมาเพื่อคุณ</p></div><button className="text-link" onClick={()=>setTab('library')}>ดูทั้งหมด <ChevronRight size={15}/></button></div><div className="playlist-grid">{playlists.slice(0,3).map((p,i)=><button className="playlist-card" key={p.name} onClick={()=>{setCurrent(i);setPlaying(true)}}><div className="cover-wrap"><img src={p.cover} alt={p.name}/><span className="cover-play"><Play size={17} fill="currentColor"/></span></div><b>{p.name}</b><small>{p.count}</small></button>)}</div></section>
          <section className="section-block"><div className="section-head"><div><h2>ศิลปินยอดนิยม</h2><p>ศิลปินที่คุณอาจชื่นชอบ</p></div><button className="text-link" onClick={()=>setTab('search')}>ดูทั้งหมด <ChevronRight size={15}/></button></div><div className="artist-grid">{artists.map(a=><button className="artist-card" key={a.name} onClick={()=>notify(`เลือกศิลปิน ${a.name}`)}><img src={a.image} alt={a.name}/><b>{a.name}</b></button>)}</div></section>
        </>}

        {tab==='search' && <>
          <section className="page-heading"><p className="eyebrow">DISCOVER SOMETHING NEW</p><h1>ค้นหาเพลง</h1><p className="muted">ค้นพบเพลงและศิลปินที่ตรงกับอารมณ์ของคุณ</p></section>
          <div className="search-box large"><Search size={19}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="ค้นหาเพลง ศิลปิน หรือเพลย์ลิสต์..."/><button onClick={()=>setQuery('')}><X size={17}/></button></div>
          <div className="filter-row">{['ทั้งหมด','เพลง','อัลบั้ม','เพลย์ลิสต์','ศิลปิน'].map(f=><button className={filter===f?'selected':''} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
          <section className="section-block"><div className="section-head"><div><h2>{query?'ผลการค้นหา':'เพลงมาแรง'}</h2><p>{query?`พบเพลงที่ตรงกับ “${query}”`:'เพลงยอดนิยมที่กำลังได้รับความนิยม'}</p></div><button className="icon-button" onClick={()=>notify('จัดเรียงตามความนิยม')}><SlidersHorizontal size={18}/></button></div><div className="song-list">{filteredSongs.map((s,i)=><SongRow key={`${s.title}-${i}`} song={s} index={i} current={current} playing={playing} liked={liked.includes(i)} onPlay={()=>{setCurrent(i);setPlaying(true)}} onLike={()=>toggleLike(i)} onMore={()=>notify('เพิ่มเพลงลงในคิวแล้ว')}/>)}</div></section>
          <section className="section-block"><div className="section-head"><div><h2>ศิลปิน</h2><p>เสียงเพลงจากศิลปินที่คุณชอบ</p></div></div><div className="artist-grid">{artists.map(a=><button className="artist-card" key={a.name} onClick={()=>notify(`เลือกศิลปิน ${a.name}`)}><img src={a.image} alt={a.name}/><b>{a.name}</b></button>)}</div></section>
        </>}

        {tab==='library' && <>
          <section className="library-banner"><div><p className="eyebrow">YOUR MUSIC SPACE</p><h1>คลังเพลง</h1><p>รวมเพลงโปรดของคุณไว้ในที่เดียว</p></div><div className="library-icon"><Library size={42}/></div></section>
          <div className="profile-strip"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&q=85" alt="Profile"/><div><b>{accountName}</b><small>{accountLabel}</small></div><ChevronRight size={19}/></div>
          <div className="stats-grid"><Stat icon={<Heart/>} value={liked.length+127} label="เพลงที่ชอบ" tone="pink"/><Stat icon={<Clock3/>} value="ล่าสุด" label="ประวัติการฟัง" tone="blue"/><Stat icon={<Download/>} value="24" label="เพลงออฟไลน์" tone="cyan"/><Stat icon={<Music2/>} value="6" label="เพลย์ลิสต์ของฉัน" tone="purple"/></div>
          <section className="section-block"><div className="section-head"><div><h2>เพลย์ลิสต์ของฉัน</h2><p>เพลงที่คุณบันทึกไว้</p></div><button className="text-link" onClick={()=>notify('สร้างเพลย์ลิสต์ใหม่แล้ว')}><Plus size={16}/> สร้างใหม่</button></div><div className="library-list">{playlists.map((p,i)=><button className="library-item" key={p.name} onClick={()=>{setCurrent(i);setPlaying(true)}}><img src={p.cover} alt=""/><span><b>{p.name}</b><small>{p.count}</small></span><MoreVertical size={18}/></button>)}</div></section>
          <section className="section-block"><div className="section-head"><div><h2>เพลงที่คุณถูกใจ</h2><p>เพลงโปรดที่บันทึกไว้</p></div><button className="text-link" onClick={()=>setTab('search')}>ดูทั้งหมด <ChevronRight size={15}/></button></div><div className="song-list">{songs.slice(0,3).map((s,i)=><SongRow key={i} song={s} index={i} current={current} playing={playing} liked={liked.includes(i)} onPlay={()=>{setCurrent(i);setPlaying(true)}} onLike={()=>toggleLike(i)} onMore={()=>notify('เพิ่มเพลงลงในคิวแล้ว')}/>)}</div></section>
        </>}

        {tab==='profile' && <>
          <section className="page-heading"><p className="eyebrow">YOUR ACCOUNT</p><h1>โปรไฟล์</h1><p className="muted">จัดการบัญชีและการตั้งค่าของคุณ</p></section>
          <div className="profile-hero"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=85" alt="Profile"/><div><h2>{accountName}</h2><p>{accountEmail || 'Guest account'}</p><span>สมาชิก Pastel Music</span></div><button className="edit-btn" onClick={()=>notify('หน้าแก้ไขโปรไฟล์ยังไม่เปิดใช้งาน')}>แก้ไข</button></div>
          <section className="account-actions-card"><div><b>จัดการบัญชีผู้ใช้</b><small>ออกจากระบบหรือเปลี่ยนไปใช้บัญชีอื่นบนอุปกรณ์นี้</small></div><div className="account-action-buttons"><button className="switch-account-btn" onClick={()=>signOut(true)}><UserRound size={16}/> สลับบัญชี</button><button className="logout-btn" onClick={()=>signOut(false)}><LogOut size={16}/> ออกจากระบบ</button></div></section>
          <div className="stats-grid profile-stats"><Stat icon={<Heart/>} value="128" label="เพลงที่ชอบ" tone="pink"/><Stat icon={<ListMusic/>} value="6" label="เพลย์ลิสต์" tone="purple"/><Stat icon={<Clock3/>} value="42 ชม." label="เวลาที่ฟัง" tone="blue"/><Stat icon={<Headphones/>} value="24" label="ดาวน์โหลด" tone="cyan"/></div>
          <section className="section-block"><div className="section-head"><div><h2>การตั้งค่า</h2><p>ปรับแต่งประสบการณ์การฟังเพลง</p></div></div><div className="settings-list">{[{icon:UserRound,title:'ข้อมูลส่วนตัว',desc:'ชื่อผู้ใช้ อีเมล และบัญชี'},{icon:Bell,title:'การแจ้งเตือน',desc:'จัดการการแจ้งเตือนของคุณ'},{icon:Volume2,title:'คุณภาพเสียง',desc:'ปรับคุณภาพการสตรีมเพลง'},{icon:Download,title:'การดาวน์โหลด',desc:'จัดการเพลงออฟไลน์'},{icon:Settings,title:'ตั้งค่าทั่วไป',desc:'ภาษา ธีม และความเป็นส่วนตัว'}].map(({icon:Icon,title,desc})=><button className="setting-item" key={title} onClick={()=>notify(`เปิด${title}`)}><span className="setting-icon"><Icon size={19}/></span><span><b>{title}</b><small>{desc}</small></span><ChevronRight size={18}/></button>)}</div></section>
        </>}
      </div>
    </section>

    <aside className="right-panel"><div className="now-playing-head"><span>กำลังเล่น</span><button className="icon-button" onClick={()=>setShowQueue(!showQueue)}><ListMusic size={19}/></button></div><div className="now-cover"><img src={songs[current].cover} alt={songs[current].title}/></div><div className="track-title"><div><h2>{songs[current].title}</h2><p>{songs[current].artist}</p></div><button className={`like-button ${liked.includes(current)?'liked':''}`} onClick={()=>toggleLike(current)}><Heart size={21} fill={liked.includes(current)?'currentColor':'none'}/></button></div>
      <div className="progress-wrap"><input type="range" min="0" max="100" value={progress} onChange={e=>setProgress(Number(e.target.value))}/><div className="time-row"><span>01:{String(Math.round(progress*2.5)).padStart(2,'0')}</span><span>{songs[current].duration}</span></div></div>
      <div className="player-controls"><button onClick={()=>notify('สุ่มเพลง')}><Shuffle size={18}/></button><button onClick={()=>changeSong(-1)}><SkipBack size={22} fill="currentColor"/></button><button className="main-play" onClick={()=>setPlaying(!playing)}>{playing?<Pause size={24} fill="currentColor"/>:<Play size={24} fill="currentColor"/>}</button><button onClick={()=>changeSong(1)}><SkipForward size={22} fill="currentColor"/></button><button onClick={()=>notify('เปิดเล่นซ้ำ')}><Repeat size={18}/></button></div>
      <div className="player-tools"><button onClick={()=>setShowQueue(!showQueue)}><ListMusic size={17}/><span>คิวเพลง</span></button><button onClick={()=>notify('เพิ่มลงเพลย์ลิสต์แล้ว')}><Plus size={17}/><span>เพิ่มเพลง</span></button><button onClick={()=>notify('ดาวน์โหลดแล้ว')}><Download size={17}/><span>ดาวน์โหลด</span></button><button onClick={()=>notify('คัดลอกลิงก์เพลงแล้ว')}><Share2 size={17}/><span>แชร์</span></button></div>
      {showQueue?<div className="queue-card"><div className="queue-head"><b>คิวเพลงถัดไป</b><button onClick={()=>setShowQueue(false)}><X size={15}/></button></div>{songs.slice(0,3).map((s,i)=><button className="queue-item" key={i} onClick={()=>{setCurrent(i);setPlaying(true)}}><img src={s.cover} alt=""/><span><b>{s.title}</b><small>{s.artist}</small></span><Play size={14}/></button>)}</div>:<div className="lyrics-card"><div className="lyrics-head"><span><Mic2 size={15}/> เนื้อเพลง</span><ChevronDown size={16}/></div><p>เธอเป็นเหมือนดาว ที่ทำให้ค่ำคืนนี้<br/>ไม่ใช่ช่วงเวลาที่มืดมน<br/>แม้เพียงได้มองฟ้า ก็ยังทำให้ใจ<br/>เหมือนมีความฝันที่ชัดเจน...</p></div>}
      <div className="volume-row"><Volume2 size={17}/><div><span/></div><span>80%</span></div>
    </aside>

    <div className="mobile-player" onClick={()=>setTab('home')}><img src={songs[current].cover} alt=""/><div><b>{songs[current].title}</b><small>{songs[current].artist}</small></div><button onClick={e=>{e.stopPropagation();setPlaying(!playing)}}>{playing?<Pause size={20}/>:<Play size={20}/>}</button><button onClick={e=>{e.stopPropagation();changeSong(1)}}><SkipForward size={20}/></button></div>
    <nav className="mobile-nav">{nav.map(item=>{const Icon=item.icon;return <button key={item.id} className={tab===item.id?'active':''} onClick={()=>setTab(item.id)}><Icon size={20}/><span>{item.label}</span></button>})}</nav>
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </main>;
}

function SongRow({song,index,current,playing,liked,onPlay,onLike,onMore}:{song:Song;index:number;current:number;playing:boolean;liked:boolean;onPlay:()=>void;onLike:()=>void;onMore:()=>void}) {
  return <div className={`song-row ${current===index?'is-current':''}`}><button className="song-cover" onClick={onPlay}><img src={song.cover} alt=""/>{current===index&&playing?<span><Pause size={15}/></span>:<span><Play size={15} fill="currentColor"/></span>}</button><button className="song-info" onClick={onPlay}><b>{song.title}</b><small>{song.artist}</small></button><span className="song-duration">{song.duration}</span><button className={`row-like ${liked?'liked':''}`} onClick={onLike}><Heart size={17} fill={liked?'currentColor':'none'}/></button><button className="more-btn" onClick={onMore}><MoreVertical size={18}/></button></div>;
}
function Stat({icon,value,label,tone}:{icon:React.ReactNode;value:string|number;label:string;tone:string}) { return <div className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><b>{value}</b><small>{label}</small></div>; }
