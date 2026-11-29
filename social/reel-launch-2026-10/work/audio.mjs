import fs from 'fs';
const SR = 44100, DUR = 19.0, N = Math.round(SR * DUR);
const L = new Float32Array(N), R = new Float32Array(N);
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const env = (t,a,d,s,relStart,rel,sl=0.7)=>{ // simple ADSR by absolute time within a note window
  if(t<0) return 0; if(t<a) return t/a; if(t<a+d) return 1-(1-sl)*((t-a)/d);
  if(t<relStart) return sl; if(t<relStart+rel) return sl*(1-(t-relStart)/rel); return 0; };
const nf = (semisFromA4)=>440*Math.pow(2,semisFromA4/12);
// key: A major. chord notes (semis from A4): A2=-24, E3=-17, C#4=-8? use nice spread
const pad = [nf(-24), nf(-17), nf(-12), nf(-5)]; // A2 E3 A3 C#4-ish (A, E, A, Db)
const padBright = [nf(-12), nf(-5), nf(0), nf(4)]; // higher on resolve

function addTone(buf, freq, start, len, amp, decay, partials=[[1,1],[2,0.4],[3,0.18]]){
  const s0=Math.floor(start*SR), s1=Math.min(N,Math.floor((start+len)*SR));
  for(let i=s0;i<s1;i++){ const t=(i-s0)/SR; let v=0; for(const [h,a] of partials) v+=a*Math.sin(2*Math.PI*freq*h*t); const e=Math.exp(-t*decay); buf[i]+=amp*e*v; }
}
function addPad(freqs, start, len, amp){
  const s0=Math.floor(start*SR), s1=Math.min(N,Math.floor((start+len)*SR));
  for(let i=s0;i<s1;i++){ const t=(i-s0)/SR; const swell=0.6+0.4*Math.sin(2*Math.PI*0.12*t - Math.PI/2);
    let v=0; for(const f of freqs){ v+=Math.sin(2*Math.PI*f*t)+0.3*Math.sin(2*Math.PI*f*2*t); }
    v/=freqs.length; const fade=Math.min(1,t/1.0)*Math.min(1,(len-t)/1.0);
    const s=amp*swell*fade*v; L[i]+=s*0.95; R[i]+=s; }
}
function kick(start, amp){
  const s0=Math.floor(start*SR), len=0.14, s1=Math.min(N,s0+Math.floor(len*SR));
  for(let i=s0;i<s1;i++){ const t=(i-s0)/SR; const f=55*Math.pow(0.5,t*18)+40; const e=Math.exp(-t*22); const v=amp*e*Math.sin(2*Math.PI*f*t); L[i]+=v; R[i]+=v; }
}
function pluck(freq, start, amp){
  const s0=Math.floor(start*SR), len=0.5, s1=Math.min(N,s0+Math.floor(len*SR));
  for(let i=s0;i<s1;i++){ const t=(i-s0)/SR; const e=Math.exp(-t*7); const v=amp*e*(Math.sin(2*Math.PI*freq*t)+0.3*Math.sin(2*Math.PI*freq*2*t)); L[i]+=v*0.9; R[i]+=v; }
}
function whoosh(start, amp){
  const s0=Math.floor(start*SR), len=0.45, s1=Math.min(N,s0+Math.floor(len*SR));
  let lp=0;
  for(let i=s0;i<s1;i++){ const t=(i-s0)/SR; const e=Math.sin(Math.PI*clamp(t/len,0,1)); const nz=(Math.random()*2-1); lp=lp*0.75+nz*0.25; const v=amp*e*lp; L[i]+=v; R[i]+=v*0.9; }
}
function chime(baseFreq, start, amp){
  const parts=[[1,1],[2,0.6],[3,0.35],[4.2,0.2],[5.4,0.12]];
  const s0=Math.floor(start*SR), len=1.6, s1=Math.min(N,s0+Math.floor(len*SR));
  for(let i=s0;i<s1;i++){ const t=(i-s0)/SR; let v=0; for(const [h,a] of parts){ v+=a*Math.sin(2*Math.PI*baseFreq*h*t)*Math.exp(-t*(2+h*0.6)); } const s=amp*v; L[i]+=s; R[i]+=s*0.95; }
}

// --- arrangement ---
addPad(pad, 0.0, 16.6, 0.10);           // bed under most of the video
addPad(padBright, 16.4, 2.6, 0.13);      // resolve on CTA
// beat pulse, builds in the product section
for(let b=0;b*0.5<18.6;b++){ const t=b*0.5; let amp=0; if(t>=3.0&&t<6.5)amp=0.10; if(t>=6.5&&t<16.5)amp=0.17; if(t>=16.5)amp=0.12; if(amp>0) kick(t, amp); }
// arpeggio pluck during product beats
const arp=[nf(0),nf(4),nf(7),nf(11)]; // A C# E G# up
for(let i=0;i*0.25<16.4;i++){ const t=6.6+i*0.25; if(t>=6.6&&t<16.4) pluck(arp[i%arp.length], t, 0.05); }
// transitions
[3.0,6.5,10.5,14.0,16.5].forEach(t=>whoosh(t-0.12, 0.09));
// chimes on money moments
chime(nf(12), 4.35, 0.20);   // reveal settle (high A)
chime(nf(16), 8.85, 0.22);   // eligible result (C#)
chime(nf(19), 16.75, 0.18);  // CTA sparkle (E)

// master: soft limit + gentle fade out tail
for(let i=0;i<N;i++){ const fo = i> N-0.4*SR ? (N-i)/(0.4*SR) : 1; L[i]=Math.tanh(L[i]*1.1)*0.9*fo; R[i]=Math.tanh(R[i]*1.1)*0.9*fo; }

// write WAV 16-bit stereo
const bytesPerSample=2, ch=2, dataLen=N*ch*bytesPerSample;
const buf=Buffer.alloc(44+dataLen);
buf.write('RIFF',0); buf.writeUInt32LE(36+dataLen,4); buf.write('WAVE',8);
buf.write('fmt ',12); buf.writeUInt32LE(16,16); buf.writeUInt16LE(1,20); buf.writeUInt16LE(ch,22);
buf.writeUInt32LE(SR,24); buf.writeUInt32LE(SR*ch*bytesPerSample,28); buf.writeUInt16LE(ch*bytesPerSample,32); buf.writeUInt16LE(16,34);
buf.write('data',36); buf.writeUInt32LE(dataLen,40);
let o=44; for(let i=0;i<N;i++){ for(const b of [L[i],R[i]]){ const s=Math.max(-1,Math.min(1,b)); buf.writeInt16LE((s*32767)|0,o); o+=2; } }
fs.writeFileSync('audio.wav', buf);
console.log('audio.wav', (dataLen/1e6).toFixed(1)+'MB');
