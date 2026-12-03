import fs from'node:fs';
const E=a=>({e:a}),J=a=>a&&typeof a=='object';
const c0='#VALUE!',c1='#NUM!',c2='#N/A';
const O=-22091616e5;
let C=new Map(),M=new Map(),Y=new Set(),S2=new Set(),C2=[];
const K=(c,r)=>String.fromCharCode(64+c)+r,B=n=>n.slice(1);
function v(k){if(Y.has(k))return E('#CIRC!');if(M.has(k))return M.get(k);if(S2.has(k)){for(let j of C2.slice(C2.indexOf(k)))Y.add(j);return E('#CIRC!')}S2.add(k);C2.push(k);let x;try{x=e(C.get(k).a)}catch(c){x=E(c)}C2.pop();S2.delete(k);M.set(k,x);return x}
function g(c,r){let k=K(c,r),l=C.get(k);return!l?null:l.f?v(k):l.v}
function p(s){if(s[0]=='='){let a;try{a=P(s.slice(1))}catch(_){a=['w','']}return{f:1,a}}if(s[0]=="'")return{f:0,v:s.slice(1)};if(s=='TRUE'||s=='FALSE')return{f:0,v:s=='TRUE'};if(/^-?\d+(\.\d+)?$/.test(s))return{f:0,v:+s};return{f:0,v:s}}
function T(s){let t=[];
for(let m of s.match(/"([^"]|"")*"|\$?[A-Za-z]+\$?\d*|\d+\.?\d*|\.\d+|<>|<=|>=|[^\s]/g)||[]){
if(m[0]=='"')t.push(['s',m.slice(1,-1).replace(/""/g,'"')]);
else if(/^\d/.test(m)||m[0]=='.')t.push(['n',+m]);
else if(/^[A-Za-z$]/.test(m)){let x=m.replace(/\$/g,'').toUpperCase();t.push(/^[A-Z]\d+$/.test(x)?['r',x.charCodeAt(0)-64,+x.slice(1)]:['w',x])}
else t.push(['o',m])}
t.push(['o','']);return t}
function P(s){let t=T(s),q=0;
function G(p){let h=t[q++],x;
if(h[0]=='n'||h[0]=='s')x=[h[0],h[1]];
else if(h[0]=='r'){x=['r',h[1],h[2],h[1],h[2]];if(t[q][1]==':'){q++;let u=t[q++];if(u[0]!='r')throw 0;x=['g',Math.min(h[1],u[1]),Math.min(h[2],u[2]),Math.max(h[1],u[1]),Math.max(h[2],u[2])]}}
else if(h[0]=='w'){let W=h[1];
if(W=='TRUE'||W=='FALSE')x=['b',W=='TRUE'];
else if(t[q][1]=='('){q++;let A=[];while(!(t[q][0]=='o'&&t[q][1]==')')){A.push(G(0));if(t[q][1]==',')q++}q++;x=['c',W,A]}
else x=['w',W]}
else if(h[0]=='o'&&h[1]=='('){x=G(0);q++}
else if(h[0]=='o'&&(h[1]=='-'||h[1]=='+'))x=['u',h[1],G(7)];
else throw 0;
while(t[q][1]=='%'){q++;x=['p',x]}
for(;;){let o=t[q],b={'^':6,'*':5,'/':5,'+':4,'-':4,'&':3,'=':2,'<':2,'>':2}[o[1][0]]||0;if(b<=p)break;q++;x=['o',o[1],x,G(b)]}
return x}
let r=G(0);if(t[q][1]!=='')throw 0;return r}
const N=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
function t(x){if(x===null)return 0;if(typeof x=='number')return x;if(typeof x=='boolean')return x?1:0;let s=x.trim();if(!N.test(s))throw c0;return s.endsWith('%')?+s.slice(0,-1)/100:+s}
function z(x){return x===null?'':typeof x=='string'?x:typeof x=='boolean'?x?'TRUE':'FALSE':''+(+x.toPrecision(15))}
function b(x){if(typeof x=='boolean')return x;if(x===null)return false;if(typeof x=='number')return!!x;let l=x.toLowerCase();if(l=='true')return true;if(l=='false')return false;throw c0}
function q(a,b){let d=y=>typeof y=='number'?0:typeof y=='string'?'':false;if(a===null)a=d(b);if(b===null)b=d(a);let r=typeof a=='number'?0:typeof a=='string'?1:2,s=typeof b=='number'?0:typeof b=='string'?1:2;if(r!=s)return r<s?-1:1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function L(x,A,o){let l=-1;for(let i=0;i<A.length;i++){let v=A[i];if(v===null||J(v)||typeof v!==typeof x)continue;let d=q(v,x);if(o==0){if(d==0)return i}else{if(o==1?d>0:d<0)break;l=i}}return l}
function R(n){let[a,b,c,d]=B(n),o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(g(x,r));return o}
function X(a,i){return Math.trunc(t(e(a[i])))}
function Q(a,l,h){if(a.length<l||a.length>h)throw c0}
function O2(n){if(n[0]!='r'&&n[0]!='g')throw c0;return B(n)}
function G2(c,r){let x=g(c,r);if(J(x))throw x.e;return x}
function e(n){switch(n[0]){
case'n':case's':case'b':return n[1];
case'w':throw '#NAME?';
case'r':return G2(n[1],n[2]);
case'g':throw c0;
case'p':{let r=t(e(n[1]))/100;if(!isFinite(r))throw c1;return r}
case'u':{if(n[1]=='+')return e(n[2]);let r=-t(e(n[2]));if(!isFinite(r))throw c1;return r}
case'o':return H(n);
case'c':return S(n[1],n[2])}}
function H(n){let o=n[1],a=e(n[2]),c=e(n[3]);if(o=='&')return z(a)+z(c);if(!'+-*/^&'.includes(o)){let d=q(a,c);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}let x=t(a),y=t(c);if(o=='/'&&y==0)throw '#DIV/0!';if(o=='^'&&x==0&&y==0)throw c1;if(o=='^'&&x==0&&y<0)throw c4;let r={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':Math.pow(x,y)}[o];if(!isFinite(r))throw c1;return r}
function A(a,m){if(!a.length)throw c0;let s=0,k=0,i=Infinity,j=-Infinity,d=x=>{s+=x;k++;if(x<i)i=x;if(x>j)j=x;if(!isFinite(s))throw c1};for(let n of a){if(n[0]=='r'||n[0]=='g'){for(let v of R(n)){if(J(v))throw v.e;if(typeof v=='number')d(v)}}else d(t(e(n)))}if(m==1&&!k)throw '#DIV/0!';return m==0?s:m==1?s/k:m==2?(k?i:0):k?j:0}
function S(n,a){
let i=['SUM','AVERAGE','MIN','MAX'].indexOf(n);if(i>=0)return A(a,i);
if(n=='COUNT'){Q(a,1,99);let k=0;for(let x of a){if(x[0]=='r'||x[0]=='g'){for(let v of R(x))if(typeof v=='number')k++}else{try{let v=e(x);if(typeof v=='number'||typeof v=='boolean')k++;else if(typeof v=='string'&&N.test(v.trim()))k++}catch(_){}}}return k}
if(n=='IF'){Q(a,2,3);return b(e(a[0]))?e(a[1]):a.length==3?e(a[2]):false}
if(n=='CONCAT'){Q(a,1,99);let o='';for(let x of a){if(x[0]=='r'||x[0]=='g'){for(let v of R(x)){if(J(v))throw v.e;o+=z(v)}}else o+=z(e(x))}return o}
if(n=='LEFT'||n=='RIGHT'){Q(a,1,2);let s=z(e(a[0])),k=1;if(a.length==2)k=X(a,1);if(k<0)throw c0;return n=='LEFT'?s.slice(0,k):k?s.slice(-k):''}
if(n=='LEN'){Q(a,1,1);return z(e(a[0])).length}
if(n=='VLOOKUP'){Q(a,3,4);let v=e(a[0]);if(v===null)throw c2;let B2=O2(a[1]),y=X(a,2),o=true;if(a.length==4)o=b(e(a[3]));if(y<1)throw c0;if(y>B2[2]-B2[0]+1)throw '#REF!';let ix=L(v,R(['g',B2[0],B2[1],B2[0],B2[3]]),o?1:0);if(ix<0)throw c2;return G2(B2[0]+y-1,B2[1]+ix)}
if(n=='INDEX'){Q(a,2,3);let B2=O2(a[0]),H=B2[3]-B2[1]+1,W=B2[2]-B2[0]+1,i=X(a,1),j=1;if(a.length==3)j=X(a,2);else if(H==1&&W>1){j=i;i=1}if(i<1||j<1)throw c0;if(i>H||j>W)throw '#REF!';return G2(B2[0]+j-1,B2[1]+i-1)}
if(n=='MATCH'){Q(a,2,3);let v=e(a[0]);if(v===null)throw c2;let B2=O2(a[1]),y=1;if(a.length==3)y=Math.sign(X(a,2));if(B2[3]>B2[1]&&B2[2]>B2[0])throw c2;let ix=L(v,R(a[1]),y);if(ix<0)throw c2;return ix+1}
if(n=='DATE'){Q(a,3,3);let h=[X(a,0),X(a,1),X(a,2)];if(h[0]<1900||h[0]>9999)throw c1;let s=(Date.UTC(h[0],h[1]-1,h[2])-O)/864e5;if(s<61||s>2958465)throw c1;return s}
let j=['YEAR','MONTH','DAY'].indexOf(n);if(j>=0){Q(a,1,1);let f=Math.floor(t(e(a[0])));if(f<61||f>2958465)throw c1;let d=new Date(O+864e5*f);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][j]}
throw '#NAME?'}
function w(x){return x===null?'0':J(x)?x.e:typeof x=='number'?''+x:typeof x=='string'?JSON.stringify(x):x?'TRUE':'FALSE'}
function U(a,b){for(let id of fs.readdirSync(a)){try{let L=fs.readFileSync(a+'/'+id+'/workbook.txt','utf8').split('\n');C=new Map();M=new Map();Y=new Set();S2=new Set();C2=[];let o=[];L.forEach(l=>{let[k,s]=l.split('\t');if(k){let c=p(s||'');C.set(k,c);if(c.f)o.push(k)}});let R2=o.map(k=>k+'\t'+w(v(k))),f=b+'/'+id;fs.mkdirSync(f,{recursive:true});fs.writeFileSync(f+'/values.txt',R2.join('\n')+'\n')}catch(_){}}}
U(process.env.MAKEFUN_INPUT_DIR||'/input',process.env.MAKEFUN_OUTPUT_DIR||'/output');
