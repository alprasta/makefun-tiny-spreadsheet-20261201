import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,D0,RF,NM,NA,NU,CI]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v?.e;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Z][1-9]\d*(?::[A-Z][1-9]\d*)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const cv=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const rg=s=>{let[a,b]=s.split(':'),p=cv(a);if(!b)return[1,p[0],p[1]];let q=cv(b),x=[p[0],q[0]].sort((a,b)=>a-b),y=[p[1],q[1]].sort((a,b)=>a-b);return[2,x[0],y[0],x[1],y[1]]};
function ps(s){
let t=[...s.replaceAll('$','').matchAll(TK)],i=0;
const op=v=>t[i]&&t[i][5]==v;
const ar=()=>{i++;let g=[];while(!op(')'))g.push(ex(0)),op(',')&&i++;i++;return g};
function ex(p){
let x=t[i++],a;
if(x[5]=='('){a=ex(0);i++}
else if('-+'.includes(x[5]))a=[4,x[5],ex(50)];
else if(x[1]!=null)a=[0,+x[1]];
else if(x[2]!=null)a=[0,x[2].slice(1,-1).replaceAll('""','"')];
else if(x[3]!=null)a=rg(x[3]);
else if(x[4]!=null){let w=x[4].toUpperCase();a=op('(')?[6,w,ar()]:({TRUE:[0,true],FALSE:[0,false]})[w]||[7,w]}
while(t[i]){let L='1112334456'['=<>&+-*/^%'.indexOf((t[i][5]||' ')[0])]*10||0;if(L<=p)break;let o=t[i++][5];a=o=='%'?[5,a]:[3,o,a,ex(L+1)]}
return a}
return ex(0)}
const EP=Date.UTC(1899,11,30);
const df=(y,m,d)=>(Date.UTC(y,m-1,d)-EP)/864e5;
const cf=s=>{let d=new Date(EP+s*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,u;
const TN=v=>v===+v?v:v===null?0:e(v)?v:v===!!v?+v:(m=NR.exec(v))?m[4]?+m[1]/100:+m[1]:V;
const TT=v=>v===v+''?v:v===null?'':e(v)?v:v===!!v?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const TB=v=>v===!!v?v:e(v)?v:v===null?false:v===+v?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:V;
const fin=x=>isFinite(x)?x:NU;
const rk=v=>v===+v?0:v===v+''?1:2;
const od=(a,b)=>{a===null&&(a=[0,'',false][rk(b)]),b===null&&(b=[0,'',false][rk(a)]);let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const ck=(a,l,h)=>a.length<l||a.length>h;
function wb(txt){
let M=[],F=[];
for(let ln of txt.split('\n')){if(!ln)continue;let[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)&31,r=+rf.slice(1),x={c,r,rf};ct[0]=='='?(x.a=ps(ct.slice(1)),F.push(x)):x.v=ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;M[r*32+c]=x}
const gv=(c,r)=>{let x=M[r*32+c];if(!x||!x.a)return x?x.v:null;if(x.v!==undefined)return x.v;if(x.b)return CI;x.b=1;x.v=ev(x.a)??0;x.b=0;return x.v};
const cl=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o};
const lk=(v,l,t)=>{let f=-1;for(let k in l){let x=l[k];if(x===null||e(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return+k;f=+k}else if(t)break}return f};
const wn=x=>{let v;return e(v=TN(ev(x)))?v:v|0};
const ag=(a,k)=>{let x=[];for(let n of a){let q=rc(n);if(q){for(let v of cl(q)){if(e(v))return v;if(v===+v)x.push(v)}}else{let v=TN(ev(n));if(e(v))return v;x.push(v)}}if(k<2){let s=0;for(let v of x)s+=v;return k==0?fin(s):x.length?fin(s/x.length):D0}return x.length?Math[k==2?'min':'max'](...x):0};
const sd=(a,l)=>{if(ck(a,1,2))return V;let t=TT(ev(a[0]));if(e(t))return t;let n;if(e(n=a[1]?wn(a[1]):1))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(ck(a,1,1))return V;let n;if(e(n=TN(ev(a[0]))))return n;n=Math.floor(n);return n<61||n>2958465?NU:cf(n)[k]};
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cl(q))if(v===+v)n++}else{let v=ev(x);if(v===+v||v===!!v||v===v+''&&!e(TN(v)))n++}}return n},
IF:a=>{if(ck(a,2,3))return V;let c;if(e(c=TB(ev(a[0]))))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return V;let v=ev(a[0]);if(e(v))return v;if(v===null)return NA;let q=rc(a[1]);if(!q)return V;let c=wn(a[2]);if(e(c))return c;let ap;if(e(ap=a[3]?TB(ev(a[3])):true))return ap;if(c<1||c>q[3]-q[1]+1)return c<1?V:RF;let k=lk(v,cl([2,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?NA:gv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ck(a,2,3))return V;let q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(e(r))return r;let c=1;if(a[2]&&e(c=wn(a[2])))return c;else if(q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return gv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ck(a,2,3))return V;let v=ev(a[0]);if(e(v))return v;if(v===null)return NA;let q=rc(a[1]);if(!q)return V;let t=1;if(a[2]){if(e(t=wn(a[2])))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return NA;let k=lk(v,cl(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='',t;for(let x of a){let q=rc(x);for(let v of q?cl(q):[ev(x)]){if(e(t=TT(v)))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return V;let t;return e(t=TT(ev(a[0])))?t:t.length},
DATE:a=>{if(ck(a,3,3))return V;let p=a.map(wn),w=p.find(e);if(w)return w;let[y,m,d]=p;if(y<1900||y>9999)return NU;let s=df(y,m,d);return s<61||s>2958465?NU:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return gv(n[1],n[2]);
case 2:return V;
case 7:return NM;
case 4:{let v=ev(n[2]);return n[1]=='+'?v:(v=TN(v),e(v)?v:-v||0)}
case 5:{let x;return e(x=TN(ev(n[1])))?x:x/100}
case 6:return FN[n[1]]?FN[n[1]](n[2]):NM;
case 3:{let o=n[1],a=ev(n[2]),b=ev(n[3]),p;if(o=='&')return e(a=TT(a))?a:e(b=TT(b))?b:a+b;if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;let w=od(a,b);return[w==0,w!=0,w<0,w>0,w<=0,w>=0][['=','<>','<','>','<=','>='].indexOf(o)]}if(e(a=TN(a)))return a;if(e(b=TN(b)))return b;if(o!='^')return o=='+'?fin(a+b):o=='-'?fin(a-b):o=='*'?fin(a*b):b==0?D0:fin(a/b);return a==0&&b==0?NU:a==0&&b<0?D0:(p=a**b)!=p?NU:fin(p)}}}
const fm=v=>e(v)?v.e:v===!!v?v?'TRUE':'FALSE':v===v+''?'"'+v+'"':''+v;
return F.map(x=>x.rf+'\t'+fm(gv(x.c,x.r))+'\n').join('')}
for(let id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
