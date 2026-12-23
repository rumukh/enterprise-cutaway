(()=>{var np=Object.defineProperty;var Pu=n=>{throw TypeError(n)};var ip=(n,t,e)=>t in n?np(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var vi=(n,t,e)=>ip(n,typeof t!="symbol"?t+"":t,e),rp=(n,t,e)=>t.has(n)||Pu("Cannot "+e);var Lu=(n,t,e)=>t.has(n)?Pu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(n):t.set(n,e);var Du=(n,t,e)=>(rp(n,t,"access private method"),e);var Me={mesh:"crew.bin?v=448bed6ccf285bc8",skin:"crew-skin.webp?v=dac615a1592b9cc0",hair:"crew-hair.webp?v=50899fbf7b27ffca"};var pr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},af=0,lh=1,lf=2;var ch=1,cf=2,Ai=3,li=0,xn=1,Ne=2,fi=0,Lr=1,hh=2,uh=3,fh=4,fl=5,_i=100,hf=101,uf=102,ff=103,df=104,pf=200,Oo=201,mf=202,gf=203,Ga=204,Ha=205,xf=206,vf=207,_f=208,yf=209,bf=210,Mf=211,Sf=212,wf=213,Tf=214,dl=0,pl=1,ml=2,Dr=3,gl=4,xl=5,vl=6,_l=7,dh=0,Af=1,Ef=2,Yi=0,Cf=1,Rf=2,If=3,yl=4,Pf=5,Lf=6,Df=7;var ph=300,Wr=301,Xr=302,bl=303,Ml=304,Bo=306,Ms=1e3,cr=1001,ka=1002,en=1003,Uf=1004;var zo=1005;var sn=1006,Sl=1007;var Ei=1008;var Kn=1009,mh=1010,gh=1011,Ns=1012,wl=1013,Ci=1014,vn=1015,Ri=1016,Tl=1017,Al=1018,Os=1020,xh=35902,vh=35899,_h=1021,yh=1022,En=1023,Ss=1026,Bs=1027,zs=1028,El=1029,bh=1030,Cl=1031;var Rl=1033,Vo=33776,Go=33777,Ho=33778,ko=33779,Il=35840,Pl=35841,Ll=35842,Dl=35843,Ul=36196,Fl=37492,Nl=37496,Ol=37808,Bl=37809,zl=37810,Vl=37811,Gl=37812,Hl=37813,kl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Zl=37819,Kl=37820,$l=37821,Jl=36492,jl=36494,Ql=36495,tc=36283,ec=36284,nc=36285,ic=36286;var mo=2300,Wa=2301,Va=2302,jc=2400,Qc=2401,th=2402;var Ff=3200,Nf=3201;var Mh=0,Of=1,Zi="",ke="srgb",Ur="srgb-linear",go="linear",ve="srgb";var Ir=7680;var eh=519,Bf=512,zf=513,Vf=514,Wo=515,Gf=516,Hf=517,kf=518,Wf=519,nh=35044;var Sh="300 es",ai=2e3,xo=2001;var yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,ho=Math.PI/180,ws=180/Math.PI;function qr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function wh(n,t){return(n%t+t)%t}function op(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function ap(n,t,e){return n!==t?(e-n)/(t-n):0}function uo(n,t,e){return(1-e)*n+e*t}function lp(n,t,e,i){return uo(n,t,1-Math.exp(-e*i))}function cp(n,t=1){return t-Math.abs(wh(n,t*2)-t)}function hp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function up(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function fp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function dp(n,t){return n+Math.random()*(t-n)}function pp(n){return n*(.5-Math.random())}function mp(n){n!==void 0&&(Uu=n);let t=Uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gp(n){return n*ho}function xp(n){return n*ws}function vp(n){return(n&n-1)===0&&n!==0}function _p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bp(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ys(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xe={DEG2RAD:ho,RAD2DEG:ws,generateUUID:qr,clamp:re,euclideanModulo:wh,mapLinear:op,inverseLerp:ap,lerp:uo,damp:lp,pingpong:cp,smoothstep:hp,smootherstep:up,randInt:fp,randFloat:dp,randFloatSpread:pp,seededRandom:mp,degToRad:gp,radToDeg:xp,isPowerOfTwo:vp,ceilPowerOfTwo:_p,floorPowerOfTwo:yp,setQuaternionFromProperEuler:bp,normalize:gn,denormalize:ys},mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*v,E=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let x=Math.sqrt(M),_=Math.atan2(x,p*E);m=Math.sin(m*_)/x,a=Math.sin(a*_)/x}let y=a*E;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-a){let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new z,Fu=new Ae,ee=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],E=r[1],M=r[4],y=r[7],x=r[2],_=r[5],w=r[8];return s[0]=o*v+a*E+l*x,s[3]=o*m+a*M+l*_,s[6]=o*p+a*y+l*w,s[1]=c*v+h*E+u*x,s[4]=c*m+h*M+u*_,s[7]=c*p+h*y+u*w,s[2]=f*v+d*E+g*x,s[5]=f*m+d*M+g*_,s[8]=f*p+d*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(r*c-h*i)*v,t[2]=(a*i-r*o)*v,t[3]=f*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new ee;function Th(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xf(){let n=vo("canvas");return n.style.display="block",n}var Nu={};function Ts(n){n in Nu||(Nu[n]=!0,console.warn(n))}function qf(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Ou=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let n={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ve&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(r.r=bs(r.r),r.g=bs(r.g),r.b=bs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zi?go:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ts("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ts("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ur]:{primaries:t,whitePoint:i,transfer:go,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),n}var he=Mp();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var as,Xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=vo("canvas")),as.width=t.width,as.height=t.height;let r=as.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ki(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sp=0,As=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ic(r[o].image)):s.push(Ic(r[o]))}else s=Ic(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Ic(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wp=0,Pc=new z,on=class n extends yi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cr,r=cr,s=sn,o=Ei,a=En,l=Kn,c=n.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=qr(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case cr:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case cr:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ph;on.DEFAULT_ANISOTROPY=1;var Ve=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,x=(p+1)/2,_=(h+f)/4,w=(u+v)/4,T=(g+m)/4;return M>y&&M>x?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=_/i,s=w/i):y>x?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=_/r,s=T/r):x<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),i=w/s,r=T/s),this.set(i,r,s,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-v)/E,this.z=(f-h)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends yi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new on(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new As(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends qa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fr=class extends on{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends on{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(s,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),_a.subVectors(this.max,io),ls.subVectors(t.a,io),cs.subVectors(t.b,io),hs.subVectors(t.c,io),nr.subVectors(cs,ls),ir.subVectors(hs,cs),Ar.subVectors(ls,hs);let e=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Ar.z,Ar.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Ar.z,0,-Ar.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Ar.y,Ar.x,0];return!Lc(e,ls,cs,hs,_a)||(e=[1,0,0,0,1,0,0,0,1],!Lc(e,ls,cs,hs,_a))?!1:(ya.crossVectors(nr,ir),e=[ya.x,ya.y,ya.z],Lc(e,ls,cs,hs,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new z,new z,new z,new z,new z,new z,new z,new z],ri=new z,va=new bi,ls=new z,cs=new z,hs=new z,nr=new z,ir=new z,Ar=new z,io=new z,_a=new z,ya=new z,Er=new z;function Lc(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Er.fromArray(n,s);let a=r.x*Math.abs(Er.x)+r.y*Math.abs(Er.y)+r.z*Math.abs(Er.z),l=t.dot(Er),c=e.dot(Er),h=i.dot(Er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tp=new bi,ro=new z,Dc=new z,Mi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tp.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(ro,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Dc)),this.expandByPoint(ro.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zi=new z,Uc=new z,ba=new z,rr=new z,Fc=new z,Ma=new z,Nc=new z,Nr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Uc.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),rr.copy(this.origin).sub(Uc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(ba),a=rr.dot(this.direction),l=-rr.dot(ba),c=rr.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Uc).addScaledVector(ba,f),d}intersectSphere(t,e){zi.subVectors(t.center,this.origin);let i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,i,r,s){Fc.subVectors(e,t),Ma.subVectors(i,t),Nc.crossVectors(Fc,Ma);let o=this.direction.dot(Nc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rr.subVectors(this.origin,t);let l=a*this.direction.dot(Ma.crossVectors(rr,Ma));if(l<0)return null;let c=a*this.direction.dot(Fc.cross(rr));if(c<0||l+c>o)return null;let h=-a*rr.dot(Nc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class n{constructor(t,e,i,r,s,o,a,l,c,h,u,f,d,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,f,d,g,v,m)}set(t,e,i,r,s,o,a,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/us.setFromMatrixColumn(t,0).length(),s=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ap,t,Ep)}lookAt(t,e,i){let r=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),sr.crossVectors(i,Dn),sr.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),sr.crossVectors(i,Dn)),sr.normalize(),Sa.crossVectors(Dn,sr),r[0]=sr.x,r[4]=Sa.x,r[8]=Dn.x,r[1]=sr.y,r[5]=Sa.y,r[9]=Dn.y,r[2]=sr.z,r[6]=Sa.z,r[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],E=i[3],M=i[7],y=i[11],x=i[15],_=r[0],w=r[4],T=r[8],S=r[12],b=r[1],A=r[5],P=r[9],N=r[13],O=r[2],V=r[6],G=r[10],H=r[14],D=r[3],C=r[7],F=r[11],B=r[15];return s[0]=o*_+a*b+l*O+c*D,s[4]=o*w+a*A+l*V+c*C,s[8]=o*T+a*P+l*G+c*F,s[12]=o*S+a*N+l*H+c*B,s[1]=h*_+u*b+f*O+d*D,s[5]=h*w+u*A+f*V+d*C,s[9]=h*T+u*P+f*G+d*F,s[13]=h*S+u*N+f*H+d*B,s[2]=g*_+v*b+m*O+p*D,s[6]=g*w+v*A+m*V+p*C,s[10]=g*T+v*P+m*G+p*F,s[14]=g*S+v*N+m*H+p*B,s[3]=E*_+M*b+y*O+x*D,s[7]=E*w+M*A+y*V+x*C,s[11]=E*T+M*P+y*G+x*F,s[15]=E*S+M*N+y*H+x*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+v*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-e*l*u+e*a*f+r*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],E=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,x=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,_=e*E+i*M+r*y+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/_;return t[0]=E*w,t[1]=(v*f*s-u*m*s-v*r*d+i*m*d+u*r*p-i*f*p)*w,t[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*p+i*l*p)*w,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*w,t[4]=M*w,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*w,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*w,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*d+e*l*d)*w,t[8]=y*w,t[9]=(g*u*s-h*v*s-g*i*d+e*v*d+h*i*p-e*u*p)*w,t[10]=(o*v*s-g*a*s+g*i*c-e*v*c-o*i*p+e*a*p)*w,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*d-e*a*d)*w,t[12]=x*w,t[13]=(h*v*r-g*u*r+g*i*f-e*v*f-h*i*m+e*u*m)*w,t[14]=(g*a*r-o*v*r-g*i*l+e*v*l+o*i*m-e*a*m)*w,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,m=o*u,p=a*u,E=l*c,M=l*h,y=l*u,x=i.x,_=i.y,w=i.z;return r[0]=(1-(v+p))*x,r[1]=(d+y)*x,r[2]=(g-M)*x,r[3]=0,r[4]=(d-y)*_,r[5]=(1-(f+p))*_,r[6]=(m+E)*_,r[7]=0,r[8]=(g+M)*w,r[9]=(m-E)*w,r[10]=(1-(f+v))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=us.set(r[0],r[1],r[2]).length(),o=us.set(r[4],r[5],r[6]).length(),a=us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],si.copy(this);let c=1/s,h=1/o,u=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=ai,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===ai)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===xo)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=ai,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r),g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===ai)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===xo)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},us=new z,si=new te,Ap=new z(0,0,0),Ep=new z(1,1,1),sr=new z,Sa=new z,Dn=new z,zu=new te,Vu=new Ae,nn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cp=0,Gu=new z,fs=new Ae,Vi=new te,wa=new z,so=new z,Rp=new z,Ip=new Ae,Hu=new z(1,0,0),ku=new z(0,1,0),Wu=new z(0,0,1),Xu={type:"added"},Pp={type:"removed"},ds={type:"childadded",child:null},Oc={type:"childremoved",child:null},Yn=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new nn,i=new Ae,r=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new te},normalMatrix:{value:new ee}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Wu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(so,wa,this.up):Vi.lookAt(wa,so,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),fs.setFromRotationMatrix(Vi),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xu),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xu),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Yn.DEFAULT_UP=new z(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new z,Gi=new z,Bc=new z,Hi=new z,ps=new z,ms=new z,qu=new z,zc=new z,Vc=new z,Gc=new z,Hc=new Ve,kc=new Ve,Wc=new Ve,lr=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),oi.subVectors(t,e),r.cross(oi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){oi.subVectors(r,e),Gi.subVectors(i,e),Bc.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(Gi),l=oi.dot(Bc),c=Gi.dot(Gi),h=Gi.dot(Bc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return Hc.setScalar(0),kc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,i),Wc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Hc,s.x),o.addScaledVector(kc,s.y),o.addScaledVector(Wc,s.z),o}static isFrontFacing(t,e,i,r){return oi.subVectors(i,e),Gi.subVectors(t,e),oi.cross(Gi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),oi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;ps.subVectors(r,i),ms.subVectors(s,i),zc.subVectors(t,i);let l=ps.dot(zc),c=ms.dot(zc);if(l<=0&&c<=0)return e.copy(i);Vc.subVectors(t,r);let h=ps.dot(Vc),u=ms.dot(Vc);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ps,o);Gc.subVectors(t,s);let d=ps.dot(Gc),g=ms.dot(Gc);if(g>=0&&d<=g)return e.copy(s);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ms,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return qu.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(qu,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Xc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=he.workingColorSpace){if(t=wh(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Xc(o,s,t+1/3),this.g=Xc(o,s,t),this.b=Xc(o,s,t-1/3)}return he.colorSpaceToWorking(this,r),this}setStyle(t,e=ke){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return he.workingToColorSpace(fn.copy(this),t),Math.round(re(fn.r*255,0,255))*65536+Math.round(re(fn.g*255,0,255))*256+Math.round(re(fn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(fn.copy(this),e);let i=fn.r,r=fn.g,s=fn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=ke){he.workingToColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,r=fn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(or),this.setHSL(or.h+t,or.s+e,or.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(or),t.getHSL(Ta);let i=uo(or.h,Ta.h,e),r=uo(or.s,Ta.s,e),s=uo(or.l,Ta.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Wt;Wt.NAMES=Yf;var Lp=0,hr=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=Lr,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Ha,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ga&&(i.blendSrc=this.blendSrc),this.blendDst!==Ha&&(i.blendDst=this.blendDst),this.blendEquation!==_i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ci=class extends hr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new z,Aa=new mt,Dp=0,Kt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nh,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ys(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=gn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),r=gn(r,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nh&&(t.usage=this.usage),t}};var _o=class extends Kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yo=class extends Kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends Kt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Up=0,Xn=new te,qc=new Yn,gs=new z,Un=new bi,oo=new bi,tn=new z,fe=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?yo:_o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ee().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Un.min,oo.min),Un.expandByPoint(tn),tn.addVectors(Un.max,oo.max),Un.expandByPoint(tn)):(Un.expandByPoint(oo.min),Un.expandByPoint(oo.max))}Un.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)tn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(tn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),tn.add(gs)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new z,l[T]=new z;let c=new z,h=new z,u=new z,f=new mt,d=new mt,g=new mt,v=new z,m=new z;function p(T,S,b){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[T].add(v),a[S].add(v),a[b].add(v),l[T].add(m),l[S].add(m),l[b].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let T=0,S=E.length;T<S;++T){let b=E[T],A=b.start,P=b.count;for(let N=A,O=A+P;N<O;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new z,y=new z,x=new z,_=new z;function w(T){x.fromBufferAttribute(r,T),_.copy(x);let S=a[T];M.copy(S),M.sub(x.multiplyScalar(x.dot(S))).normalize(),y.crossVectors(_,S);let A=y.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,A)}for(let T=0,S=E.length;T<S;++T){let b=E[T],A=b.start,P=b.count;for(let N=A,O=A+P;N<O;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yu=new te,Cr=new Nr,Ea=new Mi,Zu=new z,Ca=new z,Ra=new z,Ia=new z,Yc=new z,Pa=new z,Ku=new z,La=new z,Re=class extends Yn{constructor(t=new fe,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Pa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Yc.fromBufferAttribute(u,t),o?Pa.addScaledVector(Yc,h):Pa.addScaledVector(Yc.sub(e),h))}e.add(Pa)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Cr.copy(t.ray).recast(t.near),!(Ea.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Ea,Zu)===null||Cr.origin.distanceToSquared(Zu)>(t.far-t.near)**2))&&(Yu.copy(s).invert(),Cr.copy(t.ray).applyMatrix4(Yu),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,x=M;y<x;y+=3){let _=a.getX(y),w=a.getX(y+1),T=a.getX(y+2);r=Da(this,p,t,i,c,h,u,_,w,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let E=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);r=Da(this,o,t,i,c,h,u,E,M,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,x=M;y<x;y+=3){let _=y,w=y+1,T=y+2;r=Da(this,p,t,i,c,h,u,_,w,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let E=m,M=m+1,y=m+2;r=Da(this,o,t,i,c,h,u,E,M,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Fp(n,t,e,i,r,s,o,a){let l;if(t.side===xn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===li,a),l===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:n}}function Da(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Ca),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Ia);let h=Fp(n,t,e,i,Ca,Ra,Ia,Ku);if(h){let u=new z;lr.getBarycoord(Ku,Ca,Ra,Ia,u),r&&(h.uv=lr.getInterpolatedAttribute(r,a,l,c,u,new mt)),s&&(h.uv1=lr.getInterpolatedAttribute(s,a,l,c,u,new mt)),o&&(h.normal=lr.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};lr.getNormal(Ca,Ra,Ia,f.normal),h.face=f,h.barycoord=u}return h}var hi=class n extends fe{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(v,m,p,E,M,y,x,_,w,T,S){let b=y/w,A=x/T,P=y/2,N=x/2,O=_/2,V=w+1,G=T+1,H=0,D=0,C=new z;for(let F=0;F<G;F++){let B=F*A-N;for(let K=0;K<V;K++){let $=K*b-P;C[v]=$*E,C[m]=B*M,C[p]=O,c.push(C.x,C.y,C.z),C[v]=0,C[m]=0,C[p]=_>0?1:-1,h.push(C.x,C.y,C.z),u.push(K/w),u.push(1-F/T),H+=1}}for(let F=0;F<T;F++)for(let B=0;B<w;B++){let K=f+B+V*F,$=f+B+V*(F+1),at=f+(B+1)+V*(F+1),ut=f+(B+1)+V*F;l.push(K,$,ut),l.push($,at,ut),D+=6}a.addGroup(d,D,S),d+=D,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Yr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=Yr(n[e]);for(let r in i)t[r]=i[r]}return t}function Np(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ah(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Zf={clone:Yr,merge:dn},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends hr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=Np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},bo=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ar=new z,$u=new mt,Ju=new mt,Sn=class extends bo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ar.x,ar.y).multiplyScalar(-t/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-t/ar.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Ju),e.subVectors(Ju,$u)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ho*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,vs=1,Za=class extends Yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sn(xs,vs,t,e);r.layers=this.layers,this.add(r);let s=new Sn(xs,vs,t,e);s.layers=this.layers,this.add(s);let o=new Sn(xs,vs,t,e);o.layers=this.layers,this.add(o);let a=new Sn(xs,vs,t,e);a.layers=this.layers,this.add(a);let l=new Sn(xs,vs,t,e);l.layers=this.layers,this.add(l);let c=new Sn(xs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Mo=class extends on{constructor(t=[],e=Wr,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ka=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Mo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new hi(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:fi});s.uniforms.tEquirect.value=e;let o=new Re(r,s),a=e.minFilter;return e.minFilter===Ei&&(e.minFilter=sn),new Za(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Ye=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zp={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Or=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Rs=class extends on{constructor(t=null,e=1,i=1,r,s,o,a,l,c=en,h=en,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class extends Kt{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new te,ju=new te,Ua=[],Qu=new bi,Vp=new te,ao=new Re,lo=new Mi,Si=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Vp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),Qu.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),lo.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(i),t.ray.intersectsSphere(lo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_s),ju.multiplyMatrices(i,_s),ao.matrixWorld=ju,ao.raycast(t,Ua);for(let o=0,a=Ua.length;o<a;o++){let l=Ua[o];l.instanceId=s,l.object=this,e.push(l)}Ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(r*this.count),r,this.count,zs,vn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zc=new z,Gp=new z,Hp=new ee,qn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Zc.subVectors(i,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Zc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Hp.getNormalMatrix(t),r=this.coplanarPoint(Zc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rr=new Mi,kp=new mt(.5,.5),Fa=new z,Br=class{constructor(t=new qn,e=new qn,i=new qn,r=new qn,s=new qn,o=new qn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],E=s[12],M=s[13],y=s[14],x=s[15];if(r[0].setComponents(c-o,d-h,p-g,x-E).normalize(),r[1].setComponents(c+o,d+h,p+g,x+E).normalize(),r[2].setComponents(c+a,d+u,p+v,x+M).normalize(),r[3].setComponents(c-a,d-u,p-v,x-M).normalize(),i)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(c-l,d-f,p-m,x-y).normalize();else if(r[4].setComponents(c-l,d-f,p-m,x-y).normalize(),e===ai)r[5].setComponents(c+l,d+f,p+m,x+y).normalize();else if(e===xo)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=kp.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Fa.x=r.normal.x>0?t.max.x:t.min.x,Fa.y=r.normal.y>0?t.max.y:t.min.y,Fa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wi=class extends on{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zr=class extends on{constructor(t,e,i=Ci,r,s,o,a=en,l=en,c,h=Ss,u=1){if(h!==Ss&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},So=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wo=class n extends fe{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,v=[],m=i/2,p=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function E(){let y=new z,x=new z,_=0,w=(e-t)/i;for(let T=0;T<=s;T++){let S=[],b=T/s,A=b*(e-t)+t;for(let P=0;P<=r;P++){let N=P/r,O=N*l+a,V=Math.sin(O),G=Math.cos(O);x.x=A*V,x.y=-b*i+m,x.z=A*G,u.push(x.x,x.y,x.z),y.set(V,w,G).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-b),S.push(g++)}v.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let b=v[S][T],A=v[S+1][T],P=v[S+1][T+1],N=v[S][T+1];(t>0||S!==0)&&(h.push(b,A,N),_+=3),(e>0||S!==s-1)&&(h.push(A,P,N),_+=3)}c.addGroup(p,_,0),p+=_}function M(y){let x=g,_=new mt,w=new z,T=0,S=y===!0?t:e,b=y===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let A=g;for(let P=0;P<=r;P++){let O=P/r*l+a,V=Math.cos(O),G=Math.sin(O);w.x=S*G,w.y=m*b,w.z=S*V,u.push(w.x,w.y,w.z),f.push(0,b,0),_.x=V*.5+.5,_.y=G*.5*b+.5,d.push(_.x,_.y),g++}for(let P=0;P<r;P++){let N=x+P,O=A+P;y===!0?h.push(O,O+1,N):h.push(O+1,O,N),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new mt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,r=[],s=[],o=[],a=new z,l=new te;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(re(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(re(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Is=class extends Fn{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$a=class extends Is{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Na=new z,Kc=new Eh,$c=new Eh,Jc=new Eh,Xi=class extends Fn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new z){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Na.subVectors(r[0],r[1]).add(r[0]),c=Na);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Na.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Kc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),$c.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Jc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$c.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Jc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Kc.calc(l),$c.calc(l),Jc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new z().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tf(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function Wp(n,t){let e=1-n;return e*e*t}function Xp(n,t){return 2*(1-n)*n*t}function qp(n,t){return n*n*t}function fo(n,t,e,i){return Wp(n,t)+Xp(n,e)+qp(n,i)}function Yp(n,t){let e=1-n;return e*e*e*t}function Zp(n,t){let e=1-n;return 3*e*e*n*t}function Kp(n,t){return 3*(1-n)*n*n*t}function $p(n,t){return n*n*n*t}function po(n,t,e,i,r){return Yp(n,t)+Zp(n,e)+Kp(n,i)+$p(n,r)}var To=class extends Fn{constructor(t=new mt,e=new mt,i=new mt,r=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new mt){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(po(t,r.x,s.x,o.x,a.x),po(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ja=class extends Fn{constructor(t=new z,e=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new z){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(po(t,r.x,s.x,o.x,a.x),po(t,r.y,s.y,o.y,a.y),po(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends Fn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Fn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Fn{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(fo(t,r.x,s.x,o.x),fo(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Fn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(fo(t,r.x,s.x,o.x),fo(t,r.y,s.y,o.y),fo(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(tf(a,l.x,c.x,h.x,u.x),tf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new mt().fromArray(r))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Xi,CubicBezierCurve:To,CubicBezierCurve3:Ja,EllipseCurve:Is,LineCurve:Ao,LineCurve3:ja,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:Co,SplineCurve:Vr}),tl=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Qa[r.type]().fromJSON(r))}return this}},Gr=class extends tl{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ao(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Eo(this.currentPoint.clone(),new mt(t,e),new mt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new To(this.currentPoint.clone(),new mt(t,e),new mt(i,r),new mt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Vr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new Is(t,e,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ps=class extends Gr{constructor(t){super(t),this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Gr().fromJSON(r))}return this}};function Jp(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=Kf(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=nm(n,t,s,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ro(s,o,e,a,l,c,0),o}function Kf(n,t,e,i,r){let s;if(r===dm(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=ef(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=ef(o/i|0,n[o],n[o+1],s);return s&&Ls(s,s.next)&&(Po(s),s=s.next),s}function Hr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ls(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ro(n,t,e,i,r,s,o){if(!n)return;!o&&s&&am(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Qp(n,i,r,s):jp(n)){t.push(l.i,n.i,c.i),Po(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=tm(Hr(n),t),Ro(n,t,e,i,r,s,2)):o===2&&em(n,t,e,i,r,s):Ro(Hr(n),t,e,i,r,s,1);break}}}function jp(n){let t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&co(r,a,s,l,o,c,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qp(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Fe(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=ih(d,g,t,e,i),E=ih(v,m,t,e,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=E;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&co(a,h,l,u,c,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&co(a,h,l,u,c,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&co(a,h,l,u,c,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=E;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&co(a,h,l,u,c,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tm(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Ls(i,r)&&Jf(i,e,e.next,r)&&Io(i,r)&&Io(r,i)&&(t.push(i.i,e.i,r.i),Po(e),Po(e.next),e=n=r),e=e.next}while(e!==n);return Hr(e)}function em(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hm(o,a)){let l=jf(o,a);o=Hr(o,o.next),l=Hr(l,l.next),Ro(o,t,e,i,r,s,0),Ro(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function nm(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=Kf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(cm(c))}r.sort(im);for(let s=0;s<r.length;s++)e=rm(r[s],e);return e}function im(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function rm(n,t){let e=sm(n,t);if(!e)return t;let i=jf(e,n);return Hr(i,i.next),Hr(e,e.next)}function sm(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(Ls(n,e))return e;do{if(Ls(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&$f(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let u=Math.abs(r-e.y)/(i-e.x);Io(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&om(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function om(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function am(n,t,e,i){let r=n;do r.z===0&&(r.z=ih(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,lm(r)}function lm(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function ih(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function cm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function $f(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function co(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&$f(n,t,e,i,r,s,o,a)}function hm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!um(n,t)&&(Io(n,t)&&Io(t,n)&&fm(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||Ls(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ls(n,t){return n.x===t.x&&n.y===t.y}function Jf(n,t,e,i){let r=Ba(Fe(n,t,e)),s=Ba(Fe(n,t,i)),o=Ba(Fe(e,i,n)),a=Ba(Fe(e,i,t));return!!(r!==s&&o!==a||r===0&&Oa(n,e,t)||s===0&&Oa(n,i,t)||o===0&&Oa(e,n,i)||a===0&&Oa(e,t,i))}function Oa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ba(n){return n>0?1:n<0?-1:0}function um(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Io(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function fm(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function jf(n,t){let e=rh(n.i,n.x,n.y),i=rh(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function ef(n,t,e,i){let r=rh(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dm(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var sh=class{static triangulate(t,e,i=2){return Jp(t,e,i)}},Pr=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];nf(t),rf(i,t);let o=t.length;e.forEach(nf);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,rf(i,e[l]);let a=sh.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function nf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function rf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Lo=class n extends fe{constructor(t=new Ps([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new se(r,3)),this.setAttribute("uv",new se(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:pm,M,y=!1,x,_,w,T;p&&(M=p.getSpacedPoints(h),y=!0,f=!1,x=p.computeFrenetFrames(h,!1),_=new z,w=new z,T=new z),f||(m=0,d=0,g=0,v=0);let S=a.extractPoints(c),b=S.shape,A=S.holes;if(!Pr.isClockWise(b)){b=b.reverse();for(let ot=0,st=A.length;ot<st;ot++){let rt=A[ot];Pr.isClockWise(rt)&&(A[ot]=rt.reverse())}}function N(ot){let rt=10000000000000001e-36,nt=ot[0];for(let xt=1;xt<=ot.length;xt++){let pt=xt%ot.length,Mt=ot[pt],Ht=Mt.x-nt.x,qt=Mt.y-nt.y,L=Ht*Ht+qt*qt,R=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(nt.x),Math.abs(nt.y)),Z=rt*R*R;if(L<=Z){ot.splice(pt,1),xt--;continue}nt=Mt}}N(b),A.forEach(N);let O=A.length,V=b;for(let ot=0;ot<O;ot++){let st=A[ot];b=b.concat(st)}function G(ot,st,rt){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(st,rt)}let H=b.length;function D(ot,st,rt){let nt,xt,pt,Mt=ot.x-st.x,Ht=ot.y-st.y,qt=rt.x-ot.x,L=rt.y-ot.y,R=Mt*Mt+Ht*Ht,Z=Mt*L-Ht*qt;if(Math.abs(Z)>Number.EPSILON){let et=Math.sqrt(R),dt=Math.sqrt(qt*qt+L*L),it=st.x-Ht/et,Dt=st.y+Mt/et,bt=rt.x-L/dt,Ut=rt.y+qt/dt,Rt=((bt-it)*L-(Ut-Dt)*qt)/(Mt*L-Ht*qt);nt=it+Mt*Rt-ot.x,xt=Dt+Ht*Rt-ot.y;let gt=nt*nt+xt*xt;if(gt<=2)return new mt(nt,xt);pt=Math.sqrt(gt/2)}else{let et=!1;Mt>Number.EPSILON?qt>Number.EPSILON&&(et=!0):Mt<-Number.EPSILON?qt<-Number.EPSILON&&(et=!0):Math.sign(Ht)===Math.sign(L)&&(et=!0),et?(nt=-Ht,xt=Mt,pt=Math.sqrt(R)):(nt=Mt,xt=Ht,pt=Math.sqrt(R/2))}return new mt(nt/pt,xt/pt)}let C=[];for(let ot=0,st=V.length,rt=st-1,nt=ot+1;ot<st;ot++,rt++,nt++)rt===st&&(rt=0),nt===st&&(nt=0),C[ot]=D(V[ot],V[rt],V[nt]);let F=[],B,K=C.concat();for(let ot=0,st=O;ot<st;ot++){let rt=A[ot];B=[];for(let nt=0,xt=rt.length,pt=xt-1,Mt=nt+1;nt<xt;nt++,pt++,Mt++)pt===xt&&(pt=0),Mt===xt&&(Mt=0),B[nt]=D(rt[nt],rt[pt],rt[Mt]);F.push(B),K=K.concat(B)}let $;if(m===0)$=Pr.triangulateShape(V,A);else{let ot=[],st=[];for(let rt=0;rt<m;rt++){let nt=rt/m,xt=d*Math.cos(nt*Math.PI/2),pt=g*Math.sin(nt*Math.PI/2)+v;for(let Mt=0,Ht=V.length;Mt<Ht;Mt++){let qt=G(V[Mt],C[Mt],pt);ct(qt.x,qt.y,-xt),nt===0&&ot.push(qt)}for(let Mt=0,Ht=O;Mt<Ht;Mt++){let qt=A[Mt];B=F[Mt];let L=[];for(let R=0,Z=qt.length;R<Z;R++){let et=G(qt[R],B[R],pt);ct(et.x,et.y,-xt),nt===0&&L.push(et)}nt===0&&st.push(L)}}$=Pr.triangulateShape(ot,st)}let at=$.length,ut=g+v;for(let ot=0;ot<H;ot++){let st=f?G(b[ot],K[ot],ut):b[ot];y?(w.copy(x.normals[0]).multiplyScalar(st.x),_.copy(x.binormals[0]).multiplyScalar(st.y),T.copy(M[0]).add(w).add(_),ct(T.x,T.y,T.z)):ct(st.x,st.y,0)}for(let ot=1;ot<=h;ot++)for(let st=0;st<H;st++){let rt=f?G(b[st],K[st],ut):b[st];y?(w.copy(x.normals[ot]).multiplyScalar(rt.x),_.copy(x.binormals[ot]).multiplyScalar(rt.y),T.copy(M[ot]).add(w).add(_),ct(T.x,T.y,T.z)):ct(rt.x,rt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){let st=ot/m,rt=d*Math.cos(st*Math.PI/2),nt=g*Math.sin(st*Math.PI/2)+v;for(let xt=0,pt=V.length;xt<pt;xt++){let Mt=G(V[xt],C[xt],nt);ct(Mt.x,Mt.y,u+rt)}for(let xt=0,pt=A.length;xt<pt;xt++){let Mt=A[xt];B=F[xt];for(let Ht=0,qt=Mt.length;Ht<qt;Ht++){let L=G(Mt[Ht],B[Ht],nt);y?ct(L.x,L.y+M[h-1].y,M[h-1].x+rt):ct(L.x,L.y,u+rt)}}}Y(),j();function Y(){let ot=r.length/3;if(f){let st=0,rt=H*st;for(let nt=0;nt<at;nt++){let xt=$[nt];J(xt[2]+rt,xt[1]+rt,xt[0]+rt)}st=h+m*2,rt=H*st;for(let nt=0;nt<at;nt++){let xt=$[nt];J(xt[0]+rt,xt[1]+rt,xt[2]+rt)}}else{for(let st=0;st<at;st++){let rt=$[st];J(rt[2],rt[1],rt[0])}for(let st=0;st<at;st++){let rt=$[st];J(rt[0]+H*h,rt[1]+H*h,rt[2]+H*h)}}i.addGroup(ot,r.length/3-ot,0)}function j(){let ot=r.length/3,st=0;lt(V,st),st+=V.length;for(let rt=0,nt=A.length;rt<nt;rt++){let xt=A[rt];lt(xt,st),st+=xt.length}i.addGroup(ot,r.length/3-ot,1)}function lt(ot,st){let rt=ot.length;for(;--rt>=0;){let nt=rt,xt=rt-1;xt<0&&(xt=ot.length-1);for(let pt=0,Mt=h+m*2;pt<Mt;pt++){let Ht=H*pt,qt=H*(pt+1),L=st+nt+Ht,R=st+xt+Ht,Z=st+xt+qt,et=st+nt+qt;ft(L,R,Z,et)}}}function ct(ot,st,rt){l.push(ot),l.push(st),l.push(rt)}function J(ot,st,rt){Lt(ot),Lt(st),Lt(rt);let nt=r.length/3,xt=E.generateTopUV(i,r,nt-3,nt-2,nt-1);U(xt[0]),U(xt[1]),U(xt[2])}function ft(ot,st,rt,nt){Lt(ot),Lt(st),Lt(nt),Lt(st),Lt(rt),Lt(nt);let xt=r.length/3,pt=E.generateSideWallUV(i,r,xt-6,xt-3,xt-2,xt-1);U(pt[0]),U(pt[1]),U(pt[3]),U(pt[1]),U(pt[2]),U(pt[3])}function Lt(ot){r.push(l[ot*3+0]),r.push(l[ot*3+1]),r.push(l[ot*3+2])}function U(ot){s.push(ot.x),s.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return mm(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Qa[r.type]().fromJSON(r)),new n(i,t.options)}},pm={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new mt(s,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-u),new mt(f,1-g),new mt(v,1-p)]:[new mt(a,1-l),new mt(h,1-u),new mt(d,1-g),new mt(m,1-p)]}};function mm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ds=class n extends fe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=re(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new z,f=new mt,d=new z,g=new z,v=new z,m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let E=0;E<=e;E++){let M=i+E*h*r,y=Math.sin(M),x=Math.cos(M);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*y,u.y=t[_].y,u.z=t[_].x*x,o.push(u.x,u.y,u.z),f.x=E/e,f.y=_/(t.length-1),a.push(f.x,f.y);let w=l[3*_+0]*y,T=l[3*_+1],S=l[3*_+0]*x;c.push(w,T,S)}}for(let E=0;E<e;E++)for(let M=0;M<t.length-1;M++){let y=M+E*t.length,x=y,_=y+t.length,w=y+t.length+1,T=y+1;s.push(x,_,T),s.push(w,T,_)}this.setIndex(s),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var wi=class n extends fe{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let E=p*f-o;for(let M=0;M<c;M++){let y=M*u-s;g.push(y,-E,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let M=E+c*p,y=E+c*(p+1),x=E+1+c*(p+1),_=E+1+c*p;d.push(M,y,_),d.push(y,x,_)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var qi=class n extends fe{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let E=[],M=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let x=0;x<=e;x++){let _=x/e;u.x=-t*Math.cos(r+_*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(r+_*s)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(_+y,1-M),E.push(c++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){let M=h[p][E+1],y=h[p][E],x=h[p+1][E],_=h[p+1][E+1];(p!==0||o>0)&&d.push(M,y,_),(p!==i-1||l<Math.PI)&&d.push(y,x,_)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Us=class n extends fe{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new z,u=new z,f=new z;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let v=g/r*s,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,E=(r+1)*d+g;o.push(v,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Do=class n extends fe{constructor(t=new Co(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new mt,h=new z,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function v(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),E(),p()}function m(M){h=t.getPointAt(M/e,h);let y=o.normals[M],x=o.binormals[M];for(let _=0;_<=r;_++){let w=_/r*Math.PI*2,T=Math.sin(w),S=-Math.cos(w);l.x=S*y.x+T*x.x,l.y=S*y.y+T*x.y,l.z=S*y.z+T*x.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=r;y++){let x=(r+1)*(M-1)+(y-1),_=(r+1)*M+(y-1),w=(r+1)*M+y,T=(r+1)*(M-1)+y;g.push(x,_,T),g.push(_,w,T)}}function E(){for(let M=0;M<=e;M++)for(let y=0;y<=r;y++)c.x=M/e,c.y=y/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Qa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Zn=class extends hr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ur=class extends hr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends hr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function za(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function gm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var kr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends kr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qc:s=t,a=2*e-i;break;case th:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:o=t,l=2*i-e;break;case th:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(r-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,E=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let x=0;x!==a;++x)s[x]=p*o[h+x]+E*o[c+x]+M*o[l+x]+y*o[u+x];return s}},il=class extends kr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},rl=class extends kr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&gm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Va,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Wa;var fr=class extends Nn{constructor(t,e,i){super(t,e,i)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=mo;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Nn{constructor(t,e,i,r){super(t,e,i,r)}};sl.prototype.ValueTypeName="color";var ol=class extends Nn{constructor(t,e,i,r){super(t,e,i,r)}};ol.prototype.ValueTypeName="number";var al=class extends kr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ae.slerpFlat(s,0,o,c-a,o,c,l);return s}},Uo=class extends Nn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Nn{constructor(t,e,i){super(t,e,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=mo;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Nn{constructor(t,e,i,r){super(t,e,i,r)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qf=new cl,hl=class{constructor(t){this.manager=t!==void 0?t:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti=class extends bo{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ui=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ul=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ch="\\[\\]\\.:\\/",xm=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",vm="[^"+Ch.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",Rh),ym=/(WCOD+)?/.source.replace("WCOD",vm),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),Mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Sm=new RegExp("^"+_m+ym+bm+Mm+"$"),wm=["material","materials","bones","map"],oh=class{constructor(t,e,i){let r=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(t){let e=Sm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);wm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=oh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w2=new Float32Array(1);var sf=new te,Fo=class{constructor(t,e,i=0,r=1/0){this.ray=new Nr(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(t,e=!0,i=[]){return ah(t,this,i,e),i.sort(of),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)ah(t[r],this,i,e);return i.sort(of),i}};function of(n,t){return n.distance-t.distance}function ah(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)ah(s[o],t,e,!0)}}var Fs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var No=class extends yi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ih(n,t,e,i){let r=Tm(i);switch(e){case _h:return n*t;case zs:return n*t/r.components*r.byteLength;case El:return n*t/r.components*r.byteLength;case bh:return n*t*2/r.components*r.byteLength;case Cl:return n*t*2/r.components*r.byteLength;case yh:return n*t*3/r.components*r.byteLength;case En:return n*t*4/r.components*r.byteLength;case Rl:return n*t*4/r.components*r.byteLength;case Vo:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ho:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Dl:return Math.max(n,16)*Math.max(t,8)/4;case Il:case Ll:return Math.max(n,8)*Math.max(t,8)/2;case Ul:case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jl:case jl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tc:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nc:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tm(n){switch(n){case Kn:case mh:return{byteLength:1,components:1};case Ns:case gh:case Ri:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case Ci:case wl:case vn:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sd(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Lm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ym=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ng=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,rg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Tg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Pg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,x1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,M1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,E1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,V1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,G1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,X1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Y1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,J1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Q1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ex=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ix=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,hx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ux=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:Dm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Nm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:zm,aomap_pars_fragment:Vm,batching_pars_vertex:Gm,batching_vertex:Hm,begin_vertex:km,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Jm,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:tg,color_vertex:eg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:rg,displacementmap_pars_vertex:sg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:hg,envmap_fragment:ug,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:vg,fog_pars_fragment:_g,gradientmap_pars_fragment:yg,lightmap_pars_fragment:bg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Eg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Pg,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:Vg,map_particle_fragment:Gg,map_particle_pars_fragment:Hg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Kg,normal_fragment_begin:$g,normal_fragment_maps:Jg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:t1,normalmap_pars_fragment:e1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:s1,opaque_fragment:o1,packing:a1,premultiplied_alpha_fragment:l1,project_vertex:c1,dithering_fragment:h1,dithering_pars_fragment:u1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:x1,skinbase_vertex:v1,skinning_pars_vertex:_1,skinning_vertex:y1,skinnormal_vertex:b1,specularmap_fragment:M1,specularmap_pars_fragment:S1,tonemapping_fragment:w1,tonemapping_pars_fragment:T1,transmission_fragment:A1,transmission_pars_fragment:E1,uv_pars_fragment:C1,uv_pars_vertex:R1,uv_vertex:I1,worldpos_vertex:P1,background_vert:L1,background_frag:D1,backgroundCube_vert:U1,backgroundCube_frag:F1,cube_vert:N1,cube_frag:O1,depth_vert:B1,depth_frag:z1,distanceRGBA_vert:V1,distanceRGBA_frag:G1,equirect_vert:H1,equirect_frag:k1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:Z1,meshlambert_frag:K1,meshmatcap_vert:$1,meshmatcap_frag:J1,meshnormal_vert:j1,meshnormal_frag:Q1,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:rx,meshtoon_frag:sx,points_vert:ox,points_frag:ax,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},At={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ii={basic:{uniforms:dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:dn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:dn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Wt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:dn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:dn([At.points,At.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:dn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:dn([At.common,At.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:dn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:dn([At.sprite,At.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:dn([At.common,At.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:dn([At.lights,At.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Ii.physical={uniforms:dn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var rc={r:0,b:0,g:0},Zr=new nn,fx=new te;function dx(n,t,e,i,r,s,o){let a=new Wt(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1,x=g(M);x===null?p(a,l):x&&x.isColor&&(p(x,1),y=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===Bo)?(h===void 0&&(h=new Re(new hi(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Yr(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Zr.copy(y.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Zr)),h.material.toneMapped=he.getTransfer(x.colorSpace)!==ve,(u!==x||f!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Re(new wi(2,2),new Tn({name:"BackgroundMaterial",uniforms:Yr(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(rc,Ah(n)),i.buffers.color.setClear(rc.r,rc.g,rc.b,y,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m,dispose:E}}function px(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(b,A,P,N,O){let V=!1,G=u(N,P,A);s!==G&&(s=G,c(s.object)),V=d(b,N,P,O),V&&g(b,N,P,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(b,A,P,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,A,P){let N=P.wireframe===!0,O=i[b.id];O===void 0&&(O={},i[b.id]=O);let V=O[A.id];V===void 0&&(V={},O[A.id]=V);let G=V[N];return G===void 0&&(G=f(l()),V[N]=G),G}function f(b){let A=[],P=[],N=[];for(let O=0;O<e;O++)A[O]=0,P[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,A,P,N){let O=s.attributes,V=A.attributes,G=0,H=P.getAttributes();for(let D in H)if(H[D].location>=0){let F=O[D],B=V[D];if(B===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),F===void 0||F.attribute!==B||B&&F.data!==B.data)return!0;G++}return s.attributesNum!==G||s.index!==N}function g(b,A,P,N){let O={},V=A.attributes,G=0,H=P.getAttributes();for(let D in H)if(H[D].location>=0){let F=V[D];F===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));let B={};B.attribute=F,F&&F.data&&(B.data=F.data),O[D]=B,G++}s.attributes=O,s.attributesNum=G,s.index=N}function v(){let b=s.newAttributes;for(let A=0,P=b.length;A<P;A++)b[A]=0}function m(b){p(b,0)}function p(b,A){let P=s.newAttributes,N=s.enabledAttributes,O=s.attributeDivisors;P[b]=1,N[b]===0&&(n.enableVertexAttribArray(b),N[b]=1),O[b]!==A&&(n.vertexAttribDivisor(b,A),O[b]=A)}function E(){let b=s.newAttributes,A=s.enabledAttributes;for(let P=0,N=A.length;P<N;P++)A[P]!==b[P]&&(n.disableVertexAttribArray(P),A[P]=0)}function M(b,A,P,N,O,V,G){G===!0?n.vertexAttribIPointer(b,A,P,O,V):n.vertexAttribPointer(b,A,P,N,O,V)}function y(b,A,P,N){v();let O=N.attributes,V=P.getAttributes(),G=A.defaultAttributeValues;for(let H in V){let D=V[H];if(D.location>=0){let C=O[H];if(C===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(C=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(C=b.instanceColor)),C!==void 0){let F=C.normalized,B=C.itemSize,K=t.get(C);if(K===void 0)continue;let $=K.buffer,at=K.type,ut=K.bytesPerElement,Y=at===n.INT||at===n.UNSIGNED_INT||C.gpuType===wl;if(C.isInterleavedBufferAttribute){let j=C.data,lt=j.stride,ct=C.offset;if(j.isInstancedInterleavedBuffer){for(let J=0;J<D.locationSize;J++)p(D.location+J,j.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let J=0;J<D.locationSize;J++)m(D.location+J);n.bindBuffer(n.ARRAY_BUFFER,$);for(let J=0;J<D.locationSize;J++)M(D.location+J,B/D.locationSize,at,F,lt*ut,(ct+B/D.locationSize*J)*ut,Y)}else{if(C.isInstancedBufferAttribute){for(let j=0;j<D.locationSize;j++)p(D.location+j,C.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let j=0;j<D.locationSize;j++)m(D.location+j);n.bindBuffer(n.ARRAY_BUFFER,$);for(let j=0;j<D.locationSize;j++)M(D.location+j,B/D.locationSize,at,F,B*ut,B/D.locationSize*j*ut,Y)}}else if(G!==void 0){let F=G[H];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(D.location,F);break;case 3:n.vertexAttrib3fv(D.location,F);break;case 4:n.vertexAttrib4fv(D.location,F);break;default:n.vertexAttrib1fv(D.location,F)}}}}E()}function x(){T();for(let b in i){let A=i[b];for(let P in A){let N=A[P];for(let O in N)h(N[O].object),delete N[O];delete A[P]}delete i[b]}}function _(b){if(i[b.id]===void 0)return;let A=i[b.id];for(let P in A){let N=A[P];for(let O in N)h(N[O].object),delete N[O];delete A[P]}delete i[b.id]}function w(b){for(let A in i){let P=i[A];if(P[b.id]===void 0)continue;let N=P[b.id];for(let O in N)h(N[O].object),delete N[O];delete P[b.id]}}function T(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:x,releaseStatesOfGeometry:_,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function mx(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function gx(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==En&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Kn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==vn&&!T)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:x,maxSamples:_}}function xx(n){let t=this,e=null,i=0,r=!1,s=!1,o=new qn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let E=s?0:i,M=E*4,y=p.clippingState||null;l.value=y,y=h(g,f,M,d);for(let x=0;x!==M;++x)y[x]=e[x];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function vx(n){let t=new WeakMap;function e(o,a){return a===bl?o.mapping=Wr:a===Ml&&(o.mapping=Xr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===bl||a===Ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ka(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Gs=4,td=[.125,.215,.35,.446,.526,.582],Jr=20,Ph=new Ti,ed=new Wt,Lh=null,Dh=0,Uh=0,Fh=!1,$r=(1+Math.sqrt(5))/2,Vs=1/$r,nd=[new z(-$r,Vs,0),new z($r,Vs,0),new z(-Vs,0,$r),new z(Vs,0,$r),new z(0,$r,-Vs),new z(0,$r,Vs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],_x=new z,ks=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=_x}=s;Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lh,Dh,Uh),this._renderer.xr.enabled=Fh,t.scissorTest=!1,sc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wr||t.mapping===Xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Ri,format:En,colorSpace:Ur,depthBuffer:!1},r=id(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(s)),this._blurMaterial=bx(s,t,e)}return r}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,Ph)}_sceneToCubeUV(t,e,i,r,s){let l=new Sn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ed),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new ci({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),m=new Re(new hi,v),p=!1,E=t.background;E?E.isColor&&(v.color.copy(E),t.background=null,p=!0):(v.color.copy(ed),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let x=this._cubeSize;sc(r,y*x,M>2?x:0,x,x),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=E}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Wr||t.mapping===Xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;sc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ph)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=nd[(r-s-1)%nd.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Re(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Jr-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Jr;m>Jr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Jr}`);let p=[],E=0;for(let w=0;w<Jr;++w){let T=w/v,S=Math.exp(-T*T/2);p.push(S),w===0?E+=S:w<m&&(E+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let y=this._sizeLods[r],x=3*y*(r>M-Gs?r-M+Gs:0),_=4*(this._cubeSize-y);sc(e,x,_,3*y,2*y),l.setRenderTarget(e),l.render(u,Ph)}};function yx(n){let t=[],e=[],i=[],r=n,s=n-Gs+1+td.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Gs?l=td[o-n+Gs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,E=new Float32Array(v*g*d),M=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let _=0;_<d;_++){let w=_%3*2/3-1,T=_>2?0:-1,S=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];E.set(S,v*g*_),M.set(f,m*g*_);let b=[_,_,_,_,_,_];y.set(b,p*g*_)}let x=new fe;x.setAttribute("position",new Kt(E,v)),x.setAttribute("uv",new Kt(M,m)),x.setAttribute("faceIndex",new Kt(y,p)),t.push(x),r>Gs&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function id(n,t,e){let i=new wn(n,t,e);return i.texture.mapping=Bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sc(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function bx(n,t,e){let i=new Float32Array(Jr),r=new z(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function rd(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function sd(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Xh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Mx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===bl||l===Ml,h=l===Wr||l===Xr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ks(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new ks(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Sx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Ts("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function wx(n,t,e,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let E=d.array;v=d.version;for(let M=0,y=E.length;M<y;M+=3){let x=E[M+0],_=E[M+1],w=E[M+2];f.push(x,_,_,w,w,x)}}else if(g!==void 0){let E=g.array;v=g.version;for(let M=0,y=E.length/3-1;M<y;M+=3){let x=M+0,_=M+1,w=M+2;f.push(x,_,_,w,w,x)}}else return;let m=new(Th(f)?yo:_o)(f,1);m.version=v;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Tx(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*v[E];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ax(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Ex(n,t,e){let i=new WeakMap,r=new Ve;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,x=1;y>t.maxTextureSize&&(x=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let _=new Float32Array(y*x*4*u),w=new Fr(_,y,x,u);w.type=vn,w.needsUpdate=!0;let T=M*4;for(let b=0;b<u;b++){let A=m[b],P=p[b],N=E[b],O=y*x*4*b;for(let V=0;V<A.count;V++){let G=V*T;d===!0&&(r.fromBufferAttribute(A,V),_[O+G+0]=r.x,_[O+G+1]=r.y,_[O+G+2]=r.z,_[O+G+3]=0),g===!0&&(r.fromBufferAttribute(P,V),_[O+G+4]=r.x,_[O+G+5]=r.y,_[O+G+6]=r.z,_[O+G+7]=0),v===!0&&(r.fromBufferAttribute(N,V),_[O+G+8]=r.x,_[O+G+9]=r.y,_[O+G+10]=r.z,_[O+G+11]=N.itemSize===4?r.w:1)}}f={count:u,texture:w,size:new mt(y,x)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Cx(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var wd=new on,od=new zr(1,1),Td=new Fr,Ad=new Ya,Ed=new Mo,ad=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Ws(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=ad[r];if(s===void 0&&(s=new Float32Array(r),ad[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function lc(n,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function Dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;ud.set(i),n.uniformMatrix2fv(this.addr,!1,ud),Ke(e,i)}}function Ux(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;hd.set(i),n.uniformMatrix3fv(this.addr,!1,hd),Ke(e,i)}}function Fx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;cd.set(i),n.uniformMatrix4fv(this.addr,!1,cd),Ke(e,i)}}function Nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function Vx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function Wx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(od.compareFunction=Wo,s=od):s=wd,e.setTexture2D(t||s,r)}function Xx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Ad,r)}function qx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Ed,r)}function Yx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Td,r)}function Zx(n){switch(n){case 5126:return Rx;case 35664:return Ix;case 35665:return Px;case 35666:return Lx;case 35674:return Dx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return zx;case 5125:return Vx;case 36294:return Gx;case 36295:return Hx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Kx(n,t){n.uniform1fv(this.addr,t)}function $x(n,t){let e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function Jx(n,t){let e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function jx(n,t){let e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function Qx(n,t){let e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tv(n,t){let e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ev(n,t){let e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function nv(n,t){n.uniform1iv(this.addr,t)}function iv(n,t){n.uniform2iv(this.addr,t)}function rv(n,t){n.uniform3iv(this.addr,t)}function sv(n,t){n.uniform4iv(this.addr,t)}function ov(n,t){n.uniform1uiv(this.addr,t)}function av(n,t){n.uniform2uiv(this.addr,t)}function lv(n,t){n.uniform3uiv(this.addr,t)}function cv(n,t){n.uniform4uiv(this.addr,t)}function hv(n,t,e){let i=this.cache,r=t.length,s=lc(e,r);Ze(i,s)||(n.uniform1iv(this.addr,s),Ke(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||wd,s[o])}function uv(n,t,e){let i=this.cache,r=t.length,s=lc(e,r);Ze(i,s)||(n.uniform1iv(this.addr,s),Ke(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Ad,s[o])}function fv(n,t,e){let i=this.cache,r=t.length,s=lc(e,r);Ze(i,s)||(n.uniform1iv(this.addr,s),Ke(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Ed,s[o])}function dv(n,t,e){let i=this.cache,r=t.length,s=lc(e,r);Ze(i,s)||(n.uniform1iv(this.addr,s),Ke(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Td,s[o])}function pv(n){switch(n){case 5126:return Kx;case 35664:return $x;case 35665:return Jx;case 35666:return jx;case 35674:return Qx;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return rv;case 35669:case 35673:return sv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}var Oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zx(e.type)}},Bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pv(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function fd(n,t){n.seq.push(t),n.map[t.id]=t}function mv(n,t,e){let i=n.name,r=i.length;for(Nh.lastIndex=0;;){let s=Nh.exec(i),o=Nh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){fd(e,c===void 0?new Oh(a,n,t):new Bh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new zh(a),fd(e,u)),e=u}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);mv(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function dd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var gv=37297,xv=0;function vv(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var pd=new ee;function _v(n){he._getMatrix(pd,he.workingColorSpace,n);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case go:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function md(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+vv(n.getShaderSource(t),a)}else return s}function yv(n,t){let e=_v(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bv(n,t){let e;switch(t){case Cf:e="Linear";break;case Rf:e="Reinhard";break;case If:e="Cineon";break;case yl:e="ACESFilmic";break;case Lf:e="AgX";break;case Df:e="Neutral";break;case Pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oc=new z;function Mv(){he.getLuminanceCoefficients(oc);let n=oc.x.toFixed(4),t=oc.y.toFixed(4),e=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function wv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xo(n){return n!==""}function gd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(n){return n.replace(Av,Cv)}var Ev=new Map;function Cv(n,t){let e=oe[t];if(e===void 0){let i=Ev.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Vh(e)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(n){return n.replace(Rv,Iv)}function Iv(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _d(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Pv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Lv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Wr:case Xr:t="ENVMAP_TYPE_CUBE";break;case Bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Xr:t="ENVMAP_MODE_REFRACTION";break}return t}function Uv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dh:t="ENVMAP_BLENDING_MULTIPLY";break;case Af:t="ENVMAP_BLENDING_MIX";break;case Ef:t="ENVMAP_BLENDING_ADD";break}return t}function Fv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Nv(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Pv(e),c=Lv(e),h=Dv(e),u=Uv(e),f=Fv(e),d=Sv(e),g=wv(s),v=r.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xo).join(`
`),p.length>0&&(p+=`
`)):(m=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),p=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Yi?bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,yv("linearToOutputTexel",e.outputColorSpace),Mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=Vh(o),o=gd(o,e),o=xd(o,e),a=Vh(a),a=gd(a,e),a=xd(a,e),o=vd(o),a=vd(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=E+m+o,y=E+p+a,x=dd(r,r.VERTEX_SHADER,M),_=dd(r,r.FRAGMENT_SHADER,y);r.attachShader(v,x),r.attachShader(v,_),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(A){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(v)||"",N=r.getShaderInfoLog(x)||"",O=r.getShaderInfoLog(_)||"",V=P.trim(),G=N.trim(),H=O.trim(),D=!0,C=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,x,_);else{let F=md(r,x,"vertex"),B=md(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+F+`
`+B)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||H==="")&&(C=!1);C&&(A.diagnostics={runnable:D,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(x),r.deleteShader(_),T=new Hs(r,v),S=Tv(r,v)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,gv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=_,this}var Ov=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hh(t),e.set(t,i)),i}},Hh=class{constructor(t){this.id=Ov++,this.code=t,this.usedTimes=0}};function Bv(n,t,e,i,r,s,o){let a=new Es,l=new Gh,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,A,P,N){let O=P.fog,V=N.geometry,G=S.isMeshStandardMaterial?P.environment:null,H=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),D=H&&H.mapping===Bo?H.image.height:null,C=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let F=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,B=F!==void 0?F.length:0,K=0;V.morphAttributes.position!==void 0&&(K=1),V.morphAttributes.normal!==void 0&&(K=2),V.morphAttributes.color!==void 0&&(K=3);let $,at,ut,Y;if(C){let Yt=Ii[C];$=Yt.vertexShader,at=Yt.fragmentShader}else $=S.vertexShader,at=S.fragmentShader,l.update(S),ut=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let j=n.getRenderTarget(),lt=n.state.buffers.depth.getReversed(),ct=N.isInstancedMesh===!0,J=N.isBatchedMesh===!0,ft=!!S.map,Lt=!!S.matcap,U=!!H,ot=!!S.aoMap,st=!!S.lightMap,rt=!!S.bumpMap,nt=!!S.normalMap,xt=!!S.displacementMap,pt=!!S.emissiveMap,Mt=!!S.metalnessMap,Ht=!!S.roughnessMap,qt=S.anisotropy>0,L=S.clearcoat>0,R=S.dispersion>0,Z=S.iridescence>0,et=S.sheen>0,dt=S.transmission>0,it=qt&&!!S.anisotropyMap,Dt=L&&!!S.clearcoatMap,bt=L&&!!S.clearcoatNormalMap,Ut=L&&!!S.clearcoatRoughnessMap,Rt=Z&&!!S.iridescenceMap,gt=Z&&!!S.iridescenceThicknessMap,wt=et&&!!S.sheenColorMap,zt=et&&!!S.sheenRoughnessMap,Ot=!!S.specularMap,Tt=!!S.specularColorMap,Qt=!!S.specularIntensityMap,k=dt&&!!S.transmissionMap,vt=dt&&!!S.thicknessMap,St=!!S.gradientMap,It=!!S.alphaMap,_t=S.alphaTest>0,W=!!S.alphaHash,ht=!!S.extensions,Et=Yi;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Et=n.toneMapping);let Vt={shaderID:C,shaderType:S.type,shaderName:S.name,vertexShader:$,fragmentShader:at,defines:S.defines,customVertexShaderID:ut,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:J,batchingColor:J&&N._colorsTexture!==null,instancing:ct,instancingColor:ct&&N.instanceColor!==null,instancingMorph:ct&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ur,alphaToCoverage:!!S.alphaToCoverage,map:ft,matcap:Lt,envMap:U,envMapMode:U&&H.mapping,envMapCubeUVHeight:D,aoMap:ot,lightMap:st,bumpMap:rt,normalMap:nt,displacementMap:f&&xt,emissiveMap:pt,normalMapObjectSpace:nt&&S.normalMapType===Of,normalMapTangentSpace:nt&&S.normalMapType===Mh,metalnessMap:Mt,roughnessMap:Ht,anisotropy:qt,anisotropyMap:it,clearcoat:L,clearcoatMap:Dt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Ut,dispersion:R,iridescence:Z,iridescenceMap:Rt,iridescenceThicknessMap:gt,sheen:et,sheenColorMap:wt,sheenRoughnessMap:zt,specularMap:Ot,specularColorMap:Tt,specularIntensityMap:Qt,transmission:dt,transmissionMap:k,thicknessMap:vt,gradientMap:St,opaque:S.transparent===!1&&S.blending===Lr&&S.alphaToCoverage===!1,alphaMap:It,alphaTest:_t,alphaHash:W,combine:S.combine,mapUv:ft&&v(S.map.channel),aoMapUv:ot&&v(S.aoMap.channel),lightMapUv:st&&v(S.lightMap.channel),bumpMapUv:rt&&v(S.bumpMap.channel),normalMapUv:nt&&v(S.normalMap.channel),displacementMapUv:xt&&v(S.displacementMap.channel),emissiveMapUv:pt&&v(S.emissiveMap.channel),metalnessMapUv:Mt&&v(S.metalnessMap.channel),roughnessMapUv:Ht&&v(S.roughnessMap.channel),anisotropyMapUv:it&&v(S.anisotropyMap.channel),clearcoatMapUv:Dt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:bt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:zt&&v(S.sheenRoughnessMap.channel),specularMapUv:Ot&&v(S.specularMap.channel),specularColorMapUv:Tt&&v(S.specularColorMap.channel),specularIntensityMapUv:Qt&&v(S.specularIntensityMap.channel),transmissionMapUv:k&&v(S.transmissionMap.channel),thicknessMapUv:vt&&v(S.thicknessMap.channel),alphaMapUv:It&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(nt||qt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(ft||It),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:ft&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===ve,decodeVideoTextureEmissive:pt&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===ve,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ne,flipSided:S.side===xn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ht&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&S.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)b.push(A),b.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(E(b,S),M(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function E(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let b=g[S.type],A;if(b){let P=Ii[b];A=Zf.clone(P.uniforms)}else A=S.uniforms;return A}function x(S,b){let A;for(let P=0,N=h.length;P<N;P++){let O=h[P];if(O.cacheKey===b){A=O,++A.usedTimes;break}}return A===void 0&&(A=new Nv(n,b,S,s),h.push(A)),A}function _(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:x,releaseProgram:_,releaseShaderCache:w,programs:h,dispose:T}}function zv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Vv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function yd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bd(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Vv),i.length>1&&i.sort(f||yd),r.length>1&&r.sort(f||yd)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Gv(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new bd,n.set(i,[o])):r>=s.length?(o=new bd,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Wt};break;case"SpotLight":e={position:new z,direction:new z,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function kv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Wv=0;function Xv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qv(n){let t=new Hv,e=kv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let r=new z,s=new te,o=new te;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,E=0,M=0,y=0,x=0,_=0,w=0;c.sort(Xv);for(let S=0,b=c.length;S<b;S++){let A=c[S],P=A.color,N=A.intensity,O=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*N,u+=P.g*N,f+=P.b*N;else if(A.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(A.sh.coefficients[G],N);w++}else if(A.isDirectionalLight){let G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,D=e.get(A);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=A.shadow.matrix,E++}i.directional[d]=G,d++}else if(A.isSpotLight){let G=t.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(P).multiplyScalar(N),G.distance=O,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,i.spot[v]=G;let H=A.shadow;if(A.map&&(i.spotLightMap[x]=A.map,x++,H.updateMatrices(A),A.castShadow&&_++),i.spotLightMatrix[v]=H.matrix,A.castShadow){let D=e.get(A);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=V,y++}v++}else if(A.isRectAreaLight){let G=t.get(A);G.color.copy(P).multiplyScalar(N),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=G,m++}else if(A.isPointLight){let G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let H=A.shadow,D=e.get(A);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,D.shadowCameraNear=H.camera.near,D.shadowCameraFar=H.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=A.shadow.matrix,M++}i.point[g]=G,g++}else if(A.isHemisphereLight){let G=t.get(A);G.skyColor.copy(A.color).multiplyScalar(N),G.groundColor.copy(A.groundColor).multiplyScalar(N),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==E||T.numPointShadows!==M||T.numSpotShadows!==y||T.numSpotMaps!==x||T.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+x-_,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=w,T.directionalLength=d,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=E,T.numPointShadows=M,T.numSpotShadows=y,T.numSpotMaps=x,T.numLightProbes=w,i.version=Wv++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let M=c[p];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Md(n){let t=new qv(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Yv(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Md(n),t.set(r,[a])):s>=o.length?(a=new Md(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $v(n,t,e){let i=new Br,r=new mt,s=new mt,o=new Ve,a=new ur({depthPacking:Nf}),l=new el,c={},h=e.maxTextureSize,u={[li]:xn,[xn]:li,[Ne]:Ne},f=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Zv,fragmentShader:Kv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let p=this.type;this.render=function(_,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(fi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==Ai&&this.type===Ai,O=p===Ai&&this.type!==Ai;for(let V=0,G=_.length;V<G;V++){let H=_[V],D=H.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let C=D.getFrameExtents();if(r.multiply(C),s.copy(D.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/C.x),r.x=s.x*C.x,D.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/C.y),r.y=s.y*C.y,D.mapSize.y=s.y)),D.map===null||N===!0||O===!0){let B=this.type!==Ai?{minFilter:en,magFilter:en}:{};D.map!==null&&D.map.dispose(),D.map=new wn(r.x,r.y,B),D.map.texture.name=H.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let F=D.getViewportCount();for(let B=0;B<F;B++){let K=D.getViewport(B);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),P.viewport(o),D.updateMatrices(H,B),i=D.getFrustum(),y(w,T,D.camera,H,this.type)}D.isPointLightShadow!==!0&&this.type===Ai&&E(D,T),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,A)};function E(_,w){let T=t.update(v);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new wn(r.x,r.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(w,null,T,f,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(w,null,T,d,v,null)}function M(_,w,T,S){let b=null,A=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)b=A;else if(b=T.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=b.uuid,N=w.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let V=O[N];V===void 0&&(V=b.clone(),O[N]=V,w.addEventListener("dispose",x)),b=V}if(b.visible=w.visible,b.wireframe=w.wireframe,S===Ai?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=n.properties.get(b);P.light=T}return b}function y(_,w,T,S,b){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===Ai)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let N=t.update(_),O=_.material;if(Array.isArray(O)){let V=N.groups;for(let G=0,H=V.length;G<H;G++){let D=V[G],C=O[D.materialIndex];if(C&&C.visible){let F=M(_,C,S,b);_.onBeforeShadow(n,_,w,T,N,F,D),n.renderBufferDirect(T,null,N,F,_,D),_.onAfterShadow(n,_,w,T,N,F,D)}}}else if(O.visible){let V=M(_,O,S,b);_.onBeforeShadow(n,_,w,T,N,V,null),n.renderBufferDirect(T,null,N,V,_,null),_.onAfterShadow(n,_,w,T,N,V,null)}}let P=_.children;for(let N=0,O=P.length;N<O;N++)y(P[N],w,T,S,b)}function x(_){_.target.removeEventListener("dispose",x);for(let T in c){let S=c[T],b=_.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Jv={[dl]:pl,[ml]:vl,[gl]:_l,[Dr]:xl,[pl]:dl,[vl]:ml,[_l]:gl,[xl]:Dr};function jv(n,t){function e(){let k=!1,vt=new Ve,St=null,It=new Ve(0,0,0,0);return{setMask:function(_t){St!==_t&&!k&&(n.colorMask(_t,_t,_t,_t),St=_t)},setLocked:function(_t){k=_t},setClear:function(_t,W,ht,Et,Vt){Vt===!0&&(_t*=Et,W*=Et,ht*=Et),vt.set(_t,W,ht,Et),It.equals(vt)===!1&&(n.clearColor(_t,W,ht,Et),It.copy(vt))},reset:function(){k=!1,St=null,It.set(-1,0,0,0)}}}function i(){let k=!1,vt=!1,St=null,It=null,_t=null;return{setReversed:function(W){if(vt!==W){let ht=t.get("EXT_clip_control");W?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),vt=W;let Et=_t;_t=null,this.setClear(Et)}},getReversed:function(){return vt},setTest:function(W){W?j(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(W){St!==W&&!k&&(n.depthMask(W),St=W)},setFunc:function(W){if(vt&&(W=Jv[W]),It!==W){switch(W){case dl:n.depthFunc(n.NEVER);break;case pl:n.depthFunc(n.ALWAYS);break;case ml:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case gl:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case _l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=W}},setLocked:function(W){k=W},setClear:function(W){_t!==W&&(vt&&(W=1-W),n.clearDepth(W),_t=W)},reset:function(){k=!1,St=null,It=null,_t=null,vt=!1}}}function r(){let k=!1,vt=null,St=null,It=null,_t=null,W=null,ht=null,Et=null,Vt=null;return{setTest:function(Yt){k||(Yt?j(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(Yt){vt!==Yt&&!k&&(n.stencilMask(Yt),vt=Yt)},setFunc:function(Yt,Le,de){(St!==Yt||It!==Le||_t!==de)&&(n.stencilFunc(Yt,Le,de),St=Yt,It=Le,_t=de)},setOp:function(Yt,Le,de){(W!==Yt||ht!==Le||Et!==de)&&(n.stencilOp(Yt,Le,de),W=Yt,ht=Le,Et=de)},setLocked:function(Yt){k=Yt},setClear:function(Yt){Vt!==Yt&&(n.clearStencil(Yt),Vt=Yt)},reset:function(){k=!1,vt=null,St=null,It=null,_t=null,W=null,ht=null,Et=null,Vt=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,E=null,M=null,y=null,x=null,_=null,w=new Wt(0,0,0),T=0,S=!1,b=null,A=null,P=null,N=null,O=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,H=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=H>=1):D.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=H>=2);let C=null,F={},B=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),$=new Ve().fromArray(B),at=new Ve().fromArray(K);function ut(k,vt,St,It){let _t=new Uint8Array(4),W=n.createTexture();n.bindTexture(k,W),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ht=0;ht<St;ht++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(vt+ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return W}let Y={};Y[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Dr),rt(!1),nt(lh),j(n.CULL_FACE),ot(fi);function j(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function lt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ct(k,vt){return u[k]!==vt?(n.bindFramebuffer(k,vt),u[k]=vt,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function J(k,vt){let St=d,It=!1;if(k){St=f.get(vt),St===void 0&&(St=[],f.set(vt,St));let _t=k.textures;if(St.length!==_t.length||St[0]!==n.COLOR_ATTACHMENT0){for(let W=0,ht=_t.length;W<ht;W++)St[W]=n.COLOR_ATTACHMENT0+W;St.length=_t.length,It=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,It=!0);It&&n.drawBuffers(St)}function ft(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let Lt={[_i]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};Lt[ff]=n.MIN,Lt[df]=n.MAX;let U={[pf]:n.ZERO,[Oo]:n.ONE,[mf]:n.SRC_COLOR,[Ga]:n.SRC_ALPHA,[bf]:n.SRC_ALPHA_SATURATE,[_f]:n.DST_COLOR,[xf]:n.DST_ALPHA,[gf]:n.ONE_MINUS_SRC_COLOR,[Ha]:n.ONE_MINUS_SRC_ALPHA,[yf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[Sf]:n.ONE_MINUS_CONSTANT_COLOR,[wf]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(k,vt,St,It,_t,W,ht,Et,Vt,Yt){if(k===fi){v===!0&&(lt(n.BLEND),v=!1);return}if(v===!1&&(j(n.BLEND),v=!0),k!==fl){if(k!==m||Yt!==S){if((p!==_i||y!==_i)&&(n.blendEquation(n.FUNC_ADD),p=_i,y=_i),Yt)switch(k){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hh:n.blendFunc(n.ONE,n.ONE);break;case uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,M=null,x=null,_=null,w.set(0,0,0),T=0,m=k,S=Yt}return}_t=_t||vt,W=W||St,ht=ht||It,(vt!==p||_t!==y)&&(n.blendEquationSeparate(Lt[vt],Lt[_t]),p=vt,y=_t),(St!==E||It!==M||W!==x||ht!==_)&&(n.blendFuncSeparate(U[St],U[It],U[W],U[ht]),E=St,M=It,x=W,_=ht),(Et.equals(w)===!1||Vt!==T)&&(n.blendColor(Et.r,Et.g,Et.b,Vt),w.copy(Et),T=Vt),m=k,S=!1}function st(k,vt){k.side===Ne?lt(n.CULL_FACE):j(n.CULL_FACE);let St=k.side===xn;vt&&(St=!St),rt(St),k.blending===Lr&&k.transparent===!1?ot(fi):ot(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let It=k.stencilWrite;a.setTest(It),It&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),pt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(k){b!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),b=k)}function nt(k){k!==af?(j(n.CULL_FACE),k!==A&&(k===lh?n.cullFace(n.BACK):k===lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),A=k}function xt(k){k!==P&&(G&&n.lineWidth(k),P=k)}function pt(k,vt,St){k?(j(n.POLYGON_OFFSET_FILL),(N!==vt||O!==St)&&(n.polygonOffset(vt,St),N=vt,O=St)):lt(n.POLYGON_OFFSET_FILL)}function Mt(k){k?j(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function Ht(k){k===void 0&&(k=n.TEXTURE0+V-1),C!==k&&(n.activeTexture(k),C=k)}function qt(k,vt,St){St===void 0&&(C===null?St=n.TEXTURE0+V-1:St=C);let It=F[St];It===void 0&&(It={type:void 0,texture:void 0},F[St]=It),(It.type!==k||It.texture!==vt)&&(C!==St&&(n.activeTexture(St),C=St),n.bindTexture(k,vt||Y[k]),It.type=k,It.texture=vt)}function L(){let k=F[C];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(k){$.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function zt(k){at.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),at.copy(k))}function Ot(k,vt){let St=c.get(vt);St===void 0&&(St=new WeakMap,c.set(vt,St));let It=St.get(k);It===void 0&&(It=n.getUniformBlockIndex(vt,k.name),St.set(k,It))}function Tt(k,vt){let It=c.get(vt).get(k);l.get(vt)!==It&&(n.uniformBlockBinding(vt,It,k.__bindingPointIndex),l.set(vt,It))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},C=null,F={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,E=null,M=null,y=null,x=null,_=null,w=new Wt(0,0,0),T=0,S=!1,b=null,A=null,P=null,N=null,O=null,$.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:lt,bindFramebuffer:ct,drawBuffers:J,useProgram:ft,setBlending:ot,setMaterial:st,setFlipSided:rt,setCullFace:nt,setLineWidth:xt,setPolygonOffset:pt,setScissorTest:Mt,activeTexture:Ht,bindTexture:qt,unbindTexture:L,compressedTexImage2D:R,compressedTexImage3D:Z,texImage2D:Rt,texImage3D:gt,updateUBOMapping:Ot,uniformBlockBinding:Tt,texStorage2D:bt,texStorage3D:Ut,texSubImage2D:et,texSubImage3D:dt,compressedTexSubImage2D:it,compressedTexSubImage3D:Dt,scissor:wt,viewport:zt,reset:Qt}}function Qv(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return d?new OffscreenCanvas(L,R):vo("canvas")}function v(L,R,Z){let et=1,dt=qt(L);if((dt.width>Z||dt.height>Z)&&(et=Z/Math.max(dt.width,dt.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let it=Math.floor(et*dt.width),Dt=Math.floor(et*dt.height);u===void 0&&(u=g(it,Dt));let bt=R?g(it,Dt):u;return bt.width=it,bt.height=Dt,bt.getContext("2d").drawImage(L,0,0,it,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+it+"x"+Dt+")."),bt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,R,Z,et,dt=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let it=R;if(R===n.RED&&(Z===n.FLOAT&&(it=n.R32F),Z===n.HALF_FLOAT&&(it=n.R16F),Z===n.UNSIGNED_BYTE&&(it=n.R8)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.R8UI),Z===n.UNSIGNED_SHORT&&(it=n.R16UI),Z===n.UNSIGNED_INT&&(it=n.R32UI),Z===n.BYTE&&(it=n.R8I),Z===n.SHORT&&(it=n.R16I),Z===n.INT&&(it=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(it=n.RG32F),Z===n.HALF_FLOAT&&(it=n.RG16F),Z===n.UNSIGNED_BYTE&&(it=n.RG8)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RG8UI),Z===n.UNSIGNED_SHORT&&(it=n.RG16UI),Z===n.UNSIGNED_INT&&(it=n.RG32UI),Z===n.BYTE&&(it=n.RG8I),Z===n.SHORT&&(it=n.RG16I),Z===n.INT&&(it=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGB16UI),Z===n.UNSIGNED_INT&&(it=n.RGB32UI),Z===n.BYTE&&(it=n.RGB8I),Z===n.SHORT&&(it=n.RGB16I),Z===n.INT&&(it=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),Z===n.UNSIGNED_INT&&(it=n.RGBA32UI),Z===n.BYTE&&(it=n.RGBA8I),Z===n.SHORT&&(it=n.RGBA16I),Z===n.INT&&(it=n.RGBA32I)),R===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),R===n.RGBA){let Dt=dt?go:he.getTransfer(et);Z===n.FLOAT&&(it=n.RGBA32F),Z===n.HALF_FLOAT&&(it=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(it=Dt===ve?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(L,R){let Z;return L?R===null||R===Ci||R===Os?Z=n.DEPTH24_STENCIL8:R===vn?Z=n.DEPTH32F_STENCIL8:R===Ns&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ci||R===Os?Z=n.DEPTH_COMPONENT24:R===vn?Z=n.DEPTH_COMPONENT32F:R===Ns&&(Z=n.DEPTH_COMPONENT16),Z}function x(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==en&&L.minFilter!==sn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function _(L){let R=L.target;R.removeEventListener("dispose",_),T(R),R.isVideoTexture&&h.delete(R)}function w(L){let R=L.target;R.removeEventListener("dispose",w),b(R)}function T(L){let R=i.get(L);if(R.__webglInit===void 0)return;let Z=L.source,et=f.get(Z);if(et){let dt=et[R.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(L),Object.keys(et).length===0&&f.delete(Z)}i.remove(L)}function S(L){let R=i.get(L);n.deleteTexture(R.__webglTexture);let Z=L.source,et=f.get(Z);delete et[R.__cacheKey],o.memory.textures--}function b(L){let R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(R.__webglFramebuffer[et]))for(let dt=0;dt<R.__webglFramebuffer[et].length;dt++)n.deleteFramebuffer(R.__webglFramebuffer[et][dt]);else n.deleteFramebuffer(R.__webglFramebuffer[et]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[et])}else{if(Array.isArray(R.__webglFramebuffer))for(let et=0;et<R.__webglFramebuffer.length;et++)n.deleteFramebuffer(R.__webglFramebuffer[et]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let et=0;et<R.__webglColorRenderbuffer.length;et++)R.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[et]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=L.textures;for(let et=0,dt=Z.length;et<dt;et++){let it=i.get(Z[et]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove(Z[et])}i.remove(L)}let A=0;function P(){A=0}function N(){let L=A;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),A+=1,L}function O(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function V(L,R){let Z=i.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let et=L.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(Z,L,R);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function G(L,R){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){Y(Z,L,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function H(L,R){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){Y(Z,L,R);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function D(L,R){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){j(Z,L,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}let C={[Ms]:n.REPEAT,[cr]:n.CLAMP_TO_EDGE,[ka]:n.MIRRORED_REPEAT},F={[en]:n.NEAREST,[Uf]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[Sl]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},B={[Bf]:n.NEVER,[Wf]:n.ALWAYS,[zf]:n.LESS,[Wo]:n.LEQUAL,[Vf]:n.EQUAL,[kf]:n.GEQUAL,[Gf]:n.GREATER,[Hf]:n.NOTEQUAL};function K(L,R){if(R.type===vn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===sn||R.magFilter===Sl||R.magFilter===zo||R.magFilter===Ei||R.minFilter===sn||R.minFilter===Sl||R.minFilter===zo||R.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,C[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,C[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,C[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,F[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,F[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,B[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===en||R.minFilter!==zo&&R.minFilter!==Ei||R.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function $(L,R){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",_));let et=R.source,dt=f.get(et);dt===void 0&&(dt={},f.set(et,dt));let it=O(R);if(it!==L.__cacheKey){dt[it]===void 0&&(dt[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[it].usedTimes++;let Dt=dt[L.__cacheKey];Dt!==void 0&&(dt[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(R)),L.__cacheKey=it,L.__webglTexture=dt[it].texture}return Z}function at(L,R,Z){return Math.floor(Math.floor(L/Z)/R)}function ut(L,R,Z,et){let it=L.updateRanges;if(it.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Z,et,R.data);else{it.sort((gt,wt)=>gt.start-wt.start);let Dt=0;for(let gt=1;gt<it.length;gt++){let wt=it[Dt],zt=it[gt],Ot=wt.start+wt.count,Tt=at(zt.start,R.width,4),Qt=at(wt.start,R.width,4);zt.start<=Ot+1&&Tt===Qt&&at(zt.start+zt.count-1,R.width,4)===Tt?wt.count=Math.max(wt.count,zt.start+zt.count-wt.start):(++Dt,it[Dt]=zt)}it.length=Dt+1;let bt=n.getParameter(n.UNPACK_ROW_LENGTH),Ut=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let gt=0,wt=it.length;gt<wt;gt++){let zt=it[gt],Ot=Math.floor(zt.start/4),Tt=Math.ceil(zt.count/4),Qt=Ot%R.width,k=Math.floor(Ot/R.width),vt=Tt,St=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,Qt,k,vt,St,Z,et,R.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,bt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function Y(L,R,Z){let et=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(et=n.TEXTURE_3D);let dt=$(L,R),it=R.source;e.bindTexture(et,L.__webglTexture,n.TEXTURE0+Z);let Dt=i.get(it);if(it.version!==Dt.__version||dt===!0){e.activeTexture(n.TEXTURE0+Z);let bt=he.getPrimaries(he.workingColorSpace),Ut=R.colorSpace===Zi?null:he.getPrimaries(R.colorSpace),Rt=R.colorSpace===Zi||bt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let gt=v(R.image,!1,r.maxTextureSize);gt=Ht(R,gt);let wt=s.convert(R.format,R.colorSpace),zt=s.convert(R.type),Ot=M(R.internalFormat,wt,zt,R.colorSpace,R.isVideoTexture);K(et,R);let Tt,Qt=R.mipmaps,k=R.isVideoTexture!==!0,vt=Dt.__version===void 0||dt===!0,St=it.dataReady,It=x(R,gt);if(R.isDepthTexture)Ot=y(R.format===Bs,R.type),vt&&(k?e.texStorage2D(n.TEXTURE_2D,1,Ot,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Ot,gt.width,gt.height,0,wt,zt,null));else if(R.isDataTexture)if(Qt.length>0){k&&vt&&e.texStorage2D(n.TEXTURE_2D,It,Ot,Qt[0].width,Qt[0].height);for(let _t=0,W=Qt.length;_t<W;_t++)Tt=Qt[_t],k?St&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Tt.width,Tt.height,wt,zt,Tt.data):e.texImage2D(n.TEXTURE_2D,_t,Ot,Tt.width,Tt.height,0,wt,zt,Tt.data);R.generateMipmaps=!1}else k?(vt&&e.texStorage2D(n.TEXTURE_2D,It,Ot,gt.width,gt.height),St&&ut(R,gt,wt,zt)):e.texImage2D(n.TEXTURE_2D,0,Ot,gt.width,gt.height,0,wt,zt,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){k&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Ot,Qt[0].width,Qt[0].height,gt.depth);for(let _t=0,W=Qt.length;_t<W;_t++)if(Tt=Qt[_t],R.format!==En)if(wt!==null)if(k){if(St)if(R.layerUpdates.size>0){let ht=Ih(Tt.width,Tt.height,R.format,R.type);for(let Et of R.layerUpdates){let Vt=Tt.data.subarray(Et*ht/Tt.data.BYTES_PER_ELEMENT,(Et+1)*ht/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,Et,Tt.width,Tt.height,1,wt,Vt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,Tt.width,Tt.height,gt.depth,wt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,Ot,Tt.width,Tt.height,gt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,Tt.width,Tt.height,gt.depth,wt,zt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,Ot,Tt.width,Tt.height,gt.depth,0,wt,zt,Tt.data)}else{k&&vt&&e.texStorage2D(n.TEXTURE_2D,It,Ot,Qt[0].width,Qt[0].height);for(let _t=0,W=Qt.length;_t<W;_t++)Tt=Qt[_t],R.format!==En?wt!==null?k?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,Tt.width,Tt.height,wt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,Ot,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?St&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Tt.width,Tt.height,wt,zt,Tt.data):e.texImage2D(n.TEXTURE_2D,_t,Ot,Tt.width,Tt.height,0,wt,zt,Tt.data)}else if(R.isDataArrayTexture)if(k){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Ot,gt.width,gt.height,gt.depth),St)if(R.layerUpdates.size>0){let _t=Ih(gt.width,gt.height,R.format,R.type);for(let W of R.layerUpdates){let ht=gt.data.subarray(W*_t/gt.data.BYTES_PER_ELEMENT,(W+1)*_t/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,W,gt.width,gt.height,1,wt,zt,ht)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,wt,zt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,gt.width,gt.height,gt.depth,0,wt,zt,gt.data);else if(R.isData3DTexture)k?(vt&&e.texStorage3D(n.TEXTURE_3D,It,Ot,gt.width,gt.height,gt.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,wt,zt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,gt.width,gt.height,gt.depth,0,wt,zt,gt.data);else if(R.isFramebufferTexture){if(vt)if(k)e.texStorage2D(n.TEXTURE_2D,It,Ot,gt.width,gt.height);else{let _t=gt.width,W=gt.height;for(let ht=0;ht<It;ht++)e.texImage2D(n.TEXTURE_2D,ht,Ot,_t,W,0,wt,zt,null),_t>>=1,W>>=1}}else if(Qt.length>0){if(k&&vt){let _t=qt(Qt[0]);e.texStorage2D(n.TEXTURE_2D,It,Ot,_t.width,_t.height)}for(let _t=0,W=Qt.length;_t<W;_t++)Tt=Qt[_t],k?St&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,wt,zt,Tt):e.texImage2D(n.TEXTURE_2D,_t,Ot,wt,zt,Tt);R.generateMipmaps=!1}else if(k){if(vt){let _t=qt(gt);e.texStorage2D(n.TEXTURE_2D,It,Ot,_t.width,_t.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,zt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Ot,wt,zt,gt);m(R)&&p(et),Dt.__version=it.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function j(L,R,Z){if(R.image.length!==6)return;let et=$(L,R),dt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);let it=i.get(dt);if(dt.version!==it.__version||et===!0){e.activeTexture(n.TEXTURE0+Z);let Dt=he.getPrimaries(he.workingColorSpace),bt=R.colorSpace===Zi?null:he.getPrimaries(R.colorSpace),Ut=R.colorSpace===Zi||Dt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Rt=R.isCompressedTexture||R.image[0].isCompressedTexture,gt=R.image[0]&&R.image[0].isDataTexture,wt=[];for(let W=0;W<6;W++)!Rt&&!gt?wt[W]=v(R.image[W],!0,r.maxCubemapSize):wt[W]=gt?R.image[W].image:R.image[W],wt[W]=Ht(R,wt[W]);let zt=wt[0],Ot=s.convert(R.format,R.colorSpace),Tt=s.convert(R.type),Qt=M(R.internalFormat,Ot,Tt,R.colorSpace),k=R.isVideoTexture!==!0,vt=it.__version===void 0||et===!0,St=dt.dataReady,It=x(R,zt);K(n.TEXTURE_CUBE_MAP,R);let _t;if(Rt){k&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Qt,zt.width,zt.height);for(let W=0;W<6;W++){_t=wt[W].mipmaps;for(let ht=0;ht<_t.length;ht++){let Et=_t[ht];R.format!==En?Ot!==null?k?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht,0,0,Et.width,Et.height,Ot,Et.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht,Qt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht,0,0,Et.width,Et.height,Ot,Tt,Et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht,Qt,Et.width,Et.height,0,Ot,Tt,Et.data)}}}else{if(_t=R.mipmaps,k&&vt){_t.length>0&&It++;let W=qt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Qt,W.width,W.height)}for(let W=0;W<6;W++)if(gt){k?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,wt[W].width,wt[W].height,Ot,Tt,wt[W].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Qt,wt[W].width,wt[W].height,0,Ot,Tt,wt[W].data);for(let ht=0;ht<_t.length;ht++){let Vt=_t[ht].image[W].image;k?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht+1,0,0,Vt.width,Vt.height,Ot,Tt,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht+1,Qt,Vt.width,Vt.height,0,Ot,Tt,Vt.data)}}else{k?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Ot,Tt,wt[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Qt,Ot,Tt,wt[W]);for(let ht=0;ht<_t.length;ht++){let Et=_t[ht];k?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht+1,0,0,Ot,Tt,Et.image[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ht+1,Qt,Ot,Tt,Et.image[W])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),it.__version=dt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function lt(L,R,Z,et,dt,it){let Dt=s.convert(Z.format,Z.colorSpace),bt=s.convert(Z.type),Ut=M(Z.internalFormat,Dt,bt,Z.colorSpace),Rt=i.get(R),gt=i.get(Z);if(gt.__renderTarget=R,!Rt.__hasExternalTextures){let wt=Math.max(1,R.width>>it),zt=Math.max(1,R.height>>it);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,it,Ut,wt,zt,R.depth,0,Dt,bt,null):e.texImage2D(dt,it,Ut,wt,zt,0,Dt,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,dt,gt.__webglTexture,0,xt(R)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,dt,gt.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(L,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){let et=R.depthTexture,dt=et&&et.isDepthTexture?et.type:null,it=y(R.stencilBuffer,dt),Dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=xt(R);pt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,it,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,it,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,it,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,L)}else{let et=R.textures;for(let dt=0;dt<et.length;dt++){let it=et[dt],Dt=s.convert(it.format,it.colorSpace),bt=s.convert(it.type),Ut=M(it.internalFormat,Dt,bt,it.colorSpace),Rt=xt(R);Z&&pt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Ut,R.width,R.height):pt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,Ut,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(R.depthTexture);et.__renderTarget=R,(!et.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),V(R.depthTexture,0);let dt=et.__webglTexture,it=xt(R);if(R.depthTexture.format===Ss)pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(R.depthTexture.format===Bs)pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function ft(L){let R=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let et=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),et){let dt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,et.removeEventListener("dispose",dt)};et.addEventListener("dispose",dt),R.__depthDisposeCallback=dt}R.__boundDepthTexture=et}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let et=L.texture.mipmaps;et&&et.length>0?J(R.__webglFramebuffer[0],L):J(R.__webglFramebuffer,L)}else if(Z){R.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[et]),R.__webglDepthbuffer[et]===void 0)R.__webglDepthbuffer[et]=n.createRenderbuffer(),ct(R.__webglDepthbuffer[et],L,!1);else{let dt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,it)}}else{let et=L.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ct(R.__webglDepthbuffer,L,!1);else{let dt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,it)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(L,R,Z){let et=i.get(L);R!==void 0&&lt(et.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ft(L)}function U(L){let R=L.texture,Z=i.get(L),et=i.get(R);L.addEventListener("dispose",w);let dt=L.textures,it=L.isWebGLCubeRenderTarget===!0,Dt=dt.length>1;if(Dt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=R.version,o.memory.textures++),it){Z.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[bt]=[];for(let Ut=0;Ut<R.mipmaps.length;Ut++)Z.__webglFramebuffer[bt][Ut]=n.createFramebuffer()}else Z.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let bt=0;bt<R.mipmaps.length;bt++)Z.__webglFramebuffer[bt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let bt=0,Ut=dt.length;bt<Ut;bt++){let Rt=i.get(dt[bt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&pt(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let bt=0;bt<dt.length;bt++){let Ut=dt[bt];Z.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[bt]);let Rt=s.convert(Ut.format,Ut.colorSpace),gt=s.convert(Ut.type),wt=M(Ut.internalFormat,Rt,gt,Ut.colorSpace,L.isXRRenderTarget===!0),zt=xt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,wt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),K(n.TEXTURE_CUBE_MAP,R);for(let bt=0;bt<6;bt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ut=0;Ut<R.mipmaps.length;Ut++)lt(Z.__webglFramebuffer[bt][Ut],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut);else lt(Z.__webglFramebuffer[bt],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let bt=0,Ut=dt.length;bt<Ut;bt++){let Rt=dt[bt],gt=i.get(Rt),wt=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(wt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,gt.__webglTexture),K(wt,Rt),lt(Z.__webglFramebuffer,L,Rt,n.COLOR_ATTACHMENT0+bt,wt,0),m(Rt)&&p(wt)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(bt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,et.__webglTexture),K(bt,R),R.mipmaps&&R.mipmaps.length>0)for(let Ut=0;Ut<R.mipmaps.length;Ut++)lt(Z.__webglFramebuffer[Ut],L,R,n.COLOR_ATTACHMENT0,bt,Ut);else lt(Z.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,bt,0);m(R)&&p(bt),e.unbindTexture()}L.depthBuffer&&ft(L)}function ot(L){let R=L.textures;for(let Z=0,et=R.length;Z<et;Z++){let dt=R[Z];if(m(dt)){let it=E(L),Dt=i.get(dt).__webglTexture;e.bindTexture(it,Dt),p(it),e.unbindTexture()}}}let st=[],rt=[];function nt(L){if(L.samples>0){if(pt(L)===!1){let R=L.textures,Z=L.width,et=L.height,dt=n.COLOR_BUFFER_BIT,it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(L),bt=R.length>1;if(bt)for(let Rt=0;Rt<R.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Ut=L.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<R.length;Rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let gt=i.get(R[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,Z,et,0,0,Z,et,dt,n.NEAREST),l===!0&&(st.length=0,rt.length=0,st.push(n.COLOR_ATTACHMENT0+Rt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(st.push(it),rt.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,rt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Rt=0;Rt<R.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let gt=i.get(R[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function xt(L){return Math.min(r.maxSamples,L.samples)}function pt(L){let R=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Mt(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function Ht(L,R){let Z=L.colorSpace,et=L.format,dt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Ur&&Z!==Zi&&(he.getTransfer(Z)===ve?(et!==En||dt!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=H,this.setTextureCube=D,this.rebindTextures=Lt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=pt}function t_(n,t){function e(i,r=Zi){let s,o=he.getTransfer(r);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===Ns)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===Ri)return n.HALF_FLOAT;if(i===_h)return n.ALPHA;if(i===yh)return n.RGB;if(i===En)return n.RGBA;if(i===Ss)return n.DEPTH_COMPONENT;if(i===Bs)return n.DEPTH_STENCIL;if(i===zs)return n.RED;if(i===El)return n.RED_INTEGER;if(i===bh)return n.RG;if(i===Cl)return n.RG_INTEGER;if(i===Rl)return n.RGBA_INTEGER;if(i===Vo||i===Go||i===Ho||i===ko)if(o===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Vo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Vo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Pl||i===Ll||i===Dl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Fl||i===Nl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ul||i===Fl)return o===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ol||i===Bl||i===zl||i===Vl||i===Gl||i===Hl||i===kl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Kl||i===$l)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ol)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===jl||i===Ql)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Jl)return o===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===ec||i===nc||i===ic)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===tc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Tn({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends yi{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new kh,p={},E=e.getContextAttributes(),M=null,y=null,x=[],_=[],w=new mt,T=null,S=new Sn;S.viewport=new Ve;let b=new Sn;b.viewport=new Ve;let A=[S,b],P=new ul,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=x[Y];return j===void 0&&(j=new Cs,x[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=x[Y];return j===void 0&&(j=new Cs,x[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=x[Y];return j===void 0&&(j=new Cs,x[Y]=j),j.getHandSpace()};function V(Y){let j=_.indexOf(Y.inputSource);if(j===-1)return;let lt=x[j];lt!==void 0&&(lt.update(Y.inputSource,Y.frame,c||o),lt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",H);for(let Y=0;Y<x.length;Y++){let j=_[Y];j!==null&&(_[Y]=null,x[Y].disconnect(j))}N=null,O=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(M),d=null,f=null,u=null,r=null,y=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",H),E.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,ct=null,J=null;E.depth&&(J=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=E.stencil?Bs:Ss,ct=E.stencil?Os:Ci);let ft={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ft),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new wn(f.textureWidth,f.textureHeight,{format:En,type:Kn,depthTexture:new zr(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,lt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wn(d.framebufferWidth,d.framebufferHeight,{format:En,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ut.setContext(r),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let j=0;j<Y.removed.length;j++){let lt=Y.removed[j],ct=_.indexOf(lt);ct>=0&&(_[ct]=null,x[ct].disconnect(lt))}for(let j=0;j<Y.added.length;j++){let lt=Y.added[j],ct=_.indexOf(lt);if(ct===-1){for(let ft=0;ft<x.length;ft++)if(ft>=_.length){_.push(lt),ct=ft;break}else if(_[ft]===null){_[ft]=lt,ct=ft;break}if(ct===-1)break}let J=x[ct];J&&J.connect(lt)}}let D=new z,C=new z;function F(Y,j,lt){D.setFromMatrixPosition(j.matrixWorld),C.setFromMatrixPosition(lt.matrixWorld);let ct=D.distanceTo(C),J=j.projectionMatrix.elements,ft=lt.projectionMatrix.elements,Lt=J[14]/(J[10]-1),U=J[14]/(J[10]+1),ot=(J[9]+1)/J[5],st=(J[9]-1)/J[5],rt=(J[8]-1)/J[0],nt=(ft[8]+1)/ft[0],xt=Lt*rt,pt=Lt*nt,Mt=ct/(-rt+nt),Ht=Mt*-rt;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ht),Y.translateZ(Mt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),J[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let qt=Lt+Mt,L=U+Mt,R=xt-Ht,Z=pt+(ct-Ht),et=ot*U/L*qt,dt=st*U/L*qt;Y.projectionMatrix.makePerspective(R,Z,et,dt,qt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function B(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let j=Y.near,lt=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),P.near=b.near=S.near=j,P.far=b.far=S.far=lt,(N!==P.near||O!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,O=P.far),P.layers.mask=Y.layers.mask|6,S.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let ct=Y.parent,J=P.cameras;B(P,ct);for(let ft=0;ft<J.length;ft++)B(J[ft],ct);J.length===2?F(P,S,b):P.projectionMatrix.copy(S.projectionMatrix),K(Y,P,ct)};function K(Y,j,lt){lt===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(lt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ws*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let $=null;function at(Y,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ct=!1;lt.length!==P.cameras.length&&(P.cameras.length=0,ct=!0);for(let U=0;U<lt.length;U++){let ot=lt[U],st=null;if(d!==null)st=d.getViewport(ot);else{let nt=u.getViewSubImage(f,ot);st=nt.viewport,U===0&&(t.setRenderTargetTextures(y,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(y))}let rt=A[U];rt===void 0&&(rt=new Sn,rt.layers.enable(U),rt.viewport=new Ve,A[U]=rt),rt.matrix.fromArray(ot.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ot.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(st.x,st.y,st.width,st.height),U===0&&(P.matrix.copy(rt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ct===!0&&P.cameras.push(rt)}let J=r.enabledFeatures;if(J&&J.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let U=u.getDepthInformation(lt[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(J&&J.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<lt.length;U++){let ot=lt[U].camera;if(ot){let st=p[ot];st||(st=new So,p[ot]=st);let rt=u.getCameraImage(ot);st.sourceTexture=rt}}}}for(let lt=0;lt<x.length;lt++){let ct=_[lt],J=x[lt];ct!==null&&J!==void 0&&J.update(ct,j,c||o)}$&&$(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let ut=new Sd;ut.setAnimationLoop(at),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}},Kr=new nn,i_=new te;function r_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ah(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,E,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),M=E.envMap,y=E.envMapRotation;M&&(m.envMap.value=M,Kr.copy(y),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(Kr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function s_(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){let y=M.program;i.uniformBlockBinding(E,y)}function c(E,M){let y=r[E.id];y===void 0&&(g(E),y=h(E),r[E.id]=y,E.addEventListener("dispose",m));let x=M.program;i.updateUBOMapping(E,x);let _=t.render.frame;s[E.id]!==_&&(f(E),s[E.id]=_)}function h(E){let M=u();E.__bindingPointIndex=M;let y=n.createBuffer(),x=E.__size,_=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let M=r[E.id],y=E.uniforms,x=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,w=y.length;_<w;_++){let T=Array.isArray(y[_])?y[_]:[y[_]];for(let S=0,b=T.length;S<b;S++){let A=T[S];if(d(A,_,S,x)===!0){let P=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],O=0;for(let V=0;V<N.length;V++){let G=N[V],H=v(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,P+O,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,O),O+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,M,y,x){let _=E.value,w=M+"_"+y;if(x[w]===void 0)return typeof _=="number"||typeof _=="boolean"?x[w]=_:x[w]=_.clone(),!0;{let T=x[w];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return x[w]=_,!0}else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function g(E){let M=E.uniforms,y=0,x=16;for(let w=0,T=M.length;w<T;w++){let S=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,A=S.length;b<A;b++){let P=S[b],N=Array.isArray(P.value)?P.value:[P.value];for(let O=0,V=N.length;O<V;O++){let G=N[O],H=v(G),D=y%x,C=D%H.boundary,F=D+C;y+=C,F!==0&&x-F<H.storage&&(y+=x-F),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=H.storage}}}let _=y%x;return _>0&&(y+=x-_),E.__size=y,E.__cache={},this}function v(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){let M=E.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var ac=class{constructor(t={}){let{canvas:e=Xf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,x=!1;this._outputColorSpace=ke;let _=0,w=0,T=null,S=-1,b=null,A=new Ve,P=new Ve,N=null,O=new Wt(0),V=0,G=e.width,H=e.height,D=1,C=null,F=null,B=new Ve(0,0,G,H),K=new Ve(0,0,G,H),$=!1,at=new Br,ut=!1,Y=!1,j=new te,lt=new z,ct=new Ve,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Lt(){return T===null?D:1}let U=i;function ot(I,X){return e.getContext(I,X)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){let X="webgl2";if(U=ot(X,I),U===null)throw ot(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let st,rt,nt,xt,pt,Mt,Ht,qt,L,R,Z,et,dt,it,Dt,bt,Ut,Rt,gt,wt,zt,Ot,Tt,Qt;function k(){st=new Sx(U),st.init(),Ot=new t_(U,st),rt=new gx(U,st,t,Ot),nt=new jv(U,st),rt.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),xt=new Ax(U),pt=new zv,Mt=new Qv(U,st,nt,pt,rt,Ot,xt),Ht=new vx(y),qt=new Mx(y),L=new Lm(U),Tt=new px(U,L),R=new wx(U,L,xt,Tt),Z=new Cx(U,R,L,xt),gt=new Ex(U,rt,Mt),bt=new xx(pt),et=new Bv(y,Ht,qt,st,rt,Tt,bt),dt=new r_(y,pt),it=new Gv,Dt=new Yv(st),Rt=new dx(y,Ht,qt,nt,Z,d,l),Ut=new $v(y,Z,rt),Qt=new s_(U,xt,rt,nt),wt=new mx(U,st,xt),zt=new Tx(U,st,xt),xt.programs=et.programs,y.capabilities=rt,y.extensions=st,y.properties=pt,y.renderLists=it,y.shadowMap=Ut,y.state=nt,y.info=xt}k();let vt=new Wh(y,U);this.xr=vt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=st.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=st.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(I){I!==void 0&&(D=I,this.setSize(G,H,!1))},this.getSize=function(I){return I.set(G,H)},this.setSize=function(I,X,Q=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=I,H=X,e.width=Math.floor(I*D),e.height=Math.floor(X*D),Q===!0&&(e.style.width=I+"px",e.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(G*D,H*D).floor()},this.setDrawingBufferSize=function(I,X,Q){G=I,H=X,D=Q,e.width=Math.floor(I*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(B)},this.setViewport=function(I,X,Q,tt){I.isVector4?B.set(I.x,I.y,I.z,I.w):B.set(I,X,Q,tt),nt.viewport(A.copy(B).multiplyScalar(D).round())},this.getScissor=function(I){return I.copy(K)},this.setScissor=function(I,X,Q,tt){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,X,Q,tt),nt.scissor(P.copy(K).multiplyScalar(D).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(I){nt.setScissorTest($=I)},this.setOpaqueSort=function(I){C=I},this.setTransparentSort=function(I){F=I},this.getClearColor=function(I){return I.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,Q=!0){let tt=0;if(I){let q=!1;if(T!==null){let yt=T.texture.format;q=yt===Rl||yt===Cl||yt===El}if(q){let yt=T.texture.type,Ct=yt===Kn||yt===Ci||yt===Ns||yt===Os||yt===Tl||yt===Al,Ft=Rt.getClearColor(),Pt=Rt.getClearAlpha(),Zt=Ft.r,jt=Ft.g,Gt=Ft.b;Ct?(g[0]=Zt,g[1]=jt,g[2]=Gt,g[3]=Pt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Zt,v[1]=jt,v[2]=Gt,v[3]=Pt,U.clearBufferiv(U.COLOR,0,v))}else tt|=U.COLOR_BUFFER_BIT}X&&(tt|=U.DEPTH_BUFFER_BIT),Q&&(tt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Rt.dispose(),it.dispose(),Dt.dispose(),pt.dispose(),Ht.dispose(),qt.dispose(),Z.dispose(),Tt.dispose(),Qt.dispose(),et.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",de),vt.removeEventListener("sessionend",hn),In.stop()};function St(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let I=xt.autoReset,X=Ut.enabled,Q=Ut.autoUpdate,tt=Ut.needsUpdate,q=Ut.type;k(),xt.autoReset=I,Ut.enabled=X,Ut.autoUpdate=Q,Ut.needsUpdate=tt,Ut.type=q}function _t(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function W(I){let X=I.target;X.removeEventListener("dispose",W),ht(X)}function ht(I){Et(I),pt.remove(I)}function Et(I){let X=pt.get(I).programs;X!==void 0&&(X.forEach(function(Q){et.releaseProgram(Q)}),I.isShaderMaterial&&et.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,Q,tt,q,yt){X===null&&(X=J);let Ct=q.isMesh&&q.matrixWorld.determinant()<0,Ft=$0(I,X,Q,tt,q);nt.setMaterial(tt,Ct);let Pt=Q.index,Zt=1;if(tt.wireframe===!0){if(Pt=R.getWireframeAttribute(Q),Pt===void 0)return;Zt=2}let jt=Q.drawRange,Gt=Q.attributes.position,le=jt.start*Zt,be=(jt.start+jt.count)*Zt;yt!==null&&(le=Math.max(le,yt.start*Zt),be=Math.min(be,(yt.start+yt.count)*Zt)),Pt!==null?(le=Math.max(le,0),be=Math.min(be,Pt.count)):Gt!=null&&(le=Math.max(le,0),be=Math.min(be,Gt.count));let ze=be-le;if(ze<0||ze===1/0)return;Tt.setup(q,tt,Ft,Q,Pt);let Ee,Te=wt;if(Pt!==null&&(Ee=L.get(Pt),Te=zt,Te.setIndex(Ee)),q.isMesh)tt.wireframe===!0?(nt.setLineWidth(tt.wireframeLinewidth*Lt()),Te.setMode(U.LINES)):Te.setMode(U.TRIANGLES);else if(q.isLine){let kt=tt.linewidth;kt===void 0&&(kt=1),nt.setLineWidth(kt*Lt()),q.isLineSegments?Te.setMode(U.LINES):q.isLineLoop?Te.setMode(U.LINE_LOOP):Te.setMode(U.LINE_STRIP)}else q.isPoints?Te.setMode(U.POINTS):q.isSprite&&Te.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Te.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kt=q._multiDrawStarts,De=q._multiDrawCounts,ue=q._multiDrawCount,Pn=Pt?L.get(Pt).bytesPerElement:1,os=pt.get(tt).currentProgram.getUniforms();for(let Ln=0;Ln<ue;Ln++)os.setValue(U,"_gl_DrawID",Ln),Te.render(kt[Ln]/Pn,De[Ln])}else if(q.isInstancedMesh)Te.renderInstances(le,ze,q.count);else if(Q.isInstancedBufferGeometry){let kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,De=Math.min(Q.instanceCount,kt);Te.renderInstances(le,ze,De)}else Te.render(le,ze)};function Vt(I,X,Q){I.transparent===!0&&I.side===Ne&&I.forceSinglePass===!1?(I.side=xn,I.needsUpdate=!0,xa(I,X,Q),I.side=li,I.needsUpdate=!0,xa(I,X,Q),I.side=Ne):xa(I,X,Q)}this.compile=function(I,X,Q=null){Q===null&&(Q=I),p=Dt.get(Q),p.init(X),M.push(p),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),I!==Q&&I.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let tt=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let Ct=0;Ct<yt.length;Ct++){let Ft=yt[Ct];Vt(Ft,Q,q),tt.add(Ft)}else Vt(yt,Q,q),tt.add(yt)}),p=M.pop(),tt},this.compileAsync=function(I,X,Q=null){let tt=this.compile(I,X,Q);return new Promise(q=>{function yt(){if(tt.forEach(function(Ct){pt.get(Ct).currentProgram.isReady()&&tt.delete(Ct)}),tt.size===0){q(I);return}setTimeout(yt,10)}st.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Yt=null;function Le(I){Yt&&Yt(I)}function de(){In.stop()}function hn(){In.start()}let In=new Sd;In.setAnimationLoop(Le),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(I){Yt=I,vt.setAnimationLoop(I),I===null?In.stop():In.start()},vt.addEventListener("sessionstart",de),vt.addEventListener("sessionend",hn),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(X),X=vt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,X,T),p=Dt.get(I,M.length),p.init(X),M.push(p),j.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),at.setFromProjectionMatrix(j,ai,X.reversedDepth),Y=this.localClippingEnabled,ut=bt.init(this.clippingPlanes,Y),m=it.get(I,E.length),m.init(),E.push(m),vt.enabled===!0&&vt.isPresenting===!0){let yt=y.xr.getDepthSensingMesh();yt!==null&&er(yt,X,-1/0,y.sortObjects)}er(I,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(C,F),ft=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,ft&&Rt.addToRenderList(m,I),this.info.render.frame++,ut===!0&&bt.beginShadows();let Q=p.state.shadowsArray;Ut.render(Q,I,X),ut===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let yt=X.cameras;if(q.length>0)for(let Ct=0,Ft=yt.length;Ct<Ft;Ct++){let Pt=yt[Ct];wr(tt,q,I,Pt)}ft&&Rt.render(I);for(let Ct=0,Ft=yt.length;Ct<Ft;Ct++){let Pt=yt[Ct];bn(m,I,Pt,Pt.viewport)}}else q.length>0&&wr(tt,q,I,X),ft&&Rt.render(I),bn(m,I,X);T!==null&&w===0&&(Mt.updateMultisampleRenderTarget(T),Mt.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(y,I,X),Tt.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],ut===!0&&bt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function er(I,X,Q,tt){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||at.intersectsSprite(I)){tt&&ct.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Ct=Z.update(I),Ft=I.material;Ft.visible&&m.push(I,Ct,Ft,Q,ct.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||at.intersectsObject(I))){let Ct=Z.update(I),Ft=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ct.copy(I.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ct.copy(Ct.boundingSphere.center)),ct.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(Ft)){let Pt=Ct.groups;for(let Zt=0,jt=Pt.length;Zt<jt;Zt++){let Gt=Pt[Zt],le=Ft[Gt.materialIndex];le&&le.visible&&m.push(I,Ct,le,Q,ct.z,Gt)}}else Ft.visible&&m.push(I,Ct,Ft,Q,ct.z,null)}}let yt=I.children;for(let Ct=0,Ft=yt.length;Ct<Ft;Ct++)er(yt[Ct],X,Q,tt)}function bn(I,X,Q,tt){let q=I.opaque,yt=I.transmissive,Ct=I.transparent;p.setupLightsView(Q),ut===!0&&bt.setGlobalState(y.clippingPlanes,Q),tt&&nt.viewport(A.copy(tt)),q.length>0&&ga(q,X,Q),yt.length>0&&ga(yt,X,Q),Ct.length>0&&ga(Ct,X,Q),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function wr(I,X,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new wn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Ri:Kn,minFilter:Ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let yt=p.state.transmissionRenderTarget[tt.id],Ct=tt.viewport||A;yt.setSize(Ct.z*y.transmissionResolutionScale,Ct.w*y.transmissionResolutionScale);let Ft=y.getRenderTarget(),Pt=y.getActiveCubeFace(),Zt=y.getActiveMipmapLevel();y.setRenderTarget(yt),y.getClearColor(O),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),ft&&Rt.render(Q);let jt=y.toneMapping;y.toneMapping=Yi;let Gt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),ut===!0&&bt.setGlobalState(y.clippingPlanes,tt),ga(I,Q,tt),Mt.updateMultisampleRenderTarget(yt),Mt.updateRenderTargetMipmap(yt),st.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let be=0,ze=X.length;be<ze;be++){let Ee=X[be],Te=Ee.object,kt=Ee.geometry,De=Ee.material,ue=Ee.group;if(De.side===Ne&&Te.layers.test(tt.layers)){let Pn=De.side;De.side=xn,De.needsUpdate=!0,Cu(Te,Q,tt,kt,De,ue),De.side=Pn,De.needsUpdate=!0,le=!0}}le===!0&&(Mt.updateMultisampleRenderTarget(yt),Mt.updateRenderTargetMipmap(yt))}y.setRenderTarget(Ft,Pt,Zt),y.setClearColor(O,V),Gt!==void 0&&(tt.viewport=Gt),y.toneMapping=jt}function ga(I,X,Q){let tt=X.isScene===!0?X.overrideMaterial:null;for(let q=0,yt=I.length;q<yt;q++){let Ct=I[q],Ft=Ct.object,Pt=Ct.geometry,Zt=Ct.group,jt=Ct.material;jt.allowOverride===!0&&tt!==null&&(jt=tt),Ft.layers.test(Q.layers)&&Cu(Ft,X,Q,Pt,jt,Zt)}}function Cu(I,X,Q,tt,q,yt){I.onBeforeRender(y,X,Q,tt,q,yt),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(y,X,Q,tt,I,yt),q.transparent===!0&&q.side===Ne&&q.forceSinglePass===!1?(q.side=xn,q.needsUpdate=!0,y.renderBufferDirect(Q,X,tt,q,I,yt),q.side=li,q.needsUpdate=!0,y.renderBufferDirect(Q,X,tt,q,I,yt),q.side=Ne):y.renderBufferDirect(Q,X,tt,q,I,yt),I.onAfterRender(y,X,Q,tt,q,yt)}function xa(I,X,Q){X.isScene!==!0&&(X=J);let tt=pt.get(I),q=p.state.lights,yt=p.state.shadowsArray,Ct=q.state.version,Ft=et.getParameters(I,q.state,yt,X,Q),Pt=et.getProgramCacheKey(Ft),Zt=tt.programs;tt.environment=I.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(I.isMeshStandardMaterial?qt:Ht).get(I.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Zt===void 0&&(I.addEventListener("dispose",W),Zt=new Map,tt.programs=Zt);let jt=Zt.get(Pt);if(jt!==void 0){if(tt.currentProgram===jt&&tt.lightsStateVersion===Ct)return Iu(I,Ft),jt}else Ft.uniforms=et.getUniforms(I),I.onBeforeCompile(Ft,y),jt=et.acquireProgram(Ft,Pt),Zt.set(Pt,jt),tt.uniforms=Ft.uniforms;let Gt=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Gt.clippingPlanes=bt.uniform),Iu(I,Ft),tt.needsLights=j0(I),tt.lightsStateVersion=Ct,tt.needsLights&&(Gt.ambientLightColor.value=q.state.ambient,Gt.lightProbe.value=q.state.probe,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.directionalShadowMap.value=q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotShadowMap.value=q.state.spotShadowMap,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMap.value=q.state.pointShadowMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=jt,tt.uniformsList=null,jt}function Ru(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=Hs.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Iu(I,X){let Q=pt.get(I);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function $0(I,X,Q,tt,q){X.isScene!==!0&&(X=J),Mt.resetTextureUnits();let yt=X.fog,Ct=tt.isMeshStandardMaterial?X.environment:null,Ft=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ur,Pt=(tt.isMeshStandardMaterial?qt:Ht).get(tt.envMap||Ct),Zt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,jt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Gt=!!Q.morphAttributes.position,le=!!Q.morphAttributes.normal,be=!!Q.morphAttributes.color,ze=Yi;tt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ze=y.toneMapping);let Ee=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Te=Ee!==void 0?Ee.length:0,kt=pt.get(tt),De=p.state.lights;if(ut===!0&&(Y===!0||I!==b)){let mn=I===b&&tt.id===S;bt.setState(tt,I,mn)}let ue=!1;tt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==De.state.version||kt.outputColorSpace!==Ft||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==Pt||tt.fog===!0&&kt.fog!==yt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==bt.numPlanes||kt.numIntersection!==bt.numIntersection)||kt.vertexAlphas!==Zt||kt.vertexTangents!==jt||kt.morphTargets!==Gt||kt.morphNormals!==le||kt.morphColors!==be||kt.toneMapping!==ze||kt.morphTargetsCount!==Te)&&(ue=!0):(ue=!0,kt.__version=tt.version);let Pn=kt.currentProgram;ue===!0&&(Pn=xa(tt,X,q));let os=!1,Ln=!1,no=!1,Ue=Pn.getUniforms(),kn=kt.uniforms;if(nt.useProgram(Pn.program)&&(os=!0,Ln=!0,no=!0),tt.id!==S&&(S=tt.id,Ln=!0),os||b!==I){nt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ue.setValue(U,"projectionMatrix",I.projectionMatrix),Ue.setValue(U,"viewMatrix",I.matrixWorldInverse);let Mn=Ue.map.cameraPosition;Mn!==void 0&&Mn.setValue(U,lt.setFromMatrixPosition(I.matrixWorld)),rt.logarithmicDepthBuffer&&Ue.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ue.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Ln=!0,no=!0)}if(q.isSkinnedMesh){Ue.setOptional(U,q,"bindMatrix"),Ue.setOptional(U,q,"bindMatrixInverse");let mn=q.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ue.setValue(U,"boneTexture",mn.boneTexture,Mt))}q.isBatchedMesh&&(Ue.setOptional(U,q,"batchingTexture"),Ue.setValue(U,"batchingTexture",q._matricesTexture,Mt),Ue.setOptional(U,q,"batchingIdTexture"),Ue.setValue(U,"batchingIdTexture",q._indirectTexture,Mt),Ue.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Ue.setValue(U,"batchingColorTexture",q._colorsTexture,Mt));let Wn=Q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&gt.update(q,Q,Pn),(Ln||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,Ue.setValue(U,"receiveShadow",q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(kn.envMap.value=Pt,kn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&(kn.envMapIntensity.value=X.environmentIntensity),Ln&&(Ue.setValue(U,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&J0(kn,no),yt&&tt.fog===!0&&dt.refreshFogUniforms(kn,yt),dt.refreshMaterialUniforms(kn,tt,D,H,p.state.transmissionRenderTarget[I.id]),Hs.upload(U,Ru(kt),kn,Mt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Hs.upload(U,Ru(kt),kn,Mt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ue.setValue(U,"center",q.center),Ue.setValue(U,"modelViewMatrix",q.modelViewMatrix),Ue.setValue(U,"normalMatrix",q.normalMatrix),Ue.setValue(U,"modelMatrix",q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let mn=tt.uniformsGroups;for(let Mn=0,Ec=mn.length;Mn<Ec;Mn++){let Tr=mn[Mn];Qt.update(Tr,Pn),Qt.bind(Tr,Pn)}}return Pn}function J0(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function j0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,X,Q){let tt=pt.get(I);tt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),pt.get(I.texture).__webglTexture=X,pt.get(I.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let Q=pt.get(I);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let Q0=U.createFramebuffer();this.setRenderTarget=function(I,X=0,Q=0){T=I,_=X,w=Q;let tt=!0,q=null,yt=!1,Ct=!1;if(I){let Pt=pt.get(I);if(Pt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(U.FRAMEBUFFER,null),tt=!1;else if(Pt.__webglFramebuffer===void 0)Mt.setupRenderTarget(I);else if(Pt.__hasExternalTextures)Mt.rebindTextures(I,pt.get(I.texture).__webglTexture,pt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Gt=I.depthTexture;if(Pt.__boundDepthTexture!==Gt){if(Gt!==null&&pt.has(Gt)&&(I.width!==Gt.image.width||I.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(I)}}let Zt=I.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ct=!0);let jt=pt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(jt[X])?q=jt[X][Q]:q=jt[X],yt=!0):I.samples>0&&Mt.useMultisampledRTT(I)===!1?q=pt.get(I).__webglMultisampledFramebuffer:Array.isArray(jt)?q=jt[Q]:q=jt,A.copy(I.viewport),P.copy(I.scissor),N=I.scissorTest}else A.copy(B).multiplyScalar(D).floor(),P.copy(K).multiplyScalar(D).floor(),N=$;if(Q!==0&&(q=Q0),nt.bindFramebuffer(U.FRAMEBUFFER,q)&&tt&&nt.drawBuffers(I,q),nt.viewport(A),nt.scissor(P),nt.setScissorTest(N),yt){let Pt=pt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,Q)}else if(Ct){let Pt=X;for(let Zt=0;Zt<I.textures.length;Zt++){let jt=pt.get(I.textures[Zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Zt,jt.__webglTexture,Q,Pt)}}else if(I!==null&&Q!==0){let Pt=pt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(I,X,Q,tt,q,yt,Ct,Ft=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Pt=Pt[Ct]),Pt){nt.bindFramebuffer(U.FRAMEBUFFER,Pt);try{let Zt=I.textures[Ft],jt=Zt.format,Gt=Zt.type;if(!rt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-tt&&Q>=0&&Q<=I.height-q&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(X,Q,tt,q,Ot.convert(jt),Ot.convert(Gt),yt))}finally{let Zt=T!==null?pt.get(T).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(I,X,Q,tt,q,yt,Ct,Ft=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Pt=Pt[Ct]),Pt)if(X>=0&&X<=I.width-tt&&Q>=0&&Q<=I.height-q){nt.bindFramebuffer(U.FRAMEBUFFER,Pt);let Zt=I.textures[Ft],jt=Zt.format,Gt=Zt.type;if(!rt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,le),U.bufferData(U.PIXEL_PACK_BUFFER,yt.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ft),U.readPixels(X,Q,tt,q,Ot.convert(jt),Ot.convert(Gt),0);let be=T!==null?pt.get(T).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,be);let ze=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qf(U,ze,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,le),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,yt),U.deleteBuffer(le),U.deleteSync(ze),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,Q=0){let tt=Math.pow(2,-Q),q=Math.floor(I.image.width*tt),yt=Math.floor(I.image.height*tt),Ct=X!==null?X.x:0,Ft=X!==null?X.y:0;Mt.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Ct,Ft,q,yt),nt.unbindTexture()};let tp=U.createFramebuffer(),ep=U.createFramebuffer();this.copyTextureToTexture=function(I,X,Q=null,tt=null,q=0,yt=null){yt===null&&(q!==0?(Ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=q,q=0):yt=0);let Ct,Ft,Pt,Zt,jt,Gt,le,be,ze,Ee=I.isCompressedTexture?I.mipmaps[yt]:I.image;if(Q!==null)Ct=Q.max.x-Q.min.x,Ft=Q.max.y-Q.min.y,Pt=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,jt=Q.min.y,Gt=Q.isBox3?Q.min.z:0;else{let Wn=Math.pow(2,-q);Ct=Math.floor(Ee.width*Wn),Ft=Math.floor(Ee.height*Wn),I.isDataArrayTexture?Pt=Ee.depth:I.isData3DTexture?Pt=Math.floor(Ee.depth*Wn):Pt=1,Zt=0,jt=0,Gt=0}tt!==null?(le=tt.x,be=tt.y,ze=tt.z):(le=0,be=0,ze=0);let Te=Ot.convert(X.format),kt=Ot.convert(X.type),De;X.isData3DTexture?(Mt.setTexture3D(X,0),De=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Mt.setTexture2DArray(X,0),De=U.TEXTURE_2D_ARRAY):(Mt.setTexture2D(X,0),De=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let ue=U.getParameter(U.UNPACK_ROW_LENGTH),Pn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),os=U.getParameter(U.UNPACK_SKIP_PIXELS),Ln=U.getParameter(U.UNPACK_SKIP_ROWS),no=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ee.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Gt);let Ue=I.isDataArrayTexture||I.isData3DTexture,kn=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Wn=pt.get(I),mn=pt.get(X),Mn=pt.get(Wn.__renderTarget),Ec=pt.get(mn.__renderTarget);nt.bindFramebuffer(U.READ_FRAMEBUFFER,Mn.__webglFramebuffer),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ec.__webglFramebuffer);for(let Tr=0;Tr<Pt;Tr++)Ue&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pt.get(I).__webglTexture,q,Gt+Tr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pt.get(X).__webglTexture,yt,ze+Tr)),U.blitFramebuffer(Zt,jt,Ct,Ft,le,be,Ct,Ft,U.DEPTH_BUFFER_BIT,U.NEAREST);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||pt.has(I)){let Wn=pt.get(I),mn=pt.get(X);nt.bindFramebuffer(U.READ_FRAMEBUFFER,tp),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ep);for(let Mn=0;Mn<Pt;Mn++)Ue?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wn.__webglTexture,q,Gt+Mn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wn.__webglTexture,q),kn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,yt,ze+Mn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,yt),q!==0?U.blitFramebuffer(Zt,jt,Ct,Ft,le,be,Ct,Ft,U.COLOR_BUFFER_BIT,U.NEAREST):kn?U.copyTexSubImage3D(De,yt,le,be,ze+Mn,Zt,jt,Ct,Ft):U.copyTexSubImage2D(De,yt,le,be,Zt,jt,Ct,Ft);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else kn?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(De,yt,le,be,ze,Ct,Ft,Pt,Te,kt,Ee.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(De,yt,le,be,ze,Ct,Ft,Pt,Te,Ee.data):U.texSubImage3D(De,yt,le,be,ze,Ct,Ft,Pt,Te,kt,Ee):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,yt,le,be,Ct,Ft,Te,kt,Ee.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,yt,le,be,Ee.width,Ee.height,Te,Ee.data):U.texSubImage2D(U.TEXTURE_2D,yt,le,be,Ct,Ft,Te,kt,Ee);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,os),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ln),U.pixelStorei(U.UNPACK_SKIP_IMAGES,no),yt===0&&X.generateMipmaps&&U.generateMipmap(De),nt.unbindTexture()},this.initRenderTarget=function(I){pt.get(I).__webglFramebuffer===void 0&&Mt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Mt.setTextureCube(I,0):I.isData3DTexture?Mt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Mt.setTexture2DArray(I,0):Mt.setTexture2D(I,0),nt.unbindTexture()},this.resetState=function(){_=0,w=0,T=null,nt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Cd={type:"change"},Yh={type:"start"},Id={type:"end"},cc=new Nr,Rd=new qn,o_=Math.cos(70*Xe.DEG2RAD),$e=new z,Cn=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qh=1e-6,hc=class extends No{constructor(t,e=null){super(t,e),this.state=Se.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:pr.ROTATE,MIDDLE:pr.DOLLY,RIGHT:pr.PAN},this.touches={ONE:mr.ROTATE,TWO:mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Ae,this._lastTargetPosition=new z,this._quat=new Ae().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fs,this._sphericalDelta=new Fs,this._scale=1,this._panOffset=new z,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new z,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l_.bind(this),this._onPointerDown=a_.bind(this),this._onPointerUp=c_.bind(this),this._onContextMenu=g_.bind(this),this._onMouseWheel=f_.bind(this),this._onKeyDown=d_.bind(this),this._onTouchStart=p_.bind(this),this._onTouchMove=m_.bind(this),this._onMouseDown=h_.bind(this),this._onMouseMove=u_.bind(this),this._interceptControlDown=x_.bind(this),this._interceptControlUp=v_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cd),this.update(),this.state=Se.NONE}update(t=null){let e=this.object.position;$e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Cn:i>Math.PI&&(i-=Cn),r<-Math.PI?r+=Cn:r>Math.PI&&(r-=Cn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=$e.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(cc.origin.copy(this.object.position),cc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cc.direction))<o_?this.object.lookAt(this.target):(Rd.setFromNormalAndCoplanarPoint(this.object.up,this.target),cc.intersectPlane(Rd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qh||this._lastTargetPosition.distanceToSquared(this.target)>qh?(this.dispatchEvent(Cd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){this.screenSpacePanning===!0?$e.setFromMatrixColumn(e,1):($e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e)),$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;$e.copy(r).sub(this.target);let s=$e.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=t-i.left,s=e-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function a_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function l_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function c_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Id),this.state=Se.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function h_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case pr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Se.DOLLY;break;case pr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}break;case pr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Yh)}function u_(n){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function f_(n){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(n.preventDefault(),this.dispatchEvent(Yh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Id))}function d_(n){this.enabled!==!1&&this._handleKeyDown(n)}function p_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case mr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Se.TOUCH_ROTATE;break;case mr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Se.TOUCH_DOLLY_PAN;break;case mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Yh)}function m_(n){switch(this._trackPointer(n),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Se.NONE}}function g_(n){this.enabled!==!1&&n.preventDefault()}function x_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ld(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new fe,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Pd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let g=Pd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Pd(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Kt(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Yo={paint:[.44,0,.09,.3,"peel",.04,.16,.55],wall:[.72,0,.16,.34,"peel",.04,.1,.8],steel:[.42,.72,.22,.3,"brush",.09,.24,.6],metal:[.24,1,.08,.3,"brush",.04,.14,.4],plastic:[.33,0,.05,.22,"peel",.02,.08,.35],cloth:[.93,0,.9,.085,"weave",.3,.04,.3],hide:[.5,0,.75,.15,"hide",.1,.2,.35],wood:[.48,0,.16,.62,"wood",.62,.16,.3],carpet:[1,0,1.1,.36,"pile",.55,0,.6],rubber:[.82,0,.3,.2,"peel",.05,.1,.5],gloss:[.09,0,0,.3,"peel",0,.03,.3],ceramic:[.17,0,.02,.3,"peel",.01,.05,.2],leaf:[.52,0,.12,.1,"wood",.35,.1,.1],lit:[.3,0,0,.3,"peel",0,0,0]},qo=["peel","brush","weave","pile","hide","wood","smudge"],Zo=Object.fromEntries(Object.keys(Yo).map((n,t)=>[n,t])),Kh=(n,t)=>Object.values(Yo).map(e=>e.slice(n,t).map(i=>typeof i=="string"?qo.indexOf(i):i)).map(e=>`vec4(${e.map(i=>i.toFixed(3)).join()})`).join(),ge=256;function __(){let n=1701,t=()=>(n=n*16807%2147483647)/2147483647,e=()=>new Float32Array(ge*ge);function i(y,x,_,w){let T=Float32Array.from({length:_*w},t),S=N=>Array.from({length:ge},(O,V)=>{let G=V*N/ge,H=Math.floor(G),D=G-H;return[H,(H+1)%N,D*D*(3-2*D)]}),b=S(_),A=S(w),P=0;for(let[N,O,V]of A)for(let[G,H,D]of b){let C=T[N*_+G],F=T[O*_+G],B=C+(T[N*_+H]-C)*D;y[P++]+=x*(B+(F+(T[O*_+H]-F)*D-B)*V)}}let r=(y,x,_,w=.5)=>{let T=e(),S=Array.from({length:_},(A,P)=>w**P),b=S.reduce((A,P)=>A+P);return S.forEach((A,P)=>i(T,A/b,y<<P,x<<P)),T};function s(y){let x=Float32Array.from({length:y*y},t),_=Float32Array.from({length:y*y},t);return e().map((w,T)=>{let S=T%ge*y/ge,b=Math.floor(T/ge)*y/ge,A=Math.floor(S),P=Math.floor(b),N=9;for(let O=-1;O<2;O++)for(let V=-1;V<2;V++){let G=(P+V+y)%y*y+(A+O+y)%y,H=A+O+x[G]-S,D=P+V+_[G]-b;N=Math.min(N,H*H+D*D)}return Math.sqrt(N)})}let o=r(4,4,5),a=r(32,32,3,.6),l=r(3,128,2,.7),c=r(2,40,3),h=s(19),u=s(46),f=r(6,6,4),d=r(150,5,1),g=r(5,2,4),v=r(110,9,1),m={peel:(y,x)=>[a[y]*.7+o[y]*.3,o[x]*.75+(l[x]>.83?.35:.1),o[y]],brush:y=>[l[y],c[y]*.6+l[y]*.4,l[y]*.6+o[y]*.4],weave(y,x,_,w){let S=_*34,b=w*34,A=(Math.floor(S)+Math.floor(b))%2,P=Math.sin(S%1*Math.PI),N=Math.sin(b%1*Math.PI),O=A?P*(.55+.45*N):N*(.55+.45*P);return[O,.5,.28+O*.36+a[y]*.2]},pile(y){let x=1-Math.min(1,u[y]*1.25);return[x,.5,x*.42+a[y]*.42+f[y]*.16]},hide(y){let x=1-h[y]**2*1.1;return[x*.8+a[y]*.2,.75-x*.4,.3+x*.3]},wood(y,x,_){let w=(_*9+g[y]*4.4)%1,T=w**3*(1-w)*6;return[.5-T*.12+(d[y]-.5)*.7,.4+T*.3,.7-T*.4-(v[y]>.8?.2:0)+(d[y]-.5)*.3]},smudge:(y,x)=>[.5,f[y],f[x]*.6+c[x]*.4]},p=new Uint8Array(ge*ge*4*qo.length),E=e();qo.forEach((y,x)=>{let _=x*ge*ge*4,w=m[y];for(let T=0,S=0;T<ge;T++)for(let b=0;b<ge;b++,S++){let[A,P,N]=w(S,b*ge+T,b/ge,T/ge);E[S]=A,p[_+S*4+2]=Xe.clamp(P,0,1)*255,p[_+S*4+3]=Xe.clamp(N,0,1)*255}for(let T=0,S=0;T<ge;T++)for(let b=0;b<ge;b++,S++){let A=T*ge,P=E[A+(b+1)%ge]-E[A+(b+ge-1)%ge],N=E[(T+1)%ge*ge+b]-E[(T+ge-1)%ge*ge+b];p[_+S*4]=Xe.clamp(128-P*300,0,255),p[_+S*4+1]=Xe.clamp(128-N*300,0,255)}});let M=new Fr(p,ge,ge,qo.length);return M.wrapS=M.wrapT=Ms,M.minFilter=Ei,M.magFilter=sn,M.anisotropy=4,M.generateMipmaps=!0,M.needsUpdate=!0,M}var Oe={uGrain:{value:null},uLamps:{value:null},uKeyMap:{value:null},uKeyMatrix:{value:new te},uKeyDir:{value:new z(0,1,0)},uKeyColor:{value:new Wt(0)},uSkyMap:{value:null},uSkyMatrix:{value:new te},uSkyDir:{value:new z(0,1,0)},uSkyColor:{value:new Wt(0)},uFill:{value:new Wt(0)},uFloor:{value:new Wt(0)},uShade:{value:new z(.01,2,0)},uStill:{value:0},uPace:{value:8}},y_=`
  varying vec3 vWorld;
  #ifdef LAMPS
    attribute vec4 lampA;
    attribute vec4 lampB;
    flat varying vec4 vLampA;
    flat varying vec4 vLampB;
  #endif
  #ifdef KIT
    attribute vec3 edge;
    attribute vec4 finish;
    flat varying vec3 vFinish;
    varying vec3 vPart;
    varying vec3 vFace;
  #endif
`,di=1,fc=2,Xs=3,dc=4,Ko=5,b_=`
  #include <begin_vertex>
  #ifdef KIT
    vec3 span = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    float cut = min(finish.z, min(span.x, min(span.y, span.z)) * 0.42);
    transformed -= edge * cut / span;
    vPart = transformed * span;
    vFace = normal;
    vFinish = finish.xyw;
  #endif
`,M_=`
  #include <worldpos_vertex>
  #ifdef USE_INSTANCING
    vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
  #else
    vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
  #endif
  #ifdef LAMPS
    vLampA = lampA;
    vLampB = lampB;
  #endif
`,S_=`
  varying vec3 vWorld;
  uniform highp sampler2DArray uGrain;
  uniform highp sampler2D uLamps;
  uniform highp sampler2DShadow uKeyMap, uSkyMap;
  uniform mat4 uKeyMatrix, uSkyMatrix;
  uniform vec3 uKeyDir, uKeyColor, uSkyDir, uSkyColor, uFill, uFloor;
  uniform vec3 uShade;
  uniform float uStill;
  uniform int uPace;
  #ifdef LAMPS
    flat varying vec4 vLampA;
    flat varying vec4 vLampB;
  #endif
  #ifdef KIT
    flat varying vec3 vFinish;
    varying vec3 vPart;
    varying vec3 vFace;
  #endif
  const vec4 COAT[${Object.keys(Yo).length}] = vec4[](${Kh(0,4)});
  const vec4 GRAIN[${Object.keys(Yo).length}] = vec4[](${Kh(4,8)});
  // A frame that goes straight to the screen must be smooth by itself; a still averages many.
  #ifdef TONE_MAPPING
    const float TAPS = 8.0;
  #else
    const float TAPS = 3.0;
  #endif
  // Hull paint is a duller white than the walls: its panel lines must survive full sunlight.
  vec3 dull(vec3 c) { return pow(c, vec3(1.3)) * 0.74; }
  // Fuzz at grazing angles; how much of the room a surface mirrors.
  float gleam = 0.0, mirror = 1.0;

  float shade(highp sampler2DShadow map, mat4 to, vec3 p, vec3 n, float wide) {
    vec3 q = (to * vec4(p + n * uShade.x * 1.7, 1.0)).xyz;
    if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) return 1.0;
    float turn = uShade.z > 0.0 ? fract(52.9829189 * fract(dot(gl_FragCoord.xy + uShade.z * 5.588238, vec2(0.06711056, 0.00583715)))) * 6.2831853 : 0.0;
    float reach = wide * uShade.y / float(textureSize(map, 0).x) / sqrt(TAPS), sum = 0.0;
    // Written out: Direct3D compilers complain about lookups in loops.
    #define TAP(i) sum += texture(map, vec3(q.xy + reach * sqrt(i + 0.5) * vec2(cos(i * 2.3999632 + turn), sin(i * 2.3999632 + turn)), q.z));
    TAP(0.0) TAP(1.0) TAP(2.0)
    #ifdef TONE_MAPPING
      TAP(3.0) TAP(4.0) TAP(5.0) TAP(6.0) TAP(7.0)
    #endif
    return sum / TAPS;
  }
  // Relief from a height or normal tile without precomputed tangents.
  vec3 relief(vec3 n, vec2 st, vec2 slope) {
    vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition);
    vec2 u = dFdx(st), v = dFdy(st);
    vec3 bp = cross(b, n), ap = cross(n, a);
    vec3 t = bp * u.x + ap * v.x, s = bp * u.y + ap * v.y;
    float k = max(dot(t, t), dot(s, s));
    return k <= 0.0 ? n : normalize(n + (t * slope.x + s * slope.y) * inversesqrt(k));
  }
  vec3 rim(vec3 a, vec3 b) {
    float x = dot(a, b), y = abs(x);
    float v = (0.8543985 + (0.4965155 + 0.0145206 * y) * y) / (3.4175940 + (4.1616724 + y) * y);
    return cross(a, b) * (x > 0.0 ? v : 0.5 * inversesqrt(max(1.0 - x * x, 1e-7)) - v);
  }
`,w_=`
  #include <emissivemap_fragment>
  #if defined(KIT) || defined(FINISH)
  {
    #ifdef KIT
      int kind = int(vFinish.x + 0.5);
      vec3 p = vPart, f = vFace;
      float roll = fract(vFinish.z);
      bool barrel = vFinish.z >= 1.0;
      float lit = vFinish.y;
    #else
      int kind = FINISH;
      #ifdef HULL
        diffuseColor.rgb = dull(diffuseColor.rgb);
      #endif
      vec3 p = vWorld, f = inverseTransformDirection(normal, viewMatrix);
      float roll = 0.0, lit = 0.0;
      bool barrel = false;
    #endif
    vec4 coat = COAT[kind], grit = GRAIN[kind];
    vec3 q = abs(f);
    vec2 st = q.y > max(q.x, q.z) ? p.xz : barrel ? vec2(atan(p.x, p.z) * length(p.xz), p.y) : q.x > q.z ? p.zy : p.xy;
    vec4 g = texture(uGrain, vec3(st / coat.w + roll * vec2(7.31, 3.17), grit.x));
    vec4 w = texture(uGrain, vec3((vWorld.xy + vWorld.zx * vec2(0.83, 0.61)) / 2.3 + roll, ${qo.indexOf("smudge")}.0));
    diffuseColor.rgb *= 1.0 + (g.a - 0.5) * grit.y * 2.0;
    diffuseColor.rgb *= 1.0 + (w.a - 0.5) * 0.1 * grit.w;
    roughnessFactor = clamp(coat.x + (g.b - 0.5) * grit.z + (w.b - 0.5) * 0.2 * grit.w, 0.05, 1.0);
    metalnessFactor = coat.y;
    normal = relief(normal, st, (g.rg - 0.5) * 2.0 * coat.z);
    // Paint thins along handled edges.
    float worn = smoothstep(0.02, 0.34, 1.0 - max(q.x, max(q.y, q.z)));
    if (!barrel) diffuseColor.rgb *= 1.0 + worn * 0.16 * step(coat.x, 0.75);
    if (lit > 0.0) {
      totalEmissiveRadiance += diffuseColor.rgb * lit;
      diffuseColor.rgb *= 0.3;
    }
    if (coat.x > 0.88) gleam = 0.42;
  }
  #endif
`,T_=`
  vec3 geometryPosition = -vViewPosition;
  vec3 geometryNormal = normal;
  vec3 geometryViewDir = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition);
  vec3 geometryClearcoatNormal = vec3(0.0);
  #ifdef USE_CLEARCOAT
    geometryClearcoatNormal = clearcoatNormal;
  #endif
  vec3 N = inverseTransformDirection(normal, viewMatrix);
  vec3 G = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
  vec3 eye = inverseTransformDirection(geometryViewDir, viewMatrix);
  IncidentLight directLight;
  directLight.visible = true;
  directLight.direction = normalize((viewMatrix * vec4(uKeyDir, 0.0)).xyz);
  directLight.color = uKeyColor * shade(uKeyMap, uKeyMatrix, vWorld, G, 1.0);
  #ifdef SKIN
    // Light bleeds a little past the terminator and comes back red.
    {
      float d = dot(N, uKeyDir);
      vec3 soft = saturate((vec3(d) + vec3(0.34, 0.13, 0.09)) / (1.0 + vec3(0.34, 0.13, 0.09)));
      reflectedLight.directDiffuse += (soft - saturate(d)) * uKeyColor * (uPace < 5 ? 0.6 : mix(0.35, 1.0, shade(uKeyMap, uKeyMatrix, vWorld + uKeyDir * 0.012, G, 2.5))) * BRDF_Lambert(material.diffuseColor);
    }
  #endif
  RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  #ifdef HAIR
    // Two highlights across the strands: a pale one on the cuticle, a tinted one from inside.
    {
      vec3 h = normalize(uKeyDir + eye);
      float a = dot(normalize(strand + N * 0.09), h), b = dot(normalize(strand - N * 0.14), h);
      float glint = pow(sqrt(max(0.0, 1.0 - a * a)), 110.0) * 0.055 * bright;
      vec3 glow = pow(sqrt(max(0.0, 1.0 - b * b)), 26.0) * 0.3 * material.diffuseColor * bright;
      reflectedLight.directSpecular += directLight.color * saturate(dot(N, uKeyDir) * 0.8 + 0.25) * (glint + glow);
    }
  #endif

  // One direction of the sky at a time. Averaged over a still it becomes true ambient occlusion.
  float facing = dot(N, uSkyDir);
  float open = shade(uSkyMap, uSkyMatrix, vWorld, G, mix(3.0, 1.0, uStill));
  float wrap = 0.36 * (1.0 - uStill);
  reflectedLight.directDiffuse += saturate((facing + wrap) / (1.0 + wrap)) * open * uSkyColor * BRDF_Lambert(material.diffuseColor);
  float seen = mix(0.55, open, smoothstep(0.0, 0.3, facing));

  #ifdef LAMPS
    for (int i = 0; i < 8; i++) {
      float id = i < 4 ? vLampA[i] : vLampB[i - 4];
      if (id < 0.0 || i >= uPace) break;
      ivec2 at = ivec2(0, int(id));
      vec4 centre = texelFetch(uLamps, at, 0);
      vec3 u = texelFetch(uLamps, at + ivec2(1, 0), 0).xyz;
      vec3 v = texelFetch(uLamps, at + ivec2(2, 0), 0).xyz;
      vec3 power = texelFetch(uLamps, at + ivec2(3, 0), 0).rgb;
      vec3 d = centre.xyz - vWorld, axis = cross(u, v);
      float side = -dot(d, axis);
      if (side <= 0.0) {
        if (centre.w < 0.5) continue;
        v = -v;
        axis = -axis;
      }
      vec3 a = normalize(d - u - v), b = normalize(d + u - v), c = normalize(d + u + v), e = normalize(d - u + v);
      vec3 flux = -(rim(a, b) + rim(b, c) + rim(c, e) + rim(e, a));
      float l = length(flux), form = max((l * l + dot(flux, N)) / (l + 1.0), 0.0);
      #ifdef SKIN
        form = mix(form, max((l * l + dot(flux, N) * 0.72 + l * 0.28) / (l + 1.0), 0.0), 0.6);
      #endif
      reflectedLight.directDiffuse += power * form * seen * material.diffuseColor;
      if (uPace < 5) continue;
      // Highlight: aim at the point of the lamp nearest to the mirror direction.
      vec3 r = reflect(-eye, N);
      float t = dot(d, axis) / min(dot(r, axis), -1e-4);
      vec3 hit = r * max(t, 0.0) - d;
      vec3 aim = d + u * clamp(dot(hit, u) / dot(u, u), -1.0, 1.0) + v * clamp(dot(hit, v) / dot(v, v), -1.0, 1.0);
      vec3 L = normalize(aim);
      float nl = saturate(dot(N, L));
      if (nl > 0.0) {
        float alpha = pow2(material.roughness), spread = min(1.0, alpha + 0.35 * sqrt(l));
        reflectedLight.directSpecular += power * BRDF_GGX(L, eye, N, material) * nl * min(l * PI, 1.6) * pow2(alpha / spread) * seen;
      }
    }
  #endif
  #ifdef HULL
    // Bounce from the far side keeps the clad hull readable.
    reflectedLight.directDiffuse += (saturate(dot(N, vec3(0.667, 0.333, -0.667))) * vec3(0.55, 0.92, 1.1) + saturate(dot(N, vec3(0.514, -0.686, 0.514))) * vec3(0.5, 0.4, 0.32)) * BRDF_Lambert(material.diffuseColor);
  #endif
  vec3 iblIrradiance = vec3(0.0);
  vec3 irradiance = mix(uFloor, uFill, N.y * 0.5 + 0.5) * mix(0.42, 1.0, seen);
  irradiance *= 1.0 + gleam * pow2(1.0 - saturate(dot(N, eye)));
  #ifdef HULL
    // No warm decks below the ship, only space.
    irradiance *= vec3(0.84, 0.95, 1.08);
  #endif
  vec3 radiance = vec3(0.0);
  vec3 clearcoatRadiance = vec3(0.0);
`,A_=`
  #include <lights_fragment_maps>
  iblIrradiance = vec3(0.0);
  radiance *= mirror * mix(0.3, 1.0, seen);
  clearcoatRadiance *= mix(0.3, 1.0, seen);
`,E_=`
  varying vec3 vWorld;
  varying vec3 vFacing;
  #ifdef LAMPS
    attribute vec4 lampA;
    flat varying vec2 vLampA;
  #endif
  #ifdef KIT
    attribute vec3 edge;
    attribute vec4 finish;
    flat varying vec2 vFinish;
  #endif
`,C_=`
  #include <begin_vertex>
  #ifdef KIT
    vec3 span = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    transformed -= edge * min(finish.z, min(span.x, min(span.y, span.z)) * 0.42) / span;
    vFinish = finish.xy;
  #endif
  #ifdef LAMPS
    vLampA = lampA.xy;
  #endif
  vFacing = normal;
  #ifdef USE_INSTANCING
    mat3 turn_ = mat3(instanceMatrix);
    vFacing = turn_ * (vFacing / vec3(dot(turn_[0], turn_[0]), dot(turn_[1], turn_[1]), dot(turn_[2], turn_[2])));
    vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
  #else
    vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
  #endif
  vFacing = mat3(modelMatrix) * vFacing;
`,R_=`
  varying vec3 vWorld;
  varying vec3 vFacing;
  uniform highp sampler2DArray uGrain;
  uniform highp sampler2D uLamps;
  uniform highp sampler2DShadow uKeyMap, uSkyMap;
  uniform mat4 uKeyMatrix, uSkyMatrix;
  uniform vec3 uKeyDir, uKeyColor, uSkyDir, uSkyColor, uFill, uFloor;
  uniform vec3 uShade;
  uniform float uStill;
  #ifdef LAMPS
    flat varying vec2 vLampA;
  #endif
  #ifdef KIT
    flat varying vec2 vFinish;
  #endif
  const vec4 COAT[${Object.keys(Yo).length}] = vec4[](${Kh(0,4)});
  float gleam = 0.0, mirror = 1.0;
  vec3 dull(vec3 c) { return pow(c, vec3(1.3)) * 0.74; }
  float shade(highp sampler2DShadow map, mat4 to, vec3 p, vec3 n) {
    vec3 q = (to * vec4(p + n * uShade.x * 1.7, 1.0)).xyz;
    return any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0))) ? 1.0 : texture(map, q);
  }
  vec3 relief(vec3 n, vec2 st, vec2 slope) { return n; }
`,I_=`
  vec3 normal = normalize(gl_FrontFacing ? vFacing : -vFacing), totalEmissiveRadiance = vec3(0.0);
  float roughnessFactor = 0.5, metalnessFactor = 0.0, lit = 0.0;
  #ifdef KIT
    vec4 coat = COAT[int(vFinish.x + 0.5)];
    roughnessFactor = coat.x;
    metalnessFactor = coat.y;
    lit = vFinish.y;
  #elif defined(FINISH)
    roughnessFactor = COAT[FINISH].x;
    metalnessFactor = COAT[FINISH].y;
    #ifdef HULL
      diffuseColor.rgb = dull(diffuseColor.rgb);
    #endif
  #endif
  //SURFACE
  vec3 eye = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]), N = normal;
  // One tap cannot be soft: let some of the sky into every shadow.
  float open = 0.34 + 0.66 * shade(uSkyMap, uSkyMatrix, vWorld, N), sun = saturate(dot(N, uKeyDir));
  if (sun > 0.0) sun *= shade(uKeyMap, uKeyMatrix, vWorld, N);
  float facing = dot(N, uSkyDir), seen = mix(0.55, open, smoothstep(0.0, 0.3, facing));
  vec3 light = uKeyColor * sun + uSkyColor * saturate((facing + 0.36) / 1.36) * open;
  light += mix(uFloor, uFill, N.y * 0.5 + 0.5) * mix(0.42, 1.0, seen)
  #ifdef HULL
    * vec3(0.84, 0.95, 1.08)
  #endif
  ;
  #ifdef HULL
    light += saturate(dot(N, vec3(0.667, 0.333, -0.667))) * vec3(0.55, 0.92, 1.1) + saturate(dot(N, vec3(0.514, -0.686, 0.514))) * vec3(0.5, 0.4, 0.32);
  #endif
  light *= RECIPROCAL_PI;
  #ifdef LAMPS
    for (int i = 0; i < 2; i++) {
      float id = vLampA[i];
      if (id < 0.0) break;
      ivec2 at = ivec2(0, int(id));
      vec3 u = texelFetch(uLamps, at + ivec2(1, 0), 0).xyz, v = texelFetch(uLamps, at + ivec2(2, 0), 0).xyz;
      vec4 centre = texelFetch(uLamps, at, 0);
      vec3 d = centre.xyz - vWorld, axis = cross(u, v);
      float area = 4.0 * length(axis), near = dot(d, d);
      vec3 to = d * inversesqrt(near);
      float side = dot(-to, axis) * 4.0 / area;
      if (centre.w > 0.5) side = abs(side);
      // A tube is longer than it is far: soften the inverse square by its own size.
      light += texelFetch(uLamps, at + ivec2(3, 0), 0).rgb * seen * area * saturate(side) * saturate(dot(N, to) * 0.8 + 0.2) / (PI * near + area);
    }
  #endif
  vec3 bounce = reflect(-eye, N), tone = mix(vec3(0.04), diffuseColor.rgb, metalnessFactor);
  float smoothness = 1.0 - roughnessFactor;
  vec3 sheen = mix(vec3(0.07, 0.065, 0.06), vec3(0.62, 0.64, 0.66), smoothstep(-0.25, 0.85, bounce.y)) * mirror * seen * (0.35 + 0.65 * smoothness);
  sheen += uKeyColor * sun * pow(saturate(dot(bounce, uKeyDir)), 4.0 + 90.0 * smoothness * smoothness) * smoothness;
  vec3 outgoingLight = diffuseColor.rgb * (1.0 - metalnessFactor) * light * (lit > 0.0 ? 0.3 : 1.0) + tone * sheen + totalEmissiveRadiance + diffuseColor.rgb * lit;
`,uc=(n,t)=>t.reduce((e,[i,r])=>{if(!e.includes(i))throw Error("Shader chunk moved: "+i);return e.replace(i,()=>r)},n);function P_(n,t,e){let{map:i,side:r,transparent:s,opacity:o,depthWrite:a,vertexColors:l,alphaTest:c}=n,h=new ci({map:i,side:r,transparent:s,opacity:o,depthWrite:a,vertexColors:l,alphaTest:c});h.defines={...t},h.onBeforeCompile=f=>{Object.assign(f.uniforms,Oe,e.uniforms),f.vertexShader=uc(f.vertexShader,[["#include <common>",`#include <common>
`+E_+(e.vertexHead??"")],["#include <begin_vertex>",C_+(e.vertex??"")]]),f.fragmentShader=uc(f.fragmentShader,[["#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
`+R_+(e.fragmentHead??"")],["vec3 outgoingLight = reflectedLight.indirectDiffuse;",I_.replace("//SURFACE",()=>e.fragment??"")]])};let u="sketch"+JSON.stringify([t,e.vertex,e.fragment]);return h.customProgramCacheKey=()=>u,h}var Zh=new Map;function $h(n,t=n.userData.rough){let{material:e,instanceMatrix:i,instanceColor:r,count:s}=n,{geometry:o}=n;if(t&&t!==o){let c=o;o=new c.constructor;for(let[h,u]of Object.entries({...c.attributes,...t.attributes}))o.setAttribute(h,u);o.setIndex(t.index)}Zh.has(e)||Zh.set(e,e.userData.sketch?.()??e);let a=Zh.get(e),l=i?new Si(o,a,0):new Re(o,a);return i&&Object.assign(l,{instanceMatrix:i,instanceColor:r,count:s}),l.position.copy(n.position),l.quaternion.copy(n.quaternion),l.scale.copy(n.scale),l.renderOrder=n.renderOrder,l.name=n.name,l.layers.set(dc),n.layers.isEnabled(di)&&l.layers.enable(Ko),l}function jr(n){let t=[];n.traverse(e=>e.isMesh&&e.layers.isEnabled(0)&&t.push(e));for(let e of t)e.layers.disable(0),e.layers.enable(Xs),e.parent.add($h(e));return n}function $n(n,t={},e={}){var r;(r=Oe.uGrain).value??(r.value=__()),n.defines={...n.defines,...t},n.userData.sketch=()=>P_(n,t,e),n.onBeforeCompile=s=>{Object.assign(s.uniforms,Oe,e.uniforms),s.vertexShader=uc(s.vertexShader,[["#include <common>",`#include <common>
`+y_+(e.vertexHead??"")],["#include <begin_vertex>",b_+(e.vertex??"")],["#include <worldpos_vertex>",M_]]),s.fragmentShader=uc(s.fragmentShader,[["#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
`+S_+(e.fragmentHead??"")],["#include <emissivemap_fragment>",w_+(e.fragment??"")],["#include <lights_fragment_begin>",T_],["#include <lights_fragment_maps>",A_]])};let i=JSON.stringify([t,e.vertex,e.fragment]);return n.customProgramCacheKey=()=>i,n}var ie=(n,t,e)=>new z(n,t,e),L_=ie(0,1,0),{clamp:Qh}=Xe,Dd=n=>n.isQuaternion?n:new Ae().setFromEuler(Array.isArray(n)?new nn(...n):new nn(0,n,0)),eu=new Map;function Bd(n){let t=[],e=[],i=[],r=[],s=(d,g,v)=>(t.push(...d),e.push(...g),i.push(...v),t.length/3-1),o=ie(),a=ie(),l=ie(),c=ie(),h=(d,g)=>g.fromArray(t,d*3).addScaledVector(o.fromArray(i,d*3),-.1),u=(d,g,v)=>{h(d,a),h(g,l),h(v,c);let m=l.clone().sub(a).cross(c.clone().sub(a));r.push(...m.dot(a.add(l).add(c))<0?[d,v,g]:[d,g,v])};n(s,u,(d,g,v,m)=>{u(d,g,v),u(d,v,m)});let f=new fe;return f.setAttribute("position",new se(t,3)),f.setAttribute("normal",new se(e,3)),f.setAttribute("edge",new se(i,3)),f.setIndex(r),f}var Ud=()=>Bd((n,t,e)=>{let i=new Map,r=(o,a)=>{let l=o+":"+a;return i.has(l)||i.set(l,n(a.map(c=>c/2),a.map((c,h)=>h===o?c:0),a.map((c,h)=>h===o?0:c))),i.get(l)},s=(o,a,l,c,h,u)=>{let f=[];return f[o]=a,f[l]=c,f[h]=u,f};for(let o=0;o<3;o++){let a=(o+1)%3,l=(o+2)%3;for(let c of[-1,1]){e(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,u])=>r(o,s(o,c,a,h,l,u))));for(let h of[-1,1])e(r(o,s(o,c,a,h,l,-1)),r(o,s(o,c,a,h,l,1)),r(a,s(o,c,a,h,l,1)),r(a,s(o,c,a,h,l,-1)))}}for(let o of[-1,1])for(let a of[-1,1])for(let l of[-1,1])t(r(0,[o,a,l]),r(1,[o,a,l]),r(2,[o,a,l]))});function D_(n=3){let t=n*2+1,e=new hi(1,1,1,t,t,t),i=e.attributes.position,r=new Float32Array(i.count*3),s=ie();for(let o=0;o<i.count;o++){let a=[i.getX(o),i.getY(o),i.getZ(o)].map(l=>Math.sign(l));s.fromBufferAttribute(i,o),s.set(...s.toArray().map((l,c)=>l-a[c]*.5/t)).normalize(),s.toArray().forEach((l,c)=>r[o*3+c]=a[c]-l),e.attributes.normal.setXYZ(o,s.x,s.y,s.z),i.setXYZ(o,a[0]/2,a[1]/2,a[2]/2)}return e.setAttribute("edge",new Kt(r,3)),e.deleteAttribute("uv"),e}var Pi=(n,t=1,e=!0)=>Bd((i,r,s)=>{let o=(h,u,f)=>Array.from({length:n+1},(d,g)=>{let v=g*2*Math.PI/n,m=Math.sin(v),p=Math.cos(v);return f?i([m*u,h,p*u],[0,h*2,0],e?[m,0,p]:[0,0,0]):i([m*u,h,p*u],ie(m,t-1,p).normalize().toArray(),e?[0,h*2,0]:[0,0,0])}),a=o(-.5,t),l=o(.5,1),c=[[-.5,t,a],[.5,1,l]];for(let h=0;h<n;h++)s(a[h],a[h+1],l[h+1],l[h]);for(let[h,u,f]of c){let d=o(h,u,!0),g=i([0,h,0],[0,h*2,0],[0,0,0]);for(let v=0;v<n;v++)r(g,d[v],d[v+1]),e&&s(f[v],f[v+1],d[v+1],d[v])}}),tu=!1,Qr=(n,t=6)=>tu?Math.max(t,Math.round(n*.26)):n,U_=(n,t=28)=>new Ds(n.map(([e,i])=>new mt(e,i)),Qr(t));function F_(){let n=new wi(1,1,4,9),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getY(e)+.5,r=Math.sin(Math.PI*i**.75)+.02,s=t.getX(e)*r;t.setXYZ(e,s,i,.42*i*i-Math.abs(s)*.3+.012*Math.sin(i*21))}return n.computeVertexNormals(),n}var Fd=Math.PI*2,$o={box:Ud,slab:Ud,cube:()=>new hi,pad:()=>D_(3),rod6:()=>Pi(7,1,!1),tube14:()=>Pi(14,1,!1),tube32:()=>Pi(32,1,!1),cone6:()=>Pi(7,.74,!1),rod14:()=>Pi(14),rod28:()=>Pi(28),rod56:()=>Pi(56),rod128:()=>Pi(128),taper:()=>Pi(30,.74),cone:()=>Pi(30,50,!1).scale(.02,1,.02),ball:()=>new qi(1,30,20),dot:()=>new qi(1,12,8),dome:()=>new qi(1,40,14,0,Fd,0,Fd*.26),ring:()=>new Us(1,.14,12,56),loop:()=>new Us(1,.14,7,22),hoop:()=>new wo(1,1,1,40,1,!0),cup:()=>U_([[.001,0],[.78,0],[.92,.05],[1,.96],[.98,1],[.92,1],[.9,.96],[.84,.12],[.001,.1]]),leaf:F_,panel:()=>new wi},Jh=new Map;function Nd(n,t=!1){let e=n+(t?"~":"");if(!Jh.has(e)){if(!$o[n])throw Error("Unknown shape: "+n);tu=t,Jh.set(e,$o[n]()),tu=!1}return Jh.get(e)}function _n(n,t){$o[n]??($o[n]=t)}function Jo(n,t,e,i=!1){n=Qr(n,8),t=Qr(t);let r=[],s=[];for(let l=0;l<=t;l++)for(let c=0;c<=n;c++)r.push(...e(c/n,l/t));let o=n+1;for(let l=0;l<t;l++)for(let c=0;c<n;c++){let h=l*o+c;s.push(h,h+1,h+o,h+1,h+o+1,h+o)}let a=new fe;if(a.setAttribute("position",new se(r,3)),a.setIndex(s),a.computeVertexNormals(),i){let l=a.attributes.normal,c=ie(),h=ie();for(let u=0;u<=t;u++)c.fromBufferAttribute(l,u*o).add(h.fromBufferAttribute(l,u*o+n)).normalize(),l.setXYZ(u*o,c.x,c.y,c.z),l.setXYZ(u*o+n,c.x,c.y,c.z)}return a}var Od=(n,t)=>Math.sign(n)*Math.abs(n)**t;function qs({profile:n,width:t,thick:e,dish:i=()=>0,soft:r=.45,end:s=.08,rise:o=0,steps:a=34,around:l=40}){let c=new Xi(n.map(([h,u])=>ie(0,h,u)),!1,"centripetal");return Jo(l,a,(h,u)=>{let f=.5-.5*Math.cos(Math.PI*u),d=c.getPointAt(f),g=c.getTangentAt(f),v=[-g.z,g.y],m=Math.min(f,1-f)/s,p=m>=1?1:Math.sqrt(Math.max(0,1-(1-m)**2)),E=-h*Math.PI*2,M=Od(Math.cos(E),r),y=Od(Math.sin(E),r),x=M*t(f)*(.86+.14*p)/2,_=y*e(f)*p/2+i(f)*M*M+(y>0?o*(1-M*M)*(1-(2*f-1)**4):0);return[x,d.y+v[0]*_,d.z+v[1]*_]},!0)}var zd=(n,t=48)=>new Ds(new Vr(n.map(([e,i])=>new mt(e,i))).getPoints(Qr(n.length*5,n.length+1)),Qr(t,10)),N_=new Set(["hoop","leaf"]),O_=/^(rod|taper|hoop)/,B_={box:n=>Qh(n*.2,.0015,.013),slab:n=>Qh(n*.14,6e-4,.0042),pad:n=>n*.42},z_=n=>Qh(n*.14,8e-4,.007),V_=n=>n<.011?"rod6":n<.045?"rod14":n<.24?"rod28":n<1.3?"rod56":"rod128",jh=new Map;function G_(n){if(!jh.has(n)){let t=n==="glass";jh.set(n,$n(new Zn({side:n==="solid"?li:Ne,transparent:t,opacity:t?.22:1,depthWrite:!t,roughness:.05}),{KIT:"",LAMPS:"",...t&&{GLASS:""}}))}return jh.get(n)}var H_={box:"cube",slab:"cube",pad:"slab",ball:"dot",dome:"dot",ring:"loop",taper:"cone6",rod14:"rod6",rod28:"rod6",rod56:"tube14",rod128:"tube32"},Ki=class{constructor(){vi(this,"frame",new te);vi(this,"parts",[]);vi(this,"casts",!0)}at(t,e,i,r,s,o=1){let a=this.frame;this.frame=a.clone().multiply(new te().compose(ie(t,e,i),Dd(r),ie(o,o,o))),s(),this.frame=a}open(t){let e=this.casts;this.casts=!1,t(),this.casts=e}put(t,e,i,r,s,o,a,l,c=0,h="matte",u=0){t==="rod"&&(t=V_(Math.max(o,l))),t==="ring"&&Math.max(o,a)<.06&&(t="loop"),t==="ball"&&Math.max(o,a,l)<.03&&(t="dot");let f=new te().compose(ie(i,r,s),Dd(c),ie(o,a,l)).premultiply(this.frame),d=h==="glass",g=d?"gloss":h==="matte"?eu.get(e)??"paint":h,v=Math.min(o,a,l),m=f.elements,p=Math.abs(Math.sin(m[12]*12.9+m[13]*78.2+m[14]*37.7)%1);if(!(g in Zo))throw Error("Unknown finish: "+g);let E={shape:t,side:d?"glass":N_.has(t)?"double":"solid",m:f,color:new Wt(e),coat:[Zo[g],g==="lit"?u||1.5:0,(B_[t]??z_)(v),Math.min(p,.999)+(O_.test(t)?1:0)],casts:this.casts&&!d&&Math.max(o,a,l)>.035,size:Math.max(o,a,l),lamps:null};return this.parts.push(E),E}box(t,e,i,r,s,o,a,l,c){return this.put("box",a,t,e,i,r,s,o,l,c)}slab(t,e,i,r,s,o,a,l,c){return this.put("slab",a,t,e,i,r,s,o,l,c)}form(t,e,i,r,s,o=0,a="matte",l=[1,1,1]){return this.put(t,s,e,i,r,...l,o,a)}pad(t,e,i,r,s,o,a,l,c="hide"){return this.put("pad",a,t,e,i,r,s,o,l,c)}rod(t,e,i,r,s,o,a,l){return this.put("rod",o,t,e,i,r,s,r,a,l)}glow(t,e,i,r,s,o,a,l="slab",c=0,h=0){return this.put(l,a,t,e,i,r,s,o,c,"lit",h)}bar(t,e,i,r,s="rod",o){let a=ie(...t),l=ie(...e).sub(a),c=a.clone().addScaledVector(l,.5),h=l.length();return this.put(s,r,c.x,c.y,c.z,i,h,i,new Ae().setFromUnitVectors(L_,l.normalize()),o)}path(t,e,i,r){for(let s=1;s<t.length;s++)this.bar(t[s-1],t[s],e,i,"rod",r)}cable(t,e,i,r=14,s="rubber"){let o=`cable:${e}:${r}:${t}`;_n(o,()=>new Do(new Xi(t.map(a=>ie(...a))),Qr(r*3,t.length+1),e,Qr(e<.012?7:12,5))),this.put(o,i,0,0,0,1,1,1,0,s)}};function gr(n,t=!1){let e=new Ye,i=new Map;for(let r of n){let s=[r.shape,r.side,r.casts,!t&&r.size<.085].join("|");i.has(s)||i.set(s,[]),i.get(s).push(r)}for(let[r,s]of i){let[o,a,l,c]=r.split("|"),h=Nd(H_[o]??o,!0),u=new fe,f=s.length,d=new Float32Array(f*4),g=new Float32Array(f*4),v=new Float32Array(f*4),m=(E,M)=>{E.setIndex(M.index);for(let[y,x]of Object.entries(M.attributes))E.setAttribute(y,x);return E},p=new Si(m(u,t?h:Nd(o)),G_(a),f);s.forEach((E,M)=>{p.setMatrixAt(M,E.m),p.setColorAt(M,E.color),d.set(E.coat,M*4);for(let y=0;y<4;y++)g[M*4+y]=E.lamps?.[y]??-1,v[M*4+y]=E.lamps?.[y+4]??-1}),u.setAttribute("finish",new An(d,4)),u.setAttribute("lampA",new An(g,4)),u.setAttribute("lampB",new An(v,4)),p.name=o,p.layers.set(Xs),l==="true"&&p.layers.enable(di),a==="glass"&&(p.renderOrder=2),e.add(p),c!=="true"&&e.add($h(p,t?u:h))}return e}function pc(n,[t,e,i]){let r=new Map,s=new Ye,o=ie();for(let a of n){o.setFromMatrixPosition(a.m);let l=[Math.floor(o.x/t),Math.floor((o.y+1)/e),Math.floor(o.z/i)].join();r.has(l)||r.set(l,[]),r.get(l).push(a)}for(let a of r.values())s.add(gr(a));return s}var Jn=Uint8Array,Ys=Uint16Array,k_=Int32Array,Vd=new Jn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Gd=new Jn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),W_=new Jn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hd=function(n,t){for(var e=new Ys(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var r=new k_(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)r[s]=s-e[i]<<5|i;return{b:e,r}},kd=Hd(Vd,2),Wd=kd.b,X_=kd.r;Wd[28]=258,X_[258]=28;var Xd=Hd(Gd,0),q_=Xd.b,NS=Xd.r,ru=new Ys(32768);for(pe=0;pe<32768;++pe)$i=(pe&43690)>>1|(pe&21845)<<1,$i=($i&52428)>>2|($i&13107)<<2,$i=($i&61680)>>4|($i&3855)<<4,ru[pe]=(($i&65280)>>8|($i&255)<<8)>>1;var $i,pe,jo=(function(n,t,e){for(var i=n.length,r=0,s=new Ys(t);r<i;++r)n[r]&&++s[n[r]-1];var o=new Ys(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new Ys(1<<t);var l=15-t;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=t-n[r],u=o[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[ru[u]>>l]=c}else for(a=new Ys(i),r=0;r<i;++r)n[r]&&(a[r]=ru[o[n[r]-1]++]>>15-n[r]);return a}),Qo=new Jn(288);for(pe=0;pe<144;++pe)Qo[pe]=8;var pe;for(pe=144;pe<256;++pe)Qo[pe]=9;var pe;for(pe=256;pe<280;++pe)Qo[pe]=7;var pe;for(pe=280;pe<288;++pe)Qo[pe]=8;var pe,qd=new Jn(32);for(pe=0;pe<32;++pe)qd[pe]=5;var pe;var Y_=jo(Qo,9,1);var Z_=jo(qd,5,1),nu=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},pi=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},iu=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},K_=function(n){return(n+7)/8|0},$_=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Jn(n.subarray(t,e))};var J_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ji=function(n,t,e){var i=new Error(t||J_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Ji),!e)throw i;return i},j_=function(n,t,e,i){var r=n.length,s=i?i.length:0;if(!r||t.f&&!t.l)return e||new Jn(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new Jn(r*3));var c=function(ft){var Lt=e.length;if(ft>Lt){var U=new Jn(Math.max(Lt*2,ft));U.set(e),e=U}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n,p=r*8;do{if(!d){h=pi(n,u,1);var E=pi(n,u+1,3);if(u+=3,E)if(E==1)d=Y_,g=Z_,v=9,m=5;else if(E==2){var _=pi(n,u,31)+257,w=pi(n,u+10,15)+4,T=_+pi(n,u+5,31)+1;u+=14;for(var S=new Jn(T),b=new Jn(19),A=0;A<w;++A)b[W_[A]]=pi(n,u+A*3,7);u+=w*3;for(var P=nu(b),N=(1<<P)-1,O=jo(b,P,1),A=0;A<T;){var V=O[pi(n,u,N)];u+=V&15;var M=V>>4;if(M<16)S[A++]=M;else{var G=0,H=0;for(M==16?(H=3+pi(n,u,3),u+=2,G=S[A-1]):M==17?(H=3+pi(n,u,7),u+=3):M==18&&(H=11+pi(n,u,127),u+=7);H--;)S[A++]=G}}var D=S.subarray(0,_),C=S.subarray(_);v=nu(D),m=nu(C),d=jo(D,v,1),g=jo(C,m,1)}else Ji(1);else{var M=K_(u)+4,y=n[M-4]|n[M-3]<<8,x=M+y;if(x>r){l&&Ji(0);break}a&&c(f+y),e.set(n.subarray(M,x),f),t.b=f+=y,t.p=u=x*8,t.f=h;continue}if(u>p){l&&Ji(0);break}}a&&c(f+131072);for(var F=(1<<v)-1,B=(1<<m)-1,K=u;;K=u){var G=d[iu(n,u)&F],$=G>>4;if(u+=G&15,u>p){l&&Ji(0);break}if(G||Ji(2),$<256)e[f++]=$;else if($==256){K=u,d=null;break}else{var at=$-254;if($>264){var A=$-257,ut=Vd[A];at=pi(n,u,(1<<ut)-1)+Wd[A],u+=ut}var Y=g[iu(n,u)&B],j=Y>>4;Y||Ji(3),u+=Y&15;var C=q_[j];if(j>3){var ut=Gd[j];C+=iu(n,u)&(1<<ut)-1,u+=ut}if(u>p){l&&Ji(0);break}a&&c(f+131072);var lt=f+at;if(f<C){var ct=s-C,J=Math.min(C,lt);for(ct+f<0&&Ji(3);f<J;++f)e[f]=i[ct+f]}for(;f<lt;++f)e[f]=e[f-C]}}t.l=d,t.p=K,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h);return f!=e.length&&o?$_(e,0,f):e.subarray(0,f)};var Q_=new Jn(0);function Yd(n,t){return j_(n,{i:2},t&&t.out,t&&t.dictionary)}var ty=typeof TextDecoder<"u"&&new TextDecoder,ey=0;try{ty.decode(Q_,{stream:!0}),ey=1}catch{}var we=(n=0,t=0,e=0)=>new z(n,t,e),{clamp:Ks,smoothstep:ea,lerp:VS}=Xe,Bn;function Kd(n){let t=Yd(n),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),r=4+e;function s(c){let[h,u,f,d]=i.arrays[c],g=new Int32Array(u),v=u/f;for(let m=0,p=r+h;m<d;m++)for(let E=0;E<f;E++)for(let M=0;M<v;M++)g[M*f+E]|=t[p++]<<8*m;for(let m=0;m<u;m++){let p=g[m];g[m]=(p&1?-(p+1)/2:p/2)+(m>=f?g[m-f]:0)}return g}let o=c=>{let h=s(c+"0"),u=s(c+"1"),f=new Uint32Array(h.length*4);return h.forEach((d,g)=>{f[g*4]=d;for(let v=0;v<3;v++)f[g*4+v+1]=d+u[g*3+v]}),f},a=(c,h)=>{let u=s(c),f=h&&s(h),d=Float32Array.from(u,g=>g/i.grid/10);return f?.forEach((g,v)=>d[v]+=g/i.loose/10),d},l=(c,h)=>Float32Array.from(s(c),u=>u/h);Bn={sheet:i,bones:i.bones,head:o("head"),hand:o("hand"),arm:o("arm"),suit:o("suit"),lash:o("lash"),copies:s("skinCopy"),uv:l("skinUV",4095),skinBone:s("skinBone"),skinPull:s("skinPull"),suitBone:s("suitBone"),suitPull:s("suitPull"),lidAt:s("lidAt"),lid:Float32Array.from(s("lid"),c=>c/i.grid/10),looks:new Map,wigs:new Map,shape:a,quads:o,read:s,uvOf:l},Bn.id=Object.fromEntries(i.bones.map(([c],h)=>[c,h]))}var an=()=>Bn;function su(n){if(Bn.looks.has(n))return Bn.looks.get(n);let{sheet:t,shape:e}=Bn,{sex:i,hair:r,eyes:s}=t.looks[n],o=e("skin:"+i,"skin:"+n),a=e("suit:"+i,"suit:"+n),l=e("lash:"+i,"lash:"+n),c=e("joint:"+i,"joint:"+n),h=e("tip:"+i,"tip:"+n),u=e("joint:"+i),f=e("tip:"+i),d=e("hair:"+r,"hair:"+n),g=(_,w)=>{for(let T=1;T<_.length;T+=3)_[T]-=w},v=ce(c,Bn.id.neck_01),m=ce(c,Bn.id.head),p=i==="female"?1.02:1.055,E=(_,w=_.length/3)=>{for(let T=0;T<w;T++){let S=_[T*3+1],b=1+(p-1)*ea(S,v.y+.03,m.y+.02);_[T*3]*=b,_[T*3+1]=m.y+(S-m.y)*b,_[T*3+2]=m.z+(_[T*3+2]-m.z)*b}};for(let[_,w]of[[o,t.heads],[l],[d]])E(_,w);let M=9;for(let _=1;_<a.length;_+=3)M=Math.min(M,a[_]);for(let _ of[o,a,l,c,h,d,u,f])g(_,M);let y=s.map(_=>{let w=_.slice(0,3).map(T=>T/10);return E(w,1),{at:we(w[0],w[1]-M,w[2]),r:_[3]/10*p}}),x={sex:i,hair:r,skin:o,suit:a,lash:l,wig:d,joints:c,tips:h,common:u,fingers:f,eye:y};return x.rig=ny(c,h),Bn.looks.set(n,x),x}var ce=(n,t)=>we(n[t*3],n[t*3+1],n[t*3+2]),Je=(n,t)=>t.clone().sub(n).normalize(),mc=(n,t)=>n.clone().addScaledVector(t,-n.dot(t)).normalize();function ta(n,t,e,i){let r=(s,o)=>{let a=s.clone().normalize(),l=mc(o,a);return new te().makeBasis(l,a,we().crossVectors(l,a))};return new Ae().setFromRotationMatrix(r(e,i).multiply(r(n,t).transpose()))}var Zs=(n,t)=>new Ae().setFromAxisAngle(n,t),ji=(n,t,e)=>new Ae().setFromEuler(new nn(n,t,e));function ny(n,t){let{id:e}=Bn,i=s=>ce(n,e[s]),r=["r","l"].map(s=>{let o=s==="l"?1:-1,a=i("upperarm_"+s),l=i("lowerarm_"+s),c=i("hand_"+s),h=i("middle_01_"+s),u=i("thigh_"+s),f=i("calf_"+s),d=i("foot_"+s),g=i("ball_"+s),v=Je(c,h),m=mc(ce(t,e["middle_03_"+s]).sub(h).normalize(),v),p=Je(a,l),E=Je(l,c);return{e:s,s:o,shoulder:a,elbow:l,wrist:c,upper:p,fore:E,hinge:we().crossVectors(p,E).normalize(),a:a.distanceTo(l),b:l.distanceTo(c),along:v,palm:m,reach:c.distanceTo(h),hip:u,thigh:Je(u,f),shin:Je(f,d),c:u.distanceTo(f),d:f.distanceTo(d),ankle:d,step:g.z-d.z,toe:g.y}});return{sides:r,pelvis:i("pelvis"),leg:(r[0].hip.y+r[1].hip.y)/2}}function Zd(n,t,e,i,r){let s=t.clone().sub(n),o=Ks(s.length(),Math.abs(e-i)+.02,(e+i)*.9985);s.normalize();let a=(e*e-i*i+o*o)/(2*o),l=Math.sqrt(Math.max(0,e*e-a*a)),c=mc(r,s);return{joint:n.clone().addScaledVector(s,a).addScaledVector(c,l),end:n.clone().addScaledVector(s,o),out:c}}var na=.022;function $d(n,t,e=1){let{id:i,bones:r}=Bn,{rig:s,joints:o}=n,a=r.map(()=>new Ae),l=r.map((A,P)=>ce(o,P)),c=A=>we(...A).multiplyScalar(1/e),h=t.seat!==void 0,[u,f,d]=[t.lean??0,t.twist??0,t.roll??0],g=we(t.shift??0,h?t.seat/e+.098:t.hip/.905*(s.leg+na)*.988,t.back??0),v=ji(u+(h?.03:0),f,d),m=h?ji(u*.25-.13,f*.2,d*.3):ji(u*.55+.02,f*.35,d*.4),p=(A,P,N)=>{let O=i[A],V=i[N];a[O].copy(P),N&&l[O].copy(ce(o,O)).sub(ce(o,V)).applyQuaternion(a[V]).add(l[V])},E=s.sides[0].hip.clone().add(s.sides[1].hip).multiplyScalar(.5);a[i.pelvis].copy(m),l[i.pelvis].copy(s.pelvis).sub(E).applyQuaternion(m).add(g),a[i.Root].identity();let M=A=>m.clone().slerp(v,A);p("spine_01",M(.35),"pelvis"),p("spine_02",M(.7),"spine_01"),p("spine_03",v,"spine_02");let[y,x,_=0]=t.head??[0,0],w=v.clone().multiply(ji(y,x,_)),T=v.clone().slerp(w,.42);p("neck_01",T,"spine_03"),p("head",w,"neck_01");let S=[],b=[];return s.sides.forEach((A,P)=>{let{e:N,s:O}=A,V=c(t.hands[P]),G="clavicle_"+N,H="upperarm_"+N;p(G,v,"spine_03"),p(H,v,G);let D=l[i[H]].clone(),C=V.clone().sub(D).applyQuaternion(v.clone().invert()),F=C.length()/(A.a+A.b+A.reach),B=Ks(C.y*.55,-.04,.32)*ea(F,.4,1),K=Ks(C.z*.45,-.12,.28)*ea(F,.45,1);p(G,v.clone().multiply(ji(0,-O*K,O*B)),"spine_03"),p(H,v,G);let $=l[i[H]],at=t.elbow??[.3,-1,-.8],ut=we(O*at[0],at[1],at[2]),Y=t.palm?.[P]??"side",j=Je($,V),lt=we(-O,0,0),ct;for(let rt=0;rt<4;rt++){ct=Zd($,V.clone().addScaledVector(j,-A.reach*.86),A.a,A.b,ut);let nt=Je(ct.joint,ct.end),xt=we(nt.x,0,nt.z);xt.lengthSq()<.02&&xt.set(0,0,1),xt.normalize(),t.point?.[P]?j=we(...t.point[P]).normalize():Y==="down"?j=xt.clone().multiplyScalar(.8).addScaledVector(we(-O*.16,0,.55),.55).add(we(0,-.1,0)).normalize():Y==="up"?j=xt.clone().lerp(nt,.4).add(we(0,.16,0)).normalize():j=nt.clone().lerp(we(0,nt.y,nt.z),.18).normalize();let pt=nt.angleTo(j);pt>1.05&&(j=nt.clone().lerp(j,1.05/pt).normalize()),lt=Y==="down"?we(O*.1,-1,0):Y==="up"?we(-O*.25,1,.1):we(-O,0,0).applyQuaternion(v).addScaledVector(we(0,-.16,-.12),1),t.face?.[P]&&(lt=we(...t.face[P]))}let J=Je($,ct.joint),ft=Je(ct.joint,ct.end),Lt=we().crossVectors(J,ft),U=Lt.length()>.06?Lt.normalize():we().crossVectors(ct.out,J).normalize();a[i[H]].copy(ta(A.upper,A.hinge,J,U)),l[i["lowerarm_"+N]].copy(ct.joint),a[i["lowerarm_"+N]].copy(ta(A.fore,A.hinge,ft,U));let ot=ta(A.along,A.palm,j,lt);l[i["hand_"+N]].copy(ct.end),a[i["hand_"+N]].copy(ot);let st=(rt,nt,xt)=>{let pt=nt.clone().invert().multiply(rt),Mt=xt.x*pt.x+xt.y*pt.y+xt.z*pt.z,Ht=2*Math.atan2(Mt,pt.w);return Ht>Math.PI&&(Ht-=2*Math.PI),Ht<-Math.PI&&(Ht+=2*Math.PI),Ht};S.push({upper:st(a[i[H]],a[i[G]],A.upper),fore:st(ot,a[i["lowerarm_"+N]],A.fore)}),iy(n,a,l,P,t.curl?.[P]??(t.hold?.[P]||t.both?.85:.35),t.grip?.[P]),b.push(ct.end.clone().addScaledVector(j,A.reach*.86).addScaledVector(lt.normalize(),.012))}),s.sides.forEach((A,P)=>{let{e:N,s:O}=A,V="thigh_"+N;p(V,m,"pelvis");let G=t.toes?.[P]??0,[H,D,C]=c(t.feet[P]).toArray(),F=A.ankle.y+na,B=D>.06?D:0,K=O*(t.turnout??.13),$=we(H,B+F*Math.cos(G)+Math.sin(Math.abs(G))*(G>0?A.step:.055),C+(G>0?A.step*(1-Math.cos(G)):0)),at=we(O*(t.knees??.1),.12,1),ut=Zd(l[i[V]],$,A.c,A.d,at),Y=Je(l[i[V]],ut.joint),j=Je(ut.joint,ut.end),lt=we().crossVectors(ut.out,Y).normalize(),ct=we(1,0,0);a[i[V]].copy(ta(A.thigh,ct,Y,lt)),l[i["calf_"+N]].copy(ut.joint),a[i["calf_"+N]].copy(ta(A.shin,ct,j,lt)),l[i["foot_"+N]].copy(ut.end),a[i["foot_"+N]].copy(ji(0,K,0)).multiply(ji(G,0,0)),p("ball_"+N,ji(0,K,0).multiply(ji(Math.min(G,0)+Math.max(0,G)*.12,0,0)),"foot_"+N)}),{q:a,p:l,twists:S,palms:b,gaze:w}}function iy(n,t,e,i,r,s){let{id:o}=Bn,{rig:a,joints:l,tips:c}=n,{e:h,along:u,palm:f}=a.sides[i],d=t[o["hand_"+h]],g=we().crossVectors(u,f).normalize(),v=(w,T,S)=>{let b=o[w],A=o[S];t[b].copy(d).multiply(T),e[b].copy(ce(l,b)).sub(ce(l,A)).applyQuaternion(t[A]).add(e[A])};["index","middle","ring","pinky"].forEach((w,T)=>{let S=Ks(s?.[T]??r*(.82+T*.12),-.1,1.05),b="hand_"+h,A=0,P=o[`${w}_01_${h}`],N=Je(ce(l,P),ce(c,P)),O=Math.atan2(N.dot(g),N.dot(u)),V=Zs(f,O*(.92-T*.08)*(s?.fan??1));[1,2,3].forEach(G=>{let H=`${w}_0${G}_${h}`,D=ce(l,o[H]),C=ce(c,o[H]),F=mc(Je(D,C),g),B=Math.atan2(F.dot(f),F.dot(u));A+=S*[1.12,1.62,.95][G-1],v(H,V.clone().multiply(Zs(g,A-B)),b),b=H})});let m=ce(l,o["thumb_01_"+h]),p=Je(m,ce(c,o["thumb_03_"+h])),E=we().crossVectors(p,f).normalize(),M=we().crossVectors(p,Je(m,ce(l,o["ring_01_"+h]))).normalize(),y=Ks(r,0,1),x=Zs(E,.12+y*.4).multiply(Zs(M,.2+y*.2)),_="hand_"+h;[1,2,3].forEach(w=>{let T=`thumb_0${w}_${h}`,S=o[T];t[S].copy(d).multiply(x).multiply(Zs(M,[0,.12,.3][w-1]*y*1.6)),e[S].copy(ce(l,S)).sub(ce(l,o[_])).applyQuaternion(t[o[_]]).add(e[o[_]]),_=T})}function ia(n,t,e,i,r,s,o=new Float32Array(n.length)){let{id:a,bones:l}=Bn,{q:c,p:h,twists:u}=i,f=l.length,d=new Float32Array(f*4),g=new Float32Array(f*4),v=(M,y,x,_)=>{let w=x.clone().applyQuaternion(y).negate().add(_),{x:T,y:S,z:b,w:A}=y;d.set([T,S,b,A],M*4),g.set([.5*(w.x*A+w.y*b-w.z*S),.5*(w.y*A+w.z*T-w.x*b),.5*(w.z*A+w.x*S-w.y*T),-.5*(w.x*T+w.y*S+w.z*b)],M*4)};l.forEach((M,y)=>v(y,c[y],ce(r,y),h[y]));let m=8,p=s.sides.flatMap(({e:M,upper:y,fore:x,a:_,b:w},T)=>[[a["upperarm_"+M],y,_,u[T].upper,!0],[a["lowerarm_"+M],x,w,u[T].fore,!1]]),E=new Map;for(let[M,y,x,_,w]of p){let T=ce(r,M),S=new Float32Array((m+1)*4),b=new Float32Array((m+1)*4);for(let A=0;A<=m;A++){let P=A/m,N=c[M].clone().multiply(Zs(y,_*(w?ea(P,0,.75)-1:ea(P,.2,1))));v(M,N,T,h[M]),S.set(d.subarray(M*4,M*4+4),A*4),b.set(g.subarray(M*4,M*4+4),A*4)}E.set(M,{r:S,d:b,joint:T,line:y,length:x})}for(let M=0,y=n.length/3;M<y;M++){let x=n[M*3],_=n[M*3+1],w=n[M*3+2],T=0,S=0,b=0,A=0,P=0,N=0,O=0,V=0,G,H,D,C;for(let at=0;at<4;at++){let ut=e[M*4+at];if(!ut)break;ut/=255;let Y=t[M*4+at],j=d,lt=g,ct=Y*4,J=E.get(Y);if(J){let{joint:ft,line:Lt}=J,U=((x-ft.x)*Lt.x+(_-ft.y)*Lt.y+(w-ft.z)*Lt.z)/J.length;j=J.r,lt=J.d,ct=Math.round(Ks(U,0,1)*m)*4}at===0?(G=j[ct],H=j[ct+1],D=j[ct+2],C=j[ct+3]):G*j[ct]+H*j[ct+1]+D*j[ct+2]+C*j[ct+3]<0&&(ut=-ut),T+=j[ct]*ut,S+=j[ct+1]*ut,b+=j[ct+2]*ut,A+=j[ct+3]*ut,P+=lt[ct]*ut,N+=lt[ct+1]*ut,O+=lt[ct+2]*ut,V+=lt[ct+3]*ut}let F=1/Math.hypot(T,S,b,A);T*=F,S*=F,b*=F,A*=F,P*=F,N*=F,O*=F,V*=F;let B=S*w-b*_+A*x,K=b*x-T*w+A*_,$=T*_-S*x+A*w;o[M*3]=x+2*(S*$-b*K)+2*(A*P-V*T+S*O-b*N),o[M*3+1]=_+2*(b*B-T*$)+2*(A*N-V*S+b*P-T*O),o[M*3+2]=w+2*(T*K-S*B)+2*(A*O-V*b+T*N-S*P)}return o}function Li(n,t,e=new Float32Array(n.length)){e.fill(0);for(let i=0;i<t.length;i+=4){let r=t[i]*3,s=t[i+1]*3,o=t[i+2]*3,a=t[i+3]*3,l=n[o]-n[r],c=n[o+1]-n[r+1],h=n[o+2]-n[r+2],u=n[a]-n[s],f=n[a+1]-n[s+1],d=n[a+2]-n[s+2],g=c*d-h*f,v=h*u-l*d,m=l*f-c*u;for(let p of o===a?[r,s,o]:[r,s,o,a])e[p]+=g,e[p+1]+=v,e[p+2]+=m}for(let i=0;i<e.length;i+=3){let r=Math.hypot(e[i],e[i+1],e[i+2])||1;e[i]/=r,e[i+1]/=r,e[i+2]/=r}return e}var{clamp:au,smoothstep:je,lerp:Rn}=Xe,lu=(n=0,t=0,e=0)=>new z(n,t,e),sa={tunic:0,trousers:1,boot:2,sole:3};function ry(n,t){let e=new Map,i=n.length/4,r=Array.from({length:t},()=>({faces:[],edges:[]}));for(let f=0;f<i;f++)for(let d=0;d<4;d++){let g=n[f*4+d],v=n[f*4+(d+1)%4],m=g<v?g*t+v:v*t+g,p=e.get(m);p||(p={id:e.size,a:g,b:v,faces:[]},e.set(m,p),r[g].edges.push(p),r[v].edges.push(p)),p.faces.push(f),r[g].faces.push(f)}let s=[0],o=[],a=[],l=f=>{for(let[d,g]of f)o.push(d),a.push(g);s.push(o.length)},c=(f,d)=>[0,1,2,3].map(g=>[n[f*4+g],d/4]);for(let f=0;f<t;f++){let{faces:d,edges:g}=r[f],v=g.filter(m=>m.faces.length<2);if(v.length)l([[f,.75],...v.slice(0,2).map(m=>[m.a===f?m.b:m.a,.25/Math.min(2,v.length)])]);else{let m=d.length;l([[f,(m-3)/m+1/m],...g.map(p=>[p.a===f?p.b:p.a,1/(m*m)]),...d.flatMap(p=>c(p,1/(m*m)))])}}for(let f=0;f<i;f++)l(c(f,1));for(let{a:f,b:d,faces:g}of e.values())l(g.length<2?[[f,.5],[d,.5]]:[[f,.25],[d,.25],...g.flatMap(v=>c(v,.25))]);let h=(f,d)=>t+i+e.get(f<d?f*t+d:d*t+f).id,u=[];for(let f=0;f<i;f++)for(let d=0;d<4;d++){let g=n[f*4+d];u.push(g,h(g,n[f*4+(d+1)%4]),t+f,h(n[f*4+(d+3)%4],g))}return{n:s.length-1,quads:Uint32Array.from(u),start:Uint32Array.from(s),index:Uint32Array.from(o),weight:Float32Array.from(a)}}function ra(n,t,e=3){let i=new Float32Array(n.n*e);for(let r=0;r<n.n;r++)for(let s=n.start[r];s<n.start[r+1];s++)for(let o=0;o<e;o++)i[r*e+o]+=t[n.index[s]*e+o]*n.weight[s];return i}function sy(n,t){let e=new Set,i=[[],[],[]],r=Array.from({length:t},()=>new Map),s=(a,l,c)=>{let h=a<l?a*t+l:l*t+a;a===l||e.has(h)||(e.add(h),i[c].push(a*3,l*3))};for(let a=0;a<n.length;a+=4)for(let l=0;l<4;l++){let c=n[a+l],h=n[a+(l+1)%4],u=n[a+(l+3)%4];s(c,h,0);for(let f of[h,u])r[c].has(f)||r[c].set(f,new Set);r[c].get(h).add(u),r[c].get(u).add(h)}for(let a=0;a<n.length;a+=4)s(n[a],n[a+2],1),s(n[a+1],n[a+3],1);r.forEach(a=>{for(let[l,c]of a)for(let h of a.keys())l<h&&!c.has(h)&&a.size===4&&s(l,h,2)});let o=0;return{pairs:Uint32Array.from(i.flat()),ends:i.map(a=>o+=a.length/2)}}function oy(n){let{suit:t}=an(),e=[];for(let l=0;l<t.length;l+=4){let c=t.subarray(l,l+4);c.some(h=>n(h))&&e.push(...c)}let i=new Map;for(let l of e)i.has(l)||i.set(l,i.size);let r=Uint32Array.from(e,l=>i.get(l)),s=Uint32Array.from(i.keys()),o=[];for(let l=0;l<r.length;l+=4)for(let c=0;c<4;c++){let h=r[l+c],u=r[l+(c+1)%4];if(n(s[h])!==n(s[u])){let[f,d]=n(s[h])?[u,h]:[h,u];o[f]??(o[f]=d)}}for(let l=0;l<r.length;l+=4){let c=r.subarray(l,l+4),h=c.find(u=>n(s[u]));for(let u of c)n(s[u])||(o[u]??(o[u]=h))}let a=[{quads:r,n:s.length}];return{verts:s,inside:o,levels:a,level(l){var c;for(;a.length<=l;){let h=a.at(-1);a.push(ry(h.quads,h.n))}return(c=a[l]).threads??(c.threads=sy(a[l].quads,a[l].n)),a[l]}}}var ou=new Map;function xr(n){if(n.marks)return n.marks;let{id:t}=an(),e=u=>ce(n.joints,t[u]),i=e("thigh_l").y,r=e("neck_01"),s=e("foot_l").y,o=0,a=[];for(let u=0;u<n.suit.length;u+=3){let[f,d,g]=n.suit.subarray(u,u+3);Math.abs(d-r.y-.045)<.014&&(o=Math.max(o,Math.abs(f))),Math.abs(g-r.z)<.05&&d>r.y-.12&&a.push([Math.abs(f),d])}let l=o+.019,c=a.map(([u,f])=>[Math.abs(u-l),f]).sort((u,f)=>u[0]-f[0]).slice(0,6),h=c.reduce((u,[,f])=>u+f,0)/c.length;return n.marks={hip:i,neck:r,ankle:s,chest:e("spine_03").y,head:e("head"),collar:(u,f,d)=>f-h+.42*(d-r.z)-.9*Math.max(0,Math.hypot(u,d-r.z)-l)+(d>r.z?.034*Math.max(0,1-Math.abs(u)/.038):0),hem:i-.022,waist:e("spine_01").y+.012,belt:e("spine_01").y-.018,cuffs:["r","l"].map(u=>({elbow:e("lowerarm_"+u),wrist:e("hand_"+u),shoulder:e("upperarm_"+u),line:Je(e("lowerarm_"+u),e("hand_"+u)),upper:Je(e("upperarm_"+u),e("lowerarm_"+u))})),legs:["r","l"].map(u=>({knee:e("calf_"+u),ankle:e("foot_"+u),ball:e("ball_"+u),line:Je(e("calf_"+u),e("foot_"+u))}))}}function ay(n){if(n.under)return n.under;let{suit:t}=an();return n.under=Li(n.suit,t)}var ly=.034,cy=.044;function Jd(n,t){let{suitBone:e,bones:i}=an(),r=xr(t),s=t.suit;return o=>{let[a,l,c]=[s[o*3],s[o*3+1],s[o*3+2]],h=i[e[o*4]][0],u=/arm|hand/.test(h);if(n==="boot")return/calf|foot|ball/.test(h)?r.ankle+.17-l:-1;if(n==="trousers")return u?-1:Math.min(r.waist+.055-l,l-r.ankle-.062);if(u){if(n==="tunic")return 1;let{shoulder:f,upper:d}=r.cuffs[a>0?1:0];return(n==="short"?.165:.222)-lu(a,l,c).sub(f).dot(d)}return Math.min(l-(n==="rolled"?r.belt:r.hem),ly-r.collar(a,l,c))}}function jd(n,t){let e=t.sex+n;if(!ou.has(e)){let i=Jd(n,t);ou.set(e,oy(r=>i(r)>0))}return ou.get(e)}var hy={tunic:.0075,short:.0085,rolled:.013,trousers:.011,boot:.0065};function Qd(n,t){if(t.sewn??(t.sewn=new Map),t.sewn.has(n))return t.sewn.get(n);let e=jd(n,t),i=xr(t),r=ay(t),{suitBone:s,suitPull:o}=an(),a=e.verts.length,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Int32Array(a*4),f=new Int32Array(a*4),d=hy[n];e.verts.forEach((x,_)=>{for(let w=0;w<3;w++)l[_*3+w]=t.suit[x*3+w],c[_*3+w]=r[x*3+w];for(let w=0;w<4;w++)u[_*4+w]=s[x*4+w],f[_*4+w]=o[x*4+w]});let g=Jd(n,t);e.inside.forEach((x,_)=>{let w=g(e.verts[x]),T=g(e.verts[_]);ce(l,x).lerp(ce(l,_),w>T?au(w/(w-T),.02,1.7):1).toArray(l,_*3);for(let S=0;S<4;S++)u[_*4+S]=u[x*4+S],f[_*4+S]=f[x*4+S]});let v={tunic:i.hem,short:i.hem,rolled:i.belt,trousers:i.ankle+.062}[n];if(v)for(let x=0;x<a;x++){let _=l[x*3+1];(_<v||e.inside[x]!==void 0&&_<v+.05&&Math.abs(l[x*3])<.3)&&(l[x*3+1]=v)}let m=Array.from({length:a},()=>new Set),{quads:p}=e.levels[0];for(let x=0;x<p.length;x++){let _=p[x],w=p[(x&-4)+(x+1&3)];m[_].add(w),m[w].add(_)}let E=new Float32Array(a).fill(d),M=x=>i.legs[l[x*3]>0?1:0];for(let x=0;x<a;x++){let _=l[x*3+1];if(n==="tunic"||n==="short"){if(Math.abs(l[x*3])<.2)E[x]+=.008*je(i.chest-_,-.02,.14);else if(n==="tunic"){let{wrist:w}=i.cuffs[l[x*3]>0?1:0];E[x]=Rn(E[x],.0025,je(ce(l,x).distanceTo(w),.13,.03))}E[x]=Rn(E[x],.0035,je(i.collar(l[x*3],_,l[x*3+2]),-.05,0))}n==="rolled"&&(E[x]=Rn(.007,E[x],je(_,i.belt+.02,i.belt+.09)));for(let w=0;w<3;w++)h[x*3+w]=l[x*3+w]+c[x*3+w]*E[x]}if(n==="trousers")for(let x=0;x<a;x++){let _=je(l[x*3+1],i.hem-.05,i.hem+.01);E[x]=Rn(E[x],.0025,_);for(let w=0;w<3;w++)h[x*3+w]=l[x*3+w]+c[x*3+w]*E[x]}if(n!=="boot"){let x=(b,A)=>{let P=0,N=[0,0,0];for(let O of m[b])for(let V=0;V<3;V++)N[V]+=h[O*3+V];for(let O=0;O<3;O++)h[b*3+O]=Rn(h[b*3+O],N[O]/m[b].size,A),P+=(h[b*3+O]-l[b*3+O])*c[b*3+O];if(P<E[b])for(let O=0;O<3;O++)h[b*3+O]+=c[b*3+O]*(E[b]-P)},_=n==="trousers"?10:t.sex==="female"?26:16;for(let b=0;b<_;b++)for(let A=0;A<a;A++)e.inside[A]===void 0&&x(A,.5);let w=ce(t.joints,an().id.pelvis).z-.03,T=[];for(let b=0;b<a;b++){let A=l[b*3+1],P=.5*(1-je(Math.abs(l[b*3]),.06,.12))*je(A,i.hip-.085,i.hip-.03)*(1-je(A,i.chest+.02,i.chest+.16));P&&l[b*3+2]<w&&e.inside[b]===void 0&&T.push([b,P])}for(let b=0;b<45;b++)for(let[A,P]of T)x(A,P);let S=Li(h,p);for(let b=0;b<a;b++)if(e.inside[b]===void 0)for(let A=b*3;A<b*3+3;A++)c[A]=S[A],l[A]=h[A]-S[A]*E[b]}if(n==="trousers")for(let x=0;x<a;x++){let{knee:_,line:w}=M(x),T=ce(h,x),S=T.clone().sub(_).dot(w);if(S<-.06)continue;let b=_.clone().addScaledVector(w,S),A=T.clone().sub(b),P=A.length(),N=Rn(.064,.083,je(S,-.06,.34));A.multiplyScalar(Math.max(P,Rn(P,N,je(S,-.06,.1)))/P),b.add(A).toArray(h,x*3)}n==="boot"&&uy(h,a,M);let y={c:e,body:l,normal:c,x:h,bone:u,pull:f,gap:E};return t.sewn.set(n,y),y}function uy(n,t,e){for(let i=0;i<t;i++){let{ankle:r,ball:s}=e(i),[o,a,l]=[n[i*3],n[i*3+1],n[i*3+2]],c=(l-r.z)/(s.z-r.z||1),h=je(c,.35,1.05),u=Rn(r.x,s.x,au(c,0,1.4))-Math.sign(r.x)*.004*h;if(a<.012)a=Rn(a,.001,.85);else{let d=Rn(.075,.046,h);a=Math.max(a,a*Rn(1,au(d/Math.max(.02,a),1,1.5),h))}let f=je(c,1.1,1.75);o=u+(o-u)*(1.04-.34*f),l+=.014*f,a+=.006*f*(a<.012?1:0),n.set([o,a,l],i*3)}}var fy=.93;function dy(n,t,e,i,r,s,{passes:o,sag:a,stiff:l,drift:c,lift:h}){let{pairs:u,ends:f}=n.threads,d=n.n,g=Float64Array.from(t);for(let v=0;v<o;v++){let m=v<o*.75?a:0,p=v&1;for(let E=0;E<3;E++){let M=p?2-E:E,y=l[M],x=y*.4,_=M?f[M-1]:0,w=f[M],T=p?-1:1;for(let S=p?w-1:_,b=w-_;b>0;b--,S+=T){let A=u[S*2],P=u[S*2+1],N=g[P]-g[A],O=g[P+1]-g[A+1],V=g[P+2]-g[A+2],G=N*N+O*O+V*V,H=s[S],D=H*fy,C=G>H?y*(G-H)/(G+H):G<D?x*(G-D)/(G+D):0,F=N*C,B=O*C,K=V*C;g[A]+=F,g[A+1]+=B,g[A+2]+=K,g[P]-=F,g[P+1]-=B,g[P+2]-=K}}for(let E=0,M=0;E<d;E++,M+=3){let y=i[M],x=i[M+1],_=i[M+2],w=e[M],T=e[M+1],S=e[M+2],b=g[M]-w,A=g[M+1]-m-T,P=g[M+2]-S,N=b*y+A*x+P*_,O=r[E],V=O+h[E],G=(N<O?O:N>V?V:N)-N*c;g[M]=w+b*c+y*G,g[M+1]=T+A*c+x*G,g[M+2]=S+P*c+_*G}}t.set(g)}var py=(n,{pairs:t},e)=>{let i=new Float32Array(t.length/2);for(let r=0;r<i.length;r++){let s=t[r*2],o=t[r*2+1];i[r]=((n[o]-n[s])**2+(n[o+1]-n[s+1])**2+(n[o+2]-n[s+2])**2+1e-12)*e**2}return i},my={tunic:{ease:1.008,sag:2e-4,lift:.024},short:{ease:1.008,sag:2e-4,lift:.024},rolled:{ease:1.03,sag:26e-5,lift:.036},trousers:{ease:1.016,sag:3e-4,lift:.036},boot:{ease:1.012,sag:0,lift:.008}};function*t0(n,t=1){for(let e of["tunic","trousers","boot"])for(let i=0;i<=t;i++)jd(e,n).level(i),yield}function*gc(n,t,e,i=2){var M;let r=Qd(n,t),{c:s}=r,{ease:o,sag:a,lift:l}=my[n],c=y=>ia(y,r.bone,r.pull,e,t.joints,t.rig),h=xr(t);r.shell??(r.shell=r.body.map((y,x)=>y+r.normal[x]*.02));let u=r.x,f=c(r.x),d=c(r.body),g=c(r.shell),v=r.gap;r.length??(r.length=[]);for(let y=1;y<=i;y++){let x=s.level(y);u=ra(x,u),f=ra(x,f),d=ra(x,d),g=ra(x,g),v=ra(x,v,1),(M=r.length)[y]??(M[y]=py(u,x.threads,o));let _=new Float32Array(x.n*3),w=new Float32Array(x.n);for(let T=0;T<_.length;T+=3){let S=g[T]-d[T],b=g[T+1]-d[T+1],A=g[T+2]-d[T+2],P=Math.hypot(S,b,A)||1;_[T]=S/P,_[T+1]=b/P,_[T+2]=A/P}for(let T=0;T<x.n;T++){let S=u[T*3+1];if(w[T]=n==="trousers"||n==="boot"?l:l*(1-je(h.collar(u[T*3],S,u[T*3+2]),-.06,-.01))*(n==="rolled"?Rn(.03,1,je(S,h.belt+.035,h.belt+.075)):1),y===1&&n!=="boot"){let b=Math.sin(T*12.9898)*43758.5453,A=(b-Math.floor(b)-.3)*.0016;for(let P=0;P<3;P++)f[T*3+P]+=_[T*3+P]*A}}if(n==="trousers")for(let T=0;T<x.n;T++){let S=u[T*3+1],b=1-je(S,h.legs[0].knee.y-.1,h.legs[0].knee.y+.06);w[T]=Rn(w[T]+.05*b,.001,je(S,h.hem-.04,h.hem))}dy(x,f,d,_,v,r.length[y],{passes:y===1?44:22,sag:y===1?a:a*.4,stiff:y===1?[.5,.24,.12]:[.5,.24,.3],drift:n==="boot"?.9:.985,lift:w}),yield}let{quads:m,n:p}=s.level(i),E=Li(f,m);if(n==="rolled"){for(let y=0;y<p;y++)if(u[y*3+1]-h.belt<cy+.004&&Math.abs(u[y*3])<.25)for(let _=0;_<3;_++)f[y*3+_]+=E[y*3+_]*.0035}return{name:n,quads:m,coarse:s.levels[0].quads,n:p,rest:u,cloth:f,normal:E}}function e0(n,t){let e=Qd("boot",n),i=xr(n),{id:r}=an(),s=[];return i.legs.forEach(({ankle:o,ball:a},l)=>{let c=l?"l":"r",h=[];for(let b=0;b<e.x.length;b+=3)e.x[b+1]<.03&&e.x[b]>0==!!l&&h.push([e.x[b],e.x[b+2]]);h.sort((b,A)=>b[0]-A[0]||b[1]-A[1]);let u=b=>{let A=[];for(let P of b){for(;A.length>1&&(A.at(-1)[0]-A.at(-2)[0])*(P[1]-A.at(-2)[1])-(A.at(-1)[1]-A.at(-2)[1])*(P[0]-A.at(-2)[0])<=0;)A.pop();A.push(P)}return A.slice(0,-1)},f=[...u(h),...u([...h].reverse())],d=new Xi(f.map(([b,A])=>lu(b,0,A)),!0,"centripetal").getPoints(44).slice(0,-1),g=d.reduce((b,A)=>b.add(A),lu()).multiplyScalar(1/d.length),v=[],m=[],p=[[1,.004],[1.045,.001],[1.045,-.009],[1.02,-na]],E=o.z+(a.z-o.z)*.34;for(let[b,A]of p)for(let P of d){let N=g.x+(P.x-g.x)*b,O=g.z+(P.z-g.z)*(1+(b-1)*.6),V=je(O,E,E+.012),G=je(O,a.z+.02,a.z+.1)*.008;v.push(N,A<-.01?Rn(A,A+G,V):A,O)}let M=d.length;for(let b=0;b<p.length-1;b++)for(let A=0;A<M;A++)m.push(b*M+A,b*M+(A+1)%M,(b+1)*M+(A+1)%M,(b+1)*M+A);let y=v.length/3;v.push(g.x,-na,g.z);for(let b=0;b<M;b++)m.push((p.length-1)*M+b,(p.length-1)*M+(b+1)%M,y,y);let x=Float32Array.from(v),_=new Int32Array(v.length/3*4),w=new Int32Array(_.length);for(let b=0;b<x.length/3;b++){let A=Math.round(255*je(x[b*3+2],a.z-.03,a.z+.025));_[b*4]=r["foot_"+c],_[b*4+1]=r["ball_"+c],w[b*4]=255-A||1,w[b*4+1]=A}let T=ia(x,_,w,t,n.joints,n.rig),S=Uint32Array.from(m);s.push({name:"sole",quads:S,n:x.length/3,rest:x,cloth:T,normal:Li(T,S)})}),s}var cu=["command","science","medic","support","engineer"],n0=n=>Math.max(0,cu.indexOf(n));function gy(){let t=document.createElement("canvas");t.width=256*cu.length,t.height=256;let e=t.getContext("2d"),i=s=>{let o=(a,l)=>[128+a*256*.86*s,128-l*256*.86*s];e.beginPath(),e.moveTo(...o(-.42,-.5)),e.quadraticCurveTo(...o(-.38,-.06),...o(.04,.52)),e.quadraticCurveTo(...o(.34,.17),...o(.42,-.3)),e.quadraticCurveTo(...o(.17,-.04),...o(-.02,-.1)),e.quadraticCurveTo(...o(-.26,-.18),...o(-.42,-.5)),e.closePath()};cu.forEach((s,o)=>{e.save(),e.translate(o*256,0),e.lineJoin="round",i(1),e.strokeStyle=e.fillStyle="#14120f",e.lineWidth=15,e.stroke(),e.fill(),i(.97),e.fillStyle="#f0dca6",e.fill(),e.save(),e.clip();for(let a=-256;a<256*2;a+=4)e.strokeStyle=a%8?"#fff6d088":"#a8894c88",e.lineWidth=1.6,e.beginPath(),e.moveTo(0,a),e.lineTo(256,a+256*.55),e.stroke();if(e.restore(),e.fillStyle=e.strokeStyle="#14120f",e.translate(256*.52,256*.5),s==="command"){e.beginPath();for(let a=0;a<10;a++){let l=a*Math.PI/5-Math.PI/2+.12,c=a%2?10:a===0?40:25;e.lineTo(Math.cos(l)*c,Math.sin(l)*c)}e.fill()}else if(s==="science"||s==="medic")e.lineWidth=6,e.beginPath(),e.ellipse(0,0,25,13,-.5,0,7),e.stroke(),e.beginPath(),e.arc(0,0,6,0,7),e.fill();else{e.lineWidth=7,e.beginPath();for(let a=0;a<40;a++){let l=a*.21,c=5+a*.52;e.lineTo(Math.cos(l)*c*.85,Math.sin(l)*c)}e.stroke()}e.restore()});let r=new Wi(t);return r.colorSpace=ke,r.anisotropy=8,r}var xy={vertexHead:`
    attribute vec3 rest; attribute vec3 mark; attribute vec2 crest;
    attribute vec3 tintA; attribute vec3 tintB; attribute vec4 badge;
    varying vec3 vRest; varying vec3 vMark; varying vec2 vCrest;
    flat varying vec3 vTintA; flat varying vec3 vTintB; flat varying vec4 vBadge;
  `,vertex:`
    vRest = rest * 1e-4; vMark = vec3(mark.x, mark.yz * 1e-4); vCrest = crest * 1e-4;
    vTintA = tintA; vTintB = tintB; vBadge = badge;
  `},vy={fragmentHead:`
    varying vec3 vRest; varying vec3 vMark; varying vec2 vCrest;
    flat varying vec3 vTintA; flat varying vec3 vTintB; flat varying vec4 vBadge;
    uniform sampler2D uCrest;
    // A stitched line of even width, even where d is no true distance.
    float line(float d, float w) {
      vec3 a = dFdx(vRest), b = dFdy(vRest);
      float px = 0.7 * (length(a) + length(b)) + 1e-6, slope = max(0.12, length(vec2(dFdx(d), dFdy(d))) / px);
      return (1.0 - smoothstep(w - px, w + px, abs(d) / slope)) * min(1.0, 2.2 * w / px);
    }
  `,fragment:`
  {
    int kind = int(vMark.x + 0.5);
    vec3 r = vRest, fn = abs(cross(dFdx(r), dFdy(r)));
    vec2 st = fn.z > max(fn.x, fn.y) ? r.xy : fn.x > fn.y ? r.zy : r.xz;
    // badge: department, rank, coverall, personal shade
    bool overall = vBadge.z > 0.5;
    vec3 base = kind == 0 ? vTintA : vTintB;
    float rough = 0.94, metal = 0.0, tile = 0.042, relief_ = 0.55, layer = 2.0;
    gleam = overall ? 0.3 : kind == 0 ? 0.9 : 0.45;
    mirror = kind < 2 ? 0.3 : kind == 2 ? 0.62 : 0.3;
    if (kind == 0) {
      float high = vMark.y, cuff = vMark.z;
      // Velour changes tone with the lie of the pile.
      vec4 lie = texture(uGrain, vec3(st / 0.31 + vBadge.w, 6.0));
      base *= 0.93 + 0.14 * lie.a;
      if (!overall) {
        float band = smoothstep(-0.0006, 0.0006, high);
        float rib = 0.5 + 0.5 * sin(atan(r.x, r.z + 0.02) * 150.0);
        base = mix(base, vec3(0.013, 0.013, 0.015) * (0.7 + 0.6 * rib), band);
        base *= 1.0 - 0.35 * line(high + 0.0035, 0.0011);
        // Raglan seams run from the collar to the armpit.
        float seam = abs(r.x) - 0.06 + high * 0.6;
        if (cuff > 0.4 && high > -0.19 && high < 0.0) base *= 1.0 - 0.3 * line(seam, 0.0012);
        // Rank braid: a full stripe per grade and a broken one between two.
        float wave = 0.0011 * sin((r.x * 1.7 + r.z) * 640.0);
        float gold = 0.0;
        int grade = int(vBadge.y + 0.5);
        if (grade > 0) gold = line(cuff - 0.026 - wave, 0.0036);
        if (grade > 1) gold = max(gold, line(cuff - 0.052 - wave, 0.0036));
        if (grade > 1) gold = max(gold, line(cuff - 0.039 - wave, 0.0026) * step(0.0, sin((r.x + r.z * 1.3) * 420.0)));
        base = mix(base, vec3(0.86, 0.58, 0.19) * (0.75 + 0.5 * texture(uGrain, vec3(st / 0.012, 2.0)).r), gold);
        metal = gold * 0.75;
        rough = mix(rough, 0.42, gold);
        mirror = mix(mirror, 1.0, gold);
        base *= 1.0 - 0.3 * line(cuff - 0.007, 0.0012);
        vec2 at = vCrest / 0.066 + 0.5;
        if (all(greaterThan(at, vec2(0.0))) && all(lessThan(at, vec2(1.0)))) {
          vec4 c = texture(uCrest, vec2((at.x + vBadge.x) / 5.0, at.y));
          base = mix(base, c.rgb, c.a);
          rough = mix(rough, 0.5, c.a);
          metal = max(metal, c.a * 0.55 * smoothstep(0.2, 0.5, c.r));
          gleam *= 1.0 - c.a;
          mirror = mix(mirror, 1.0, c.a);
        }
      } else {
        // Overalls: a front zip, flat-felled seams and patch pockets.
        layer = 2.0; tile = 0.06; relief_ = 0.8;
        float front = step(0.0, r.z);
        float zip = line(r.x, 0.0045) * front;
        base = mix(base, vec3(0.05), zip * 0.85);
        float teeth = line(r.x, 0.0016) * front * step(0.0, sin(r.y * 2600.0));
        base = mix(base, vec3(0.75), teeth); metal = teeth; rough = mix(rough, 0.35, teeth);
        vec2 p = vec2(abs(r.x) - 0.078, high + 0.225);
        float rim = max(abs(p.x) - 0.046, abs(p.y) - 0.052);
        float stitch = front * step(high, -0.05);
        base *= 1.0 - 0.38 * line(rim, 0.0013) * stitch;
        base *= 1.0 - 0.38 * line(p.y - 0.026, 0.0013) * step(rim, 0.0) * stitch;
        base *= 1.0 - 0.3 * line(high + 0.004, 0.0014);
        // A leather belt with a stitched edge gathers the waist.
        float above = vCrest.y;
        if (above < 0.044 && abs(r.x) < 0.25) {
          base = vec3(0.022, 0.013, 0.008) * (1.0 + 2.2 * line(abs(above - 0.022) - 0.017, 0.0007) * step(0.0, sin((r.x + r.z) * 900.0)));
          rough = 0.42; metal = 0.0; layer = 4.0; tile = 0.12; relief_ = 0.3; gleam = 0.0; mirror = 0.7;
        } else base *= 1.0 - 0.45 * smoothstep(0.014, 0.0, above - 0.044) * step(abs(r.x), 0.25);
      }
    } else if (kind == 1) {
      // Outer seam and a faint pressed crease.
      layer = 2.0; tile = overall ? 0.06 : 0.036;
    } else {
      layer = kind == 2 ? 4.0 : 0.0;
      base = vec3(kind == 2 ? 0.006 : 0.018);
      rough = kind == 2 ? 0.34 : 0.78;
      relief_ = kind == 2 ? 0.1 : 0.2;
      tile = 0.11;
      gleam = 0.0;
      if (kind == 2) base *= 1.0 + 1.2 * line(vMark.y, 0.0016);
    }
    // Threads fade out before they can form a moire.
    float near = 1.0 - smoothstep(0.0006, 0.0021, length(dFdx(st)) + length(dFdy(st)));
    vec4 g = mix(vec4(0.5), texture(uGrain, vec3(st / tile, layer)), kind < 2 ? near : 1.0);
    vec4 dust = texture(uGrain, vec3(st / 0.47 + vBadge.w, 6.0));
    diffuseColor.rgb = base * (1.0 + (g.a - 0.5) * 0.34) * (1.0 + (dust.a - 0.5) * 0.12);
    roughnessFactor = clamp(rough + (g.b - 0.5) * 0.12 + (dust.b - 0.5) * 0.14, 0.08, 1.0);
    metalnessFactor = metal;
    normal = relief(normal, st, (g.rg - 0.5) * 2.0 * relief_);
  }
  `},_y={vertexHead:`
    attribute float beard; attribute vec3 tintB;
    varying float vBeard; flat varying vec3 vTintB;
  `,vertex:`vBeard = beard; vTintB = tintB;
`},yy={fragmentHead:`varying float vBeard; flat varying vec3 vTintB;
`,fragment:`
  {
    float brow = 1.0 - diffuseColor.a;
    vec3 flesh_ = diffuseColor.rgb;
    // Lips and other red places are smoother and a little moist.
    float moist = smoothstep(0.62, 0.78, 1.0 - flesh_.g / max(flesh_.r, 1e-3));
    vec2 st = vMapUv * vec2(0.36, 0.9);
    vec4 pore = texture(uGrain, vec3(st / 0.021, 4.0));
    vec4 blotch = texture(uGrain, vec3(st / 0.19, 6.0));
    flesh_ *= 0.95 + 0.1 * blotch.a;
    float stubble = vBeard * (0.72 + 0.28 * smoothstep(0.3, 0.6, texture(uGrain, vec3(st / 0.033, 3.0)).a));
    // Between the whiskers the skin lies in their shade.
    flesh_ = mix(flesh_, mix(flesh_ * 0.42, vTintB, 0.2), stubble * 0.8);
    diffuseColor.rgb = mix(flesh_, vTintB * 0.8, clamp(brow * 0.94, 0.0, 0.96));
    roughnessFactor = clamp(0.5 - moist * 0.16 + (pore.b - 0.5) * 0.22 + (blotch.b - 0.5) * 0.2 + stubble * 0.25, 0.2, 1.0);
    normal = relief(normal, st, (pore.rg - 0.5) * 0.34);
  }
  `},by={vertexHead:`
    attribute vec3 lash; attribute vec3 tintA; attribute vec3 flow; attribute vec3 root;
    varying vec3 vLash; flat varying vec3 vTintA; varying vec3 vFlow; varying vec3 vRoot;
  `,vertex:`vLash = lash; vTintA = tintA; vRoot = root; vFlow = mat3(modelMatrix) * mat3(instanceMatrix) * flow;
`},My={fragmentHead:`
    varying vec3 vLash; flat varying vec3 vTintA; varying vec3 vFlow; varying vec3 vRoot;
    vec3 strand; float bright;
    float toss(vec3 p) {
      p = fract(p * vec3(0.1031, 0.1137, 0.0973) + 0.17);
      p += dot(p, p.yzx + 19.19);
      return fract((p.x + p.y) * p.z);
    }
    // Smooth noise: slope in xyz, height in w.
    vec4 clump(vec3 x) {
      vec3 i = floor(x), f = fract(x), u = f * f * (3.0 - 2.0 * f), du = 6.0 * f * (1.0 - f);
      vec2 o = vec2(0.0, 1.0);
      float a = toss(i), b = toss(i + o.yxx), c = toss(i + o.xyx), d = toss(i + o.yyx);
      float e = toss(i + o.xxy), g = toss(i + o.yxy), h = toss(i + o.xyy), k = toss(i + o.yyy);
      vec3 l = vec3(b - a, c - a, e - a), m = vec3(a - b - c + d, a - c - e + h, a - b - e + g);
      float q = b + c + e + k - a - d - g - h;
      return vec4(
        du * (l + u.yzx * m.xyz + u.zxy * m.zxy + q * u.yzx * u.zxy),
        a + dot(l, u) + m.x * u.x * u.y + m.y * u.y * u.z + m.z * u.z * u.x + q * u.x * u.y * u.z
      );
    }
  `,fragment:`
  {
    vec3 slope = vec3(0.0);
    // Layers of grown hair: x tells curls (2) from a beard (3), y is the height, z the density.
    if (vLash.x > 1.5) {
      bool beard = vLash.x > 2.5;
      vec4 big = clump(beard ? vRoot * vec3(1.0, 0.24, 1.0) / 0.0013 : vRoot / 0.0058);
      vec4 fine = clump(beard ? vRoot * vec3(1.0, 0.2, 1.0) / 0.00062 + 5.0 : vRoot / 0.0023 + 5.0);
      float body = big.w * 0.6 + fine.w * 0.4;
      float bar = mix(beard ? 0.3 : 0.2, beard ? 0.72 : 0.7, vLash.y) + (1.0 - vLash.z) * 0.55;
      diffuseColor.a = smoothstep(bar - 0.05, bar + 0.05, body);
      // No two strands are alike, least of all grey ones.
      diffuseColor.r = mix(beard ? 0.3 : 0.16, 0.62, vLash.y) * (beard ? 0.25 + 1.5 * fine.w * fine.w : 0.6 + 0.8 * fine.w);
      slope = big.xyz * 0.6 + fine.xyz * 0.4;
      normal = normalize(normal - slope * (beard ? 0.25 : 0.55));
    }
    float dice = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uShade.z * 7.13, vec2(0.06711056, 0.00583715))));
    float limit = uStill > 0.0 ? mix(0.08, 0.92, dice) : 0.4;
    if (diffuseColor.a < limit) discard;
    float l = diffuseColor.r * 2.0;
    bright = l;
    vec3 tone = vTintA * mix(1.0, l, 0.85);
    // Roots and gaps are darker than the shell.
    diffuseColor.rgb = mix(tone * (0.55 + 0.45 * smoothstep(0.35, 1.1, l)), vec3(0.012), abs(vLash.x - 1.0) < 0.4 ? 1.0 : 0.0);
    roughnessFactor = vLash.x > 1.5 ? 0.85 : 0.6;
    if (vLash.x > 1.5) bright *= 0.45;
    vec3 n = inverseTransformDirection(normal, viewMatrix);
    strand = normalize(vFlow + slope * 0.7 - n * dot(vFlow + slope * 0.7, n) + vec3(1e-4));
  }
  `},Sy={vertexHead:`
    attribute vec3 ball; attribute vec3 tintA;
    varying vec3 vBall; flat varying vec3 vTintA;
  `,vertex:`vBall = ball; vTintA = tintA;
`},wy={fragmentHead:`varying vec3 vBall; flat varying vec3 vTintA;
`,fragment:`
  {
    vec3 e = normalize(vBall);
    float a = acos(clamp(e.z, -1.0, 1.0)), turn = atan(e.y, e.x), f = fwidth(a) + 0.01;
    float iris = 1.0 - smoothstep(0.49 - f, 0.49 + f, a), pupil = 1.0 - smoothstep(0.19 - f, 0.19 + f, a);
    vec3 white = mix(vec3(0.72, 0.68, 0.64), vec3(0.62, 0.4, 0.34), smoothstep(0.62, 1.25, a));
    float ray = 0.75 + 0.5 * texture(uGrain, vec3(turn * 0.32, a * 0.4, 1.0)).a;
    vec3 colour = vTintA * ray * mix(0.5, 1.35, smoothstep(0.2, 0.42, a)) * (1.0 - 0.75 * smoothstep(0.4, 0.5, a));
    // The upper lid and its lashes keep the top of the eye in shade.
    float lid = mix(0.38, 1.0, smoothstep(0.42, -0.1, e.y));
    diffuseColor.rgb = mix(mix(white, colour, iris), vec3(0.004), pupil) * lid;
    roughnessFactor = 0.06;
  }
  `},xc;function oa(n,t){if(xc)return xc;let e=s=>new Zn(s),i={uCrest:{value:gy()}},r=e({map:t,side:Ne});return xc={cloth:$n(e({side:Ne}),{LAMPS:"",CLOTH:""},{...xy,...vy,uniforms:i}),skin:$n(e({map:n}),{LAMPS:"",SKIN:""},{..._y,...yy}),hair:$n(r,{LAMPS:"",HAIR:""},{...by,...My}),eyes:$n(e(),{LAMPS:""},{...Sy,...wy}),fringe:new ur({map:t,alphaTest:.4,side:Ne,colorWrite:!1})},xc}var i0=Math.PI/2,$s=2831158,Ty=15985366,vr=11780034;function ts(n,t,e,i,r,s=0){n.at(t,e,i,s,()=>{n.put("cup",r,0,0,0,.038,.092,.038),n.rod(0,.074,0,.033,.004,3810328),n.put("ring",r,.045,.048,0,.023,.027,.04)})}function hu(n,t,e,i,r,s=0){n.at(t,e,i,s,()=>{for(let o of[-1,1])n.at(0,0,0,[0,0,o*.22],()=>{n.box(o*.076,0,0,.15,.008,.21,r),n.box(o*.072,.011,0,.138,.016,.196,Ty);for(let a=0;a<6;a++)n.slab(o*.072,.0195,-.07+a*.026,.105,.001,.005,9275257)})})}function Ay(n,t=9676206,e=14645813){n.box(0,0,0,.33,.22,.28,t);for(let i of[-1,1])n.box(i*.12,0,0,.03,.228,.288,e)}var r0={mug:(n,t)=>ts(n,-t*.045,-.05,0,14379852,t>0?Math.PI:0),spoon:(n,t)=>{n.bar([-t*.02,.02,-.02],[-t*.03,-.03,.12],.004,vr,"rod","metal"),n.put("dot",vr,-t*.031,-.034,.135,.014,.006,.02,0,"metal")},tricorder(n,t){n.at(-t*.062,-.035,0,-t*.24,()=>{n.box(0,0,0,.133,.177,.084,2105638),n.box(0,-.016,.043,.13,.012,.004,vr),n.box(0,-.052,.043,.042,.019,.005,12164194),n.box(0,.029,.041,.121,.063,.009,7698555);for(let e=-1;e<=1;e++)n.rod(.033*e,.029,.051,.011,.014,$s,[i0,0,0]);n.at(0,.085,.037,[.35,0,0],()=>{n.box(0,.041,0,.133,.085,.015,vr),n.box(0,.048,-.009,.11,.054,.009,$s),n.glow(0,.048,-.014,.077,.036,.003,10608363);for(let e=-1;e<=1;e++)n.glow(e*.028,.014,-.01,.014,.006,.004,e?16222262:16771732)}),n.cable([[-.065,.061,0],[-.086,-.074,.022],[0,-.16,.053],[.086,-.084,.048],[.065,.061,0]],.005,$s,12)})},scanner(n,t){n.at(-t*.023,.01,.021,[-.1,0,-.08*t],()=>{n.rod(0,0,0,.017,.127,vr,0,"metal"),n.rod(0,.05,0,.022,.025,$s),n.rod(0,-.061,0,.028,.028,4277585),n.rod(0,-.086,0,.023,.025,11647176,0,"metal"),n.rod(0,-.101,0,.015,.009,9693677,0,"lit"),n.rod(0,.075,0,.011,.028,13136436)})},wrench(n,t){n.bar([-t*.02,0,-.05],[-t*.02,-.03,.2],.01,vr,"rod","metal"),n.put("ring",vr,-t*.02,-.034,.225,.026,.026,.09,[0,i0,0],"metal")},flask(n,t){n.put("cone",12577006,-t*.035,-.02,.03,.055,.12,.055,0,"glass"),n.put("taper",6543028,-t*.035,-.05,.03,.036,.045,.036,[Math.PI,0,0],"lit"),n.rod(-t*.035,.055,.03,.013,.05,14677238,0,"glass")},tablet(n,t){n.at(-t*.1,.03,.05,[-.75,0,0],()=>{n.box(0,0,0,.23,.16,.012,$s),n.glow(0,0,.0075,.205,.136,.001,10478556);for(let e=0;e<4;e++)n.glow(-.05+e%2*.02,.04-e*.026,.0085,.08+e%3*.02,.008,.001,3108714)})}},s0={crate:n=>Ay(n),slate(n){n.at(0,0,0,[-2.16,0,0],()=>{n.box(0,0,0,.218,.274,.021,11221299),n.box(0,-.015,.011,.185,.204,.008,2370354),n.box(0,-.015,.016,.172,.19,.003,14606539);for(let t=0;t<8;t++)n.slab(-.016,.053-t*.019,.018,.091+t%3*.02,.004,.001,6648964);n.box(.006,.105,.013,.109,.031,.008,2304042),n.glow(.071,.105,.013,.013,.012,.003,16766839),n.box(0,.091,-.013,.157,.016,.01,$s),n.box(-.015,.092,-.02,.1,.007,.007,vr),n.box(.003,-.031,-.012,.076,.031,.004,8860456),n.box(-.009,-.029,-.015,.042,.005,.002,15255925)})},book:n=>n.at(0,.02,.03,[-.69,0,0],()=>hu(n,0,0,0,11028538))};var{clamp:yr,smoothstep:_r,lerp:Ey}=Xe,Cy=[15778466,14525567,12550743,9658431,6701615],uu={black:2169885,brown:4861986,chestnut:8210474,ginger:11887148,blond:13871455,grey:8684938},aa=(n,t)=>({kind:"tunic",top:n,trim:15121762,legs:2040875,boot:1250842,...t}),a0={command:aa(15116861),science:aa(3248072),support:aa(13842224),medic:aa(8371410,{sleeves:"short"}),engineer:aa(13125423,{kind:"coverall",legs:13125423,pocket:11024935,pads:9318690,sleeves:"rolled"})},Di=[{skin:1,tone:"brown"},{skin:3,tone:"black"},{skin:4,tone:"black",size:1.03},{skin:0,tone:"ginger",size:.97,eye:"green"},{skin:0,tone:"blond",beard:1,size:1.04,eye:"blue"},{skin:1,tone:"black"},{skin:2,tone:"black",moustache:1},{skin:4,tone:"brown"},{skin:1,tone:"black",glasses:1,size:.98},{skin:0,tone:"blond",size:1.01,eye:"blue"},{skin:3,tone:"grey",beard:1},{skin:2,tone:"chestnut",eye:"hazel"},{skin:1,tone:"grey",size:1.01,eye:"blue"},{skin:3,tone:"black",size:.965},{skin:2,tone:"chestnut",beard:1,eye:"hazel"},{skin:1,tone:"brown",glasses:1}],l0={stand:{hip:.9,feet:[[-.1,0,-.01],[.11,0,.05]],hands:[[-.235,.83,.05],[.235,.835,.04]]},walk:{hip:.86,lean:.05,feet:[[-.08,.05,-.34],[.08,.01,.28]],toes:[.7,-.2],hands:[[-.23,.9,.22],[.23,.88,-.17]]},sit:{seat:.45,lean:.06,feet:[[-.12,0,.42],[.12,0,.47]],hands:[[-.12,.65,.33],[.12,.65,.35]],palm:["down","down"]},work:{hip:.9,lean:.14,feet:[[-.11,0,-.02],[.12,0,.06]],hands:[[-.17,.97,.42],[.17,.97,.42]],palm:["down","down"],head:[.32,0]},carry:{hip:.875,lean:-.04,feet:[[-.09,.03,-.25],[.09,0,.24]],toes:[.5,-.1],hands:[[-.175,1.04,.36],[.175,1.04,.36]]},reach:{hip:.9,lean:.06,feet:[[-.1,0,-.04],[.1,0,.05]],hands:[[-.2,.93,.3],[.16,1.62,.5]],palm:["down","side"],head:[-.3,-.12]},kneel:{hip:.483,lean:.2,feet:[[-.11,0,.3],[.1,0,-.43]],toes:[0,1.25],hands:[[-.16,.42,.5],[.16,.36,.5]],head:[.3,0]},report:{hip:.898,lean:.026,head:[.43,-.08],feet:[[-.13,0,.07],[.13,0,-.06]],hands:[[-.12,1.13,.32],[.095,1.15,.3]],both:"slate",curl:[.55,.6]},listen:{hip:.9,head:[.08,-.34,-.07],feet:[[-.12,0,.04],[.115,0,-.08]],hands:[[-.22,.84,.125],[.118,1.56,.039]],palm:["side","side"],curl:[.42,.16],earpiece:!0},scan:{hip:.89,lean:.12,head:[.29,.15],feet:[[-.1,0,0],[.14,0,.14]],hands:[[-.115,1.075,.244],[.205,1.16,.497]],hold:["tricorder","scanner"]},rest:{hip:.885,feet:[[-.105,0,.075],[.12,0,-.105]],hands:[[-.04,.985,-.188],[.034,.972,-.2]],elbow:[.2,-.44,-1],head:[-.07,.23]}};function c0(n,t){let e={...Di[t.id%Di.length],...t},i={...l0[e.pose??"stand"],...e},{top:r,legs:s,boot:o}=a0[e.wear],a=e.size??1,l=i.seat!==void 0,c=l?i.seat+.085:i.hip*a;n.at(0,c,0,[i.lean??0,i.twist??0,0],()=>{n.put("dot",r,0,.27,0,.17,.3,.115,0,"cloth"),n.put("dot",Cy[e.skin],0,.672,.01,.078,.115,.095,0,"hide"),n.put("dot",uu[e.tone],0,.71,-.014,.086,.09,.1,0,"cloth")});for(let h=0;h<2;h++){let u=h?1:-1,f=i.feet[h],d=[u*.095,(c+.09)*.5,f[2]*.5+.05];l&&d.splice(1,2,.5,.408),e.pose==="kneel"&&d.splice(1,2,u>0?.08:.48,u>0?0:.402),n.bar([u*.08,c,0],d,.075,s,"taper","cloth"),n.bar(d,[f[0],f[1]+.085,f[2]],.056,s,"taper","cloth"),n.put("slab",o,f[0],f[1]+.055,f[2]+.041,.09,.1,.24,[i.toes?.[h]||0,0,0]);let[g,v,m]=i.hands[h],p=[u*.18,c+.434,.39*(i.lean??0)],E=[u*.21,c+.17,m*.38];n.bar(p,E,.05,r,"taper","cloth"),n.bar(E,[g,v,m],.042,r,"taper","cloth")}}var la=n=>yr(Math.round(n*1e4),-32767,32767);function Ry(){let n=[],t=(i,r)=>{let s=new Uint32Array(i*6),o=0,a=0;for(let[l]of n){let c=r(l);for(let h=0;h<c.length;h+=4,a+=6){let[u,f,d,g]=[0,1,2,3].map(v=>c[h+v]+o);s.set([u,f,d,u,d,g],a)}o+=l.n}return new Kt(s,1)},e=i=>n.reduce((r,[s])=>r+i(s).length/4,0);return{add(i,r){n.push([i,r])},rough(){let i=s=>s.coarse??s.quads;return new fe().setIndex(t(e(i),i))},build(){let i=n.reduce((f,[d])=>f+d.n,0),r=new Float32Array(i*3),s=new Int16Array(i*4),o=new Int16Array(i*4),a=new Int16Array(i*4),l=new Int16Array(i*2),c=f=>f.quads,h=0;for(let[f,d]of n){r.set(f.cloth,h*3);for(let g=0;g<f.n;g++){let v=(h+g)*4,m=[f.rest[g*3],f.rest[g*3+1],f.rest[g*3+2]];for(let _=0;_<3;_++)s[v+_]=f.normal[g*3+_]*32767,o[v+_]=la(m[_]);let[p,E,M,y,x]=d(...m);a[v]=p,a[v+1]=la(E),a[v+2]=la(M),l[(h+g)*2]=la(y),l[(h+g)*2+1]=la(x)}h+=f.n}let u=new ui;return u.setAttribute("position",new Kt(r,3)),u.setAttribute("normal",new Kt(s,4,!0)),u.setAttribute("rest",new Kt(o,4)),u.setAttribute("mark",new Kt(a,4)),u.setAttribute("crest",new Kt(l,2)),u.setIndex(t(e(c),c)),u}}}function Iy(n,t){let e=xr(n),i=e.cuffs.map(({elbow:o,wrist:a,line:l})=>a.clone().sub(o).dot(l)+.006),r=[n.sex==="female"?.078:.088,e.neck.y-.182],s=ie();return{top(o,a,l){let c=o>0?1:0,{elbow:h,line:u}=e.cuffs[c],f=i[c]-s.set(o,a,l).sub(h).dot(u);Math.abs(o)<.25&&(f=Math.max(f,.3));let d=t==="tunic"||t==="short"?l>e.neck.z:!1;return[sa.tunic,e.collar(o,a,l),f,d?o-r[0]:3,a-(t==="rolled"?e.belt:r[1])]},legs:()=>[sa.trousers,0,3,3,3],boot:(o,a)=>[sa.boot,a-.016,3,3,3],sole:()=>[sa.sole,0,3,3,3]}}var ha=(n,t=[])=>{for(let e=0;e<n.length;e+=4){let[i,r,s,o]=n.subarray(e,e+4);t.push(i,r,s),s!==o&&t.push(i,s,o)}return t},Py={blue:5210014,green:6127446,hazel:8018480,brown:3875604};function h0({at:n,out:t,root:e,quads:i,dense:r,reach:s,layers:o,kind:a}){let l=n.length/3,c=l*o,h=new Float32Array(c*3),u=new Int16Array(c*4),f=new Float32Array(c*3),d=new Float32Array(c*3),g=Uint32Array.from(ha(i)),v=new Uint32Array(g.length*o);for(let E=0;E<o;E++){let M=o>1?E/(o-1):0,y=Ey(s[0],s[1],M);for(let x=0;x<l;x++){let _=(E*l+x)*3;for(let w=0;w<3;w++)h[_+w]=n[x*3+w]+t[x*3+w]*y*Math.sqrt(r[x]),u[(E*l+x)*4+w]=t[x*3+w]*32767,d[_+w]=e[x*3+w];f.set([a,M,r[x]],_)}g.forEach((x,_)=>v[E*g.length+_]=x+E*l)}let m=new ui,p=new fe;return m.setAttribute("position",new Kt(h,3)),m.setAttribute("normal",new Kt(u,4,!0)),m.setAttribute("uv",new Kt(new Uint8Array(c*2),2)),m.setAttribute("lash",new Kt(f,3)),m.setAttribute("root",new Kt(d,3)),m.setIndex(new Kt(v,1)),p.setIndex(new Kt(Uint32Array.from([.15,.5,.85].flatMap(E=>{let M=Math.round(E*(o-1))*g.length;return Array.from(v.subarray(M,M+g.length))})),1)),[m,p]}function Ly(n,t,e,i,r,s){let o=an(),{heads:a,skinAtlas:l}=o.sheet,c=n.skin.length/3,h=n.skin.slice();o.lidAt.forEach((H,D)=>{for(let C=0;C<3;C++)h[H*3+C]+=o.lid[D*3+C]*r});let u=new Float32Array(c*3),f=(H,D,C)=>ia(h.subarray(H*3,D*3),o.skinBone.subarray(H*4,D*4),o.skinPull.subarray(H*4,D*4),t,C,n.rig,u.subarray(H*3,D*3));f(0,a,n.joints),f(a,c,n.common);let d=xr(n),g=i.sleeves?-1:.7,v=[];for(let H=0;H<o.arm.length;H+=4){let D=o.arm[H]<c?o.arm[H]:o.copies[o.arm[H]-c],C=n.skin[D*3],{elbow:F,wrist:B}=d.cuffs[C>0?1:0];(ce(n.skin,D).sub(F).dot(B.clone().sub(F))/F.distanceToSquared(B)>g||i.sleeves)&&v.push(...o.arm.subarray(H,H+4))}let m=Uint32Array.from([...o.head,...o.hand,...v]),p=m.map(H=>H<c?H:o.copies[H-c]),E=Li(u,p),M=c+o.copies.length,y=new Float32Array(M*3),x=new Int16Array(M*4),_=new Float32Array(M*2),w=new Float32Array(M),[T,S]=l,b=Dy(n,e);y.set(u);for(let H=0;H<M;H++){let D=H<c?H:o.copies[H-c];for(let C=0;C<3;C++)y[H*3+C]=u[D*3+C],x[H*4+C]=E[D*3+C]*32767;_[H*2]=(e%T+o.uv[H*2])/T,_[H*2+1]=1-(Math.floor(e/T)+o.uv[H*2+1])/S,w[H]=D<a?b(h[D*3],h[D*3+1],h[D*3+2]):0}let A=new ui;if(A.setAttribute("position",new Kt(y,3)),A.setAttribute("normal",new Kt(x,4,!0)),A.setAttribute("uv",new Kt(_,2)),A.setAttribute("beard",new Kt(w,1)),A.setIndex(ha(m)),!Di[e].beard&&!Di[e].moustache)return{g:A};let P=new Map,N=[];for(let H=0;H<o.head.length;H+=4){let D=p.subarray(H,H+4);if(D.some(C=>w[C]>.04))for(let C of D)P.has(C)||P.set(C,P.size),N.push(P.get(C))}let O=H=>Float32Array.from([...P.keys()].flatMap(D=>[H[D*3],H[D*3+1],H[D*3+2]])),V=O(E),G=ie(0,-1,0).applyQuaternion(t.q[o.id.head]);for(let H=0;H<V.length;H+=3)ie(V[H],V[H+1],V[H+2]).addScaledVector(G,.45).normalize().toArray(V,H);return{g:A,beard:h0({at:O(u),out:V,root:O(h),quads:Uint32Array.from(N),dense:Float32Array.from(P.keys(),H=>w[H]),reach:[4e-4,Di[e].beard?.0075:.0045],layers:s>1?12:5,kind:3})}}function Dy(n,t){let{beard:e,moustache:i}=Di[t];if(!e&&!i)return()=>0;let r=n.eye[0].at.clone().add(n.eye[1].at).multiplyScalar(.5),s=9;for(let a=0;a<an().sheet.heads;a++){let[l,c,h]=n.skin.subarray(a*3,a*3+3);Math.abs(l)<.012&&h>r.z-.01&&(s=Math.min(s,c))}let o=r.y-s;return(a,l,c)=>{let h=Math.abs(a),u=(l-s)/o,f=c-r.z,d=h/.034,g=(1-_r(Math.abs(u-.487+.05*d**2),.03-.012*d,.062-.02*d))*(1-_r(h,.027,.037))*_r(f,-.05,-.025);if(!e)return g;let v=.36+_r(h,.028,.07)*.62,m=_r(Math.hypot(h/.03,(u-.375)/.075),.8,1.1),p=_r(u,-.2,-.03),E=(1-_r(u,v-.05,v+.04))*p*m*_r(f,-.105,-.085);return Math.max(E,g)}}function Uy(n,t,e){let i=an(),r=i.id.head,s=t.q[r],o=ce(n.joints,r),a=t.p[r],l=n.wig.length/3;if(!i.mould){let E=i.read("hairCopy:"+n.hair),M=i.quads("wig:"+n.hair).map(_=>_<l?_:E[_-l]),y=new Map,x=new Float32Array(l).fill(9);for(let _=0;_<M.length;_++){let[w,T]=[M[_],M[(_&-4)+(_+1&3)]].sort((S,b)=>S-b);y.set(w*9999+T,(y.get(w*9999+T)??0)+(w===T?0:1))}for(let[_,w]of y)w===1&&(x[Math.floor(_/9999)]=x[_%9999]=0);for(let _=0;_<3;_++)for(let w=0;w<M.length;w+=4){let T=[...M.subarray(w,w+4)],S=Math.min(...T.map(b=>x[b]))+1;for(let b of T)x[b]=Math.min(x[b],S)}i.mould={quads:M,dense:x.map(_=>[.12,.62,.92][_]??1)}}let{quads:c,dense:h}=i.mould,u=n.wig,f=Li(u,c),d=new Float32Array(l*3),g=new Float32Array(l*3),v=new Float32Array(l*3),m=ie();for(let E=0;E<l;E++){m.fromArray(f,E*3).applyQuaternion(s).toArray(g,E*3),m.fromArray(u,E*3).sub(o).applyQuaternion(s).add(a).toArray(d,E*3);for(let M=0;M<3;M++)v[E*3+M]=d[E*3+M]-g[E*3+M]*.007}let p=new ui;return p.setAttribute("position",new Kt(v,3)),p.setIndex(ha(c)),{inner:p,curls:h0({at:d,out:g,root:u,quads:c,dense:h,reach:[-.013,.007],layers:e>1?16:7,kind:2})}}var fu=n=>n.hair.startsWith("afro");function Fy(n,t,e){let i=an(),{hairAtlas:r}=i.sheet,[s,o,a]=r,l=i.id.head,c=t.q[l],h=ce(n.joints,l),u=t.p[l];if(!i.wigs.has(n.hair)&&!fu(n)){let N=i.quads("wig:"+n.hair),O=i.read("hairCopy:"+n.hair),V=i.uvOf("hairUV:"+n.hair,1535),G=a.indexOf(n.hair);for(let H=0;H<V.length;H+=2)V[H]=(G%s+yr(V[H],.002,.998))/s,V[H+1]=1-(Math.floor(G/s)+1-yr(V[H+1],.002,.998))/o;i.wigs.set(n.hair,{quads:N,copies:O,uv:V})}let{quads:f,copies:d,uv:g}=i.wigs.get(n.hair)??{quads:new Uint32Array(0),copies:[],uv:[]},v=fu(n)?0:n.wig.length/3,m=v+d.length,p=n.lash.length/3,E=new Float32Array((m+p)*3),M=new Int16Array((m+p)*4),y=new Float32Array((m+p)*2),x=new Float32Array((m+p)*3),_=ie(),w=f.map(N=>N<v?N:d[N-v]),T=(N,O,V,G,H)=>{for(let D=0;D<O;D++){let C=H(D);_.fromArray(N,C*3).sub(h).applyQuaternion(c).add(u).toArray(E,(G+D)*3),_.fromArray(V,C*3).applyQuaternion(c),M.set([_.x*32767,_.y*32767,_.z*32767],(G+D)*4)}};T(n.wig,m,Li(n.wig,w),0,N=>N<v?N:d[N-v]),y.set(g);let S=n.lash.slice(),b=a.length;i.lashOn??(i.lashOn=Array.from({length:p},(N,O)=>{let V=9,G=0;return i.lidAt.forEach((H,D)=>{let C=Math.hypot(...[0,1,2].map(F=>n.skin[H*3+F]-n.lash[O*3+F]));C<V&&([V,G]=[C,D])}),G})),i.lashOn.forEach((N,O)=>{for(let V=0;V<3;V++)S[O*3+V]+=i.lid[N*3+V]*e}),T(S,p,Li(S,i.lash),m,N=>N);let A=Ny(n);for(let N=0;N<p;N++)x[(m+N)*3]=1,y[(m+N)*2]=(b%s+.02+A[N*2]*.94)/s,y[(m+N)*2+1]=1-(Math.floor(b/s)+(128-A[N*2+1]*112)/384)/o;let P=new ui;return P.setAttribute("position",new Kt(E,3)),P.setAttribute("normal",new Kt(M,4,!0)),P.setAttribute("uv",new Kt(y,2)),P.setAttribute("lash",new Kt(x,3)),P.setIndex(ha(i.lash.map(N=>N+m),ha(f))),P}function Ny(n){let t=an();if(t.lashUV)return t.lashUV;let e=n.lash.length/3,i=new Float32Array(e*2);for(let r=0;r<e;r++){let[s,o,a]=n.lash.subarray(r*3,r*3+3),{at:l,r:c}=n.eye[s>0?0:1];i[r*2]=yr((s-l.x)/(c*2.5)+.5,0,1),i[r*2+1]=yr((Math.hypot(s-l.x,o-l.y,a-l.z)/c-1.06)/.5,0,1)}return t.lashUV=i}var o0=new qi(1,24,16).rotateX(Math.PI/2);function Oy(n,t,[e,i]){let r=an(),s=r.id.head,o=t.q[s],a=ce(n.joints,s),l=o0.attributes.position,c=l.count,h=new Float32Array(c*6),u=new Float32Array(c*6),f=new Float32Array(c*6),d=ie(),g=o.clone().multiply(new Ae().setFromEuler(new nn(i,e,0)));n.eye.forEach(({at:p,r:E},M)=>{let y=p.clone().sub(a).applyQuaternion(o).add(t.p[s]);for(let x=0;x<c;x++){let _=(M*c+x)*3;d.fromBufferAttribute(l,x).toArray(f,_),d.applyQuaternion(g).toArray(u,_),d.multiplyScalar(E*.985).add(y).toArray(h,_)}});let v=new ui,m=Array.from(o0.index.array);return v.setAttribute("position",new Kt(h,3)),v.setAttribute("normal",new Kt(u,3)),v.setAttribute("ball",new Kt(f,3)),v.setIndex([...m,...m.map(p=>p+c)]),v}var ca=(n,t=1)=>new Wt(n).multiplyScalar(t).toArray();function u0({skin:n,hair:t}){let e=new Ye;e.visible=!1;for(let i of Object.values(oa(n,t)))i.userData.sketch&&e.add(new Si(new ui,i,1));return jr(e)}function*f0(){for(let n of[0,1])yield*t0(su(n)),yield}function*d0(n,t,e,i,r=2){let s=t.id%Di.length,o={...Di[s],...t},a={...l0[o.pose??"stand"],...t},l=a0[o.wear],c=su(s),h=o.size??1,u=$d(c,a,h),f=oa(i.skin,i.hair),d=new Ye;yield;let g=a.head?.[0]??0,v=yr(a.eyes?.[1]??g*.45+.02,-.3,.5),m=yr(a.eyes?.[0]??0,-.5,.5),p=yr(.1+v*.95,0,.75),E=l.kind==="coverall"?"rolled":l.sleeves==="short"?"short":"tunic",M=Iy(c,E),y=Ry(),x=yield*gc(E,c,u,r);y.add(x,M.top),y.add(yield*gc("trousers",c,u,r),M.legs),y.add(yield*gc("boot",c,u,r),M.boot);for(let G of e0(c,u))y.add(G,M.sole);let _=(G,H)=>{for(let[C,F]of Object.entries(H))G.setAttribute(C,new An(new Float32Array(F),F.length));let D=Array.from({length:8},(C,F)=>e?.[F]??-1);return G.setAttribute("lampA",new An(new Float32Array(D.slice(0,4)),4)),G.setAttribute("lampB",new An(new Float32Array(D.slice(4)),4)),G},w=n.clone().scale(ie(h,h,h)),T=(G,H,D,C)=>{let F=new Si(G,H,1);return F.userData.rough=C,F.setMatrixAt(0,w),D&&F.layers.enable(D),d.add(F),F},S=((s*7919+n.elements[12]*31)%1+1)%1;T(_(y.build(),{tintA:ca(l.top,.94+S*.1),tintB:ca(l.legs),badge:[n0(o.wear),o.rank??0,l.kind==="coverall"?1:0,S]}),f.cloth,di,y.rough()),yield;let{g:b,beard:A}=Ly(c,u,s,l,p,r);T(_(b,{tintB:ca(uu[o.tone],.8)}),f.skin,di),yield;let P=ie(...By[c.hair]??[0,-1,0]).applyQuaternion(u.q[an().id.head]),N={tintA:ca(uu[o.tone]),flow:P.toArray()};T(_(Fy(c,u,p),N),f.hair,fc);let O=([G,H])=>T(_(G,N),f.hair,0,H);if(A&&O(A),fu(c)){let{inner:G,curls:H}=Uy(c,u,r);O(H);let{layers:D}=T(G,f.skin);D.set(di),D.enable(Ko)}T(_(Oy(c,u,[m,v-p*.1]),{tintA:ca(Py[o.eye??"brown"])}),f.eyes);let V=new Ki;V.frame=w,Vy(V,c,u,o,a),E==="rolled"&&zy(V,c,x);for(let G of V.parts)G.lamps=e;return jr(d),V.parts.length&&d.add(gr(V.parts)),d}var By={short04:[0,-.35,-1],ponytail01:[0,.1,-1],short01:[0,-.6,-.8]};function zy(n,t,{rest:e,cloth:i,normal:r,n:s}){let{belt:o}=xr(t),a=(h,u,f,d)=>{let g=9,v=0;for(let y=0;y<s;y++){let x=Math.hypot(e[y*3]-h,e[y*3+1]-o-u,e[y*3+2]-f);x<g&&([g,v]=[x,y])}let m=ce(r,v),p=ie(0,1,0).cross(m).normalize(),E=new te().makeBasis(p,ie().crossVectors(m,p),m),M=ce(i,v);n.at(M.x,M.y,M.z,new Ae().setFromRotationMatrix(E),d)},l=2759186,c=13081163;a(0,.022,.2,()=>{n.slab(0,0,.003,.05,.04,.007,c,0,"metal"),n.slab(0,0,.006,.032,.024,.005,l,0,"hide"),n.slab(.004,0,.009,.034,.004,.003,c,0,"metal")}),a(-.17,.02,.05,()=>{n.box(0,-.035,.016,.082,.1,.036,l,0,"hide"),n.slab(0,-.008,.036,.086,.05,.006,l,0,"hide"),n.rod(0,-.022,.04,.006,.006,c,[Math.PI/2,0,0],"metal"),n.rod(.026,.026,.016,.006,.05,12042436,0,"metal"),n.rod(.006,.022,.016,.005,.045,10234400,0,"plastic")}),a(.17,.02,.05,()=>{n.slab(0,-.005,.008,.034,.05,.012,l,0,"hide"),n.rod(0,-.055,.02,.013,.13,9410974,0,"metal"),n.rod(0,.016,.02,.0165,.03,2238251,0,"rubber")})}function Vy(n,t,e,i,r){let s=an().id.head,o=e.q[s],a=ce(t.joints,s).applyQuaternion(o).negate().add(e.p[s]);if(e.palms.forEach((l,c)=>r.hold?.[c]&&n.at(l.x,l.y,l.z,0,()=>r0[r.hold[c]](n,c?1:-1))),r.both){let l=e.palms[0].clone().add(e.palms[1]).multiplyScalar(.5);n.at(l.x,l.y,l.z,0,()=>s0[r.both](n))}n.at(a.x,a.y,a.z,o,()=>{let[l,c]=t.eye.map(h=>h.at);if(i.glasses){let h=l.z+.0205,u=1315087;for(let f of[l,c]){let d=Math.sign(f.x);n.put("ring",u,f.x*1.03,f.y-.003,h,.0235,.0205,.012,[0,d*.09,0],"gloss"),n.rod(f.x*1.03,f.y-.003,h,.022,.0012,14543086,[Math.PI/2,0,0],"glass"),n.bar([f.x+d*.0245,f.y+.004,h-.003],[d*.076,f.y+.003,h-.105],.0016,u,"rod","gloss")}n.bar([c.x*.32,l.y+.003,h+.002],[l.x*.32,l.y+.003,h+.002],.0015,u,"rod","gloss")}if(r.earpiece){let h=l.x+.047,u=l.y-.012,f=l.z-.094,d=Math.PI/2;n.rod(h,u,f,.011,.018,1711135,[0,0,d],"plastic"),n.rod(h+.012,u,f,.008,.014,12896976,[0,0,d],"metal"),n.rod(h+.024,u,f,.0055,.014,14067290,[0,0,d],"metal")}})}var Ui=512,br=256,Js=6,es=2048,qe="#87e8ea",Mr="#ffe7b2",pn="#ffba54",jn="#fb6447",Qn="#f2faf0",Fi="#8fe886",Gy="#6ea5f1",ns="#365966",du;function Hy(){let n=document.createElement("canvas");n.width=n.height=es;let t=n.getContext("2d"),e=new Map,i=(x,_,w,T,S)=>{t.fillStyle=S,t.fillRect(x,_,w,T)};function r(x,_,w,T,S=Mr,b="left"){t.font=`bold ${T}px 'Courier New', monospace`,t.fillStyle=S,t.textAlign=b,t.textBaseline="middle",t.fillText(x,_,w)}let s=(x,_=qe,w=2)=>{t.beginPath();for(let[T,S]of x)t.lineTo(T,S);t.strokeStyle=_,t.lineWidth=w,t.stroke()};function o(x,_,w,T,S,b=2,A=!1,P=0){t.beginPath(),t.ellipse(x,_,w,T,P,0,Math.PI*2),A?(t.fillStyle=S,t.fill()):(t.strokeStyle=S,t.lineWidth=b,t.stroke())}let a=(x,_,w,T=Mr)=>o(x,_,w,w,T,1,!0);function l(x,_){t.beginPath();for(let[w,T]of x)t.lineTo(w,T);t.closePath(),t.fillStyle=_,t.fill()}let c=0;function h(x,_,w="#081620"){let T=c++;if(T>=32)throw Error("No more display slots");let S=T%4*Ui,b=Math.floor(T/4)*br;e.set(x,[(S+Js)/es,1-(b+br-Js)/es,(S+Ui-Js)/es,1-(b+Js)/es]),t.save(),t.translate(S,b),t.beginPath(),t.rect(0,0,Ui,br),t.clip(),w&&i(0,0,Ui,br,w),_(),t.restore()}let u=1701,f=()=>(u=u*16807%2147483647)/2147483647;function d(x=135){for(let _=0;_<x;_++){let w=f()*Ui,T=f()*br;a(w,T,1+f()**4*3,_%7?Qn:pn),_%14||(i(w-.6,T-10,1,20,qe),i(w-10,T-.6,20,1,qe))}}function g(x=28){for(let _=0;_<Ui;_+=x)i(_,0,1,br,ns);for(let _=0;_<br;_+=x)i(0,_,Ui,1,ns)}let v=(x,_)=>{i(0,0,Ui,42,"#10232c"),i(14,12,5,23,jn),r(x,28,24,20),r(_,492,24,19,qe,"right")},m=(x,_,w)=>{for(let T=0;T<w;T++)i(x,_+T*16,92,7,"#263a46"),i(x,_+T*16,13+f()*74,7,[Fi,pn,qe,jn][T%4]),i(x-16,_+T*16,7,7,Qn)};function p(x,_,w){t.save(),t.translate(x,_),t.rotate(-.32),o(0,0,w*1.63,w*.25,pn,3),o(0,0,w*1.45,w*.195,qe,2);let T=t.createRadialGradient(-w*.49,-w*.52,.1*w,0,0,w*1.05);T.addColorStop(0,"#ffe9b7"),T.addColorStop(.43,"#dca36a"),T.addColorStop(.85,"#a34e47"),T.addColorStop(1,"#3e2735"),a(0,0,w,T),t.save(),t.clip();for(let S=0;S<18;S++)i(-w,(S/9-1)*w,w*2,f()*9,S%3?"#f6d3a442":"#78364070");t.restore(),t.beginPath(),t.ellipse(0,0,w*1.63,w*.25,0,0,Math.PI),t.strokeStyle=Mr,t.lineWidth=4,t.stroke(),t.restore()}h("saturn",()=>{d(),p(254,120,102),a(444,55,14,qe),a(99,193,8,Qn),r("ORBIT   \u2022   04",22,28,17,qe),r("1.08 AU",482,224,19,Qn,"right")},"#0b1120"),h("course",()=>{g(40),d(60);for(let x=1;x<=4;x++)o(237,142,47*x,19*x,ns,2,!1,-.3);a(236,140,19,Mr),a(95,138,9,Gy),a(367,151,13,pn),a(119,199,8,jn),s([[34,201],[94,164],[191,167],[280,102],[395,76],[476,91]],qe,4);for(let[x,_]of[[94,164],[191,167],[280,102],[395,76]])o(x,_,7,7,Qn,3);v("ASTROGATION","074  \u2022  12"),r("P-7",377,183,17,Qn)}),h("target",()=>{g(26);for(let x=1;x<=4;x++)o(196,139,x*24,x*24,qe);for(let x=0;x<48;x++){let _=x*Math.PI/24;s([98,x%4?92:85].map(w=>[196+w*Math.cos(_),139+w*Math.sin(_)]),Qn,2)}s([[196,140],[286,103],[292,130],[196,140]],Fi,3);for(let x=0;x<6;x++)a(130+f()*130,85+f()*110,5,x%3?pn:jn);i(191,135,10,10,Qn),m(375,75,8),v("SENSORS","RANGE  020"),r("M  3.4",352,222,19,pn)}),h("ship",()=>{g(32),v("SYSTEMS   /   01","NCC-1701");let x=[[36,107],[64,102],[108,91],[116,85],[123,85],[129,76],[149,76],[155,85],[171,87],[179,93],[245,104],[245,118],[204,122],[188,130],[204,154],[299,157],[324,106],[247,101],[239,89],[239,71],[251,61],[460,62],[477,73],[477,94],[456,105],[363,106],[332,160],[383,175],[375,188],[308,197],[148,210],[126,195],[128,162],[155,154],[131,136],[103,136],[36,118],[36,107]];l(x,"#153845"),s(x,qe,3),s([[34,112],[229,112],[245,108]],pn,3),s([[247,82],[471,82]],jn,3),s([[137,183],[371,183]],Mr,3);for(let _=0;_<8;_++)i(153+_*20,164,3,28,ns);s([[236,181],[279,216],[362,216]],Fi),r("DRIVE",376,218,19,Fi)});for(let[x,_,w,T]of[["signal","SUBSPACE","CH  4",1],["reactor","MATTER  \u2022  ANTIMATTER","SYNC",2],["scan","SPECTRUM","B 26",3]])h(x,()=>{g(21),v(_,w);for(let S=0;S<3;S++){let b=77+S*61;if(T===3)for(let A=0;A<48;A++){let P=5+f()*Math.abs(Math.sin(A*.14+S))*44;i(20+A*7,b+17-P,4,P,[qe,pn,Fi][S])}else s(Array.from({length:170},(A,P)=>[21+P*2,b+Math.sin(P*.16*(S+1)*T)*Math.cos(P*.043+T)*25]),[qe,pn,Fi][S],3);r(["70.21","14.95","72.90"][S],480,b,24,S===1?jn:Qn,"right")}});h("bio",()=>{v("BIO  \u2022  MONITOR","BED   02");for(let x=0;x<5;x++){let _=21+x*98;i(_,56,73,130,"#132b33");for(let T=0;T<11;T++)i(_+4,61+T*11,T%5?15:25,2,Mr);i(_+33,60,6,117,ns);let w=[117,80,134,111,92][x];i(_+24,w,31,12,[jn,qe,Fi,pn,jn][x]),r(["TEMP","RESP","PULSE","B.P.","O2"][x],_+37,202,16,Mr,"center"),r(["36.7","14","72","118","98"][x],_+37,229,21,qe,"center")}}),h("ecg",()=>{g(24),v("LIFE  SIGNS","72   BPM");for(let x=0;x<2;x++)s(Array.from({length:230},(_,w)=>{let T=(w+12*x)%56;return[21+w*2,92+94*x+(T===22?-39:T===24?21:T===19?7:Math.sin(w*.13)*2-12*Math.exp(-(((T-33)/5)**2)))]}),x?qe:Fi,4)}),h("lock",()=>{g(30),v("TRANSPORTER","LOCK");for(let x=0;x<2;x++)for(let _=0;_<3;_++){let w=107+_*147,T=95+x*95;for(let S=0;S<3;S++)o(w,T,15+S*10,15+S*10,S===1?pn:qe,2);r(String(_+3*x+1),w,T,24,Qn,"center")}}),h("bay",()=>{g(32),v("FLIGHT  CONTROL","BAY 1");for(let x=0;x<6;x++)s([[160-28*x,70+x*30],[335+28*x,70+x*30]],ns);for(let x of[50,125,380,455])s([[x,227],[247+(x-247)*.31,73]],Mr,2);[87,130,173,216].forEach(x=>i(246,x,6,16,pn)),s([[170,145],[218,145],[231,130],[267,130],[278,145],[328,145]],qe,5),r("07",446,86,27,Fi)}),h("sky",()=>{d(320),p(462,274,130),r("\u03B5  ERIDANI",30,220,21,qe)},"#0c1023"),h("piano",()=>{for(let x=0;x<3;x++)for(let _=0;_<14;_++){let w=20+_*34,T=22+x*75;i(w,T,27,40,[qe,jn,pn,Qn,Fi,"#213a49"][(x*9+Math.floor(_/2)+((_+x)%7?0:3))%6]),i(w,T+47,21,5,ns)}},"#10161c"),h("patch",()=>{for(let x=0;x<7;x++)for(let _=0;_<15;_++){let w=26+32*_,T=26+34*x;o(w,T,10,10,"#687787",2),a(w,T,5,(x*23+_*3)%13===1?jn:f()>.83?pn:"#0b1922")}},"#192732"),h("vents",()=>{for(let x=0;x<16;x++)i(9,11+x*15,494,10,"#102130"),i(9,11+x*15,494,2,"#9cabaf");for(let x=1;x<5;x++)i(99*x+2,4,5,246,"#6c7e86")},"#4a5560"),h("stripes",()=>{for(let x=-3;x<7;x++)l([[x*90,0],[x*90+44,0],[x*90+190,256],[x*90+146,256]],"#eda844")},"#29292b"),h("grid",()=>{for(let x=-10;x<21;x++)for(let _ of[-1,1])s([[x*52,0],[x*52+256*_,256]],"#ffe6b1",4)},"#b4602c"),h("coils",()=>{for(let x=0;x<34;x++){let _=x*16;i(_,0,9,256,"#f07745"),i(_+1,0,3,256,"#ffe79e")}for(let x=1;x<6;x++)i(0,44*x,512,3,"#743c33")},"#551e25"),h("chess",()=>{for(let x=0;x<4;x++)for(let _=0;_<4;_++)i(6+x*125,6+_*61,125,61,(x+_)%2?"#407486":"#d3daba")}),h("carpet",()=>{for(let x=0;x<64;x++)i(0,x*4,512,2,"#172c38");for(let x=0;x<5e3;x++)i(f()*Ui,f()*br,2,2,"#ddd3ba22")},"#213641"),[["BRIDGE","TURBOLIFT","SCIENCE","COMMUNICATIONS"],["TRANSPORTER","SICKBAY","BRIEFING ROOM","CREW QUARTERS"],["RECREATION","LABORATORY","ENVIRONMENTAL","DATA PROCESSING"],["ENGINEERING","FLIGHT DECK","SERVICE  07","CARGO  02"],["01  /  HELM","02  /  NAVIGATION","POWER CONTROL","MEDICAL STORES"],["GALILEO","COLUMBUS","NCC-1701 / 7","NCC-1701 / 1"],["SURVEY  04","LIFT  A","ACCESS  12","AUXILIARY"],["07","01","NCC-1701 / 2","1701"],["MATTER STREAM","TRANSPORTER  2","LIFE SUPPORT","HYDROPONICS"],["PORT","STARBOARD","MONITOR","STANDBY"]].forEach((x,_)=>h("plate"+_,()=>x.forEach((w,T)=>{let S=64*T;i(0,S,Ui,64,_===7?"#d3cec0":"#101b24"),_!==7&&(i(18,S+14,7,36,_%2?jn:pn),i(487,S+14,7,36,_%2?jn:pn)),r(w,256,S+34,_===7&&w.length<5?52:39,_===7?"#142231":Qn,"center");let[b,,A,P]=e.get("plate"+_);e.set(w,[b,P-(S+54-Js)/es,A,P-(S+10-Js)/es])})));let M=new Wi(n);M.colorSpace=ke,M.anisotropy=8;let y=$n(new Zn({map:M}),{LAMPS:""},{vertexHead:`attribute float glow; varying float vGlow;
`,vertex:`vGlow = glow;
`,fragmentHead:`varying float vGlow;
`,fragment:`
        totalEmissiveRadiance += diffuseColor.rgb * vGlow;
        diffuseColor.rgb *= 1.0 - 0.9 * min(vGlow, 1.0);
        roughnessFactor = vGlow > 0.0 ? 0.14 : 0.62;
      `});return{index:e,mat:y}}var ky={piano:1.2,patch:.75,coils:.8,...Object.fromEntries(["saturn","course","target","ship","signal","reactor","scan"].concat(["bio","ecg","lock","bay","sky"]).map(n=>[n,1.1]))};function p0(n){du??(du=Hy());let t=n.length*4,e=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*2),s=new Float32Array(t),o=new Float32Array(t*4),a=new Float32Array(t*4),l=[],c=new z,h=new z;n.forEach(({name:f,m:d,lamps:g},v)=>{let m=du.index.get(f);if(!m)throw Error("Unknown instrument: "+f);let[p,E,M,y]=m;h.setFromMatrixColumn(d,2).normalize(),[[-.5,-.5,p,E],[.5,-.5,M,E],[.5,.5,M,y],[-.5,.5,p,y]].forEach(([_,w,T,S],b)=>{let A=v*4+b;c.set(_,w,0).applyMatrix4(d).toArray(e,A*3),h.toArray(i,A*3),r.set([T,S],A*2),s[A]=ky[f]??0;for(let P=0;P<4;P++)o[A*4+P]=g?.[P]??-1,a[A*4+P]=g?.[P+4]??-1});let x=v*4;l.push(x,x+1,x+2,x,x+2,x+3)});let u=new fe;for(let[f,d,g]of[["position",e,3],["normal",i,3],["uv",r,2],["glow",s,1],["lampA",o,4],["lampB",a,4]])u.setAttribute(f,new Kt(d,g));return u.setIndex(l),new Re(u,du.mat)}var _c,m0,vc=class extends Ki{constructor(){super(...arguments);Lu(this,_c);vi(this,"views",new Map);vi(this,"actors",[]);vi(this,"labels",[]);vi(this,"crowd",[]);vi(this,"lamps",[])}mark(e,i,r,s){this.views.set(e,{xyz:ie(...i).applyMatrix4(this.frame).toArray(),dir:ie(...r).transformDirection(this.frame).toArray(),width:s})}print(e,i,r,s,o,a,l=0){this.at(i,r,s,l,()=>{this.labels.push({name:e,m:this.frame.clone().scale(ie(o,a,1)),lamps:null})})}lamp(e,i,r,s,o,a,l,c=[0,-1,0]){let h=ie(...c).normalize(),u=Math.abs(h.x)>.9?ie(0,0,1):ie(1,0,0);u.addScaledVector(h,-u.dot(h)).normalize();let f=ie().crossVectors(h,u),d=new ee().setFromMatrix4(this.frame);this.lamps.push({at:ie(e,i,r).applyMatrix4(this.frame),u:u.multiplyScalar(s/2).applyMatrix3(d),v:f.multiplyScalar(o/2).applyMatrix3(d),aim:h.applyMatrix3(d).normalize(),area:s*o,power:new Wt(a).multiplyScalar(l),glare:l})}glow(e,i,r,s,o,a,l,c="slab",h=0,u=0){let f=Math.min(s,o,a),d=s*o*a/f,g=d>.045&&f<.2&&c==="slab",v=super.glow(e,i,r,s,o,a,l,c,h,u||(g?4.4:1.5));return g&&(v.casts=!1,this.at(e,i,r,h,()=>{let m=(u||4.4)*2.2;f===o?this.lamp(0,0,0,s,a,l,m,[0,i>1.25?-1:1,0]):f===a?this.lamp(0,0,0,s,o,l,m,[0,0,1]):this.lamp(0,0,0,a,o,l,m,[e>0?-1:1,0,0])})),v}room(e){let i=[this.lamps.length,this.parts.length,this.labels.length,this.actors.length,this.crowd.length];e();let r=this.lamps.slice(i[0]).map((l,c)=>[i[0]+c,l]),s=ie(),o=ie(),a=(l,c)=>{let h=r.map(([u,f])=>{o.copy(f.at).sub(l);let d=Math.max(.05,o.length()-c),g=Math.max(.1,-o.normalize().dot(f.aim));return[u,f.glare*f.area*g/(d*d+f.area)]}).sort((u,f)=>f[1]-u[1]);return h.slice(0,8).filter(([,u])=>u>.012&&u>h[0][1]*.03).map(([u])=>u)};for(let l of[...this.parts.slice(i[1]),...this.crowd.slice(i[4])])l.lamps=a(s.setFromMatrixPosition(l.m),l.size*.4);for(let l of this.labels.slice(i[2]))l.lamps=a(s.setFromMatrixPosition(l.m),.3);for(let l of this.actors.slice(i[3]))l.lamps=a(s.set(0,1.2,0).applyMatrix4(l.matrix),.3)}person(e,i,r,s,o=0,a={}){let l=a.id??(this.actors.length*7+3)%Di.length;this.at(e,i,r,o,()=>{let c={...a,id:l,wear:s};this.actors.push({matrix:this.frame.clone(),options:c});let h=new Ki;h.frame=this.frame,c0(h,c),this.crowd.push(...h.parts)})}assemble(){Du(this,_c,m0).call(this);let e=new Ye,i=ie(),r=pc(this.parts,[12,9,12]),s=gr([...this.parts.filter(m=>m.size>=.19&&m.side==="solid"&&m.shape!=="panel"&&m.shape!=="pad"),...this.crowd],!0);e.add(s,r),this.labels.length&&e.add(p0(this.labels)),jr(e);let o=gr(this.crowd,!0),a=new Ye;r.add(o,a);let l=this.actors.map(m=>{let p=ie(0,.95,0).applyMatrix4(m.matrix);return{...m,at:p,ball:new Mi(p,1.15),detail:0,body:null}});e.userData.crew=l.length,e.userData.surfaces=this.labels.length,e.name="Occupied decks";let c=new Br,h=new te,u=null,f=[],d=null,g=null,v=m=>{a.remove(m.body),m.body.traverse(p=>{p.geometry?.dispose(),p.dispose?.()}),m.body=null,m.detail=0};return{root:e,recruit(m){u=m,g=f0(),a.add(u0(m))},get waiting(){return f.length+(d?1:0)},idle(){return!!g&&!g.next().done},update(m,p){let E=m>=19,M=r.visible!==E||s.visible===E;if(r.visible=E,s.visible=!E,f=[],!E||!u)return d=null,o.visible=m<60||!u,M;p.updateMatrixWorld(),c.setFromProjectionMatrix(h.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));let y=m>430?2:1,x=l.filter(T=>c.intersectsSphere(T.ball));for(let T of x)i.copy(T.at).project(p),T.far=Math.hypot(i.x,i.y),T.want=y;d&&!(x.includes(d.a)&&d.want===y)&&(d=null),f=x.filter(T=>T.detail<y&&T!==d?.a).sort((T,S)=>T.far-S.far);let _=m<60&&this.waiting>0;M||(M=o.visible!==_),o.visible=_,a.visible=!_;let w=l.filter(T=>T.body&&!x.includes(T));for(;w.length>24;)v(w.shift());return M},work(m){let p=performance.now(),E=!1;for(;this.waiting&&performance.now()-p<m;){if(!d){let w=f.shift();d={a:w,want:w.want,steps:d0(w.matrix,w.options,w.lamps,u,w.want)}}let{a:M,want:y,steps:x}=d,_=x.next();_.done&&(d=null,M.body&&v(M),M.body=_.value,M.detail=y,a.add(M.body),E=!0)}return!this.waiting&&o.visible&&(o.visible=!1,a.visible=E=!0),E&&a.visible}}}};_c=new WeakSet,m0=function(){let e=Math.max(1,this.lamps.length),i=new Float32Array(e*16);this.lamps.forEach(({at:s,u:o,v:a,power:l},c)=>{s.toArray(i,c*16),o.toArray(i,c*16+4),a.toArray(i,c*16+8),l.toArray(i,c*16+12)});let r=new Rs(i,4,e,En,vn);r.needsUpdate=!0,Oe.uLamps.value=r};var Ie=Math.PI,Xt=Ie/2,_e=14736070,ne=12173761,Nt=7306633,$t=11121851,Jt=2503228,Bt=1448222,Pe=724240,mi=9063469,xe=11020834,ln=7938333,ti=14246447,ye=12618292,is=2841699,ae=16772553,cn=7986936,js=8905135;for(let[n,t]of[[mi,"wood"],[Nt,"steel"],[$t,"steel"],[Bt,"plastic"],[Pe,"plastic"]])eu.set(n,t);var pu=[16738885,15975786,16773083,8375792,5625528],g0=n=>{let t=Math.sin(n*12.9898)*43758.5453;return t-Math.floor(t)},mu=(n,t)=>Math.sin(n*9.1+t*3.7)*.5+Math.sin(n*4.3-t*11.9+1.7)*.3+Math.sin(n*23.7+t*17.1)*.2,Ni=(n,t,e)=>{let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)};_n("pillow",()=>Jo(40,24,(n,t)=>{let e=n*Math.PI*2,i=(t-.5)*Math.PI,r=(l,c)=>Math.sign(l)*Math.abs(l)**c,s=r(Math.cos(i),.5)*r(Math.cos(e),.45),o=r(Math.cos(i),.5)*r(Math.sin(e),.45),a=Math.sin(i)*(1-.72*(s*o)**2)-.3*Math.exp(-(s*s+o*o)*5)*(i>0?1:0);return[s*.5,a*.5+.03*mu(s,o),o*.5]},!0));function gu(n,t,e,i,r,s,o,a,l){_n(t,()=>Jo(64,34,(c,h)=>{let u=h*(o+a),f=.045,d=Math.max(0,u-o),g=Ni(u,o-f,o+f),v=(.5-c)*s,m=Math.sin(v*17+2.2*Math.sin(v*5.1))*d*.11;return[v*(1+d*.05),.012*mu(v*.9,u)*(1-g)-(u>o-f?Math.max(0,u-o+f*.4):0),Math.min(u,o+f*.3)-o/2+m+d*.05]})),n.form(t,e,i,r,l,0,"cloth")}_n("sheet",()=>Jo(72,48,(n,t)=>{let e=n*1.02,i=(.5-t)*.93,r=.3-.022*Ni(e,.05,.42)-.034*Ni(e,.45,.7)+.155*Ni(e,.68,.82),s=Math.max((1-Ni(e,.2,.45))*Math.exp(-((i/.262)**6)),Math.exp(-(((i-.105)/.118)**4)),Math.exp(-(((i+.105)/.118)**4))),o=.8-.32*Ni(e,.25,.7),a=Math.max(s,o*Math.exp(-((i/.15)**4))),l=1-Ni(e,.87,.98),c=Ni(Math.abs(i),.4,.465);return[e,r*a*l+.012+.007*mu(e*1.6,i*2)*(1-c)+.012*Math.sin(e*15+i*6)*Ni(a,.02,.2)*(1-Ni(a,.5,.8))-.12*c,i+.012*Math.sin(e*21)*c]}));function yc(n,t,e,i,r,s,o,a,l=15525850){n.form("pillow",t,e,i,l,a,"cloth",[r,s,o])}function Ge(n,t,e,i,r,s,o,a=0){n.at(e,i,r,[a,0,0],()=>{n.box(0,0,-.004,s+.09,o+.09,.072,Bt),n.slab(0,0,.034,s+.022,o+.022,.006,Pe,0,"gloss");for(let l of[-1,1])n.box(l*(s/2+.026),0,.044,.03,o+.082,.026,Bt),n.box(0,l*(o/2+.026),.044,s+.03,.03,.026,Bt);n.print(t,0,0,.0385,s,o),n.glow(s/2-.03,-o/2-.026,.0575,.012,.005,.003,js),s*o>.09&&n.lamp(0,0,.06,s,o,7321284,.42,[0,0,1])})}function Oi(n,t,e,i,r,s=.84,o=.125){n.box(e,i,r-.004,s+.034,o+.024,.02,Nt),n.print(t,e,i,r+.0068,s,o);for(let a of[-1,1])n.rod(e+a*(s/2+.009),i,r+.007,.0045,.004,$t,[Xt,0,0])}var ua=n=>t=>{let e=n.findIndex(([l])=>l>=t);if(e<1)return n[e?n.length-1:0][1];let[i,r]=n[e-1],[s,o]=n[e],a=(t-i)/(s-i);return r+(o-r)*a*a*(3-2*a)};_n("chair-shell",()=>qs({profile:[[.408,.262],[.398,.16],[.388,0],[.392,-.14],[.436,-.232],[.545,-.272],[.72,-.302],[.925,-.352]],width:ua([[0,.45],[.18,.51],[.45,.5],[.62,.47],[.9,.49],[1,.44]]),thick:()=>.021,dish:ua([[0,0],[.25,.03],[.5,.075],[.75,.085],[1,.045]]),end:.05,steps:46}));_n("chair-seat",()=>qs({profile:[[.434,.246],[.432,.1],[.426,-.05],[.438,-.182]],width:ua([[0,.41],[.3,.452],[1,.42]]),thick:()=>.052,dish:()=>.018,soft:.6,end:.16,rise:.008}));_n("chair-back",()=>qs({profile:[[.53,-.236],[.7,-.266],[.895,-.316]],width:ua([[0,.38],[.3,.41],[1,.42]]),thick:()=>.044,dish:()=>.058,soft:.6,end:.15,rise:.01}));_n("chair-foot",()=>zd([[.262,0],[.264,.006],[.25,.014],[.17,.026],[.082,.05],[.047,.1],[.036,.19],[.041,.29],[.07,.35],[.13,.378],[.15,.384]]));_n("command-back",()=>qs({profile:[[.5,-.2],[.72,-.226],[.98,-.29]],width:ua([[0,.5],[.7,.52],[1,.46]]),thick:n=>.084+.017*Math.abs(Math.cos(n*Math.PI*5)),dish:()=>.03,soft:.42,end:.07,steps:90}));_n("command-seat",()=>qs({profile:[[.446,.26],[.442,.05],[.436,-.2]],width:()=>.52,thick:()=>.12,dish:()=>.008,soft:.42,end:.1,rise:.012}));function zn(n,t,e,i,r=0,s=!1){n.at(t,e,i,r,()=>{if(!s){n.form("chair-foot",0,0,0,$t,0,"metal"),n.rod(0,.386,-.01,.12,.02,Bt),n.form("chair-shell",0,0,0,_e,0,"ceramic"),n.form("chair-seat",0,0,0,11547940,0,"cloth"),n.form("chair-back",0,0,0,11547940,0,"cloth");return}let o=2434090;n.rod(0,.018,0,.3,.036,Bt),n.rod(0,.044,0,.21,.02,$t,0,"metal"),n.rod(0,.2,0,.075,.3,Nt,0,"metal"),n.box(0,.356,-.01,.56,.05,.5,Bt),n.form("command-seat",0,0,0,o,0,"hide"),n.form("command-back",0,0,0,o,0,"hide"),n.at(0,.74,-.288,[-.17,0,0],()=>n.box(0,0,0,.5,.56,.036,Bt));for(let a of[-1,1]){n.box(a*.318,.47,-.045,.1,.3,.4,Bt),n.box(a*.318,.628,.035,.148,.128,.66,mi),n.box(a*.318,.7,.035,.154,.02,.668,Bt),n.pad(a*.318,.722,-.105,.138,.044,.37,o),n.box(a*.318,.718,.222,.142,.022,.272,Pe,[.05,0,0],"gloss");for(let l=0;l<4;l++)for(let c=0;c<2;c++)n.glow(a*.318+(c-.5)*.062,.7345-l*.0032,.132+l*.058,.038,.012,.034,pu[(l+c+(a>0?2:0))%5],"box",[.05,0,0],.8+g0(l*3+c+a)*1.3);n.rod(a*.318,.632,.367,.012,.006,$t,[Xt,0,0])}})}function gi(n,t,e,i,r,s=.22,o=0,a=3){n.slab(t,e,i,r,.024,s,Pe);let l=Math.max(3,Math.floor(r/.053));for(let c=0;c<l;c++)for(let h=0;h<a;h++){let u=t+(c-(l-1)/2)*(r-.026)/l,f=i+(h-(a-1)/2)*(s-.025)/a,d=g0(c*7.3+h*31.7+o*5.1+r*90),g=(c+h+o)%7===0||d>.9,v=[u,e+.0175,f,(r-.045)/l*.74,.015,(s-.04)/a*.78];g?n.box(...v,4541264,0,"plastic"):n.glow(...v,pu[(Math.floor(c/3)+h+o)%pu.length],"box",0,.55+d*1.1)}}function Wy(n,t,e,i){n.box(t,e,i,.15,.27,.04,ne),n.slab(t,e+.045,i+.02,.112,.11,.006,Bt);for(let r=0;r<6;r++)n.slab(t,e+.003+r*.017,i+.0245,.094,.006,.004,Nt);n.rod(t-.034,e-.075,i+.022,.018,.012,xe,[Xt,0,0]);for(let r=0;r<2;r++)n.glow(t+.012+r*.034,e-.075,i+.022,.022,.022,.01,[ae,js][r],"box")}function Qs(n,t,e,i,r,s=xe,o=1.32){n.at(t,e,i,0,()=>{n.slab(0,1.1,.012,o+.22,2.2,.1,Bt);for(let a of[-1,1]){let l=a*(o*.25+.004),c=o/2-.012;n.box(l,1.066,.074,c,2.11,.036,s),n.box(l,1.62,.0925,c-.13,.82,.008,s),n.box(l,.66,.0925,c-.13,.82,.008,s),n.slab(l,.095,.0935,c-.03,.15,.004,$t,0,"metal"),n.slab(a*.005,1.066,.078,.007,2.11,.034,Pe,0,"rubber"),n.box(a*(o/2+.05),1.115,.082,.1,2.23,.112,ne),n.box(a*(o/2+.006),1.09,.112,.016,2.18,.03,Nt)}n.box(0,2.178,.082,o+.2,.1,.112,ne),n.glow(0,2.166,.139,o*.5,.018,.006,ae,"slab",0,3),n.box(0,.008,.15,o+.18,.016,.22,$t,0,"metal");for(let a=-3;a<=3;a++)n.slab(a*o*.14,.017,.15,.012,.004,.18,Jt);Oi(n,r,0,2.334,.073,Math.min(o*.89,1.17),.153),Wy(n,-o/2-.235,1.36,.068)})}function ei(n,t,e,i,r,s,o,a=ne,l=3){n.slab(t,e+s/2,i,r,s,o,Bt);for(let c=0;c<l;c++){let h=s/l,u=e+h*(c+.5),f=i+o/2,d=Math.min(.21,r*.42);n.box(t,u,f+.004,r-.018,h-.012,.032,a),n.slab(t,u+.12*h,f+.0205,d+.03,.046,.004,Bt),n.box(t,u+.12*h+.013,f+.03,d,.013,.022,$t,0,"metal"),h>.22&&n.slab(t-r*.31,u+.12*h,f+.021,Math.min(.12,r*.16),.036,.003,_e)}}function Vn(n,t,e,i,r=.76,s=.42,o=.53,a=Nt){n.at(t,e,i,0,()=>{let l=s*.72;n.box(0,l/2,0,r,l-.006,o,a),n.box(0,(s+l)/2,0,r,s-l-.006,o,a),n.slab(0,l,0,r-.016,.014,o-.016,Pe,0,"rubber");for(let c of[-1,1]){let h=c*r*.34;n.box(h,l/2,0,.05,l-.05,o+.018,a),n.box(h,(s+l)/2,0,.05,s-l-.02,o+.018,a),n.box(h,l-.02,o/2+.014,.046,.07,.016,$t,0,"metal"),n.box(h,l+.014,o/2+.018,.034,.016,.018,Jt);for(let u of[-1,1])for(let f of[.022,s-.022])n.box(c*(r/2-.018),f,u*(o/2-.018),.046,.05,.046,$t)}n.cable([[-.07,l*.62,o/2+.004],[-.062,l*.62,o/2+.028],[.062,l*.62,o/2+.028],[.07,l*.62,o/2+.004]],.008,Bt,8),n.slab(0,l*.3,o/2+.001,r*.26,s*.2,.004,_e),n.slab(0,l*.33,o/2+.0035,r*.2,.006,.002,Jt),n.slab(-r*.03,l*.25,o/2+.0035,r*.14,.005,.002,Jt)})}function x0(n,t,e,i,r,s,o){n.put("panel",o,t,e,i,r,s,1,0,"wall");let a=Math.max(1,Math.round(r/1.16)),l=r/a,c=e-s/2;for(let h=0;h<=a;h++){let u=t-r/2+h*l;h&&h<a&&n.slab(u,e,i+.001,.009,s,.005,Bt);for(let f of[.34,1.06,2.3])if(f<s&&h<a)for(let d of[.05,l-.05])n.rod(u+d,c+f,i+.002,.0062,.005,$t,[Xt,0,0])}n.slab(t,c+.99,i+.001,r,.008,.005,Bt)}function v0(n,t,e,i,r,s,o=ne){n.at(t,e,i,0,()=>{n.slab(0,.385,-.03,r,.76,.44,Jt);for(let l of[-1,1])n.box(r/2*l-l*.06,.366,.211,.085,.732,.63,o),n.box(r/2*l-l*.06,.03,.211,.11,.06,.65,Bt);n.box(0,.744,.226,r,.085,.78,o),n.box(0,.818,.183,r+.02,.068,.867,Bt),n.box(0,.836,.612,r+.024,.03,.02,$t,0,"metal"),n.slab(0,1.34,-.138,r,.882,.23,Bt);let a=(r-.06)/s.length;for(let l=0;l<s.length;l++){let c=(l-(s.length-1)/2)*a;Ge(n,s[l],c,1.435,-.013,a-.136,.51,-.055),n.print("piano",c,1.014,-.015,a-.114,.205),n.print("piano",c,.8525,.244,a-.114,.24,[-Xt,0,0]),gi(n,c,.862,.49,a-.126,.124,l,2),l&&n.slab(c-a/2,1.2,-.019,.008,.62,.012,Nt)}n.box(0,1.83,-.086,r+.025,.127,.373,o),n.glow(0,1.763,.06,r*.86,.012,.05,ae,"slab",0,3.4),n.lamp(0,1.755,.06,r*.86,.08,ae,6,[0,-1,.35])})}function y0(n,t){for(let i=-2;i<=2;i++){let r=i*4.67-1.31;n.at(r,0,-.91,0,()=>{n.slab(0,1.496,0,4.665,2.985,.17,7373453),n.put("panel",9807022,0,1.486,.094,4.581,2.937,1);for(let[s,o,a]of[[.129,.258,Jt],[.995,.128,ln],[2.821,.362,Jt]])n.slab(0,s,.144,4.646,o,.097,a);n.slab(-2.216,1.493,.274,.201,2.981,.516,_e),n.slab(-2.21,1.494,.558,.086,2.953,.059,xe),n.glow(0,2.665,.431,3.613,.064,.456,ae),n.open(()=>{n.slab(0,2.847,1.913,4.649,.209,3.599,Nt),n.slab(0,.008,1.863,4.643,.016,1.956,Jt)});for(let s of[-1,1])n.slab(0,.02,1.861+s*.923,4.648,.009,.043,ye);if(i===0||Math.abs(i)===2){Qs(n,.012,0,.26,i===0?"TURBOLIFT":"ACCESS  12",i===0?xe:3696239,1.626),Ge(n,t%2?"ship":"course",1.572,1.512,.165,.715,.441);for(let s=0;s<3;s++)n.glow(-1.536,1.318+s*.121,.147,.543,.067,.124,[ae,cn,ti][s])}else n.slab(.045,1.516,.195,2.749,1.557,.182,Jt),n.print(t%2?"signal":"ship",-.463,1.538,.293,1.544,1.064),n.print("patch",.804,1.521,.293,.918,1.174),n.print("vents",1.875,1.343,.223,.517,1.672),n.slab(.015,.883,.414,2.718,.131,.577,Bt),n.print("piano",.081,.954,.52,2.353,.248,[-Xt,0,0])})}let e=t%2?-5.97:1.91;n.person(e,.016,1.052,t%3?"support":"science",t%2?1.23:-1.342,{pose:t%3?"walk":"carry",both:t%3?void 0:"crate",head:[.035,t%2?-.297:.237]}),t===4&&(n.person(.648,.016,.737,"command",.186,{id:10,pose:"report"}),n.mark("passage",[.846,1.294,1.196],[-.101,.118,1],7.253))}function Xy(n){n.box(0,3.202,-5.1,9.586,6.317,.386,4858652),n.print("coils",0,3.195,-4.888,7.91,5.794);for(let t=-3;t<=3;t++){let e=t*1.03,i=-3.25;n.rod(e,3.2,i,.15,5.1,15886882,0,"lit").coat[1]=1.15,n.rod(e,3.2,i+.125,.045,5.1,16764815,0,"lit").coat[1]=3.2,n.rod(e,3.2,i,.3,5.1,16763296,0,"glass");for(let[r,s,o]of[[.52,.42,.26],[.7,.36,.14],[5.7,.36,.14],[5.88,.42,.26]])n.rod(e,r,i,s,o,11036735,0,"metal");for(let r of[1.72,3.2,4.68])n.rod(e,r,i,.335,.05,12154698,0,"metal"),n.rod(e,r,i,.35,.018,6109994,0,"metal");for(let r of[-1,1])n.rod(e+r*.36,3.2,i+.05,.016,5.1,$t,0,"metal")}n.lamp(0,1.4,-2.3,6.6,1.2,16747077,3.2,[0,.35,-1]),n.lamp(0,3.2,-2.02,6.8,5.3,16744250,2.3,[0,0,1]);for(let t of[-1,1]){n.box(t*4.026,3.218,-3.973,1.114,6.371,4.546,ln),n.box(t*3.697,3.146,-1.666,.358,6.284,.33,9385252),n.box(t*3.497,3.192,-1.479,.101,5.574,.161,ne);for(let e=0;e<9;e++)n.rod(t*3.697,.42+e*.68,-1.496,.022,.016,$t,[Xt,0,0]);n.slab(0,3.198+t*2.853,-2.486,7.466,.483,2.149,Jt),n.glow(0,3.202+t*2.634,-1.763,6.848,.05,.054,16756577)}n.box(0,.22,-3.2,7.3,.4,1.5,3810848);for(let t=-21;t<=21;t++)n.slab(t*.161,3.167,-2.109,.022,5.232,.05,1971476,0,"steel");for(let t=0;t<13;t++)n.slab(0,.598+t*.427,-2.07,6.911,.03,.03,1971476,0,"steel");n.box(0,6.028,-1.416,7.66,.568,.592,ln),Oi(n,"MATTER STREAM",0,6.031,-1.099,2.337,.317)}function qy(n){for(let t=-1;t<2;t++){let e=t*1.871;n.rod(e,3.15,-1.512,.766,6.152,is);for(let i of[-.62,-.2,.2,.62])for(let r=0;r<12;r++)n.rod(e+.768*Math.sin(i),.84+r*.44,-1.512+.768*Math.cos(i),.013,.012,$t,[Xt,0,-i,"ZXY"]);for(let i of[.197,.647,1.861,3,3.887,5.14,6.097])n.rod(e,i,-1.512,.811,.138,Nt,0,"metal"),n.rod(e,i+.081,-1.512,.802,.039,ye);for(let i of[.389,2.424,4.469,5.62])n.rod(e,i,-1.512,.774,.079,t?cn:ae,0,"lit");for(let i of[-1,1])n.rod(e+i*.587,3.142,-.976,.062,6.111,$t,0,"metal"),n.cable([[e+i*.43,5.999,-1.16],[e+i*.43,5.87,-.468],[e+i*.191,5.361,-.416],[e+i*.214,5.182,-1.119]],.051,ln);n.box(e,1.312,-.727,1.011,.863,.199,Nt),Ge(n,t<0?"scan":t?"reactor":"ship",e,1.474,-.602,.774,.319),n.print("piano",e,1.105,-.616,.786,.176)}}function Yy(n,t){for(let e=0;e<10;e++)n.bar([t-.355,.213+e*.321,.594],[t+.355,.213+e*.321,.594],.028,$t);for(let e of[-1,1]){n.rod(t+e*.379,2.14,.594,.045,4.27,ye);for(let i of[.233,1.745,3.111])n.bar([t+e*.372,i,.591],[t+e*.372,i,-.872],.033,Nt)}}function _0(n,t,e,i,r){for(let o of[.457,.907])n.bar([t,i+o,r],[e,i+o,r],.034,o>.5?xe:Nt);let s=Math.ceil((e-t)/1.27);for(let o=0;o<=s;o++){let a=t+(e-t)*o/s;n.rod(a,i+.453,r,.032,.914,$t),n.rod(a,i+.063,r,.056,.126,Jt)}}function Zy(n){n.box(0,.334,0,1.002,.667,.721,Nt),n.slab(0,.092,0,1.027,.137,.756,Bt),n.slab(0,.643,0,1.036,.065,.77,ye);for(let t of[-1,1]){n.rod(t*.324,.391,.376,.123,.111,$t,[Xt,0,0],"metal"),n.rod(t*.324,.391,.451,.092,.06,Jt,[Xt,0,0]),n.put("ring",xe,t*.324,.391,.49,.093,.093,.107);for(let e=0;e<3;e++)n.slab(t*.324,.391,.49,.016,.178,.019,xe,[0,0,e*Ie/3])}n.print("vents",0,.362,.367,.299,.297),n.rod(0,.806,0,.306,.238,Pe),n.rod(0,.935,0,.327,.044,ne),n.print("stripes",0,.746,.315,.531,.126),n.rod(0,.962,0,.236,.027,cn,0,"lit"),n.cable([[-.393,.561,-.211],[-.576,.192,-.101],[-.447,.034,.656],[.709,.048,.755],[.927,.053,.211],[.623,.219,-.279],[.42,.458,-.281]],.023,1974825,24)}function b0(n){n.mark("power",[0,3.083,-.919],[.104,.138,1],14.953),n.mark("repair",[-3.713,1.118,.089],[-.114,.158,1],5.197),n.mark("console",[6.854,1.141,.184],[.181,.106,1],6.148),n.slab(0,3.161,-7.159,23.899,6.363,.421,3226439),n.open(()=>{n.slab(0,.001,-1.832,23.933,.009,5.66,5200742,0,"steel");for(let t=-11;t<=11;t++)n.slab(t*1.04,.0062,-1.832,.009,.003,5.66,Bt);for(let t of[-.36,-1.5,-2.9])n.slab(0,.0062,t,23.9,.003,.009,Bt);n.slab(0,6.231,-2.022,23.995,.239,5.808,4080717)}),n.slab(0,.01,.763,22.84,.011,.039,ye),n.slab(0,.011,.866,22.84,.011,.029,_e),Xy(n);for(let t of[-1,1]){n.at(t*7.234,0,0,0,()=>qy(n)),n.slab(t*7.842,3.242,-.274,8.112,.129,2.512,Nt),n.slab(t*7.842,3.178,1.021,8.221,.224,.119,ln),_0(n,t>0?4.211:-9.568,t>0?9.568:-4.211,3.306,.855),Yy(n,10.518*t);for(let e=0;e<3;e++)n.glow(t*(4.777+e*2.755),3.074,-.084,1.896,.084,.37,ae),n.glow(t*(4.777+e*2.755),6.085,-.303,1.965,.086,.331,ae);n.slab(t*11.403,3.112,-1.195,.62,6.286,3.12,ln),n.glow(t*11.412,2.313,.397,.25,4.346,.102,ae),n.slab(t*11.387,2.65,.502,.474,.128,.218,Nt),_0(n,t>0?8.482:-11.799,t>0?11.799:-8.482,.009,1.027);for(let e=0;e<3;e++)n.print("stripes",t*(1.873+e*3.715),-.119,1.236,2.015,.106)}n.at(-3.425,.006,-.398,-.445,()=>Zy(n)),n.box(-4.601,.027,.083,.619,.051,.612,3949382),n.person(-4.559,.006,.077,"engineer",1.295,{id:10,pose:"kneel",lean:.294,head:[.29,.251],hands:[[-.163,.75,.549],[.112,.427,.503]],palm:["down","side"],hold:[null,"wrench"]}),n.person(-2.286,.006,.087,"support",-.998,{id:1,rank:1,pose:"report",head:[.445,-.342]}),Vn(n,-5.633,.013,.232,1.017,.498,.568,ye),n.print("patch",-5.708,.275,.53,.362,.174),n.person(-6.927,.008,-.009,"engineer",-2.84,{id:6,pose:"reach",hands:[[-.179,1.087,.48],[.187,1.504,.517]],head:[.039,.3]}),n.person(6.674,3.309,.233,"support",-.929,{id:5,pose:"listen",head:[-.024,.156]}),n.person(-7.702,3.309,.164,"engineer",1.331,{id:2,pose:"walk"}),n.at(.449,.006,-.38,0,()=>{n.rod(0,.083,0,.859,.157,Bt),n.put("taper",ne,0,.488,0,.558,.74,.558,[Ie,0,0]),n.rod(0,.886,0,.774,.177,Nt),n.rod(0,.982,0,.719,.041,Jt),n.rod(0,1.025,0,.417,.038,16233045,0,"lit");for(let t=0;t<6;t++)n.at(0,0,0,t*Ie/3,()=>{n.put("cone",t%2?16755571:16768662,.117,1.239,.052,.112,.429,.114,[0,0,-.259],"lit"),n.glow(0,1.014,.621,.28,.031,.079,t%2?ae:cn)});n.rod(0,1.291,0,.407,.56,11463674,0,"glass"),n.rod(0,1.58,0,.429,.052,$t)}),n.at(6.126,.007,-.396,0,()=>{for(let t=-1;t<2;t++)ei(n,1.076*t,.016,0,1.047,.764,.677,ne,2);n.box(0,.823,0,3.489,.104,.971,Bt);for(let t=0;t<3;t++)Ge(n,["ship","reactor","scan"][t],(t-1)*1.102,1.14,.189,.95,.386,-.283),gi(n,(t-1)*1.071,.884,.369,.844,.132,t,2);Oi(n,"POWER CONTROL",0,.618,.401,1.158,.133)}),n.person(5.326,.007,.561,"support",-2.954,{id:4,rank:1,pose:"work",hands:[[-.2,.967,.49],[.179,1.007,.524]]}),n.person(7.575,.008,.462,"engineer",-.892,{id:15,pose:"report"})}var vu=(n=0)=>{let t=new Ps;return[[-2.86,.6],[-2.86,2.52],[-2.62,2.8],[2.36,2.8],[2.68,2.72],[3.17,1.72],[3.24,1.16],[3.02,.6]].forEach(([e,i],r)=>t[r?"lineTo":"moveTo"](e-Math.sign(e)*n,i<1?i+n:i>2.5?i-n:i)),t.closePath(),t},S0=(n,t,e)=>new Lo(n,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:4,curveSegments:6}),w0=(n,t)=>{let e=vu();return e.holes.push(new Gr(vu(.095).getPoints().reverse())),S0(e,n,t)};_n("shuttle-shell",()=>w0(2.52,.035).translate(0,0,-1.26));_n("shuttle-side",()=>S0(vu(.02),.05,.03));_n("shuttle-cut",()=>w0(.02,.004));var Ky=.456;function xu(n,t){let e=t===7,i=13881024;n.form("shuttle-shell",0,0,0,i),n.slab(0,.717,0,5.44,.016,2.4,3884624,0,"carpet"),n.box(-.1,2.845,0,4.7,.05,1.8,i),n.slab(-.1,2.873,0,4.4,.012,.5,11907750);for(let r of[-2.1,-.8,.5,1.8])n.slab(r,2.8365,0,.012,.006,2.5,Bt);n.at(2.925,2.23,0,[0,0,Ky],()=>{for(let r of[-.8,0,.8])n.box(.012,0,r,.05,.62,.72,Bt),n.box(.03,0,r,.03,.52,.62,1054752,0,"gloss")});for(let r of[-1,1]){n.rod(-.312,.41,r*1.674,.336,5.7,$t,[0,0,Xt],"steel");for(let o=0;o<7;o++)n.rod(-2.2+o*.62,.41,r*1.674,.3385,.012,Bt,[0,0,Xt]);n.rod(2.59,.41,r*1.674,.345,.17,Jt,[0,0,Xt]),n.rod(2.7,.41,r*1.674,.32,.06,$t,[0,0,Xt],"metal"),n.put("dome",16734766,2.72,.41,r*1.674,.286,.204,.286,[0,0,-Xt],"lit",1.7),n.box(0,.583,1.36*r,2.103,.401,.687,Nt),n.box(-.502,.425,2.004*r,4.046,.13,.03,Jt),n.slab(-.524,.45,2.021*r,3.241,.022,.012,ne);for(let o=0;o<6;o++)n.rod(-3.17+o*.09,.41,r*1.674,.351,.045,Jt,[0,0,Xt]);n.rod(-3.32,.41,r*1.674,.27,.05,Pe,[0,0,Xt]);for(let o of[-2.015,1.743])n.box(o,.061,r*1.674,.739,.09,.38,Bt,0,"rubber"),n.rod(o,.411,r*1.674,.352,.134,Nt,[0,0,Xt],"metal"),n.box(o,.13,r*1.674,.2,.12,.2,$t,0,"metal");if(n.glow(-2.604,2.6,r*1.315,.16,.06,.04,r>0?js:ti,"box",0,2),e&&r>0)continue;let s=r*1.302;n.form("shuttle-side",0,0,r>0?1.23:-1.28,i),n.slab(.06,1.21,r*1.314,5.86,.1,.008,xe),n.slab(.06,1.115,r*1.314,5.9,.036,.008,ye);for(let o=0;o<4;o++)n.box(-.31+o*.636,2.27,s,.52,.3,.05,Bt),n.box(-.31+o*.636,2.27,s+r*.022,.44,.22,.02,1318182,0,"gloss");n.box(-1.736,1.642,s,1.15,1.85,.05,Bt,0,"rubber"),n.box(-1.736,2.09,s+r*.018,1.1,.88,.05,i),n.box(-1.736,1.19,s+r*.018,1.1,.88,.05,i),n.slab(-1.736,1.21,s+r*.044,1.09,.1,.006,xe),n.cable([[-1.34,1.5,s+r*.04],[-1.34,1.52,s+r*.09],[-1.34,1.74,s+r*.09],[-1.34,1.76,s+r*.04]],.013,$t,8,"metal");for(let o of[-.95,1.95,2.6])n.slab(o,1.7,s+r*.0105,.01,2.1,.004,7039586);n.print(t===7?"NCC-1701 / 7":t===1?"NCC-1701 / 1":"NCC-1701 / 2",.791,1.747,r*1.3165,2.694,.339,r>0?0:Ie)}e&&(n.form("shuttle-cut",0,0,1.294,xe),n.box(.036,2.62,1.2,5.3,.17,.2,i),Oi(n,"GALILEO",.067,2.6,1.308,1.335,.158),n.lamp(0,2.44,.2,4.4,.7,ae,4.5),n.glow(0,2.47,1.137,4.724,.041,.068,ae),n.at(0,.725,0,0,()=>{n.slab(0,1.674,-1.159,5.262,.066,.056,xe);for(let r=0;r<4;r++){let s=-1.597+r*1.059;r<3?(n.box(s,1.243,-1.142,.966,.549,.126,Bt),n.box(s,1.244,-1.07,.846,.443,.014,3626342),n.slab(s,1.345,-1.057,.823,.06,.019,6521484),n.glow(s,1.398,-1.041,.744,.021,.018,9880779),n.slab(s,1.176,-1.049,.833,.041,.018,1387581)):Ge(n,"bay",s,1.246,-1.073,.976,.476),n.slab(s+.501,.859,-1.103,.041,1.57,.084,Nt),n.glow(s,1.851,-.064,.781,.041,.258,ae)}for(let r of[-1.316,-.247])zn(n,r,0,-.507,.243),zn(n,r,0,.612,Xt);n.person(-1.316,0,.612,"science",Xt,{id:3,pose:"sit",seat:.46,head:[.306,-.342],hands:[[-.11,.784,.279],[.108,.812,.302]],both:"slate"});for(let r of[-1,1])n.at(1.438,0,.553*r,Xt,()=>{zn(n,0,0,0),n.box(0,.398,.829,1.051,.791,.438,ne),n.box(0,.744,.687,1.076,.106,.654,Bt),gi(n,0,.808,.503,.898,.194,r>0?2:3),Ge(n,r>0?"target":"course",0,1.126,.879,.865,.454,.188),n.rod(.467,.905,.641,.037,.252,Pe),n.put("ball",xe,.467,1.046,.641,.049,.068,.049)});n.person(1.438,0,.553,"command",Xt,{id:6,pose:"sit",lean:.164,seat:.46,hands:[[-.196,.859,.475],[.216,.854,.473]],head:[.153,-.262]}),n.slab(2.448,1.591,0,.132,.395,2.255,Pe),n.slab(2.36,1.584,0,.058,.296,2.175,4346721),ei(n,-2.312,.022,-.538,.604,.762,.871,Nt,3),Vn(n,-2.316,.017,.356,.464,.39,.628,12023618),n.mark("galileo",[0,.864,.382],[.181,.142,1],7.626)}))}function M0(n){for(let t of[-1,1])for(let e of[-1,1])n.rod(t*.578,.119,e*.241,.121,.089,Pe,[Xt,0,0]),n.rod(t*.578,.121,e*.244,.056,.098,$t,[Xt,0,0]);n.box(0,.243,0,1.474,.13,.669,Nt),n.box(0,.283,0,1.458,.048,.687,ye);for(let t of[-1,1])n.bar([.667,.266,t*.268],[.822,1.065,t*.268],.023,$t);n.bar([.822,1.065,-.268],[.822,1.065,.268],.038,Jt),Vn(n,-.242,.32,0,.745,.465,.55,ne),Vn(n,.349,.32,0,.393,.284,.495,ti),n.print("stripes",-.081,.235,.342,.73,.068)}function $y(n){n.slab(3.118,3.286,-6.832,31.813,6.502,.163,Nt);for(let t=0;t<8;t++){let e=-10.529+3.812*t;n.box(e,1.376,-6.667,3.734,2.616,.159,Jt),t%3===0?Qs(n,e,.021,-6.506,"FLIGHT DECK",ln,1.713):(n.print("vents",e,1.328,-6.559,3.096,1.947),n.slab(e,1.421,-6.529,3.273,.173,.049,xe),n.print("stripes",e,.371,-6.515,3.079,.114)),n.box(e,4.194,-6.539,3.738,2.634,.226,ne),n.box(e,4.48,-6.396,3.343,1.364,.19,Bt);for(let i=-1;i<=1;i++)n.box(e+1.093*i,4.49,-6.277,1.054,1.154,.104,3166566),n.glow(e+1.093*i,4.903,-6.219,.869,.084,.026,cn),n.slab(e+1.093*i,4.246,-6.209,.732,.32,.062,2372929),n.print(i===0?"bay":"patch",e+1.093*i,4.243,-6.165,.662,.238);n.glow(e,5.716,-5.746,2.574,.136,.551,ae),n.box(e,3.226,-5.855,3.806,.142,1.742,Nt),n.box(e,3.176,-4.947,3.813,.24,.13,ln),n.slab(e-1.855,2.962,-6.224,.161,5.916,.901,_e),n.bar([e-1.896,4.263,-4.997],[e+1.915,4.263,-4.997],.031,xe);for(let i=-1;i<=1;i++)n.rod(e+i*1.332,3.763,-4.997,.032,1.011,$t)}n.person(1.909,3.298,-5.476,"support",.819,{id:14,pose:"walk"}),n.person(4.576,3.298,-5.375,"command",-.124,{id:1,pose:"listen"})}function T0(n){n.mark("loading",[7.525,1.071,.722],[.214,.152,1],6.479),n.mark("service",[-7.028,-5.334,.459],[.103,.125,1],10.7),$y(n);for(let t=0;t<28;t++){let e=t*Ie/14;n.at(0,.269,0,e,()=>{n.slab(0,0,4.801,.536,.009,.122,ye),t%7||n.glow(0,.012,4.432,.386,.023,.066,ae)})}n.print("stripes",0,.271,3.69,5.46,.23,[-Xt,0,0]),n.at(0,.266,0,0,()=>xu(n,7)),n.at(14,.002,-2.23,0,()=>xu(n,1)),n.slab(-5.801,-6.774,1.012,13.341,.128,5.045,Nt),n.slab(-5.813,-6.78,3.556,13.33,.16,.075,xe);for(let t=0;t<4;t++)n.print("stripes",-10.65+t*3.214,-6.779,3.599,2.276,.106);n.at(-8,-6.709,0,0,()=>xu(n,2)),n.at(7.739,0,.807,-.177,()=>M0(n)),n.person(6.142,0,.553,"support",1.089,{id:2,pose:"carry",both:"crate",head:[.134,-.083]}),n.person(9.014,0,.781,"engineer",-1.037,{id:3,pose:"report",head:[.427,-.08]}),n.person(10.894,0,-.255,"support",.837,{id:5,pose:"listen"});for(let t=0;t<4;t++){let e=-11.366+t*1.158;Vn(n,e,.011,-2.282,1.103,.713,.897,t%2?Nt:ye),t<2&&Vn(n,e,.743,-2.282,1.102,.619,.872,ne)}n.person(-8.895,0,-1.32,"engineer",.981,{id:0,pose:"walk"});for(let t of[6.027,9.975,15.887,18.226])n.slab(t,.01,3.647,.346,.019,.341,Jt),n.put("cone",ti,t,.27,3.647,.134,.516,.134),n.put("taper",_e,t,.268,3.647,.082,.077,.082,[Ie,0,0]);for(let t of[-11,-8,9.5,13.5,17.5])n.slab(t,.003,0,.053,.006,8.136,ne),n.print("stripes",t,.008,3.984,2.305,.187,[-Xt,0,0]);n.at(-3.539,-6.709,.151,-.28,()=>M0(n)),n.person(-4.429,-6.709,1.286,"engineer",-1.913,{id:9,pose:"reach",hold:[null,"wrench"]}),n.person(-7.945,-6.709,2.653,"support",.822,{id:6,pose:"walk"})}function Jy(n){n.at(-1.34,0,0,-Xt,()=>{n.box(0,.067,.881,2.83,.134,.64,Bt),n.box(0,.411,.91,2.68,.651,.51,ne),n.box(0,.413,.628,2.479,.477,.057,Nt);for(let t of[-1,1])n.box(t*1.415,.406,.837,.151,.745,.883,_e),n.slab(t*1.493,.409,.876,.009,.493,.455,Jt),n.print("vents",t*1.5,.409,.876,.42,.453,t*Xt);n.at(0,.804,.816,[-.16,0,0],()=>{n.box(0,-.082,0,2.996,.159,1.026,_e),n.box(0,-.005,0,2.962,.042,1,Bt);for(let t of[-1,1]){let e=.692*t;gi(n,e,.027,-.292,.925,.212,t>0?1:4),n.slab(e,.028,.089,1.08,.032,.466,Pe),n.print(t>0?"course":"target",e,.047,.091,.717,.423,[-Xt,Ie,0,"YXZ"]);for(let i of[-1,1]){for(let r=0;r<3;r++)n.rod(e+i*.451,.068,-.044+r*.133,.037,.061,$t,0,"metal"),n.rod(e+i*.451,.105,-.044+r*.133,.028,.015,Jt);for(let r=0;r<4;r++)n.glow(e+i*.561,.032,-.34+r*.097,.052,.031,.062,r===1?16738885:ae,"box")}n.box(e,.143,.39,.87,.231,.156,Pe,[-.43,0,0]),n.print(t>0?"02  /  NAVIGATION":"01  /  HELM",e,.153,.297,.743,.088,[.43,Ie,0,"YXZ"])}for(let t=0;t<3;t++)n.slab((t-1)*.052,.033,.02,.035,.031,.431,Nt),n.box((t-1)*.052,.067,-.057+t*.059,.048,.047,.099,t===1?xe:_e);n.box(0,.176,.439,.293,.376,.233,ne),n.put("dome",10431524,0,.376,.436,.108,.08,.108),n.put("ring",ye,0,.371,.436,.106,.106,.073,[Xt,0,0])});for(let t of[-1,1]){let e=.692*t;zn(n,e,0,0),n.person(e,0,0,t>0?"command":"support",0,{id:t>0?5:2,rank:1,pose:"sit",seat:.46,lean:t>0?.145:.085,hands:[[-.211,.787,.472],[.213,.792,t>0?.455:.498]],feet:[[-.114,0,.375],[.123,0,.395]],curl:[.1,.16],head:t>0?[.08,.25,.038]:[.25,-.15]})}})}function jy(n){let t=["sky","course","signal","ship","reactor","target","scan","saturn"],e=["bay","scan","target","course","lock","ship","signal","reactor"];for(let i=0;i<8;i++){let r=Ie+(i+.5)*Ie/8,s=5.074;n.at(Math.cos(r)*s,-.15,Math.sin(r)*s,-r-Xt,()=>{n.slab(0,.5,-.064,2.062,1,.4,4343635),n.box(0,.742,.29,1.861,.154,.77,ne),n.box(0,.813,.272,1.856,.081,.831,Bt),n.slab(0,1.42,-.108,2.016,1.267,.25,1645863),n.box(0,1.996,-.078,2.074,.11,.33,ne),n.glow(0,1.928,.086,1.862,.03,.024,ae,"slab",0,4),n.lamp(0,1.905,.1,1.86,.1,ae,7,[0,-1,.42]),n.box(0,2.112,-.044,2.036,.165,.33,4342607),n.slab(0,2.206,-.057,2.05,.045,.326,xe),Ge(n,t[i],-.086,1.573,.026,1.471,.533,.068);for(let o=0;o<6;o++)n.glow(.803,1.356+o*.083,.036,.145,.044,.041,(i+o)%4===0?16217940:o%2?cn:ae);n.print(e[i],-.457,1.036,.034,.721,.298),n.print("piano",.413,1.044,.034,.708,.279);for(let o=0;o<3;o++)n.print("patch",(o-1)*.546,.857,.256,.479,.284,[-Xt,0,0]),gi(n,(o-1)*.546,.865,.529,.489,.155,(i+o)%4,2);if(n.box(-.979,1.334,.042,.045,1.194,.137,Nt),(i===2||i===5)&&(zn(n,0,0,1.111,Ie),n.person(0,0,1.111,i===2?"science":"support",Ie,{id:i===2?4:3,pose:"sit",seat:.46,lean:.12,head:i===2?[-.235,.35]:[.045,.15],hands:[[-.193,.898,.472],[.183,.912,.451]],earpiece:i===5})),i===1||i===6){for(let o of[-1,1])n.box(o*.107,1.121,.176,.189,.216,.299,Pe,[-.28,0,0]),n.rod(o*.107,1.166,.348,.071,.095,Nt,[Xt-.28,0,0]),n.rod(o*.107,1.187,.393,.06,.039,Pe,[Xt-.28,0,0]);Oi(n,i===1?"SCIENCE":"COMMUNICATIONS",0,.635,.163,.89,.126)}})}for(let[i,r]of[[3.49,4.188],[4.47,4.956],[5.244,5.96]]){let s=(a,l,c=3.388)=>[c*Math.cos(a),l,c*Math.sin(a)],o=(a,l)=>Array.from({length:a+1},(c,h)=>s(i+(r-i)*h/a,l));n.cable(o(8,.771),.046,xe,10,"paint"),n.cable(o(8,.4),.014,$t,10,"metal");for(let a of[i,r])n.put("ball",xe,...s(a,.771),.046,.046,.046);for(let a=0;a<=3;a++){let l=i+(r-i)*(.08+a*.28);n.bar(s(l,0),s(l,.745),.022,$t,"rod","metal"),n.bar(s(l,0),s(l,.018),.062,Nt),n.bar(s(l,.018),s(l,.05),.034,Bt),n.bar(s(l,.72),s(l,.748),.034,Bt)}}}function A0(n){n.mark("helm",[-1.128,1.055,.037],[-.252,.21,1],5.16),n.mark("watch",[.593,1.04,-.071],[-.5,.14,1],4.284),n.mark("comms",[2.336,1.001,-.416],[.052,.105,1],4.045),n.open(()=>{n.rod(0,-.253,0,5.96,.204,4409685),n.rod(0,-.181,0,5.872,.064,5068132,0,"carpet"),n.rod(0,-.1,0,3.851,.16,3357768),n.rod(0,-.011,0,3.86,.022,$t,0,"metal"),n.rod(0,-.004,0,3.8,.012,5661296,0,"carpet")});for(let t=0;t<40;t++)n.at(0,0,0,t*Ie/20,()=>n.slab(0,-.1,3.852,.006,.13,.004,Pe));n.lamp(.3,3.9,-.5,6,4.6,16773340,1.5),n.lamp(-2.2,3.2,2.6,4,1.2,16770764,2.6,[.25,-.62,-.75]),n.lamp(3.4,2.9,2.2,3,1.2,14214911,2.2,[-.3,-.6,-.8]),jy(n),Jy(n),zn(n,.41,.002,0,-1.345,!0),n.person(.41,.002,0,"command",-1.345,{id:12,pose:"sit",seat:.5,rank:2,lean:-.045,head:[-.042,.294,-.044],hands:[[-.305,.768,.196],[.312,.771,.132]],feet:[[-.146,0,.47],[.156,0,.413]]}),n.person(1.98,.003,-.647,"science",-.92,{id:9,pose:"report",rank:1}),n.person(3.039,0,-.229,"support",-.72,{id:13,pose:"listen",rank:1,head:[.08,-.08,-.05]}),n.person(.284,0,-2.698,"science",-.604,{id:8,pose:"rest",head:[.1,.155]})}function fa(n,t,e,i,r){n.box(t,e+.034,i,r*.103+.073,.068,.161,Jt);for(let s=0;s<r;s++){let o=t+(s-(r-1)/2)*.103,a=[.207,.155,.251][s%3];n.rod(o,e+.062+a/2,i,.037,a,12771298,0,"glass"),n.rod(o,e+.067+a*.29,i,.032,a*.58,[4629672,ti,8695384,5868731][s%4]),n.rod(o,e+.066+a,i,.038,.025,$t,0,"metal")}n.box(t,e+.117,i+.065,r*.103+.014,.031,.017,Nt)}function E0(n,t,e){n.box(-.89,.05,-1.34,1.814,.1,.751,Jt),n.box(-.89,.419,-1.34,1.717,.68,.658,8556184),n.slab(-.89,.462,-1.001,1.605,.519,.044,ne),n.slab(-.89,.524,-.973,1.497,.217,.038,Bt),n.print("ecg",-.928,.524,-.952,.777,.186);for(let i=0;i<4;i++)for(let r of[-1,1])n.glow(-.89+.557*r,.454+i*.044,-.952,.16-i*.022,.018,.018,[cn,ti,js,ae][i]);n.box(-.89,.81,-1.34,2.296,.13,1.013,_e,0,"ceramic"),n.slab(-.89,.8,-1.34,2.31,.022,1.027,$t,0,"metal"),n.pad(-.89,.912,-1.34,2.2,.092,.92,4879240),yc(n,-1.7,1,-1.34,.42,.13,.66,0),e&&(n.at(.053,1.062,-1.34,[-Xt,0,Xt],()=>{n.person(0,0,0,"support",0,{id:2,hip:.918,head:[-.12,-.18],hands:[[-.118,.995,.155],[.129,1.021,.151]],feet:[[-.103,0,.013],[.11,0,.012]],toes:[-.175,-.18]})}),n.form("sheet",-.86,.95,-1.34,8366264,0,"cloth"),n.pad(-.83,1.246,-1.34,.12,.03,.42,15328728,[0,0,.05],"cloth"),n.person(-1.116,0,-2.003,"medic",-.18,{id:11,pose:"scan",lean:.145,head:[.468,-.086],hands:[[-.21,1.137,.287],[.17,1.392,.534]]})),n.box(-1.288,1.969,-2.87,2.458,1.188,.149,3949389);for(let i of[-1,1])for(let r of[-1,1])n.rod(-1.288+i*1.18,1.969+r*.55,-2.794,.012,.006,$t,[Xt,0,0]);Ge(n,"bio",-1.724,2.014,-2.767,1.252,.887),Ge(n,"ecg",-.53,2.207,-2.767,.737,.452),n.print("patch",-.536,1.69,-2.791,.786,.299),n.box(-1.29,2.628,-2.721,2.565,.092,.421,_e),n.glow(-1.29,2.565,-2.552,2.143,.038,.103,ae,"slab",0,5),n.lamp(-.9,2.7,-1.2,1.7,.5,16054527,5),ei(n,.456,.061,-2.51,.862,1.041,.646,_e,4),n.box(.456,1.128,-2.51,.916,.071,.704,Jt),fa(n,.436,1.167,-2.457,6),n.box(.479,1.983,-2.742,.845,.796,.316,ne),Oi(n,"MEDICAL STORES",.476,2.239,-2.56,.726,.125);for(let i=0;i<2;i++)n.slab(.476,1.747+i*.205,-2.563,.654,.131,.041,i?5339535:Jt);n.at(.706,0,-.866,-.192,()=>{for(let i of[-1,1])for(let r of[-1,1])n.rod(i*.21,.535,r*.147,.017,.92,$t,0,"metal"),n.rod(i*.21,.052,r*.147,.052,.041,Jt,[Xt,0,0]);for(let i=0;i<3;i++)n.box(0,.183+i*.404,0,.527,.048,.375,i?ne:Nt);n.box(0,.726,0,.422,.24,.301,_e),n.slab(0,.734,.153,.162,.05,.016,xe),n.slab(0,.734,.154,.052,.159,.016,xe),fa(n,-.081,1.02,.018,2);for(let i=0;i<2;i++)n.rod(.121,1.074,i*.125-.052,.031,.117,$t,0,"metal")})}function C0(n,t,e){n.box(-.748,.076,-1.58,3.621,.152,2.584,Nt),n.slab(-.748,.115,-.275,3.49,.064,.04,ln),n.box(-.748,.039,-.156,3.49,.078,.197,ne),n.slab(-.748,1.488,-2.793,3.669,2.678,.198,9852214),n.print("grid",-.748,1.477,-2.686,3.586,2.557);for(let r=-3;r<=3;r++){let s=-.748+r*.571;n.rod(s,1.477,-2.657,.042,2.54,ye,0,"metal"),n.glow(s,1.5,-2.614,.016,2.31,.014,ae)}n.box(-.748,2.796,-1.563,3.588,.152,2.615,Bt);for(let r=0;r<2;r++)for(let s=0;s<3;s++){let o=-.748+(s-1)*1.052+(r?-.098:.103),a=-.972-r*1.097;for(let[l,c,h,u]of[[.173,.474,.045,Jt],[.207,.445,.043,ye],[.237,.388,.019,is],[.248,.345,.012,14739411],[2.701,.467,.052,ye],[2.649,.413,.064,ne]])n.rod(o,l,a,c,h,u);n.rod(o,2.606,a,.355,.025,ae,0,"lit"),n.rod(o,.257,a,.282,.009,cn,0,"lit");for(let l=0;l<8;l++)n.at(o,.232,a,l*Ie/4,()=>n.glow(0,0,.423,.038,.012,.026,ae))}e&&(n.person(-.748+.103,.262,-.972,"command",.307,{id:14,rank:1,pose:"rest",head:[.06,.245]}),n.person(-.748-1.15,.262,-2.069,"science",.237,{id:7,pose:"report",rank:1}),Vn(n,-.748+.97,.263,-2.069,.542,.39,.442,ne)),n.at(1.772,0,-.834,-.415,()=>{n.box(0,.058,0,1.046,.116,.564,Jt),n.box(0,.479,0,.963,.798,.499,ne),n.box(0,.49,.25,.816,.61,.035,3753552),n.print("vents",0,.551,.273,.624,.243),n.at(0,.986,0,[-.168,0,0],()=>{n.box(0,-.058,0,1.227,.144,.733,Bt),gi(n,-.229,.023,-.173,.514,.213),Ge(n,"lock",-.206,.116,.173,.508,.211,-.4);for(let r=0;r<3;r++){let s=.153+.131*r;n.slab(s,.026,-.048,.086,.012,.458,Nt),n.slab(s,.036,-.048,.038,.014,.436,Pe),n.box(s,.077,-.07+.047*r,.109,.089,.06,xe),n.glow(s,.022,.266,.083,.024,.042,ae)}})}),e&&n.person(2.031,0,-1.497,"support",-.414,{id:6,pose:"work",hands:[[-.127,1.004,.434],[.224,1.07,.484]],head:[.09,-.53]})}function da(n,t,e,i,r=1,s=1){n.at(t,e,i,r*.71,()=>{n.put("cup",9655614,0,0,0,.126,.214,.126),n.rod(0,.199,0,.11,.017,4469030);for(let o=0;o<9;o++)n.put("leaf",[6660190,4417870,6919251,4949876][o%4],0,.211,0,.16,.32+o%3*.144,.32,[.065*(o%6),2.39*o,0,"YXZ"])},s)}function R0(n,t,e,i=!1){for(let r=0;r<4;r++)ei(n,-2.221+r*.879,0,-1.451,.869,.896,.796,r%2?ne:Nt,r%2?3:2);n.box(-.903,.928,-1.451,3.596,.084,.913,Bt),n.slab(-.899,.883,-.975,3.376,.036,.024,ti),n.slab(-.9,1.63,-2.899,3.566,1.797,.127,Jt);for(let r=0;r<3;r++){let s=-2.127+1.227*r;if(r===0||i)for(let o=0;o<2;o++){let a=1.058+o*.715;if(n.box(s,a,-2.573,1.155,.057,.551,Nt),i)for(let l=-1;l<=1;l++)da(n,s+l*.337,a+.034,-2.551,t+r+l,.491+(r+l+1)%3*.052);else fa(n,s,a+.031,-2.426,8);n.glow(s,a+.59,-2.566,1.027,.041,.328,i?16764901:ae)}else Ge(n,r===1?"scan":"saturn",s,1.973,-2.736,1.056,.669),n.print("patch",s,1.334,-2.805,1.014,.33)}if(n.box(-.901,2.584,-2.59,3.585,.148,.603,ne),n.glow(-.921,2.5,-2.303,3.238,.041,.073,cn),i){for(let r=0;r<4;r++)da(n,-2.329+r*.551,.976,-1.431,r,.735+r*.167);n.box(.342,.99,-1.417,.762,.039,.606,Nt),fa(n,.288,1.014,-1.378,4)}else{fa(n,-2.15,.975,-1.296,6),n.box(-1.33,1.006,-1.414,.515,.07,.394,ne),n.rod(-1.367,1.219,-1.572,.06,.413,Nt),n.box(-1.328,1.401,-1.438,.193,.164,.36,_e),n.rod(-1.331,1.252,-1.339,.056,.245,Bt);for(let r of[-1,1])n.rod(-1.337+r*.048,1.543,-1.312,.031,.253,Jt,[.73,0,0]);n.glow(-1.349,1.064,-1.316,.164,.014,.134,cn),Ge(n,"scan",.361,1.288,-1.776,.706,.384,-.15),n.slab(.361,1.06,-1.782,.132,.186,.121,Nt),gi(n,.377,.99,-1.356,.671,.219,2),n.at(-.427,.978,-1.563,.3,()=>{n.rod(0,.021,0,.237,.047,Nt),n.rod(0,.319,0,.216,.547,9100022,0,"glass");for(let r=0;r<5;r++)n.put("cone",r%2?9097175:12221118,-.095+.046*r,.16+r%3*.057,0,.061,.272+r%3*.069,.061,[.05,.4*r,.316-.16*r]);n.rod(0,.61,0,.228,.034,ne)})}e&&n.person(i?.376:-.736,0,-.59,i?"medic":"science",i?-1.092:-1.27,{id:i?15:1,head:[.246,-.068],hands:[[-.188,1.031,.281],[.096,1.28,.314]],hold:[null,"flask"],rank:1})}function Qy(n,t,e,i){n.rod(t,e+.028,i,.117,.056,5587769),n.rod(t,e+.159,i,.021,.277,ye,0,"metal"),n.put("taper",16766609,t,e+.331,i,.154,.212,.154,[Ie,0,0],"lit"),n.rod(t,e+.446,i,.096,.018,mi)}function _u(n,t,e,i,r){let s=[ln,3438728,ye,ne,6244411];for(let o=0;o<r;o++){let a=.227+o*7%4*.018;n.box(t+.046*o,e+a/2,i,.043,a,.178,s[o%5]),n.slab(t+.046*o,e+a-.052,i+.092,.034,.017,.008,15126953)}}function I0(n,t,e){let i=[4561333,11628613,5278333,11489865][t%4];ei(n,-1.243,.064,-1.966,2.36,.401,.947,mi,2),n.pad(-1.242,.557,-1.951,2.36,.19,1.1,15261901,0,"cloth"),gu(n,"blanket",-.96,.676,-1.93,1.76,1.06,.2,i),gu(n,"fold",-1.76,.688,-1.932,.24,1.07,.16,15130834),yc(n,-2.1,.728,-1.952,.5,.2,.8,[0,.05,-.12]),n.box(-2.457,.642,-1.974,.1,1.217,1.181,mi),n.slab(-1.226,1.556,-2.878,2.552,1.953,.144,7619638),n.box(-1.226,1.647,-2.766,2.158,1.026,.106,_e),n.print(t%2?"sky":"saturn",-1.226,1.647,-2.707,2.036,.914),n.slab(-1.226,2.463,-2.701,2.43,.064,.375,ne),n.glow(-1.226,2.422,-2.561,1.951,.041,.107,ae),n.box(-1.214,1.034,-2.683,2.422,.044,.327,mi),_u(n,-.693,1.059,-2.684,9),ei(n,.421,.049,-2.279,.776,.667,.637,_e,2),n.slab(.421,.74,-2.279,.841,.049,.682,Jt),Qy(n,.314,.768,-2.288),ts(n,.675,.768,-2.061,i),n.slab(.438,1.743,-2.706,.842,.064,.529,mi),da(n,.273,1.777,-2.672,t,.814),_u(n,.544,1.78,-2.691,5),n.box(-.628,.006,-.72,3.2,.012,1.15,[3099223,5978667,3297354,4993336][t%4],0,"carpet"),zn(n,.456,.006,-.783,-.984),e&&n.person(.456,.006,-.783,"science",-.984,{id:t%2?3:8,pose:"sit",seat:.46,lean:.088,head:[.488,.02],smile:.21,hands:[[-.128,.851,.281],[.128,.846,.287]],palm:["side","side"],both:"book"}),n.rod(-.378,.202,-.641,.068,.395,Nt),n.rod(-.378,.025,-.641,.225,.05,Bt),n.rod(-.378,.435,-.641,.344,.079,mi),ts(n,-.436,.477,-.665,_e,.34),e||hu(n,-.515,.725,-1.949,ln,.272)}function t2(n,t,e,i){n.at(t,e,i,-.375,()=>{n.rod(0,.017,0,.189,.034,Nt),n.rod(0,.212,0,.011,.402,ye,0,"metal");for(let r=0;r<3;r++){let s=(r-1)*.097,o=.083+r*.146,a=(r-1)*.084;n.box(s,o,a,.293,.012,.293,12242388),n.print("chess",s,o+.007,a,.282,.282,[-Xt,0,0]);for(let l=0;l<4;l++)for(let c=0;c<4;c++){if((l*7+c*3+r*2)%5>=2)continue;let h=s+(l-1.5)*.07,u=a+(c-1.5)*.07,f=(l+c+r)%2===0?2238003:14859893;n.rod(h,o+.014,u,.022,.014,f),n.put("taper",f,h,o+.037,u,.012,.039,.012),n.put("dot",f,h,o+.065,u,.015,.017,.015)}if(r!==1){let l=r?1:-1;n.rod(s+l*.181,o+.025,a,.006,.093,ye),n.slab(s+l*.181,o+.074,a,.12,.009,.12,7838891),n.rod(s+l*.181,o+.104,a,.016,.052,l>0?Pe:_e)}}})}function e2(n){n.box(-1.986,1.192,-2.709,1.199,2.384,.491,ne),n.slab(-1.986,1.672,-2.451,.992,1.074,.029,Bt),n.print("piano",-1.988,1.982,-2.432,.859,.259);for(let t of[-1,1])n.slab(-1.986+t*.224,1.492,-2.429,.404,.466,.031,3688271),n.glow(-1.986+t*.224,1.704,-2.397,.336,.025,.044,ae),n.box(-1.986+t*.224,1.31,-2.347,.396,.049,.274,Nt);ts(n,-1.807,1.341,-2.311,_e),n.box(-1.987,1.092,-2.344,1.243,.065,.412,Jt),n.print("vents",-1.986,.461,-2.457,.842,.361)}function P0(n,t,e,i=!1){i?(e2(n),Ge(n,"sky",-.152,1.852,-2.834,2.008,1.129),n.box(-.144,1.106,-2.675,2.19,.058,.398,mi),da(n,.713,1.14,-2.603,t,.538),_u(n,-1.09,1.138,-2.622,8)):(n.slab(-.873,1.753,-2.872,3.498,1.671,.144,Nt),Ge(n,"saturn",-1.288,1.786,-2.766,2.423,1.257),Ge(n,"course",.433,2.108,-2.759,.778,.604),Ge(n,"signal",.433,1.408,-2.759,.778,.552),n.slab(-.873,.848,-2.715,3.452,.111,.382,_e));let r=-.73,s=-1.226;n.at(r,0,s,0,()=>{if(n.rod(0,.038,0,.362,.075,Jt),n.put("taper",ne,0,.41,0,.122,.741,.122,[Ie,0,0]),n.box(0,.759,0,1.472,.105,.873,Bt),n.put("rod",mi,0,.809,0,.97,.064,.631),n.put("rod",i?_e:7374992,0,.845,0,.963,.017,.62),i)t2(n,0,.86,0),ts(n,.54,.861,.188,ln,-.61),ts(n,-.55,.861,-.283,4285049,2.75);else{for(let o of[-1,1])n.at(o*.328,.86,0,o*Xt,()=>{n.box(0,.024,0,.542,.047,.318,Pe),Ge(n,o>0?"course":"ship",0,.182,-.021,.468,.244,-.298),n.print("piano",0,.051,.1,.437,.097,[-Xt,0,0])}),n.box(o*.64,.891,o*.22,.273,.062,.158,ln),n.glow(o*.64,.926,o*.22,.152,.012,.094,ae);n.rod(0,.93,-.35,.059,.144,$t),n.rod(0,1.022,-.35,.034,.066,Pe)}});for(let o of[-1,1]){let a=r+o*1.277,l=-o*Xt+o*.082;zn(n,a,0,s,l),e&&n.person(a,0,s,o<0?"science":"command",l,{id:i?o>0?0:13:o>0?14:3,pose:"sit",lean:o<0?.08:.19,rank:o<0?0:1,seat:.46,head:[i?.134:.02,o*.094],smile:.21,hands:o<0?[[-.204,.91,.445],[.202,.909,.412]]:[[-.198,.918,.477],[.151,1.136,.46]],palm:o>0?["down","up"]:["down","down"],curl:[.18,.24]})}}var n2={briefing:"BRIEFING ROOM",sickbay:"SICKBAY",quarters:"CREW QUARTERS",transporter:"TRANSPORTER",chess:"RECREATION",lab:"LABORATORY",grow:"HYDROPONICS",support:"LIFE SUPPORT",systems:"DATA PROCESSING",stores:"CARGO  02",aux:"AUXILIARY"},i2=["briefing","sickbay","lab","chess","quarters","transporter","grow","systems","support","stores"],L0=["quarters","systems","quarters","lab","support","stores","quarters","aux","systems","quarters","grow","systems"],D0=["systems","support","stores","aux","systems","stores","quarters","support","lab","aux","support"];function U0(n,t,e,i,r){let s=e*11+i+(r?29:0),o=e===4&&!r,a=o?i2[i]:L0[(e*5+i+(r?7:0))%L0.length];e===5&&i===0&&r&&(a="transporter"),e===6&&i===1&&r&&(a="briefing"),e===3&&i===3&&r&&(a="chess"),e===7&&(a=r?"aux":"systems"),F0(n,t,a,s,o||s%3===1,o)}function yu(n,t,e){let i=(t+4)*13+e,r=D0[(e+(t+4)*4)%D0.length];t===-2&&e===4&&(r="sickbay"),t===3&&e===7&&(r="transporter"),F0(n,6,r,i,i%4===0,!1)}function r2(n,t,e){for(let i=0;i<3;i++){let r=-2.07+i*1.131;n.rod(r,1.316,-1.877,.435,2.441,3630448);for(let[s,o,a]of[[.094,.485,Jt],[.255,.46,ye],[.483,.45,Nt],[1.172,.456,Jt],[1.865,.46,ye],[2.133,.445,Nt],[2.477,.47,Jt]])n.rod(r,s,-1.877,o,.109,a);n.rod(r,2.706,-1.877,.22,.389,Nt);for(let s of[.381,2.289])n.rod(r,s,-1.877,.454,.053,i===1?ae:cn,0,"lit");n.box(r,1.391,-1.452,.556,.691,.122,Bt),n.print(i===0?"target":i===1?"reactor":"scan",r,1.512,-1.384,.423,.279),n.print("piano",r,1.21,-1.384,.423,.155);for(let s of[-1,1])n.rod(r+s*.325,1.159,-1.536,.045,1.28,Nt,0,"metal")}e&&n.person(-.526,0,-.718,"engineer",-2.377,{pose:"work",hands:[[-.234,1.139,.408],[.092,1.21,.417]],head:[.2,-.117]})}function s2(n,t,e,i){let r=i?["ship","reactor","target"]:t%2?["course","signal","scan"]:["sky","ship","bay"];v0(n,-.846,0,-2.316,3.331,r,i?Nt:ne);for(let s=0;s<3;s++){let o=-1.952+s*1.102;n.slab(o,2.284,-2.852,1.038,.634,.168,Bt),n.print(r[(s+1)%3],o,2.285,-2.761,.956,.54)}for(let s of[-1,1]){let o=-.848+s*.773;zn(n,o,0,-1.214,Ie-s*.248),e&&s===-1&&n.person(o,0,-1.214,i?"support":"science",Ie-s*.249,{pose:"sit",seat:.46,lean:.166,head:[-.146,-.19],hands:[[-.14,.898,.454],[.18,.906,.485]]})}e&&t%2===0&&n.person(1.13,0,-.706,i?"support":"command",-1.244,{pose:"report",rank:1})}function o2(n,t,e){for(let i=0;i<3;i++){let r=-2.032+i*1.158;for(let s of[-1,1])n.slab(r+s*.554,1.272,-2.49,.052,2.534,.869,Nt);for(let s=0;s<3;s++)n.slab(r,.127+.802*s,-2.49,1.12,.114,.853,Jt),(s+t+i)%7!==1&&Vn(n,r,.193+.802*s,-2.401,.913,.566,.654,[ye,ne,Nt,is][(s+t+i)%4])}for(let i=0;i<2;i++)Vn(n,-1.638,.017+i*.536,-1.056,.854,.522,.669,i?ne:ti);n.print("stripes",-.871,.004,-.229,3.588,.122,[-Xt,0,0]),e&&n.person(.255,0,-.867,"support",1.027,{pose:"carry",both:"crate"})}var a2={briefing:["carpet",4938342,7177983],sickbay:["ceramic",7175044,6272255],quarters:["carpet",6113872,12153599],transporter:["carpet",4410712,9271551],chess:["carpet",5070684,16747597],lab:["ceramic",6583676,5234848],grow:["ceramic",6124134,16748496],support:["steel",5990514,4182976],systems:["carpet",4608095,5938687],stores:["steel",6450290,16757864],aux:["steel",5792880,7310591]};function F0(n,t,e,i,r,s){let a=t/2-.991,l=i%2?9149090:8688797,[c,h,u]=a2[e],f=c==="steel";if(n.open(()=>{n.slab(0,.017,-1.52,t,.034,3.044,Jt),n.slab(0,.02,-1.536,t-.138,.037,2.976,h,0,c)}),f)for(let d=1;d<6;d++)n.slab(-t/2+d*t/6,.0385,-1.536,.008,.003,2.9,Bt);if(c==="ceramic")for(let d=1;d<10;d++)n.slab(-t/2+d*t/10,.0385,-1.536,.003,.0014,2.9,Jt);n.slab(0,2.945/2,-3.11,t,2.945,.202,l,0,"wall"),n.slab(-t/2,2.945/2,-1.511,.161,2.945,3.204,_e,0,"wall"),n.box(-t/2,2.945/2,.066,.212,2.945,.163,xe),n.at(0,.039,0,0,()=>{s&&n.mark(e,[0,1.42,-1.454],[e==="sickbay"||e==="briefing"||e==="lab"?.061:-.091,.115,1],Math.min(t+.13,6.44)),x0(n,0,1.462,-3,t-.106,2.914,l),n.lamp(-t/2+.7,.1,-2.72,.7,.16,u,5.5,[.55,1,-.25]),n.slab(0,2.78,-2.853,t-.124,.27,.279,Jt),n.box(0,2.652,-2.7,t-.124,.03,.04,i%3?xe:ye),[[2.56,-2.86,.036,i%3?9071182:is],[2.575,-2.765,.022,$t]].forEach(([d,g,v,m])=>n.rod(0,d,g,v,t-.18,m,[0,0,Xt],m===$t?"metal":"matte"));for(let d=0;d<4;d++){let g=-t/2+.5+d*(t-1)/3;n.slab(g,2.6,-2.82,.03,.11,.2,Nt),n.rod(g+.34,2.56,-2.86,.045,.05,Nt,[0,0,Xt])}n.box(0,.075,-2.94,t-.076,.15,.05,Jt),n.slab(0,.153,-2.938,t-.076,.008,.052,$t,0,"metal"),n.slab(-t/2+.118,1.474,-1.538,.061,2.918,3.014,ne,0,"wall"),n.box(-t/2+.17,.075,-1.498,.05,.15,2.974,Jt);for(let d of[-1.1,-2.1])n.slab(-t/2+.15,1.45,d,.006,2.6,.009,Bt);if(n.box(-t/2+.172,2.656,-1.521,.05,.06,2.946,i%3?xe:ye),n.box(-t/2+.163,1.421,-.477,.077,2.85,.2,Bt),n.glow(-t/2+.202,1.427,-.473,.018,1.689,.05,ae),n.open(()=>{n.slab(0,2.864,-.834,t-.136,.109,.528,Nt),n.glow(0,2.799,-.766,t*.699,.043,.244,i%4?ae:14283263,"slab",0,6.2);for(let d=-2;d<=2;d++)n.slab(d*t*.14,2.774,-.766,.012,.03,.262,$t);n.slab(0,2.92,-1.549,t,.034,3.061,7502214)}),n.box(0,.012,-.132,t-.205,.016,.042,$t,0,"metal"),n.glow(a,.011,-.319,1.233,.009,.02,i%3?ae:cn),Qs(n,a,0,-2.931,n2[e],i%3?10498344:2908774,1.175),t>6.78){let d=(t-5.979)/2;for(let g of[-1,1]){let v=g>0?1.193+d/2:-2.853-d/2;ei(n,v,0,-2.525,d-.105,2.504,.745,Nt,4),n.print("vents",v,2.253,-2.118,d-.184,.254)}}switch(e){case"briefing":case"chess":P0(n,i,r,e==="chess");break;case"quarters":I0(n,i,r);break;case"lab":case"grow":R0(n,i,r,e==="grow");break;case"sickbay":E0(n,i,r);break;case"transporter":C0(n,i,r);break;case"systems":case"aux":s2(n,i,r,e==="aux");break;case"stores":o2(n,i,r);break;case"support":r2(n,i,r);break}})}var Qe=Math.PI,yn=2*Qe,{sin:ni,cos:Gn}=Math,Qi=(...n)=>new z(...n),N0=15790299,to=13555673,bc=11188931,rs=8690342,He=5532539,Mc=2307136;var rn=11086370,O0=8200996,bu=16749109,Be=14588745,eo=11887153,l2=2198970,Sr=2525831,tr=7860223,xi=16773565,wc=16726548,z0=5767083,Sc=new Map([[tr,.62],[xi,.95],[wc,.9],[z0,.45]]),B0=5794679,c2=Qi(0,1,0),h2=$n(new Zn({vertexColors:!0,side:Ne}),{FINISH:Zo.paint,HULL:""}),u2=new ci({vertexColors:!0,side:Ne,color:new Wt(1.15,1.15,1.15)});function V0(){let n=new Ye,t={},e=new Map,i=new Map,r=new vc,s,o=!0,a=new te;function l(C){o=!1,C(),o=!0}function c(C,...F){r.frame=a,r.room(()=>C(r,...F))}function h(C){t[C]||(t[C]=new Ye,n.add(t[C])),s=t[C]}function u(C,F,B,K,$){let at=a;a=a.clone().multiply(new te().makeRotationY(-K).setPosition(C,F,B)),$(),a=at}function f(C,F,B,K,$=new Ae){e.has(s)||e.set(s,new Ki);let at=e.get(s);at.frame=a,at.casts=o,at.put(C,F,...B.toArray(),...K.toArray(),$,Sc.has(F)?"lit":"matte",Sc.get(F)??0)}function d(C,F,B,K,$,at,ut,Y=0){f("box",ut,Qi(C,F,B),Qi(K,$,at),new Ae().setFromAxisAngle(Qi(0,0,1),Y))}function g(C,F,B,K,$,at,ut){f("ball",ut,Qi(C,F,B),Qi(K,$,at))}function v(C,F,B,K,$=0){let at=Qi(...C),ut=Qi(...F),Y=ut.clone().sub(at);f($?"box":"rod",K,at.lerp(ut,.5),Qi(B,Y.length(),$||B),new Ae().setFromUnitVectors(c2,Y.normalize()))}function m(C,F,B,K,$,at){v([C,F-$/2,B],[C,F+$/2,B],K,at)}function p(C,F,B,K,$,at){v([C,B,K],[F,B,K],$,at)}function E(C,F){C.applyMatrix4(a);let B=new Wt(F),K=new Float32Array(C.attributes.position.count*3);for(let at=0;at<K.length;at+=3)B.toArray(K,at);C.setAttribute("color",new Kt(K,3));let $=[s.id,Sc.has(F),o].join();i.has($)||i.set($,{parent:s,mat:Sc.has(F)?u2:h2,casts:o,list:[]}),i.get($).list.push(C)}function M(C,F,B,K,$,at,ut=0,Y=yn,j=Math.max(6,Math.ceil((Y-ut)*Math.min(16,6+.6*Math.max(...$.map(([,lt])=>lt)))))){let lt=[],ct=[];for(let ft=0;ft<$.length-1;ft++){let Lt=lt.length/3;for(let U=0;U<=j;U++){let ot=ut+(Y-ut)*U/j;for(let[st,rt]of $.slice(ft,ft+2))lt.push(...C==="x"?[F+st,B+rt*Gn(ot),K+rt*ni(ot)]:[F+rt*Gn(ot),B+st,K+rt*ni(ot)]);if(U){let st=Lt+U*2;ct.push(st-2,st-1,st,st,st-1,st+1)}}}let J=new fe;J.setAttribute("position",new se(lt,3)),J.setIndex(ct),J.computeVertexNormals(),E(J,at)}function y(C,F,B,K,$,at,ut,Y,...j){M(C,F,B,K,[[-ut/2,$-at],[-ut/2,$],[ut/2,$],[ut/2,$-at],[-ut/2,$-at]],Y,...j)}function x(C,F,B,K,$,at,ut=0,Y=!1,j="#17202a"){let lt=document.createElement("canvas");lt.width=1024,lt.height=160;let ct=lt.getContext("2d");ct.fillStyle=j,ct.font="bold 128px Arial, sans-serif",ct.textAlign="center",ct.textBaseline="middle",ct.fillText(C,512,85,1e3);let J=new Wi(lt);J.colorSpace=ke,J.anisotropy=16;let ft=new Re(new wi($,at),$n(new Zn({map:J,transparent:!0,depthWrite:!1,roughness:.7}),{HULL:""},{fragment:`diffuseColor.a = 1.0 - pow(1.0 - diffuseColor.a, 2.6);
`}));ft.rotation.order="YXZ",ft.rotation.y=ut,Y&&(ft.rotation.x=-Qe/2),ft.position.set(F,B,K),ft.applyMatrix4(a),s.add(ft)}let _=-82,w=.11,T=2.48,S=[[-.7,0],[-.7,6],[.3,10],[2.2,17],[5.5,25],[8.1,32],[10.5,41],[11.4,52],[9.9,59],[10.5,61.1],[12.6,63.2],[16.9,63.6],[17.64,62.8],[18.2,56],[19.5,42],[21.2,31],[24.1,23],[26,17],[26.24,12],[28.5,10.7],[29,7.4],[31,6.6],[32.4,4.4],[33,0]];function b(C,F){M("y",_,0,0,S,to,C,F);for(let[B,K]of[[10.5,61.2],[12.7,63.25],[16.5,63.63],[17.72,62.7],[18.3,55.5],[21.3,31.1],[26.25,16.1],[29.08,7.5]])y("y",_,B,0,K,.32,.14,rs,C,F);for(let B=0;B<144;B++){let K=B*yn/144;K<C||K>F||u(_,0,0,K,()=>{B%6<4&&d(63.48,14.3,0,.26,.83,1.4,B%7===1?Mc:B%5?xi:tr),B%6===0&&(v([42,19.52,0],[62.7,17.68,0],.075,B0),v([31,21.23,0],[42,19.53,0],.075,B0),d(63.67,14.76,0,.07,3.8,.1,rs)),B%12===3&&d(58,18.12,0,2.08,.12,.66,Be,-.085)})}}h("skin"),b(T,yn+w),h("covers"),b(w,T);function A(C,F,B,K,$,at){for(let ut=0;ut<C.length;ut++){let Y=Qe-(ut-(C.length-1)/2)*at;C[ut]!==" "&&u(_,0,0,Y,()=>{let j=a;a=a.clone().multiply(new te().makeRotationZ(-.094).setPosition(F,B,0)),x(C[ut],0,0,0,K,$,Qe/2,!0),a=j})}}h("skin"),A("NCC-1701",48,19.18,46,11,.108),A("U.S.S. ENTERPRISE",38.8,20.16,17,3.65,.052);for(let C of[-1,1])g(_,17.8,C*62,.6,.5,.66,C>0?wc:z0),d(-30,18.75,C*9,10,1.4,1.3,He,-.1);for(let C=-4;C<=4;C++)C===2&&h("covers"),d(-19.7,14.8,C*1.6,3.7,3.1,1.6,Mc),d(-17.8,14.8,C*1.6,.1,1.9,1.1,wc);h("inside");for(let C of[w,T])u(_,0,0,C,()=>{for(let F=1;F<S.length;F++){let[B,K]=S[F-1],[$,at]=S[F];v([K,B,0],[at,$,0],.19,rn)}});let P=[[.1,8],[3.35,19.5],[6.6,27],[9.85,37],[13.1,62.9],[16.35,62.8],[19.6,40],[22.85,25],[26.1,13.4],[29.35,7.05]];P.forEach(([C,F],B)=>{l(()=>M("y",_,C,0,[[-.24,0],[-.24,F],[0,F],[0,0]],B%2?He:rs,T,yn+w));let K=Math.min(F,P[B+1]?.[1]||0);for(let $ of[w,T])u(_,0,0,$,()=>{l(()=>{d(F/2,C-.14,0,F,.3,.33,rn),d(F/2,C+.04,0,F,.06,.29,N0)});let at=Math.floor((K-3)/5.65);if(B<8&&at>0)for(let ut=0;ut<at;ut++){let Y=(K-3)/at,j=3+(ut+.5)*Y;u(j,C,0,$===T?Qe:0,()=>c(U0,Y,B,ut,$===T))}if(B===4||B===5)for(let ut=0;ut<8;ut++)d(38+ut*2.9,C-.141,0,1.78,.078,.35,tr)});if(B===4)for(let $=T+.11;$<yn;$+=.134)u(_,0,0,$,()=>{d(54,C+1.5,0,11,2.92,.17,to),d(49,C+1.45,0,.32,2.9,6.6,bc),d(49,C+1.26,0,.4,2.43,1.48,rn)})});for(let C of[-1,1]){m(_+C*1.17,14.36,-.68,.92,29,He);for(let F=0;F<9;F++)m(_+C*1.17,F*3.25+1.52,-.68,.98,.24,Be)}m(_,14.5,.35,.38,29,tr),u(_,29.67,0,0,()=>c(A0));for(let C=0;C<6;C++){let F=C*yn/6;m(_+1.5*Gn(F),27.75,1.5*ni(F),.54,2.69,C%2?Sr:Be)}for(let C=0;C<3;C++)m(_,-.9-C*.53,0,6-C*1.27,.65,C===2?Be:He);g(_,-2.12,0,2.2,1.21,2.2,xi);let N=C=>-33-C*.86;for(let C of[-1,1]){h(C===1?"covers":"skin");let F=[-17,11].flatMap(K=>[-13.4,13.4].flatMap($=>[N(K)+$,K,C*3.86])),B=new fe;B.setAttribute("position",new se(F,3)),B.setIndex([0,1,2,1,3,2]),B.computeVertexNormals(),E(B,to);for(let K=0;K<8;K++){let $=-14.8+K*3.25;for(let at=-2;at<=2;at++)(K+at)%4&&d(N($)+at*4.53,$,C*3.89,1.42,.74,.13,K%3?xi:Mc)}h("skin"),v([N(-17)+C*13.3,-17,0],[N(11)+C*13.3,11,0],.67,bc,7.8)}h("inside");for(let C=0;C<8;C++){let F=-16.2+C*3.25,B=N(F);l(()=>{d(B,F,0,26.4,.24,7.44,He),d(B,F,3.72,26.4,.21,.2,rn)}),u(B,F+.12,0,0,()=>c(y0,C));for(let K=-1;K<=1;K++)v([B+K*8-3.3,F,3.6],[B+K*8+.58,F+3.25,3.6],.22,Be)}for(let C of[-11,-4,4,11])v([N(-17)+C,-17,3.6],[N(11)+C,11,3.6],.3,rn);let O=-31,V=[[-51,0],[-51,13.1],[-48,15.5],[-41,16.64],[-28,17.1],[-11,16.95],[8,15.22],[25,13.44],[41,11.63],[55,10.82],[60,9.43],[63,7.25],[63,0]];function G(C,F){M("x",0,O,0,V,to,C,F);for(let[B,K]of V.slice(2,-1))y("x",B,O,0,K+.08,.16,.18,rs,C,F);for(let B=0;B<42;B++){let K=(B+.5)*yn/42;if(!(K<C||K>F))for(let $=0;$<18;$++){let at=-41+5.36*$;if(B%3!==1||$%5===0||Math.abs(Gn(K))>.91)continue;let ut=V.findIndex(ft=>ft[0]>at),[Y,j]=V[ut-1],[lt,ct]=V[ut],J=j+(ct-j)*(at-Y)/(lt-Y);g(at,O+J*Gn(K),J*ni(K),.72,.41,.41,$%4?xi:Mc)}}}h("skin"),G(Qe-.27,yn+.14),h("covers"),G(.14,Qe-.27),h("inside");for(let C=2;C<V.length-1;C++){let[F,B]=V[C],[K,$]=V[C-1];for(let at of[-1,1])v([F,O+B*at,1.9],[K,O+$*at,1.9],.25,rn);y("x",F,O,0,B-.17,.54,.5,rn,Qe-.27,yn+.14)}for(let C=-4;C<=4;C++){let F=O+C*3.3,B=C>=0?24:C===-4?14:56;if(l(()=>{C===-1?(d(-6,F,-4,72,.24,10,He),d(49,F,-4,14,.24,10,He)):C===2?(d(-31,F,-4,22,.24,10,He),d(11,F,-4,26,.24,10,He)):(d((B-42)/2,F,-4,B+42,.24,C===-4||C===4?7:10,He),d((B-42)/2,F,1.07,B+42,.28,.32,rn))}),C===0||C===-1)continue;if(C===-2)for(let $=0;$<2;$++)u(45+$*6,F+.1,1,0,()=>c(yu,4,6+$));let K=C<-1?19:C===4?-6:23;for(let $=-39;$<K;$+=6)(C===1||C===2)&&$>-22&&$<0||u($,F+.1,1,0,()=>c(yu,C,($+39)/6))}u(-12,-27.58,0,0,()=>c(b0));for(let C of[-1,1]){p(-47,29,O-1.6,C*2.1,1.47,Sr);for(let F=-44;F<=27;F+=3.55)p(F,F+.39,O-1.6,C*2.1,1.61,F%2?Be:rn)}for(let C=0;C<4;C++)p(-42,26,O-.56-C*.73,3.58,.19,[eo,tr,Be,l2][C]);for(let C=-38;C<=10;C+=4){let F=-47.22+Math.max(C+11,0)*.095;m(C,(F-44.34)*.5,0,1.65,-44.34-F,Sr),m(C,F+.464,0,1.73,.226,rn)}h("common");for(let C=0;C<4;C++){let F=13.4-C*2.72;M("x",-50,O,0,[[0,F+.6],[-4.5,F-.22],[-4.55,F-.69],[0,F-1.2]],C%2?eo:Be),y("x",-54.42,O,0,F-.18,.46,.3,Be)}p(-59,-49,O,0,2.23,eo),M("x",-60,O,0,[[-2.8,9.1],[-1.7,8.8],[.17,6],[1.18,3],[1.4,0]],eo),y("x",-62.75,O,0,9.18,.39,.36,Be),y("x",-60.25,O,0,6.27,.23,.24,Be),p(-69,-58,O,0,.35,Be),p(-63,-59,O,0,1.3,He),g(-69,O,0,.54,.54,.54,xi);for(let C=0;C<3;C++)p(-66+C*1.28,-65.5+C*1.28,O,0,.64,eo);for(let C of[-1,1])h(C===1?"covers":"skin"),d(-19,O,16.98*C,40,.9,.28,O0),d(-20,O-1.35,16.98*C,38,.46,.28,rn),x("UNITED FEDERATION OF PLANETS",-20,O+1.48,17.22*C,29,2,C===1?0:Qe);h("common"),m(-30,-48.6,0,2.93,2.14,He),g(-30,-50.05,0,2.45,1.14,2.45,xi),h("inside"),d(42,-31,-1,40,.46,14,bc);for(let C=26;C<=58;C+=4)y("x",C,O,0,10.36,.39,.42,rn,Qe,yn+.24),d(C,-30.72,4.97,2.24,.09,.24,xi);d(42,-30.69,-5.2,36,.09,.19,Be),d(42,-30.69,4.5,36,.09,.19,Be),m(37,-30.66,0,5.64,.31,He),y("y",37,-30.48,0,5.36,.24,.06,Be);for(let C=0;C<3;C++){let F=-32-C*1.21;y("y",37,F,0,4.42,.4,.35,Be),m(37,F,0,1.62,1.3,He)}u(37,-30.77,0,0,()=>c(T0));for(let C=0;C<6;C++)for(let F=0;F<2;F++)d(25+C*4,-39.91+F*1.54,1,3.64,1.45,3.5,F?bc:Be),d(25+C*4,-39.91+F*1.54,2.8,.42,1.41,.09,He);h("skin");for(let C=0;C<8;C++)d(63.04,-36.7+C*1.65,0,.21,1.56,7.48,rs);d(63.25,-24.71,0,.32,.35,6.93,xi);for(let C of[-1,1]){let lt=function(J,ft){M("x",0,31,B,j,to,J,ft);for(let Lt=0;Lt<4;Lt++)y("x",10+Lt*1.37,31,B,9.48,.27,.38,He,J,ft);for(let[Lt,U]of[[5,9.47],[19,9.43],[48,8.98],[93,8.17],[125,7.56],[132,7.62]])y("x",Lt,31,B,U,.27,.28,rs,J,ft);for(let Lt=0;Lt<11;Lt++)y("x",108+Lt*1.44,31,B,7.84-Lt*.026,.28,.82,He,J,ft)},B=46*C,K=[23,-23,8*C],$=[33,31,B],at=(J,ft=0)=>K.map((Lt,U)=>Lt+($[U]-Lt)*J+(U?0:ft));h(C===1?"covers":"skin");let ut=[];for(let J of[0,1])for(let ft of[-7.5,7.5])for(let Lt of[-1.8,1.8]){let[U,ot,st]=at(J,ft);ut.push(U,ot,st+Lt)}let Y=new fe;Y.setAttribute("position",new se(ut,3)),Y.setIndex([0,2,4,2,4,6,1,3,5,3,5,7,0,1,4,1,4,5,2,3,6,3,6,7]),Y.computeVertexNormals(),E(Y,to),h(C===1?"inside":"farInside");for(let J of[-7,7,-3,3,0])v(at(0,J),at(1,J),J===0?1.62:Math.abs(J)===3?.63:.34,J===0?Sr:Math.abs(J)===3?Be:rn);for(let J=0;J<14;J++){let ft=J/14;v(at(ft,-7),at(ft,7),.39,rn),v(at(ft,-7),at(ft+1/14,7),.19,Be),v(at(ft),at(ft+.026),1.82,J%3?rn:tr)}let j=[[2,0],[2,8.41],[4,9.33],[11,9.38],[19,9.36],[93,8.09],[125,7.41],[131,7.65],[137,6.81],[141,5.52],[141,0]];h("skin"),lt(Qe-.32,yn+.24),h(C===1?"covers":"skin"),lt(.24,Qe-.32),d(61,31-1.84,B+8.51,78,.81,.27,O0),d(61,31-3.08,B+8.17,78,.44,.29,rn),x("NCC-1701",51,31+1.48,B+9.1,26,4.48),x("NCC-1701",51,31+1.48,B-9.1,26,4.48,Qe),h("skin"),d(79,31+7.99,B,74,1.42,3.34,rs,-.018),d(80,31+8.73,B,69,.25,1.62,He,-.018);for(let J=0;J<5;J++)d(131+J*1.6,31+6.85,B,1.07,2.43,6.94,He,-.08);h("common"),g(140.59,31,B,4.99,5.52,5.52,N0),y("x",140.31,31,B,5.94,.48,1.25,He);let ct=Array.from({length:17},(J,ft)=>[2.25-8.4*Gn(ft*Qe/32),8.44*ni(ft*Qe/32)]);h("skin"),M("x",0,31,B,ct,11285534,Qe,yn),h(C===1?"covers":"skin"),M("x",0,31,B,ct,15157028,0,Qe);for(let J=0;J<8;J++){let ft=J*yn/8;g(-3.94,31+5.32*Gn(ft),B+5.32*ni(ft),.52,.73,.71,bu)}h(C===1?"inside":"farInside"),g(.51,31,B,4.63,4.62,4.62,wc),g(-1.6,31,B+.72,2.8,3.37,3.56,xi);for(let J=0;J<16;J++){let ft=J*yn/16;v([-5.8,31,B],[2,31+8.16*Gn(ft),B+8.16*ni(ft)],.16,Be),v([2,31+8.16*Gn(ft),B+8.16*ni(ft)],[13,31+2.1*Gn(ft),B+2.1*ni(ft)],.27,J%2?xi:bu),v([17,31+1.45*Gn(ft),B+1.45*ni(ft)],[21,31+7.66*Gn(ft),B+7.66*ni(ft)],.4,Sr)}p(5,138,31,B,2.38,He),p(7,16,31,B,2.69,bu);for(let J=0;J<4;J++){let ft=J*Qe/2+.74,Lt=31+4.3*Gn(ft),U=B+4.3*ni(ft);p(22,50,Lt,U,2.43,Sr);for(let ot=0;ot<5;ot++)p(24+ot*5,24.53+ot*5,Lt,U,2.57,ot%3?Be:tr)}for(let J=0;J<19;J++){let ft=51+J*3.86,Lt=6.76-J*.047;y("x",ft,31,B,Lt,3.65,2.71,J%2?Sr:3374488),y("x",ft-1.07,31,B,Lt+.17,.6,.44,Be),y("x",ft+1.18,31,B,Lt+.11,.5,.21,tr)}for(let J=3;J<138;J+=9.56){let ft=9-Math.max(0,J-19)*.018;y("x",J,31,B,ft,.53,.58,rn,Qe-.3,yn+.22)}for(let J of[-1,1])v([3,31+J*8.69,B+2],[133,31+J*6.83,B+2],.32,rn),v([16,31+J*6.32,B+4.5],[123,31+J*4.86,B+4.5],.26,Be);for(let J=-1;J<=1;J++)p(49,126,31+J*.61,B+6.98,.19,J===0?tr:eo);p(124,136,31,B,4.16,Sr);for(let J=0;J<5;J++)p(125+J*2,126+J*2,31,B,4.66,He)}let H=[new Set,new Set];for(let[C,F]of e)[gr(F.parts,!0),pc(F.parts,[36,36,48])].forEach((B,K)=>{H[K].add(B),C.add(B)});for(let{parent:C,mat:F,casts:B,list:K}of i.values()){let $=new Re(Ld(K),F);B&&$.layers.enable(di),C.add($)}jr(n);let D=r.assemble();return t.inside.add(D.root),{ship:n,views:r.views,crew:D,detail(C,F){return H.forEach((B,K)=>B.forEach($=>$.visible=C>=19==!!K)),t.inside.visible&&D.update(C,F)},show(C){t.farInside.visible=C==="frame",t.inside.visible=C!=="hull",t.covers.visible=C==="hull",t.skin.visible=C!=="frame"}}}var f2=new Ti(-1,1,1,-1,0,1),Mu=class extends fe{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}},d2=new Mu,Tc=class{constructor(t){this._mesh=new Re(d2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,f2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var pa=new z(-.42,.74,.62).normalize(),Ac=new z(-.06,.8,.6).normalize(),Su=420,p2=.062;function m2(n){let t=new Or,e=new hi,i=(o,a,l,c,h,u,f,d)=>{let g=new Re(e,new ci({color:new Wt(f).multiplyScalar(d),side:Ne}));g.position.set(o,a,l),g.scale.set(c,h,u),t.add(g)};i(0,0,0,24,14,24,5858415,.34),i(0,-6.6,0,23,.4,23,5984584,.45);for(let[o,a,l,c]of[[-5,1,2.2,13],[2,0,2.2,13],[8,2,1.4,11]])i(o,6.4,a,l,.2,c,16773852,7);i(-3,2.5,11.6,7,5,.2,16774374,2.6),i(11.7,1,-2,.2,4,9,10275071,1.6),i(-11.7,0,-4,.2,3,6,16759178,1.3),i(4,-1,-11.6,9,1,.2,14217471,2);let r=new ks(n),s=r.fromScene(t,.02,.1,40,{size:128}).texture;return r.dispose(),s}var wu=(n,t,e)=>new Tc(new Tn({uniforms:Object.fromEntries(Object.entries(n).map(([i,r])=>[i,{value:r}])),vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv;
`+t,depthTest:!1,depthWrite:!1,blending:fi,...e}));function G0(n,t,e,i){let r=n.getContext(),s=r.getExtension("WEBGL_debug_renderer_info"),o=s?r.getParameter(s.UNMASKED_RENDERER_WEBGL):"",a=/swiftshader|llvmpipe|software|basic render/i.test(o),l=matchMedia("(pointer: coarse)").matches,c=Number(new URLSearchParams(location.search).get("samples")),h=c?Xe.clamp(Math.round(c),1,512):a?24:l?28:56,u=r.getExtension("EXT_color_buffer_float"),f=h>0&&(!!u||!!r.getExtension("EXT_color_buffer_half_float")),d=r.getExtension("WEBGL_provoking_vertex");d?.provokingVertexWEBGL(d.FIRST_VERTEX_CONVENTION_WEBGL),n.toneMapping=yl,n.toneMappingExposure=1.18,t.environment=m2(n),t.environmentIntensity=.62,Oe.uFill.value.setRGB(1.06,1.14,1.24),Oe.uFloor.value.setRGB(.74,.67,.62);let g=new Wt(1,.93,.83).multiplyScalar(2.15),v=new Wt(.93,.97,1).multiplyScalar(1.9),m=[{lamps:8,scale:1},{lamps:4,scale:1,spare:10},{scale:1,plain:!0,spare:7},{scale:.75,plain:!0,spare:24},{scale:.5,plain:!0,spare:24}],p=a?3:l?1:0,E=Math.min(a?1024:l?1536:2048,n.capabilities.maxTextureSize),M=()=>{let W=new zr(E,E,Ci);return W.compareFunction=Wo,W.minFilter=W.magFilter=sn,new wn(E,E,{depthTexture:W,format:zs,type:Kn,minFilter:en,magFilter:en})},y=()=>({key:M(),sky:M(),keyTo:new te,skyTo:new te,at:new z(1e9,0,0),radius:1}),x=y(),_=y(),w=new Ti(-1,1,1,-1,1,Su*2),T=new ur({side:Ne,colorWrite:!1}),S=new te().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-.0025/Su,0,0,0,1),b=null;function A(W,ht,Et,Vt){let{at:Yt,radius:Le}=Vt;w.position.copy(Yt).addScaledVector(ht,Su),w.up.set(0,1,0),w.lookAt(Yt),w.left=w.bottom=-Le,w.right=w.top=Le,w.updateProjectionMatrix(),w.updateMatrixWorld(),Et.copy(S).multiply(w.projectionMatrix).multiply(w.matrixWorldInverse);let de=t.overrideMaterial;n.setRenderTarget(W),t.overrideMaterial=T;let hn=Vt===x&&m[p].plain;w.layers.set(hn?Ko:di),n.render(t,w),b&&!hn&&(n.autoClear=!1,t.overrideMaterial=b,w.layers.set(fc),n.render(t,w),n.autoClear=!0),t.overrideMaterial=de,n.setRenderTarget(null)}let P=()=>{let W=(e.right-e.left)/e.zoom/2,ht=(e.top-e.bottom)/e.zoom/2;return Math.hypot(W,ht)},N=!0;function O(W,ht,Et){A(W.key,ht,W.keyTo,W),A(W.sky,Et,W.skyTo,W)}function V(W,ht,Et){Oe.uKeyMap.value=W.key.depthTexture,Oe.uSkyMap.value=W.sky.depthTexture,Oe.uKeyMatrix.value.copy(W.keyTo),Oe.uSkyMatrix.value.copy(W.skyTo),Oe.uKeyDir.value.copy(ht),Oe.uSkyDir.value.copy(Et)}function G(W,ht){(N||x.at.distanceTo(W)+ht>x.radius||ht<x.radius*.45)&&(x.at.copy(W),x.radius=ht*1.3,N=!1,O(x,pa,Ac)),V(x,pa,Ac)}Oe.uKeyColor.value.copy(g);let H=new wn(40,26),D=new Uint8Array(1040*4),C=new Tn({side:Ne,vertexShader:`#include <common>
void main(){
#include <begin_vertex>
#include <project_vertex>
}`,fragmentShader:"void main(){ float z = gl_FragCoord.z * 255.0; gl_FragColor = vec4(floor(z) / 255.0, fract(z), 1.0, 1.0); }"});async function F(){let W=t.overrideMaterial;t.overrideMaterial=C,n.setRenderTarget(H),n.render(t,e),n.setRenderTarget(null),t.overrideMaterial=W,await n.readRenderTargetPixelsAsync(H,0,0,40,26,D);let ht=[];for(let bn=0;bn<D.length;bn+=4)D[bn+2]&&ht.push((D[bn]+D[bn+1]/255)/255);let Et=e.getWorldDirection(new z),Vt=e.far-e.near,Yt=new z().copy(i.target).sub(e.position).dot(Et);if(ht.length<8){_.at.copy(i.target),_.radius=P()+3;return}ht.sort((bn,wr)=>bn-wr);let Le=ht[ht.length>>1],de=Math.max(7,P())/Vt,hn=ht.filter(bn=>Math.abs(bn-Le)<de),In=hn[Math.floor(hn.length*.03)]*Vt+e.near,er=hn[Math.floor(hn.length*.97)]*Vt+e.near;_.at.copy(i.target).addScaledVector(Et,(In+er)/2-Yt),_.radius=Math.min(P()*1.04+(er-In)*.42+.35,330)}let B,K,$,at,ut,Y,j,lt,ct=null,J=wu({map:ct},"uniform sampler2D map; void main(){ gl_FragColor = min(texture2D(map, vUv), vec4(24.0)); }",{blending:fl,blendSrc:Oo,blendDst:Oo,blendEquation:_i}),ft=wu({map:ct,px:new mt,gain:1,knee:0},`
    uniform sampler2D map; uniform vec2 px; uniform float gain, knee;
    vec3 at(float x, float y) { vec4 s = texture2D(map, vUv + px * vec2(x, y)) * gain; vec3 c = s.rgb; return knee > 0.0 ? c * smoothstep(knee, knee * 3.5, max(c.r, max(c.g, c.b))) : c; }
    void main() {
      vec3 c = at(0.0, 0.0) * 0.125 + (at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0)) * 0.125;
      c += (at(-2.0, 0.0) + at(2.0, 0.0) + at(0.0, -2.0) + at(0.0, 2.0)) * 0.0625 + (at(-2.0, -2.0) + at(2.0, -2.0) + at(-2.0, 2.0) + at(2.0, 2.0)) * 0.03125;
      gl_FragColor = vec4(c, 1.0);
    }`),Lt=wu({map:ct,a:ct,b:ct,c:ct,gain:1},`
    uniform sampler2D map, a, b, c; uniform float gain;
    vec3 soft(sampler2D t) {
      vec2 px = 1.0 / vec2(textureSize(t, 0)); vec3 s = texture2D(t, vUv).rgb * 4.0;
      for (int i = 0; i < 4; i++) { float x = i < 2 ? -1.0 : 1.0, y = i % 2 == 0 ? -1.0 : 1.0; s += texture2D(t, vUv + px * vec2(x, y)).rgb + (texture2D(t, vUv + px * (i < 2 ? vec2(y, 0.0) : vec2(0.0, y))).rgb) * 2.0; }
      return s / 16.0;
    }
    vec3 finish(vec3 light) {
      gl_FragColor = vec4(light, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return gl_FragColor.rgb;
    }
    void main() {
      vec4 s = texture2D(map, vUv) * gain;
      vec3 halo = soft(a) * 0.05 + soft(b) * 0.034 + soft(c) * 0.026;
      float cover = clamp(s.a, 0.0, 1.0);
      vec3 inside = cover > 0.001 ? finish(s.rgb / cover + halo) : vec3(0.0);
      vec3 outside = cover < 0.999 ? finish(halo) : vec3(0.0);
      gl_FragColor = vec4(inside * cover + outside * (1.0 - cover), cover);
    }`),U=(W,ht,Et,Vt)=>new wn(W,ht,{type:Et,depthBuffer:Vt,minFilter:sn,magFilter:sn,generateMipmaps:!1}),ot=new mt,st=6e5,rt=a?24e5:l?32e5:9e6,nt=()=>{n.getSize(ot);let W=Math.min(devicePixelRatio||1,2);return Math.min(W,Math.sqrt(rt/(ot.x*ot.y)))};function xt(W){Math.abs(n.getPixelRatio()-W)>.001&&n.setPixelRatio(W)}function pt(){let W=nt(),ht=new mt(Math.floor(ot.x*W),Math.floor(ot.y*W));B&&B.width===ht.x&&B.height===ht.y||(Mt(),B=U(ht.x,ht.y,Ri,!0),K=U(ht.x,ht.y,u&&r.getExtension("EXT_float_blend")&&!l?vn:Ri,!1),K.texture.minFilter=K.texture.magFilter=en,$=[4,12,36].map(Et=>U(Math.max(2,Math.ceil(ht.x/Et)),Math.max(2,Math.ceil(ht.y/Et)),Ri,!1)))}function Mt(){for(let W of[B,K,...$??[]])W?.dispose();B=K=$=void 0}function Ht(){let W=1/Y,ht=K,Et=W;$.forEach((Yt,Le)=>{let de=ft.material.uniforms;de.map.value=ht.texture,de.px.value.set(1/Yt.width/1.7,1/Yt.height/1.7),de.gain.value=Et,de.knee.value=Le?0:.9,n.setRenderTarget(Yt),ft.render(n),ht=Yt,Et=1});let Vt=Lt.material.uniforms;Vt.map.value=K.texture,[Vt.a.value,Vt.b.value,Vt.c.value]=$.map(Yt=>Yt.texture),Vt.gain.value=W,n.setRenderTarget(null),xt(nt()),Lt.render(n)}let qt=W=>[(.5+W*.7548776662466927)%1,(.5+W*.5698402909980532)%1],L=new z().crossVectors(pa,Ac).normalize(),R=new z().crossVectors(L,pa),Z=new z,et=new z;function dt(){let[W,ht]=qt(Y),[Et,Vt]=qt(Y+211),Yt=W*Math.PI*2,Le=Math.sqrt(ht)*p2;Z.copy(pa).addScaledVector(L,Math.cos(Yt)*Le).addScaledVector(R,Math.sin(Yt)*Le).normalize();let de=1-2*Et,hn=Math.sqrt(1-de*de),In=Vt*Math.PI*2;et.set(hn*Math.cos(In),hn*Math.sin(In),de).addScaledVector(Ac,1.02).normalize(),O(_,Z,et),V(_,Z,et),bt(!0),Oe.uStill.value=1,Oe.uPace.value=8,Oe.uSkyColor.value.copy(v),Oe.uShade.value.set(_.radius*2/E,1.5,Y+1);let[er,bn]=qt(Y+37),wr=lt.fullWidth/B.width;e.setViewOffset(lt.fullWidth,lt.fullHeight,lt.offsetX+(er-.5)*1.15*wr,lt.offsetY+(bn-.5)*1.15*wr,lt.width,lt.height),n.setRenderTarget(B),n.render(t,e),n.autoClear=!1,n.setRenderTarget(K),Y||n.clear(),J.material.uniforms.map.value=B.texture,J.render(n),n.setRenderTarget(null),n.autoClear=!0,Y++,it()}function it(){lt&&e.setViewOffset(lt.fullWidth,lt.fullHeight,lt.offsetX,lt.offsetY,lt.width,lt.height)}let Dt=W=>document.documentElement.dataset.still=W;function bt(W){e.layers.set(W?Xs:dc)}let Ut=new Map,Rt=null,gt=-1;function wt(W){let ht=W||!m[p].plain?Xs:dc,Et=W?1:2,Vt=[];if(t.traverse(de=>{let hn=Ut.get(de.material)??0;!de.isMesh||hn&Et||!de.layers.isEnabled(ht)||(Ut.set(de.material,hn|Et),Vt.push(de))}),!Vt.length)return;n.setRenderTarget(W?H:null);let Yt=n.compileAsync({traverse:de=>Vt.forEach(de),traverseVisible(){}},e,t);n.setRenderTarget(null);let Le=Rt=Promise.all([Rt,Yt]).then(()=>{Rt===Le&&(Rt=null)})}let zt=0;async function Ot(){wt(!0);let W=++zt;if(Rt&&await Rt,W!==zt||(bt(!0),await F(),W!==zt))return;pt(),lt={...e.view},Y=0,j=performance.now();let ht=()=>{dt();let Et=!c&&performance.now()-j>9e3,Vt=Y>=h||Et&&Y>=12;if((Vt||Y%4===0||a&&Y===2)&&Ht(),Vt)return Dt("ready");let Yt=++zt;Tt(Le=>{Yt===zt&&(!c&&Y===2&&Le>700&&(rt=Math.max(st,rt*.7)),ut=requestAnimationFrame(ht))})};ut=requestAnimationFrame(ht)}function Tt(W){let ht=performance.now(),Et=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);r.flush();let Vt=()=>{if(!r.isContextLost()){if(r.getSyncParameter(Et,r.SYNC_STATUS)!==r.SIGNALED)return setTimeout(Vt,3);r.deleteSync(Et),W(performance.now()-ht)}};setTimeout(Vt,1)}let Qt=!1,k=0,vt=0,St=0;function It(){let W=n.info.programs.length;if(Qt||W!==St){St=W;return}Qt=!0,Tt(ht=>{Qt=!1,k=ht>52?k+(ht>130?2:1):0,vt=ht<m[p].spare?vt+1:0,k>3&&p<m.length-1&&(p++,k=0),vt>40&&(p--,vt=0)})}function _t(){zt++,clearTimeout(at),cancelAnimationFrame(ut),Dt("developing")}return{set fringe(W){b=W},touch(){N=!0},prepare(){wt(!1),wt(!0)},draw(W){_t();let{lamps:ht=0,scale:Et,plain:Vt}=m[p];(N||p!==gt)&&wt(!1),gt=p,bt(!Vt),G(i.target,P()+3),Oe.uStill.value=0,Oe.uPace.value=ht,Oe.uSkyColor.value.copy(v).multiplyScalar(.7),Oe.uShade.value.set(x.radius*2/E,2.4,0),xt(nt()*Et),n.setRenderTarget(null),n.render(t,e),It(),!W&&(f?at=setTimeout(Ot,a?320:140):Dt("ready"))}}}var g2=[[0,"helm","Helm & navigation","\u0420\u0443\u043B\u044C \u0438 \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F"],[0,"watch","Command chair","\u041A\u0440\u0435\u0441\u043B\u043E \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u0430"],[0,"comms","Bridge watch","\u0412\u0430\u0445\u0442\u0430 \u043D\u0430 \u043C\u043E\u0441\u0442\u0438\u043A\u0435"],[1,"briefing","Briefing room","\u0417\u0430\u043B \u0441\u043E\u0432\u0435\u0449\u0430\u043D\u0438\u0439"],[1,"sickbay","Sickbay","\u041C\u0435\u0434\u043E\u0442\u0441\u0435\u043A"],[1,"lab","Science lab","\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F"],[1,"chess","Three-level chess","\u0422\u0440\u0451\u0445\u043C\u0435\u0440\u043D\u044B\u0435 \u0448\u0430\u0445\u043C\u0430\u0442\u044B"],[1,"quarters","Crew quarters","\u041A\u0430\u044E\u0442\u0430 \u044D\u043A\u0438\u043F\u0430\u0436\u0430"],[1,"transporter","Transporter room","\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430\u0442\u043E\u0440"],[1,"grow","Hydroponics","\u041E\u0440\u0430\u043D\u0436\u0435\u0440\u0435\u044F"],[1,"systems","Data processing","\u0412\u044B\u0447\u0438\u0441\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0441\u0442"],[1,"support","Life support","\u0416\u0438\u0437\u043D\u0435\u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0435\u043D\u0438\u0435"],[1,"stores","Stores","\u0421\u043A\u043B\u0430\u0434"],[2,"passage","Turbolift lobby","\u0423 \u0442\u0443\u0440\u0431\u043E\u043B\u0438\u0444\u0442\u0430"],[4,"power","Power gallery","\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"],[4,"repair","Field repair","\u0420\u0435\u043C\u043E\u043D\u0442 \u043A\u043B\u0430\u043F\u0430\u043D\u0430"],[4,"console","Power control","\u041F\u0443\u043B\u044C\u0442 \u044D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u043A\u0430"],[5,"galileo","Shuttle 7 \xB7 Galileo","\u0428\u0430\u0442\u0442\u043B \xAB\u0413\u0430\u043B\u0438\u043B\u0435\u043E\xBB"],[5,"loading","Loading crew","\u041F\u043E\u0433\u0440\u0443\u0437\u043A\u0430"],[5,"service","Service deck","\u0420\u0435\u043C\u043E\u043D\u0442\u043D\u0430\u044F \u043F\u0430\u043B\u0443\u0431\u0430"]],ii=n=>document.getElementById(n),H0=n=>String(n).padStart(2,"0");function k0(n,t,e,i){let r=new Map,s=ii("directory"),o=ii("directory-list"),a=null,l=g2.map(([h,u,f,d],g)=>{let v=t.views.get(u);if(!v)throw Error("Missing inspection view: "+u);if(!r.has(h)){let E=document.createElement("h3");o.append(E),r.set(h,E)}let m=document.createElement("button");m.dataset.shot=u,m.innerHTML=`<span>${H0(g+1)}</span><span></span>`;let p={section:h,id:u,en:f,ru:d,index:g,b:m,camera:v,path:`${n[h].anchor}/${u}`};return m.onclick=()=>{s.close(),e(h,p)},o.append(m),p});ii("crew").onclick=()=>{s.showModal();let h=a||l.find(u=>u.section===i())||l[0];h.b.focus({preventScroll:!0}),h.index===0?s.scrollTop=0:h.b.scrollIntoView({block:"center"})},ii("leave-directory").onclick=()=>s.close(),s.addEventListener("click",h=>{if(h.target!==s)return;let u=s.getBoundingClientRect();(h.clientX<u.left||h.clientX>u.right||h.clientY<u.top||h.clientY>u.bottom)&&s.close()});function c(h){if(!a)return;let u=l.length,f=l[(a.index+h+u)%u];e(f.section,f)}return ii("prev-detail").onclick=()=>c(-1),ii("next-detail").onclick=()=>c(1),{get current(){return a},step:c,find:h=>l.find(u=>u.path===h),select(h){a=h,document.body.classList.toggle("inspecting",!!h),ii("prev-detail").hidden=ii("next-detail").hidden=!h,ii("desc").hidden=!!h;for(let u of l)u.b.setAttribute("aria-pressed",String(u===h))},translate(h){for(let[u,f]of r)f.textContent=n[u][h].name;for(let u of l)u.b.lastElementChild.textContent=u[h]},caption(h){ii("num").textContent=`${n[a.section][h].name}  \xB7  ${H0(a.index+1)} / ${l.length}`,ii("title").textContent=a[h],ii("desc").textContent=""},frame(h,u){let f=document.querySelector("header").getBoundingClientRect().bottom+9,d=document.querySelector("footer").getBoundingClientRect().top-8,g=Math.max(108,d-f),v=h-(h>760&&u>570?112:12);document.body.style.setProperty("--hud-top",`${f+32}px`),document.body.style.setProperty("--hud-bottom",`${u-d+32}px`);let{xyz:m,dir:p,width:E}=a.camera,M=a.section===1?.493:a.id==="galileo"?.427:a.id==="power"?.45:.52;return[m,p,Math.max(E*h/v,E*M*h/g),(u-f-d)/2]}}}var Tu=Me;async function x2(n){if(n.startsWith("data:"))return Uint8Array.from(atob(n.slice(n.indexOf(",")+1)),e=>e.charCodeAt(0));let t=await fetch(n);if(!t.ok)throw Error(`${t.status} ${n}`);return new Uint8Array(await t.arrayBuffer())}async function W0(n){let t=new Image;t.src=n,await t.decode();let e=new on(t);return e.colorSpace=ke,e.anisotropy=8,e.needsUpdate=!0,e}async function X0(){let[n,t,e]=await Promise.all([x2(Tu.mesh),W0(Tu.skin),W0(Tu.hair)]);return Kd(n),{skin:t,hair:e,fringe:oa(t,e).fringe}}var me=n=>document.getElementById(n),Au=(...n)=>new z(...n),ss=[{anchor:"bridge",xyz:[-81.7,30.68,-.22],width:12.75,dir:[-.275,.205,1],pin:"rev",en:{name:"Bridge",desc:"The captain\u2019s chair sits at the center, with the helm and navigation consoles ahead and a curved bank of workstations along the outer wall."},ru:{name:"\u041C\u043E\u0441\u0442\u0438\u043A",desc:"\u041A\u0440\u0435\u0441\u043B\u043E \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u0430 \u0432 \u0446\u0435\u043D\u0442\u0440\u0435, \u0434\u0432\u0435 \u043A\u043E\u043D\u0441\u043E\u043B\u0438 \u0440\u0443\u043B\u0435\u0432\u044B\u0445 \u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0438 \u0434\u0443\u0433\u0430 \u0440\u0430\u0431\u043E\u0447\u0438\u0445 \u0441\u0442\u0430\u043D\u0446\u0438\u0439 \u0443 \u0432\u043D\u0435\u0448\u043D\u0435\u0439 \u0441\u0442\u0435\u043D\u044B."}},{anchor:"decks",xyz:[-78,14,0],width:123,dir:[-.18,.19,1],pin:null,en:{name:"Saucer decks",desc:"The cutaway reveals the central shaft. Just two decks fit at the rim of the saucer, but there\u2019s room for more toward the center."},ru:{name:"\u041F\u0430\u043B\u0443\u0431\u044B",desc:"\u0421\u0435\u043A\u0442\u043E\u0440 \u0434\u0438\u0441\u043A\u0430 \u043E\u0442\u043A\u0440\u044B\u0442 \u0434\u043E \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0448\u0430\u0445\u0442\u044B. \u0423 \u043E\u0431\u043E\u0434\u0430 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432\u0441\u0435\u0433\u043E \u043F\u0430\u0440\u0430 \u0443\u0440\u043E\u0432\u043D\u0435\u0439, \u0431\u043B\u0438\u0436\u0435 \u043A \u0446\u0435\u043D\u0442\u0440\u0443 \u0438\u0445 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0431\u043E\u043B\u044C\u0448\u0435."}},{anchor:"neck",xyz:[-31,-3,2],width:52,dir:[-.29,.12,1],pin:null,en:{name:"Neck",desc:"The sloping neck connects the saucer to the engineering hull. Passageways run behind the red support beams."},ru:{name:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434",desc:"\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u0430\u044F \u0448\u0435\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0436\u0438\u043B\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u0441 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u043C. \u0417\u0430 \u043A\u0440\u0430\u0441\u043D\u044B\u043C\u0438 \u0440\u0430\u043C\u0430\u043C\u0438 \u0432\u0438\u0434\u043D\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u044B \u043C\u0435\u0436\u0434\u0443 \u0441\u0435\u043A\u0446\u0438\u044F\u043C\u0438."}},{anchor:"deflector",xyz:[-59,-31,0],width:48,dir:[-.76,.19,1],pin:"down rev",en:{name:"Deflector",desc:"The copper dish faces forward on the engineering hull. Behind the antenna, concentric rings surround the main conduit."},ru:{name:"\u0414\u0435\u0444\u043B\u0435\u043A\u0442\u043E\u0440",desc:"\u041C\u0435\u0434\u043D\u0430\u044F \u0447\u0430\u0448\u0430 \u043D\u0430 \u043D\u043E\u0441\u0443 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430. \u0417\u0430 \u0430\u043D\u0442\u0435\u043D\u043D\u043E\u0439 \u0432\u0438\u0434\u043D\u044B \u0432\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043B\u044C\u0446\u0430 \u0438 \u043D\u0430\u0447\u0430\u043B\u043E \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u043E\u0439 \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u0438."}},{anchor:"engineering",xyz:[-12,-25.2,0],width:32.6,dir:[-.11,.16,1],pin:null,en:{name:"Main engineering",desc:"A two-level gallery overlooks rows of power units above the pipes that run the length of the engineering hull."},ru:{name:"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u0435",desc:"\u041D\u0430\u0434 \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u044B\u043C\u0438 \u0442\u0440\u0443\u0431\u043E\u043F\u0440\u043E\u0432\u043E\u0434\u0430\u043C\u0438 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0430 \u0434\u0432\u0443\u0445\u044A\u044F\u0440\u0443\u0441\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0441 \u0440\u044F\u0434\u0430\u043C\u0438 \u0441\u0438\u043B\u043E\u0432\u044B\u0445 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043E\u043A."}},{anchor:"hangar",xyz:[41,-29,0],width:44,dir:[.18,.24,1],pin:"down",en:{name:"Shuttle bay",desc:"Shuttlecraft 7 rests on a circular platform. A lift beneath it leads down to the maintenance deck."},ru:{name:"\u0410\u043D\u0433\u0430\u0440",desc:"\u0428\u0430\u0442\u0442\u043B \u2116 7 \u0441\u0442\u043E\u0438\u0442 \u043D\u0430 \u043A\u0440\u0443\u0433\u043B\u043E\u0439 \u043F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0435. \u041F\u043E\u0434 \u043D\u0435\u0439 \u2014 \u043F\u043E\u0434\u044A\u0451\u043C\u043D\u0438\u043A \u0438 \u043D\u0438\u0436\u043D\u044F\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F."}},{anchor:"warp",xyz:[67,31,46],width:161,dir:[-.12,.18,1],pin:"",en:{name:"Warp nacelle",desc:"A Bussard collector sits at the front of the nacelle. Equipment modules and a series of ring-shaped warp coils extend aft."},ru:{name:"\u0412\u0430\u0440\u043F-\u0433\u043E\u043D\u0434\u043E\u043B\u0430",desc:"\u0412 \u043D\u043E\u0441\u043E\u0432\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u2014 \u043A\u043E\u043B\u043B\u0435\u043A\u0442\u043E\u0440 \u0411\u0430\u0441\u0441\u0430\u0440\u0434\u0430. \u0414\u0430\u043B\u044C\u0448\u0435 \u043F\u043E \u043E\u0441\u0438 \u0438\u0434\u0443\u0442 \u0431\u043B\u043E\u043A\u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u0440\u044F\u0434 \u043A\u043E\u043B\u044C\u0446\u0435\u0432\u044B\u0445 \u043A\u0430\u0442\u0443\u0448\u0435\u043A."}},{anchor:"collector",xyz:[5,31,46],width:36,dir:[-.42,.16,1],pin:null,en:{name:"Bussard collector",desc:"Beneath the red dome, ribs fan out around the Bussard collector where it connects to the nacelle."},ru:{name:"\u041A\u043E\u043B\u043B\u0435\u043A\u0442\u043E\u0440",desc:"\u041F\u043E\u0434 \u043A\u0440\u0430\u0441\u043D\u044B\u043C \u043A\u043E\u043B\u043F\u0430\u043A\u043E\u043C \u0432\u0438\u0434\u0435\u043D \u0432\u0435\u0435\u0440 \u0440\u0451\u0431\u0435\u0440 \u0432\u043E\u043A\u0440\u0443\u0433 \u043A\u043E\u043B\u043B\u0435\u043A\u0442\u043E\u0440\u0430 \u0411\u0430\u0441\u0441\u0430\u0440\u0434\u0430 \u0438 \u0443\u0437\u0435\u043B \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043A \u0433\u043E\u043D\u0434\u043E\u043B\u0435."}}],q0=ss.map(n=>n.anchor),Y0="enterprise-cutaway:language",Z0=document.querySelectorAll("#languages button"),v2=Array.from(document.querySelectorAll("[data-ru]"),n=>{let t=n.hasAttribute("aria-label")?"aria-label":n.tagName==="META"?"content":null,e=t?n.getAttribute(t):n.textContent;return i=>{let r=i==="ru"?n.dataset.ru:e;t?n.setAttribute(t,r):n.textContent=r,n.hasAttribute("title")&&(n.title=r)}});function Eu(n){if(location.protocol!=="about:")try{history.replaceState(null,"",n)}catch(t){if(t.name!=="SecurityError")throw t}}function _2(){let n=new URLSearchParams(location.search).get("lang");if(n==="ru"||n==="en")return n;try{return localStorage.getItem(Y0)==="ru"?"ru":"en"}catch{return"en"}}var Hn=_2(),ma=()=>{};function K0(){document.documentElement.lang=Hn,v2.forEach(n=>n(Hn)),Z0.forEach(n=>n.setAttribute("aria-pressed",String(n.lang===Hn))),ma()}for(let n of Z0)n.onclick=()=>{Hn=n.lang;try{localStorage.setItem(Y0,Hn)}catch{}let t=new URL(location.href);t.searchParams.has("lang")&&(t.searchParams.set("lang",Hn),Eu(t)),K0()};K0();function y2(n,t){let e=me("sky"),i=e.getContext("2d");e.width=n,e.height=t;let r=i.createRadialGradient(n*.47,t*.45,0,n*.47,t*.45,Math.max(n,t)*.67);r.addColorStop(0,"#162d42"),r.addColorStop(.57,"#0b1726"),r.addColorStop(1,"#050b13"),i.fillStyle=r,i.fillRect(0,0,n,t);let s=1701,o=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<n*t/890;a++){let l=o()*n,c=o()*t;i.fillStyle=`rgba(213,231,255,${.12+o()*.7})`,i.beginPath(),i.arc(l,c,.22+o()**5*.87,0,Math.PI*2),i.fill()}}function b2(){let n=me("scene"),t=new ac({canvas:n,antialias:!0,alpha:!0,preserveDrawingBuffer:!1}),e=new Or,i=new Ti(-1,1,1,-1,.1,1800),r=new hc(i,n);r.zoomToCursor=!0,r.minZoom=.48,r.enableDamping=!1,r.rotateSpeed=.66;let s=V0();e.add(s.ship);let o=G0(t,e,i,r),a="cut",l=-1,c=!1,h,u,f,d=!0,g=!1,v=[],m=[],p=document.querySelector("aside");function E(D,C){D.setAttribute("aria-pressed",String(C))}ss.forEach(({xyz:D,pin:C},F)=>{let B=String(F+1).padStart(2,"0"),K=document.createElement("button");if(K.innerHTML=`<span>${B}</span><span class="section-name"></span>`,K.onclick=()=>N(F),document.querySelector("nav").append(K),m.push(K),C===null)return;let $=document.createElement("button");$.className="pin "+C+(F===6?" warp":""),$.innerHTML='<svg viewBox="0 0 53 43" preserveAspectRatio="none"><path fill="none" d="M0 43L29 0H53"/></svg><b></b>',$.onclick=K.onclick,me("pins").append($),v.push([$,Au(...D),F])});let M=k0(ss,s,N,()=>l);function y(D){if(M.current)return M.caption(Hn);let{name:C,desc:F}=ss[D][Hn];me("num").textContent=(Hn==="ru"?"\u041E\u0422\u0421\u0415\u041A":"SECTION")+" / "+String(D+1).padStart(2,"0"),me("title").textContent=C,me("desc").textContent=F}ma=()=>{M.translate(Hn),m.forEach((D,C)=>D.lastElementChild.textContent=ss[C][Hn].name);for(let[D,,C]of v)D.querySelector("b").textContent=ss[C][Hn].name.toUpperCase();l>=0?(y(l),m[l].scrollIntoView({block:"nearest",inline:"nearest"})):me("num").textContent=me("title").textContent=me("desc").textContent="",x()},ma();function x(){if(g&&(document.body.classList.toggle("detail",i.zoom>1.22),s.detail(h*i.zoom/f,i)&&o.touch(),o.draw(s.crew.waiting),S(),me("pins").hidden=!d||l!==-1||i.zoom>1.45,!me("pins").hidden)){let D=[me("tools"),me("crew"),me("side"),me("modes"),document.querySelector("header")].map(C=>C.getBoundingClientRect());for(let[C,F,B]of v){let K=F.clone().project(i);C.style.setProperty("--reach",Math.max(42,Math.min(h*.071,116))*i.zoom+"px"),C.style.left=(K.x+1)*h/2+"px",C.style.top=(1-K.y)*u/2+"px",C.hidden=!1;let $=C.querySelector("b").getBoundingClientRect();C.hidden=$.left<6||$.right>h-8||$.top<(u<570?48:86)||$.bottom>u-(u<570?79:133)||D.some(at=>at.right+12>$.left&&at.left-12<$.right&&at.bottom+8>$.top&&at.top-8<$.bottom),C.hidden||D.push($)}}}let _=0,w=!1,T=0;function S(){cancelAnimationFrame(_),s.crew.waiting&&(_=requestAnimationFrame(()=>{w=s.crew.work(16)||w;let{waiting:D}=s.crew;(!D||w&&performance.now()-T>160)&&(w&&o.touch(),o.draw(D),w=!1,T=performance.now()),S()}))}function b(D,C,F,B=u<570?15:26){let K=Au(...D),$=Au(...C).normalize().multiplyScalar(700);i.setViewOffset(h,u,0,B,h,u),i.zoom=f/F,i.position.copy(K).add($),r.target.copy(K),i.lookAt(K),i.updateProjectionMatrix(),r.removeEventListener("change",x),r.update(),r.addEventListener("change",x),x()}function A(D=!1){l>=0&&Eu(location.pathname+location.search),l=-1,M.select(null),p.hidden=!0,c=D,m.forEach(C=>E(C,!1)),b([0,0,0],D?[0,0,1]:[-.4,.235,1],f)}function P(D){a=D,s.show(D),o.touch();for(let C of document.querySelectorAll("[data-mode]"))E(C,C.dataset.mode===D);D==="hull"&&l!==-1?A():x()}function N(D,C=null){a==="hull"&&P("cut"),l=D,M.select(C),Eu("#"+(C?.path??q0[D]));let{xyz:F,width:B,dir:K}=ss[D];if(y(D),p.hidden=!1,m.forEach(($,at)=>E($,at===D)),m[D].scrollIntoView({block:"nearest",inline:"nearest"}),C)return b(...M.frame(h,u));b(F,K,Math.max(B,B*h/u*(D===6?.29:D===1?.48:D===0?.58:.71)))}function O(){h=innerWidth,u=innerHeight,y2(h,u),t.setSize(h,u,!1);let D=u<570?120:245;f=Math.max(h<760?330:346,118*h/Math.max(u-D,140));let C=f*u/h;r.maxZoom=f/.92,Object.assign(i,{left:-f/2,right:f/2,top:C/2,bottom:-C/2}),g=!0,l>=0?N(l,M.current):A(c)}r.addEventListener("change",x),window.addEventListener("resize",O);function V(D){i.zoom=Xe.clamp(i.zoom*D,r.minZoom,r.maxZoom),i.updateProjectionMatrix(),x()}me("plus").onclick=()=>V(1.4),me("minus").onclick=()=>V(1/1.4),me("home").onclick=me("close").onclick=()=>A(),me("side").onclick=()=>A(!0),me("labels").onclick=()=>{d=!d,E(me("labels"),d),x()},me("full").hidden=!document.fullscreenEnabled,me("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),me("info").onclick=()=>me("about").showModal(),me("dismiss").onclick=()=>me("dismiss").parentElement.close(),document.querySelectorAll("[data-mode]").forEach(D=>D.onclick=()=>P(D.dataset.mode)),n.addEventListener("dblclick",D=>{let C=new Fo;C.layers.enableAll(),C.setFromCamera({x:D.clientX*2/h-1,y:1-D.clientY*2/u},i);let F=[];e.traverseVisible($=>{$.isMesh&&F.push($)});let B=C.intersectObjects(F,!1)[0];if(!B)return;let K=B.point.clone().sub(r.target);r.target.add(K),i.position.add(K),r.update(),V(2)}),window.addEventListener("keydown",D=>{if(!document.querySelector("dialog[open]")){if(M.current&&(D.key==="ArrowLeft"||D.key==="ArrowRight")){D.preventDefault(),M.step(D.key==="ArrowLeft"?-1:1);return}(D.key==="Escape"||D.key==="Home")&&A(),(D.key==="+"||D.key==="=")&&V(1.4),D.key==="-"&&V(1/1.4),/^[1-8]$/.test(D.key)&&N(+D.key-1)}}),P(a),O();function G(){let D=location.hash.slice(1),C=M.find(D),F=q0.indexOf(D);C?N(C.section,C):F!==-1?N(F):l!==-1&&A()}window.addEventListener("hashchange",G),G(),me("loading").hidden=!0;let H=D=>document.documentElement.dataset.crew=D;X0().then(D=>{o.fringe=D.fringe,s.crew.recruit(D),o.prepare(),H("aboard"),x();let C=globalThis.requestIdleCallback??(F=>setTimeout(F,60));C(function F(){s.crew.idle()&&C(F)})}).catch(D=>{H("ashore"),console.warn("Crew stayed ashore:",D)})}try{b2()}catch(n){ma=()=>{me("loading").hidden=!1,me("loading").textContent=Hn==="ru"?"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C 3D. \u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0432\u043A\u043B\u044E\u0447\u0451\u043D \u043B\u0438 WebGL 2 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.":"Could not load the 3D model. Make sure WebGL 2 is enabled in your browser."},ma(),console.error(n)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
