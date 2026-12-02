import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const Q=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const[V,D,R,N,A,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const e=v=>v?.e,X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,P=s=>[s.charCodeAt(0)-64,+s.slice(1)],H=-2209161600000;
function G(src){const ts=[];let m,i=0;Q.lastIndex=0;while(Q.lastIndex<src.length&&(m=Q.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v,bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(P);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m'];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const x=cmp();return i++,x};
const pct=()=>{let a=op('-')||op('+')?['n',ts[i++][5],pct()]:prim();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
function workbook(text){
const S=new Map(),W=[];
for(const line of text.split('\n').filter(l=>l)){
const[ref,u]=line.split('\t'),[a,r]=P(ref),x={};
if(u[0]==='=')x.ast=G(u.slice(1)),W.push([ref,a,r]);
else x.v=u[0]==="'"?u.slice(1):u==='TRUE'?true:u==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(u)?+u:u;
S.set(r*32+a,x)}
const g=(a,r)=>{const x=S.get(r*32+a);if(!x)return null;if(!x.ast)return x.v;if('v'in x)return x.v;if(x.s)throw C;x.s=1;let v;try{v=E(x.ast)??0}catch(t){if(t!==C)throw t;v=C}x.s=0;x.v=v;return x.v};
const i=v=>typeof v==='number',r=v=>typeof v==='string',x=v=>typeof v==='boolean';
const n=v=>i(v)?v:v===null?0:e(v)?v:x(v)?v?1:0:(m=>m===null?V:+m[1]/(m[2]==='%'?100:1))(X.exec(v));
const s=v=>r(v)?v:v===null?'':e(v)?v:x(v)?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const b=v=>x(v)?v:e(v)?v:v===null?false:i(v)?v!==0:/^TRUE$/i.test(v)?true:/^FALSE$/i.test(v)?false:V;
const f=v=>isFinite(v)?v:U,k=v=>i(v)?0:r(v)?1:2;
const d=(a,b)=>{a=a??(i(b)?0:r(b)?'':false);b=b??(i(a)?0:r(a)?'':false);const u=k(a),v=k(b);if(u!==v)return u<v?-1:1;if(u===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const z=(a,b)=>a!==null&&b!==null&&!e(a)&&!e(b)&&k(a)===k(b);
const q=n=>n[0]==='g'?n[1]:null;
const h=y=>{const o=[];for(let r=y[1];r<=y[3];r++)for(let a=y[0];a<=y[2];a++)o.push(g(a,r));return o};
const t=a=>{const v=n(E(a));return e(v)?v:Math.trunc(v)};
const F=(a,l,h)=>a.length<l||a.length>h;
const m=a=>{const o=[];let v;for(const x of a){const y=q(x);if(y!==null){for(const v of h(y)){if(e(v))return v;i(v)&&o.push(v)}}else if(e(v=n(E(x))))return v;else o.push(v)}return o};
const l=(v,x,t)=>{let f=-1;for(let k=0;k<x.length;k++){const y=x[k];if(!z(y,v))continue;const o=d(y,v);if(t===0){if(o===0)return k}else if(t*o<=0)f=k;else break}return f};
const y=(a,i)=>{if(F(a,1,2))return V;const w=s(E(a[0]));if(e(w))return w;const x=a.length===2?t(a[1]):1;if(e(x))return x;if(x<0)return V;return i?w.slice(0,x):x===0?'':w.slice(-x)};
const j=(a,k)=>{if(F(a,1,1))return V;let x=n(E(a[0]));if(e(x))return x;if((x=Math.floor(x))<61||x>2958465)return U;const t=new Date(H+x*86400000);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const o=(a,g)=>{const x=m(a);return e(x)?x:g(x)};
const J={
SUM:a=>o(a,x=>f(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>o(a,x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):D),
MIN:a=>o(a,x=>x.length?Math.min(...x):0),
MAX:a=>o(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let o=0;for(const w of a){const y=q(w);if(y!==null){for(const v of h(y))if(i(v))o++}else{const v=E(w);if(i(v))o++;else if(x(v)||(r(v)&&!e(n(v))))o++}}return o},
IF:a=>{if(F(a,2,3))return V;const x=b(E(a[0]));if(e(x))return x;return x?E(a[1]):a.length===3?E(a[2]):false},
VLOOKUP:a=>{if(F(a,3,4))return V;const v=E(a[0]);if(e(v))return v;if(v===null)return A;const u=q(a[1]);if(u===null)return V;const c=t(a[2]);if(e(c))return c;const p=a.length===4?b(E(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>u[2]-u[0]+1)return R;const k=l(v,h([u[0],u[1],u[0],u[3]]),p?1:0);return k<0?A:g(u[0]+c-1,u[1]+k)},
INDEX:a=>{if(F(a,2,3))return V;const u=q(a[0]);if(u===null)return V;let r=t(a[1]);if(e(r))return r;let c=1;if(a.length===3){c=t(a[2]);if(e(c))return c}else if(u[1]===u[3]&&u[2]>u[0]){c=r;r=1}if(r<1||c<1)return V;if(r>u[3]-u[1]+1||c>u[2]-u[0]+1)return R;return g(u[0]+c-1,u[1]+r-1)},
MATCH:a=>{if(F(a,2,3))return V;const v=E(a[0]);if(e(v))return v;if(v===null)return A;const u=q(a[1]);if(u===null)return V;let y=1;if(a.length===3){y=t(a[2]);if(e(y))return y;y=Math.sign(y)}if(u[1]!==u[3]&&u[0]!==u[2])return A;const k=l(v,h(u),y);return k<0?A:k+1},
CONCAT:a=>{let o='';for(const x of a){const y=q(x);for(const v of y!==null?h(y):[E(x)]){const t=s(v);if(e(t))return t;o+=t}}return o},
LEFT:a=>y(a,1),
RIGHT:a=>y(a,0),
LEN:a=>{if(F(a,1,1))return V;const t=s(E(a[0]));return e(t)?t:t.length},
DATE:a=>{if(F(a,3,3))return V;const p=a.map(t);for(const v of p)if(e(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const v=(Date.UTC(y,m-1,d)-H)/86400000;return v<61||v>2958465?U:v},
YEAR:a=>j(a,0),
MONTH:a=>j(a,1),
DAY:a=>j(a,2)};
function B(o,a,b){
if(o==='&'){const u=s(a);if(e(u))return u;const v=s(b);return e(v)?v:u+v}
if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const t=d(a,b);return o.includes(t===0?'=':t<0?'<':'>')}
const x=n(a);if(e(x))return x;
const y=n(b);if(e(y))return y;
if(o==='^'){if(x===0)return y===0?U:y<0?D:0;const p=x**y;return p!==p?U:f(p)}
return{'+':f(x+y),'-':f(x-y),'*':f(x*y),'/':y===0?D:f(x/y)}[o]}
function E(z){
const k=z[0];
if(k==='l')return z[1];
if(k==='m')return N;
if(k==='g')return z[2]?g(z[1][0],z[1][1]):V;
if(k==='n'){const v=E(z[2]);if(z[1]==='+')return v;const x=n(v);return e(x)?x:x===0?0:-x}
if(k==='p'){const x=n(E(z[1]));return e(x)?x:x/100}
if(k==='f')return J[z[1]]?J[z[1]](z[2]):N;
return B(z[1],E(z[2]),E(z[3]))}
const T=v=>e(v)?v.e:r(v)?JSON.stringify(v):x(v)?(v?'TRUE':'FALSE'):v===null?'0':''+v;
return W.map(w=>w[0]+'\t'+T(g(w[1],w[2]))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',workbook(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
