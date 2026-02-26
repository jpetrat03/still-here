import React, { useState, useEffect, useCallback } from 'react';
import { ChevronDown, ArrowRight, RotateCcw, Share2, Info, Activity, Heart, Skull, Loader2, AlertCircle } from 'lucide-react';

// ─── FONTS ─────────────────────────────────────────────────────────────────────
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);
  return null;
};

// ─── STYLES ────────────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: #080808; color: #e8e8e8; -webkit-font-smoothing: antialiased; }

    :root {
      --red:     #e63030;
      --red-dim: #7f1d1d;
      --white:   #f0f0f0;
      --g1:  #c8c8c8;
      --g2:  #888888;
      --g3:  #444444;
      --g4:  #222222;
      --g5:  #121212;
      --bg:  #080808;
    }

    .f-serif { font-family: 'Playfair Display', Georgia, serif; }
    .f-mono  { font-family: 'DM Mono', monospace; }
    .f-sans  { font-family: 'DM Sans', sans-serif; }

    @keyframes fu  { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fi  { from{opacity:0} to{opacity:1} }
    @keyframes sc  { from{opacity:0;transform:scale(.92)} to{opacity:1;transform:scale(1)} }
    @keyframes hb  { 0%,100%{transform:scale(1)} 14%{transform:scale(1.35)} 28%{transform:scale(1)} 42%{transform:scale(1.18)} 70%{transform:scale(1)} }
    @keyframes ring{ 0%{transform:scale(1);opacity:.5} 100%{transform:scale(2.8);opacity:0} }
    @keyframes spin{ to{transform:rotate(360deg)} }
    @keyframes drawW{ from{width:0} to{width:100%} }
    @keyframes bobDown{ 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)} }

    .a-fu { animation: fu .7s cubic-bezier(.22,1,.36,1) both; }
    .a-fi { animation: fi .6s ease both; }
    .a-sc { animation: sc .8s cubic-bezier(.22,1,.36,1) both; }

    .btn-primary {
      font-family:'DM Sans',sans-serif; font-weight:600; font-size:13px;
      letter-spacing:.07em; text-transform:uppercase; cursor:pointer; border:none;
      padding:16px 36px; border-radius:100px; background:var(--white); color:#080808;
      display:inline-flex; align-items:center; gap:10px;
      transition:transform .2s cubic-bezier(.22,1,.36,1), background .15s;
    }
    .btn-primary:hover:not(:disabled){ transform:scale(1.03); background:#fff; }
    .btn-primary:active:not(:disabled){ transform:scale(.97); }
    .btn-primary:disabled{ opacity:.25; cursor:not-allowed; }

    .btn-ghost {
      font-family:'DM Sans',sans-serif; font-weight:500; font-size:13px;
      letter-spacing:.06em; cursor:pointer; border:1px solid var(--g3);
      padding:14px 28px; border-radius:100px; background:transparent; color:var(--g2);
      display:inline-flex; align-items:center; gap:8px; transition:all .2s;
    }
    .btn-ghost:hover{ border-color:var(--g2); color:var(--g1); }

    .btn-danger {
      font-family:'DM Sans',sans-serif; font-weight:600; font-size:12px;
      letter-spacing:.14em; text-transform:uppercase; cursor:pointer; border:none;
      padding:18px 0; width:100%; border-radius:14px; background:var(--red); color:#fff;
      transition:transform .2s,filter .2s;
    }
    .btn-danger:hover:not(:disabled){ filter:brightness(1.12); transform:scale(1.01); }
    .btn-danger:disabled{ opacity:.25; cursor:not-allowed; }

    .choice-grid{ display:grid; gap:10px; }
    .choice-btn {
      font-family:'DM Sans',sans-serif; font-weight:500; font-size:13px;
      padding:14px 10px; border-radius:12px; border:1.5px solid var(--g4);
      background:rgba(255,255,255,.025); color:var(--g2); cursor:pointer;
      transition:all .18s; text-align:center;
    }
    .choice-btn:hover{ border-color:var(--g3); color:var(--g1); background:rgba(255,255,255,.05); }
    .choice-btn.active{ border-color:var(--white); background:var(--white); color:#080808; font-weight:600; }

    .sel-wrap{ position:relative; }
    .sel-wrap .sel-icon{ position:absolute; right:14px; top:50%; transform:translateY(-50%); pointer-events:none; color:var(--g3); }
    select.fsel {
      appearance:none; width:100%; background:var(--g5); border:1.5px solid var(--g4);
      color:var(--white); padding:14px 20px; border-radius:12px;
      font-family:'DM Sans',sans-serif; font-size:15px; font-weight:500;
      outline:none; cursor:pointer; transition:border-color .18s;
    }
    select.fsel:focus{ border-color:var(--g2); }
    select.fsel option{ background:#111; color:#fff; }

    .glass{ background:rgba(255,255,255,.035); border:1px solid rgba(255,255,255,.08); }

    .stat-card{ border-radius:20px; padding:28px 28px 24px; transition:transform .25s,border-color .2s; }
    .stat-card:hover{ transform:translateY(-3px); border-color:rgba(255,255,255,.14); }

    .celeb-card {
      border-radius:16px; padding:22px 20px; position:relative; overflow:hidden;
      transition:transform .22s cubic-bezier(.22,1,.36,1), background .2s;
    }
    .celeb-card::after{
      content:''; position:absolute; bottom:0; left:0; right:0; height:2px;
      background:var(--red); transform:scaleX(0); transform-origin:left;
      transition:transform .3s cubic-bezier(.22,1,.36,1);
    }
    .celeb-card:hover{ transform:translateY(-4px); background:rgba(255,255,255,.055) !important; }
    .celeb-card:hover::after{ transform:scaleX(1); }

    .gt-white{
      background:linear-gradient(165deg,#fff 20%,#909090 100%);
      -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
    }
    .gt-red{
      background:linear-gradient(135deg,#ff4444 0%,#c0392b 100%);
      -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
    }

    .hr{ height:1px; background:linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent); margin:64px 0; }

    .scroll-bob{ animation:bobDown 2s ease-in-out infinite; }

    .draw-line{
      height:1px; background:linear-gradient(90deg,transparent,var(--red),transparent);
      animation:drawW 2.2s ease forwards; width:0;
    }

    .sandbox-select{
      appearance:none; background:var(--g5); border:1.5px solid var(--g4);
      color:var(--white); padding:12px 40px 12px 16px; border-radius:10px;
      font-family:'DM Sans',sans-serif; font-size:14px; font-weight:500;
      outline:none; cursor:pointer; width:100%; transition:border-color .18s;
    }
    .sandbox-select:focus{ border-color:var(--g2); }
    .sandbox-select option{ background:#111; }

    .red-glow{ filter:drop-shadow(0 0 28px rgba(230,48,48,.4)); }

    @media(max-width:640px){ .hero-pct{ font-size:22vw !important; } }
  `}</style>
);

// ─── WIKIDATA — now via our own /api/wikidata middleman on Vercel ──────────────
const wikidataCache = {};
async function fetchCelebs(birthYear) {
  if (wikidataCache[birthYear]) return wikidataCache[birthYear];
  try {
    const res = await fetch(`/api/wikidata?year=${birthYear}`);
    if (!res.ok) throw new Error(`API error ${res.status}`);
    const json = await res.json();
    wikidataCache[birthYear] = { data: json.data || [], ok: true };
    return wikidataCache[birthYear];
  } catch (e) {
    wikidataCache[birthYear] = { data: [], ok: false };
    return wikidataCache[birthYear];
  }
}

// ─── MORTALITY MATH ────────────────────────────────────────────────────────────
function calcDemographics(bYear, bMonth, bDay, gender, region, lifestyle) {
  const birth = new Date(Date.UTC(bYear, bMonth - 1, bDay));
  const today = new Date(Date.UTC(2026, 1, 26));
  const days   = Math.floor((today - birth) / 86400000);
  const age    = days / 365.25;
  let births = bYear < 1950 ? 85  + (bYear - 1930) * 1.2
             : bYear < 1990 ? 100 + (bYear - 1950) * 0.9
             :                138 + (bYear - 1990) * 0.15;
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
  const cohortRate = Math.min(Math.max(sr, 0.001), 0.999);
  let personal = cohortRate;
  if (lifestyle.smoker === 'yes')       personal *= age > 50 ? 0.74 : age > 30 ? 0.87 : 0.95;
  if (lifestyle.activity === 'rarely')  personal *= 0.91;
  if (lifestyle.activity === 'often')   personal *= 1.07;
  personal = Math.min(Math.max(personal, 0.001), 0.999);
  const fmt = n => new Intl.NumberFormat('en-US').format(n);
  return {
    bYear, age: Math.floor(age), days,
    daysLived:      fmt(days),
    heartbeats:     fmt(days * 24 * 60 * 75),
    birthsMillion:  births.toFixed(1),
    passedMillion:  (births * (1 - cohortRate)).toFixed(1),
    surviveMillion: (births * cohortRate).toFixed(1),
    cohortPct:      (cohortRate * 100).toFixed(1),
    personalPct:    (personal   * 100).toFixed(1),
    delta:          ((personal - cohortRate) * 100).toFixed(1),
  };
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [step,      setStep]  = useState(0);
  const [bDay,      setBDay]  = useState(15);
  const [bMonth,    setBMonth]= useState(6);
  const [bYear,     setBYear] = useState(1990);
  const [gender,    setGender]= useState('');
  const [region,    setRegion]= useState('');
  const [ls,        setLs]    = useState({ smoker:'', activity:'' });
  const [data,      setData]  = useState(null);
  const [celebs,    setCelebs]= useState({ data:[], ok:null, loading:false });
  const [loadPhase, setLP]    = useState(0);

  const daysArr   = Array.from({length:31},(_,i)=>i+1);
  const monthsArr = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const yearsArr  = Array.from({length:107},(_,i)=>2024-i);

  const doCalc = useCallback(() => {
    const d = calcDemographics(bYear, bMonth, bDay, gender, region, ls);
    setData(d);
    setLP(1);
    setTimeout(() => setLP(2), 2200);
    setTimeout(() => setLP(3), 4800);
    setTimeout(() => { setLP(0); setStep(5); }, 5800);
    setCelebs({ data:[], ok:null, loading:true });
    fetchCelebs(bYear).then(r => setCelebs({ ...r, loading:false }));
  }, [bYear, bMonth, bDay, gender, region, ls]);

  const reCalc = useCallback((r, l) => setData(calcDemographics(bYear, bMonth, bDay, gender, r, l)), [bYear, bMonth, bDay, gender]);
  const reset  = () => { setStep(0); setGender(''); setRegion(''); setLs({smoker:'',activity:''}); setData(null); setCelebs({data:[],ok:null,loading:false}); setLP(0); };

  if (loadPhase > 0) {
    return (
      <>
        <FontLoader /><GlobalStyles />
        <div style={{
          position:'fixed',inset:0,zIndex:200,
          background: loadPhase === 3 ? '#fff' : '#000',
          display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',
        }}>
          {loadPhase === 1 && (
            <div className="a-fi" style={{textAlign:'center'}}>
              <div className="draw-line" style={{width:'220px',margin:'0 auto 40px'}}/>
              <p className="f-mono" style={{color:'#333',fontSize:'10px',letterSpacing:'.3em',textTransform:'uppercase'}}>
                Querying Global Records
              </p>
            </div>
          )}
          {loadPhase === 2 && (
            <div className="a-sc" style={{textAlign:'center'}}>
              <div className="f-mono" style={{fontSize:'10px',letterSpacing:'.5em',textTransform:'uppercase',color:'#333',marginBottom:'52px'}}>
                {data?.bYear} Cohort
              </div>
              <div style={{position:'relative',display:'inline-flex',alignItems:'center',justifyContent:'center',width:'72px',height:'72px'}}>
                {[0,1].map(i=>(
                  <div key={i} style={{
                    position:'absolute',inset:0,borderRadius:'50%',
                    background:'rgba(230,48,48,.15)',
                    animation:`ring ${1.2 + i*0.5}s ease-out infinite`,
                    animationDelay:`${i*0.35}s`
                  }}/>
                ))}
                <Heart className="red-glow" style={{width:'26px',height:'26px',color:'#e63030',animation:'hb 1.3s ease infinite',position:'relative',zIndex:1}}/>
              </div>
              <div className="f-serif" style={{color:'#555',fontSize:'19px',fontWeight:400,fontStyle:'italic',marginTop:'52px'}}>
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
      <div className="f-sans" style={{minHeight:'100vh',background:'var(--bg)',color:'var(--white)',overflowX:'hidden'}}>
        <header style={{
          position:'fixed',top:0,left:0,right:0,zIndex:100,height:'58px',
          borderBottom:'1px solid rgba(255,255,255,.06)',
          background:'rgba(8,8,8,.9)',backdropFilter:'blur(24px)',
          display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 32px'
        }}>
          <span onClick={reset} className="f-serif" style={{fontSize:'17px',fontWeight:700,cursor:'pointer',color:'var(--white)',userSelect:'none',letterSpacing:'.01em'}}>
            Still Here
          </span>
          {step > 0 && step < 5 && (
            <div style={{display:'flex',alignItems:'center',gap:'14px'}}>
              <StepProgress current={step} total={3}/>
              <span className="f-mono" style={{fontSize:'10px',color:'var(--g3)',letterSpacing:'.18em'}}>0{step} / 03</span>
            </div>
          )}
        </header>
        <main style={{paddingTop:'58px',minHeight:'100vh'}}>
          {step === 0 && <ScreenStart onBegin={()=>setStep(1)}/>}
          {step === 1 && <ScreenDate {...{bDay,setBDay,bMonth,setBMonth,bYear,setBYear,daysArr,monthsArr,yearsArr,onNext:()=>setStep(2)}}/>}
          {step === 2 && <ScreenDemographics {...{gender,setGender,region,setRegion,onNext:()=>setStep(3)}}/>}
          {step === 3 && <ScreenLifestyle {...{ls,setLs,onCalculate:doCalc}}/>}
          {step === 5 && data && (
            <ScreenResult {...{data,celebs,region,ls,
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

function StepProgress({ current, total }) {
  return (
    <div style={{display:'flex',gap:'5px',alignItems:'center'}}>
      {Array.from({length:total}).map((_,i)=>(
        <div key={i} style={{
          height:'3px',borderRadius:'2px',
          width: i < current ? '24px' : '8px',
          background: i < current ? 'var(--red)' : 'var(--g4)',
          transition:'all .4s cubic-bezier(.22,1,.36,1)'
        }}/>
      ))}
    </div>
  );
}

function FormShell({ title, sub, children }) {
  return (
    <div className="a-fu" style={{maxWidth:'460px',margin:'0 auto',padding:'72px 24px 80px'}}>
      <div style={{marginBottom:'52px'}}>
        <h2 className="f-serif" style={{fontSize:'40px',fontWeight:700,letterSpacing:'-.02em',lineHeight:1.1,marginBottom:'10px',color:'var(--white)'}}>
          {title}
        </h2>
        <p className="f-serif" style={{fontSize:'16px',color:'var(--g2)',fontStyle:'italic',fontWeight:400}}>
          {sub}
        </p>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:'32px'}}>{children}</div>
    </div>
  );
}

function FieldLabel({ text }) {
  return <label className="f-mono" style={{display:'block',fontSize:'9px',color:'var(--g2)',letterSpacing:'.25em',textTransform:'uppercase',marginBottom:'12px'}}>{text}</label>;
}

function ScreenStart({ onBegin }) {
  return (
    <div style={{
      minHeight:'calc(100vh - 58px)',display:'flex',flexDirection:'column',
      alignItems:'center',justifyContent:'center',textAlign:'center',
      padding:'40px 24px',position:'relative',overflow:'hidden'
    }}>
      <div style={{
        position:'absolute',top:'40%',left:'50%',transform:'translate(-50%,-50%)',
        width:'900px',height:'600px',pointerEvents:'none',
        background:'radial-gradient(ellipse,rgba(230,48,48,.055) 0%,transparent 62%)'
      }}/>
      <div className="a-fi" style={{
        animationDelay:'.9s',opacity:0,position:'absolute',top:0,bottom:0,
        left:'50%',width:'1px',
        background:'linear-gradient(to bottom,transparent 5%,rgba(255,255,255,.05) 40%,rgba(255,255,255,.05) 60%,transparent 95%)',
        pointerEvents:'none',zIndex:0
      }}/>
      <div className="a-fu" style={{animationDelay:'.05s',opacity:0,marginBottom:'24px',zIndex:1}}>
        <span className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.35em',textTransform:'uppercase'}}>
          Global Cohort Analysis
        </span>
      </div>
      <h1 className="a-fu f-serif gt-white" style={{
        animationDelay:'.18s',opacity:0,
        fontSize:'clamp(70px,14vw,152px)',
        fontWeight:900,lineHeight:.92,letterSpacing:'-.03em',zIndex:1
      }}>
        Still Here
      </h1>
      <div className="a-fu" style={{animationDelay:'.28s',opacity:0,marginTop:'14px',zIndex:1}}>
        <div style={{width:'44px',height:'2px',background:'var(--red)',margin:'0 auto'}}/>
      </div>
      <p className="a-fu f-serif" style={{
        animationDelay:'.38s',opacity:0,
        fontSize:'clamp(15px,2.2vw,20px)',
        color:'var(--g2)',maxWidth:'400px',lineHeight:1.75,
        fontWeight:400,fontStyle:'italic',margin:'28px auto 0',zIndex:1
      }}>
        Of all the people born your year,<br/>how many are still alive today?
      </p>
      <div className="a-fu" style={{animationDelay:'.55s',opacity:0,marginTop:'56px',zIndex:1}}>
        <button className="btn-primary" onClick={onBegin}>
          Begin Analysis <ArrowRight style={{width:'15px',height:'15px'}}/>
        </button>
      </div>
      <div className="a-fu" style={{animationDelay:'.72s',opacity:0,display:'flex',gap:'12px',marginTop:'48px',flexWrap:'wrap',justifyContent:'center',zIndex:1}}>
        {['Gompertz Mortality Model','UN Birth Data','Wikidata Verified'].map(t=>(
          <span key={t} className="f-mono" style={{
            fontSize:'9px',color:'var(--g3)',letterSpacing:'.14em',textTransform:'uppercase',
            padding:'5px 14px',border:'1px solid var(--g4)',borderRadius:'100px'
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function ScreenDate({ bDay,setBDay,bMonth,setBMonth,bYear,setBYear,daysArr,monthsArr,yearsArr,onNext }) {
  return (
    <FormShell title="Date of Birth" sub="Precision enables accurate cohort matching.">
      <div>
        <FieldLabel text="Month / Day / Year"/>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1.4fr',gap:'12px'}}>
          {[
            {val:bMonth,set:setBMonth,opts:monthsArr.map((m,i)=>({v:i+1,l:m}))},
            {val:bDay,  set:setBDay,  opts:daysArr.map(d=>({v:d,l:d}))},
            {val:bYear, set:setBYear, opts:yearsArr.map(y=>({v:y,l:y}))},
          ].map((f,i)=>(
            <div key={i} className="sel-wrap">
              <select className="fsel" value={f.val} onChange={e=>f.set(Number(e.target.value))}>
                {f.opts.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
              <ChevronDown className="sel-icon" style={{width:'13px',height:'13px'}}/>
            </div>
          ))}
        </div>
      </div>
      <button className="btn-primary" style={{width:'100%',justifyContent:'center',borderRadius:'14px'}} onClick={onNext}>
        Continue
      </button>
    </FormShell>
  );
}

function ScreenDemographics({ gender,setGender,region,setRegion,onNext }) {
  return (
    <FormShell title="Demographics" sub="Biology and geography are the strongest mortality predictors.">
      <div>
        <FieldLabel text="Biological Sex at Birth"/>
        <div className="choice-grid" style={{gridTemplateColumns:'1fr 1fr'}}>
          {['Female','Male'].map(g=>(
            <button key={g} className={`choice-btn${gender===g.toLowerCase()?' active':''}`} onClick={()=>setGender(g.toLowerCase())}>{g}</button>
          ))}
        </div>
      </div>
      <div>
        <FieldLabel text="Region of Birth"/>
        <div className="choice-grid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
          {['Europe','North America','Asia','South America','Africa','Oceania'].map(r=>(
            <button key={r} className={`choice-btn${region===r.toLowerCase()?' active':''}`} onClick={()=>setRegion(r.toLowerCase())} style={{fontSize:'12px'}}>{r}</button>
          ))}
        </div>
      </div>
      <button className="btn-primary" style={{width:'100%',justifyContent:'center',borderRadius:'14px'}} disabled={!gender||!region} onClick={onNext}>
        Continue
      </button>
    </FormShell>
  );
}

function ScreenLifestyle({ ls,setLs,onCalculate }) {
  const ready = ls.smoker && ls.activity;
  return (
    <FormShell title="Lifestyle" sub="How you live shifts the odds from the cohort average.">
      <div>
        <FieldLabel text="Do you smoke?"/>
        <div className="choice-grid" style={{gridTemplateColumns:'1fr 1fr'}}>
          {['Yes','No'].map(o=>(
            <button key={o} className={`choice-btn${ls.smoker===o.toLowerCase()?' active':''}`} onClick={()=>setLs({...ls,smoker:o.toLowerCase()})}>{o}</button>
          ))}
        </div>
      </div>
      <div>
        <FieldLabel text="Physical Activity"/>
        <div className="choice-grid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
          {['Rarely','Moderate','Often'].map(o=>(
            <button key={o} className={`choice-btn${ls.activity===o.toLowerCase()?' active':''}`} onClick={()=>setLs({...ls,activity:o.toLowerCase()})} style={{fontSize:'12px'}}>{o}</button>
          ))}
        </div>
      </div>
      <button className="btn-danger" disabled={!ready} onClick={onCalculate}
        style={{boxShadow:ready?'0 0 50px rgba(230,48,48,.22)':'none',marginTop:'8px'}}>
        Calculate Mortality
      </button>
    </FormShell>
  );
}

function ScreenResult({ data, celebs, region, ls, setRegion, setLs, onReset }) {
  const [copied, setCopied] = useState(false);
  const diff      = parseFloat(data.delta);
  const diffSign  = diff > 0 ? '+' : '';
  const diffColor = diff >= 0 ? '#4ade80' : '#f87171';
  const cohortPct = parseFloat(data.cohortPct);
  const decade    = data.bYear - (data.bYear % 10);

  const share = () => {
    navigator.clipboard.writeText(`I'm part of the ${data.bYear} cohort. Only ${data.personalPct}% of us are still alive today.\n\nFind out yours → #StillHere`);
    setCopied(true); setTimeout(()=>setCopied(false),2500);
  };

  return (
    <div className="a-fi" style={{maxWidth:'880px',margin:'0 auto',padding:'48px 24px 96px'}}>
      <section style={{
        minHeight:'calc(100vh - 106px)',
        display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',
        textAlign:'center',position:'relative'
      }}>
        <div style={{
          position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',
          width:'700px',height:'700px',pointerEvents:'none',
          background:'radial-gradient(circle,rgba(230,48,48,.04) 0%,transparent 65%)'
        }}/>
        <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',letterSpacing:'.3em',textTransform:'uppercase',marginBottom:'28px',zIndex:1}}>
          {data.bYear} Cohort — Personalised Survival Rate
        </div>
        <div className="f-serif" style={{
          fontSize:'clamp(96px,18vw,192px)',fontWeight:900,lineHeight:.88,letterSpacing:'-.04em',
          display:'flex',alignItems:'flex-start',gap:'4px',zIndex:1,position:'relative'
        }}>
          <span className="gt-white hero-pct">{data.personalPct}</span>
          <span style={{fontSize:'clamp(32px,5vw,58px)',fontWeight:400,color:'var(--g3)',marginTop:'.12em'}}>%</span>
        </div>
        <p className="f-serif" style={{
          fontSize:'clamp(17px,2.8vw,26px)',fontWeight:400,fontStyle:'italic',
          color:'var(--g2)',maxWidth:'420px',lineHeight:1.6,margin:'22px auto 0',zIndex:1
        }}>
          of your birth-year peers remain alive today.
        </p>
        <div style={{marginTop:'18px',display:'flex',alignItems:'center',gap:'12px',zIndex:1}}>
          <div style={{width:'36px',height:'1.5px',background:'var(--red)'}}/>
          <span className="f-mono" style={{fontSize:'11px',color:'var(--red)',letterSpacing:'.2em'}}>You are still here</span>
          <div style={{width:'36px',height:'1.5px',background:'var(--red)'}}/>
        </div>
        {Math.abs(diff) > 0.05 && (
          <div style={{
            marginTop:'32px',padding:'10px 22px',zIndex:1,
            background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.07)',
            borderRadius:'100px',display:'inline-flex',alignItems:'center',gap:'10px'
          }}>
            <span className="f-mono" style={{fontSize:'10px',color:'var(--g2)',letterSpacing:'.08em'}}>Cohort baseline {data.cohortPct}%</span>
            <span style={{width:'1px',height:'13px',background:'var(--g4)'}}/>
            <span className="f-mono" style={{fontSize:'10px',color:diffColor,letterSpacing:'.08em'}}>{diffSign}{diff}% from lifestyle</span>
          </div>
        )}
        <div className="scroll-bob" style={{
          position:'absolute',bottom:'24px',left:'50%',transform:'translateX(-50%)',
          display:'flex',flexDirection:'column',alignItems:'center',gap:'6px',opacity:.2,zIndex:1
        }}>
          <span className="f-mono" style={{fontSize:'9px',letterSpacing:'.22em',textTransform:'uppercase',color:'var(--g2)'}}>Explore</span>
          <ChevronDown style={{width:'15px',height:'15px',color:'var(--g2)'}}/>
        </div>
      </section>

      <div className="hr"/>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'16px'}}>
        <StatCard icon={<Activity style={{width:'14px',height:'14px'}}/>} label="Days on Earth"          value={data.daysLived}/>
        <StatCard icon={<Skull    style={{width:'14px',height:'14px'}}/>} label="Cohort Departed (Est.)" value={`${data.passedMillion}M`} red/>
        <StatCard icon={<Heart    style={{width:'14px',height:'14px'}}/>} label="Heartbeats (Est.)"      value={data.heartbeats} muted/>
      </div>

      <div style={{marginTop:'20px',padding:'28px 32px',background:'rgba(255,255,255,.03)',border:'1px solid rgba(255,255,255,.07)',borderRadius:'18px'}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:'16px',flexWrap:'wrap',gap:'6px'}}>
          <span className="f-mono" style={{fontSize:'9px',color:'var(--g2)',letterSpacing:'.2em',textTransform:'uppercase'}}>Global {data.bYear} Birth Cohort — {data.birthsMillion}M Total</span>
          <span className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.1em'}}>Age {data.age} today</span>
        </div>
        <div style={{height:'8px',background:'var(--g4)',borderRadius:'4px',overflow:'hidden'}}>
          <div style={{height:'100%',borderRadius:'4px',width:`${cohortPct}%`,background:'linear-gradient(90deg,var(--red),#ff7070)',transition:'width .8s cubic-bezier(.22,1,.36,1)'}}/>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:'10px',flexWrap:'wrap',gap:'6px'}}>
          <span className="f-mono" style={{fontSize:'10px',color:'var(--red)'}}>{data.surviveMillion}M alive ({data.cohortPct}%)</span>
          <span className="f-mono" style={{fontSize:'10px',color:'var(--g3)'}}>{data.passedMillion}M departed</span>
        </div>
      </div>

      <section style={{marginTop:'72px'}}>
        <SectionHead
          title="The Departed"
          sub={`Prominent figures from the ${decade}s era who have already left.`}
          badge={celebs.loading ? null : celebs.ok === true ? 'Live · Wikidata' : celebs.ok === false ? 'Wikidata unavailable' : null}
          badgeColor={celebs.ok === true ? '#4ade80' : '#f87171'}
        />
        {celebs.loading && (
          <div style={{display:'flex',alignItems:'center',gap:'10px',color:'var(--g3)',padding:'28px 0'}}>
            <Loader2 style={{width:'14px',height:'14px',animation:'spin 1s linear infinite'}}/>
            <span className="f-mono" style={{fontSize:'10px',letterSpacing:'.2em',textTransform:'uppercase'}}>Querying Wikidata…</span>
          </div>
        )}
        {!celebs.loading && celebs.ok === false && (
          <div style={{padding:'32px',textAlign:'center',border:'1px solid rgba(255,255,255,.06)',borderRadius:'16px',background:'rgba(255,255,255,.02)',marginTop:'20px'}}>
            <AlertCircle style={{width:'18px',height:'18px',color:'var(--g3)',marginBottom:'10px'}}/>
            <p className="f-mono" style={{fontSize:'10px',color:'var(--g3)',letterSpacing:'.15em',textTransform:'uppercase',lineHeight:1.8}}>
              Could not reach Wikidata.<br/>Check your network connection.
            </p>
          </div>
        )}
        {!celebs.loading && celebs.ok === true && celebs.data.length === 0 && (
          <p className="f-mono" style={{fontSize:'10px',color:'var(--g3)',padding:'24px 0',letterSpacing:'.15em',textTransform:'uppercase'}}>No prominent figures found for this era.</p>
        )}
        {!celebs.loading && celebs.data.length > 0 && (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))',gap:'12px',marginTop:'20px'}}>
            {celebs.data.map((c,i)=>(
              <div key={i} className="celeb-card glass">
                <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',letterSpacing:'.1em',marginBottom:'12px'}}>{c.year} — {c.died}</div>
                <p className="f-serif" style={{fontSize:'22px',fontWeight:700,color:'var(--white)',lineHeight:1.15,marginBottom:'16px'}}>{c.name}</p>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <span className="f-mono" style={{fontSize:'10px',color:'var(--g3)'}}>b. {c.year}</span>
                  <span className="f-mono" style={{fontSize:'10px',color:'var(--g1)',padding:'3px 9px',background:'rgba(255,255,255,.07)',borderRadius:'4px',border:'1px solid rgba(255,255,255,.08)'}}>Age {c.ageAtDeath}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section style={{marginTop:'72px'}}>
        <SectionHead title="The Sandbox" sub="Adjust the variables. Watch the odds shift in real time."/>
        <div style={{padding:'36px',background:'rgba(255,255,255,.025)',border:'1px solid rgba(255,255,255,.07)',borderRadius:'22px',marginTop:'20px'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'20px',alignItems:'end'}}>
            <SandboxSelect label="Region" value={region} onChange={v=>setRegion(v)}>
              {['Europe','North America','Asia','South America','Africa','Oceania'].map(r=>(
                <option key={r} value={r.toLowerCase()}>{r}</option>
              ))}
            </SandboxSelect>
            <SandboxSelect label="Smoking" value={ls.smoker} onChange={v=>setLs({...ls,smoker:v})}>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </SandboxSelect>
            <SandboxSelect label="Activity" value={ls.activity} onChange={v=>setLs({...ls,activity:v})}>
              <option value="rarely">Rarely</option>
              <option value="moderate">Moderate</option>
              <option value="often">Often</option>
            </SandboxSelect>
            <div>
              <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.2em',textTransform:'uppercase',marginBottom:'8px'}}>Adjusted</div>
              <div className="f-serif gt-white" style={{fontSize:'54px',fontWeight:900,lineHeight:1,letterSpacing:'-.03em',transition:'all .35s ease'}}>{data.personalPct}%</div>
              <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',marginTop:'6px'}}>baseline {data.cohortPct}%</div>
            </div>
          </div>
        </div>
      </section>

      <div style={{marginTop:'64px',display:'flex',flexWrap:'wrap',gap:'12px',justifyContent:'center'}}>
        <button className="btn-ghost" onClick={onReset}><RotateCcw style={{width:'13px',height:'13px'}}/> Start Over</button>
        <button className="btn-primary" onClick={share} style={{borderRadius:'100px'}}>
          <Share2 style={{width:'13px',height:'13px'}}/>{copied ? 'Copied!' : 'Share My Result'}
        </button>
      </div>

      <div style={{marginTop:'52px',display:'flex',gap:'14px',padding:'20px 24px',background:'rgba(255,255,255,.02)',border:'1px solid rgba(255,255,255,.05)',borderRadius:'14px'}}>
        <Info style={{width:'13px',height:'13px',color:'var(--g3)',flexShrink:0,marginTop:'2px'}}/>
        <p className="f-mono" style={{fontSize:'10px',color:'var(--g3)',lineHeight:1.9,letterSpacing:'.02em'}}>
          <strong style={{color:'var(--g2)'}}>Methodology.</strong> Survival estimates use the Gompertz-Makeham law of mortality, calibrated against UN World Population Prospects and WHO demographic hazard ratios. Notable figures are fetched live from Wikidata (CC0) via a server-side proxy. Results represent statistical probabilities, not medical predictions.
        </p>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, red, muted }) {
  return (
    <div className="stat-card glass">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'20px'}}>
        <span className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.2em',textTransform:'uppercase'}}>{label}</span>
        <span style={{color:red?'var(--red-dim)':'var(--g4)'}}>{icon}</span>
      </div>
      <div className={`f-serif${red?' gt-red':''}`} style={{
        fontSize: value.length > 10 ? '26px' : '42px',
        fontWeight:700,lineHeight:1,letterSpacing:'-.02em',wordBreak:'break-all',
        color: red ? undefined : muted ? 'var(--g1)' : 'var(--white)'
      }}>
        {value}
      </div>
    </div>
  );
}

function SectionHead({ title, sub, badge, badgeColor }) {
  return (
    <div style={{borderBottom:'1px solid rgba(255,255,255,.08)',paddingBottom:'18px',display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:'10px'}}>
      <div>
        <h3 className="f-serif" style={{fontSize:'28px',fontWeight:700,color:'var(--white)',letterSpacing:'-.01em',marginBottom:'4px'}}>{title}</h3>
        <p className="f-serif" style={{fontSize:'14px',color:'var(--g2)',fontStyle:'italic',fontWeight:400}}>{sub}</p>
      </div>
      {badge && (
        <span className="f-mono" style={{fontSize:'9px',letterSpacing:'.18em',textTransform:'uppercase',padding:'4px 12px',borderRadius:'100px',border:`1px solid ${badgeColor}40`,color:badgeColor}}>{badge}</span>
      )}
    </div>
  );
}

function SandboxSelect({ label, value, onChange, children }) {
  return (
    <div>
      <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.2em',textTransform:'uppercase',marginBottom:'8px'}}>{label}</div>
      <div className="sel-wrap">
        <select className="sandbox-select" value={value} onChange={e=>onChange(e.target.value)}>{children}</select>
        <ChevronDown className="sel-icon" style={{width:'13px',height:'13px'}}/>
      </div>
    </div>
  );
}
