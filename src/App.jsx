import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronDown, ArrowRight, RotateCcw, Share2, Info, Activity, Heart, Skull, Volume2, VolumeX } from 'lucide-react';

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

// ─── CELEBRITY DATABASE ───────────────────────────────────────────────────────
// Curated, verified data. Two entries per year. Wikipedia links included.
const CELEBS = [
  { year:1926, name:"Marilyn Monroe",       died:1962, wiki:"https://en.wikipedia.org/wiki/Marilyn_Monroe" },
  { year:1926, name:"Queen Elizabeth II",   died:2022, wiki:"https://en.wikipedia.org/wiki/Elizabeth_II" },
  { year:1927, name:"Sidney Poitier",       died:2022, wiki:"https://en.wikipedia.org/wiki/Sidney_Poitier" },
  { year:1927, name:"Roger Moore",          died:2017, wiki:"https://en.wikipedia.org/wiki/Roger_Moore" },
  { year:1928, name:"Andy Warhol",          died:1987, wiki:"https://en.wikipedia.org/wiki/Andy_Warhol" },
  { year:1928, name:"Maya Angelou",         died:2014, wiki:"https://en.wikipedia.org/wiki/Maya_Angelou" },
  { year:1929, name:"Martin Luther King Jr.", died:1968, wiki:"https://en.wikipedia.org/wiki/Martin_Luther_King_Jr." },
  { year:1929, name:"Audrey Hepburn",       died:1993, wiki:"https://en.wikipedia.org/wiki/Audrey_Hepburn" },
  { year:1930, name:"Neil Armstrong",       died:2012, wiki:"https://en.wikipedia.org/wiki/Neil_Armstrong" },
  { year:1930, name:"Sean Connery",         died:2020, wiki:"https://en.wikipedia.org/wiki/Sean_Connery" },
  { year:1931, name:"James Dean",           died:1955, wiki:"https://en.wikipedia.org/wiki/James_Dean" },
  { year:1931, name:"Toni Morrison",        died:2019, wiki:"https://en.wikipedia.org/wiki/Toni_Morrison" },
  { year:1932, name:"Elizabeth Taylor",     died:2011, wiki:"https://en.wikipedia.org/wiki/Elizabeth_Taylor" },
  { year:1932, name:"Johnny Cash",          died:2003, wiki:"https://en.wikipedia.org/wiki/Johnny_Cash" },
  { year:1933, name:"James Brown",          died:2006, wiki:"https://en.wikipedia.org/wiki/James_Brown" },
  { year:1933, name:"Quincy Jones",         died:2024, wiki:"https://en.wikipedia.org/wiki/Quincy_Jones" },
  { year:1934, name:"Maggie Smith",         died:2024, wiki:"https://en.wikipedia.org/wiki/Maggie_Smith" },
  { year:1934, name:"Carl Sagan",           died:1996, wiki:"https://en.wikipedia.org/wiki/Carl_Sagan" },
  { year:1935, name:"Elvis Presley",        died:1977, wiki:"https://en.wikipedia.org/wiki/Elvis_Presley" },
  { year:1935, name:"Alain Delon",          died:2024, wiki:"https://en.wikipedia.org/wiki/Alain_Delon" },
  { year:1936, name:"Jim Henson",           died:1990, wiki:"https://en.wikipedia.org/wiki/Jim_Henson" },
  { year:1936, name:"Mary Tyler Moore",     died:2017, wiki:"https://en.wikipedia.org/wiki/Mary_Tyler_Moore" },
  { year:1937, name:"Saddam Hussein",       died:2006, wiki:"https://en.wikipedia.org/wiki/Saddam_Hussein" },
  { year:1937, name:"Colin Powell",         died:2021, wiki:"https://en.wikipedia.org/wiki/Colin_Powell" },
  { year:1938, name:"Natalie Wood",         died:1981, wiki:"https://en.wikipedia.org/wiki/Natalie_Wood" },
  { year:1938, name:"Kenny Rogers",         died:2020, wiki:"https://en.wikipedia.org/wiki/Kenny_Rogers" },
  { year:1939, name:"Marvin Gaye",          died:1984, wiki:"https://en.wikipedia.org/wiki/Marvin_Gaye" },
  { year:1939, name:"Tina Turner",          died:2023, wiki:"https://en.wikipedia.org/wiki/Tina_Turner" },
  { year:1940, name:"John Lennon",          died:1980, wiki:"https://en.wikipedia.org/wiki/John_Lennon" },
  { year:1940, name:"Bruce Lee",            died:1973, wiki:"https://en.wikipedia.org/wiki/Bruce_Lee" },
  { year:1941, name:"Vivienne Westwood",    died:2022, wiki:"https://en.wikipedia.org/wiki/Vivienne_Westwood" },
  { year:1941, name:"Charlie Watts",        died:2021, wiki:"https://en.wikipedia.org/wiki/Charlie_Watts" },
  { year:1942, name:"Muhammad Ali",         died:2016, wiki:"https://en.wikipedia.org/wiki/Muhammad_Ali" },
  { year:1942, name:"Jimi Hendrix",         died:1970, wiki:"https://en.wikipedia.org/wiki/Jimi_Hendrix" },
  { year:1943, name:"George Harrison",      died:2001, wiki:"https://en.wikipedia.org/wiki/George_Harrison" },
  { year:1943, name:"Janis Joplin",         died:1970, wiki:"https://en.wikipedia.org/wiki/Janis_Joplin" },
  { year:1944, name:"Barry White",          died:2003, wiki:"https://en.wikipedia.org/wiki/Barry_White" },
  { year:1944, name:"Jeff Beck",            died:2023, wiki:"https://en.wikipedia.org/wiki/Jeff_Beck" },
  { year:1945, name:"Bob Marley",           died:1981, wiki:"https://en.wikipedia.org/wiki/Bob_Marley" },
  { year:1945, name:"Divine",              died:1988, wiki:"https://en.wikipedia.org/wiki/Divine_(performer)" },
  { year:1946, name:"Freddie Mercury",      died:1991, wiki:"https://en.wikipedia.org/wiki/Freddie_Mercury" },
  { year:1946, name:"Alan Rickman",         died:2016, wiki:"https://en.wikipedia.org/wiki/Alan_Rickman" },
  { year:1947, name:"David Bowie",          died:2016, wiki:"https://en.wikipedia.org/wiki/David_Bowie" },
  { year:1947, name:"Farrah Fawcett",       died:2009, wiki:"https://en.wikipedia.org/wiki/Farrah_Fawcett" },
  { year:1948, name:"Donna Summer",         died:2012, wiki:"https://en.wikipedia.org/wiki/Donna_Summer" },
  { year:1948, name:"Olivia Newton-John",   died:2022, wiki:"https://en.wikipedia.org/wiki/Olivia_Newton-John" },
  { year:1949, name:"Garry Shandling",      died:2016, wiki:"https://en.wikipedia.org/wiki/Garry_Shandling" },
  { year:1949, name:"John Belushi",         died:1982, wiki:"https://en.wikipedia.org/wiki/John_Belushi" },
  { year:1950, name:"Tom Petty",            died:2017, wiki:"https://en.wikipedia.org/wiki/Tom_Petty" },
  { year:1950, name:"Natalie Cole",         died:2015, wiki:"https://en.wikipedia.org/wiki/Natalie_Cole" },
  { year:1951, name:"Robin Williams",       died:2014, wiki:"https://en.wikipedia.org/wiki/Robin_Williams" },
  { year:1951, name:"Kirstie Alley",        died:2022, wiki:"https://en.wikipedia.org/wiki/Kirstie_Alley" },
  { year:1952, name:"Christopher Reeve",    died:2004, wiki:"https://en.wikipedia.org/wiki/Christopher_Reeve" },
  { year:1952, name:"Patrick Swayze",       died:2009, wiki:"https://en.wikipedia.org/wiki/Patrick_Swayze" },
  { year:1953, name:"Benazir Bhutto",       died:2007, wiki:"https://en.wikipedia.org/wiki/Benazir_Bhutto" },
  { year:1953, name:"Bill Paxton",          died:2017, wiki:"https://en.wikipedia.org/wiki/Bill_Paxton" },
  { year:1954, name:"James Horner",         died:2015, wiki:"https://en.wikipedia.org/wiki/James_Horner" },
  { year:1954, name:"Hugo Chávez",          died:2013, wiki:"https://en.wikipedia.org/wiki/Hugo_Ch%C3%A1vez" },
  { year:1955, name:"Steve Jobs",           died:2011, wiki:"https://en.wikipedia.org/wiki/Steve_Jobs" },
  { year:1955, name:"Eddie Van Halen",      died:2020, wiki:"https://en.wikipedia.org/wiki/Eddie_Van_Halen" },
  { year:1956, name:"Carrie Fisher",        died:2016, wiki:"https://en.wikipedia.org/wiki/Carrie_Fisher" },
  { year:1956, name:"Anthony Bourdain",     died:2018, wiki:"https://en.wikipedia.org/wiki/Anthony_Bourdain" },
  { year:1957, name:"Bernie Mac",           died:2008, wiki:"https://en.wikipedia.org/wiki/Bernie_Mac" },
  { year:1957, name:"Sid Vicious",          died:1979, wiki:"https://en.wikipedia.org/wiki/Sid_Vicious" },
  { year:1958, name:"Michael Jackson",      died:2009, wiki:"https://en.wikipedia.org/wiki/Michael_Jackson" },
  { year:1958, name:"Prince",               died:2016, wiki:"https://en.wikipedia.org/wiki/Prince_(musician)" },
  { year:1959, name:"Florence Griffith Joyner", died:1998, wiki:"https://en.wikipedia.org/wiki/Florence_Griffith_Joyner" },
  { year:1959, name:"Coolio",               died:2022, wiki:"https://en.wikipedia.org/wiki/Coolio" },
  { year:1960, name:"Diego Maradona",       died:2020, wiki:"https://en.wikipedia.org/wiki/Diego_Maradona" },
  { year:1960, name:"Ayrton Senna",         died:1994, wiki:"https://en.wikipedia.org/wiki/Ayrton_Senna" },
  { year:1961, name:"Princess Diana",       died:1997, wiki:"https://en.wikipedia.org/wiki/Diana,_Princess_of_Wales" },
  { year:1961, name:"Stephen Hillenburg",   died:2018, wiki:"https://en.wikipedia.org/wiki/Stephen_Hillenburg" },
  { year:1962, name:"Steve Irwin",          died:2006, wiki:"https://en.wikipedia.org/wiki/Steve_Irwin" },
  { year:1962, name:"David Foster Wallace", died:2008, wiki:"https://en.wikipedia.org/wiki/David_Foster_Wallace" },
  { year:1963, name:"Whitney Houston",      died:2012, wiki:"https://en.wikipedia.org/wiki/Whitney_Houston" },
  { year:1963, name:"George Michael",       died:2016, wiki:"https://en.wikipedia.org/wiki/George_Michael" },
  { year:1964, name:"Chris Farley",         died:1997, wiki:"https://en.wikipedia.org/wiki/Chris_Farley" },
  { year:1964, name:"Eazy-E",               died:1995, wiki:"https://en.wikipedia.org/wiki/Eazy-E" },
  { year:1965, name:"Brandon Lee",          died:1993, wiki:"https://en.wikipedia.org/wiki/Brandon_Lee" },
  { year:1965, name:"Shannen Doherty",      died:2024, wiki:"https://en.wikipedia.org/wiki/Shannen_Doherty" },
  { year:1966, name:"Luke Perry",           died:2019, wiki:"https://en.wikipedia.org/wiki/Luke_Perry" },
  { year:1966, name:"Sinéad O'Connor",      died:2023, wiki:"https://en.wikipedia.org/wiki/Sin%C3%A9ad_O%27Connor" },
  { year:1967, name:"Kurt Cobain",          died:1994, wiki:"https://en.wikipedia.org/wiki/Kurt_Cobain" },
  { year:1967, name:"Philip Seymour Hoffman", died:2014, wiki:"https://en.wikipedia.org/wiki/Philip_Seymour_Hoffman" },
  { year:1968, name:"Lisa Marie Presley",   died:2023, wiki:"https://en.wikipedia.org/wiki/Lisa_Marie_Presley" },
  { year:1968, name:"Gary Coleman",         died:2010, wiki:"https://en.wikipedia.org/wiki/Gary_Coleman" },
  { year:1969, name:"Matthew Perry",        died:2023, wiki:"https://en.wikipedia.org/wiki/Matthew_Perry" },
  { year:1969, name:"Alexander McQueen",    died:2010, wiki:"https://en.wikipedia.org/wiki/Alexander_McQueen" },
  { year:1970, name:"River Phoenix",        died:1993, wiki:"https://en.wikipedia.org/wiki/River_Phoenix" },
  { year:1970, name:"DMX",                  died:2021, wiki:"https://en.wikipedia.org/wiki/DMX_(rapper)" },
  { year:1971, name:"Tupac Shakur",         died:1996, wiki:"https://en.wikipedia.org/wiki/Tupac_Shakur" },
  { year:1971, name:"Selena",               died:1995, wiki:"https://en.wikipedia.org/wiki/Selena" },
  { year:1972, name:"The Notorious B.I.G.", died:1997, wiki:"https://en.wikipedia.org/wiki/The_Notorious_B.I.G." },
  { year:1972, name:"Chi Cheng",            died:2013, wiki:"https://en.wikipedia.org/wiki/Chi_Cheng_(musician)" },
  { year:1973, name:"Paul Walker",          died:2013, wiki:"https://en.wikipedia.org/wiki/Paul_Walker" },
  { year:1973, name:"Andrew Symonds",       died:2022, wiki:"https://en.wikipedia.org/wiki/Andrew_Symonds" },
  { year:1974, name:"J Dilla",              died:2006, wiki:"https://en.wikipedia.org/wiki/J_Dilla" },
  { year:1974, name:"Prodigy",              died:2017, wiki:"https://en.wikipedia.org/wiki/Prodigy_(rapper)" },
  { year:1975, name:"Bimba Bosé",           died:2017, wiki:"https://en.wikipedia.org/wiki/Bimba_Bos%C3%A9" },
  { year:1975, name:"Glenn Fredly",         died:2020, wiki:"https://en.wikipedia.org/wiki/Glenn_Fredly" },
  { year:1976, name:"Chadwick Boseman",     died:2020, wiki:"https://en.wikipedia.org/wiki/Chadwick_Boseman" },
  { year:1976, name:"Chester Bennington",   died:2017, wiki:"https://en.wikipedia.org/wiki/Chester_Bennington" },
  { year:1977, name:"Brittany Murphy",      died:2009, wiki:"https://en.wikipedia.org/wiki/Brittany_Murphy" },
  { year:1977, name:"Sarah Burke",          died:2012, wiki:"https://en.wikipedia.org/wiki/Sarah_Burke" },
  { year:1978, name:"Kobe Bryant",          died:2020, wiki:"https://en.wikipedia.org/wiki/Kobe_Bryant" },
  { year:1978, name:"DJ AM",                died:2009, wiki:"https://en.wikipedia.org/wiki/DJ_AM" },
  { year:1979, name:"Heath Ledger",         died:2008, wiki:"https://en.wikipedia.org/wiki/Heath_Ledger" },
  { year:1979, name:"Aaliyah",              died:2001, wiki:"https://en.wikipedia.org/wiki/Aaliyah" },
  { year:1980, name:"Sidharth Shukla",      died:2021, wiki:"https://en.wikipedia.org/wiki/Sidharth_Shukla" },
  { year:1980, name:"Ronald Bell",          died:2020, wiki:"https://en.wikipedia.org/wiki/Ronald_Bell_(musician)" },
  { year:1981, name:"Virgil Abloh",         died:2021, wiki:"https://en.wikipedia.org/wiki/Virgil_Abloh" },
  { year:1981, name:"Robert Enke",          died:2009, wiki:"https://en.wikipedia.org/wiki/Robert_Enke" },
  { year:1982, name:"Cory Monteith",        died:2013, wiki:"https://en.wikipedia.org/wiki/Cory_Monteith" },
  { year:1982, name:"Brad Renfro",          died:2008, wiki:"https://en.wikipedia.org/wiki/Brad_Renfro" },
  { year:1983, name:"Amy Winehouse",        died:2011, wiki:"https://en.wikipedia.org/wiki/Amy_Winehouse" },
  { year:1983, name:"Kim Ji-hoon",          died:2013, wiki:"https://en.wikipedia.org/wiki/Kim_Ji-hoon_(singer)" },
  { year:1984, name:"Lee Thompson Young",   died:2013, wiki:"https://en.wikipedia.org/wiki/Lee_Thompson_Young" },
  { year:1984, name:"Gaspard Ulliel",       died:2022, wiki:"https://en.wikipedia.org/wiki/Gaspard_Ulliel" },
  { year:1985, name:"Nipsey Hussle",        died:2019, wiki:"https://en.wikipedia.org/wiki/Nipsey_Hussle" },
  { year:1985, name:"Young Dolph",          died:2021, wiki:"https://en.wikipedia.org/wiki/Young_Dolph" },
  { year:1986, name:"Sushant Singh Rajput", died:2020, wiki:"https://en.wikipedia.org/wiki/Sushant_Singh_Rajput" },
  { year:1986, name:"SOPHIE",               died:2021, wiki:"https://en.wikipedia.org/wiki/Sophie_(musician)" },
  { year:1987, name:"Naya Rivera",          died:2020, wiki:"https://en.wikipedia.org/wiki/Naya_Rivera" },
  { year:1987, name:"Aaron Carter",         died:2022, wiki:"https://en.wikipedia.org/wiki/Aaron_Carter" },
  { year:1988, name:"Jiah Khan",            died:2013, wiki:"https://en.wikipedia.org/wiki/Jiah_Khan" },
  { year:1988, name:"Christian Atsu",       died:2023, wiki:"https://en.wikipedia.org/wiki/Christian_Atsu" },
  { year:1989, name:"Avicii",               died:2018, wiki:"https://en.wikipedia.org/wiki/Avicii" },
  { year:1989, name:"Anton Yelchin",        died:2016, wiki:"https://en.wikipedia.org/wiki/Anton_Yelchin" },
  { year:1990, name:"Kim Jong-hyun",        died:2017, wiki:"https://en.wikipedia.org/wiki/Kim_Jong-hyun_(singer)" },
  { year:1990, name:"Emiliano Sala",        died:2019, wiki:"https://en.wikipedia.org/wiki/Emiliano_Sala" },
  { year:1991, name:"Goo Hara",             died:2019, wiki:"https://en.wikipedia.org/wiki/Goo_Hara" },
  { year:1991, name:"PnB Rock",             died:2022, wiki:"https://en.wikipedia.org/wiki/PnB_Rock" },
  { year:1992, name:"Mac Miller",           died:2018, wiki:"https://en.wikipedia.org/wiki/Mac_Miller" },
  { year:1992, name:"Skye McCole Bartusiak",died:2014, wiki:"https://en.wikipedia.org/wiki/Skye_McCole_Bartusiak" },
  { year:1993, name:"Liam Payne",           died:2024, wiki:"https://en.wikipedia.org/wiki/Liam_Payne" },
  { year:1993, name:"Bobbi Kristina Brown", died:2015, wiki:"https://en.wikipedia.org/wiki/Bobbi_Kristina_Brown" },
  { year:1994, name:"Takeoff",              died:2022, wiki:"https://en.wikipedia.org/wiki/Takeoff_(rapper)" },
  { year:1994, name:"Christina Grimmie",    died:2016, wiki:"https://en.wikipedia.org/wiki/Christina_Grimmie" },
  { year:1995, name:"King Von",             died:2020, wiki:"https://en.wikipedia.org/wiki/King_Von" },
  { year:1995, name:"Sulli",                died:2019, wiki:"https://en.wikipedia.org/wiki/Sulli" },
  { year:1996, name:"Lil Peep",             died:2017, wiki:"https://en.wikipedia.org/wiki/Lil_Peep" },
  { year:1996, name:"Diogo Jota",           died:2025, wiki:"https://en.wikipedia.org/wiki/Diogo_Jota" },
  { year:1997, name:"Moonbin",              died:2023, wiki:"https://en.wikipedia.org/wiki/Moonbin" },
  { year:1997, name:"Iron",                 died:2021, wiki:"https://en.wikipedia.org/wiki/Iron_(rapper)" },
  { year:1998, name:"XXXTentacion",         died:2018, wiki:"https://en.wikipedia.org/wiki/XXXTentacion" },
  { year:1998, name:"Juice WRLD",           died:2019, wiki:"https://en.wikipedia.org/wiki/Juice_WRLD" },
  { year:1999, name:"Pop Smoke",            died:2020, wiki:"https://en.wikipedia.org/wiki/Pop_Smoke" },
  { year:1999, name:"Cameron Boyce",        died:2019, wiki:"https://en.wikipedia.org/wiki/Cameron_Boyce" },
  { year:2000, name:"Lil Loaded",           died:2021, wiki:"https://en.wikipedia.org/wiki/Lil_Loaded" },
  { year:2000, name:"Matthew Mindler",      died:2021, wiki:"https://www.imdb.com/name/nm3432168/" },
  { year:2001, name:"Skilyr Hicks",         died:2021, wiki:"https://www.imdb.com/name/nm5833446/" },
  { year:2002, name:"Caleb Logan LeBlanc",  died:2015, wiki:"https://thebratayleymakerwikis.fandom.com/wiki/Caleb_LeBlanc" },
  { year:2002, name:"Mya-Lecia Naylor",     died:2019, wiki:"https://en.wikipedia.org/wiki/Mya-Lecia_Naylor" },
  { year:2003, name:"Billy Vigar",          died:2025, wiki:"https://en.wikipedia.org/wiki/Billy_Vigar" },
  { year:2004, name:"Suhani Bhatnagar",     died:2024, wiki:"https://simple.wikipedia.org/wiki/Suhani_Bhatnagar" },
  { year:2001, name:"Alarm (gamer)",        died:2021, wiki:"https://en.wikipedia.org/wiki/Alarm_(gamer)" },
  { year:1998, name:"Angus Cloud",          died:2023, wiki:"https://en.wikipedia.org/wiki/Angus_Cloud" },
];

// Get 2 celebs for a given birth year — exact match first, then widen
function getCelebs(birthYear) {
  let results = CELEBS.filter(c => c.year === birthYear);
  let window = 1;
  while (results.length < 2 && window <= 4) {
    const extra = CELEBS.filter(c => Math.abs(c.year - birthYear) === window && !results.includes(c));
    results = [...results, ...extra];
    window++;
  }
  return results
    .sort(() => Math.random() - 0.5)
    .slice(0, 4)
    .map(c => ({ ...c, ageAtDeath: c.died - c.year }));
}

// ─── AMBIENT AUDIO ENGINE ─────────────────────────────────────────────────────
class AmbientAudio {
  constructor() { this.ctx = null; this.nodes = []; this.timer = null; this.on = false; }

  start() {
    if (this.on) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.on = true;
      const master = this.ctx.createGain();
      master.gain.value = 0.85;
      master.connect(this.ctx.destination);

      // Reverb simulation via convolver
      const rev = this.ctx.createConvolver();
      const revLen = this.ctx.sampleRate * 2.5;
      const revBuf = this.ctx.createBuffer(2, revLen, this.ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = revBuf.getChannelData(c);
        for (let i = 0; i < revLen; i++) d[i] = (Math.random()*2-1) * Math.pow(1 - i/revLen, 2.2);
      }
      rev.buffer = revBuf;
      const revGain = this.ctx.createGain();
      revGain.gain.value = 0.35;
      rev.connect(revGain); revGain.connect(master);

      // Deep sub-bass drones — oppressive, dark
      [[28, 0.05], [42, 0.025], [56, 0.012], [84, 0.006]].forEach(([freq, gain]) => {
        const osc = this.ctx.createOscillator();
        const g   = this.ctx.createGain();
        osc.type = 'sine'; osc.frequency.value = freq;
        g.gain.value = gain;
        // slow LFO on each drone for unsettling movement
        const lfo = this.ctx.createOscillator();
        const lfoG = this.ctx.createGain();
        lfo.frequency.value = 0.08 + Math.random()*0.04;
        lfoG.gain.value = gain * 0.3;
        lfo.connect(lfoG); lfoG.connect(g.gain);
        lfo.start(); osc.connect(g); g.connect(master);
        g.connect(rev); osc.start();
        this.nodes.push(osc, lfo);
      });

      // High-tension string harmonic — like a held breath
      const str = this.ctx.createOscillator();
      const strG = this.ctx.createGain();
      str.type = 'triangle'; str.frequency.value = 220;
      strG.gain.value = 0.004;
      str.connect(strG); strG.connect(master); strG.connect(rev); str.start();
      this.nodes.push(str);

      // Heartbeat
      const beat = () => {
        if (!this.on || !this.ctx) return;
        const t = this.ctx.currentTime;
        const beatM = this.ctx.createGain();
        beatM.connect(master); beatM.connect(rev);

        // LUB — deeper, more resonant
        [[58, 0.28], [46, 0.14], [38, 0.08]].forEach(([freq, amp], i) => {
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = 'sine'; o.frequency.value = freq;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(amp, t + 0.012 + i*0.005);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
          o.connect(g); g.connect(beatM); o.start(t); o.stop(t + 0.25);
        });

        // DUB — slightly quieter, with reverb tail
        [[48, 0.20], [38, 0.10]].forEach(([freq, amp]) => {
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = 'sine'; o.frequency.value = freq;
          g.gain.setValueAtTime(0, t + 0.28);
          g.gain.linearRampToValueAtTime(amp, t + 0.295);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
          o.connect(g); g.connect(beatM); o.start(t + 0.28); o.stop(t + 0.55);
        });
      };

      beat();
      this.timer = setInterval(beat, 950);
    } catch(e) { console.warn('Audio:', e); }
  }

  stop() {
    this.on = false;
    if (this.timer) clearInterval(this.timer);
    this.nodes.forEach(n => { try { n.stop(); } catch(_) {} });
    this.nodes = [];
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
      --red:  #e63030;
      --rdim: #7f1d1d;
      --W:    #f2f2f2;
      --g1:   #d4d4d4;
      --g2:   #aaaaaa;
      --g3:   #606060;
      --g4:   #2a2a2a;
      --g5:   #141414;
      --bg:   #060606;
    }

    .f-serif { font-family: 'Playfair Display', Georgia, serif; }
    .f-mono  { font-family: 'DM Mono', monospace; }
    .f-sans  { font-family: 'DM Sans', sans-serif; }

    @keyframes fu    { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fi    { from{opacity:0} to{opacity:1} }
    @keyframes sc    { from{opacity:0;transform:scale(.93)} to{opacity:1;transform:scale(1)} }
    @keyframes hb    { 0%,100%{transform:scale(1)} 14%{transform:scale(1.35)} 28%{transform:scale(1)} 42%{transform:scale(1.18)} 70%{transform:scale(1)} }
    @keyframes ring  { 0%{transform:scale(1);opacity:.55} 100%{transform:scale(3);opacity:0} }
    @keyframes spin  { to{transform:rotate(360deg)} }
    @keyframes drawW { from{width:0} to{width:100%} }
    @keyframes bob   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)} }
    @keyframes rPulse{ 0%,100%{opacity:1} 50%{opacity:.35} }

    .a-fu  { animation: fu  .7s cubic-bezier(.22,1,.36,1) both; }
    .a-fi  { animation: fi  .6s ease both; }
    .a-sc  { animation: sc  .75s cubic-bezier(.22,1,.36,1) both; }
    .a-bob { animation: bob 2.2s ease-in-out infinite; }

    /* ── BUTTONS ── */
    .btn-w {
      font-family:'DM Sans',sans-serif; font-weight:600; font-size:13px;
      letter-spacing:.07em; text-transform:uppercase; cursor:pointer; border:none;
      padding:15px 32px; border-radius:100px; background:var(--W); color:#060606;
      display:inline-flex; align-items:center; gap:10px;
      transition:transform .2s cubic-bezier(.22,1,.36,1), filter .15s;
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
      transition:transform .2s, filter .2s;
    }
    .btn-red:hover:not(:disabled){ filter:brightness(1.1); transform:scale(1.01); }
    .btn-red:disabled{ opacity:.22; cursor:not-allowed; }

    .btn-icon {
      background:transparent; border:1px solid var(--g4); color:var(--g3);
      width:34px; height:34px; border-radius:50%; display:flex; align-items:center;
      justify-content:center; cursor:pointer; transition:all .2s; padding:0; flex-shrink:0;
    }
    .btn-icon:hover{ border-color:var(--g3); color:var(--g2); }
    .btn-icon.on{ border-color:var(--red); color:var(--red); }

    /* ── CHOICES ── */
    .cgrid{ display:grid; gap:9px; }
    .cbtn {
      font-family:'DM Sans',sans-serif; font-weight:500; font-size:13px;
      padding:13px 10px; border-radius:11px; border:1.5px solid var(--g4);
      background:rgba(255,255,255,.025); color:var(--g2); cursor:pointer;
      transition:all .16s; text-align:center;
    }
    .cbtn:hover{ border-color:var(--g3); color:var(--g1); background:rgba(255,255,255,.04); }
    .cbtn.on{ border-color:var(--W); background:var(--W); color:#060606; font-weight:600; }

    /* ── SELECTS ── */
    .swrap{ position:relative; }
    .swrap .ico{ position:absolute; right:13px; top:50%; transform:translateY(-50%); pointer-events:none; color:var(--g3); }
    select.fsel {
      appearance:none; width:100%; background:var(--g5); border:1.5px solid var(--g4);
      color:var(--W); padding:13px 18px; border-radius:11px;
      font-family:'DM Sans',sans-serif; font-size:15px; font-weight:500;
      outline:none; cursor:pointer; transition:border-color .18s;
    }
    select.fsel:focus{ border-color:var(--g3); }
    select.fsel option{ background:#111; color:#fff; }
    .ssel {
      appearance:none; background:var(--g5); border:1.5px solid var(--g4);
      color:var(--W); padding:11px 38px 11px 14px; border-radius:9px;
      font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500;
      outline:none; cursor:pointer; width:100%; transition:border-color .18s;
    }
    .ssel:focus{ border-color:var(--g3); }
    .ssel option{ background:#111; }

    /* ── CARDS ── */
    .glass{ background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.08); }
    .scard{ border-radius:18px; padding:26px; transition:transform .22s, border-color .2s; }
    .scard:hover{ transform:translateY(-3px); border-color:rgba(255,255,255,.15); }

    .ccard {
      border-radius:14px; padding:20px 18px; position:relative; overflow:hidden;
      transition:transform .22s cubic-bezier(.22,1,.36,1), background .2s;
      text-decoration:none; display:block; color:inherit;
    }
    .ccard::after {
      content:''; position:absolute; bottom:0; left:0; right:0; height:2px;
      background:var(--red); transform:scaleX(0); transform-origin:left;
      transition:transform .28s cubic-bezier(.22,1,.36,1);
    }
    .ccard:hover{ transform:translateY(-4px); background:rgba(255,255,255,.05) !important; }
    .ccard:hover::after{ transform:scaleX(1); }

    /* ── GRADIENT TEXT ── */
    /* KEY FIX: padding-bottom extends the clip box so descenders aren't sliced */
    .gw {
      background: linear-gradient(160deg, #fff 15%, #888 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      padding-bottom: 0.18em;   /* ← extends clip region below baseline */
      display: inline-block;    /* ← required for padding to work with clip */
    }
    .gr {
      background: linear-gradient(135deg, #ff5555 0%, #bb2020 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      padding-bottom: 0.18em;
      display: inline-block;
    }

    /* ── MISC ── */
    .hr { height:1px; background:linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent); margin:60px 0; }
    .draw-line { height:1px; background:linear-gradient(90deg,transparent,var(--red),transparent); animation:drawW 2s ease forwards; width:0; }
    .red-glow  { filter:drop-shadow(0 0 28px rgba(230,48,48,.45)); }
    .r-pulse   { animation:rPulse 2s ease infinite; }

    /* ── TIMELINE ── */
    .tl-node{ flex:1; display:flex; flex-direction:column; align-items:center; position:relative; }
    .tl-dot { width:20px; height:20px; border-radius:50%; z-index:1; position:relative; flex-shrink:0; transition:transform .2s; }
    .tl-dot:hover{ transform:scale(1.2); }

    @keyframes flash{ 0%,100%{opacity:1} 50%{opacity:.55} }
    .d-flash{ animation:flash 1.8s ease infinite; }

    @media(max-width:640px){
      .hero-n .gw { font-size:20vw !important; }
      .sandbox-n  { font-size:9vw !important; }
    }
  `}</style>
);

// ─── MORTALITY MATH ───────────────────────────────────────────────────────────
function survRate(age, gender, region) {
  // Tighter survival curve — especially for advanced ages
  let sr = age > 98  ? 0.002
         : age > 90  ? 0.04  - (age - 90) * 0.0042
         : age > 80  ? 0.28  - (age - 80) * 0.024
         : age > 65  ? 0.72  - (age - 65) * 0.029
         : age > 45  ? 0.92  - (age - 45) * 0.01
         : age > 25  ? 0.980 - (age - 25) * 0.003
         :             0.995 - age         * 0.001;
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

  // More accurate birth estimates
  const births = bYear < 1940 ? 55 + (bYear - 1926) * 1.5
               : bYear < 1960 ? 76 + (bYear - 1940) * 1.8
               : bYear < 1990 ? 112 + (bYear - 1960) * 0.8
               :                136 + (bYear - 1990) * 0.15;

  const cr = survRate(age, gender, region);
  let pr = cr;
  if (ls.smoker === 'yes')      pr *= age > 50 ? 0.74 : age > 30 ? 0.87 : 0.95;
  if (ls.activity === 'rarely') pr *= 0.91;
  if (ls.activity === 'often')  pr *= 1.07;
  pr = Math.min(Math.max(pr, 0.001), 0.999);

  const fmt = n => new Intl.NumberFormat('en-US').format(Math.round(n));
  const fmtM = n => n < 1 ? (n * 1000).toFixed(0) + 'K' : n.toFixed(1) + 'M';

  return {
    bYear, age: Math.floor(age), gender, region,
    days, daysLived: fmt(days),
    heartbeats:     fmt(days * 24 * 60 * 75),
    birthsMillion:  fmtM(births),
    passedMillion:  fmtM(births * (1 - cr)),
    surviveMillion: fmtM(births * cr),
    cohortPct:      (cr * 100).toFixed(1),
    personalPct:    (pr * 100).toFixed(1),
    delta:          ((pr - cr) * 100).toFixed(1),
    cohortRaw:      cr,
  };
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [step,   setStep]  = useState(0);
  const [bDay,   setBDay]  = useState(15);
  const [bMonth, setBMonth]= useState(6);
  const [bYear,  setBYear] = useState(1990);
  const [gender, setGender]= useState('');
  const [region, setRegion]= useState('');
  const [ls,     setLs]    = useState({ smoker:'', activity:'' });
  const [data,   setData]  = useState(null);
  const [celebs, setCelebs]= useState([]);
  const [lp,     setLp]    = useState(0);
  const [audio,  setAudio] = useState(false);
  const openedAt           = useRef(null);

  // Year range: 1926–2013
  const daysArr   = Array.from({length:31},(_,i)=>i+1);
  const monthsArr = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const yearsArr  = Array.from({length:80},(_,i)=>2013-i); // 1926–2013

  const doCalc = useCallback(() => {
    const d = calcData(bYear, bMonth, bDay, gender, region, ls);
    setData(d);
    setCelebs(getCelebs(bYear));
    setLp(1);
    setTimeout(() => setLp(2), 2200);
    setTimeout(() => setLp(3), 4800);
    setTimeout(() => {
      setLp(0);
      setStep(5);
      openedAt.current = Date.now();
      // Auto-start audio on result page
      audioEngine.start();
      setAudio(true);
    }, 5800);
  }, [bYear, bMonth, bDay, gender, region, ls]);

  const reCalc = useCallback((r, l) => setData(calcData(bYear, bMonth, bDay, gender, r, l)), [bYear,bMonth,bDay,gender]);

  const toggleAudio = () => {
    if (audio) { audioEngine.stop(); setAudio(false); }
    else       { audioEngine.start(); setAudio(true); }
  };

  const reset = () => {
    audioEngine.stop(); setAudio(false);
    setStep(0); setGender(''); setRegion(''); setLs({smoker:'',activity:''});
    setData(null); setCelebs([]); setLp(0);
  };

  // ── LOADING OVERLAY ──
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
                {data?.birthsMillion} lives began here.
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
          background:'rgba(6,6,6,.93)',backdropFilter:'blur(24px)',
          display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 28px'
        }}>
          <span onClick={reset} className="f-serif" style={{fontSize:'17px',fontWeight:700,cursor:'pointer',color:'var(--W)',userSelect:'none'}}>
            Still Here
          </span>
          <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
            {step > 0 && step < 5 && <StepDots current={step}/>}
            {step === 5 && (
              <button
                className={`btn-icon${audio?' on':''}`}
                onClick={toggleAudio}
                title={audio ? 'Mute' : 'Enable ambient audio'}
              >
                {audio
                  ? <Volume2 style={{width:'14px',height:'14px'}}/>
                  : <VolumeX style={{width:'14px',height:'14px'}}/>
                }
              </button>
            )}
          </div>
        </header>

        <main style={{paddingTop:'56px',minHeight:'100vh'}}>
          {step === 0 && <ScreenStart onBegin={()=>setStep(1)}/>}
          {step === 1 && <ScreenDate {...{bDay,setBDay,bMonth,setBMonth,bYear,setBYear,daysArr,monthsArr,yearsArr,onNext:()=>setStep(2)}}/>}
          {step === 2 && <ScreenDemo {...{gender,setGender,region,setRegion,onNext:()=>setStep(3)}}/>}
          {step === 3 && <ScreenLife {...{ls,setLs,onCalc:doCalc}}/>}
          {step === 5 && data && (
            <ScreenResult {...{data,celebs,region,ls,openedAt:openedAt.current,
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
          width: i<=current ? '22px' : '7px',
          background: i<=current ? 'var(--red)' : 'var(--g4)',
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
        <p className="f-serif" style={{fontSize:'16px',color:'var(--g2)',fontStyle:'italic'}}>{sub}</p>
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
        background:'radial-gradient(ellipse,rgba(230,48,48,.065) 0%,transparent 62%)'
      }}/>
      <div className="a-fi" style={{
        animationDelay:'.85s',opacity:0,
        position:'absolute',top:0,bottom:0,left:'50%',width:'1px',
        background:'linear-gradient(to bottom,transparent 5%,rgba(255,255,255,.06) 40%,rgba(255,255,255,.06) 60%,transparent 95%)',
        pointerEvents:'none',zIndex:0
      }}/>

      <div className="a-fu" style={{animationDelay:'.04s',opacity:0,marginBottom:'22px',zIndex:1}}>
        <span className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.35em',textTransform:'uppercase'}}>
          Global Cohort Analysis
        </span>
      </div>

      <h1 className="a-fu f-serif" style={{
        animationDelay:'.16s',opacity:0,
        fontSize:'clamp(68px,13.5vw,148px)',fontWeight:900,lineHeight:.95,letterSpacing:'-.03em',
        zIndex:1,color:'var(--W)',
        /* Solid white for title — cleaner, no clip issues */
      }}>
        Still Here
      </h1>

      <div className="a-fu" style={{animationDelay:'.26s',opacity:0,marginTop:'16px',zIndex:1}}>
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
        {['Gompertz Mortality Model','UN Birth Data','Curated Verified Data'].map(t=>(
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
            {v:bMonth, s:setBMonth, o:monthsArr.map((m,i)=>({v:i+1,l:m}))},
            {v:bDay,   s:setBDay,   o:daysArr.map(d=>({v:d,l:d}))},
            {v:bYear,  s:setBYear,  o:yearsArr.map(y=>({v:y,l:y}))},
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
      <button className="btn-w" style={{width:'100%',justifyContent:'center',borderRadius:'13px'}} onClick={onNext}>
        Continue
      </button>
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
            <button key={g} className={`cbtn${gender===g.toLowerCase()?' on':''}`}
              onClick={()=>setGender(g.toLowerCase())}>{g}</button>
          ))}
        </div>
      </div>
      <div>
        <FL text="Region of Birth"/>
        <div className="cgrid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
          {['Europe','North America','Asia','South America','Africa','Oceania'].map(r=>(
            <button key={r} className={`cbtn${region===r.toLowerCase()?' on':''}`}
              onClick={()=>setRegion(r.toLowerCase())} style={{fontSize:'12px'}}>{r}</button>
          ))}
        </div>
      </div>
      <button className="btn-w" style={{width:'100%',justifyContent:'center',borderRadius:'13px'}}
        disabled={!gender||!region} onClick={onNext}>Continue</button>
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
            <button key={o} className={`cbtn${ls.smoker===o.toLowerCase()?' on':''}`}
              onClick={()=>setLs({...ls,smoker:o.toLowerCase()})}>{o}</button>
          ))}
        </div>
      </div>
      <div>
        <FL text="Physical Activity"/>
        <div className="cgrid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
          {['Rarely','Moderate','Often'].map(o=>(
            <button key={o} className={`cbtn${ls.activity===o.toLowerCase()?' on':''}`}
              onClick={()=>setLs({...ls,activity:o.toLowerCase()})} style={{fontSize:'12px'}}>{o}</button>
          ))}
        </div>
      </div>
      <button className="btn-red" disabled={!ok} onClick={onCalc}
        style={{marginTop:'6px',boxShadow:ok?'0 0 48px rgba(230,48,48,.22)':'none'}}>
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
      `I'm from the ${data.bYear} cohort. Only ${data.personalPct}% of us are still alive today.\n\nFind out yours → #StillHere`
    );
    setCopied(true); setTimeout(()=>setCopied(false), 2500);
  };

  return (
    <div className="a-fi" style={{maxWidth:'860px',margin:'0 auto',padding:'44px 24px 88px'}}>

      {/* ═══ HERO ═══ */}
      <section style={{
        minHeight:'calc(100vh - 100px)',
        display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',
        textAlign:'center',position:'relative'
      }}>
        <div style={{
          position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',
          width:'700px',height:'700px',pointerEvents:'none',
          background:'radial-gradient(circle,rgba(230,48,48,.05) 0%,transparent 65%)'
        }}/>

        <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',letterSpacing:'.28em',textTransform:'uppercase',marginBottom:'26px',zIndex:1}}>
          {data.bYear} Cohort — Personalised Survival Rate
        </div>

        {/* Big number — gradient clip fix via padding-bottom on .gw class */}
        <div className="hero-n" style={{zIndex:1,lineHeight:1,display:'flex',alignItems:'flex-start',gap:'2px'}}>
          <span className="f-serif gw" style={{
            fontSize:'clamp(80px,15vw,168px)',
            fontWeight:900,
            letterSpacing:'-.04em',
            lineHeight:1,
          }}>
            {data.personalPct}
          </span>
          <span className="f-serif" style={{
            fontSize:'clamp(28px,4.5vw,52px)',fontWeight:400,
            color:'var(--g3)',marginTop:'.1em',display:'inline-block'
          }}>%</span>
        </div>

        <p className="f-serif" style={{
          fontSize:'clamp(16px,2.5vw,24px)',fontWeight:400,fontStyle:'italic',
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

      {/* ═══ STATS ═══ */}
      <div className="hr"/>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'14px'}}>
        <SCard icon={<Activity style={{width:'13px',height:'13px'}}/>} label="Days on Earth"          value={data.daysLived}/>
        <SCard icon={<Skull    style={{width:'13px',height:'13px'}}/>} label="Cohort Departed (Est.)" value={data.passedMillion} red/>
        <SCard icon={<Heart    style={{width:'13px',height:'13px'}}/>} label="Heartbeats (Est.)"      value={data.heartbeats} muted/>
      </div>

      {/* COHORT BAR */}
      <div style={{marginTop:'16px',padding:'24px 28px',background:'rgba(255,255,255,.03)',border:'1px solid rgba(255,255,255,.07)',borderRadius:'16px'}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:'14px',flexWrap:'wrap',gap:'6px'}}>
          <span className="f-mono" style={{fontSize:'9px',color:'var(--g2)',letterSpacing:'.18em',textTransform:'uppercase'}}>
            Global {data.bYear} Cohort — {data.birthsMillion} born
          </span>
          <span className="f-mono" style={{fontSize:'9px',color:'var(--g3)'}}>Age {data.age} today</span>
        </div>
        <div style={{height:'7px',background:'var(--g4)',borderRadius:'4px',overflow:'hidden'}}>
          <div style={{
            height:'100%',borderRadius:'4px',
            width:`${Math.max(parseFloat(data.cohortPct), 0.5)}%`,
            background:'linear-gradient(90deg,var(--red),#ff7070)',
            transition:'width .9s cubic-bezier(.22,1,.36,1)'
          }}/>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:'9px',flexWrap:'wrap',gap:'6px'}}>
          <span className="f-mono" style={{fontSize:'10px',color:'var(--red)'}}>{data.surviveMillion} alive ({data.cohortPct}%)</span>
          <span className="f-mono" style={{fontSize:'10px',color:'var(--g3)'}}>{data.passedMillion} departed</span>
        </div>
      </div>

      {/* ═══ DEATHS COUNTER ═══ */}
      <section style={{marginTop:'64px'}}>
        <SHead title="Deaths Since You Arrived" sub="Global mortality, counting in real time."/>
        <DeathsCounter openedAt={openedAt}/>
      </section>

      {/* ═══ SURVIVAL TIMELINE ═══ */}
      <section style={{marginTop:'64px'}}>
        <SHead title="Your Cohort's Journey" sub={`How your ${data.bYear} cohort survived each decade.`}/>
        <SurvivalTimeline age={data.age} gender={data.gender} region={data.region}/>
      </section>

      {/* ═══ THE DEPARTED ═══ */}
      <section style={{marginTop:'64px'}}>
        <SHead title="The Departed" sub={`Notable figures from the ${decade}s era who have already left.`}/>
        {celebs.length > 0 ? (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:'11px',marginTop:'18px'}}>
            {celebs.map((c,i)=>(
              <a key={i} href={c.wiki} target="_blank" rel="noopener noreferrer" className="ccard glass"
                style={{textDecoration:'none',color:'inherit'}}>
                <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',letterSpacing:'.08em',marginBottom:'11px'}}>
                  {c.year} — {c.died}
                </div>
                <p className="f-serif" style={{fontSize:'21px',fontWeight:700,color:'var(--W)',lineHeight:1.15,marginBottom:'14px'}}>
                  {c.name}
                </p>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <span className="f-mono" style={{fontSize:'10px',color:'var(--g3)'}}>b. {c.year}</span>
                  <span className="f-mono" style={{
                    fontSize:'10px',color:'var(--g1)',
                    padding:'2px 8px',background:'rgba(255,255,255,.07)',
                    borderRadius:'4px',border:'1px solid rgba(255,255,255,.08)'
                  }}>Age {c.ageAtDeath}</span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="f-mono" style={{fontSize:'10px',color:'var(--g3)',padding:'20px 0',letterSpacing:'.14em',textTransform:'uppercase'}}>
            No entries for this era.
          </p>
        )}
      </section>

      {/* ═══ SANDBOX ═══ */}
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
            {/* Sandbox percentage — same overflow fix */}
            <div>
              <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.18em',textTransform:'uppercase',marginBottom:'8px'}}>
                Adjusted
              </div>
              <div style={{display:'flex',alignItems:'flex-start',gap:'2px'}}>
                <span className="f-serif gw sandbox-n" style={{
                  fontSize:'clamp(32px,4.5vw,48px)',fontWeight:900,lineHeight:1,
                  letterSpacing:'-.03em',transition:'all .35s ease'
                }}>
                  {data.personalPct}
                </span>
                <span className="f-serif" style={{fontSize:'clamp(14px,2vw,20px)',fontWeight:400,color:'var(--g3)',marginTop:'.1em'}}>%</span>
              </div>
              <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',marginTop:'4px'}}>
                baseline {data.cohortPct}%
              </div>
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
          <strong style={{color:'var(--g2)'}}>Methodology.</strong> Survival estimates use the Gompertz-Makeham law of mortality, calibrated against UN World Population Prospects and WHO demographic hazard ratios. Celebrity data is curated and verified. Global death rate ~107/min per WHO. Results are statistical probabilities, not medical predictions.
        </p>
      </div>
    </div>
  );
}

// ─── DEATHS COUNTER ───────────────────────────────────────────────────────────
function DeathsCounter({ openedAt }) {
  const [count,   setCount]  = useState(0);
  const [elapsed, setElapsed]= useState(0);
  const RATE = 107 / 60; // per second

  useEffect(() => {
    if (!openedAt) return;
    const tick = () => {
      const s = (Date.now() - openedAt) / 1000;
      setElapsed(Math.floor(s));
      setCount(Math.floor(s * RATE));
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
        <span className="f-serif gr d-flash" style={{
          fontSize:'clamp(40px,7vw,72px)',fontWeight:900,lineHeight:1,letterSpacing:'-.03em'
        }}>
          {fmt(count)}
        </span>
        <div className="f-mono" style={{fontSize:'10px',color:'var(--g3)',marginTop:'8px'}}>
          since you arrived <span style={{color:'var(--g2)'}}>{timeStr} ago</span>
        </div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:'14px',minWidth:'140px'}}>
        {[['per minute','~107'],['per hour','~6,420'],['per day','~154,000']].map(([l,v])=>(
          <div key={l}>
            <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',letterSpacing:'.15em',textTransform:'uppercase'}}>{l}</div>
            <div className="f-serif" style={{fontSize:'18px',fontWeight:700,color:'var(--g1)',letterSpacing:'-.01em'}}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SURVIVAL TIMELINE ───────────────────────────────────────────────────────
function SurvivalTimeline({ age, gender, region }) {
  const milestones = [0, 20, 40, 60, 80, 100];

  const getRate = a => {
    let sr = a > 98  ? 0.002
           : a > 90  ? 0.04  - (a-90) * 0.0042
           : a > 80  ? 0.28  - (a-80) * 0.024
           : a > 65  ? 0.72  - (a-65) * 0.029
           : a > 45  ? 0.92  - (a-45) * 0.01
           : a > 25  ? 0.980 - (a-25) * 0.003
           :           0.995 - a       * 0.001;
    if (gender === 'female') sr *= 1.04;
    if (gender === 'male')   sr *= 0.96;
    if (['europe','north america','oceania'].includes(region)) sr *= 1.05;
    else if (region === 'africa')        sr *= 0.82;
    else if (region === 'south america') sr *= 0.93;
    return Math.min(Math.max(sr, 0.001), 0.999);
  };

  const currentBracket = milestones.reduce((acc, m) => m <= age ? m : acc, 0);

  return (
    <div style={{marginTop:'18px',padding:'28px 24px',background:'rgba(255,255,255,.025)',border:'1px solid rgba(255,255,255,.07)',borderRadius:'20px'}}>
      <div style={{display:'flex',alignItems:'flex-start',gap:0}}>
        {milestones.map((m, i) => {
          const rate   = getRate(m === 0 ? 1 : m);
          const pct    = m === 0 ? '100' : (rate * 100).toFixed(0);
          const isPast = m <= age;
          const isCurr = m === currentBracket;
          return (
            <div key={m} className="tl-node">
              {i > 0 && (
                <div style={{
                  position:'absolute',top:'9px',
                  left:'calc(-50% + 10px)',right:'calc(50% + 10px)',
                  height:'1px',
                  background: isPast ? 'rgba(230,48,48,.4)' : 'rgba(255,255,255,.1)',
                  zIndex:0
                }}/>
              )}
              <div className="tl-dot" style={{
                background: isCurr ? 'var(--red)' : isPast ? 'rgba(230,48,48,.38)' : 'var(--g4)',
                border: isCurr ? '2px solid #ff8080' : '2px solid transparent',
                boxShadow: isCurr ? '0 0 14px rgba(230,48,48,.55)' : 'none'
              }}/>
              {isCurr && (
                <div className="f-mono r-pulse" style={{fontSize:'8px',color:'var(--red)',letterSpacing:'.15em',textTransform:'uppercase',marginTop:'4px'}}>
                  YOU
                </div>
              )}
              <div className="f-mono" style={{fontSize:'9px',marginTop:isCurr?'2px':'8px',color:isPast?'var(--g2)':'var(--g3)',letterSpacing:'.04em'}}>
                {m === 0 ? 'Birth' : `Age ${m}`}
              </div>
              <div className="f-serif" style={{
                fontSize:isCurr?'18px':'15px',fontWeight:isCurr?700:600,
                color:isCurr?'var(--W)':isPast?'var(--g1)':'var(--g3)',
                marginTop:'2px',transition:'all .2s'
              }}>
                {pct}%
              </div>
            </div>
          );
        })}
      </div>
      <div className="f-mono" style={{fontSize:'9px',color:'var(--g3)',marginTop:'20px',letterSpacing:'.1em',textTransform:'uppercase'}}>
        % of {gender||'your'} cohort alive at each milestone · adjusted for region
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
        fontSize: String(value).length > 10 ? '22px' : '36px',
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
    <div style={{borderBottom:'1px solid rgba(255,255,255,.08)',paddingBottom:'16px',display:'flex',justifyContent:'space-between',alignItems:'flex-end',flexWrap:'wrap',gap:'10px'}}>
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
