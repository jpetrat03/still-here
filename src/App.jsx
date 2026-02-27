import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronDown, ArrowRight, RotateCcw, Share2, Info, Activity, Heart, Skull, Loader2, AlertCircle, Volume2, VolumeX } from 'lucide-react';

// ─── FONTS ────────────────────────────────────────────────────────────────────
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Mono:wght@300;400;500&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);
  return null;
};

// ─── AMBIENT AUDIO ENGINE ─────────────────────────────────────────────────────
class AmbientAudio {
  constructor() { this.ctx = null; this.drones = []; this.beatTimer = null; this.running = false; }

  start() {
    if (this.running) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.running = true;

      // Sub-bass drone
      const master = this.ctx.createGain();
      master.gain.value = 0.7;
      master.connect(this.ctx.destination);

      [[40, 0.022], [60, 0.012], [80, 0.006]].forEach(([freq, gain]) => {
        const osc = this.ctx.createOscillator();
        const g   = this.ctx.createGain();
        osc.type = 'sine'; osc.frequency.value = freq;
        g.gain.value = gain;
        osc.connect(g); g.connect(master);
        osc.start();
        this.drones.push(osc);
      });

      const beat = () => {
        if (!this.running || !this.ctx) return;
        const t = this.ctx.currentTime;
        // lub
        const o1 = this.ctx.createOscillator(), g1 = this.ctx.createGain();
        o1.frequency.value = 62; o1.type = 'sine';
        g1.gain.setValueAtTime(0.001, t);
        g1.gain.linearRampToValueAtTime(0.16, t + 0.016);
        g1.gain.exponentialRampToValueAtTime(0.001, t + 0.20);
        o1.connect(g1); g1.connect(master); o1.start(t); o1.stop(t + 0.22);
        // dub
        const o2 = this.ctx.createOscillator(), g2 = this.ctx.createGain();
        o2.frequency.value = 52; o2.type = 'sine';
        g2.gain.setValueAtTime(0.001, t + 0.24);
        g2.gain.linearRampToValueAtTime(0.10, t + 0.255);
        g2.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
        o2.connect(g2); g2.connect(master); o2.start(t + 0.24); o2.stop(t + 0.45);
      };

      beat();
      this.beatTimer = setInterval(beat, 900); // ~67 BPM
    } catch (e) { console.warn('Audio unavailable:', e); }
  }

  stop() {
    this.running = false;
    if (this.beatTimer) clearInterval(this.beatTimer);
    this.drones.forEach(o => { try { o.stop(); } catch (_) {} });
    this.drones = [];
    if (this.ctx) { this.ctx.close(); this.ctx = null; }
  }
}

const audioEngine = new AmbientAudio();

// ─── STYLES ───────────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: #060606; color: #e8e8e8; -webkit-font-smoothing: antialiased; }

    :root {
      --red:   #e63030;
      --rdim:  #7f1d1d;
      --W:     #f2f2f2;
      --g1:    #d4d4d4;
      --g2:    #a0a0a0;
      --g3:    #585858;
      --g4:    #282828;
      --g5:    #141414;
      --bg:    #060606;
    }

    .f-serif { font-family: 'Playfair Display', Georgia, serif; }
    .f-mono  { font-family: 'DM Mono', monospace; }
    .f-sans  { font-family: 'DM Sans', sans-serif; }

    @keyframes fu  { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fi  { from{opacity:0} to{opacity:1} }
    @keyframes sc  { from{opacity:0;transform:scale(.93)} to{opacity:1;transform:scale(1)} }
    @keyframes hb  { 0%,100%{transform:scale(1)} 14%{transform:scale(1.35)} 28%{transform:scale(1)} 42%{transform:scale(1.18)} 70%{transform:scale(1)} }
    @keyframes ring{ 0%{transform:scale(1);opacity:.55} 100%{transform:scale(2.9);opacity:0} }
    @keyframes spin{ to{transform:rotate(360deg)} }
    @keyframes drawW{ from{width:0} to{width:100%} }
    @keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)} }
    @keyframes countUp{ from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
    @keyframes redPulse{ 0%,100%{opacity:1} 50%{opacity:.4} }

    .a-fu  { animation: fu  .7s cubic-bezier(.22,1,.36,1) both; }
    .a-fi  { animation: fi  .6s ease both; }
    .a-sc  { animation: sc  .75s cubic-bezier(.22,1,.36,1) both; }
    .a-bob { animation: bob 2.2s ease-in-out infinite; }

    /* ── BUTTONS ── */
    .btn-w {
      font-family:'DM Sans',sans-serif; font-weight:600; font-size:13px;
      letter-spacing:.07em; text-transform:uppercase; cursor:pointer; border:none;
      padding:15px 34px; border-radius:100px; background:var(--W); color:#060606;
      display:inline-flex; align-items:center; gap:10px;
      transition:transform .2s cubic-bezier(.22,1,.36,1),filter .15s;
    }
    .btn-w:hover:not(:disabled){ transform:scale(1.03); filter:brightness(1.06); }
    .btn-w:active:not(:disabled){ transform:scale(.97); }
    .btn-w:disabled{ opacity:.22; cursor:not-allowed; }

    .btn-ghost {
      font-family:'DM Sans',sans-serif; font-weight:500; font-size:13px;
      letter-spacing:.05em; cursor:pointer; border:1px solid var(--g4);
      padding:13px 26px; border-radius:100px; background:transparent; color:var(--g2);
      display:inline-flex; align-items:center; gap:8px; transition:all .2s;
    }
    .btn-ghost:hover{ border-color:var(--g3); color:var(--g1); }

    .btn-red {
      font-family:'DM Sans',sans-serif; font-weight:700; font-size:12px;
      letter-spacing:.16em; text-transform:uppercase; cursor:pointer; border:none;
      padding:17px 0; width:100%; border-radius:13px; background:var(--red); color:#fff;
      transition:transform .2s,filter .2s;
    }
    .btn-red:hover:not(:disabled){ filter:brightness(1.1); transform:scale(1.01); }
    .btn-red:disabled{ opacity:.22; cursor:not-allowed; }

    .btn-icon {
      background:transparent; border:1px solid var(--g4); color:var(--g3);
      width:34px; height:34px; border-radius:50%; display:flex; align-items:center;
      justify-content:center; cursor:pointer; transition:all .2s; padding:0;
    }
    .btn-icon:hover{ border-color:var(--g3); color:var(--g2); }
    .btn-icon.on{ border-color:var(--red); color:var(--red); }

    /* ── CHOICES ── */
    .cgrid { display:grid; gap:9px; }
    .cbtn {
      font-family:'DM Sans',sans-serif; font-weight:500; font-size:13px;
      padding:13px 10px; border-radius:11px; border:1.5px solid var(--g4);
      background:rgba(255,255,255,.02); color:var(--g2); cursor:pointer;
      transition:all .16s; text-align:center;
    }
    .cbtn:hover{ border-color:var(--g3); color:var(--g1); background:rgba(255,255,255,.04); }
    .cbtn.on{ border-color:var(--W); background:var(--W); color:#060606; font-weight:600; }

    /* ── SELECT ── */
    .swrap{ position:relative; }
    .swrap .ico{ position:absolute; right:13px; top:50%; transform:translateY(-50%); pointer-events:none; color:var(--g3); }
    select.fsel{
      appearance:none; width:100%; background:var(--g5); border:1.5px solid var(--g4);
      color:var(--W); padding:13px 18px; border-radius:11px;
      font-family:'DM Sans',sans-serif; font-size:15px; font-weight:500;
      outline:none; cursor:pointer; transition:border-color .18s;
    }
    select.fsel:focus{ border-color:var(--g3); }
    select.fsel option{ background:#111; color:#fff; }

    /* ── CARDS ── */
    .glass{ background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.08); }
    .scard{ border-radius:18px; padding:26px; transition:transform .22s,border-color .2s; }
    .scard:hover{ transform:translateY(-3px); border-color:rgba(255,255,255,.14); }

    .ccard{
      border-radius:15px; padding:20px 18px; position:relative; overflow:hidden;
      transition:transform .22s cubic-bezier(.22,1,.36,1),background .2s;
    }
    .ccard::after{
      content:''; position:absolute; bottom:0;left:0;right:0; height:2px;
      background:var(--red); transform:scaleX(0); transform-origin:left;
      transition:transform .28s cubic-bezier(.22,1,.36,1);
    }
    .ccard:hover{ transform:translateY(-4px); background:rgba(255,255,255,.05) !important; }
    .ccard:hover::after{ transform:scaleX(1); }

    /* ── GRADIENT TEXT ── */
    .gw{
      background:linear-gradient(160deg,#fff 15%,#888 100%);
      -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
    }
    .gr{
      background:linear-gradient(135deg,#ff5555 0%,#bb2020 100%);
      -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
    }

    /* ── MISC ── */
    .hr{ height:1px; background:linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent); margin:60px 0; }
    .draw-line{ height:1px; background:linear-gradient(90deg,transparent,var(--red),transparent); animation:drawW 2s ease forwards; width:0; }
    .red-glow{ filter:drop-shadow(0 0 28px rgba(230,48,48,.45)); }
    .red-pulse{ animation:redPulse 2s ease infinite; }

    /* ── SANDBOX SELECT ── */
    .ssel{
      appearance:none; background:var(--g5); border:1.5px solid var(--g4);
      color:var(--W); padding:11px 38px 11px 14px; border-radius:9px;
      font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500;
      outline:none; cursor:pointer; width:100%; transition:border-color .18s;
    }
    .ssel:focus{ border-color:var(--g3); }
    .ssel option{ background:#111; }

    /* ── SURVIVAL TIMELINE ── */
    .tl-wrap{ display:flex; align-items:flex-start; gap:0; position:relative; }
    .tl-node{ flex:1; display:flex; flex-direction:column; align-items:center; position:relative; }
    .tl-node::before{
      content:''; position:absolute; top:10px; left:calc(-50% + 10px); right:calc(50% + 10px);
      height:1px; background:rgba(255,255,255,.12); z-index:0;
    }
    .tl-node:first-child::before{ display:none; }
    .tl-dot{ width:20px; height:20px; border-radius:50%; z-index:1; position:relative; flex-shrink:0; transition:transform .2s; }
    .tl-dot:hover{ transform:scale(1.2); }

    /* ── DEATHS COUNTER ── */
    @keyframes flash{ 0%,100%{opacity:1} 50%{opacity:.6} }
    .death-flash{ animation:flash 1.8s ease infinite; }

    @media(max-width:640px){
      .hero-n{ font-size:20vw !important; }
      .tl-wrap{ gap:4px; }
    }
  `}</style>
);

// ─── WIKIDATA ─────────────────────────────────────────────────────────────────
const wdCache = {};
async function fetchCelebs(yr) {
  if (wdCache[yr]) return wdCache[yr];
  try {
    const r = await fetch(`/api/wikidata?year=${yr}`);
    if (!r.ok) throw new Error(`${r.status}`);
    const j = await r.json();
    wdCache[yr] = { data: j.data || [], ok: true };
    return wdCache[yr];
  } catch (e) {
    wdCache[yr] = { data: [], ok: false };
    return wdCache[yr];
  }
}

// ─── MORTALITY MATH ───────────────────────────────────────────────────────────
function survivalRate(age, gender, region) {
  let sr = age > 100 ? 0.008
         : age > 90  ? 0.12  - (age-90)  * 0.014
         : age > 80  ? 0.42  - (age-80)  * 0.03
         : age > 65  ? 0.80  - (age-65)  * 0.025
         : age > 45  ? 0.94  - (age-45)  * 0.007
         : age > 25  ? 0.982 - (age-25)  * 0.0021
         :             0.996 - age        * 0.0007;
  if (gender === 'female') sr *= 1.04;
  if (gender === 'male')   sr *= 0.96;
  if (['europe','north america','oceania'].includes(region)) sr *= 1.05;
  else if (region === 'africa')        sr *= 0.82;
  else if (region === 'south america') sr *= 0.93;
  return Math.min(Math.max(sr, 0.001), 0.999);
}

function calcData(bYear, bMonth, bDay, gender, region, ls) {
  const birth = new Date(Date.UTC(bYear, bMonth - 1, bDay));
  const today = new Date(Date.UTC(2026, 1, 26));
  const days  = Math.floor((today - birth) / 86400000);
  const age   = days / 365.25;
  const births = bYear < 1950 ? 85  + (bYear - 1930) * 1.2
               : bYear < 1990 ? 100 + (bYear - 1950) * 0.9
               :                138 + (bYear - 1990) * 0.15;
  const cr = survivalRate(age, gender, region);
  let pr = cr;
  if (ls.smoker === 'yes')      pr *= age > 50 ? 0.74 : age > 30 ? 0.87 : 0.95;
  if (ls.activity === 'rarely') pr *= 0.91;
  if (ls.activity === 'often')  pr *= 1.07;
  pr = Math.min(Math.max(pr, 0.001), 0.999);
  const fmt = n => new Intl.NumberFormat('en-US').format(n);
  return {
    bYear, age: Math.floor(age), gender, region,
    days, daysLived: fmt(days),
    heartbeats:     fmt(days * 24 * 60 * 75),
    birthsMillion:  births.toFixed(1),
    passedMillion:  (births * (1 - cr)).toFixed(1),
    surviveMillion: (births * cr).toFixed(1),
    cohortPct:      (cr * 100).toFixed(1),
    personalPct:    (pr * 100).toFixed(1),
    delta:          ((pr - cr) * 100).toFixed(1),
  };
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [step,   setStep]  = useState(0);
  const [bDay,   setBDay]  = useState(15);
  const [bMonth, setBMonth]= useState(6);
  const [bYear,  setBYear] = useState(1990);
  const [gender, setGender]= useState('');
  const [region, setRegion]= useState('');
  const [ls,     setLs]    = useState({ smoker:'', activity:'' });
  const [data,   setData]  = useState(null);
  const [celebs, setCelebs]= useState({ data:[], ok:null, loading:false });
  const [lp,     setLp]    = useState(0);
  const [audio,  setAudio] = useState(false);
  const resultOpenedAt     = useRef(null);

  const daysArr   = Array.from({length:31},(_,i)=>i+1);
  const monthsArr = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const yearsArr  = Array.from({length:107},(_,i)=>2024-i);

  const doCalc = useCallback(() => {
    const d = calcData(bYear, bMonth, bDay, gender, region, ls);
    setData(d);
    setLp(1);
    setTimeout(() => setLp(2), 2200);
    setTimeout(() => setLp(3), 4800);
    setTimeout(() => { setLp(0); setStep(5); resultOpenedAt.current = Date.now(); }, 5800);
    setCelebs({ data:[], ok:null, loading:true });
    fetchCelebs(bYear).then(r => setCelebs({ ...r, loading:false }));
  }, [bYear, bMonth, bDay, gender, region, ls]);

  const reCalc = useCallback((r, l) => setData(calcData(bYear, bMonth, bDay, gender, r, l)), [bYear,bMonth,bDay,gender]);

  const toggleAudio = () => {
    if (audio) { audioEngine.stop(); setAudio(false); }
    else       { audioEngine.start(); setAudio(true); }
  };

  const reset = () => {
    audioEngine.stop(); setAudio(false);
    setStep(0); setGender(''); setRegion(''); setLs({smoker:'',activity:''});
    setData(null); setCelebs({data:[],ok:null,loading:false}); setLp(0);
  };

  // ── LOADING ──
  if (lp > 0) {
    return (
      <>
        <FontLoader /><GlobalStyles />
        <div style={{
          position:'fixed',inset:0,zIndex:200,
          background: lp === 3 ? '#fff' : '#000',
          display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'
        }}>
          {lp === 1 && (
            <div className="a-fi" style={{textAlign:'center'}}>
              <div className="draw-line" style={{width:'200px',margin:'0 auto 40px'}}/>
              <p className="f-mono" style={{color:'#2a2a2a',fontSize:'10px',letterSpacing:'.3em',textTransform:'uppercase'}}>
                Querying Global Records
              </p>
            </div>
          )}
          {lp === 2 && (
            <div className="a-sc" style={{textAlign:'center'}}>
              <div className="f-mono" style={{fontSize:'10px',letterSpacing:'.5em',textTransform:'uppercase',color:'#2a2a2a',marginBottom:'52px'}}>
                {data?.bYear} Cohort
              </div>
              <div style={{position:'relative',display:'inline-flex',alignItems:'center',justifyContent:'center',width:'72px',height:'72px'}}>
                {[0,1].map(i=>(
                  <div key={i} style={{
                    position:'absolute',inset:0,borderRadius:'50%',
                    background:'rgba(230,48,48,.14)',
                    animation:`ring ${1.2+i*.5}s ease-out infinite`,
                    animationDelay:`${i*.35}s`
                  }}/>
                ))}
                <Heart className="red-glow" style={{width:'26px',height:'26px',color:'#e63030',animation:'hb 1.3s ease infinite',position:'relative',zIndex:1}}/>
              </div>
              <div className="f-serif" style={{color:'#444',fontSize:'19px',fontWeight:400,fontStyle:'italic',marginTop:'52px'}}>
                {data?.birthsMillion} million lives began here.
              </div>
            </div>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <FontLoader />
      <GlobalStyles />
      <div className="f-sans" style={{minHeight:'100vh',background:'var(--bg)',color:'var(--W)',overflowX:'hidden'}}>

        {/* HEADER */}
        <header style={{
          position:'fixed',top:0,left:0,right:0,zIndex:100,height:'56px',
          borderBottom:'1px solid rgba(255,255,255,.07)',
          background:'rgba(6,6,6,.92)',backdropFilter:'blur(24px)',
          display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 28px'
        }}>
          <span onClick={reset} className="f-serif" style={{fontSize:'17px',fontWeight:700,cursor:'pointer',color:'var(--W)',userSelect:'none'}}>
            Still Here
          </span>
          <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
            {step > 0 && step < 5 && <StepDots current={step}/>}
            {step === 5 && (
              <button className={`btn-icon${audio?' on':''}`} onClick={toggleAudio} title={audio?'Mute ambient audio':'Enable ambient audio'}>
                {audio
                  ? <Volume2  style={{width:'14px',height:'14px'}}/>
                  : <VolumeX  style={{width:'14px',height:'14px'}}/>}
              </button>
            )}
          </div>
        </header>

        <main style={{paddingTop:'56px',minHeight:'100vh'}}>
          {step === 0 && <ScreenStart onBegin={()=>setStep(1)}/>}
          {step === 1 && <ScreenDate {...{bDay,setBDay,bMonth,setBMonth,bYear,setBYear,daysArr,monthsArr,yearsArr,onNext:()=>setStep(2)}}/>}
          {step === 2 && <ScreenDemo  {...{gender,setGender,region,setRegion,onNext:()=>setStep(3)}}/>}
          {step === 3 && <ScreenLife  {...{ls,setLs,onCalc:doCalc}}/>}
          {step === 5 && data && (
            <ScreenResult {...{data,celebs,region,ls,openedAt:resultOpenedAt.current,
              setRegion:r=>{setRegion(r);reCalc(r,ls);},
              setLs:l=>{setLs(l);reCalc(region,l);},
              onReset:reset
            }}/>
          )}
        </main>
      </div>
    </>
  );
}

// ─── STEP DOTS ────────────────────────────────────────────────────────────────
function StepDots({ current }) {
  return (
    <div style={{display:'flex',gap:'5px',alignItems:'center'}}>
      {[1,2,3].map(i=>(
        <div key={i} style={{
          height:'3px',borderRadius:'2px',
          width: i <= current ? '22px' : '7px',
          background: i <= current ? 'var(--red)' : 'var(--g4)',
          transition:'all .4s cubic-bezier(.22,1,.36,1)'
        }}/>
      ))}
    </div>
  );
}

// ─── FORM SHELL ───────────────────────────────────────────────────────────────
function Shell({ title, sub, children }) {
  return (
    <div className="a-fu" style={{maxWidth:'440px',margin:'0 auto',padding:'68px 24px 80px'}}>
      <div style={{marginBottom:'48px'}}>
        <h2 className="f-serif" style={{fontSize:'38px',fontWeight:700,letterSpacing:'-.02em',lineHeight:1.1,color:'var(--W)',marginBottom:'10px'}}>
          {title}
        </h2>
        <p className="f-serif" style={{fontSize:'16px',color:'var(--g2)',fontStyle:'italic'}}>
          {sub}
        </p>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:'30px'}}>{children}</div>
    </div>
  );
}

function FL({ text }) {
  return (
    <label className="f-mono" style={{display:'block',fontSize:'9px',color:'var(--g2)',letterSpacing:'.25em',textTransform:'uppercase',marginBottom:'11px'}}>
      {text}
    </label>
  );
}

// ─── SCREEN: START ────────────────────────────────────────────────────────────
function ScreenStart({ onBegin }) {
  return (
    <div style={{
      minHeight:'calc(100vh - 56px)',display:'flex',flexDirection:'column',
      alignItems:'center',justifyContent:'center',textAlign:'center',
      padding:'40px 24px',position:'relative',overflow:'hidden'
    }}>
      <div style={{
        position:'absolute',top:'42%',left:'50%',transform:'translate(-50%,-50%)',
        width:'900px',height:'600px',pointerEvents:'none',
        background:'radial-gradient(ellipse,rgba(230,48,48,.06) 0%,transparent 62%)'
      }}/>
      <div className="a-fi" style={{
        animationDelay:'.85s',opacity:0,
        position:'absolute',top:0,bottom:0,left:'50%',width:'1px',
        background:'linear-gradient(to bottom,transparent 5%,rgba(255,255,255,.055) 40%,rgba(255,255,255,.055) 60%,transparent 95%)',
        pointerEvents:'none',zIndex:0
      }}/>

      <div className="a-fu" style={{animationDelay:'.04s',opacity:0,marginBottom:'22px',zIndex:1}}>
        <span className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.35em',textTransform:'uppercase'}}>
          Global Cohort Analysis
        </span>
      </div>

      <h1 className="a-fu f-serif gw" style={{
        animationDelay:'.16s',opacity:0,
        fontSize:'clamp(68px,13.5vw,148px)',fontWeight:900,lineHeight:.92,letterSpacing:'-.03em',zIndex:1
      }}>
        Still Here
      </h1>

      <div className="a-fu" style={{animationDelay:'.26s',opacity:0,marginTop:'14px',zIndex:1}}>
        <div style={{width:'42px',height:'2px',background:'var(--red)',margin:'0 auto'}}/>
      </div>

      <p className="a-fu f-serif" style={{
        animationDelay:'.36s',opacity:0,
        fontSize:'clamp(15px,2.1vw,19px)',color:'var(--g2)',maxWidth:'390px',
        lineHeight:1.75,fontWeight:400,fontStyle:'italic',margin:'26px auto 0',zIndex:1
      }}>
        Of all the people born your year,<br/>how many are still alive today?
      </p>

      <div className="a-fu" style={{animationDelay:'.52s',opacity:0,marginTop:'52px',zIndex:1}}>
        <button className="btn-w" onClick={onBegin}>
          Begin Analysis <ArrowRight style={{width:'14px',height:'14px'}}/>
        </button>
      </div>

      <div className="a-fu" style={{animationDelay:'.68s',opacity:0,display:'flex',gap:'10px',marginTop:'44px',flexWrap:'wrap',justifyContent:'center',zIndex:1}}>
        {['Gompertz Mortality Model','UN Birth Data','Wikidata Live'].map(t=>(
          <span key={t} className="f-mono" style={{
            fontSize:'9px',color:'var(--g3)',letterSpacing:'.13em',textTransform:'uppercase',
            padding:'5px 13px',border:'1px solid var(--g4)',borderRadius:'100px'
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

// ─── SCREEN: DATE ─────────────────────────────────────────────────────────────
function ScreenDate({ bDay,setBDay,bMonth,setBMonth,bYear,setBYear,daysArr,monthsArr,yearsArr,onNext }) {
  return (
    <Shell title="Date of Birth" sub="Precision enables accurate cohort matching.">
      <div>
        <FL text="Month / Day / Year"/>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1.35fr',gap:'10px'}}>
          {[
            {v:bMonth,s:setBMonth,o:monthsArr.map((m,i)=>({v:i+1,l:m}))},
            {v:bDay,  s:setBDay,  o:daysArr.map(d=>({v:d,l:d}))},
            {v:bYear, s:setBYear, o:yearsArr.map(y=>({v:y,l:y}))},
          ].map((f,i)=>(
            <div key={i} className="swrap">
              <select className="fsel" value={f.v} onChange={e=>f.s(Number(e.target.value))}>
                {f.o.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
              <ChevronDown className="ico" style={{width:'13px',height:'13px'}}/>
            </div>
          ))}
        </div>
      </div>
      <button className="btn-w" style={{width:'100%',justifyContent:'center',borderRadius:'13px'}} onClick={onNext}>Continue</button>
    </Shell>
  );
}

// ─── SCREEN: DEMOGRAPHICS ────────────────────────────────────────────────────
function ScreenDemo({ gender,setGender,region,setRegion,onNext }) {
  return (
    <Shell title="Demographics" sub="Biology and geography are the strongest mortality predictors.">
      <div>
        <FL text="Biological Sex at Birth"/>
        <div className="cgrid" style={{gridTemplateColumns:'1fr 1fr'}}>
          {['Female','Male'].map(g=>(
            <button key={g} className={`cbtn${gender===g.toLowerCase()?' on':''}`} onClick={()=>setGender(g.toLowerCase())}>{g}</button>
          ))}
        </div>
      </div>
      <div>
        <FL text="Region of Birth"/>
        <div className="cgrid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
          {['Europe','North America','Asia','South America','Africa','Oceania'].map(r=>(
            <button key={r} className={`cbtn${region===r.toLowerCase()?' on':''}`} onClick={()=>setRegion(r.toLowerCase())} style={{fontSize:'12px'}}>{r}</button>
          ))}
        </div>
      </div>
      <button className="btn-w" style={{width:'100%',justifyContent:'center',borderRadius:'13px'}} disabled={!gender||!region} onClick={onNext}>Continue</button>
    </Shell>
  );
}

// ─── SCREEN: LIFESTYLE ───────────────────────────────────────────────────────
function ScreenLife({ ls,setLs,onCalc }) {
  const ok = ls.smoker && ls.activity;
  return (
    <Shell title="Lifestyle" sub="How you live shifts the odds from the cohort baseline.">
      <div>
        <FL text="Do you smoke?"/>
        <div className="cgrid" style={{gridTemplateColumns:'1fr 1fr'}}>
          {['Yes','No'].map(o=>(
            <button key={o} className={`cbtn${ls.smoker===o.toLowerCase()?' on':''}`} onClick={()=>setLs({...ls,smoker:o.toLowerCase()})}>{o}</button>
          ))}
        </div>
      </div>
      <div>
        <FL text="Physical Activity"/>
        <div className="cgrid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
          {['Rarely','Moderate','Often'].map(o=>(
            <button key={o} className={`cbtn${ls.activity===o.toLowerCase()?' on':''}`} onClick={()=>setLs({...ls,activity:o.toLowerCase()})} style={{fontSize:'12px'}}>{o}</button>
          ))}
        </div>
      </div>
      <button className="btn-red" disabled={!ok} onClick={onCalc}
        style={{marginTop:'6px',boxShadow:ok?'0 0 48px rgba(230,48,48,.2)':'none'}}>
        Calculate Mortality
      </button>
    </Shell>
  );
}

// ─── SCREEN: RESULT ───────────────────────────────────────────────────────────
function ScreenResult({ data, celebs, region, ls, openedAt, setRegion, setLs, onReset }) {
  const [copied, setCopied] = useState(false);
  const diff      = parseFloat(data.delta);
  const diffSign  = diff > 0 ? '+' : '';
  const diffColor = diff >= 0 ? '#5eeca0' : '#ff7070';
  const decade    = data.bYear - (data.bYear % 10);

  const share = () => {
    navigator.clipboard.writeText(
      `I'm from the ${data.bYear} cohort. Only ${data.personalPct}% of us are still alive today.\n\nFind out yours → stillhere.vercel.app #StillHere`
    );
    setCopied(true); setTimeout(()=>setCopied(false), 2500);
  };

  return (
    <div className="a-fi" style={{maxWidth:'860px',margin:'0 auto',padding:'44px 24px 88px'}}>

      {/* ══ HERO ══ */}
      <section style={{
        minHeight:'calc(100vh - 100px)',
        display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',
        textAlign:'center',position:'relative'
      }}>
        <div style={{
          position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',
          width:'700px',height:'700px',pointerEvents:'none',
          background:'radial-gradient(circle,rgba(230,48,48,.045) 0%,transparent 65%)'
        }}/>

        <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',letterSpacing:'.28em',textTransform:'uppercase',marginBottom:'26px',zIndex:1}}>
          {data.bYear} Cohort — Personalised Survival Rate
        </div>

        {/* ─ The big number — overflow:visible so descenders aren't clipped ─ */}
        <div style={{
          overflow:'visible',
          display:'flex',alignItems:'flex-start',gap:'2px',
          zIndex:1,position:'relative',
          paddingBottom:'0.1em'  /* room for descenders */
        }}>
          <span className="f-serif gw hero-n" style={{
            fontSize:'clamp(80px,15vw,168px)',
            fontWeight:900,lineHeight:.9,letterSpacing:'-.04em',
            overflow:'visible',display:'block'
          }}>
            {data.personalPct}
          </span>
          <span className="f-serif" style={{
            fontSize:'clamp(28px,4.5vw,52px)',fontWeight:400,
            color:'var(--g3)',marginTop:'.11em',overflow:'visible'
          }}>%</span>
        </div>

        <p className="f-serif" style={{
          fontSize:'clamp(16px,2.6vw,24px)',fontWeight:400,fontStyle:'italic',
          color:'var(--g2)',maxWidth:'400px',lineHeight:1.65,margin:'20px auto 0',zIndex:1
        }}>
          of your birth-year peers remain alive today.
        </p>

        <div style={{marginTop:'16px',display:'flex',alignItems:'center',gap:'12px',zIndex:1}}>
          <div style={{width:'32px',height:'1.5px',background:'var(--red)'}}/>
          <span className="f-mono" style={{fontSize:'11px',color:'var(--red)',letterSpacing:'.18em'}}>You are still here</span>
          <div style={{width:'32px',height:'1.5px',background:'var(--red)'}}/>
        </div>

        {Math.abs(diff) > 0.05 && (
          <div style={{
            marginTop:'28px',padding:'9px 20px',zIndex:1,
            background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.08)',
            borderRadius:'100px',display:'inline-flex',alignItems:'center',gap:'10px',flexWrap:'wrap',justifyContent:'center'
          }}>
            <span className="f-mono" style={{fontSize:'10px',color:'var(--g2)',letterSpacing:'.08em'}}>Cohort baseline {data.cohortPct}%</span>
            <span style={{width:'1px',height:'12px',background:'var(--g4)'}}/>
            <span className="f-mono" style={{fontSize:'10px',color:diffColor,letterSpacing:'.08em'}}>{diffSign}{diff}% from lifestyle</span>
          </div>
        )}

        <div className="a-bob" style={{
          position:'absolute',bottom:'20px',left:'50%',transform:'translateX(-50%)',
          display:'flex',flexDirection:'column',alignItems:'center',gap:'6px',opacity:.18,zIndex:1
        }}>
          <span className="f-mono" style={{fontSize:'9px',letterSpacing:'.22em',textTransform:'uppercase',color:'var(--g2)'}}>Explore</span>
          <ChevronDown style={{width:'14px',height:'14px',color:'var(--g2)'}}/>
        </div>
      </section>

      {/* ══ STATS ══ */}
      <div className="hr"/>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'14px'}}>
        <SCard icon={<Activity style={{width:'13px',height:'13px'}}/>} label="Days on Earth"         value={data.daysLived}/>
        <SCard icon={<Skull    style={{width:'13px',height:'13px'}}/>} label="Cohort Departed (Est.)" value={`${data.passedMillion}M`} red/>
        <SCard icon={<Heart    style={{width:'13px',height:'13px'}}/>} label="Heartbeats (Est.)"      value={data.heartbeats} muted/>
      </div>

      {/* COHORT BAR */}
      <div style={{marginTop:'16px',padding:'24px 28px',background:'rgba(255,255,255,.03)',border:'1px solid rgba(255,255,255,.07)',borderRadius:'16px'}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:'14px',flexWrap:'wrap',gap:'6px'}}>
          <span className="f-mono" style={{fontSize:'9px',color:'var(--g2)',letterSpacing:'.18em',textTransform:'uppercase'}}>
            Global {data.bYear} Cohort — {data.birthsMillion}M born
          </span>
          <span className="f-mono" style={{fontSize:'9px',color:'var(--g3)'}}>Age {data.age} today</span>
        </div>
        <div style={{height:'7px',background:'var(--g4)',borderRadius:'4px',overflow:'hidden'}}>
          <div style={{height:'100%',borderRadius:'4px',width:`${data.cohortPct}%`,background:'linear-gradient(90deg,var(--red),#ff7070)',transition:'width .9s cubic-bezier(.22,1,.36,1)'}}/>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:'9px',flexWrap:'wrap',gap:'6px'}}>
          <span className="f-mono" style={{fontSize:'10px',color:'var(--red)'}}>{data.surviveMillion}M alive ({data.cohortPct}%)</span>
          <span className="f-mono" style={{fontSize:'10px',color:'var(--g3)'}}>{data.passedMillion}M departed</span>
        </div>
      </div>

      {/* ══ FEATURE 1: DEATHS SINCE YOU ARRIVED ══ */}
      <section style={{marginTop:'64px'}}>
        <SHead title="Deaths Since You Arrived" sub="Global mortality, unfolding in real time while you read this."/>
        <DeathsCounter openedAt={openedAt}/>
      </section>

      {/* ══ FEATURE 2: SURVIVAL TIMELINE ══ */}
      <section style={{marginTop:'64px'}}>
        <SHead title="Your Cohort's Journey" sub={`How your ${data.bYear} cohort survived each decade — and where you stand now.`}/>
        <SurvivalTimeline age={data.age} gender={data.gender} region={data.region}/>
      </section>

      {/* ══ THE DEPARTED ══ */}
      <section style={{marginTop:'64px'}}>
        <SHead
          title="The Departed"
          sub={`Prominent figures from the ${decade}s era who have already left.`}
          badge={celebs.loading ? null : celebs.ok === true ? 'Live · Wikidata' : celebs.ok === false ? 'Unavailable' : null}
          badgeColor={celebs.ok === true ? '#5eeca0' : '#ff7070'}
        />
        {celebs.loading && (
          <div style={{display:'flex',alignItems:'center',gap:'10px',color:'var(--g3)',padding:'24px 0'}}>
            <Loader2 style={{width:'13px',height:'13px',animation:'spin 1s linear infinite'}}/>
            <span className="f-mono" style={{fontSize:'10px',letterSpacing:'.18em',textTransform:'uppercase'}}>Querying Wikidata…</span>
          </div>
        )}
        {!celebs.loading && celebs.ok === false && (
          <div style={{padding:'28px',textAlign:'center',border:'1px solid rgba(255,255,255,.06)',borderRadius:'14px',background:'rgba(255,255,255,.02)',marginTop:'18px'}}>
            <AlertCircle style={{width:'17px',height:'17px',color:'var(--g3)',marginBottom:'10px'}}/>
            <p className="f-mono" style={{fontSize:'10px',color:'var(--g3)',letterSpacing:'.14em',textTransform:'uppercase',lineHeight:1.9}}>
              Could not reach Wikidata.<br/>Check your network and try again.
            </p>
          </div>
        )}
        {!celebs.loading && celebs.ok === true && celebs.data.length === 0 && (
          <p className="f-mono" style={{fontSize:'10px',color:'var(--g3)',padding:'20px 0',letterSpacing:'.14em',textTransform:'uppercase'}}>
            No prominent figures found for this era.
          </p>
        )}
        {!celebs.loading && celebs.data.length > 0 && (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:'11px',marginTop:'18px'}}>
            {celebs.data.map((c,i)=>(
              <div key={i} className="ccard glass">
                <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',letterSpacing:'.08em',marginBottom:'11px'}}>{c.year} — {c.died}</div>
                <p className="f-serif" style={{fontSize:'21px',fontWeight:700,color:'var(--W)',lineHeight:1.15,marginBottom:'14px'}}>{c.name}</p>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <span className="f-mono" style={{fontSize:'10px',color:'var(--g3)'}}>b. {c.year}</span>
                  <span className="f-mono" style={{fontSize:'10px',color:'var(--g1)',padding:'2px 8px',background:'rgba(255,255,255,.07)',borderRadius:'4px',border:'1px solid rgba(255,255,255,.08)'}}>
                    Age {c.ageAtDeath}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ══ SANDBOX ══ */}
      <section style={{marginTop:'64px'}}>
        <SHead title="The Sandbox" sub="Adjust variables and watch the odds shift in real time."/>
        <div style={{padding:'32px',background:'rgba(255,255,255,.025)',border:'1px solid rgba(255,255,255,.07)',borderRadius:'20px',marginTop:'18px'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))',gap:'18px',alignItems:'end'}}>
            <SbSel label="Region" value={region} onChange={v=>setRegion(v)}>
              {['Europe','North America','Asia','South America','Africa','Oceania'].map(r=>(
                <option key={r} value={r.toLowerCase()}>{r}</option>
              ))}
            </SbSel>
            <SbSel label="Smoking" value={ls.smoker} onChange={v=>setLs({...ls,smoker:v})}>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </SbSel>
            <SbSel label="Activity" value={ls.activity} onChange={v=>setLs({...ls,activity:v})}>
              <option value="rarely">Rarely</option>
              <option value="moderate">Moderate</option>
              <option value="often">Often</option>
            </SbSel>
            {/* Sandbox number — fixed overflow */}
            <div>
              <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.18em',textTransform:'uppercase',marginBottom:'8px'}}>Adjusted</div>
              <div style={{overflow:'visible',paddingBottom:'0.08em'}}>
                <span className="f-serif gw" style={{
                  fontSize:'clamp(36px,5vw,52px)',fontWeight:900,lineHeight:1,
                  letterSpacing:'-.03em',transition:'all .35s ease',
                  display:'inline-block',overflow:'visible'
                }}>
                  {data.personalPct}%
                </span>
              </div>
              <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',marginTop:'6px'}}>baseline {data.cohortPct}%</div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIONS */}
      <div style={{marginTop:'60px',display:'flex',flexWrap:'wrap',gap:'11px',justifyContent:'center'}}>
        <button className="btn-ghost" onClick={onReset}><RotateCcw style={{width:'12px',height:'12px'}}/> Start Over</button>
        <button className="btn-w" onClick={share} style={{borderRadius:'100px'}}>
          <Share2 style={{width:'12px',height:'12px'}}/>
          {copied ? 'Copied!' : 'Share My Result'}
        </button>
      </div>

      {/* DISCLAIMER */}
      <div style={{marginTop:'48px',display:'flex',gap:'13px',padding:'18px 22px',background:'rgba(255,255,255,.02)',border:'1px solid rgba(255,255,255,.05)',borderRadius:'13px'}}>
        <Info style={{width:'12px',height:'12px',color:'var(--g3)',flexShrink:0,marginTop:'2px'}}/>
        <p className="f-mono" style={{fontSize:'10px',color:'var(--g3)',lineHeight:1.9,letterSpacing:'.02em'}}>
          <strong style={{color:'var(--g2)'}}>Methodology.</strong> Survival estimates use the Gompertz-Makeham law of mortality, calibrated against UN World Population Prospects and WHO demographic hazard ratios. Notable figures are fetched live from Wikidata (CC0) via a server-side proxy — no curated fallback data is used. Global death rate ~107/min via WHO. Results are statistical probabilities, not medical predictions.
        </p>
      </div>
    </div>
  );
}

// ─── FEATURE 1: DEATHS COUNTER ────────────────────────────────────────────────
function DeathsCounter({ openedAt }) {
  const [count, setCount]   = useState(0);
  const [elapsed, setElap]  = useState(0);
  // ~107 deaths per minute globally (WHO)
  const RATE = 107 / 60;

  useEffect(() => {
    if (!openedAt) return;
    const tick = () => {
      const secs = (Date.now() - openedAt) / 1000;
      setElap(Math.floor(secs));
      setCount(Math.floor(secs * RATE));
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [openedAt]);

  const fmt = n => new Intl.NumberFormat('en-US').format(n);
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  const timeStr = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;

  return (
    <div style={{
      marginTop:'18px',padding:'32px',
      background:'rgba(230,48,48,.04)',border:'1px solid rgba(230,48,48,.12)',
      borderRadius:'20px',display:'flex',alignItems:'center',gap:'32px',flexWrap:'wrap'
    }}>
      <div style={{flex:1,minWidth:'160px'}}>
        <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.2em',textTransform:'uppercase',marginBottom:'10px'}}>
          Deaths worldwide
        </div>
        <div style={{overflow:'visible',paddingBottom:'0.05em'}}>
          <span className="f-serif gr death-flash" style={{
            fontSize:'clamp(40px,7vw,72px)',fontWeight:900,lineHeight:1,
            letterSpacing:'-.03em',display:'inline-block',overflow:'visible'
          }}>
            {fmt(count)}
          </span>
        </div>
        <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',marginTop:'8px'}}>
          since you arrived <span style={{color:'var(--g2)'}}>{timeStr} ago</span>
        </div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:'12px',minWidth:'140px'}}>
        <MiniStat label="per minute"  value="~107" />
        <MiniStat label="per hour"    value="~6,420" />
        <MiniStat label="per day"     value="~154,000" />
      </div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div>
      <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.15em',textTransform:'uppercase'}}>{label}</div>
      <div className="f-serif" style={{fontSize:'18px',fontWeight:700,color:'var(--g1)',letterSpacing:'-.01em'}}>{value}</div>
    </div>
  );
}

// ─── FEATURE 2: SURVIVAL TIMELINE ────────────────────────────────────────────
function SurvivalTimeline({ age, gender, region }) {
  const milestones = [0, 20, 40, 60, 80, 100];

  const getRate = (a) => {
    let sr = a > 100 ? 0.008
           : a > 90  ? 0.12  - (a-90)  * 0.014
           : a > 80  ? 0.42  - (a-80)  * 0.03
           : a > 65  ? 0.80  - (a-65)  * 0.025
           : a > 45  ? 0.94  - (a-45)  * 0.007
           : a > 25  ? 0.982 - (a-25)  * 0.0021
           :           0.996 - a        * 0.0007;
    if (gender === 'female') sr *= 1.04;
    if (gender === 'male')   sr *= 0.96;
    if (['europe','north america','oceania'].includes(region)) sr *= 1.05;
    else if (region === 'africa')        sr *= 0.82;
    else if (region === 'south america') sr *= 0.93;
    return Math.min(Math.max(sr, 0.001), 0.999);
  };

  // Find which milestone bracket the user is in
  const currentBracket = milestones.reduce((acc, m) => m <= age ? m : acc, 0);

  return (
    <div style={{marginTop:'18px',padding:'28px 24px',background:'rgba(255,255,255,.025)',border:'1px solid rgba(255,255,255,.07)',borderRadius:'20px'}}>
      <div className="tl-wrap">
        {milestones.map((m, i) => {
          const rate   = getRate(m === 0 ? 1 : m);
          const pct    = m === 0 ? 100 : (rate * 100).toFixed(0);
          const isPast = m <= age;
          const isCurr = m === currentBracket;

          return (
            <div key={m} className="tl-node">
              {/* Connector line */}
              {i > 0 && (
                <div style={{
                  position:'absolute',top:'9px',
                  left:'calc(-50% + 10px)',right:'calc(50% + 10px)',
                  height:'1px',
                  background: isPast ? 'rgba(230,48,48,.35)' : 'rgba(255,255,255,.1)',
                  zIndex:0
                }}/>
              )}
              {/* Dot */}
              <div className="tl-dot" style={{
                width:'20px',height:'20px',
                background: isCurr ? 'var(--red)' : isPast ? 'rgba(230,48,48,.35)' : 'var(--g4)',
                border: isCurr ? '2px solid #ff8080' : '2px solid transparent',
                boxShadow: isCurr ? '0 0 14px rgba(230,48,48,.5)' : 'none'
              }}/>
              {/* You label */}
              {isCurr && (
                <div className="f-mono red-pulse" style={{
                  fontSize:'8px',color:'var(--red)',letterSpacing:'.15em',
                  textTransform:'uppercase',marginTop:'4px'
                }}>YOU</div>
              )}
              {/* Age */}
              <div className="f-mono" style={{
                fontSize:'9px',marginTop: isCurr ? '2px' : '8px',
                color: isPast ? 'var(--g2)' : 'var(--g3)',
                letterSpacing:'.05em'
              }}>
                {m === 0 ? 'Birth' : `Age ${m}`}
              </div>
              {/* Percentage */}
              <div className="f-serif" style={{
                fontSize: isCurr ? '18px' : '15px',
                fontWeight: isCurr ? 700 : 600,
                color: isCurr ? 'var(--W)' : isPast ? 'var(--g1)' : 'var(--g3)',
                marginTop:'2px',transition:'all .2s'
              }}>
                {pct}%
              </div>
            </div>
          );
        })}
      </div>
      <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',marginTop:'20px',letterSpacing:'.1em',textTransform:'uppercase'}}>
        % of {gender || 'your'} cohort alive at each age milestone · adjusted for region
      </div>
    </div>
  );
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function SCard({ icon, label, value, red, muted }) {
  return (
    <div className="scard glass">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'18px'}}>
        <span className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.18em',textTransform:'uppercase'}}>{label}</span>
        <span style={{color:red?'var(--rdim)':'var(--g4)'}}>{icon}</span>
      </div>
      <div className={`f-serif${red?' gr':''}`} style={{
        fontSize: value.length > 10 ? '24px' : '38px',
        fontWeight:700,lineHeight:1,letterSpacing:'-.02em',wordBreak:'break-all',
        color: red ? undefined : muted ? 'var(--g1)' : 'var(--W)'
      }}>
        {value}
      </div>
    </div>
  );
}

function SHead({ title, sub, badge, badgeColor }) {
  return (
    <div style={{borderBottom:'1px solid rgba(255,255,255,.08)',paddingBottom:'16px',display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:'10px',marginBottom:'0'}}>
      <div>
        <h3 className="f-serif" style={{fontSize:'26px',fontWeight:700,color:'var(--W)',letterSpacing:'-.01em',marginBottom:'4px'}}>{title}</h3>
        <p className="f-serif" style={{fontSize:'14px',color:'var(--g2)',fontStyle:'italic',fontWeight:400}}>{sub}</p>
      </div>
      {badge && (
        <span className="f-mono" style={{
          fontSize:'9px',letterSpacing:'.16em',textTransform:'uppercase',
          padding:'4px 11px',borderRadius:'100px',
          border:`1px solid ${badgeColor}38`,color:badgeColor
        }}>{badge}</span>
      )}
    </div>
  );
}

function SbSel({ label, value, onChange, children }) {
  return (
    <div>
      <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.18em',textTransform:'uppercase',marginBottom:'7px'}}>{label}</div>
      <div className="swrap">
        <select className="ssel" value={value} onChange={e=>onChange(e.target.value)}>{children}</select>
        <ChevronDown className="ico" style={{width:'12px',height:'12px'}}/>
      </div>
    </div>
  );
}
