(()=>{var Dp=Object.defineProperty;var tf=n=>{throw TypeError(n)};var Up=(n,t,e)=>t in n?Dp(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Ei=(n,t,e)=>Up(n,typeof t!="symbol"?t+"":t,e),Fp=(n,t,e)=>t.has(n)||tf("Cannot "+e);var ef=(n,t,e)=>t.has(n)?tf("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(n):t.set(n,e);var nf=(n,t,e)=>(Fp(n,t,"access private method"),e);var ye={mesh:"crew.bin?v=448bed6ccf285bc8",skin:"crew-skin.webp?v=dac615a1592b9cc0",hair:"crew-hair.webp?v=50899fbf7b27ffca"};var Ar={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},If=0,wh=1,Pf=2;var Th=1,Lf=2,Oi=3,pi=0,Mn=1,Be=2,vi=0,qr=1,Ah=2,Eh=3,Ch=4,Al=5,Ci=100,Df=101,Uf=102,Ff=103,Nf=104,Of=200,Jo=201,Bf=202,zf=203,el=204,nl=205,Vf=206,Gf=207,Hf=208,kf=209,Wf=210,Xf=211,qf=212,Yf=213,Zf=214,El=0,Cl=1,Rl=2,Yr=3,Il=4,Pl=5,Ll=6,Dl=7,Rh=0,Kf=1,$f=2,sr=0,Jf=1,jf=2,Qf=3,Ul=4,t0=5,e0=6,n0=7;var Ih=300,ss=301,os=302,Fl=303,Nl=304,jo=306,Bs=1e3,br=1001,il=1002,sn=1003,i0=1004;var Qo=1005;var hn=1006,Ol=1007;var Bi=1008;var ii=1009,Ph=1010,Lh=1011,Js=1012,Bl=1013,zi=1014,Sn=1015,Vi=1016,zl=1017,Vl=1018,js=1020,Dh=35902,Uh=35899,Fh=1021,Nh=1022,In=1023,zs=1026,Qs=1027,to=1028,Gl=1029,Oh=1030,Hl=1031;var kl=1033,ta=33776,ea=33777,na=33778,ia=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Zl=36196,Kl=37492,$l=37496,Jl=37808,jl=37809,Ql=37810,tc=37811,ec=37812,nc=37813,ic=37814,rc=37815,sc=37816,oc=37817,ac=37818,lc=37819,cc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,gc=36285,xc=36286;var Po=2300,rl=2301,tl=2302,ph=2400,mh=2401,gh=2402;var r0=3200,s0=3201;var Bh=0,o0=1,or="",cn="srgb",Zr="srgb-linear",Lo="linear",be="srgb";var Wr=7680;var xh=519,a0=512,l0=513,c0=514,ra=515,h0=516,u0=517,f0=518,d0=519,vh=35044;var zh="300 es",di=2e3,Do=2001;var Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rf=1234567,Eo=Math.PI/180,Vs=180/Math.PI;function as(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Vh(n,t){return(n%t+t)%t}function Op(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Bp(n,t,e){return n!==t?(e-n)/(t-n):0}function Co(n,t,e){return(1-e)*n+e*t}function zp(n,t,e,i){return Co(n,t,1-Math.exp(-e*i))}function Vp(n,t=1){return t-Math.abs(Vh(n,t*2)-t)}function Gp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Hp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function kp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Wp(n,t){return n+Math.random()*(t-n)}function Xp(n){return n*(.5-Math.random())}function qp(n){n!==void 0&&(rf=n);let t=rf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yp(n){return n*Eo}function Zp(n){return n*Vs}function Kp(n){return(n&n-1)===0&&n!==0}function $p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jp(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ns(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ze={DEG2RAD:Eo,RAD2DEG:Vs,generateUUID:as,clamp:se,euclideanModulo:Vh,mapLinear:Op,inverseLerp:Bp,lerp:Co,damp:zp,pingpong:Vp,smoothstep:Gp,smootherstep:Hp,randInt:kp,randFloat:Wp,randFloatSpread:Xp,seededRandom:qp,degToRad:Yp,radToDeg:Zp,isPowerOfTwo:Kp,ceilPowerOfTwo:$p,floorPowerOfTwo:Jp,setQuaternionFromProperEuler:jp,normalize:bn,denormalize:Ns},pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,A=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let y=Math.sqrt(x),b=Math.atan2(y,p*A);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y}let v=a*A;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new z,sf=new Ee,ie=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=r[0],m=r[3],p=r[6],A=r[1],x=r[4],v=r[7],y=r[2],b=r[5],S=r[8];return s[0]=o*_+a*A+l*y,s[3]=o*m+a*x+l*b,s[6]=o*p+a*v+l*S,s[1]=c*_+h*A+u*y,s[4]=c*m+h*x+u*b,s[7]=c*p+h*v+u*S,s[2]=f*_+d*A+g*y,s[5]=f*m+d*x+g*b,s[8]=f*p+d*v+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(r*c-h*i)*_,t[2]=(a*i-r*o)*_,t[3]=f*_,t[4]=(h*e-r*l)*_,t[5]=(r*s-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new ie;function Gh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p0(){let n=Uo("canvas");return n.style.display="block",n}var of={};function Gs(n){n in of||(of[n]=!0,console.warn(n))}function m0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var af=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let n={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===be&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(r.r=Os(r.r),r.g=Os(r.g),r.b=Os(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===or?Lo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zr]:{primaries:t,whitePoint:i,transfer:Lo,toXYZ:af,fromXYZ:lf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:be,toXYZ:af,fromXYZ:lf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}var he=Qp();function nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ss,sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=Uo("canvas")),Ss.width=t.width,Ss.height=t.height;let r=Ss.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=nr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(nr(e[i]/255)*255):e[i]=nr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,Hs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qc(r[o].image)):s.push(qc(r[o]))}else s=qc(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var em=0,Yc=new z,on=class n extends Ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=br,r=br,s=hn,o=Bi,a=In,l=ii,c=n.DEFAULT_ANISOTROPY,h=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=as(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case br:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case br:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Ih;on.DEFAULT_ANISOTROPY=1;var Ge=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,v=(d+1)/2,y=(p+1)/2,b=(h+f)/4,S=(u+_)/4,E=(g+m)/4;return x>v&&x>y?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=b/i,s=S/i):v>y?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=b/r,s=E/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=S/s,r=E/s),this.set(i,r,s,e),this}let A=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-_)/A,this.z=(f-h)/A,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends Ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new on(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Kr=class extends on{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends on{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(s,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),Da.subVectors(this.max,yo),ws.subVectors(t.a,yo),Ts.subVectors(t.b,yo),As.subVectors(t.c,yo),pr.subVectors(Ts,ws),mr.subVectors(As,Ts),Vr.subVectors(ws,As);let e=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Vr.z,Vr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Vr.z,0,-Vr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Vr.y,Vr.x,0];return!Zc(e,ws,Ts,As,Da)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,ws,Ts,As,Da))?!1:(Ua.crossVectors(pr,mr),e=[Ua.x,Ua.y,Ua.z],Zc(e,ws,Ts,As,Da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new z,new z,new z,new z,new z,new z,new z,new z],hi=new z,La=new Ii,ws=new z,Ts=new z,As=new z,pr=new z,mr=new z,Vr=new z,yo=new z,Da=new z,Ua=new z,Gr=new z;function Zc(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Gr.fromArray(n,s);let a=r.x*Math.abs(Gr.x)+r.y*Math.abs(Gr.y)+r.z*Math.abs(Gr.z),l=t.dot(Gr),c=e.dot(Gr),h=i.dot(Gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nm=new Ii,bo=new z,Kc=new z,Pi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):nm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(bo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(Kc)),this.expandByPoint(bo.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ji=new z,$c=new z,Fa=new z,gr=new z,Jc=new z,Na=new z,jc=new z,$r=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){$c.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),gr.copy(this.origin).sub($c);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Fa),a=gr.dot(this.direction),l=-gr.dot(Fa),c=gr.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($c).addScaledVector(Fa,f),d}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,r,s){Jc.subVectors(e,t),Na.subVectors(i,t),jc.crossVectors(Jc,Na);let o=this.direction.dot(jc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gr.subVectors(this.origin,t);let l=a*this.direction.dot(Na.crossVectors(gr,Na));if(l<0)return null;let c=a*this.direction.dot(Jc.cross(gr));if(c<0||l+c>o)return null;let h=-a*gr.dot(jc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class n{constructor(t,e,i,r,s,o,a,l,c,h,u,f,d,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,i,r,s,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Es.setFromMatrixColumn(t,0).length(),s=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,rm)}lookAt(t,e,i){let r=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),xr.crossVectors(i,Bn),xr.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),xr.crossVectors(i,Bn)),xr.normalize(),Oa.crossVectors(Bn,xr),r[0]=xr.x,r[4]=Oa.x,r[8]=Bn.x,r[1]=xr.y,r[5]=Oa.y,r[9]=Bn.y,r[2]=xr.z,r[6]=Oa.z,r[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],A=i[3],x=i[7],v=i[11],y=i[15],b=r[0],S=r[4],E=r[8],w=r[12],M=r[1],T=r[5],L=r[9],F=r[13],O=r[2],V=r[6],G=r[10],H=r[14],D=r[3],C=r[7],N=r[11],B=r[15];return s[0]=o*b+a*M+l*O+c*D,s[4]=o*S+a*T+l*V+c*C,s[8]=o*E+a*L+l*G+c*N,s[12]=o*w+a*F+l*H+c*B,s[1]=h*b+u*M+f*O+d*D,s[5]=h*S+u*T+f*V+d*C,s[9]=h*E+u*L+f*G+d*N,s[13]=h*w+u*F+f*H+d*B,s[2]=g*b+_*M+m*O+p*D,s[6]=g*S+_*T+m*V+p*C,s[10]=g*E+_*L+m*G+p*N,s[14]=g*w+_*F+m*H+p*B,s[3]=A*b+x*M+v*O+y*D,s[7]=A*S+x*T+v*V+y*C,s[11]=A*E+x*L+v*G+y*N,s[15]=A*w+x*F+v*H+y*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*d-i*l*d)+_*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-r*a*h-e*l*u+e*a*f+r*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],A=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,y=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,b=e*A+i*x+r*v+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=A*S,t[1]=(_*f*s-u*m*s-_*r*d+i*m*d+u*r*p-i*f*p)*S,t[2]=(a*m*s-_*l*s+_*r*c-i*m*c-a*r*p+i*l*p)*S,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*d-i*l*d)*S,t[4]=x*S,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*S,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*S,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*d+e*l*d)*S,t[8]=v*S,t[9]=(g*u*s-h*_*s-g*i*d+e*_*d+h*i*p-e*u*p)*S,t[10]=(o*_*s-g*a*s+g*i*c-e*_*c-o*i*p+e*a*p)*S,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*d-e*a*d)*S,t[12]=y*S,t[13]=(h*_*r-g*u*r+g*i*f-e*_*f-h*i*m+e*u*m)*S,t[14]=(g*a*r-o*_*r-g*i*l+e*_*l+o*i*m-e*a*m)*S,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*f+e*a*f)*S,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,_=o*h,m=o*u,p=a*u,A=l*c,x=l*h,v=l*u,y=i.x,b=i.y,S=i.z;return r[0]=(1-(_+p))*y,r[1]=(d+v)*y,r[2]=(g-x)*y,r[3]=0,r[4]=(d-v)*b,r[5]=(1-(f+p))*b,r[6]=(m+A)*b,r[7]=0,r[8]=(g+x)*S,r[9]=(m-A)*S,r[10]=(1-(f+_))*S,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Es.set(r[0],r[1],r[2]).length(),o=Es.set(r[4],r[5],r[6]).length(),a=Es.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ui.copy(this);let c=1/s,h=1/o,u=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=di,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===di)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Do)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=di,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r),g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===di)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Do)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Es=new z,ui=new ee,im=new z(0,0,0),rm=new z(1,1,1),xr=new z,Oa=new z,Bn=new z,cf=new ee,hf=new Ee,an=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hf.setFromEuler(this),this.setFromQuaternion(hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sm=0,uf=new z,Cs=new Ee,Qi=new ee,Ba=new z,Mo=new z,om=new z,am=new Ee,ff=new z(1,0,0),df=new z(0,1,0),pf=new z(0,0,1),mf={type:"added"},lm={type:"removed"},Rs={type:"childadded",child:null},Qc={type:"childremoved",child:null},ei=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new an,i=new Ee,r=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ee},normalMatrix:{value:new ie}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(df,t)}rotateZ(t){return this.rotateOnAxis(pf,t)}translateOnAxis(t,e){return uf.copy(t).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(df,t)}translateZ(t){return this.translateOnAxis(pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ba.copy(t):Ba.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Mo,Ba,this.up):Qi.lookAt(Ba,Mo,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Cs.setFromRotationMatrix(Qi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mf),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mf),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};ei.DEFAULT_UP=new z(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new z,tr=new z,th=new z,er=new z,Is=new z,Ps=new z,gf=new z,eh=new z,nh=new z,ih=new z,rh=new Ge,sh=new Ge,oh=new Ge,yr=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),fi.subVectors(t,e),r.cross(fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){fi.subVectors(r,e),tr.subVectors(i,e),th.subVectors(t,e);let o=fi.dot(fi),a=fi.dot(tr),l=fi.dot(th),c=tr.dot(tr),h=tr.dot(th),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return rh.setScalar(0),sh.setScalar(0),oh.setScalar(0),rh.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,i),oh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(rh,s.x),o.addScaledVector(sh,s.y),o.addScaledVector(oh,s.z),o}static isFrontFacing(t,e,i,r){return fi.subVectors(i,e),tr.subVectors(t,e),fi.cross(tr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),fi.cross(tr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Is.subVectors(r,i),Ps.subVectors(s,i),eh.subVectors(t,i);let l=Is.dot(eh),c=Ps.dot(eh);if(l<=0&&c<=0)return e.copy(i);nh.subVectors(t,r);let h=Is.dot(nh),u=Ps.dot(nh);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Is,o);ih.subVectors(t,s);let d=Is.dot(ih),g=Ps.dot(ih);if(g>=0&&d<=g)return e.copy(s);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ps,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return gf.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(gf,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Is,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},za={h:0,s:0,l:0};function ah(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=he.workingColorSpace){if(t=Vh(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=ah(o,s,t+1/3),this.g=ah(o,s,t),this.b=ah(o,s,t-1/3)}return he.colorSpaceToWorking(this,r),this}setStyle(t,e=cn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=g0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return he.workingToColorSpace(xn.copy(this),t),Math.round(se(xn.r*255,0,255))*65536+Math.round(se(xn.g*255,0,255))*256+Math.round(se(xn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(xn.copy(this),e);let i=xn.r,r=xn.g,s=xn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=cn){he.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,r=xn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(vr),this.setHSL(vr.h+t,vr.s+e,vr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vr),t.getHSL(za);let i=Co(vr.h,za.h,e),r=Co(vr.s,za.s,e),s=Co(vr.l,za.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new $t;$t.NAMES=g0;var cm=0,Mr=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=as(),this.name="",this.type="Material",this.blending=qr,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=nl,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==el&&(i.blendSrc=this.blendSrc),this.blendDst!==nl&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mi=class extends Mr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new z,Va=new pt,hm=0,Qt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vh,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=bn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array),r=bn(r,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vh&&(t.usage=this.usage),t}};var Fo=class extends Qt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var No=class extends Qt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends Qt{constructor(t,e,i){super(new Float32Array(t),e,i)}},um=0,Qn=new ee,lh=new ei,Ls=new z,zn=new Ii,So=new Ii,rn=new z,de=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?No:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ie().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];So.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(zn.min,So.min),zn.expandByPoint(rn),rn.addVectors(zn.max,So.max),zn.expandByPoint(rn)):(zn.expandByPoint(So.min),zn.expandByPoint(So.max))}zn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)rn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(rn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),rn.add(Ls)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new z,l[E]=new z;let c=new z,h=new z,u=new z,f=new pt,d=new pt,g=new pt,_=new z,m=new z;function p(E,w,M){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[E].add(_),a[w].add(_),a[M].add(_),l[E].add(m),l[w].add(m),l[M].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let E=0,w=A.length;E<w;++E){let M=A[E],T=M.start,L=M.count;for(let F=T,O=T+L;F<O;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new z,v=new z,y=new z,b=new z;function S(E){y.fromBufferAttribute(r,E),b.copy(y);let w=a[E];x.copy(w),x.sub(y.multiplyScalar(y.dot(w))).normalize(),v.crossVectors(b,w);let T=v.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,T)}for(let E=0,w=A.length;E<w;++E){let M=A[E],T=M.start,L=M.count;for(let F=T,O=T+L;F<O;F+=3)S(t.getX(F+0)),S(t.getX(F+1)),S(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Qt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xf=new ee,Hr=new $r,Ga=new Pi,vf=new z,Ha=new z,ka=new z,Wa=new z,ch=new z,Xa=new z,_f=new z,qa=new z,Ie=class extends ei{constructor(t=new de,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Xa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(ch.fromBufferAttribute(u,t),o?Xa.addScaledVector(ch,h):Xa.addScaledVector(ch.sub(e),h))}e.add(Xa)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(s),Hr.copy(t.ray).recast(t.near),!(Ga.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Ga,vf)===null||Hr.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(xf.copy(s).invert(),Hr.copy(t.ray).applyMatrix4(xf),!(i.boundingBox!==null&&Hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hr)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=A,y=x;v<y;v+=3){let b=a.getX(v),S=a.getX(v+1),E=a.getX(v+2);r=Ya(this,p,t,i,c,h,u,b,S,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let A=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);r=Ya(this,o,t,i,c,h,u,A,x,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=A,y=x;v<y;v+=3){let b=v,S=v+1,E=v+2;r=Ya(this,p,t,i,c,h,u,b,S,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let A=m,x=m+1,v=m+2;r=Ya(this,o,t,i,c,h,u,A,x,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function fm(n,t,e,i,r,s,o,a){let l;if(t.side===Mn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===pi,a),l===null)return null;qa.copy(a),qa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qa);return c<e.near||c>e.far?null:{distance:c,point:qa.clone(),object:n}}function Ya(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Ha),n.getVertexPosition(l,ka),n.getVertexPosition(c,Wa);let h=fm(n,t,e,i,Ha,ka,Wa,_f);if(h){let u=new z;yr.getBarycoord(_f,Ha,ka,Wa,u),r&&(h.uv=yr.getInterpolatedAttribute(r,a,l,c,u,new pt)),s&&(h.uv1=yr.getInterpolatedAttribute(s,a,l,c,u,new pt)),o&&(h.normal=yr.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};yr.getNormal(Ha,ka,Wa,f.normal),h.face=f,h.barycoord=u}return h}var gi=class n extends de{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(_,m,p,A,x,v,y,b,S,E,w){let M=v/S,T=y/E,L=v/2,F=y/2,O=b/2,V=S+1,G=E+1,H=0,D=0,C=new z;for(let N=0;N<G;N++){let B=N*T-F;for(let Z=0;Z<V;Z++){let K=Z*M-L;C[_]=K*A,C[m]=B*x,C[p]=O,c.push(C.x,C.y,C.z),C[_]=0,C[m]=0,C[p]=b>0?1:-1,h.push(C.x,C.y,C.z),u.push(Z/S),u.push(1-N/E),H+=1}}for(let N=0;N<E;N++)for(let B=0;B<S;B++){let Z=f+B+V*N,K=f+B+V*(N+1),at=f+(B+1)+V*(N+1),dt=f+(B+1)+V*N;l.push(Z,K,dt),l.push(K,at,dt),D+=6}a.addGroup(d,D,w),d+=D,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=ls(n[e]);for(let r in i)t[r]=i[r]}return t}function dm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var x0={clone:ls,merge:vn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Mr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Oo=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_r=new z,yf=new pt,bf=new pt,An=class extends Oo{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_r.x,_r.y).multiplyScalar(-t/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-t/_r.z)}getViewSize(t,e){return this.getViewBounds(t,yf,bf),e.subVectors(bf,yf)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Us=1,ll=class extends ei{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new An(Ds,Us,t,e);r.layers=this.layers,this.add(r);let s=new An(Ds,Us,t,e);s.layers=this.layers,this.add(s);let o=new An(Ds,Us,t,e);o.layers=this.layers,this.add(o);let a=new An(Ds,Us,t,e);a.layers=this.layers,this.add(a);let l=new An(Ds,Us,t,e);l.layers=this.layers,this.add(l);let c=new An(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Do)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Bo=class extends on{constructor(t=[],e=ss,i,r,s,o,a,l,c,h){super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cl=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Bo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gi(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:vi});s.uniforms.tEquirect.value=e;let o=new Ie(r,s),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=hn),new ll(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},$e=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Jr=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xs=class extends on{constructor(t=null,e=1,i=1,r,s,o,a,l,c=sn,h=sn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class extends Qt{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new ee,Mf=new ee,Za=[],Sf=new Ii,xm=new ee,wo=new Ie,To=new Pi,Li=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,xm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),Sf.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),To.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),t.ray.intersectsSphere(To)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fs),Mf.multiplyMatrices(i,Fs),wo.matrixWorld=Mf,wo.raycast(t,Za);for(let o=0,a=Za.length;o<a;o++){let l=Za[o];l.instanceId=s,l.object=this,e.push(l)}Za.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(r*this.count),r,this.count,to,Sn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hh=new z,vm=new z,_m=new ie,ti=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=hh.subVectors(i,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(hh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_m.getNormalMatrix(t),r=this.coplanarPoint(hh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new Pi,ym=new pt(.5,.5),Ka=new z,jr=class{constructor(t=new ti,e=new ti,i=new ti,r=new ti,s=new ti,o=new ti){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],A=s[12],x=s[13],v=s[14],y=s[15];if(r[0].setComponents(c-o,d-h,p-g,y-A).normalize(),r[1].setComponents(c+o,d+h,p+g,y+A).normalize(),r[2].setComponents(c+a,d+u,p+_,y+x).normalize(),r[3].setComponents(c-a,d-u,p-_,y-x).normalize(),i)r[4].setComponents(l,f,m,v).normalize(),r[5].setComponents(c-l,d-f,p-m,y-v).normalize();else if(r[4].setComponents(c-l,d-f,p-m,y-v).normalize(),e===di)r[5].setComponents(c+l,d+f,p+m,y+v).normalize();else if(e===Do)r[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(t){kr.center.set(0,0,0);let e=ym.distanceTo(t.center);return kr.radius=.7071067811865476+e,kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Ka.x=r.normal.x>0?t.max.x:t.min.x,Ka.y=r.normal.y>0?t.max.y:t.min.y,Ka.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qr=class extends on{constructor(t,e,i=zi,r,s,o,a=sn,l=sn,c,h=zs,u=1){if(h!==zs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zo=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Vo=class n extends de{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,_=[],m=i/2,p=0;A(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function A(){let v=new z,y=new z,b=0,S=(e-t)/i;for(let E=0;E<=s;E++){let w=[],M=E/s,T=M*(e-t)+t;for(let L=0;L<=r;L++){let F=L/r,O=F*l+a,V=Math.sin(O),G=Math.cos(O);y.x=T*V,y.y=-M*i+m,y.z=T*G,u.push(y.x,y.y,y.z),v.set(V,S,G).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-M),w.push(g++)}_.push(w)}for(let E=0;E<r;E++)for(let w=0;w<s;w++){let M=_[w][E],T=_[w+1][E],L=_[w+1][E+1],F=_[w][E+1];(t>0||w!==0)&&(h.push(M,T,F),b+=3),(e>0||w!==s-1)&&(h.push(T,L,F),b+=3)}c.addGroup(p,b,0),p+=b}function x(v){let y=g,b=new pt,S=new z,E=0,w=v===!0?t:e,M=v===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let T=g;for(let L=0;L<=r;L++){let O=L/r*l+a,V=Math.cos(O),G=Math.sin(O);S.x=w*G,S.y=m*M,S.z=w*V,u.push(S.x,S.y,S.z),f.push(0,M,0),b.x=V*.5+.5,b.y=G*.5*M+.5,d.push(b.x,b.y),g++}for(let L=0;L<r;L++){let F=y+L,O=T+L;v===!0?h.push(O,O+1,F):h.push(O+1,O,F),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new pt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,r=[],s=[],o=[],a=new z,l=new ee;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(se(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(se(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends Vn{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hl=class extends qs{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var $a=new z,uh=new kh,fh=new kh,dh=new kh,ir=class extends Vn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new z){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:($a.subVectors(r[0],r[1]).add(r[0]),c=$a);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:($a.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=$a),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),uh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),fh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),dh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),dh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(uh.calc(l),fh.calc(l),dh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new z().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wf(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function bm(n,t){let e=1-n;return e*e*t}function Mm(n,t){return 2*(1-n)*n*t}function Sm(n,t){return n*n*t}function Ro(n,t,e,i){return bm(n,t)+Mm(n,e)+Sm(n,i)}function wm(n,t){let e=1-n;return e*e*e*t}function Tm(n,t){let e=1-n;return 3*e*e*n*t}function Am(n,t){return 3*(1-n)*n*n*t}function Em(n,t){return n*n*n*t}function Io(n,t,e,i,r){return wm(n,t)+Tm(n,e)+Am(n,i)+Em(n,r)}var Go=class extends Vn{constructor(t=new pt,e=new pt,i=new pt,r=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new pt){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Io(t,r.x,s.x,o.x,a.x),Io(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ul=class extends Vn{constructor(t=new z,e=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new z){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Io(t,r.x,s.x,o.x,a.x),Io(t,r.y,s.y,o.y,a.y),Io(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends Vn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Vn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ts=class extends Vn{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ro(t,r.x,s.x,o.x),Ro(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Vn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ro(t,r.x,s.x,o.x),Ro(t,r.y,s.y,o.y),Ro(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},es=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(wf(a,l.x,c.x,h.x,u.x),wf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new pt().fromArray(r))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:ir,CubicBezierCurve:Go,CubicBezierCurve3:ul,EllipseCurve:qs,LineCurve:Ho,LineCurve3:fl,QuadraticBezierCurve:ts,QuadraticBezierCurve3:ko,SplineCurve:es}),pl=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new dl[r.type]().fromJSON(r))}return this}},Di=class extends pl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ho(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new ts(this.currentPoint.clone(),new pt(t,e),new pt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new Go(this.currentPoint.clone(),new pt(t,e),new pt(i,r),new pt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new es(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new qs(t,e,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ui=class extends Di{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Di().fromJSON(r))}return this}};function Cm(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=v0(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Dm(n,t,s,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Wo(s,o,e,a,l,c,0),o}function v0(n,t,e,i,r){let s;if(r===Wm(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Tf(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Tf(o/i|0,n[o],n[o+1],s);return s&&Ys(s,s.next)&&(qo(s),s=s.next),s}function ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ys(e,e.next)||Oe(e.prev,e,e.next)===0)){if(qo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Wo(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Bm(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Im(n,i,r,s):Rm(n)){t.push(l.i,n.i,c.i),qo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Pm(ns(n),t),Wo(n,t,e,i,r,s,2)):o===2&&Lm(n,t,e,i,r,s):Wo(ns(n),t,e,i,r,s,1);break}}}function Rm(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ao(r,a,s,l,o,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Im(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Oe(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),p=_h(d,g,t,e,i),A=_h(_,m,t,e,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=A;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Ao(a,h,l,u,c,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Ao(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Ao(a,h,l,u,c,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=A;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Ao(a,h,l,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Pm(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Ys(i,r)&&y0(i,e,e.next,r)&&Xo(i,r)&&Xo(r,i)&&(t.push(i.i,e.i,r.i),qo(e),qo(e.next),e=n=r),e=e.next}while(e!==n);return ns(e)}function Lm(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gm(o,a)){let l=b0(o,a);o=ns(o,o.next),l=ns(l,l.next),Wo(o,t,e,i,r,s,0),Wo(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Dm(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=v0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Vm(c))}r.sort(Um);for(let s=0;s<r.length;s++)e=Fm(r[s],e);return e}function Um(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Fm(n,t){let e=Nm(n,t);if(!e)return t;let i=b0(e,n);return ns(i,i.next),ns(e,e.next)}function Nm(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(Ys(n,e))return e;do{if(Ys(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&_0(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let u=Math.abs(r-e.y)/(i-e.x);Xo(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Om(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Om(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function Bm(n,t,e,i){let r=n;do r.z===0&&(r.z=_h(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,zm(r)}function zm(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function _h(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Vm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function _0(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Ao(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&_0(n,t,e,i,r,s,o,a)}function Gm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Hm(n,t)&&(Xo(n,t)&&Xo(t,n)&&km(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||Ys(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ys(n,t){return n.x===t.x&&n.y===t.y}function y0(n,t,e,i){let r=ja(Oe(n,t,e)),s=ja(Oe(n,t,i)),o=ja(Oe(e,i,n)),a=ja(Oe(e,i,t));return!!(r!==s&&o!==a||r===0&&Ja(n,e,t)||s===0&&Ja(n,i,t)||o===0&&Ja(e,n,i)||a===0&&Ja(e,t,i))}function Ja(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ja(n){return n>0?1:n<0?-1:0}function Hm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&y0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xo(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function km(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function b0(n,t){let e=yh(n.i,n.x,n.y),i=yh(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Tf(n,t,e,i){let r=yh(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var bh=class{static triangulate(t,e,i=2){return Cm(t,e,i)}},Xr=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Af(t),Ef(i,t);let o=t.length;e.forEach(Af);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Ef(i,e[l]);let a=bh.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Af(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ef(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var is=class n extends de{constructor(t=new Ui([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Xm,x,v=!1,y,b,S,E;p&&(x=p.getSpacedPoints(h),v=!0,f=!1,y=p.computeFrenetFrames(h,!1),b=new z,S=new z,E=new z),f||(m=0,d=0,g=0,_=0);let w=a.extractPoints(c),M=w.shape,T=w.holes;if(!Xr.isClockWise(M)){M=M.reverse();for(let ot=0,st=T.length;ot<st;ot++){let rt=T[ot];Xr.isClockWise(rt)&&(T[ot]=rt.reverse())}}function F(ot){let rt=10000000000000001e-36,nt=ot[0];for(let xt=1;xt<=ot.length;xt++){let ft=xt%ot.length,St=ot[ft],Zt=St.x-nt.x,Jt=St.y-nt.y,P=Zt*Zt+Jt*Jt,R=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(nt.x),Math.abs(nt.y)),Y=rt*R*R;if(P<=Y){ot.splice(ft,1),xt--;continue}nt=St}}F(M),T.forEach(F);let O=T.length,V=M;for(let ot=0;ot<O;ot++){let st=T[ot];M=M.concat(st)}function G(ot,st,rt){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(st,rt)}let H=M.length;function D(ot,st,rt){let nt,xt,ft,St=ot.x-st.x,Zt=ot.y-st.y,Jt=rt.x-ot.x,P=rt.y-ot.y,R=St*St+Zt*Zt,Y=St*P-Zt*Jt;if(Math.abs(Y)>Number.EPSILON){let tt=Math.sqrt(R),ut=Math.sqrt(Jt*Jt+P*P),it=st.x-Zt/tt,Nt=st.y+St/tt,Mt=rt.x-P/ut,Ft=rt.y+Jt/ut,It=((Mt-it)*P-(Ft-Nt)*Jt)/(St*P-Zt*Jt);nt=it+St*It-ot.x,xt=Nt+Zt*It-ot.y;let gt=nt*nt+xt*xt;if(gt<=2)return new pt(nt,xt);ft=Math.sqrt(gt/2)}else{let tt=!1;St>Number.EPSILON?Jt>Number.EPSILON&&(tt=!0):St<-Number.EPSILON?Jt<-Number.EPSILON&&(tt=!0):Math.sign(Zt)===Math.sign(P)&&(tt=!0),tt?(nt=-Zt,xt=St,ft=Math.sqrt(R)):(nt=St,xt=Zt,ft=Math.sqrt(R/2))}return new pt(nt/ft,xt/ft)}let C=[];for(let ot=0,st=V.length,rt=st-1,nt=ot+1;ot<st;ot++,rt++,nt++)rt===st&&(rt=0),nt===st&&(nt=0),C[ot]=D(V[ot],V[rt],V[nt]);let N=[],B,Z=C.concat();for(let ot=0,st=O;ot<st;ot++){let rt=T[ot];B=[];for(let nt=0,xt=rt.length,ft=xt-1,St=nt+1;nt<xt;nt++,ft++,St++)ft===xt&&(ft=0),St===xt&&(St=0),B[nt]=D(rt[nt],rt[ft],rt[St]);N.push(B),Z=Z.concat(B)}let K;if(m===0)K=Xr.triangulateShape(V,T);else{let ot=[],st=[];for(let rt=0;rt<m;rt++){let nt=rt/m,xt=d*Math.cos(nt*Math.PI/2),ft=g*Math.sin(nt*Math.PI/2)+_;for(let St=0,Zt=V.length;St<Zt;St++){let Jt=G(V[St],C[St],ft);ct(Jt.x,Jt.y,-xt),nt===0&&ot.push(Jt)}for(let St=0,Zt=O;St<Zt;St++){let Jt=T[St];B=N[St];let P=[];for(let R=0,Y=Jt.length;R<Y;R++){let tt=G(Jt[R],B[R],ft);ct(tt.x,tt.y,-xt),nt===0&&P.push(tt)}nt===0&&st.push(P)}}K=Xr.triangulateShape(ot,st)}let at=K.length,dt=g+_;for(let ot=0;ot<H;ot++){let st=f?G(M[ot],Z[ot],dt):M[ot];v?(S.copy(y.normals[0]).multiplyScalar(st.x),b.copy(y.binormals[0]).multiplyScalar(st.y),E.copy(x[0]).add(S).add(b),ct(E.x,E.y,E.z)):ct(st.x,st.y,0)}for(let ot=1;ot<=h;ot++)for(let st=0;st<H;st++){let rt=f?G(M[st],Z[st],dt):M[st];v?(S.copy(y.normals[ot]).multiplyScalar(rt.x),b.copy(y.binormals[ot]).multiplyScalar(rt.y),E.copy(x[ot]).add(S).add(b),ct(E.x,E.y,E.z)):ct(rt.x,rt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){let st=ot/m,rt=d*Math.cos(st*Math.PI/2),nt=g*Math.sin(st*Math.PI/2)+_;for(let xt=0,ft=V.length;xt<ft;xt++){let St=G(V[xt],C[xt],nt);ct(St.x,St.y,u+rt)}for(let xt=0,ft=T.length;xt<ft;xt++){let St=T[xt];B=N[xt];for(let Zt=0,Jt=St.length;Zt<Jt;Zt++){let P=G(St[Zt],B[Zt],nt);v?ct(P.x,P.y+x[h-1].y,x[h-1].x+rt):ct(P.x,P.y,u+rt)}}}W(),$();function W(){let ot=r.length/3;if(f){let st=0,rt=H*st;for(let nt=0;nt<at;nt++){let xt=K[nt];J(xt[2]+rt,xt[1]+rt,xt[0]+rt)}st=h+m*2,rt=H*st;for(let nt=0;nt<at;nt++){let xt=K[nt];J(xt[0]+rt,xt[1]+rt,xt[2]+rt)}}else{for(let st=0;st<at;st++){let rt=K[st];J(rt[2],rt[1],rt[0])}for(let st=0;st<at;st++){let rt=K[st];J(rt[0]+H*h,rt[1]+H*h,rt[2]+H*h)}}i.addGroup(ot,r.length/3-ot,0)}function $(){let ot=r.length/3,st=0;lt(V,st),st+=V.length;for(let rt=0,nt=T.length;rt<nt;rt++){let xt=T[rt];lt(xt,st),st+=xt.length}i.addGroup(ot,r.length/3-ot,1)}function lt(ot,st){let rt=ot.length;for(;--rt>=0;){let nt=rt,xt=rt-1;xt<0&&(xt=ot.length-1);for(let ft=0,St=h+m*2;ft<St;ft++){let Zt=H*ft,Jt=H*(ft+1),P=st+nt+Zt,R=st+xt+Zt,Y=st+xt+Jt,tt=st+nt+Jt;mt(P,R,Y,tt)}}}function ct(ot,st,rt){l.push(ot),l.push(st),l.push(rt)}function J(ot,st,rt){Ut(ot),Ut(st),Ut(rt);let nt=r.length/3,xt=A.generateTopUV(i,r,nt-3,nt-2,nt-1);U(xt[0]),U(xt[1]),U(xt[2])}function mt(ot,st,rt,nt){Ut(ot),Ut(st),Ut(nt),Ut(st),Ut(rt),Ut(nt);let xt=r.length/3,ft=A.generateSideWallUV(i,r,xt-6,xt-3,xt-2,xt-1);U(ft[0]),U(ft[1]),U(ft[3]),U(ft[1]),U(ft[2]),U(ft[3])}function Ut(ot){r.push(l[ot*3+0]),r.push(l[ot*3+1]),r.push(l[ot*3+2])}function U(ot){s.push(ot.x),s.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return qm(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new dl[r.type]().fromJSON(r)),new n(i,t.options)}},Xm={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new pt(s,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(f,1-g),new pt(_,1-p)]:[new pt(a,1-l),new pt(h,1-u),new pt(d,1-g),new pt(m,1-p)]}};function qm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zs=class n extends de{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=se(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new z,f=new pt,d=new z,g=new z,_=new z,m=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let A=0;A<=e;A++){let x=i+A*h*r,v=Math.sin(x),y=Math.cos(x);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*y,o.push(u.x,u.y,u.z),f.x=A/e,f.y=b/(t.length-1),a.push(f.x,f.y);let S=l[3*b+0]*v,E=l[3*b+1],w=l[3*b+0]*y;c.push(S,E,w)}}for(let A=0;A<e;A++)for(let x=0;x<t.length-1;x++){let v=x+A*t.length,y=v,b=v+t.length,S=v+t.length+1,E=v+1;s.push(y,b,E),s.push(S,E,b)}this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Fi=class n extends de{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let A=p*f-o;for(let x=0;x<c;x++){let v=x*u-s;g.push(v,-A,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){let x=A+c*p,v=A+c*(p+1),y=A+1+c*(p+1),b=A+1+c*p;d.push(x,v,b),d.push(v,y,b)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var rr=class n extends de{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let A=[],x=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let b=y/e;u.x=-t*Math.cos(r+b*s)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(r+b*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(b+v,1-x),A.push(c++)}h.push(A)}for(let p=0;p<i;p++)for(let A=0;A<e;A++){let x=h[p][A+1],v=h[p][A],y=h[p+1][A],b=h[p+1][A+1];(p!==0||o>0)&&d.push(x,v,b),(p!==i-1||l<Math.PI)&&d.push(v,y,b)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ks=class n extends de{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new z,u=new z,f=new z;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let _=g/r*s,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let _=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,A=(r+1)*d+g;o.push(_,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Yo=class n extends de{constructor(t=new ko(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new pt,h=new z,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function _(){for(let x=0;x<e;x++)m(x);m(s===!1?e:0),A(),p()}function m(x){h=t.getPointAt(x/e,h);let v=o.normals[x],y=o.binormals[x];for(let b=0;b<=r;b++){let S=b/r*Math.PI*2,E=Math.sin(S),w=-Math.cos(S);l.x=w*v.x+E*y.x,l.y=w*v.y+E*y.y,l.z=w*v.z+E*y.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=r;v++){let y=(r+1)*(x-1)+(v-1),b=(r+1)*x+(v-1),S=(r+1)*x+v,E=(r+1)*(x-1)+v;g.push(y,b,E),g.push(b,S,E)}}function A(){for(let x=0;x<=e;x++)for(let v=0;v<=r;v++)c.x=x/e,c.y=v/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new dl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ni=class extends Mr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sr=class extends Mr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ml=class extends Mr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ym(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var rs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gl=class extends rs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:s=t,a=2*e-i;break;case gh:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:o=t,l=2*i-e;break;case gh:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(r-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,A=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*_+.5*g,v=d*m-d*_;for(let y=0;y!==a;++y)s[y]=p*o[h+y]+A*o[c+y]+x*o[l+y]+v*o[u+y];return s}},xl=class extends rs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},vl=class extends rs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qa(e,this.TimeBufferType),this.values=Qa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qa(t.times,Array),values:Qa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Ym(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===tl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=rl;var wr=class extends Gn{constructor(t,e,i){super(t,e,i)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Po;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Gn{constructor(t,e,i,r){super(t,e,i,r)}};_l.prototype.ValueTypeName="color";var yl=class extends Gn{constructor(t,e,i,r){super(t,e,i,r)}};yl.prototype.ValueTypeName="number";var bl=class extends rs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ee.slerpFlat(s,0,o,c-a,o,c,l);return s}},Zo=class extends Gn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Gn{constructor(t,e,i){super(t,e,i)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Po;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Gn{constructor(t,e,i,r){super(t,e,i,r)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},M0=new Sl,wl=class{constructor(t){this.manager=t!==void 0?t:M0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni=class extends Oo{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var xi=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Tl=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Wh="\\[\\]\\.:\\/",Zm=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",Km="[^"+Wh.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",Xh),Jm=/(WCOD+)?/.source.replace("WCOD",Km),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),tg=new RegExp("^"+$m+Jm+jm+Qm+"$"),eg=["material","materials","bones","map"],Mh=class{constructor(t,e,i){let r=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(t){let e=tg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);eg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Mh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hb=new Float32Array(1);var Cf=new ee,Ko=class{constructor(t,e,i=0,r=1/0){this.ray=new $r(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cf),this}intersectObject(t,e=!0,i=[]){return Sh(t,this,i,e),i.sort(Rf),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Sh(t[r],this,i,e);return i.sort(Rf),i}};function Rf(n,t){return n.distance-t.distance}function Sh(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Sh(s[o],t,e,!0)}}var $s=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $o=class extends Ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function qh(n,t,e,i){let r=ng(i);switch(e){case Fh:return n*t;case to:return n*t/r.components*r.byteLength;case Gl:return n*t/r.components*r.byteLength;case Oh:return n*t*2/r.components*r.byteLength;case Hl:return n*t*2/r.components*r.byteLength;case Nh:return n*t*3/r.components*r.byteLength;case In:return n*t*4/r.components*r.byteLength;case kl:return n*t*4/r.components*r.byteLength;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case Zl:case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case uc:case fc:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ng(n){switch(n){case ii:case Ph:return{byteLength:1,components:1};case Js:case Lh:case Vi:return{byteLength:2,components:1};case zl:case Vl:return{byteLength:2,components:4};case zi:case Bl:case Sn:return{byteLength:4,components:1};case Dh:case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function q0(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function cg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e1=`uniform bool receiveShadow;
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
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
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
#endif`,l1=`struct PhysicalMaterial {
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
}`,c1=`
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,D1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,Q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,xx=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Ix=`#define NORMAL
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
}`,Px=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
}`,Fx=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Ox=`uniform float size;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:fg,alphamap_pars_fragment:dg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:xg,batching_pars_vertex:vg,batching_vertex:_g,begin_vertex:yg,beginnormal_vertex:bg,bsdfs:Mg,iridescence_fragment:Sg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Cg,color_fragment:Rg,color_pars_fragment:Ig,color_pars_vertex:Pg,color_vertex:Lg,common:Dg,cube_uv_reflection_fragment:Ug,defaultnormal_vertex:Fg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Og,emissivemap_fragment:Bg,emissivemap_pars_fragment:zg,colorspace_fragment:Vg,colorspace_pars_fragment:Gg,envmap_fragment:Hg,envmap_common_pars_fragment:kg,envmap_pars_fragment:Wg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:n1,envmap_vertex:qg,fog_vertex:Yg,fog_pars_vertex:Zg,fog_fragment:Kg,fog_pars_fragment:$g,gradientmap_pars_fragment:Jg,lightmap_pars_fragment:jg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:t1,lights_pars_begin:e1,lights_toon_fragment:i1,lights_toon_pars_fragment:r1,lights_phong_fragment:s1,lights_phong_pars_fragment:o1,lights_physical_fragment:a1,lights_physical_pars_fragment:l1,lights_fragment_begin:c1,lights_fragment_maps:h1,lights_fragment_end:u1,logdepthbuf_fragment:f1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:g1,map_pars_fragment:x1,map_particle_fragment:v1,map_particle_pars_fragment:_1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:b1,morphinstance_vertex:M1,morphcolor_vertex:S1,morphnormal_vertex:w1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:E1,normal_fragment_maps:C1,normal_pars_fragment:R1,normal_pars_vertex:I1,normal_vertex:P1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:D1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:N1,opaque_fragment:O1,packing:B1,premultiplied_alpha_fragment:z1,project_vertex:V1,dithering_fragment:G1,dithering_pars_fragment:H1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:q1,shadowmap_vertex:Y1,shadowmask_pars_fragment:Z1,skinbase_vertex:K1,skinning_pars_vertex:$1,skinning_vertex:J1,skinnormal_vertex:j1,specularmap_fragment:Q1,specularmap_pars_fragment:tx,tonemapping_fragment:ex,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:rx,uv_pars_fragment:sx,uv_pars_vertex:ox,uv_vertex:ax,worldpos_vertex:lx,background_vert:cx,background_frag:hx,backgroundCube_vert:ux,backgroundCube_frag:fx,cube_vert:dx,cube_frag:px,depth_vert:mx,depth_frag:gx,distanceRGBA_vert:xx,distanceRGBA_frag:vx,equirect_vert:_x,equirect_frag:yx,linedashed_vert:bx,linedashed_frag:Mx,meshbasic_vert:Sx,meshbasic_frag:wx,meshlambert_vert:Tx,meshlambert_frag:Ax,meshmatcap_vert:Ex,meshmatcap_frag:Cx,meshnormal_vert:Rx,meshnormal_frag:Ix,meshphong_vert:Px,meshphong_frag:Lx,meshphysical_vert:Dx,meshphysical_frag:Ux,meshtoon_vert:Fx,meshtoon_frag:Nx,points_vert:Ox,points_frag:Bx,shadow_vert:zx,shadow_frag:Vx,sprite_vert:Gx,sprite_frag:Hx},Et={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Gi={basic:{uniforms:vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new $t(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:vn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:vn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:vn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new $t(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:vn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:vn([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:vn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:vn([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:vn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:vn([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:vn([Et.common,Et.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:vn([Et.lights,Et.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Gi.physical={uniforms:vn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var vc={r:0,b:0,g:0},cs=new an,kx=new ee;function Wx(n,t,e,i,r,s,o){let a=new $t(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1,y=g(x);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===jo)?(h===void 0&&(h=new Ie(new gi(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:ls(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),cs.copy(v.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(cs)),h.material.toneMapped=he.getTransfer(y.colorSpace)!==be,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ie(new Fi(2,2),new Cn({name:"BackgroundMaterial",uniforms:ls(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=he.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(vc,Hh(n)),i.buffers.color.setClear(vc.r,vc.g,vc.b,v,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:A}}function Xx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(M,T,L,F,O){let V=!1,G=u(F,L,T);s!==G&&(s=G,c(s.object)),V=d(M,F,L,O),V&&g(M,F,L,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(M,T,L,F),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,T,L){let F=L.wireframe===!0,O=i[M.id];O===void 0&&(O={},i[M.id]=O);let V=O[T.id];V===void 0&&(V={},O[T.id]=V);let G=V[F];return G===void 0&&(G=f(l()),V[F]=G),G}function f(M){let T=[],L=[],F=[];for(let O=0;O<e;O++)T[O]=0,L[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:F,object:M,attributes:{},index:null}}function d(M,T,L,F){let O=s.attributes,V=T.attributes,G=0,H=L.getAttributes();for(let D in H)if(H[D].location>=0){let N=O[D],B=V[D];if(B===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),N===void 0||N.attribute!==B||B&&N.data!==B.data)return!0;G++}return s.attributesNum!==G||s.index!==F}function g(M,T,L,F){let O={},V=T.attributes,G=0,H=L.getAttributes();for(let D in H)if(H[D].location>=0){let N=V[D];N===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(N=M.instanceColor));let B={};B.attribute=N,N&&N.data&&(B.data=N.data),O[D]=B,G++}s.attributes=O,s.attributesNum=G,s.index=F}function _(){let M=s.newAttributes;for(let T=0,L=M.length;T<L;T++)M[T]=0}function m(M){p(M,0)}function p(M,T){let L=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;L[M]=1,F[M]===0&&(n.enableVertexAttribArray(M),F[M]=1),O[M]!==T&&(n.vertexAttribDivisor(M,T),O[M]=T)}function A(){let M=s.newAttributes,T=s.enabledAttributes;for(let L=0,F=T.length;L<F;L++)T[L]!==M[L]&&(n.disableVertexAttribArray(L),T[L]=0)}function x(M,T,L,F,O,V,G){G===!0?n.vertexAttribIPointer(M,T,L,O,V):n.vertexAttribPointer(M,T,L,F,O,V)}function v(M,T,L,F){_();let O=F.attributes,V=L.getAttributes(),G=T.defaultAttributeValues;for(let H in V){let D=V[H];if(D.location>=0){let C=O[H];if(C===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(C=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(C=M.instanceColor)),C!==void 0){let N=C.normalized,B=C.itemSize,Z=t.get(C);if(Z===void 0)continue;let K=Z.buffer,at=Z.type,dt=Z.bytesPerElement,W=at===n.INT||at===n.UNSIGNED_INT||C.gpuType===Bl;if(C.isInterleavedBufferAttribute){let $=C.data,lt=$.stride,ct=C.offset;if($.isInstancedInterleavedBuffer){for(let J=0;J<D.locationSize;J++)p(D.location+J,$.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let J=0;J<D.locationSize;J++)m(D.location+J);n.bindBuffer(n.ARRAY_BUFFER,K);for(let J=0;J<D.locationSize;J++)x(D.location+J,B/D.locationSize,at,N,lt*dt,(ct+B/D.locationSize*J)*dt,W)}else{if(C.isInstancedBufferAttribute){for(let $=0;$<D.locationSize;$++)p(D.location+$,C.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let $=0;$<D.locationSize;$++)m(D.location+$);n.bindBuffer(n.ARRAY_BUFFER,K);for(let $=0;$<D.locationSize;$++)x(D.location+$,B/D.locationSize,at,N,B*dt,B/D.locationSize*$*dt,W)}}else if(G!==void 0){let N=G[H];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(D.location,N);break;case 3:n.vertexAttrib3fv(D.location,N);break;case 4:n.vertexAttrib4fv(D.location,N);break;default:n.vertexAttrib1fv(D.location,N)}}}}A()}function y(){E();for(let M in i){let T=i[M];for(let L in T){let F=T[L];for(let O in F)h(F[O].object),delete F[O];delete T[L]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;let T=i[M.id];for(let L in T){let F=T[L];for(let O in F)h(F[O].object),delete F[O];delete T[L]}delete i[M.id]}function S(M){for(let T in i){let L=i[T];if(L[M.id]===void 0)continue;let F=L[M.id];for(let O in F)h(F[O].object),delete F[O];delete L[M.id]}}function E(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:A}}function qx(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yx(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==In&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ii&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Sn&&!E)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:y,maxSamples:b}}function Zx(n){let t=this,e=null,i=0,r=!1,s=!1,o=new ti,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let A=s?0:i,x=A*4,v=p.clippingState||null;l.value=v,v=h(g,f,x,d);for(let y=0;y!==x;++y)v[y]=e[y];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(A,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Kx(n){let t=new WeakMap;function e(o,a){return a===Fl?o.mapping=ss:a===Nl&&(o.mapping=os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fl||a===Nl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new cl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var no=4,S0=[.125,.215,.35,.446,.526,.582],fs=20,Yh=new Ni,w0=new $t,Zh=null,Kh=0,$h=0,Jh=!1,us=(1+Math.sqrt(5))/2,eo=1/us,T0=[new z(-us,eo,0),new z(us,eo,0),new z(-eo,0,us),new z(eo,0,us),new z(0,us,-eo),new z(0,us,eo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],$x=new z,ro=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=$x}=s;Zh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zh,Kh,$h),this._renderer.xr.enabled=Jh,t.scissorTest=!1,_c(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),$h=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Vi,format:In,colorSpace:Zr,depthBuffer:!1},r=A0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=A0(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jx(s)),this._blurMaterial=jx(s,t,e)}return r}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Yh)}_sceneToCubeUV(t,e,i,r,s){let l=new An(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(w0),u.toneMapping=sr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let _=new mi({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new Ie(new gi,_),p=!1,A=t.background;A?A.isColor&&(_.color.copy(A),t.background=null,p=!0):(_.color.copy(w0),p=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[x],s.y,s.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[x]));let y=this._cubeSize;_c(r,v*y,x>2?y:0,y,y),u.setRenderTarget(r),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=A}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===ss||t.mapping===os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=C0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=E0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;_c(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Yh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=T0[(r-s-1)%T0.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*fs-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):fs;m>fs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);let p=[],A=0;for(let S=0;S<fs;++S){let E=S/_,w=Math.exp(-E*E/2);p.push(w),S===0?A+=w:S<m&&(A+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/A;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let v=this._sizeLods[r],y=3*v*(r>x-no?r-x+no:0),b=4*(this._cubeSize-v);_c(e,y,b,3*v,2*v),l.setRenderTarget(e),l.render(u,Yh)}};function Jx(n){let t=[],e=[],i=[],r=n,s=n-no+1+S0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-no?l=S0[o-n+no-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,A=new Float32Array(_*g*d),x=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){let S=b%3*2/3-1,E=b>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];A.set(w,_*g*b),x.set(f,m*g*b);let M=[b,b,b,b,b,b];v.set(M,p*g*b)}let y=new de;y.setAttribute("position",new Qt(A,_)),y.setAttribute("uv",new Qt(x,m)),y.setAttribute("faceIndex",new Qt(v,p)),t.push(y),r>no&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function A0(n,t,e){let i=new En(n,t,e);return i.texture.mapping=jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _c(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function jx(n,t,e){let i=new Float32Array(fs),r=new z(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:au(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function E0(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:au(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function C0(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function au(){return`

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
	`}function Qx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fl||l===Nl,h=l===ss||l===os;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ro(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new ro(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function tv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Gs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ev(n,t,e,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let A=d.array;_=d.version;for(let x=0,v=A.length;x<v;x+=3){let y=A[x+0],b=A[x+1],S=A[x+2];f.push(y,b,b,S,S,y)}}else if(g!==void 0){let A=g.array;_=g.version;for(let x=0,v=A.length/3-1;x<v;x+=3){let y=x+0,b=x+1,S=x+2;f.push(y,b,b,S,S,y)}}else return;let m=new(Gh(f)?No:Fo)(f,1);m.version=_;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function nv(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,_,0,g);let p=0;for(let A=0;A<g;A++)p+=d[A]*_[A];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function iv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function rv(n,t,e){let i=new WeakMap,r=new Ge;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,y=1;v>t.maxTextureSize&&(y=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*y*4*u),S=new Kr(b,v,y,u);S.type=Sn,S.needsUpdate=!0;let E=x*4;for(let M=0;M<u;M++){let T=m[M],L=p[M],F=A[M],O=v*y*4*M;for(let V=0;V<T.count;V++){let G=V*E;d===!0&&(r.fromBufferAttribute(T,V),b[O+G+0]=r.x,b[O+G+1]=r.y,b[O+G+2]=r.z,b[O+G+3]=0),g===!0&&(r.fromBufferAttribute(L,V),b[O+G+4]=r.x,b[O+G+5]=r.y,b[O+G+6]=r.z,b[O+G+7]=0),_===!0&&(r.fromBufferAttribute(F,V),b[O+G+8]=r.x,b[O+G+9]=r.y,b[O+G+10]=r.z,b[O+G+11]=F.itemSize===4?r.w:1)}}f={count:u,texture:S,size:new pt(v,y)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function sv(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Y0=new on,R0=new Qr(1,1),Z0=new Kr,K0=new al,$0=new Bo,I0=[],P0=[],L0=new Float32Array(16),D0=new Float32Array(9),U0=new Float32Array(4);function so(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=I0[r];if(s===void 0&&(s=new Float32Array(r),I0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mc(n,t){let e=P0[t];e===void 0&&(e=new Int32Array(t),P0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ov(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;U0.set(i),n.uniformMatrix2fv(this.addr,!1,U0),je(e,i)}}function uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;D0.set(i),n.uniformMatrix3fv(this.addr,!1,D0),je(e,i)}}function fv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Je(e,i))return;L0.set(i),n.uniformMatrix4fv(this.addr,!1,L0),je(e,i)}}function dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function bv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(R0.compareFunction=ra,s=R0):s=Y0,e.setTexture2D(t||s,r)}function Mv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||K0,r)}function Sv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||$0,r)}function wv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Z0,r)}function Tv(n){switch(n){case 5126:return ov;case 35664:return av;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return vv;case 36295:return _v;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return wv}}function Av(n,t){n.uniform1fv(this.addr,t)}function Ev(n,t){let e=so(t,this.size,2);n.uniform2fv(this.addr,e)}function Cv(n,t){let e=so(t,this.size,3);n.uniform3fv(this.addr,e)}function Rv(n,t){let e=so(t,this.size,4);n.uniform4fv(this.addr,e)}function Iv(n,t){let e=so(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Pv(n,t){let e=so(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Lv(n,t){let e=so(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Dv(n,t){n.uniform1iv(this.addr,t)}function Uv(n,t){n.uniform2iv(this.addr,t)}function Fv(n,t){n.uniform3iv(this.addr,t)}function Nv(n,t){n.uniform4iv(this.addr,t)}function Ov(n,t){n.uniform1uiv(this.addr,t)}function Bv(n,t){n.uniform2uiv(this.addr,t)}function zv(n,t){n.uniform3uiv(this.addr,t)}function Vv(n,t){n.uniform4uiv(this.addr,t)}function Gv(n,t,e){let i=this.cache,r=t.length,s=Mc(e,r);Je(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Y0,s[o])}function Hv(n,t,e){let i=this.cache,r=t.length,s=Mc(e,r);Je(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||K0,s[o])}function kv(n,t,e){let i=this.cache,r=t.length,s=Mc(e,r);Je(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||$0,s[o])}function Wv(n,t,e){let i=this.cache,r=t.length,s=Mc(e,r);Je(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Z0,s[o])}function Xv(n){switch(n){case 5126:return Av;case 35664:return Ev;case 35665:return Cv;case 35666:return Rv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return Nv;case 5125:return Ov;case 36294:return Bv;case 36295:return zv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Wv}}var Qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tv(e.type)}},tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xv(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},jh=/(\w+)(\])?(\[|\.)?/g;function F0(n,t){n.seq.push(t),n.map[t.id]=t}function qv(n,t,e){let i=n.name,r=i.length;for(jh.lastIndex=0;;){let s=jh.exec(i),o=jh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){F0(e,c===void 0?new Qh(a,n,t):new tu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new eu(a),F0(e,u)),e=u}}}var io=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);qv(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function N0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Yv=37297,Zv=0;function Kv(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var O0=new ie;function $v(n){he._getMatrix(O0,he.workingColorSpace,n);let t=`mat3( ${O0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Lo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function B0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Kv(n.getShaderSource(t),a)}else return s}function Jv(n,t){let e=$v(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jv(n,t){let e;switch(t){case Jf:e="Linear";break;case jf:e="Reinhard";break;case Qf:e="Cineon";break;case Ul:e="ACESFilmic";break;case e0:e="AgX";break;case n0:e="Neutral";break;case t0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yc=new z;function Qv(){he.getLuminanceCoefficients(yc);let n=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function e_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function n_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function sa(n){return n!==""}function z0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function V0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(n){return n.replace(i_,s_)}var r_=new Map;function s_(n,t){let e=ae[t];if(e===void 0){let i=r_.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nu(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G0(n){return n.replace(o_,a_)}function a_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function H0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function l_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function c_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case os:t="ENVMAP_TYPE_CUBE";break;case jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function u_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rh:t="ENVMAP_BLENDING_MULTIPLY";break;case Kf:t="ENVMAP_BLENDING_MIX";break;case $f:t="ENVMAP_BLENDING_ADD";break}return t}function f_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function d_(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=l_(e),c=c_(e),h=h_(e),u=u_(e),f=f_(e),d=t_(e),g=e_(s),_=r.createProgram(),m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(m=[H0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[H0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==sr?"#define TONE_MAPPING":"",e.toneMapping!==sr?ae.tonemapping_pars_fragment:"",e.toneMapping!==sr?jv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Jv("linearToOutputTexel",e.outputColorSpace),Qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),o=nu(o),o=z0(o,e),o=V0(o,e),a=nu(a),a=z0(a,e),a=V0(a,e),o=G0(o),a=G0(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=A+m+o,v=A+p+a,y=N0(r,r.VERTEX_SHADER,x),b=N0(r,r.FRAGMENT_SHADER,v);r.attachShader(_,y),r.attachShader(_,b),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function S(T){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(_)||"",F=r.getShaderInfoLog(y)||"",O=r.getShaderInfoLog(b)||"",V=L.trim(),G=F.trim(),H=O.trim(),D=!0,C=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,y,b);else{let N=B0(r,y,"vertex"),B=B0(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+V+`
`+N+`
`+B)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||H==="")&&(C=!1);C&&(T.diagnostics={runnable:D,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(y),r.deleteShader(b),E=new io(r,_),w=n_(r,_)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,Yv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=b,this}var p_=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ru(t),e.set(t,i)),i}},ru=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(n,t,e,i,r,s,o){let a=new ks,l=new iu,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,T,L,F){let O=L.fog,V=F.geometry,G=w.isMeshStandardMaterial?L.environment:null,H=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),D=H&&H.mapping===jo?H.image.height:null,C=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let N=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,B=N!==void 0?N.length:0,Z=0;V.morphAttributes.position!==void 0&&(Z=1),V.morphAttributes.normal!==void 0&&(Z=2),V.morphAttributes.color!==void 0&&(Z=3);let K,at,dt,W;if(C){let zt=Gi[C];K=zt.vertexShader,at=zt.fragmentShader}else K=w.vertexShader,at=w.fragmentShader,l.update(w),dt=l.getVertexShaderID(w),W=l.getFragmentShaderID(w);let $=n.getRenderTarget(),lt=n.state.buffers.depth.getReversed(),ct=F.isInstancedMesh===!0,J=F.isBatchedMesh===!0,mt=!!w.map,Ut=!!w.matcap,U=!!H,ot=!!w.aoMap,st=!!w.lightMap,rt=!!w.bumpMap,nt=!!w.normalMap,xt=!!w.displacementMap,ft=!!w.emissiveMap,St=!!w.metalnessMap,Zt=!!w.roughnessMap,Jt=w.anisotropy>0,P=w.clearcoat>0,R=w.dispersion>0,Y=w.iridescence>0,tt=w.sheen>0,ut=w.transmission>0,it=Jt&&!!w.anisotropyMap,Nt=P&&!!w.clearcoatMap,Mt=P&&!!w.clearcoatNormalMap,Ft=P&&!!w.clearcoatRoughnessMap,It=Y&&!!w.iridescenceMap,gt=Y&&!!w.iridescenceThicknessMap,At=tt&&!!w.sheenColorMap,Vt=tt&&!!w.sheenRoughnessMap,Bt=!!w.specularMap,Tt=!!w.specularColorMap,ne=!!w.specularIntensityMap,k=ut&&!!w.transmissionMap,vt=ut&&!!w.thicknessMap,wt=!!w.gradientMap,Pt=!!w.alphaMap,_t=w.alphaTest>0,ht=!!w.alphaHash,et=!!w.extensions,yt=sr;w.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(yt=n.toneMapping);let Gt={shaderID:C,shaderType:w.type,shaderName:w.name,vertexShader:K,fragmentShader:at,defines:w.defines,customVertexShaderID:dt,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:J,batchingColor:J&&F._colorsTexture!==null,instancing:ct,instancingColor:ct&&F.instanceColor!==null,instancingMorph:ct&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Zr,alphaToCoverage:!!w.alphaToCoverage,map:mt,matcap:Ut,envMap:U,envMapMode:U&&H.mapping,envMapCubeUVHeight:D,aoMap:ot,lightMap:st,bumpMap:rt,normalMap:nt,displacementMap:f&&xt,emissiveMap:ft,normalMapObjectSpace:nt&&w.normalMapType===o0,normalMapTangentSpace:nt&&w.normalMapType===Bh,metalnessMap:St,roughnessMap:Zt,anisotropy:Jt,anisotropyMap:it,clearcoat:P,clearcoatMap:Nt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Ft,dispersion:R,iridescence:Y,iridescenceMap:It,iridescenceThicknessMap:gt,sheen:tt,sheenColorMap:At,sheenRoughnessMap:Vt,specularMap:Bt,specularColorMap:Tt,specularIntensityMap:ne,transmission:ut,transmissionMap:k,thicknessMap:vt,gradientMap:wt,opaque:w.transparent===!1&&w.blending===qr&&w.alphaToCoverage===!1,alphaMap:Pt,alphaTest:_t,alphaHash:ht,combine:w.combine,mapUv:mt&&_(w.map.channel),aoMapUv:ot&&_(w.aoMap.channel),lightMapUv:st&&_(w.lightMap.channel),bumpMapUv:rt&&_(w.bumpMap.channel),normalMapUv:nt&&_(w.normalMap.channel),displacementMapUv:xt&&_(w.displacementMap.channel),emissiveMapUv:ft&&_(w.emissiveMap.channel),metalnessMapUv:St&&_(w.metalnessMap.channel),roughnessMapUv:Zt&&_(w.roughnessMap.channel),anisotropyMapUv:it&&_(w.anisotropyMap.channel),clearcoatMapUv:Nt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:At&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(w.sheenRoughnessMap.channel),specularMapUv:Bt&&_(w.specularMap.channel),specularColorMapUv:Tt&&_(w.specularColorMap.channel),specularIntensityMapUv:ne&&_(w.specularIntensityMap.channel),transmissionMapUv:k&&_(w.transmissionMap.channel),thicknessMapUv:vt&&_(w.thicknessMap.channel),alphaMapUv:Pt&&_(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(nt||Jt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(mt||Pt),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Z,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:mt&&w.map.isVideoTexture===!0&&he.getTransfer(w.map.colorSpace)===be,decodeVideoTextureEmissive:ft&&w.emissiveMap.isVideoTexture===!0&&he.getTransfer(w.emissiveMap.colorSpace)===be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Be,flipSided:w.side===Mn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:et&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&w.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)M.push(T),M.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(A(M,w),x(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function A(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=g[w.type],T;if(M){let L=Gi[M];T=x0.clone(L.uniforms)}else T=w.uniforms;return T}function y(w,M){let T;for(let L=0,F=h.length;L<F;L++){let O=h[L];if(O.cacheKey===M){T=O,++T.usedTimes;break}}return T===void 0&&(T=new d_(n,M,w,s),h.push(T)),T}function b(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function g_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function x_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function k0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function W0(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||x_),i.length>1&&i.sort(f||k0),r.length>1&&r.sort(f||k0)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function v_(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new W0,n.set(i,[o])):r>=s.length?(o=new W0,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function __(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new $t};break;case"SpotLight":e={position:new z,direction:new z,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var b_=0;function M_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function S_(n){let t=new __,e=y_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let r=new z,s=new ee,o=new ee;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,A=0,x=0,v=0,y=0,b=0,S=0;c.sort(M_);for(let w=0,M=c.length;w<M;w++){let T=c[w],L=T.color,F=T.intensity,O=T.distance,V=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=L.r*F,u+=L.g*F,f+=L.b*F;else if(T.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(T.sh.coefficients[G],F);S++}else if(T.isDirectionalLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let H=T.shadow,D=e.get(T);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=T.shadow.matrix,A++}i.directional[d]=G,d++}else if(T.isSpotLight){let G=t.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(L).multiplyScalar(F),G.distance=O,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,i.spot[_]=G;let H=T.shadow;if(T.map&&(i.spotLightMap[y]=T.map,y++,H.updateMatrices(T),T.castShadow&&b++),i.spotLightMatrix[_]=H.matrix,T.castShadow){let D=e.get(T);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=V,v++}_++}else if(T.isRectAreaLight){let G=t.get(T);G.color.copy(L).multiplyScalar(F),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=G,m++}else if(T.isPointLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let H=T.shadow,D=e.get(T);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,D.shadowCameraNear=H.camera.near,D.shadowCameraFar=H.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=T.shadow.matrix,x++}i.point[g]=G,g++}else if(T.isHemisphereLight){let G=t.get(T);G.skyColor.copy(T.color).multiplyScalar(F),G.groundColor.copy(T.groundColor).multiplyScalar(F),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==A||E.numPointShadows!==x||E.numSpotShadows!==v||E.numSpotMaps!==y||E.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,E.directionalLength=d,E.pointLength=g,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=A,E.numPointShadows=x,E.numSpotShadows=v,E.numSpotMaps=y,E.numLightProbes=S,i.version=b_++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let x=c[p];if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function X0(n){let t=new S_(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function w_(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new X0(n),t.set(r,[a])):s>=o.length?(a=new X0(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`;function E_(n,t,e){let i=new jr,r=new pt,s=new pt,o=new Ge,a=new Sr({depthPacking:s0}),l=new ml,c={},h=e.maxTextureSize,u={[pi]:Mn,[Mn]:pi,[Be]:Be},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let p=this.type;this.render=function(b,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),L=n.state;L.setBlending(vi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=p!==Oi&&this.type===Oi,O=p===Oi&&this.type!==Oi;for(let V=0,G=b.length;V<G;V++){let H=b[V],D=H.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let C=D.getFrameExtents();if(r.multiply(C),s.copy(D.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/C.x),r.x=s.x*C.x,D.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/C.y),r.y=s.y*C.y,D.mapSize.y=s.y)),D.map===null||F===!0||O===!0){let B=this.type!==Oi?{minFilter:sn,magFilter:sn}:{};D.map!==null&&D.map.dispose(),D.map=new En(r.x,r.y,B),D.map.texture.name=H.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let N=D.getViewportCount();for(let B=0;B<N;B++){let Z=D.getViewport(B);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),L.viewport(o),D.updateMatrices(H,B),i=D.getFrustum(),v(S,E,D.camera,H,this.type)}D.isPointLightShadow!==!0&&this.type===Oi&&A(D,E),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,T)};function A(b,S){let E=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new En(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(S,null,E,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(S,null,E,d,_,null)}function x(b,S,E,w){let M=null,T=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)M=T;else if(M=E.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=M.uuid,F=S.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let V=O[F];V===void 0&&(V=M.clone(),O[F]=V,S.addEventListener("dispose",y)),M=V}if(M.visible=S.visible,M.wireframe=S.wireframe,w===Oi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=n.properties.get(M);L.light=E}return M}function v(b,S,E,w,M){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Oi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let F=t.update(b),O=b.material;if(Array.isArray(O)){let V=F.groups;for(let G=0,H=V.length;G<H;G++){let D=V[G],C=O[D.materialIndex];if(C&&C.visible){let N=x(b,C,w,M);b.onBeforeShadow(n,b,S,E,F,N,D),n.renderBufferDirect(E,null,F,N,b,D),b.onAfterShadow(n,b,S,E,F,N,D)}}}else if(O.visible){let V=x(b,O,w,M);b.onBeforeShadow(n,b,S,E,F,V,null),n.renderBufferDirect(E,null,F,V,b,null),b.onAfterShadow(n,b,S,E,F,V,null)}}let L=b.children;for(let F=0,O=L.length;F<O;F++)v(L[F],S,E,w,M)}function y(b){b.target.removeEventListener("dispose",y);for(let E in c){let w=c[E],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var C_={[El]:Cl,[Rl]:Ll,[Il]:Dl,[Yr]:Pl,[Cl]:El,[Ll]:Rl,[Dl]:Il,[Pl]:Yr};function R_(n,t){function e(){let k=!1,vt=new Ge,wt=null,Pt=new Ge(0,0,0,0);return{setMask:function(_t){wt!==_t&&!k&&(n.colorMask(_t,_t,_t,_t),wt=_t)},setLocked:function(_t){k=_t},setClear:function(_t,ht,et,yt,Gt){Gt===!0&&(_t*=yt,ht*=yt,et*=yt),vt.set(_t,ht,et,yt),Pt.equals(vt)===!1&&(n.clearColor(_t,ht,et,yt),Pt.copy(vt))},reset:function(){k=!1,wt=null,Pt.set(-1,0,0,0)}}}function i(){let k=!1,vt=!1,wt=null,Pt=null,_t=null;return{setReversed:function(ht){if(vt!==ht){let et=t.get("EXT_clip_control");ht?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),vt=ht;let yt=_t;_t=null,this.setClear(yt)}},getReversed:function(){return vt},setTest:function(ht){ht?$(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(ht){wt!==ht&&!k&&(n.depthMask(ht),wt=ht)},setFunc:function(ht){if(vt&&(ht=C_[ht]),Pt!==ht){switch(ht){case El:n.depthFunc(n.NEVER);break;case Cl:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=ht}},setLocked:function(ht){k=ht},setClear:function(ht){_t!==ht&&(vt&&(ht=1-ht),n.clearDepth(ht),_t=ht)},reset:function(){k=!1,wt=null,Pt=null,_t=null,vt=!1}}}function r(){let k=!1,vt=null,wt=null,Pt=null,_t=null,ht=null,et=null,yt=null,Gt=null;return{setTest:function(zt){k||(zt?$(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(zt){vt!==zt&&!k&&(n.stencilMask(zt),vt=zt)},setFunc:function(zt,ge,Le){(wt!==zt||Pt!==ge||_t!==Le)&&(n.stencilFunc(zt,ge,Le),wt=zt,Pt=ge,_t=Le)},setOp:function(zt,ge,Le){(ht!==zt||et!==ge||yt!==Le)&&(n.stencilOp(zt,ge,Le),ht=zt,et=ge,yt=Le)},setLocked:function(zt){k=zt},setClear:function(zt){Gt!==zt&&(n.clearStencil(zt),Gt=zt)},reset:function(){k=!1,vt=null,wt=null,Pt=null,_t=null,ht=null,et=null,yt=null,Gt=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,A=null,x=null,v=null,y=null,b=null,S=new $t(0,0,0),E=0,w=!1,M=null,T=null,L=null,F=null,O=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,H=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=H>=1):D.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=H>=2);let C=null,N={},B=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),K=new Ge().fromArray(B),at=new Ge().fromArray(Z);function dt(k,vt,wt,Pt){let _t=new Uint8Array(4),ht=n.createTexture();n.bindTexture(k,ht),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<wt;et++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(vt+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return ht}let W={};W[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Yr),rt(!1),nt(wh),$(n.CULL_FACE),ot(vi);function $(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function lt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ct(k,vt){return u[k]!==vt?(n.bindFramebuffer(k,vt),u[k]=vt,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function J(k,vt){let wt=d,Pt=!1;if(k){wt=f.get(vt),wt===void 0&&(wt=[],f.set(vt,wt));let _t=k.textures;if(wt.length!==_t.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,et=_t.length;ht<et;ht++)wt[ht]=n.COLOR_ATTACHMENT0+ht;wt.length=_t.length,Pt=!0}}else wt[0]!==n.BACK&&(wt[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(wt)}function mt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let Ut={[Ci]:n.FUNC_ADD,[Df]:n.FUNC_SUBTRACT,[Uf]:n.FUNC_REVERSE_SUBTRACT};Ut[Ff]=n.MIN,Ut[Nf]=n.MAX;let U={[Of]:n.ZERO,[Jo]:n.ONE,[Bf]:n.SRC_COLOR,[el]:n.SRC_ALPHA,[Wf]:n.SRC_ALPHA_SATURATE,[Hf]:n.DST_COLOR,[Vf]:n.DST_ALPHA,[zf]:n.ONE_MINUS_SRC_COLOR,[nl]:n.ONE_MINUS_SRC_ALPHA,[kf]:n.ONE_MINUS_DST_COLOR,[Gf]:n.ONE_MINUS_DST_ALPHA,[Xf]:n.CONSTANT_COLOR,[qf]:n.ONE_MINUS_CONSTANT_COLOR,[Yf]:n.CONSTANT_ALPHA,[Zf]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(k,vt,wt,Pt,_t,ht,et,yt,Gt,zt){if(k===vi){_===!0&&(lt(n.BLEND),_=!1);return}if(_===!1&&($(n.BLEND),_=!0),k!==Al){if(k!==m||zt!==w){if((p!==Ci||v!==Ci)&&(n.blendEquation(n.FUNC_ADD),p=Ci,v=Ci),zt)switch(k){case qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,x=null,y=null,b=null,S.set(0,0,0),E=0,m=k,w=zt}return}_t=_t||vt,ht=ht||wt,et=et||Pt,(vt!==p||_t!==v)&&(n.blendEquationSeparate(Ut[vt],Ut[_t]),p=vt,v=_t),(wt!==A||Pt!==x||ht!==y||et!==b)&&(n.blendFuncSeparate(U[wt],U[Pt],U[ht],U[et]),A=wt,x=Pt,y=ht,b=et),(yt.equals(S)===!1||Gt!==E)&&(n.blendColor(yt.r,yt.g,yt.b,Gt),S.copy(yt),E=Gt),m=k,w=!1}function st(k,vt){k.side===Be?lt(n.CULL_FACE):$(n.CULL_FACE);let wt=k.side===Mn;vt&&(wt=!wt),rt(wt),k.blending===qr&&k.transparent===!1?ot(vi):ot(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let Pt=k.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ft(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function nt(k){k!==If?($(n.CULL_FACE),k!==T&&(k===wh?n.cullFace(n.BACK):k===Pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),T=k}function xt(k){k!==L&&(G&&n.lineWidth(k),L=k)}function ft(k,vt,wt){k?($(n.POLYGON_OFFSET_FILL),(F!==vt||O!==wt)&&(n.polygonOffset(vt,wt),F=vt,O=wt)):lt(n.POLYGON_OFFSET_FILL)}function St(k){k?$(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function Zt(k){k===void 0&&(k=n.TEXTURE0+V-1),C!==k&&(n.activeTexture(k),C=k)}function Jt(k,vt,wt){wt===void 0&&(C===null?wt=n.TEXTURE0+V-1:wt=C);let Pt=N[wt];Pt===void 0&&(Pt={type:void 0,texture:void 0},N[wt]=Pt),(Pt.type!==k||Pt.texture!==vt)&&(C!==wt&&(n.activeTexture(wt),C=wt),n.bindTexture(k,vt||W[k]),Pt.type=k,Pt.texture=vt)}function P(){let k=N[C];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(k){K.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function Vt(k){at.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),at.copy(k))}function Bt(k,vt){let wt=c.get(vt);wt===void 0&&(wt=new WeakMap,c.set(vt,wt));let Pt=wt.get(k);Pt===void 0&&(Pt=n.getUniformBlockIndex(vt,k.name),wt.set(k,Pt))}function Tt(k,vt){let Pt=c.get(vt).get(k);l.get(vt)!==Pt&&(n.uniformBlockBinding(vt,Pt,k.__bindingPointIndex),l.set(vt,Pt))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},C=null,N={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,A=null,x=null,v=null,y=null,b=null,S=new $t(0,0,0),E=0,w=!1,M=null,T=null,L=null,F=null,O=null,K.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:lt,bindFramebuffer:ct,drawBuffers:J,useProgram:mt,setBlending:ot,setMaterial:st,setFlipSided:rt,setCullFace:nt,setLineWidth:xt,setPolygonOffset:ft,setScissorTest:St,activeTexture:Zt,bindTexture:Jt,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:Y,texImage2D:It,texImage3D:gt,updateUBOMapping:Bt,uniformBlockBinding:Tt,texStorage2D:Mt,texStorage3D:Ft,texSubImage2D:tt,texSubImage3D:ut,compressedTexSubImage2D:it,compressedTexSubImage3D:Nt,scissor:At,viewport:Vt,reset:ne}}function I_(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return d?new OffscreenCanvas(P,R):Uo("canvas")}function _(P,R,Y){let tt=1,ut=Jt(P);if((ut.width>Y||ut.height>Y)&&(tt=Y/Math.max(ut.width,ut.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let it=Math.floor(tt*ut.width),Nt=Math.floor(tt*ut.height);u===void 0&&(u=g(it,Nt));let Mt=R?g(it,Nt):u;return Mt.width=it,Mt.height=Nt,Mt.getContext("2d").drawImage(P,0,0,it,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+it+"x"+Nt+")."),Mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,R,Y,tt,ut=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let it=R;if(R===n.RED&&(Y===n.FLOAT&&(it=n.R32F),Y===n.HALF_FLOAT&&(it=n.R16F),Y===n.UNSIGNED_BYTE&&(it=n.R8)),R===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.R8UI),Y===n.UNSIGNED_SHORT&&(it=n.R16UI),Y===n.UNSIGNED_INT&&(it=n.R32UI),Y===n.BYTE&&(it=n.R8I),Y===n.SHORT&&(it=n.R16I),Y===n.INT&&(it=n.R32I)),R===n.RG&&(Y===n.FLOAT&&(it=n.RG32F),Y===n.HALF_FLOAT&&(it=n.RG16F),Y===n.UNSIGNED_BYTE&&(it=n.RG8)),R===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.RG8UI),Y===n.UNSIGNED_SHORT&&(it=n.RG16UI),Y===n.UNSIGNED_INT&&(it=n.RG32UI),Y===n.BYTE&&(it=n.RG8I),Y===n.SHORT&&(it=n.RG16I),Y===n.INT&&(it=n.RG32I)),R===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(it=n.RGB16UI),Y===n.UNSIGNED_INT&&(it=n.RGB32UI),Y===n.BYTE&&(it=n.RGB8I),Y===n.SHORT&&(it=n.RGB16I),Y===n.INT&&(it=n.RGB32I)),R===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),Y===n.UNSIGNED_INT&&(it=n.RGBA32UI),Y===n.BYTE&&(it=n.RGBA8I),Y===n.SHORT&&(it=n.RGBA16I),Y===n.INT&&(it=n.RGBA32I)),R===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),R===n.RGBA){let Nt=ut?Lo:he.getTransfer(tt);Y===n.FLOAT&&(it=n.RGBA32F),Y===n.HALF_FLOAT&&(it=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(it=Nt===be?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(P,R){let Y;return P?R===null||R===zi||R===js?Y=n.DEPTH24_STENCIL8:R===Sn?Y=n.DEPTH32F_STENCIL8:R===Js&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===zi||R===js?Y=n.DEPTH_COMPONENT24:R===Sn?Y=n.DEPTH_COMPONENT32F:R===Js&&(Y=n.DEPTH_COMPONENT16),Y}function y(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==hn?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function b(P){let R=P.target;R.removeEventListener("dispose",b),E(R),R.isVideoTexture&&h.delete(R)}function S(P){let R=P.target;R.removeEventListener("dispose",S),M(R)}function E(P){let R=i.get(P);if(R.__webglInit===void 0)return;let Y=P.source,tt=f.get(Y);if(tt){let ut=tt[R.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&w(P),Object.keys(tt).length===0&&f.delete(Y)}i.remove(P)}function w(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let Y=P.source,tt=f.get(Y);delete tt[R.__cacheKey],o.memory.textures--}function M(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let ut=0;ut<R.__webglFramebuffer[tt].length;ut++)n.deleteFramebuffer(R.__webglFramebuffer[tt][ut]);else n.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)n.deleteFramebuffer(R.__webglFramebuffer[tt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Y=P.textures;for(let tt=0,ut=Y.length;tt<ut;tt++){let it=i.get(Y[tt]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove(Y[tt])}i.remove(P)}let T=0;function L(){T=0}function F(){let P=T;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),T+=1,P}function O(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function V(P,R){let Y=i.get(P);if(P.isVideoTexture&&St(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,P,R);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+R)}function G(P,R){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){W(Y,P,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+R)}function H(P,R){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){W(Y,P,R);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+R)}function D(P,R){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){$(Y,P,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+R)}let C={[Bs]:n.REPEAT,[br]:n.CLAMP_TO_EDGE,[il]:n.MIRRORED_REPEAT},N={[sn]:n.NEAREST,[i0]:n.NEAREST_MIPMAP_NEAREST,[Qo]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[Ol]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},B={[a0]:n.NEVER,[d0]:n.ALWAYS,[l0]:n.LESS,[ra]:n.LEQUAL,[c0]:n.EQUAL,[f0]:n.GEQUAL,[h0]:n.GREATER,[u0]:n.NOTEQUAL};function Z(P,R){if(R.type===Sn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===hn||R.magFilter===Ol||R.magFilter===Qo||R.magFilter===Bi||R.minFilter===hn||R.minFilter===Ol||R.minFilter===Qo||R.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,C[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,C[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,C[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,N[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,N[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,B[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===sn||R.minFilter!==Qo&&R.minFilter!==Bi||R.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function K(P,R){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",b));let tt=R.source,ut=f.get(tt);ut===void 0&&(ut={},f.set(tt,ut));let it=O(R);if(it!==P.__cacheKey){ut[it]===void 0&&(ut[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ut[it].usedTimes++;let Nt=ut[P.__cacheKey];Nt!==void 0&&(ut[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&w(R)),P.__cacheKey=it,P.__webglTexture=ut[it].texture}return Y}function at(P,R,Y){return Math.floor(Math.floor(P/Y)/R)}function dt(P,R,Y,tt){let it=P.updateRanges;if(it.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Y,tt,R.data);else{it.sort((gt,At)=>gt.start-At.start);let Nt=0;for(let gt=1;gt<it.length;gt++){let At=it[Nt],Vt=it[gt],Bt=At.start+At.count,Tt=at(Vt.start,R.width,4),ne=at(At.start,R.width,4);Vt.start<=Bt+1&&Tt===ne&&at(Vt.start+Vt.count-1,R.width,4)===Tt?At.count=Math.max(At.count,Vt.start+Vt.count-At.start):(++Nt,it[Nt]=Vt)}it.length=Nt+1;let Mt=n.getParameter(n.UNPACK_ROW_LENGTH),Ft=n.getParameter(n.UNPACK_SKIP_PIXELS),It=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let gt=0,At=it.length;gt<At;gt++){let Vt=it[gt],Bt=Math.floor(Vt.start/4),Tt=Math.ceil(Vt.count/4),ne=Bt%R.width,k=Math.floor(Bt/R.width),vt=Tt,wt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,ne,k,vt,wt,Y,tt,R.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function W(P,R,Y){let tt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(tt=n.TEXTURE_3D);let ut=K(P,R),it=R.source;e.bindTexture(tt,P.__webglTexture,n.TEXTURE0+Y);let Nt=i.get(it);if(it.version!==Nt.__version||ut===!0){e.activeTexture(n.TEXTURE0+Y);let Mt=he.getPrimaries(he.workingColorSpace),Ft=R.colorSpace===or?null:he.getPrimaries(R.colorSpace),It=R.colorSpace===or||Mt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let gt=_(R.image,!1,r.maxTextureSize);gt=Zt(R,gt);let At=s.convert(R.format,R.colorSpace),Vt=s.convert(R.type),Bt=x(R.internalFormat,At,Vt,R.colorSpace,R.isVideoTexture);Z(tt,R);let Tt,ne=R.mipmaps,k=R.isVideoTexture!==!0,vt=Nt.__version===void 0||ut===!0,wt=it.dataReady,Pt=y(R,gt);if(R.isDepthTexture)Bt=v(R.format===Qs,R.type),vt&&(k?e.texStorage2D(n.TEXTURE_2D,1,Bt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,gt.width,gt.height,0,At,Vt,null));else if(R.isDataTexture)if(ne.length>0){k&&vt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ne[0].width,ne[0].height);for(let _t=0,ht=ne.length;_t<ht;_t++)Tt=ne[_t],k?wt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Tt.width,Tt.height,At,Vt,Tt.data):e.texImage2D(n.TEXTURE_2D,_t,Bt,Tt.width,Tt.height,0,At,Vt,Tt.data);R.generateMipmaps=!1}else k?(vt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,gt.width,gt.height),wt&&dt(R,gt,At,Vt)):e.texImage2D(n.TEXTURE_2D,0,Bt,gt.width,gt.height,0,At,Vt,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){k&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,ne[0].width,ne[0].height,gt.depth);for(let _t=0,ht=ne.length;_t<ht;_t++)if(Tt=ne[_t],R.format!==In)if(At!==null)if(k){if(wt)if(R.layerUpdates.size>0){let et=qh(Tt.width,Tt.height,R.format,R.type);for(let yt of R.layerUpdates){let Gt=Tt.data.subarray(yt*et/Tt.data.BYTES_PER_ELEMENT,(yt+1)*et/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,yt,Tt.width,Tt.height,1,At,Gt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,Tt.width,Tt.height,gt.depth,At,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,Bt,Tt.width,Tt.height,gt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,Tt.width,Tt.height,gt.depth,At,Vt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,Bt,Tt.width,Tt.height,gt.depth,0,At,Vt,Tt.data)}else{k&&vt&&e.texStorage2D(n.TEXTURE_2D,Pt,Bt,ne[0].width,ne[0].height);for(let _t=0,ht=ne.length;_t<ht;_t++)Tt=ne[_t],R.format!==In?At!==null?k?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,Tt.width,Tt.height,At,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,Bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?wt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Tt.width,Tt.height,At,Vt,Tt.data):e.texImage2D(n.TEXTURE_2D,_t,Bt,Tt.width,Tt.height,0,At,Vt,Tt.data)}else if(R.isDataArrayTexture)if(k){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Bt,gt.width,gt.height,gt.depth),wt)if(R.layerUpdates.size>0){let _t=qh(gt.width,gt.height,R.format,R.type);for(let ht of R.layerUpdates){let et=gt.data.subarray(ht*_t/gt.data.BYTES_PER_ELEMENT,(ht+1)*_t/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,gt.width,gt.height,1,At,Vt,et)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,At,Vt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,gt.width,gt.height,gt.depth,0,At,Vt,gt.data);else if(R.isData3DTexture)k?(vt&&e.texStorage3D(n.TEXTURE_3D,Pt,Bt,gt.width,gt.height,gt.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,At,Vt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,gt.width,gt.height,gt.depth,0,At,Vt,gt.data);else if(R.isFramebufferTexture){if(vt)if(k)e.texStorage2D(n.TEXTURE_2D,Pt,Bt,gt.width,gt.height);else{let _t=gt.width,ht=gt.height;for(let et=0;et<Pt;et++)e.texImage2D(n.TEXTURE_2D,et,Bt,_t,ht,0,At,Vt,null),_t>>=1,ht>>=1}}else if(ne.length>0){if(k&&vt){let _t=Jt(ne[0]);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,_t.width,_t.height)}for(let _t=0,ht=ne.length;_t<ht;_t++)Tt=ne[_t],k?wt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,At,Vt,Tt):e.texImage2D(n.TEXTURE_2D,_t,Bt,At,Vt,Tt);R.generateMipmaps=!1}else if(k){if(vt){let _t=Jt(gt);e.texStorage2D(n.TEXTURE_2D,Pt,Bt,_t.width,_t.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Vt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,At,Vt,gt);m(R)&&p(tt),Nt.__version=it.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function $(P,R,Y){if(R.image.length!==6)return;let tt=K(P,R),ut=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let it=i.get(ut);if(ut.version!==it.__version||tt===!0){e.activeTexture(n.TEXTURE0+Y);let Nt=he.getPrimaries(he.workingColorSpace),Mt=R.colorSpace===or?null:he.getPrimaries(R.colorSpace),Ft=R.colorSpace===or||Nt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let It=R.isCompressedTexture||R.image[0].isCompressedTexture,gt=R.image[0]&&R.image[0].isDataTexture,At=[];for(let ht=0;ht<6;ht++)!It&&!gt?At[ht]=_(R.image[ht],!0,r.maxCubemapSize):At[ht]=gt?R.image[ht].image:R.image[ht],At[ht]=Zt(R,At[ht]);let Vt=At[0],Bt=s.convert(R.format,R.colorSpace),Tt=s.convert(R.type),ne=x(R.internalFormat,Bt,Tt,R.colorSpace),k=R.isVideoTexture!==!0,vt=it.__version===void 0||tt===!0,wt=ut.dataReady,Pt=y(R,Vt);Z(n.TEXTURE_CUBE_MAP,R);let _t;if(It){k&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,ne,Vt.width,Vt.height);for(let ht=0;ht<6;ht++){_t=At[ht].mipmaps;for(let et=0;et<_t.length;et++){let yt=_t[et];R.format!==In?Bt!==null?k?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,et,0,0,yt.width,yt.height,Bt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,et,ne,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,et,0,0,yt.width,yt.height,Bt,Tt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,et,ne,yt.width,yt.height,0,Bt,Tt,yt.data)}}}else{if(_t=R.mipmaps,k&&vt){_t.length>0&&Pt++;let ht=Jt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,ne,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(gt){k?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,At[ht].width,At[ht].height,Bt,Tt,At[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ne,At[ht].width,At[ht].height,0,Bt,Tt,At[ht].data);for(let et=0;et<_t.length;et++){let Gt=_t[et].image[ht].image;k?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,et+1,0,0,Gt.width,Gt.height,Bt,Tt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,et+1,ne,Gt.width,Gt.height,0,Bt,Tt,Gt.data)}}else{k?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Bt,Tt,At[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ne,Bt,Tt,At[ht]);for(let et=0;et<_t.length;et++){let yt=_t[et];k?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,et+1,0,0,Bt,Tt,yt.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,et+1,ne,Bt,Tt,yt.image[ht])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),it.__version=ut.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function lt(P,R,Y,tt,ut,it){let Nt=s.convert(Y.format,Y.colorSpace),Mt=s.convert(Y.type),Ft=x(Y.internalFormat,Nt,Mt,Y.colorSpace),It=i.get(R),gt=i.get(Y);if(gt.__renderTarget=R,!It.__hasExternalTextures){let At=Math.max(1,R.width>>it),Vt=Math.max(1,R.height>>it);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,it,Ft,At,Vt,R.depth,0,Nt,Mt,null):e.texImage2D(ut,it,Ft,At,Vt,0,Nt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),ft(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,ut,gt.__webglTexture,0,xt(R)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,ut,gt.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(P,R,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let tt=R.depthTexture,ut=tt&&tt.isDepthTexture?tt.type:null,it=v(R.stencilBuffer,ut),Nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=xt(R);ft(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,it,R.width,R.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,it,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,it,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,P)}else{let tt=R.textures;for(let ut=0;ut<tt.length;ut++){let it=tt[ut],Nt=s.convert(it.format,it.colorSpace),Mt=s.convert(it.type),Ft=x(it.internalFormat,Nt,Mt,it.colorSpace),It=xt(R);Y&&ft(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Ft,R.width,R.height):ft(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Ft,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(R.depthTexture);tt.__renderTarget=R,(!tt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),V(R.depthTexture,0);let ut=tt.__webglTexture,it=xt(R);if(R.depthTexture.format===zs)ft(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(R.depthTexture.format===Qs)ft(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function mt(P){let R=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let tt=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),tt){let ut=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,tt.removeEventListener("dispose",ut)};tt.addEventListener("dispose",ut),R.__depthDisposeCallback=ut}R.__boundDepthTexture=tt}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let tt=P.texture.mipmaps;tt&&tt.length>0?J(R.__webglFramebuffer[0],P):J(R.__webglFramebuffer,P)}else if(Y){R.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[tt]),R.__webglDepthbuffer[tt]===void 0)R.__webglDepthbuffer[tt]=n.createRenderbuffer(),ct(R.__webglDepthbuffer[tt],P,!1);else{let ut=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,it)}}else{let tt=P.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ct(R.__webglDepthbuffer,P,!1);else{let ut=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,it)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(P,R,Y){let tt=i.get(P);R!==void 0&&lt(tt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&mt(P)}function U(P){let R=P.texture,Y=i.get(P),tt=i.get(R);P.addEventListener("dispose",S);let ut=P.textures,it=P.isWebGLCubeRenderTarget===!0,Nt=ut.length>1;if(Nt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=R.version,o.memory.textures++),it){Y.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer[Mt]=[];for(let Ft=0;Ft<R.mipmaps.length;Ft++)Y.__webglFramebuffer[Mt][Ft]=n.createFramebuffer()}else Y.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Mt=0;Mt<R.mipmaps.length;Mt++)Y.__webglFramebuffer[Mt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let Mt=0,Ft=ut.length;Mt<Ft;Mt++){let It=i.get(ut[Mt]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ft(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ut.length;Mt++){let Ft=ut[Mt];Y.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt]);let It=s.convert(Ft.format,Ft.colorSpace),gt=s.convert(Ft.type),At=x(Ft.internalFormat,It,gt,Ft.colorSpace,P.isXRRenderTarget===!0),Vt=xt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,At,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Z(n.TEXTURE_CUBE_MAP,R);for(let Mt=0;Mt<6;Mt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ft=0;Ft<R.mipmaps.length;Ft++)lt(Y.__webglFramebuffer[Mt][Ft],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft);else lt(Y.__webglFramebuffer[Mt],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Mt=0,Ft=ut.length;Mt<Ft;Mt++){let It=ut[Mt],gt=i.get(It),At=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,gt.__webglTexture),Z(At,It),lt(Y.__webglFramebuffer,P,It,n.COLOR_ATTACHMENT0+Mt,At,0),m(It)&&p(At)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,tt.__webglTexture),Z(Mt,R),R.mipmaps&&R.mipmaps.length>0)for(let Ft=0;Ft<R.mipmaps.length;Ft++)lt(Y.__webglFramebuffer[Ft],P,R,n.COLOR_ATTACHMENT0,Mt,Ft);else lt(Y.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,Mt,0);m(R)&&p(Mt),e.unbindTexture()}P.depthBuffer&&mt(P)}function ot(P){let R=P.textures;for(let Y=0,tt=R.length;Y<tt;Y++){let ut=R[Y];if(m(ut)){let it=A(P),Nt=i.get(ut).__webglTexture;e.bindTexture(it,Nt),p(it),e.unbindTexture()}}}let st=[],rt=[];function nt(P){if(P.samples>0){if(ft(P)===!1){let R=P.textures,Y=P.width,tt=P.height,ut=n.COLOR_BUFFER_BIT,it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(P),Mt=R.length>1;if(Mt)for(let It=0;It<R.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Ft=P.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let It=0;It<R.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);let gt=i.get(R[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,ut,n.NEAREST),l===!0&&(st.length=0,rt.length=0,st.push(n.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.resolveDepthBuffer===!1&&(st.push(it),rt.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,rt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let It=0;It<R.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);let gt=i.get(R[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function xt(P){return Math.min(r.maxSamples,P.samples)}function ft(P){let R=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function St(P){let R=o.render.frame;h.get(P)!==R&&(h.set(P,R),P.update())}function Zt(P,R){let Y=P.colorSpace,tt=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Zr&&Y!==or&&(he.getTransfer(Y)===be?(tt!==In||ut!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),R}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=H,this.setTextureCube=D,this.rebindTextures=Ut,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ft}function P_(n,t){function e(i,r=or){let s,o=he.getTransfer(r);if(i===ii)return n.UNSIGNED_BYTE;if(i===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ph)return n.BYTE;if(i===Lh)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===Vi)return n.HALF_FLOAT;if(i===Fh)return n.ALPHA;if(i===Nh)return n.RGB;if(i===In)return n.RGBA;if(i===zs)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===to)return n.RED;if(i===Gl)return n.RED_INTEGER;if(i===Oh)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===kl)return n.RGBA_INTEGER;if(i===ta||i===ea||i===na||i===ia)if(o===be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===Xl||i===ql||i===Yl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===Kl||i===$l)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zl||i===Kl)return o===be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$l)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===lc||i===cc||i===hc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rc)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===fc||i===dc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===uc)return o===be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pc||i===mc||i===gc||i===xc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===pc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var L_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Cn({vertexShader:L_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends Ri{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new su,p={},A=e.getContextAttributes(),x=null,v=null,y=[],b=[],S=new pt,E=null,w=new An;w.viewport=new Ge;let M=new An;M.viewport=new Ge;let T=[w,M],L=new Tl,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=y[W];return $===void 0&&($=new Ws,y[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=y[W];return $===void 0&&($=new Ws,y[W]=$),$.getGripSpace()},this.getHand=function(W){let $=y[W];return $===void 0&&($=new Ws,y[W]=$),$.getHandSpace()};function V(W){let $=b.indexOf(W.inputSource);if($===-1)return;let lt=y[$];lt!==void 0&&(lt.update(W.inputSource,W.frame,c||o),lt.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",H);for(let W=0;W<y.length;W++){let $=b[W];$!==null&&(b[W]=null,y[W].disconnect($))}F=null,O=null,m.reset();for(let W in p)delete p[W];t.setRenderTarget(x),d=null,f=null,u=null,r=null,v=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",H),A.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,ct=null,J=null;A.depth&&(J=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=A.stencil?Qs:zs,ct=A.stencil?js:zi);let mt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(mt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new En(f.textureWidth,f.textureHeight,{format:In,type:ii,depthTexture:new Qr(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,lt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new En(d.framebufferWidth,d.framebufferHeight,{format:In,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),dt.setContext(r),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(W){for(let $=0;$<W.removed.length;$++){let lt=W.removed[$],ct=b.indexOf(lt);ct>=0&&(b[ct]=null,y[ct].disconnect(lt))}for(let $=0;$<W.added.length;$++){let lt=W.added[$],ct=b.indexOf(lt);if(ct===-1){for(let mt=0;mt<y.length;mt++)if(mt>=b.length){b.push(lt),ct=mt;break}else if(b[mt]===null){b[mt]=lt,ct=mt;break}if(ct===-1)break}let J=y[ct];J&&J.connect(lt)}}let D=new z,C=new z;function N(W,$,lt){D.setFromMatrixPosition($.matrixWorld),C.setFromMatrixPosition(lt.matrixWorld);let ct=D.distanceTo(C),J=$.projectionMatrix.elements,mt=lt.projectionMatrix.elements,Ut=J[14]/(J[10]-1),U=J[14]/(J[10]+1),ot=(J[9]+1)/J[5],st=(J[9]-1)/J[5],rt=(J[8]-1)/J[0],nt=(mt[8]+1)/mt[0],xt=Ut*rt,ft=Ut*nt,St=ct/(-rt+nt),Zt=St*-rt;if($.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Zt),W.translateZ(St),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),J[10]===-1)W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Jt=Ut+St,P=U+St,R=xt-Zt,Y=ft+(ct-Zt),tt=ot*U/P*Jt,ut=st*U/P*Jt;W.projectionMatrix.makePerspective(R,Y,tt,ut,Jt,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function B(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let $=W.near,lt=W.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),L.near=M.near=w.near=$,L.far=M.far=w.far=lt,(F!==L.near||O!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,O=L.far),L.layers.mask=W.layers.mask|6,w.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let ct=W.parent,J=L.cameras;B(L,ct);for(let mt=0;mt<J.length;mt++)B(J[mt],ct);J.length===2?N(L,w,M):L.projectionMatrix.copy(w.projectionMatrix),Z(W,L,ct)};function Z(W,$,lt){lt===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(lt.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Vs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(W){return p[W]};let K=null;function at(W,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ct=!1;lt.length!==L.cameras.length&&(L.cameras.length=0,ct=!0);for(let U=0;U<lt.length;U++){let ot=lt[U],st=null;if(d!==null)st=d.getViewport(ot);else{let nt=u.getViewSubImage(f,ot);st=nt.viewport,U===0&&(t.setRenderTargetTextures(v,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(v))}let rt=T[U];rt===void 0&&(rt=new An,rt.layers.enable(U),rt.viewport=new Ge,T[U]=rt),rt.matrix.fromArray(ot.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ot.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(st.x,st.y,st.width,st.height),U===0&&(L.matrix.copy(rt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ct===!0&&L.cameras.push(rt)}let J=r.enabledFeatures;if(J&&J.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let U=u.getDepthInformation(lt[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(J&&J.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<lt.length;U++){let ot=lt[U].camera;if(ot){let st=p[ot];st||(st=new zo,p[ot]=st);let rt=u.getCameraImage(ot);st.sourceTexture=rt}}}}for(let lt=0;lt<y.length;lt++){let ct=b[lt],J=y[lt];ct!==null&&J!==void 0&&J.update(ct,$,c||o)}K&&K(W,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let dt=new q0;dt.setAnimationLoop(at),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}},hs=new an,U_=new ee;function F_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Hh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,A,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,A,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=t.get(p),x=A.envMap,v=A.envMapRotation;x&&(m.envMap.value=x,hs.copy(v),hs.x*=-1,hs.y*=-1,hs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(hs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function N_(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,x){let v=x.program;i.uniformBlockBinding(A,v)}function c(A,x){let v=r[A.id];v===void 0&&(g(A),v=h(A),r[A.id]=v,A.addEventListener("dispose",m));let y=x.program;i.updateUBOMapping(A,y);let b=t.render.frame;s[A.id]!==b&&(f(A),s[A.id]=b)}function h(A){let x=u();A.__bindingPointIndex=x;let v=n.createBuffer(),y=A.__size,b=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,y,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let x=r[A.id],v=A.uniforms,y=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,S=v.length;b<S;b++){let E=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,M=E.length;w<M;w++){let T=E[w];if(d(T,b,w,y)===!0){let L=T.__offset,F=Array.isArray(T.value)?T.value:[T.value],O=0;for(let V=0;V<F.length;V++){let G=F[V],H=_(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,L+O,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,O),O+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,x,v,y){let b=A.value,S=x+"_"+v;if(y[S]===void 0)return typeof b=="number"||typeof b=="boolean"?y[S]=b:y[S]=b.clone(),!0;{let E=y[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return y[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(A){let x=A.uniforms,v=0,y=16;for(let S=0,E=x.length;S<E;S++){let w=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,T=w.length;M<T;M++){let L=w[M],F=Array.isArray(L.value)?L.value:[L.value];for(let O=0,V=F.length;O<V;O++){let G=F[O],H=_(G),D=v%y,C=D%H.boundary,N=D+C;v+=C,N!==0&&y-N<H.storage&&(v+=y-N),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=H.storage}}}let b=v%y;return b>0&&(v+=y-b),A.__size=v,A.__cache={},this}function _(A){let x={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(x.boundary=4,x.storage=4):A.isVector2?(x.boundary=8,x.storage=8):A.isVector3||A.isColor?(x.boundary=16,x.storage=12):A.isVector4?(x.boundary=16,x.storage=16):A.isMatrix3?(x.boundary=48,x.storage=48):A.isMatrix4?(x.boundary=64,x.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),x}function m(A){let x=A.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let A in r)n.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var bc=class{constructor(t={}){let{canvas:e=p0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,A=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,y=!1;this._outputColorSpace=cn;let b=0,S=0,E=null,w=-1,M=null,T=new Ge,L=new Ge,F=null,O=new $t(0),V=0,G=e.width,H=e.height,D=1,C=null,N=null,B=new Ge(0,0,G,H),Z=new Ge(0,0,G,H),K=!1,at=new jr,dt=!1,W=!1,$=new ee,lt=new z,ct=new Ge,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Ut(){return E===null?D:1}let U=i;function ot(I,X){return e.getContext(I,X)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){let X="webgl2";if(U=ot(X,I),U===null)throw ot(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let st,rt,nt,xt,ft,St,Zt,Jt,P,R,Y,tt,ut,it,Nt,Mt,Ft,It,gt,At,Vt,Bt,Tt,ne;function k(){st=new tv(U),st.init(),Bt=new P_(U,st),rt=new Yx(U,st,t,Bt),nt=new R_(U,st),rt.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),xt=new iv(U),ft=new g_,St=new I_(U,st,nt,ft,rt,Bt,xt),Zt=new Kx(v),Jt=new Qx(v),P=new cg(U),Tt=new Xx(U,P),R=new ev(U,P,xt,Tt),Y=new sv(U,R,P,xt),gt=new rv(U,rt,St),Mt=new Zx(ft),tt=new m_(v,Zt,Jt,st,rt,Tt,Mt),ut=new F_(v,ft),it=new v_,Nt=new w_(st),It=new Wx(v,Zt,Jt,nt,Y,d,l),Ft=new E_(v,Y,rt),ne=new N_(U,xt,rt,nt),At=new qx(U,st,xt),Vt=new nv(U,st,xt),xt.programs=tt.programs,v.capabilities=rt,v.extensions=st,v.properties=ft,v.renderLists=it,v.shadowMap=Ft,v.state=nt,v.info=xt}k();let vt=new ou(v,U);this.xr=vt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=st.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=st.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(I){I!==void 0&&(D=I,this.setSize(G,H,!1))},this.getSize=function(I){return I.set(G,H)},this.setSize=function(I,X,j=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=I,H=X,e.width=Math.floor(I*D),e.height=Math.floor(X*D),j===!0&&(e.style.width=I+"px",e.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(G*D,H*D).floor()},this.setDrawingBufferSize=function(I,X,j){G=I,H=X,D=j,e.width=Math.floor(I*j),e.height=Math.floor(X*j),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(B)},this.setViewport=function(I,X,j,Q){I.isVector4?B.set(I.x,I.y,I.z,I.w):B.set(I,X,j,Q),nt.viewport(T.copy(B).multiplyScalar(D).round())},this.getScissor=function(I){return I.copy(Z)},this.setScissor=function(I,X,j,Q){I.isVector4?Z.set(I.x,I.y,I.z,I.w):Z.set(I,X,j,Q),nt.scissor(L.copy(Z).multiplyScalar(D).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(I){nt.setScissorTest(K=I)},this.setOpaqueSort=function(I){C=I},this.setTransparentSort=function(I){N=I},this.getClearColor=function(I){return I.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,j=!0){let Q=0;if(I){let q=!1;if(E!==null){let bt=E.texture.format;q=bt===kl||bt===Hl||bt===Gl}if(q){let bt=E.texture.type,Ct=bt===ii||bt===zi||bt===Js||bt===js||bt===zl||bt===Vl,Ot=It.getClearColor(),Dt=It.getClearAlpha(),jt=Ot.r,te=Ot.g,Xt=Ot.b;Ct?(g[0]=jt,g[1]=te,g[2]=Xt,g[3]=Dt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=jt,_[1]=te,_[2]=Xt,_[3]=Dt,U.clearBufferiv(U.COLOR,0,_))}else Q|=U.COLOR_BUFFER_BIT}X&&(Q|=U.DEPTH_BUFFER_BIT),j&&(Q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),It.dispose(),it.dispose(),Nt.dispose(),ft.dispose(),Zt.dispose(),Jt.dispose(),Y.dispose(),Tt.dispose(),ne.dispose(),tt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Le),vt.removeEventListener("sessionend",Ue),ke.stop()};function wt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let I=xt.autoReset,X=Ft.enabled,j=Ft.autoUpdate,Q=Ft.needsUpdate,q=Ft.type;k(),xt.autoReset=I,Ft.enabled=X,Ft.autoUpdate=j,Ft.needsUpdate=Q,Ft.type=q}function _t(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ht(I){let X=I.target;X.removeEventListener("dispose",ht),et(X)}function et(I){yt(I),ft.remove(I)}function yt(I){let X=ft.get(I).programs;X!==void 0&&(X.forEach(function(j){tt.releaseProgram(j)}),I.isShaderMaterial&&tt.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,j,Q,q,bt){X===null&&(X=J);let Ct=q.isMesh&&q.matrixWorld.determinant()<0,Ot=Ep(I,X,j,Q,q);nt.setMaterial(Q,Ct);let Dt=j.index,jt=1;if(Q.wireframe===!0){if(Dt=R.getWireframeAttribute(j),Dt===void 0)return;jt=2}let te=j.drawRange,Xt=j.attributes.position,le=te.start*jt,Se=(te.start+te.count)*jt;bt!==null&&(le=Math.max(le,bt.start*jt),Se=Math.min(Se,(bt.start+bt.count)*jt)),Dt!==null?(le=Math.max(le,0),Se=Math.min(Se,Dt.count)):Xt!=null&&(le=Math.max(le,0),Se=Math.min(Se,Xt.count));let Ve=Se-le;if(Ve<0||Ve===1/0)return;Tt.setup(q,Q,Ot,j,Dt);let Ce,Ae=At;if(Dt!==null&&(Ce=P.get(Dt),Ae=Vt,Ae.setIndex(Ce)),q.isMesh)Q.wireframe===!0?(nt.setLineWidth(Q.wireframeLinewidth*Ut()),Ae.setMode(U.LINES)):Ae.setMode(U.TRIANGLES);else if(q.isLine){let Kt=Q.linewidth;Kt===void 0&&(Kt=1),nt.setLineWidth(Kt*Ut()),q.isLineSegments?Ae.setMode(U.LINES):q.isLineLoop?Ae.setMode(U.LINE_LOOP):Ae.setMode(U.LINE_STRIP)}else q.isPoints?Ae.setMode(U.POINTS):q.isSprite&&Ae.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Ae.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Kt=q._multiDrawStarts,Fe=q._multiDrawCounts,fe=q._multiDrawCount,Nn=Dt?P.get(Dt).bytesPerElement:1,Ms=ft.get(Q).currentProgram.getUniforms();for(let On=0;On<fe;On++)Ms.setValue(U,"_gl_DrawID",On),Ae.render(Kt[On]/Nn,Fe[On])}else if(q.isInstancedMesh)Ae.renderInstances(le,Ve,q.count);else if(j.isInstancedBufferGeometry){let Kt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fe=Math.min(j.instanceCount,Kt);Ae.renderInstances(le,Ve,Fe)}else Ae.render(le,Ve)};function Gt(I,X,j){I.transparent===!0&&I.side===Be&&I.forceSinglePass===!1?(I.side=Mn,I.needsUpdate=!0,Pa(I,X,j),I.side=pi,I.needsUpdate=!0,Pa(I,X,j),I.side=Be):Pa(I,X,j)}this.compile=function(I,X,j=null){j===null&&(j=I),p=Nt.get(j),p.init(X),x.push(p),j.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),I!==j&&I.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let Q=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Ct=0;Ct<bt.length;Ct++){let Ot=bt[Ct];Gt(Ot,j,q),Q.add(Ot)}else Gt(bt,j,q),Q.add(bt)}),p=x.pop(),Q},this.compileAsync=function(I,X,j=null){let Q=this.compile(I,X,j);return new Promise(q=>{function bt(){if(Q.forEach(function(Ct){ft.get(Ct).currentProgram.isReady()&&Q.delete(Ct)}),Q.size===0){q(I);return}setTimeout(bt,10)}st.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let zt=null;function ge(I){zt&&zt(I)}function Le(){ke.stop()}function Ue(){ke.start()}let ke=new q0;ke.setAnimationLoop(ge),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(I){zt=I,vt.setAnimationLoop(I),I===null?ke.stop():ke.start()},vt.addEventListener("sessionstart",Le),vt.addEventListener("sessionend",Ue),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(X),X=vt.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,X,E),p=Nt.get(I,x.length),p.init(X),x.push(p),$.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),at.setFromProjectionMatrix($,di,X.reversedDepth),W=this.localClippingEnabled,dt=Mt.init(this.clippingPlanes,W),m=it.get(I,A.length),m.init(),A.push(m),vt.enabled===!0&&vt.isPresenting===!0){let bt=v.xr.getDepthSensingMesh();bt!==null&&Ki(bt,X,-1/0,v.sortObjects)}Ki(I,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(C,N),mt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,mt&&It.addToRenderList(m,I),this.info.render.frame++,dt===!0&&Mt.beginShadows();let j=p.state.shadowsArray;Ft.render(j,I,X),dt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let bt=X.cameras;if(q.length>0)for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){let Dt=bt[Ct];wn(Q,q,I,Dt)}mt&&It.render(I);for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){let Dt=bt[Ct];Br(m,I,Dt,Dt.viewport)}}else q.length>0&&wn(Q,q,I,X),mt&&It.render(I),Br(m,I,X);E!==null&&S===0&&(St.updateMultisampleRenderTarget(E),St.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(v,I,X),Tt.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],dt===!0&&Mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Ki(I,X,j,Q){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||at.intersectsSprite(I)){Q&&ct.setFromMatrixPosition(I.matrixWorld).applyMatrix4($);let Ct=Y.update(I),Ot=I.material;Ot.visible&&m.push(I,Ct,Ot,j,ct.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||at.intersectsObject(I))){let Ct=Y.update(I),Ot=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ct.copy(I.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ct.copy(Ct.boundingSphere.center)),ct.applyMatrix4(I.matrixWorld).applyMatrix4($)),Array.isArray(Ot)){let Dt=Ct.groups;for(let jt=0,te=Dt.length;jt<te;jt++){let Xt=Dt[jt],le=Ot[Xt.materialIndex];le&&le.visible&&m.push(I,Ct,le,j,ct.z,Xt)}}else Ot.visible&&m.push(I,Ct,Ot,j,ct.z,null)}}let bt=I.children;for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++)Ki(bt[Ct],X,j,Q)}function Br(I,X,j,Q){let q=I.opaque,bt=I.transmissive,Ct=I.transparent;p.setupLightsView(j),dt===!0&&Mt.setGlobalState(v.clippingPlanes,j),Q&&nt.viewport(T.copy(Q)),q.length>0&&$i(q,X,j),bt.length>0&&$i(bt,X,j),Ct.length>0&&$i(Ct,X,j),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function wn(I,X,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new En(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Vi:ii,minFilter:Bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let bt=p.state.transmissionRenderTarget[Q.id],Ct=Q.viewport||T;bt.setSize(Ct.z*v.transmissionResolutionScale,Ct.w*v.transmissionResolutionScale);let Ot=v.getRenderTarget(),Dt=v.getActiveCubeFace(),jt=v.getActiveMipmapLevel();v.setRenderTarget(bt),v.getClearColor(O),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),mt&&It.render(j);let te=v.toneMapping;v.toneMapping=sr;let Xt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),dt===!0&&Mt.setGlobalState(v.clippingPlanes,Q),$i(I,j,Q),St.updateMultisampleRenderTarget(bt),St.updateRenderTargetMipmap(bt),st.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Se=0,Ve=X.length;Se<Ve;Se++){let Ce=X[Se],Ae=Ce.object,Kt=Ce.geometry,Fe=Ce.material,fe=Ce.group;if(Fe.side===Be&&Ae.layers.test(Q.layers)){let Nn=Fe.side;Fe.side=Mn,Fe.needsUpdate=!0,Ju(Ae,j,Q,Kt,Fe,fe),Fe.side=Nn,Fe.needsUpdate=!0,le=!0}}le===!0&&(St.updateMultisampleRenderTarget(bt),St.updateRenderTargetMipmap(bt))}v.setRenderTarget(Ot,Dt,jt),v.setClearColor(O,V),Xt!==void 0&&(Q.viewport=Xt),v.toneMapping=te}function $i(I,X,j){let Q=X.isScene===!0?X.overrideMaterial:null;for(let q=0,bt=I.length;q<bt;q++){let Ct=I[q],Ot=Ct.object,Dt=Ct.geometry,jt=Ct.group,te=Ct.material;te.allowOverride===!0&&Q!==null&&(te=Q),Ot.layers.test(j.layers)&&Ju(Ot,X,j,Dt,te,jt)}}function Ju(I,X,j,Q,q,bt){I.onBeforeRender(v,X,j,Q,q,bt),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(v,X,j,Q,I,bt),q.transparent===!0&&q.side===Be&&q.forceSinglePass===!1?(q.side=Mn,q.needsUpdate=!0,v.renderBufferDirect(j,X,Q,q,I,bt),q.side=pi,q.needsUpdate=!0,v.renderBufferDirect(j,X,Q,q,I,bt),q.side=Be):v.renderBufferDirect(j,X,Q,q,I,bt),I.onAfterRender(v,X,j,Q,q,bt)}function Pa(I,X,j){X.isScene!==!0&&(X=J);let Q=ft.get(I),q=p.state.lights,bt=p.state.shadowsArray,Ct=q.state.version,Ot=tt.getParameters(I,q.state,bt,X,j),Dt=tt.getProgramCacheKey(Ot),jt=Q.programs;Q.environment=I.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(I.isMeshStandardMaterial?Jt:Zt).get(I.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,jt===void 0&&(I.addEventListener("dispose",ht),jt=new Map,Q.programs=jt);let te=jt.get(Dt);if(te!==void 0){if(Q.currentProgram===te&&Q.lightsStateVersion===Ct)return Qu(I,Ot),te}else Ot.uniforms=tt.getUniforms(I),I.onBeforeCompile(Ot,v),te=tt.acquireProgram(Ot,Dt),jt.set(Dt,te),Q.uniforms=Ot.uniforms;let Xt=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Xt.clippingPlanes=Mt.uniform),Qu(I,Ot),Q.needsLights=Rp(I),Q.lightsStateVersion=Ct,Q.needsLights&&(Xt.ambientLightColor.value=q.state.ambient,Xt.lightProbe.value=q.state.probe,Xt.directionalLights.value=q.state.directional,Xt.directionalLightShadows.value=q.state.directionalShadow,Xt.spotLights.value=q.state.spot,Xt.spotLightShadows.value=q.state.spotShadow,Xt.rectAreaLights.value=q.state.rectArea,Xt.ltc_1.value=q.state.rectAreaLTC1,Xt.ltc_2.value=q.state.rectAreaLTC2,Xt.pointLights.value=q.state.point,Xt.pointLightShadows.value=q.state.pointShadow,Xt.hemisphereLights.value=q.state.hemi,Xt.directionalShadowMap.value=q.state.directionalShadowMap,Xt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xt.spotShadowMap.value=q.state.spotShadowMap,Xt.spotLightMatrix.value=q.state.spotLightMatrix,Xt.spotLightMap.value=q.state.spotLightMap,Xt.pointShadowMap.value=q.state.pointShadowMap,Xt.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.currentProgram=te,Q.uniformsList=null,te}function ju(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=io.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Qu(I,X){let j=ft.get(I);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Ep(I,X,j,Q,q){X.isScene!==!0&&(X=J),St.resetTextureUnits();let bt=X.fog,Ct=Q.isMeshStandardMaterial?X.environment:null,Ot=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Zr,Dt=(Q.isMeshStandardMaterial?Jt:Zt).get(Q.envMap||Ct),jt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,te=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xt=!!j.morphAttributes.position,le=!!j.morphAttributes.normal,Se=!!j.morphAttributes.color,Ve=sr;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ve=v.toneMapping);let Ce=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ae=Ce!==void 0?Ce.length:0,Kt=ft.get(Q),Fe=p.state.lights;if(dt===!0&&(W===!0||I!==M)){let yn=I===M&&Q.id===w;Mt.setState(Q,I,yn)}let fe=!1;Q.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Fe.state.version||Kt.outputColorSpace!==Ot||q.isBatchedMesh&&Kt.batching===!1||!q.isBatchedMesh&&Kt.batching===!0||q.isBatchedMesh&&Kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Kt.instancing===!1||!q.isInstancedMesh&&Kt.instancing===!0||q.isSkinnedMesh&&Kt.skinning===!1||!q.isSkinnedMesh&&Kt.skinning===!0||q.isInstancedMesh&&Kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Kt.instancingMorph===!1&&q.morphTexture!==null||Kt.envMap!==Dt||Q.fog===!0&&Kt.fog!==bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Mt.numPlanes||Kt.numIntersection!==Mt.numIntersection)||Kt.vertexAlphas!==jt||Kt.vertexTangents!==te||Kt.morphTargets!==Xt||Kt.morphNormals!==le||Kt.morphColors!==Se||Kt.toneMapping!==Ve||Kt.morphTargetsCount!==Ae)&&(fe=!0):(fe=!0,Kt.__version=Q.version);let Nn=Kt.currentProgram;fe===!0&&(Nn=Pa(Q,X,q));let Ms=!1,On=!1,_o=!1,Ne=Nn.getUniforms(),Jn=Kt.uniforms;if(nt.useProgram(Nn.program)&&(Ms=!0,On=!0,_o=!0),Q.id!==w&&(w=Q.id,On=!0),Ms||M!==I){nt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ne.setValue(U,"projectionMatrix",I.projectionMatrix),Ne.setValue(U,"viewMatrix",I.matrixWorldInverse);let Tn=Ne.map.cameraPosition;Tn!==void 0&&Tn.setValue(U,lt.setFromMatrixPosition(I.matrixWorld)),rt.logarithmicDepthBuffer&&Ne.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ne.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,On=!0,_o=!0)}if(q.isSkinnedMesh){Ne.setOptional(U,q,"bindMatrix"),Ne.setOptional(U,q,"bindMatrixInverse");let yn=q.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ne.setValue(U,"boneTexture",yn.boneTexture,St))}q.isBatchedMesh&&(Ne.setOptional(U,q,"batchingTexture"),Ne.setValue(U,"batchingTexture",q._matricesTexture,St),Ne.setOptional(U,q,"batchingIdTexture"),Ne.setValue(U,"batchingIdTexture",q._indirectTexture,St),Ne.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Ne.setValue(U,"batchingColorTexture",q._colorsTexture,St));let jn=j.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&gt.update(q,j,Nn),(On||Kt.receiveShadow!==q.receiveShadow)&&(Kt.receiveShadow=q.receiveShadow,Ne.setValue(U,"receiveShadow",q.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Jn.envMap.value=Dt,Jn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&X.environment!==null&&(Jn.envMapIntensity.value=X.environmentIntensity),On&&(Ne.setValue(U,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&Cp(Jn,_o),bt&&Q.fog===!0&&ut.refreshFogUniforms(Jn,bt),ut.refreshMaterialUniforms(Jn,Q,D,H,p.state.transmissionRenderTarget[I.id]),io.upload(U,ju(Kt),Jn,St)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(io.upload(U,ju(Kt),Jn,St),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ne.setValue(U,"center",q.center),Ne.setValue(U,"modelViewMatrix",q.modelViewMatrix),Ne.setValue(U,"normalMatrix",q.normalMatrix),Ne.setValue(U,"modelMatrix",q.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let yn=Q.uniformsGroups;for(let Tn=0,kc=yn.length;Tn<kc;Tn++){let zr=yn[Tn];ne.update(zr,Nn),ne.bind(zr,Nn)}}return Nn}function Cp(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function Rp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,X,j){let Q=ft.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ft.get(I.texture).__webglTexture=X,ft.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let j=ft.get(I);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0};let Ip=U.createFramebuffer();this.setRenderTarget=function(I,X=0,j=0){E=I,b=X,S=j;let Q=!0,q=null,bt=!1,Ct=!1;if(I){let Dt=ft.get(I);if(Dt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(U.FRAMEBUFFER,null),Q=!1;else if(Dt.__webglFramebuffer===void 0)St.setupRenderTarget(I);else if(Dt.__hasExternalTextures)St.rebindTextures(I,ft.get(I.texture).__webglTexture,ft.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Xt=I.depthTexture;if(Dt.__boundDepthTexture!==Xt){if(Xt!==null&&ft.has(Xt)&&(I.width!==Xt.image.width||I.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(I)}}let jt=I.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Ct=!0);let te=ft.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(te[X])?q=te[X][j]:q=te[X],bt=!0):I.samples>0&&St.useMultisampledRTT(I)===!1?q=ft.get(I).__webglMultisampledFramebuffer:Array.isArray(te)?q=te[j]:q=te,T.copy(I.viewport),L.copy(I.scissor),F=I.scissorTest}else T.copy(B).multiplyScalar(D).floor(),L.copy(Z).multiplyScalar(D).floor(),F=K;if(j!==0&&(q=Ip),nt.bindFramebuffer(U.FRAMEBUFFER,q)&&Q&&nt.drawBuffers(I,q),nt.viewport(T),nt.scissor(L),nt.setScissorTest(F),bt){let Dt=ft.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,j)}else if(Ct){let Dt=X;for(let jt=0;jt<I.textures.length;jt++){let te=ft.get(I.textures[jt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+jt,te.__webglTexture,j,Dt)}}else if(I!==null&&j!==0){let Dt=ft.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dt.__webglTexture,j)}w=-1},this.readRenderTargetPixels=function(I,X,j,Q,q,bt,Ct,Ot=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt){nt.bindFramebuffer(U.FRAMEBUFFER,Dt);try{let jt=I.textures[Ot],te=jt.format,Xt=jt.type;if(!rt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-Q&&j>=0&&j<=I.height-q&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(X,j,Q,q,Bt.convert(te),Bt.convert(Xt),bt))}finally{let jt=E!==null?ft.get(E).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(I,X,j,Q,q,bt,Ct,Ot=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt)if(X>=0&&X<=I.width-Q&&j>=0&&j<=I.height-q){nt.bindFramebuffer(U.FRAMEBUFFER,Dt);let jt=I.textures[Ot],te=jt.format,Xt=jt.type;if(!rt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,le),U.bufferData(U.PIXEL_PACK_BUFFER,bt.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(X,j,Q,q,Bt.convert(te),Bt.convert(Xt),0);let Se=E!==null?ft.get(E).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,Se);let Ve=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await m0(U,Ve,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,le),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,bt),U.deleteBuffer(le),U.deleteSync(Ve),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,j=0){let Q=Math.pow(2,-j),q=Math.floor(I.image.width*Q),bt=Math.floor(I.image.height*Q),Ct=X!==null?X.x:0,Ot=X!==null?X.y:0;St.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,Ct,Ot,q,bt),nt.unbindTexture()};let Pp=U.createFramebuffer(),Lp=U.createFramebuffer();this.copyTextureToTexture=function(I,X,j=null,Q=null,q=0,bt=null){bt===null&&(q!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=q,q=0):bt=0);let Ct,Ot,Dt,jt,te,Xt,le,Se,Ve,Ce=I.isCompressedTexture?I.mipmaps[bt]:I.image;if(j!==null)Ct=j.max.x-j.min.x,Ot=j.max.y-j.min.y,Dt=j.isBox3?j.max.z-j.min.z:1,jt=j.min.x,te=j.min.y,Xt=j.isBox3?j.min.z:0;else{let jn=Math.pow(2,-q);Ct=Math.floor(Ce.width*jn),Ot=Math.floor(Ce.height*jn),I.isDataArrayTexture?Dt=Ce.depth:I.isData3DTexture?Dt=Math.floor(Ce.depth*jn):Dt=1,jt=0,te=0,Xt=0}Q!==null?(le=Q.x,Se=Q.y,Ve=Q.z):(le=0,Se=0,Ve=0);let Ae=Bt.convert(X.format),Kt=Bt.convert(X.type),Fe;X.isData3DTexture?(St.setTexture3D(X,0),Fe=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(St.setTexture2DArray(X,0),Fe=U.TEXTURE_2D_ARRAY):(St.setTexture2D(X,0),Fe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let fe=U.getParameter(U.UNPACK_ROW_LENGTH),Nn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ms=U.getParameter(U.UNPACK_SKIP_PIXELS),On=U.getParameter(U.UNPACK_SKIP_ROWS),_o=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,te),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);let Ne=I.isDataArrayTexture||I.isData3DTexture,Jn=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let jn=ft.get(I),yn=ft.get(X),Tn=ft.get(jn.__renderTarget),kc=ft.get(yn.__renderTarget);nt.bindFramebuffer(U.READ_FRAMEBUFFER,Tn.__webglFramebuffer),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,kc.__webglFramebuffer);for(let zr=0;zr<Dt;zr++)Ne&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(I).__webglTexture,q,Xt+zr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(X).__webglTexture,bt,Ve+zr)),U.blitFramebuffer(jt,te,Ct,Ot,le,Se,Ct,Ot,U.DEPTH_BUFFER_BIT,U.NEAREST);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||ft.has(I)){let jn=ft.get(I),yn=ft.get(X);nt.bindFramebuffer(U.READ_FRAMEBUFFER,Pp),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Lp);for(let Tn=0;Tn<Dt;Tn++)Ne?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jn.__webglTexture,q,Xt+Tn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jn.__webglTexture,q),Jn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yn.__webglTexture,bt,Ve+Tn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yn.__webglTexture,bt),q!==0?U.blitFramebuffer(jt,te,Ct,Ot,le,Se,Ct,Ot,U.COLOR_BUFFER_BIT,U.NEAREST):Jn?U.copyTexSubImage3D(Fe,bt,le,Se,Ve+Tn,jt,te,Ct,Ot):U.copyTexSubImage2D(Fe,bt,le,Se,jt,te,Ct,Ot);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Jn?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Fe,bt,le,Se,Ve,Ct,Ot,Dt,Ae,Kt,Ce.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Fe,bt,le,Se,Ve,Ct,Ot,Dt,Ae,Ce.data):U.texSubImage3D(Fe,bt,le,Se,Ve,Ct,Ot,Dt,Ae,Kt,Ce):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,bt,le,Se,Ct,Ot,Ae,Kt,Ce.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,bt,le,Se,Ce.width,Ce.height,Ae,Ce.data):U.texSubImage2D(U.TEXTURE_2D,bt,le,Se,Ct,Ot,Ae,Kt,Ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,fe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ms),U.pixelStorei(U.UNPACK_SKIP_ROWS,On),U.pixelStorei(U.UNPACK_SKIP_IMAGES,_o),bt===0&&X.generateMipmaps&&U.generateMipmap(Fe),nt.unbindTexture()},this.initRenderTarget=function(I){ft.get(I).__webglFramebuffer===void 0&&St.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?St.setTextureCube(I,0):I.isData3DTexture?St.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?St.setTexture2DArray(I,0):St.setTexture2D(I,0),nt.unbindTexture()},this.resetState=function(){b=0,S=0,E=null,nt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var J0={type:"change"},cu={type:"start"},Q0={type:"end"},Sc=new $r,j0=new ti,O_=Math.cos(70*Ze.DEG2RAD),Qe=new z,Ln=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lu=1e-6,wc=class extends $o{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ar.ROTATE,MIDDLE:Ar.DOLLY,RIGHT:Ar.PAN},this.touches={ONE:Er.ROTATE,TWO:Er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Ee,this._lastTargetPosition=new z,this._quat=new Ee().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $s,this._sphericalDelta=new $s,this._scale=1,this._panOffset=new z,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new z,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z_.bind(this),this._onPointerDown=B_.bind(this),this._onPointerUp=V_.bind(this),this._onContextMenu=Y_.bind(this),this._onMouseWheel=k_.bind(this),this._onKeyDown=W_.bind(this),this._onTouchStart=X_.bind(this),this._onTouchMove=q_.bind(this),this._onMouseDown=G_.bind(this),this._onMouseMove=H_.bind(this),this._interceptControlDown=Z_.bind(this),this._interceptControlUp=K_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(J0),this.update(),this.state=we.NONE}update(t=null){let e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Ln:i>Math.PI&&(i-=Ln),r<-Math.PI?r+=Ln:r>Math.PI&&(r-=Ln),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Qe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Sc.origin.copy(this.object.position),Sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sc.direction))<O_?this.object.lookAt(this.target):(j0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sc.intersectPlane(j0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>lu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lu||this._lastTargetPosition.distanceToSquared(this.target)>lu?(this.dispatchEvent(J0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ln/60*this.autoRotateSpeed*t:Ln/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Qe.copy(r).sub(this.target);let s=Qe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=t-i.left,s=e-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function B_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function z_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function V_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Q0),this.state=we.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function G_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ar.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=we.DOLLY;break;case Ar.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}break;case Ar.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(cu)}function H_(n){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function k_(n){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(n.preventDefault(),this.dispatchEvent(cu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Q0))}function W_(n){this.enabled!==!1&&this._handleKeyDown(n)}function X_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Er.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=we.TOUCH_ROTATE;break;case Er.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case Er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=we.TOUCH_DOLLY_PAN;break;case Er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(cu)}function q_(n){switch(this._trackPointer(n),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=we.NONE}}function Y_(n){this.enabled!==!1&&n.preventDefault()}function Z_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ed(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new de,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=td(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=td(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function td(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Qt(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var aa={paint:[.44,0,.09,.3,"peel",.04,.16,.55],wall:[.72,0,.16,.34,"peel",.04,.1,.8],steel:[.42,.72,.22,.3,"brush",.09,.24,.6],metal:[.24,1,.08,.3,"brush",.04,.14,.4],plastic:[.33,0,.05,.22,"peel",.02,.08,.35],cloth:[.93,0,.9,.085,"weave",.3,.04,.3],hide:[.5,0,.75,.15,"hide",.1,.2,.35],wood:[.48,0,.16,.62,"wood",.62,.16,.3],carpet:[1,0,1.1,.36,"pile",.55,0,.6],rubber:[.82,0,.3,.2,"peel",.05,.1,.5],gloss:[.09,0,0,.3,"peel",0,.03,.3],ceramic:[.17,0,.02,.3,"peel",.01,.05,.2],leaf:[.52,0,.12,.1,"wood",.35,.1,.1],lit:[.3,0,0,.3,"peel",0,0,0]},oa=["peel","brush","weave","pile","hide","wood","smudge"],la=Object.fromEntries(Object.keys(aa).map((n,t)=>[n,t])),uu=(n,t)=>Object.values(aa).map(e=>e.slice(n,t).map(i=>typeof i=="string"?oa.indexOf(i):i)).map(e=>`vec4(${e.map(i=>i.toFixed(3)).join()})`).join(),ve=256;function $_(){let n=1701,t=()=>(n=n*16807%2147483647)/2147483647,e=()=>new Float32Array(ve*ve);function i(v,y,b,S){let E=Float32Array.from({length:b*S},t),w=F=>Array.from({length:ve},(O,V)=>{let G=V*F/ve,H=Math.floor(G),D=G-H;return[H,(H+1)%F,D*D*(3-2*D)]}),M=w(b),T=w(S),L=0;for(let[F,O,V]of T)for(let[G,H,D]of M){let C=E[F*b+G],N=E[O*b+G],B=C+(E[F*b+H]-C)*D;v[L++]+=y*(B+(N+(E[O*b+H]-N)*D-B)*V)}}let r=(v,y,b,S=.5)=>{let E=e(),w=Array.from({length:b},(T,L)=>S**L),M=w.reduce((T,L)=>T+L);return w.forEach((T,L)=>i(E,T/M,v<<L,y<<L)),E};function s(v){let y=Float32Array.from({length:v*v},t),b=Float32Array.from({length:v*v},t);return e().map((S,E)=>{let w=E%ve*v/ve,M=Math.floor(E/ve)*v/ve,T=Math.floor(w),L=Math.floor(M),F=9;for(let O=-1;O<2;O++)for(let V=-1;V<2;V++){let G=(L+V+v)%v*v+(T+O+v)%v,H=T+O+y[G]-w,D=L+V+b[G]-M;F=Math.min(F,H*H+D*D)}return Math.sqrt(F)})}let o=r(4,4,5),a=r(32,32,3,.6),l=r(3,128,2,.7),c=r(2,40,3),h=s(19),u=s(46),f=r(6,6,4),d=r(150,5,1),g=r(5,2,4),_=r(110,9,1),m={peel:(v,y)=>[a[v]*.7+o[v]*.3,o[y]*.75+(l[y]>.83?.35:.1),o[v]],brush:v=>[l[v],c[v]*.6+l[v]*.4,l[v]*.6+o[v]*.4],weave(v,y,b,S){let w=b*34,M=S*34,T=(Math.floor(w)+Math.floor(M))%2,L=Math.sin(w%1*Math.PI),F=Math.sin(M%1*Math.PI),O=T?L*(.55+.45*F):F*(.55+.45*L);return[O,.5,.28+O*.36+a[v]*.2]},pile(v){let y=1-Math.min(1,u[v]*1.25);return[y,.5,y*.42+a[v]*.42+f[v]*.16]},hide(v){let y=1-h[v]**2*1.1;return[y*.8+a[v]*.2,.75-y*.4,.3+y*.3]},wood(v,y,b){let S=(b*9+g[v]*4.4)%1,E=S**3*(1-S)*6;return[.5-E*.12+(d[v]-.5)*.7,.4+E*.3,.7-E*.4-(_[v]>.8?.2:0)+(d[v]-.5)*.3]},smudge:(v,y)=>[.5,f[v],f[y]*.6+c[y]*.4]},p=new Uint8Array(ve*ve*4*oa.length),A=e();oa.forEach((v,y)=>{let b=y*ve*ve*4,S=m[v];for(let E=0,w=0;E<ve;E++)for(let M=0;M<ve;M++,w++){let[T,L,F]=S(w,M*ve+E,M/ve,E/ve);A[w]=T,p[b+w*4+2]=Ze.clamp(L,0,1)*255,p[b+w*4+3]=Ze.clamp(F,0,1)*255}for(let E=0,w=0;E<ve;E++)for(let M=0;M<ve;M++,w++){let T=E*ve,L=A[T+(M+1)%ve]-A[T+(M+ve-1)%ve],F=A[(E+1)%ve*ve+M]-A[(E+ve-1)%ve*ve+M];p[b+w*4]=Ze.clamp(128-L*300,0,255),p[b+w*4+1]=Ze.clamp(128-F*300,0,255)}});let x=new Kr(p,ve,ve,oa.length);return x.wrapS=x.wrapT=Bs,x.minFilter=Bi,x.magFilter=hn,x.anisotropy=4,x.generateMipmaps=!0,x.needsUpdate=!0,x}function oo(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0})}function ao(n,t=8){let{width:e,height:i}=n.canvas,r=new on(n.getImageData(0,0,e,i));return r.colorSpace=cn,r.anisotropy=t,r.needsUpdate=!0,r}var ze={uGrain:{value:null},uLamps:{value:null},uKeyMap:{value:null},uKeyMatrix:{value:new ee},uKeyDir:{value:new z(0,1,0)},uKeyColor:{value:new $t(0)},uSkyMap:{value:null},uSkyMatrix:{value:new ee},uSkyDir:{value:new z(0,1,0)},uSkyColor:{value:new $t(0)},uFill:{value:new $t(0)},uFloor:{value:new $t(0)},uShade:{value:new z(.01,2,0)},uStill:{value:0},uPace:{value:8}},J_=`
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
`,_i=1,Ac=2,lo=3,Ec=4,ca=5,j_=`
  #include <begin_vertex>
  #ifdef KIT
    vec3 span = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    float cut = min(finish.z, min(span.x, min(span.y, span.z)) * 0.42);
    transformed -= edge * cut / span;
    vPart = transformed * span;
    vFace = normal;
    vFinish = finish.xyw;
  #endif
`,Q_=`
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
`,ty=`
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
  const vec4 COAT[${Object.keys(aa).length}] = vec4[](${uu(0,4)});
  const vec4 GRAIN[${Object.keys(aa).length}] = vec4[](${uu(4,8)});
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
`,ey=`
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
    vec4 w = texture(uGrain, vec3((vWorld.xy + vWorld.zx * vec2(0.83, 0.61)) / 2.3 + roll, ${oa.indexOf("smudge")}.0));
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
`,ny=`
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
`,iy=`
  #include <lights_fragment_maps>
  iblIrradiance = vec3(0.0);
  radiance *= mirror * mix(0.3, 1.0, seen);
  clearcoatRadiance *= mix(0.3, 1.0, seen);
`,ry=`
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
`,sy=`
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
`,oy=`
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
  const vec4 COAT[${Object.keys(aa).length}] = vec4[](${uu(0,4)});
  float gleam = 0.0, mirror = 1.0;
  vec3 dull(vec3 c) { return pow(c, vec3(1.3)) * 0.74; }
  float shade(highp sampler2DShadow map, mat4 to, vec3 p, vec3 n) {
    vec3 q = (to * vec4(p + n * uShade.x * 1.7, 1.0)).xyz;
    return any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0))) ? 1.0 : texture(map, q);
  }
  vec3 relief(vec3 n, vec2 st, vec2 slope) { return n; }
`,ay=`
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
`,Tc=(n,t)=>t.reduce((e,[i,r])=>{if(!e.includes(i))throw Error("Shader chunk moved: "+i);return e.replace(i,()=>r)},n);function ly(n,t,e){let{map:i,side:r,transparent:s,opacity:o,depthWrite:a,vertexColors:l,alphaTest:c}=n,h=new mi({map:i,side:r,transparent:s,opacity:o,depthWrite:a,vertexColors:l,alphaTest:c});h.defines={...t},h.onBeforeCompile=f=>{Object.assign(f.uniforms,ze,e.uniforms),f.vertexShader=Tc(f.vertexShader,[["#include <common>",`#include <common>
`+ry+(e.vertexHead??"")],["#include <begin_vertex>",sy+(e.vertex??"")]]),f.fragmentShader=Tc(f.fragmentShader,[["#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
`+oy+(e.fragmentHead??"")],["vec3 outgoingLight = reflectedLight.indirectDiffuse;",ay.replace("//SURFACE",()=>e.fragment??"")]])};let u="sketch"+JSON.stringify([t,e.vertex,e.fragment]);return h.customProgramCacheKey=()=>u,h}var hu=new Map;function fu(n,t=n.userData.rough){let{material:e,instanceMatrix:i,instanceColor:r,count:s}=n,{geometry:o}=n;if(t&&t!==o){let c=o;o=new c.constructor;for(let[h,u]of Object.entries({...c.attributes,...t.attributes}))o.setAttribute(h,u);o.setIndex(t.index)}hu.has(e)||hu.set(e,e.userData.sketch?.()??e);let a=hu.get(e),l=i?new Li(o,a,0):new Ie(o,a);return i&&Object.assign(l,{instanceMatrix:i,instanceColor:r,count:s}),l.position.copy(n.position),l.quaternion.copy(n.quaternion),l.scale.copy(n.scale),l.renderOrder=n.renderOrder,l.name=n.name,l.layers.set(Ec),n.layers.isEnabled(_i)&&l.layers.enable(ca),l}function ds(n){let t=[];n.traverse(e=>e.isMesh&&e.layers.isEnabled(0)&&t.push(e));for(let e of t)e.layers.disable(0),e.layers.enable(lo),e.parent.add(fu(e));return n}function ri(n,t={},e={}){var r;(r=ze.uGrain).value??(r.value=$_()),n.defines={...n.defines,...t},n.userData.sketch=()=>ly(n,t,e),n.onBeforeCompile=s=>{Object.assign(s.uniforms,ze,e.uniforms),s.vertexShader=Tc(s.vertexShader,[["#include <common>",`#include <common>
`+J_+(e.vertexHead??"")],["#include <begin_vertex>",j_+(e.vertex??"")],["#include <worldpos_vertex>",Q_]]),s.fragmentShader=Tc(s.fragmentShader,[["#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
`+ty+(e.fragmentHead??"")],["#include <emissivemap_fragment>",ey+(e.fragment??"")],["#include <lights_fragment_begin>",ny],["#include <lights_fragment_maps>",iy]])};let i=JSON.stringify([t,e.vertex,e.fragment]);return n.customProgramCacheKey=()=>i,n}var re=(n,t,e)=>new z(n,t,e),cy=re(0,1,0),{clamp:mu}=Ze,nd=n=>n.isQuaternion?n:new Ee().setFromEuler(Array.isArray(n)?new an(...n):new an(0,n,0)),xu=new Map;function ad(n){let t=[],e=[],i=[],r=[],s=(d,g,_)=>(t.push(...d),e.push(...g),i.push(..._),t.length/3-1),o=re(),a=re(),l=re(),c=re(),h=(d,g)=>g.fromArray(t,d*3).addScaledVector(o.fromArray(i,d*3),-.1),u=(d,g,_)=>{h(d,a),h(g,l),h(_,c);let m=l.clone().sub(a).cross(c.clone().sub(a));r.push(...m.dot(a.add(l).add(c))<0?[d,_,g]:[d,g,_])};n(s,u,(d,g,_,m)=>{u(d,g,_),u(d,_,m)});let f=new de;return f.setAttribute("position",new oe(t,3)),f.setAttribute("normal",new oe(e,3)),f.setAttribute("edge",new oe(i,3)),f.setIndex(r),f}var id=()=>ad((n,t,e)=>{let i=new Map,r=(o,a)=>{let l=o+":"+a;return i.has(l)||i.set(l,n(a.map(c=>c/2),a.map((c,h)=>h===o?c:0),a.map((c,h)=>h===o?0:c))),i.get(l)},s=(o,a,l,c,h,u)=>{let f=[];return f[o]=a,f[l]=c,f[h]=u,f};for(let o=0;o<3;o++){let a=(o+1)%3,l=(o+2)%3;for(let c of[-1,1]){e(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,u])=>r(o,s(o,c,a,h,l,u))));for(let h of[-1,1])e(r(o,s(o,c,a,h,l,-1)),r(o,s(o,c,a,h,l,1)),r(a,s(o,c,a,h,l,1)),r(a,s(o,c,a,h,l,-1)))}}for(let o of[-1,1])for(let a of[-1,1])for(let l of[-1,1])t(r(0,[o,a,l]),r(1,[o,a,l]),r(2,[o,a,l]))});function hy(n=3){let t=n*2+1,e=new gi(1,1,1,t,t,t),i=e.attributes.position,r=new Float32Array(i.count*3),s=re();for(let o=0;o<i.count;o++){let a=[i.getX(o),i.getY(o),i.getZ(o)].map(l=>Math.sign(l));s.fromBufferAttribute(i,o),s.set(...s.toArray().map((l,c)=>l-a[c]*.5/t)).normalize(),s.toArray().forEach((l,c)=>r[o*3+c]=a[c]-l),e.attributes.normal.setXYZ(o,s.x,s.y,s.z),i.setXYZ(o,a[0]/2,a[1]/2,a[2]/2)}return e.setAttribute("edge",new Qt(r,3)),e.deleteAttribute("uv"),e}var Hi=(n,t=1,e=!0)=>ad((i,r,s)=>{let o=(h,u,f)=>Array.from({length:n+1},(d,g)=>{let _=g*2*Math.PI/n,m=Math.sin(_),p=Math.cos(_);return f?i([m*u,h,p*u],[0,h*2,0],e?[m,0,p]:[0,0,0]):i([m*u,h,p*u],re(m,t-1,p).normalize().toArray(),e?[0,h*2,0]:[0,0,0])}),a=o(-.5,t),l=o(.5,1),c=[[-.5,t,a],[.5,1,l]];for(let h=0;h<n;h++)s(a[h],a[h+1],l[h+1],l[h]);for(let[h,u,f]of c){let d=o(h,u,!0),g=i([0,h,0],[0,h*2,0],[0,0,0]);for(let _=0;_<n;_++)r(g,d[_],d[_+1]),e&&s(f[_],f[_+1],d[_+1],d[_])}}),gu=!1,ar=(n,t=6)=>gu?Math.max(t,Math.round(n*.26)):n,uy=(n,t=28)=>new Zs(n.map(([e,i])=>new pt(e,i)),ar(t));function fy(){let n=new Fi(1,1,4,9),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getY(e)+.5,r=Math.sin(Math.PI*i**.75)+.02,s=t.getX(e)*r;t.setXYZ(e,s,i,.42*i*i-Math.abs(s)*.3+.012*Math.sin(i*21))}return n.computeVertexNormals(),n}var rd=Math.PI*2,ha={box:id,slab:id,cube:()=>new gi,pad:()=>hy(3),rod6:()=>Hi(7,1,!1),tube14:()=>Hi(14,1,!1),tube32:()=>Hi(32,1,!1),cone6:()=>Hi(7,.74,!1),rod14:()=>Hi(14),rod28:()=>Hi(28),rod56:()=>Hi(56),rod128:()=>Hi(128),taper:()=>Hi(30,.74),cone:()=>Hi(30,50,!1).scale(.02,1,.02),ball:()=>new rr(1,30,20),dot:()=>new rr(1,12,8),dome:()=>new rr(1,40,14,0,rd,0,rd*.26),ring:()=>new Ks(1,.14,12,56),loop:()=>new Ks(1,.14,7,22),hoop:()=>new Vo(1,1,1,40,1,!0),cup:()=>uy([[.001,0],[.78,0],[.92,.05],[1,.96],[.98,1],[.92,1],[.9,.96],[.84,.12],[.001,.1]]),leaf:fy,panel:()=>new Fi},du=new Map;function sd(n,t=!1){let e=n+(t?"~":"");if(!du.has(e)){if(!ha[n])throw Error("Unknown shape: "+n);gu=t,du.set(e,ha[n]()),gu=!1}return du.get(e)}function De(n,t){ha[n]??(ha[n]=t)}function ua(n,t,e,i=!1){n=ar(n,8),t=ar(t);let r=[],s=[];for(let l=0;l<=t;l++)for(let c=0;c<=n;c++)r.push(...e(c/n,l/t));let o=n+1;for(let l=0;l<t;l++)for(let c=0;c<n;c++){let h=l*o+c;s.push(h,h+1,h+o,h+1,h+o+1,h+o)}let a=new de;if(a.setAttribute("position",new oe(r,3)),a.setIndex(s),a.computeVertexNormals(),i){let l=a.attributes.normal,c=re(),h=re();for(let u=0;u<=t;u++)c.fromBufferAttribute(l,u*o).add(h.fromBufferAttribute(l,u*o+n)).normalize(),l.setXYZ(u*o,c.x,c.y,c.z),l.setXYZ(u*o+n,c.x,c.y,c.z)}return a}var od=(n,t)=>Math.sign(n)*Math.abs(n)**t;function co({profile:n,width:t,thick:e,dish:i=()=>0,soft:r=.45,end:s=.08,rise:o=0,steps:a=34,around:l=40}){let c=new ir(n.map(([h,u])=>re(0,h,u)),!1,"centripetal");return ua(l,a,(h,u)=>{let f=.5-.5*Math.cos(Math.PI*u),d=c.getPointAt(f),g=c.getTangentAt(f),_=[-g.z,g.y],m=Math.min(f,1-f)/s,p=m>=1?1:Math.sqrt(Math.max(0,1-(1-m)**2)),A=-h*Math.PI*2,x=od(Math.cos(A),r),v=od(Math.sin(A),r),y=x*t(f)*(.86+.14*p)/2,b=v*e(f)*p/2+i(f)*x*x+(v>0?o*(1-x*x)*(1-(2*f-1)**4):0);return[y,d.y+_[0]*b,d.z+_[1]*b]},!0)}var fa=(n,t=48)=>new Zs(new es(n.map(([e,i])=>new pt(e,i))).getPoints(ar(n.length*5,n.length+1)),ar(t,10)),dy=new Set(["hoop","leaf"]),py=/^(rod|taper|hoop)/,my={box:n=>mu(n*.2,.0015,.013),slab:n=>mu(n*.14,6e-4,.0042),pad:n=>n*.42},gy=n=>mu(n*.14,8e-4,.007),xy=n=>n<.011?"rod6":n<.045?"rod14":n<.24?"rod28":n<1.3?"rod56":"rod128",pu=new Map;function vy(n){if(!pu.has(n)){let t=n==="glass";pu.set(n,ri(new ni({side:n==="solid"?pi:Be,transparent:t,opacity:t?.22:1,depthWrite:!t,roughness:.05}),{KIT:"",LAMPS:"",...t&&{GLASS:""}}))}return pu.get(n)}var _y={box:"cube",slab:"cube",pad:"slab",ball:"dot",dome:"dot",ring:"loop",taper:"cone6",rod14:"rod6",rod28:"rod6",rod56:"tube14",rod128:"tube32"},lr=class{constructor(){Ei(this,"frame",new ee);Ei(this,"parts",[]);Ei(this,"casts",!0)}at(t,e,i,r,s,o=1){let a=this.frame;this.frame=a.clone().multiply(new ee().compose(re(t,e,i),nd(r),re(o,o,o))),s(),this.frame=a}open(t){let e=this.casts;this.casts=!1,t(),this.casts=e}put(t,e,i,r,s,o,a,l,c=0,h="matte",u=0){t==="rod"&&(t=xy(Math.max(o,l))),t==="ring"&&Math.max(o,a)<.06&&(t="loop"),t==="ball"&&Math.max(o,a,l)<.03&&(t="dot");let f=new ee().compose(re(i,r,s),nd(c),re(o,a,l)).premultiply(this.frame),d=h==="glass",g=d?"gloss":h==="matte"?xu.get(e)??"paint":h,_=Math.min(o,a,l),m=f.elements,p=Math.abs(Math.sin(m[12]*12.9+m[13]*78.2+m[14]*37.7)%1);if(!(g in la))throw Error("Unknown finish: "+g);let A={shape:t,side:d?"glass":dy.has(t)?"double":"solid",m:f,color:new $t(e),coat:[la[g],g==="lit"?u||1.5:0,(my[t]??gy)(_),Math.min(p,.999)+(py.test(t)?1:0)],casts:this.casts&&!d&&Math.max(o,a,l)>.035,size:Math.max(o,a,l),lamps:null};return this.parts.push(A),A}box(t,e,i,r,s,o,a,l,c){return this.put("box",a,t,e,i,r,s,o,l,c)}slab(t,e,i,r,s,o,a,l,c){return this.put("slab",a,t,e,i,r,s,o,l,c)}form(t,e,i,r,s,o=0,a="matte",l=[1,1,1]){return this.put(t,s,e,i,r,...l,o,a)}pad(t,e,i,r,s,o,a,l,c="hide"){return this.put("pad",a,t,e,i,r,s,o,l,c)}rod(t,e,i,r,s,o,a,l){return this.put("rod",o,t,e,i,r,s,r,a,l)}glow(t,e,i,r,s,o,a,l="slab",c=0,h=0){return this.put(l,a,t,e,i,r,s,o,c,"lit",h)}bar(t,e,i,r,s="rod",o){let a=re(...t),l=re(...e).sub(a),c=a.clone().addScaledVector(l,.5),h=l.length();return this.put(s,r,c.x,c.y,c.z,i,h,i,new Ee().setFromUnitVectors(cy,l.normalize()),o)}path(t,e,i,r){for(let s=1;s<t.length;s++)this.bar(t[s-1],t[s],e,i,"rod",r)}cable(t,e,i,r=14,s="rubber"){let o=`cable:${e}:${r}:${t}`;De(o,()=>new Yo(new ir(t.map(a=>re(...a))),ar(r*3,t.length+1),e,ar(e<.012?7:12,5))),this.put(o,i,0,0,0,1,1,1,0,s)}};function Cr(n,t=!1){let e=new $e,i=new Map;for(let r of n){let s=[r.shape,r.side,r.casts,!t&&r.size<.085].join("|");i.has(s)||i.set(s,[]),i.get(s).push(r)}for(let[r,s]of i){let[o,a,l,c]=r.split("|"),h=sd(_y[o]??o,!0),u=new de,f=s.length,d=new Float32Array(f*4),g=new Float32Array(f*4),_=new Float32Array(f*4),m=(A,x)=>{A.setIndex(x.index);for(let[v,y]of Object.entries(x.attributes))A.setAttribute(v,y);return A},p=new Li(m(u,t?h:sd(o)),vy(a),f);s.forEach((A,x)=>{p.setMatrixAt(x,A.m),p.setColorAt(x,A.color),d.set(A.coat,x*4);for(let v=0;v<4;v++)g[x*4+v]=A.lamps?.[v]??-1,_[x*4+v]=A.lamps?.[v+4]??-1}),u.setAttribute("finish",new Rn(d,4)),u.setAttribute("lampA",new Rn(g,4)),u.setAttribute("lampB",new Rn(_,4)),p.name=o,p.layers.set(lo),l==="true"&&p.layers.enable(_i),a==="glass"&&(p.renderOrder=2),e.add(p),c!=="true"&&e.add(fu(p,t?u:h))}return e}function Cc(n,[t,e,i]){let r=new Map,s=new $e,o=re();for(let a of n){o.setFromMatrixPosition(a.m);let l=[Math.floor(o.x/t),Math.floor((o.y+1)/e),Math.floor(o.z/i)].join();r.has(l)||r.set(l,[]),r.get(l).push(a)}for(let a of r.values())s.add(Cr(a));return s}var si=Uint8Array,ho=Uint16Array,yy=Int32Array,ld=new si([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cd=new si([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),by=new si([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),hd=function(n,t){for(var e=new ho(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var r=new yy(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)r[s]=s-e[i]<<5|i;return{b:e,r}},ud=hd(ld,2),fd=ud.b,My=ud.r;fd[28]=258,My[258]=28;var dd=hd(cd,0),Sy=dd.b,SS=dd.r,yu=new ho(32768);for(xe=0;xe<32768;++xe)cr=(xe&43690)>>1|(xe&21845)<<1,cr=(cr&52428)>>2|(cr&13107)<<2,cr=(cr&61680)>>4|(cr&3855)<<4,yu[xe]=((cr&65280)>>8|(cr&255)<<8)>>1;var cr,xe,da=(function(n,t,e){for(var i=n.length,r=0,s=new ho(t);r<i;++r)n[r]&&++s[n[r]-1];var o=new ho(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new ho(1<<t);var l=15-t;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=t-n[r],u=o[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[yu[u]>>l]=c}else for(a=new ho(i),r=0;r<i;++r)n[r]&&(a[r]=yu[o[n[r]-1]++]>>15-n[r]);return a}),pa=new si(288);for(xe=0;xe<144;++xe)pa[xe]=8;var xe;for(xe=144;xe<256;++xe)pa[xe]=9;var xe;for(xe=256;xe<280;++xe)pa[xe]=7;var xe;for(xe=280;xe<288;++xe)pa[xe]=8;var xe,pd=new si(32);for(xe=0;xe<32;++xe)pd[xe]=5;var xe;var wy=da(pa,9,1);var Ty=da(pd,5,1),vu=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},yi=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},_u=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Ay=function(n){return(n+7)/8|0},Ey=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new si(n.subarray(t,e))};var Cy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],hr=function(n,t,e){var i=new Error(t||Cy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,hr),!e)throw i;return i},Ry=function(n,t,e,i){var r=n.length,s=i?i.length:0;if(!r||t.f&&!t.l)return e||new si(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new si(r*3));var c=function(mt){var Ut=e.length;if(mt>Ut){var U=new si(Math.max(Ut*2,mt));U.set(e),e=U}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,_=t.m,m=t.n,p=r*8;do{if(!d){h=yi(n,u,1);var A=yi(n,u+1,3);if(u+=3,A)if(A==1)d=wy,g=Ty,_=9,m=5;else if(A==2){var b=yi(n,u,31)+257,S=yi(n,u+10,15)+4,E=b+yi(n,u+5,31)+1;u+=14;for(var w=new si(E),M=new si(19),T=0;T<S;++T)M[by[T]]=yi(n,u+T*3,7);u+=S*3;for(var L=vu(M),F=(1<<L)-1,O=da(M,L,1),T=0;T<E;){var V=O[yi(n,u,F)];u+=V&15;var x=V>>4;if(x<16)w[T++]=x;else{var G=0,H=0;for(x==16?(H=3+yi(n,u,3),u+=2,G=w[T-1]):x==17?(H=3+yi(n,u,7),u+=3):x==18&&(H=11+yi(n,u,127),u+=7);H--;)w[T++]=G}}var D=w.subarray(0,b),C=w.subarray(b);_=vu(D),m=vu(C),d=da(D,_,1),g=da(C,m,1)}else hr(1);else{var x=Ay(u)+4,v=n[x-4]|n[x-3]<<8,y=x+v;if(y>r){l&&hr(0);break}a&&c(f+v),e.set(n.subarray(x,y),f),t.b=f+=v,t.p=u=y*8,t.f=h;continue}if(u>p){l&&hr(0);break}}a&&c(f+131072);for(var N=(1<<_)-1,B=(1<<m)-1,Z=u;;Z=u){var G=d[_u(n,u)&N],K=G>>4;if(u+=G&15,u>p){l&&hr(0);break}if(G||hr(2),K<256)e[f++]=K;else if(K==256){Z=u,d=null;break}else{var at=K-254;if(K>264){var T=K-257,dt=ld[T];at=yi(n,u,(1<<dt)-1)+fd[T],u+=dt}var W=g[_u(n,u)&B],$=W>>4;W||hr(3),u+=W&15;var C=Sy[$];if($>3){var dt=cd[$];C+=_u(n,u)&(1<<dt)-1,u+=dt}if(u>p){l&&hr(0);break}a&&c(f+131072);var lt=f+at;if(f<C){var ct=s-C,J=Math.min(C,lt);for(ct+f<0&&hr(3);f<J;++f)e[f]=i[ct+f]}for(;f<lt;++f)e[f]=e[f-C]}}t.l=d,t.p=Z,t.b=f,t.f=h,d&&(h=1,t.m=_,t.d=g,t.n=m)}while(!h);return f!=e.length&&o?Ey(e,0,f):e.subarray(0,f)};var Iy=new si(0);function md(n,t){return Ry(n,{i:2},t&&t.out,t&&t.dictionary)}var Py=typeof TextDecoder<"u"&&new TextDecoder,Ly=0;try{Py.decode(Iy,{stream:!0}),Ly=1}catch{}var Te=(n=0,t=0,e=0)=>new z(n,t,e),{clamp:fo,smoothstep:ga,lerp:ES}=Ze,Hn;function xd(n){let t=md(n),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),r=4+e;function s(c){let[h,u,f,d]=i.arrays[c],g=new Int32Array(u),_=u/f;for(let m=0,p=r+h;m<d;m++)for(let A=0;A<f;A++)for(let x=0;x<_;x++)g[x*f+A]|=t[p++]<<8*m;for(let m=0;m<u;m++){let p=g[m];g[m]=(p&1?-(p+1)/2:p/2)+(m>=f?g[m-f]:0)}return g}let o=c=>{let h=s(c+"0"),u=s(c+"1"),f=new Uint32Array(h.length*4);return h.forEach((d,g)=>{f[g*4]=d;for(let _=0;_<3;_++)f[g*4+_+1]=d+u[g*3+_]}),f},a=(c,h)=>{let u=s(c),f=h&&s(h),d=Float32Array.from(u,g=>g/i.grid/10);return f?.forEach((g,_)=>d[_]+=g/i.loose/10),d},l=(c,h)=>Float32Array.from(s(c),u=>u/h);Hn={sheet:i,bones:i.bones,head:o("head"),hand:o("hand"),arm:o("arm"),suit:o("suit"),lash:o("lash"),copies:s("skinCopy"),uv:l("skinUV",4095),skinBone:s("skinBone"),skinPull:s("skinPull"),suitBone:s("suitBone"),suitPull:s("suitPull"),lidAt:s("lidAt"),lid:Float32Array.from(s("lid"),c=>c/i.grid/10),looks:new Map,wigs:new Map,shape:a,quads:o,read:s,uvOf:l},Hn.id=Object.fromEntries(i.bones.map(([c],h)=>[c,h]))}var un=()=>Hn;function bu(n){if(Hn.looks.has(n))return Hn.looks.get(n);let{sheet:t,shape:e}=Hn,{sex:i,hair:r,eyes:s}=t.looks[n],o=e("skin:"+i,"skin:"+n),a=e("suit:"+i,"suit:"+n),l=e("lash:"+i,"lash:"+n),c=e("joint:"+i,"joint:"+n),h=e("tip:"+i,"tip:"+n),u=e("joint:"+i),f=e("tip:"+i),d=e("hair:"+r,"hair:"+n),g=(b,S)=>{for(let E=1;E<b.length;E+=3)b[E]-=S},_=ce(c,Hn.id.neck_01),m=ce(c,Hn.id.head),p=i==="female"?1.02:1.055,A=(b,S=b.length/3)=>{for(let E=0;E<S;E++){let w=b[E*3+1],M=1+(p-1)*ga(w,_.y+.03,m.y+.02);b[E*3]*=M,b[E*3+1]=m.y+(w-m.y)*M,b[E*3+2]=m.z+(b[E*3+2]-m.z)*M}};for(let[b,S]of[[o,t.heads],[l],[d]])A(b,S);let x=9;for(let b=1;b<a.length;b+=3)x=Math.min(x,a[b]);for(let b of[o,a,l,c,h,d,u,f])g(b,x);let v=s.map(b=>{let S=b.slice(0,3).map(E=>E/10);return A(S,1),{at:Te(S[0],S[1]-x,S[2]),r:b[3]/10*p}}),y={sex:i,hair:r,skin:o,suit:a,lash:l,wig:d,joints:c,tips:h,common:u,fingers:f,eye:v};return y.rig=Dy(c,h),Hn.looks.set(n,y),y}var ce=(n,t)=>Te(n[t*3],n[t*3+1],n[t*3+2]),tn=(n,t)=>t.clone().sub(n).normalize(),Rc=(n,t)=>n.clone().addScaledVector(t,-n.dot(t)).normalize();function ma(n,t,e,i){let r=(s,o)=>{let a=s.clone().normalize(),l=Rc(o,a);return new ee().makeBasis(l,a,Te().crossVectors(l,a))};return new Ee().setFromRotationMatrix(r(e,i).multiply(r(n,t).transpose()))}var uo=(n,t)=>new Ee().setFromAxisAngle(n,t),ur=(n,t,e)=>new Ee().setFromEuler(new an(n,t,e));function Dy(n,t){let{id:e}=Hn,i=s=>ce(n,e[s]),r=["r","l"].map(s=>{let o=s==="l"?1:-1,a=i("upperarm_"+s),l=i("lowerarm_"+s),c=i("hand_"+s),h=i("middle_01_"+s),u=i("thigh_"+s),f=i("calf_"+s),d=i("foot_"+s),g=i("ball_"+s),_=tn(c,h),m=Rc(ce(t,e["middle_03_"+s]).sub(h).normalize(),_),p=tn(a,l),A=tn(l,c);return{e:s,s:o,shoulder:a,elbow:l,wrist:c,upper:p,fore:A,hinge:Te().crossVectors(p,A).normalize(),a:a.distanceTo(l),b:l.distanceTo(c),along:_,palm:m,reach:c.distanceTo(h),hip:u,thigh:tn(u,f),shin:tn(f,d),c:u.distanceTo(f),d:f.distanceTo(d),ankle:d,step:g.z-d.z,toe:g.y}});return{sides:r,pelvis:i("pelvis"),leg:(r[0].hip.y+r[1].hip.y)/2}}function gd(n,t,e,i,r){let s=t.clone().sub(n),o=fo(s.length(),Math.abs(e-i)+.02,(e+i)*.9985);s.normalize();let a=(e*e-i*i+o*o)/(2*o),l=Math.sqrt(Math.max(0,e*e-a*a)),c=Rc(r,s);return{joint:n.clone().addScaledVector(s,a).addScaledVector(c,l),end:n.clone().addScaledVector(s,o),out:c}}var xa=.022;function vd(n,t,e=1){let{id:i,bones:r}=Hn,{rig:s,joints:o}=n,a=r.map(()=>new Ee),l=r.map((T,L)=>ce(o,L)),c=T=>Te(...T).multiplyScalar(1/e),h=t.seat!==void 0,[u,f,d]=[t.lean??0,t.twist??0,t.roll??0],g=Te(t.shift??0,h?t.seat/e+.098:t.hip/.905*(s.leg+xa)*.988,t.back??0),_=ur(u+(h?.03:0),f,d),m=h?ur(u*.25-.13,f*.2,d*.3):ur(u*.55+.02,f*.35,d*.4),p=(T,L,F)=>{let O=i[T],V=i[F];a[O].copy(L),F&&l[O].copy(ce(o,O)).sub(ce(o,V)).applyQuaternion(a[V]).add(l[V])},A=s.sides[0].hip.clone().add(s.sides[1].hip).multiplyScalar(.5);a[i.pelvis].copy(m),l[i.pelvis].copy(s.pelvis).sub(A).applyQuaternion(m).add(g),a[i.Root].identity();let x=T=>m.clone().slerp(_,T);p("spine_01",x(.35),"pelvis"),p("spine_02",x(.7),"spine_01"),p("spine_03",_,"spine_02");let[v,y,b=0]=t.head??[0,0],S=_.clone().multiply(ur(v,y,b)),E=_.clone().slerp(S,.42);p("neck_01",E,"spine_03"),p("head",S,"neck_01");let w=[],M=[];return s.sides.forEach((T,L)=>{let{e:F,s:O}=T,V=c(t.hands[L]),G="clavicle_"+F,H="upperarm_"+F;p(G,_,"spine_03"),p(H,_,G);let D=l[i[H]].clone(),C=V.clone().sub(D).applyQuaternion(_.clone().invert()),N=C.length()/(T.a+T.b+T.reach),B=fo(C.y*.55,-.04,.32)*ga(N,.4,1),Z=fo(C.z*.45,-.12,.28)*ga(N,.45,1);p(G,_.clone().multiply(ur(0,-O*Z,O*B)),"spine_03"),p(H,_,G);let K=l[i[H]],at=t.elbow??[.3,-1,-.8],dt=Te(O*at[0],at[1],at[2]),W=t.palm?.[L]??"side",$=tn(K,V),lt=Te(-O,0,0),ct;for(let rt=0;rt<4;rt++){ct=gd(K,V.clone().addScaledVector($,-T.reach*.86),T.a,T.b,dt);let nt=tn(ct.joint,ct.end),xt=Te(nt.x,0,nt.z);xt.lengthSq()<.02&&xt.set(0,0,1),xt.normalize(),t.point?.[L]?$=Te(...t.point[L]).normalize():W==="down"?$=xt.clone().multiplyScalar(.8).addScaledVector(Te(-O*.16,0,.55),.55).add(Te(0,-.1,0)).normalize():W==="up"?$=xt.clone().lerp(nt,.4).add(Te(0,.16,0)).normalize():$=nt.clone().lerp(Te(0,nt.y,nt.z),.18).normalize();let ft=nt.angleTo($);ft>1.05&&($=nt.clone().lerp($,1.05/ft).normalize()),lt=W==="down"?Te(O*.1,-1,0):W==="up"?Te(-O*.25,1,.1):Te(-O,0,0).applyQuaternion(_).addScaledVector(Te(0,-.16,-.12),1),t.face?.[L]&&(lt=Te(...t.face[L]))}let J=tn(K,ct.joint),mt=tn(ct.joint,ct.end),Ut=Te().crossVectors(J,mt),U=Ut.length()>.06?Ut.normalize():Te().crossVectors(ct.out,J).normalize();a[i[H]].copy(ma(T.upper,T.hinge,J,U)),l[i["lowerarm_"+F]].copy(ct.joint),a[i["lowerarm_"+F]].copy(ma(T.fore,T.hinge,mt,U));let ot=ma(T.along,T.palm,$,lt);l[i["hand_"+F]].copy(ct.end),a[i["hand_"+F]].copy(ot);let st=(rt,nt,xt)=>{let ft=nt.clone().invert().multiply(rt),St=xt.x*ft.x+xt.y*ft.y+xt.z*ft.z,Zt=2*Math.atan2(St,ft.w);return Zt>Math.PI&&(Zt-=2*Math.PI),Zt<-Math.PI&&(Zt+=2*Math.PI),Zt};w.push({upper:st(a[i[H]],a[i[G]],T.upper),fore:st(ot,a[i["lowerarm_"+F]],T.fore)}),Uy(n,a,l,L,t.curl?.[L]??(t.hold?.[L]||t.both?.85:.35),t.grip?.[L]),M.push(ct.end.clone().addScaledVector($,T.reach*.86).addScaledVector(lt.normalize(),.012))}),s.sides.forEach((T,L)=>{let{e:F,s:O}=T,V="thigh_"+F;p(V,m,"pelvis");let G=t.toes?.[L]??0,[H,D,C]=c(t.feet[L]).toArray(),N=T.ankle.y+xa,B=D>.06?D:0,Z=O*(t.turnout??.13),K=Te(H,B+N*Math.cos(G)+Math.sin(Math.abs(G))*(G>0?T.step:.055),C+(G>0?T.step*(1-Math.cos(G)):0)),at=Te(O*(t.knees??.1),.12,1),dt=gd(l[i[V]],K,T.c,T.d,at),W=tn(l[i[V]],dt.joint),$=tn(dt.joint,dt.end),lt=Te().crossVectors(dt.out,W).normalize(),ct=Te(1,0,0);a[i[V]].copy(ma(T.thigh,ct,W,lt)),l[i["calf_"+F]].copy(dt.joint),a[i["calf_"+F]].copy(ma(T.shin,ct,$,lt)),l[i["foot_"+F]].copy(dt.end),a[i["foot_"+F]].copy(ur(0,Z,0)).multiply(ur(G,0,0)),p("ball_"+F,ur(0,Z,0).multiply(ur(Math.min(G,0)+Math.max(0,G)*.12,0,0)),"foot_"+F)}),{q:a,p:l,twists:w,palms:M,gaze:S}}function Uy(n,t,e,i,r,s){let{id:o}=Hn,{rig:a,joints:l,tips:c}=n,{e:h,along:u,palm:f}=a.sides[i],d=t[o["hand_"+h]],g=Te().crossVectors(u,f).normalize(),_=(S,E,w)=>{let M=o[S],T=o[w];t[M].copy(d).multiply(E),e[M].copy(ce(l,M)).sub(ce(l,T)).applyQuaternion(t[T]).add(e[T])};["index","middle","ring","pinky"].forEach((S,E)=>{let w=fo(s?.[E]??r*(.82+E*.12),-.1,1.05),M="hand_"+h,T=0,L=o[`${S}_01_${h}`],F=tn(ce(l,L),ce(c,L)),O=Math.atan2(F.dot(g),F.dot(u)),V=uo(f,O*(.92-E*.08)*(s?.fan??1));[1,2,3].forEach(G=>{let H=`${S}_0${G}_${h}`,D=ce(l,o[H]),C=ce(c,o[H]),N=Rc(tn(D,C),g),B=Math.atan2(N.dot(f),N.dot(u));T+=w*[1.12,1.62,.95][G-1],_(H,V.clone().multiply(uo(g,T-B)),M),M=H})});let m=ce(l,o["thumb_01_"+h]),p=tn(m,ce(c,o["thumb_03_"+h])),A=Te().crossVectors(p,f).normalize(),x=Te().crossVectors(p,tn(m,ce(l,o["ring_01_"+h]))).normalize(),v=fo(r,0,1),y=uo(A,.12+v*.4).multiply(uo(x,.2+v*.2)),b="hand_"+h;[1,2,3].forEach(S=>{let E=`thumb_0${S}_${h}`,w=o[E];t[w].copy(d).multiply(y).multiply(uo(x,[0,.12,.3][S-1]*v*1.6)),e[w].copy(ce(l,w)).sub(ce(l,o[b])).applyQuaternion(t[o[b]]).add(e[o[b]]),b=E})}function va(n,t,e,i,r,s,o=new Float32Array(n.length)){let{id:a,bones:l}=Hn,{q:c,p:h,twists:u}=i,f=l.length,d=new Float32Array(f*4),g=new Float32Array(f*4),_=(x,v,y,b)=>{let S=y.clone().applyQuaternion(v).negate().add(b),{x:E,y:w,z:M,w:T}=v;d.set([E,w,M,T],x*4),g.set([.5*(S.x*T+S.y*M-S.z*w),.5*(S.y*T+S.z*E-S.x*M),.5*(S.z*T+S.x*w-S.y*E),-.5*(S.x*E+S.y*w+S.z*M)],x*4)};l.forEach((x,v)=>_(v,c[v],ce(r,v),h[v]));let m=8,p=s.sides.flatMap(({e:x,upper:v,fore:y,a:b,b:S},E)=>[[a["upperarm_"+x],v,b,u[E].upper,!0],[a["lowerarm_"+x],y,S,u[E].fore,!1]]),A=new Map;for(let[x,v,y,b,S]of p){let E=ce(r,x),w=new Float32Array((m+1)*4),M=new Float32Array((m+1)*4);for(let T=0;T<=m;T++){let L=T/m,F=c[x].clone().multiply(uo(v,b*(S?ga(L,0,.75)-1:ga(L,.2,1))));_(x,F,E,h[x]),w.set(d.subarray(x*4,x*4+4),T*4),M.set(g.subarray(x*4,x*4+4),T*4)}A.set(x,{r:w,d:M,joint:E,line:v,length:y})}for(let x=0,v=n.length/3;x<v;x++){let y=n[x*3],b=n[x*3+1],S=n[x*3+2],E=0,w=0,M=0,T=0,L=0,F=0,O=0,V=0,G,H,D,C;for(let at=0;at<4;at++){let dt=e[x*4+at];if(!dt)break;dt/=255;let W=t[x*4+at],$=d,lt=g,ct=W*4,J=A.get(W);if(J){let{joint:mt,line:Ut}=J,U=((y-mt.x)*Ut.x+(b-mt.y)*Ut.y+(S-mt.z)*Ut.z)/J.length;$=J.r,lt=J.d,ct=Math.round(fo(U,0,1)*m)*4}at===0?(G=$[ct],H=$[ct+1],D=$[ct+2],C=$[ct+3]):G*$[ct]+H*$[ct+1]+D*$[ct+2]+C*$[ct+3]<0&&(dt=-dt),E+=$[ct]*dt,w+=$[ct+1]*dt,M+=$[ct+2]*dt,T+=$[ct+3]*dt,L+=lt[ct]*dt,F+=lt[ct+1]*dt,O+=lt[ct+2]*dt,V+=lt[ct+3]*dt}let N=1/Math.hypot(E,w,M,T);E*=N,w*=N,M*=N,T*=N,L*=N,F*=N,O*=N,V*=N;let B=w*S-M*b+T*y,Z=M*y-E*S+T*b,K=E*b-w*y+T*S;o[x*3]=y+2*(w*K-M*Z)+2*(T*L-V*E+w*O-M*F),o[x*3+1]=b+2*(M*B-E*K)+2*(T*F-V*w+M*L-E*O),o[x*3+2]=S+2*(E*Z-w*B)+2*(T*O-V*M+E*F-w*L)}return o}function ki(n,t,e=new Float32Array(n.length)){e.fill(0);for(let i=0;i<t.length;i+=4){let r=t[i]*3,s=t[i+1]*3,o=t[i+2]*3,a=t[i+3]*3,l=n[o]-n[r],c=n[o+1]-n[r+1],h=n[o+2]-n[r+2],u=n[a]-n[s],f=n[a+1]-n[s+1],d=n[a+2]-n[s+2],g=c*d-h*f,_=h*u-l*d,m=l*f-c*u;for(let p of o===a?[r,s,o]:[r,s,o,a])e[p]+=g,e[p+1]+=_,e[p+2]+=m}for(let i=0;i<e.length;i+=3){let r=Math.hypot(e[i],e[i+1],e[i+2])||1;e[i]/=r,e[i+1]/=r,e[i+2]/=r}return e}var{clamp:Su,smoothstep:en,lerp:Dn}=Ze,wu=(n=0,t=0,e=0)=>new z(n,t,e),ya={tunic:0,trousers:1,boot:2,sole:3};function Fy(n,t){let e=new Map,i=n.length/4,r=Array.from({length:t},()=>({faces:[],edges:[]}));for(let f=0;f<i;f++)for(let d=0;d<4;d++){let g=n[f*4+d],_=n[f*4+(d+1)%4],m=g<_?g*t+_:_*t+g,p=e.get(m);p||(p={id:e.size,a:g,b:_,faces:[]},e.set(m,p),r[g].edges.push(p),r[_].edges.push(p)),p.faces.push(f),r[g].faces.push(f)}let s=[0],o=[],a=[],l=f=>{for(let[d,g]of f)o.push(d),a.push(g);s.push(o.length)},c=(f,d)=>[0,1,2,3].map(g=>[n[f*4+g],d/4]);for(let f=0;f<t;f++){let{faces:d,edges:g}=r[f],_=g.filter(m=>m.faces.length<2);if(_.length)l([[f,.75],..._.slice(0,2).map(m=>[m.a===f?m.b:m.a,.25/Math.min(2,_.length)])]);else{let m=d.length;l([[f,(m-3)/m+1/m],...g.map(p=>[p.a===f?p.b:p.a,1/(m*m)]),...d.flatMap(p=>c(p,1/(m*m)))])}}for(let f=0;f<i;f++)l(c(f,1));for(let{a:f,b:d,faces:g}of e.values())l(g.length<2?[[f,.5],[d,.5]]:[[f,.25],[d,.25],...g.flatMap(_=>c(_,.25))]);let h=(f,d)=>t+i+e.get(f<d?f*t+d:d*t+f).id,u=[];for(let f=0;f<i;f++)for(let d=0;d<4;d++){let g=n[f*4+d];u.push(g,h(g,n[f*4+(d+1)%4]),t+f,h(n[f*4+(d+3)%4],g))}return{n:s.length-1,quads:Uint32Array.from(u),start:Uint32Array.from(s),index:Uint32Array.from(o),weight:Float32Array.from(a)}}function _a(n,t,e=3){let i=new Float32Array(n.n*e);for(let r=0;r<n.n;r++)for(let s=n.start[r];s<n.start[r+1];s++)for(let o=0;o<e;o++)i[r*e+o]+=t[n.index[s]*e+o]*n.weight[s];return i}function Ny(n,t){let e=new Set,i=[[],[],[]],r=Array.from({length:t},()=>new Map),s=(a,l,c)=>{let h=a<l?a*t+l:l*t+a;a===l||e.has(h)||(e.add(h),i[c].push(a*3,l*3))};for(let a=0;a<n.length;a+=4)for(let l=0;l<4;l++){let c=n[a+l],h=n[a+(l+1)%4],u=n[a+(l+3)%4];s(c,h,0);for(let f of[h,u])r[c].has(f)||r[c].set(f,new Set);r[c].get(h).add(u),r[c].get(u).add(h)}for(let a=0;a<n.length;a+=4)s(n[a],n[a+2],1),s(n[a+1],n[a+3],1);r.forEach(a=>{for(let[l,c]of a)for(let h of a.keys())l<h&&!c.has(h)&&a.size===4&&s(l,h,2)});let o=0;return{pairs:Uint32Array.from(i.flat()),ends:i.map(a=>o+=a.length/2)}}function Oy(n){let{suit:t}=un(),e=[];for(let l=0;l<t.length;l+=4){let c=t.subarray(l,l+4);c.some(h=>n(h))&&e.push(...c)}let i=new Map;for(let l of e)i.has(l)||i.set(l,i.size);let r=Uint32Array.from(e,l=>i.get(l)),s=Uint32Array.from(i.keys()),o=[];for(let l=0;l<r.length;l+=4)for(let c=0;c<4;c++){let h=r[l+c],u=r[l+(c+1)%4];if(n(s[h])!==n(s[u])){let[f,d]=n(s[h])?[u,h]:[h,u];o[f]??(o[f]=d)}}for(let l=0;l<r.length;l+=4){let c=r.subarray(l,l+4),h=c.find(u=>n(s[u]));for(let u of c)n(s[u])||(o[u]??(o[u]=h))}let a=[{quads:r,n:s.length}];return{verts:s,inside:o,levels:a,level(l){var c;for(;a.length<=l;){let h=a.at(-1);a.push(Fy(h.quads,h.n))}return(c=a[l]).threads??(c.threads=Ny(a[l].quads,a[l].n)),a[l]}}}var Mu=new Map;function Rr(n){if(n.marks)return n.marks;let{id:t}=un(),e=u=>ce(n.joints,t[u]),i=e("thigh_l").y,r=e("neck_01"),s=e("foot_l").y,o=0,a=[];for(let u=0;u<n.suit.length;u+=3){let[f,d,g]=n.suit.subarray(u,u+3);Math.abs(d-r.y-.045)<.014&&(o=Math.max(o,Math.abs(f))),Math.abs(g-r.z)<.05&&d>r.y-.12&&a.push([Math.abs(f),d])}let l=o+.019,c=a.map(([u,f])=>[Math.abs(u-l),f]).sort((u,f)=>u[0]-f[0]).slice(0,6),h=c.reduce((u,[,f])=>u+f,0)/c.length;return n.marks={hip:i,neck:r,ankle:s,chest:e("spine_03").y,head:e("head"),collar:(u,f,d)=>f-h+.42*(d-r.z)-.9*Math.max(0,Math.hypot(u,d-r.z)-l)+(d>r.z?.034*Math.max(0,1-Math.abs(u)/.038):0),hem:i-.022,waist:e("spine_01").y+.012,belt:e("spine_01").y-.018,cuffs:["r","l"].map(u=>({elbow:e("lowerarm_"+u),wrist:e("hand_"+u),shoulder:e("upperarm_"+u),line:tn(e("lowerarm_"+u),e("hand_"+u)),upper:tn(e("upperarm_"+u),e("lowerarm_"+u))})),legs:["r","l"].map(u=>({knee:e("calf_"+u),ankle:e("foot_"+u),ball:e("ball_"+u),line:tn(e("calf_"+u),e("foot_"+u))}))}}function By(n){if(n.under)return n.under;let{suit:t}=un();return n.under=ki(n.suit,t)}var zy=.034,Vy=.044;function _d(n,t){let{suitBone:e,bones:i}=un(),r=Rr(t),s=t.suit;return o=>{let[a,l,c]=[s[o*3],s[o*3+1],s[o*3+2]],h=i[e[o*4]][0],u=/arm|hand/.test(h);if(n==="boot")return/calf|foot|ball/.test(h)?r.ankle+.17-l:-1;if(n==="trousers")return u?-1:Math.min(r.waist+.055-l,l-r.ankle-.062);if(u){if(n==="tunic")return 1;let{shoulder:f,upper:d}=r.cuffs[a>0?1:0];return(n==="short"?.165:.222)-wu(a,l,c).sub(f).dot(d)}return Math.min(l-(n==="rolled"?r.belt:r.hem),zy-r.collar(a,l,c))}}function yd(n,t){let e=t.sex+n;if(!Mu.has(e)){let i=_d(n,t);Mu.set(e,Oy(r=>i(r)>0))}return Mu.get(e)}var Gy={tunic:.0075,short:.0085,rolled:.013,trousers:.011,boot:.0065};function bd(n,t){if(t.sewn??(t.sewn=new Map),t.sewn.has(n))return t.sewn.get(n);let e=yd(n,t),i=Rr(t),r=By(t),{suitBone:s,suitPull:o}=un(),a=e.verts.length,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Int32Array(a*4),f=new Int32Array(a*4),d=Gy[n];e.verts.forEach((y,b)=>{for(let S=0;S<3;S++)l[b*3+S]=t.suit[y*3+S],c[b*3+S]=r[y*3+S];for(let S=0;S<4;S++)u[b*4+S]=s[y*4+S],f[b*4+S]=o[y*4+S]});let g=_d(n,t);e.inside.forEach((y,b)=>{let S=g(e.verts[y]),E=g(e.verts[b]);ce(l,y).lerp(ce(l,b),S>E?Su(S/(S-E),.02,1.7):1).toArray(l,b*3);for(let w=0;w<4;w++)u[b*4+w]=u[y*4+w],f[b*4+w]=f[y*4+w]});let _={tunic:i.hem,short:i.hem,rolled:i.belt,trousers:i.ankle+.062}[n];if(_)for(let y=0;y<a;y++){let b=l[y*3+1];(b<_||e.inside[y]!==void 0&&b<_+.05&&Math.abs(l[y*3])<.3)&&(l[y*3+1]=_)}let m=Array.from({length:a},()=>new Set),{quads:p}=e.levels[0];for(let y=0;y<p.length;y++){let b=p[y],S=p[(y&-4)+(y+1&3)];m[b].add(S),m[S].add(b)}let A=new Float32Array(a).fill(d),x=y=>i.legs[l[y*3]>0?1:0];for(let y=0;y<a;y++){let b=l[y*3+1];if(n==="tunic"||n==="short"){if(Math.abs(l[y*3])<.2)A[y]+=.008*en(i.chest-b,-.02,.14);else if(n==="tunic"){let{wrist:S}=i.cuffs[l[y*3]>0?1:0];A[y]=Dn(A[y],.0025,en(ce(l,y).distanceTo(S),.13,.03))}A[y]=Dn(A[y],.0035,en(i.collar(l[y*3],b,l[y*3+2]),-.05,0))}n==="rolled"&&(A[y]=Dn(.007,A[y],en(b,i.belt+.02,i.belt+.09)));for(let S=0;S<3;S++)h[y*3+S]=l[y*3+S]+c[y*3+S]*A[y]}if(n==="trousers")for(let y=0;y<a;y++){let b=en(l[y*3+1],i.hem-.05,i.hem+.01);A[y]=Dn(A[y],.0025,b);for(let S=0;S<3;S++)h[y*3+S]=l[y*3+S]+c[y*3+S]*A[y]}if(n!=="boot"){let y=(M,T)=>{let L=0,F=[0,0,0];for(let O of m[M])for(let V=0;V<3;V++)F[V]+=h[O*3+V];for(let O=0;O<3;O++)h[M*3+O]=Dn(h[M*3+O],F[O]/m[M].size,T),L+=(h[M*3+O]-l[M*3+O])*c[M*3+O];if(L<A[M])for(let O=0;O<3;O++)h[M*3+O]+=c[M*3+O]*(A[M]-L)},b=n==="trousers"?10:t.sex==="female"?26:16;for(let M=0;M<b;M++)for(let T=0;T<a;T++)e.inside[T]===void 0&&y(T,.5);let S=ce(t.joints,un().id.pelvis).z-.03,E=[];for(let M=0;M<a;M++){let T=l[M*3+1],L=.5*(1-en(Math.abs(l[M*3]),.06,.12))*en(T,i.hip-.085,i.hip-.03)*(1-en(T,i.chest+.02,i.chest+.16));L&&l[M*3+2]<S&&e.inside[M]===void 0&&E.push([M,L])}for(let M=0;M<45;M++)for(let[T,L]of E)y(T,L);let w=ki(h,p);for(let M=0;M<a;M++)if(e.inside[M]===void 0)for(let T=M*3;T<M*3+3;T++)c[T]=w[T],l[T]=h[T]-w[T]*A[M]}if(n==="trousers")for(let y=0;y<a;y++){let{knee:b,line:S}=x(y),E=ce(h,y),w=E.clone().sub(b).dot(S);if(w<-.06)continue;let M=b.clone().addScaledVector(S,w),T=E.clone().sub(M),L=T.length(),F=Dn(.064,.083,en(w,-.06,.34));T.multiplyScalar(Math.max(L,Dn(L,F,en(w,-.06,.1)))/L),M.add(T).toArray(h,y*3)}n==="boot"&&Hy(h,a,x);let v={c:e,body:l,normal:c,x:h,bone:u,pull:f,gap:A};return t.sewn.set(n,v),v}function Hy(n,t,e){for(let i=0;i<t;i++){let{ankle:r,ball:s}=e(i),[o,a,l]=[n[i*3],n[i*3+1],n[i*3+2]],c=(l-r.z)/(s.z-r.z||1),h=en(c,.35,1.05),u=Dn(r.x,s.x,Su(c,0,1.4))-Math.sign(r.x)*.004*h;if(a<.012)a=Dn(a,.001,.85);else{let d=Dn(.075,.046,h);a=Math.max(a,a*Dn(1,Su(d/Math.max(.02,a),1,1.5),h))}let f=en(c,1.1,1.75);o=u+(o-u)*(1.04-.34*f),l+=.014*f,a+=.006*f*(a<.012?1:0),n.set([o,a,l],i*3)}}var ky=.93;function Wy(n,t,e,i,r,s,{passes:o,sag:a,stiff:l,drift:c,lift:h}){let{pairs:u,ends:f}=n.threads,d=n.n,g=Float64Array.from(t);for(let _=0;_<o;_++){let m=_<o*.75?a:0,p=_&1;for(let A=0;A<3;A++){let x=p?2-A:A,v=l[x],y=v*.4,b=x?f[x-1]:0,S=f[x],E=p?-1:1;for(let w=p?S-1:b,M=S-b;M>0;M--,w+=E){let T=u[w*2],L=u[w*2+1],F=g[L]-g[T],O=g[L+1]-g[T+1],V=g[L+2]-g[T+2],G=F*F+O*O+V*V,H=s[w],D=H*ky,C=G>H?v*(G-H)/(G+H):G<D?y*(G-D)/(G+D):0,N=F*C,B=O*C,Z=V*C;g[T]+=N,g[T+1]+=B,g[T+2]+=Z,g[L]-=N,g[L+1]-=B,g[L+2]-=Z}}for(let A=0,x=0;A<d;A++,x+=3){let v=i[x],y=i[x+1],b=i[x+2],S=e[x],E=e[x+1],w=e[x+2],M=g[x]-S,T=g[x+1]-m-E,L=g[x+2]-w,F=M*v+T*y+L*b,O=r[A],V=O+h[A],G=(F<O?O:F>V?V:F)-F*c;g[x]=S+M*c+v*G,g[x+1]=E+T*c+y*G,g[x+2]=w+L*c+b*G}}t.set(g)}var Xy=(n,{pairs:t},e)=>{let i=new Float32Array(t.length/2);for(let r=0;r<i.length;r++){let s=t[r*2],o=t[r*2+1];i[r]=((n[o]-n[s])**2+(n[o+1]-n[s+1])**2+(n[o+2]-n[s+2])**2+1e-12)*e**2}return i},qy={tunic:{ease:1.008,sag:2e-4,lift:.024},short:{ease:1.008,sag:2e-4,lift:.024},rolled:{ease:1.03,sag:26e-5,lift:.036},trousers:{ease:1.016,sag:3e-4,lift:.036},boot:{ease:1.012,sag:0,lift:.008}};function*Md(n,t=1){for(let e of["tunic","trousers","boot"])for(let i=0;i<=t;i++)yd(e,n).level(i),yield}function*Ic(n,t,e,i=2){var x;let r=bd(n,t),{c:s}=r,{ease:o,sag:a,lift:l}=qy[n],c=v=>va(v,r.bone,r.pull,e,t.joints,t.rig),h=Rr(t);r.shell??(r.shell=r.body.map((v,y)=>v+r.normal[y]*.02));let u=r.x,f=c(r.x),d=c(r.body),g=c(r.shell),_=r.gap;r.length??(r.length=[]);for(let v=1;v<=i;v++){let y=s.level(v);u=_a(y,u),f=_a(y,f),d=_a(y,d),g=_a(y,g),_=_a(y,_,1),(x=r.length)[v]??(x[v]=Xy(u,y.threads,o));let b=new Float32Array(y.n*3),S=new Float32Array(y.n);for(let E=0;E<b.length;E+=3){let w=g[E]-d[E],M=g[E+1]-d[E+1],T=g[E+2]-d[E+2],L=Math.hypot(w,M,T)||1;b[E]=w/L,b[E+1]=M/L,b[E+2]=T/L}for(let E=0;E<y.n;E++){let w=u[E*3+1];if(S[E]=n==="trousers"||n==="boot"?l:l*(1-en(h.collar(u[E*3],w,u[E*3+2]),-.06,-.01))*(n==="rolled"?Dn(.03,1,en(w,h.belt+.035,h.belt+.075)):1),v===1&&n!=="boot"){let M=Math.sin(E*12.9898)*43758.5453,T=(M-Math.floor(M)-.3)*.0016;for(let L=0;L<3;L++)f[E*3+L]+=b[E*3+L]*T}}if(n==="trousers")for(let E=0;E<y.n;E++){let w=u[E*3+1],M=1-en(w,h.legs[0].knee.y-.1,h.legs[0].knee.y+.06);S[E]=Dn(S[E]+.05*M,.001,en(w,h.hem-.04,h.hem))}Wy(y,f,d,b,_,r.length[v],{passes:v===1?44:22,sag:v===1?a:a*.4,stiff:v===1?[.5,.24,.12]:[.5,.24,.3],drift:n==="boot"?.9:.985,lift:S}),yield}let{quads:m,n:p}=s.level(i),A=ki(f,m);if(n==="rolled"){for(let v=0;v<p;v++)if(u[v*3+1]-h.belt<Vy+.004&&Math.abs(u[v*3])<.25)for(let b=0;b<3;b++)f[v*3+b]+=A[v*3+b]*.0035}return{name:n,quads:m,coarse:s.levels[0].quads,n:p,rest:u,cloth:f,normal:A}}function Sd(n,t){let e=bd("boot",n),i=Rr(n),{id:r}=un(),s=[];return i.legs.forEach(({ankle:o,ball:a},l)=>{let c=l?"l":"r",h=[];for(let M=0;M<e.x.length;M+=3)e.x[M+1]<.03&&e.x[M]>0==!!l&&h.push([e.x[M],e.x[M+2]]);h.sort((M,T)=>M[0]-T[0]||M[1]-T[1]);let u=M=>{let T=[];for(let L of M){for(;T.length>1&&(T.at(-1)[0]-T.at(-2)[0])*(L[1]-T.at(-2)[1])-(T.at(-1)[1]-T.at(-2)[1])*(L[0]-T.at(-2)[0])<=0;)T.pop();T.push(L)}return T.slice(0,-1)},f=[...u(h),...u([...h].reverse())],d=new ir(f.map(([M,T])=>wu(M,0,T)),!0,"centripetal").getPoints(44).slice(0,-1),g=d.reduce((M,T)=>M.add(T),wu()).multiplyScalar(1/d.length),_=[],m=[],p=[[1,.004],[1.045,.001],[1.045,-.009],[1.02,-xa]],A=o.z+(a.z-o.z)*.34;for(let[M,T]of p)for(let L of d){let F=g.x+(L.x-g.x)*M,O=g.z+(L.z-g.z)*(1+(M-1)*.6),V=en(O,A,A+.012),G=en(O,a.z+.02,a.z+.1)*.008;_.push(F,T<-.01?Dn(T,T+G,V):T,O)}let x=d.length;for(let M=0;M<p.length-1;M++)for(let T=0;T<x;T++)m.push(M*x+T,M*x+(T+1)%x,(M+1)*x+(T+1)%x,(M+1)*x+T);let v=_.length/3;_.push(g.x,-xa,g.z);for(let M=0;M<x;M++)m.push((p.length-1)*x+M,(p.length-1)*x+(M+1)%x,v,v);let y=Float32Array.from(_),b=new Int32Array(_.length/3*4),S=new Int32Array(b.length);for(let M=0;M<y.length/3;M++){let T=Math.round(255*en(y[M*3+2],a.z-.03,a.z+.025));b[M*4]=r["foot_"+c],b[M*4+1]=r["ball_"+c],S[M*4]=255-T||1,S[M*4+1]=T}let E=va(y,b,S,t,n.joints,n.rig),w=Uint32Array.from(m);s.push({name:"sole",quads:w,n:y.length/3,rest:y,cloth:E,normal:ki(E,w)})}),s}var Tu=["command","science","medic","support","engineer"],wd=n=>Math.max(0,Tu.indexOf(n));function Yy(){let t=oo(256*Tu.length,256),e=i=>{let r=(s,o)=>[128+s*256*.86*i,128-o*256*.86*i];t.beginPath(),t.moveTo(...r(-.42,-.5)),t.quadraticCurveTo(...r(-.38,-.06),...r(.04,.52)),t.quadraticCurveTo(...r(.34,.17),...r(.42,-.3)),t.quadraticCurveTo(...r(.17,-.04),...r(-.02,-.1)),t.quadraticCurveTo(...r(-.26,-.18),...r(-.42,-.5)),t.closePath()};return Tu.forEach((i,r)=>{t.save(),t.translate(r*256,0),t.lineJoin="round",e(1),t.strokeStyle=t.fillStyle="#14120f",t.lineWidth=15,t.stroke(),t.fill(),e(.97),t.fillStyle="#f0dca6",t.fill(),t.save(),t.clip();for(let s=-256;s<256*2;s+=4)t.strokeStyle=s%8?"#fff6d088":"#a8894c88",t.lineWidth=1.6,t.beginPath(),t.moveTo(0,s),t.lineTo(256,s+256*.55),t.stroke();if(t.restore(),t.fillStyle=t.strokeStyle="#14120f",t.translate(256*.52,256*.5),i==="command"){t.beginPath();for(let s=0;s<10;s++){let o=s*Math.PI/5-Math.PI/2+.12,a=s%2?10:s===0?40:25;t.lineTo(Math.cos(o)*a,Math.sin(o)*a)}t.fill()}else if(i==="science"||i==="medic")t.lineWidth=6,t.beginPath(),t.ellipse(0,0,25,13,-.5,0,7),t.stroke(),t.beginPath(),t.arc(0,0,6,0,7),t.fill();else{t.lineWidth=7,t.beginPath();for(let s=0;s<40;s++){let o=s*.21,a=5+s*.52;t.lineTo(Math.cos(o)*a*.85,Math.sin(o)*a)}t.stroke()}t.restore()}),ao(t)}var Zy={vertexHead:`
    attribute vec3 rest; attribute vec3 mark; attribute vec2 crest;
    attribute vec3 tintA; attribute vec3 tintB; attribute vec4 badge;
    varying vec3 vRest; varying vec3 vMark; varying vec2 vCrest;
    flat varying vec3 vTintA; flat varying vec3 vTintB; flat varying vec4 vBadge;
  `,vertex:`
    vRest = rest * 1e-4; vMark = vec3(mark.x, mark.yz * 1e-4); vCrest = crest * 1e-4;
    vTintA = tintA; vTintB = tintB; vBadge = badge;
  `},Ky={fragmentHead:`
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
  `},$y={vertexHead:`
    attribute float beard; attribute vec3 tintB;
    varying float vBeard; flat varying vec3 vTintB;
  `,vertex:`vBeard = beard; vTintB = tintB;
`},Jy={fragmentHead:`varying float vBeard; flat varying vec3 vTintB;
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
  `},jy={vertexHead:`
    attribute vec3 lash; attribute vec3 tintA; attribute vec3 flow; attribute vec3 root;
    varying vec3 vLash; flat varying vec3 vTintA; varying vec3 vFlow; varying vec3 vRoot;
  `,vertex:`vLash = lash; vTintA = tintA; vRoot = root; vFlow = mat3(modelMatrix) * mat3(instanceMatrix) * flow;
`},Qy={fragmentHead:`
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
  `},t2={vertexHead:`
    attribute vec3 ball; attribute vec3 tintA;
    varying vec3 vBall; flat varying vec3 vTintA;
  `,vertex:`vBall = ball; vTintA = tintA;
`},e2={fragmentHead:`varying vec3 vBall; flat varying vec3 vTintA;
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
  `},Pc;function ba(n,t){if(Pc)return Pc;let e=s=>new ni(s),i={uCrest:{value:Yy()}},r=e({map:t,side:Be});return Pc={cloth:ri(e({side:Be}),{LAMPS:"",CLOTH:""},{...Zy,...Ky,uniforms:i}),skin:ri(e({map:n}),{LAMPS:"",SKIN:""},{...$y,...Jy}),hair:ri(r,{LAMPS:"",HAIR:""},{...jy,...Qy}),eyes:ri(e(),{LAMPS:""},{...t2,...e2}),fringe:new Sr({map:t,alphaTest:.4,side:Be,colorWrite:!1})},Pc}var Td=Math.PI/2,po=2831158,n2=15985366,Ir=11780034;function ps(n,t,e,i,r,s=0){n.at(t,e,i,s,()=>{n.put("cup",r,0,0,0,.038,.092,.038),n.rod(0,.074,0,.033,.004,3810328),n.put("ring",r,.045,.048,0,.023,.027,.04)})}function Au(n,t,e,i,r,s=0){n.at(t,e,i,s,()=>{for(let o of[-1,1])n.at(0,0,0,[0,0,o*.22],()=>{n.box(o*.076,0,0,.15,.008,.21,r),n.box(o*.072,.011,0,.138,.016,.196,n2);for(let a=0;a<6;a++)n.slab(o*.072,.0195,-.07+a*.026,.105,.001,.005,9275257)})})}function i2(n,t=9676206,e=14645813){n.box(0,0,0,.33,.22,.28,t);for(let i of[-1,1])n.box(i*.12,0,0,.03,.228,.288,e)}var Ad={mug:(n,t)=>ps(n,-t*.045,-.05,0,14379852,t>0?Math.PI:0),spoon:(n,t)=>{n.bar([-t*.02,.02,-.02],[-t*.03,-.03,.12],.004,Ir,"rod","metal"),n.put("dot",Ir,-t*.031,-.034,.135,.014,.006,.02,0,"metal")},tricorder(n,t){n.at(-t*.062,-.035,0,-t*.24,()=>{n.box(0,0,0,.133,.177,.084,2105638),n.box(0,-.016,.043,.13,.012,.004,Ir),n.box(0,-.052,.043,.042,.019,.005,12164194),n.box(0,.029,.041,.121,.063,.009,7698555);for(let e=-1;e<=1;e++)n.rod(.033*e,.029,.051,.011,.014,po,[Td,0,0]);n.at(0,.085,.037,[.35,0,0],()=>{n.box(0,.041,0,.133,.085,.015,Ir),n.box(0,.048,-.009,.11,.054,.009,po),n.glow(0,.048,-.014,.077,.036,.003,10608363);for(let e=-1;e<=1;e++)n.glow(e*.028,.014,-.01,.014,.006,.004,e?16222262:16771732)}),n.cable([[-.065,.061,0],[-.086,-.074,.022],[0,-.16,.053],[.086,-.084,.048],[.065,.061,0]],.005,po,12)})},scanner(n,t){n.at(-t*.023,.01,.021,[-.1,0,-.08*t],()=>{n.rod(0,0,0,.017,.127,Ir,0,"metal"),n.rod(0,.05,0,.022,.025,po),n.rod(0,-.061,0,.028,.028,4277585),n.rod(0,-.086,0,.023,.025,11647176,0,"metal"),n.rod(0,-.101,0,.015,.009,9693677,0,"lit"),n.rod(0,.075,0,.011,.028,13136436)})},wrench(n,t){n.bar([-t*.02,0,-.05],[-t*.02,-.03,.2],.01,Ir,"rod","metal"),n.put("ring",Ir,-t*.02,-.034,.225,.026,.026,.09,[0,Td,0],"metal")},flask(n,t){n.put("cone",12577006,-t*.035,-.02,.03,.055,.12,.055,0,"glass"),n.put("taper",6543028,-t*.035,-.05,.03,.036,.045,.036,[Math.PI,0,0],"lit"),n.rod(-t*.035,.055,.03,.013,.05,14677238,0,"glass")},tablet(n,t){n.at(-t*.1,.03,.05,[-.75,0,0],()=>{n.box(0,0,0,.23,.16,.012,po),n.glow(0,0,.0075,.205,.136,.001,10478556);for(let e=0;e<4;e++)n.glow(-.05+e%2*.02,.04-e*.026,.0085,.08+e%3*.02,.008,.001,3108714)})}},Ed={crate:n=>i2(n),slate(n){n.at(0,0,0,[-2.16,0,0],()=>{n.box(0,0,0,.218,.274,.021,11221299),n.box(0,-.015,.011,.185,.204,.008,2370354),n.box(0,-.015,.016,.172,.19,.003,14606539);for(let t=0;t<8;t++)n.slab(-.016,.053-t*.019,.018,.091+t%3*.02,.004,.001,6648964);n.box(.006,.105,.013,.109,.031,.008,2304042),n.glow(.071,.105,.013,.013,.012,.003,16766839),n.box(0,.091,-.013,.157,.016,.01,po),n.box(-.015,.092,-.02,.1,.007,.007,Ir),n.box(.003,-.031,-.012,.076,.031,.004,8860456),n.box(-.009,-.029,-.015,.042,.005,.002,15255925)})},book:n=>n.at(0,.02,.03,[-.69,0,0],()=>Au(n,0,0,0,11028538))};var{clamp:Lr,smoothstep:Pr,lerp:r2}=Ze,s2=[15778466,14525567,12550743,9658431,6701615],Eu={black:2169885,brown:4861986,chestnut:8210474,ginger:11887148,blond:13871455,grey:8684938},Ma=(n,t)=>({kind:"tunic",top:n,trim:15121762,legs:2040875,boot:1250842,...t}),Rd={command:Ma(15116861),science:Ma(3248072),support:Ma(13842224),medic:Ma(8371410,{sleeves:"short"}),engineer:Ma(13125423,{kind:"coverall",legs:13125423,pocket:11024935,pads:9318690,sleeves:"rolled"})},Wi=[{skin:1,tone:"brown"},{skin:3,tone:"black"},{skin:4,tone:"black",size:1.03},{skin:0,tone:"ginger",size:.97,eye:"green"},{skin:0,tone:"blond",beard:1,size:1.04,eye:"blue"},{skin:1,tone:"black"},{skin:2,tone:"black",moustache:1},{skin:4,tone:"brown"},{skin:1,tone:"black",glasses:1,size:.98},{skin:0,tone:"blond",size:1.01,eye:"blue"},{skin:3,tone:"grey",beard:1},{skin:2,tone:"chestnut",eye:"hazel"},{skin:1,tone:"grey",size:1.01,eye:"blue"},{skin:3,tone:"black",size:.965},{skin:2,tone:"chestnut",beard:1,eye:"hazel"},{skin:1,tone:"brown",glasses:1}],Id={stand:{hip:.9,feet:[[-.1,0,-.01],[.11,0,.05]],hands:[[-.235,.83,.05],[.235,.835,.04]]},walk:{hip:.86,lean:.05,feet:[[-.08,.05,-.34],[.08,.01,.28]],toes:[.7,-.2],hands:[[-.23,.9,.22],[.23,.88,-.17]]},sit:{seat:.45,lean:.06,feet:[[-.12,0,.42],[.12,0,.47]],hands:[[-.12,.65,.33],[.12,.65,.35]],palm:["down","down"]},work:{hip:.9,lean:.14,feet:[[-.11,0,-.02],[.12,0,.06]],hands:[[-.17,.97,.42],[.17,.97,.42]],palm:["down","down"],head:[.32,0]},carry:{hip:.875,lean:-.04,feet:[[-.09,.03,-.25],[.09,0,.24]],toes:[.5,-.1],hands:[[-.175,1.04,.36],[.175,1.04,.36]]},reach:{hip:.9,lean:.06,feet:[[-.1,0,-.04],[.1,0,.05]],hands:[[-.2,.93,.3],[.16,1.62,.5]],palm:["down","side"],head:[-.3,-.12]},kneel:{hip:.483,lean:.2,feet:[[-.11,0,.3],[.1,0,-.43]],toes:[0,1.25],hands:[[-.16,.42,.5],[.16,.36,.5]],head:[.3,0]},report:{hip:.898,lean:.026,head:[.43,-.08],feet:[[-.13,0,.07],[.13,0,-.06]],hands:[[-.12,1.13,.32],[.095,1.15,.3]],both:"slate",curl:[.55,.6]},listen:{hip:.9,head:[.08,-.34,-.07],feet:[[-.12,0,.04],[.115,0,-.08]],hands:[[-.22,.84,.125],[.118,1.56,.039]],palm:["side","side"],curl:[.42,.16],earpiece:!0},scan:{hip:.89,lean:.12,head:[.29,.15],feet:[[-.1,0,0],[.14,0,.14]],hands:[[-.115,1.075,.244],[.205,1.16,.497]],hold:["tricorder","scanner"]},rest:{hip:.885,feet:[[-.105,0,.075],[.12,0,-.105]],hands:[[-.04,.985,-.188],[.034,.972,-.2]],elbow:[.2,-.44,-1],head:[-.07,.23]}};function Pd(n,t){let e={...Wi[t.id%Wi.length],...t},i={...Id[e.pose??"stand"],...e},{top:r,legs:s,boot:o}=Rd[e.wear],a=e.size??1,l=i.seat!==void 0,c=l?i.seat+.085:i.hip*a;n.at(0,c,0,[i.lean??0,i.twist??0,0],()=>{n.put("dot",r,0,.27,0,.17,.3,.115,0,"cloth"),n.put("dot",s2[e.skin],0,.672,.01,.078,.115,.095,0,"hide"),n.put("dot",Eu[e.tone],0,.71,-.014,.086,.09,.1,0,"cloth")});for(let h=0;h<2;h++){let u=h?1:-1,f=i.feet[h],d=[u*.095,(c+.09)*.5,f[2]*.5+.05];l&&d.splice(1,2,.5,.408),e.pose==="kneel"&&d.splice(1,2,u>0?.08:.48,u>0?0:.402),n.bar([u*.08,c,0],d,.075,s,"taper","cloth"),n.bar(d,[f[0],f[1]+.085,f[2]],.056,s,"taper","cloth"),n.put("slab",o,f[0],f[1]+.055,f[2]+.041,.09,.1,.24,[i.toes?.[h]||0,0,0]);let[g,_,m]=i.hands[h],p=[u*.18,c+.434,.39*(i.lean??0)],A=[u*.21,c+.17,m*.38];n.bar(p,A,.05,r,"taper","cloth"),n.bar(A,[g,_,m],.042,r,"taper","cloth")}}var Sa=n=>Lr(Math.round(n*1e4),-32767,32767);function o2(){let n=[],t=(i,r)=>{let s=new Uint32Array(i*6),o=0,a=0;for(let[l]of n){let c=r(l);for(let h=0;h<c.length;h+=4,a+=6){let[u,f,d,g]=[0,1,2,3].map(_=>c[h+_]+o);s.set([u,f,d,u,d,g],a)}o+=l.n}return new Qt(s,1)},e=i=>n.reduce((r,[s])=>r+i(s).length/4,0);return{add(i,r){n.push([i,r])},rough(){let i=s=>s.coarse??s.quads;return new de().setIndex(t(e(i),i))},build(){let i=n.reduce((f,[d])=>f+d.n,0),r=new Float32Array(i*3),s=new Int16Array(i*4),o=new Int16Array(i*4),a=new Int16Array(i*4),l=new Int16Array(i*2),c=f=>f.quads,h=0;for(let[f,d]of n){r.set(f.cloth,h*3);for(let g=0;g<f.n;g++){let _=(h+g)*4,m=[f.rest[g*3],f.rest[g*3+1],f.rest[g*3+2]];for(let b=0;b<3;b++)s[_+b]=f.normal[g*3+b]*32767,o[_+b]=Sa(m[b]);let[p,A,x,v,y]=d(...m);a[_]=p,a[_+1]=Sa(A),a[_+2]=Sa(x),l[(h+g)*2]=Sa(v),l[(h+g)*2+1]=Sa(y)}h+=f.n}let u=new xi;return u.setAttribute("position",new Qt(r,3)),u.setAttribute("normal",new Qt(s,4,!0)),u.setAttribute("rest",new Qt(o,4)),u.setAttribute("mark",new Qt(a,4)),u.setAttribute("crest",new Qt(l,2)),u.setIndex(t(e(c),c)),u}}}function a2(n,t){let e=Rr(n),i=e.cuffs.map(({elbow:o,wrist:a,line:l})=>a.clone().sub(o).dot(l)+.006),r=[n.sex==="female"?.078:.088,e.neck.y-.182],s=re();return{top(o,a,l){let c=o>0?1:0,{elbow:h,line:u}=e.cuffs[c],f=i[c]-s.set(o,a,l).sub(h).dot(u);Math.abs(o)<.25&&(f=Math.max(f,.3));let d=t==="tunic"||t==="short"?l>e.neck.z:!1;return[ya.tunic,e.collar(o,a,l),f,d?o-r[0]:3,a-(t==="rolled"?e.belt:r[1])]},legs:()=>[ya.trousers,0,3,3,3],boot:(o,a)=>[ya.boot,a-.016,3,3,3],sole:()=>[ya.sole,0,3,3,3]}}var Ta=(n,t=[])=>{for(let e=0;e<n.length;e+=4){let[i,r,s,o]=n.subarray(e,e+4);t.push(i,r,s),s!==o&&t.push(i,s,o)}return t},l2={blue:5210014,green:6127446,hazel:8018480,brown:3875604};function Ld({at:n,out:t,root:e,quads:i,dense:r,reach:s,layers:o,kind:a}){let l=n.length/3,c=l*o,h=new Float32Array(c*3),u=new Int16Array(c*4),f=new Float32Array(c*3),d=new Float32Array(c*3),g=Uint32Array.from(Ta(i)),_=new Uint32Array(g.length*o);for(let A=0;A<o;A++){let x=o>1?A/(o-1):0,v=r2(s[0],s[1],x);for(let y=0;y<l;y++){let b=(A*l+y)*3;for(let S=0;S<3;S++)h[b+S]=n[y*3+S]+t[y*3+S]*v*Math.sqrt(r[y]),u[(A*l+y)*4+S]=t[y*3+S]*32767,d[b+S]=e[y*3+S];f.set([a,x,r[y]],b)}g.forEach((y,b)=>_[A*g.length+b]=y+A*l)}let m=new xi,p=new de;return m.setAttribute("position",new Qt(h,3)),m.setAttribute("normal",new Qt(u,4,!0)),m.setAttribute("uv",new Qt(new Uint8Array(c*2),2)),m.setAttribute("lash",new Qt(f,3)),m.setAttribute("root",new Qt(d,3)),m.setIndex(new Qt(_,1)),p.setIndex(new Qt(Uint32Array.from([.15,.5,.85].flatMap(A=>{let x=Math.round(A*(o-1))*g.length;return Array.from(_.subarray(x,x+g.length))})),1)),[m,p]}function c2(n,t,e,i,r,s){let o=un(),{heads:a,skinAtlas:l}=o.sheet,c=n.skin.length/3,h=n.skin.slice();o.lidAt.forEach((H,D)=>{for(let C=0;C<3;C++)h[H*3+C]+=o.lid[D*3+C]*r});let u=new Float32Array(c*3),f=(H,D,C)=>va(h.subarray(H*3,D*3),o.skinBone.subarray(H*4,D*4),o.skinPull.subarray(H*4,D*4),t,C,n.rig,u.subarray(H*3,D*3));f(0,a,n.joints),f(a,c,n.common);let d=Rr(n),g=i.sleeves?-1:.7,_=[];for(let H=0;H<o.arm.length;H+=4){let D=o.arm[H]<c?o.arm[H]:o.copies[o.arm[H]-c],C=n.skin[D*3],{elbow:N,wrist:B}=d.cuffs[C>0?1:0];(ce(n.skin,D).sub(N).dot(B.clone().sub(N))/N.distanceToSquared(B)>g||i.sleeves)&&_.push(...o.arm.subarray(H,H+4))}let m=Uint32Array.from([...o.head,...o.hand,..._]),p=m.map(H=>H<c?H:o.copies[H-c]),A=ki(u,p),x=c+o.copies.length,v=new Float32Array(x*3),y=new Int16Array(x*4),b=new Float32Array(x*2),S=new Float32Array(x),[E,w]=l,M=h2(n,e);v.set(u);for(let H=0;H<x;H++){let D=H<c?H:o.copies[H-c];for(let C=0;C<3;C++)v[H*3+C]=u[D*3+C],y[H*4+C]=A[D*3+C]*32767;b[H*2]=(e%E+o.uv[H*2])/E,b[H*2+1]=1-(Math.floor(e/E)+o.uv[H*2+1])/w,S[H]=D<a?M(h[D*3],h[D*3+1],h[D*3+2]):0}let T=new xi;if(T.setAttribute("position",new Qt(v,3)),T.setAttribute("normal",new Qt(y,4,!0)),T.setAttribute("uv",new Qt(b,2)),T.setAttribute("beard",new Qt(S,1)),T.setIndex(Ta(m)),!Wi[e].beard&&!Wi[e].moustache)return{g:T};let L=new Map,F=[];for(let H=0;H<o.head.length;H+=4){let D=p.subarray(H,H+4);if(D.some(C=>S[C]>.04))for(let C of D)L.has(C)||L.set(C,L.size),F.push(L.get(C))}let O=H=>Float32Array.from([...L.keys()].flatMap(D=>[H[D*3],H[D*3+1],H[D*3+2]])),V=O(A),G=re(0,-1,0).applyQuaternion(t.q[o.id.head]);for(let H=0;H<V.length;H+=3)re(V[H],V[H+1],V[H+2]).addScaledVector(G,.45).normalize().toArray(V,H);return{g:T,beard:Ld({at:O(u),out:V,root:O(h),quads:Uint32Array.from(F),dense:Float32Array.from(L.keys(),H=>S[H]),reach:[4e-4,Wi[e].beard?.0075:.0045],layers:s>1?12:5,kind:3})}}function h2(n,t){let{beard:e,moustache:i}=Wi[t];if(!e&&!i)return()=>0;let r=n.eye[0].at.clone().add(n.eye[1].at).multiplyScalar(.5),s=9;for(let a=0;a<un().sheet.heads;a++){let[l,c,h]=n.skin.subarray(a*3,a*3+3);Math.abs(l)<.012&&h>r.z-.01&&(s=Math.min(s,c))}let o=r.y-s;return(a,l,c)=>{let h=Math.abs(a),u=(l-s)/o,f=c-r.z,d=h/.034,g=(1-Pr(Math.abs(u-.487+.05*d**2),.03-.012*d,.062-.02*d))*(1-Pr(h,.027,.037))*Pr(f,-.05,-.025);if(!e)return g;let _=.36+Pr(h,.028,.07)*.62,m=Pr(Math.hypot(h/.03,(u-.375)/.075),.8,1.1),p=Pr(u,-.2,-.03),A=(1-Pr(u,_-.05,_+.04))*p*m*Pr(f,-.105,-.085);return Math.max(A,g)}}function u2(n,t,e){let i=un(),r=i.id.head,s=t.q[r],o=ce(n.joints,r),a=t.p[r],l=n.wig.length/3;if(!i.mould){let A=i.read("hairCopy:"+n.hair),x=i.quads("wig:"+n.hair).map(b=>b<l?b:A[b-l]),v=new Map,y=new Float32Array(l).fill(9);for(let b=0;b<x.length;b++){let[S,E]=[x[b],x[(b&-4)+(b+1&3)]].sort((w,M)=>w-M);v.set(S*9999+E,(v.get(S*9999+E)??0)+(S===E?0:1))}for(let[b,S]of v)S===1&&(y[Math.floor(b/9999)]=y[b%9999]=0);for(let b=0;b<3;b++)for(let S=0;S<x.length;S+=4){let E=[...x.subarray(S,S+4)],w=Math.min(...E.map(M=>y[M]))+1;for(let M of E)y[M]=Math.min(y[M],w)}i.mould={quads:x,dense:y.map(b=>[.12,.62,.92][b]??1)}}let{quads:c,dense:h}=i.mould,u=n.wig,f=ki(u,c),d=new Float32Array(l*3),g=new Float32Array(l*3),_=new Float32Array(l*3),m=re();for(let A=0;A<l;A++){m.fromArray(f,A*3).applyQuaternion(s).toArray(g,A*3),m.fromArray(u,A*3).sub(o).applyQuaternion(s).add(a).toArray(d,A*3);for(let x=0;x<3;x++)_[A*3+x]=d[A*3+x]-g[A*3+x]*.007}let p=new xi;return p.setAttribute("position",new Qt(_,3)),p.setIndex(Ta(c)),{inner:p,curls:Ld({at:d,out:g,root:u,quads:c,dense:h,reach:[-.013,.007],layers:e>1?16:7,kind:2})}}var Cu=n=>n.hair.startsWith("afro");function f2(n,t,e){let i=un(),{hairAtlas:r}=i.sheet,[s,o,a]=r,l=i.id.head,c=t.q[l],h=ce(n.joints,l),u=t.p[l];if(!i.wigs.has(n.hair)&&!Cu(n)){let F=i.quads("wig:"+n.hair),O=i.read("hairCopy:"+n.hair),V=i.uvOf("hairUV:"+n.hair,1535),G=a.indexOf(n.hair);for(let H=0;H<V.length;H+=2)V[H]=(G%s+Lr(V[H],.002,.998))/s,V[H+1]=1-(Math.floor(G/s)+1-Lr(V[H+1],.002,.998))/o;i.wigs.set(n.hair,{quads:F,copies:O,uv:V})}let{quads:f,copies:d,uv:g}=i.wigs.get(n.hair)??{quads:new Uint32Array(0),copies:[],uv:[]},_=Cu(n)?0:n.wig.length/3,m=_+d.length,p=n.lash.length/3,A=new Float32Array((m+p)*3),x=new Int16Array((m+p)*4),v=new Float32Array((m+p)*2),y=new Float32Array((m+p)*3),b=re(),S=f.map(F=>F<_?F:d[F-_]),E=(F,O,V,G,H)=>{for(let D=0;D<O;D++){let C=H(D);b.fromArray(F,C*3).sub(h).applyQuaternion(c).add(u).toArray(A,(G+D)*3),b.fromArray(V,C*3).applyQuaternion(c),x.set([b.x*32767,b.y*32767,b.z*32767],(G+D)*4)}};E(n.wig,m,ki(n.wig,S),0,F=>F<_?F:d[F-_]),v.set(g);let w=n.lash.slice(),M=a.length;i.lashOn??(i.lashOn=Array.from({length:p},(F,O)=>{let V=9,G=0;return i.lidAt.forEach((H,D)=>{let C=Math.hypot(...[0,1,2].map(N=>n.skin[H*3+N]-n.lash[O*3+N]));C<V&&([V,G]=[C,D])}),G})),i.lashOn.forEach((F,O)=>{for(let V=0;V<3;V++)w[O*3+V]+=i.lid[F*3+V]*e}),E(w,p,ki(w,i.lash),m,F=>F);let T=d2(n);for(let F=0;F<p;F++)y[(m+F)*3]=1,v[(m+F)*2]=(M%s+.02+T[F*2]*.94)/s,v[(m+F)*2+1]=1-(Math.floor(M/s)+(128-T[F*2+1]*112)/384)/o;let L=new xi;return L.setAttribute("position",new Qt(A,3)),L.setAttribute("normal",new Qt(x,4,!0)),L.setAttribute("uv",new Qt(v,2)),L.setAttribute("lash",new Qt(y,3)),L.setIndex(Ta(i.lash.map(F=>F+m),Ta(f))),L}function d2(n){let t=un();if(t.lashUV)return t.lashUV;let e=n.lash.length/3,i=new Float32Array(e*2);for(let r=0;r<e;r++){let[s,o,a]=n.lash.subarray(r*3,r*3+3),{at:l,r:c}=n.eye[s>0?0:1];i[r*2]=Lr((s-l.x)/(c*2.5)+.5,0,1),i[r*2+1]=Lr((Math.hypot(s-l.x,o-l.y,a-l.z)/c-1.06)/.5,0,1)}return t.lashUV=i}var Cd=new rr(1,24,16).rotateX(Math.PI/2);function p2(n,t,[e,i]){let r=un(),s=r.id.head,o=t.q[s],a=ce(n.joints,s),l=Cd.attributes.position,c=l.count,h=new Float32Array(c*6),u=new Float32Array(c*6),f=new Float32Array(c*6),d=re(),g=o.clone().multiply(new Ee().setFromEuler(new an(i,e,0)));n.eye.forEach(({at:p,r:A},x)=>{let v=p.clone().sub(a).applyQuaternion(o).add(t.p[s]);for(let y=0;y<c;y++){let b=(x*c+y)*3;d.fromBufferAttribute(l,y).toArray(f,b),d.applyQuaternion(g).toArray(u,b),d.multiplyScalar(A*.985).add(v).toArray(h,b)}});let _=new xi,m=Array.from(Cd.index.array);return _.setAttribute("position",new Qt(h,3)),_.setAttribute("normal",new Qt(u,3)),_.setAttribute("ball",new Qt(f,3)),_.setIndex([...m,...m.map(p=>p+c)]),_}var wa=(n,t=1)=>new $t(n).multiplyScalar(t).toArray();function Dd({skin:n,hair:t}){let e=new $e;e.visible=!1;for(let i of Object.values(ba(n,t)))i.userData.sketch&&e.add(new Li(new xi,i,1));return ds(e)}function*Ud(){for(let n of[0,1])yield*Md(bu(n)),yield}function*Fd(n,t,e,i,r=2){let s=t.id%Wi.length,o={...Wi[s],...t},a={...Id[o.pose??"stand"],...t},l=Rd[o.wear],c=bu(s),h=o.size??1,u=vd(c,a,h),f=ba(i.skin,i.hair),d=new $e;yield;let g=a.head?.[0]??0,_=Lr(a.eyes?.[1]??g*.45+.02,-.3,.5),m=Lr(a.eyes?.[0]??0,-.5,.5),p=Lr(.1+_*.95,0,.75),A=l.kind==="coverall"?"rolled":l.sleeves==="short"?"short":"tunic",x=a2(c,A),v=o2(),y=yield*Ic(A,c,u,r);v.add(y,x.top),v.add(yield*Ic("trousers",c,u,r),x.legs),v.add(yield*Ic("boot",c,u,r),x.boot);for(let G of Sd(c,u))v.add(G,x.sole);let b=(G,H)=>{for(let[C,N]of Object.entries(H))G.setAttribute(C,new Rn(new Float32Array(N),N.length));let D=Array.from({length:8},(C,N)=>e?.[N]??-1);return G.setAttribute("lampA",new Rn(new Float32Array(D.slice(0,4)),4)),G.setAttribute("lampB",new Rn(new Float32Array(D.slice(4)),4)),G},S=n.clone().scale(re(h,h,h)),E=(G,H,D,C)=>{let N=new Li(G,H,1);return N.userData.rough=C,N.setMatrixAt(0,S),D&&N.layers.enable(D),d.add(N),N},w=((s*7919+n.elements[12]*31)%1+1)%1;E(b(v.build(),{tintA:wa(l.top,.94+w*.1),tintB:wa(l.legs),badge:[wd(o.wear),o.rank??0,l.kind==="coverall"?1:0,w]}),f.cloth,_i,v.rough()),yield;let{g:M,beard:T}=c2(c,u,s,l,p,r);E(b(M,{tintB:wa(Eu[o.tone],.8)}),f.skin,_i),yield;let L=re(...m2[c.hair]??[0,-1,0]).applyQuaternion(u.q[un().id.head]),F={tintA:wa(Eu[o.tone]),flow:L.toArray()};E(b(f2(c,u,p),F),f.hair,Ac);let O=([G,H])=>E(b(G,F),f.hair,0,H);if(T&&O(T),Cu(c)){let{inner:G,curls:H}=u2(c,u,r);O(H);let{layers:D}=E(G,f.skin);D.set(_i),D.enable(ca)}E(b(p2(c,u,[m,_-p*.1]),{tintA:wa(l2[o.eye??"brown"])}),f.eyes);let V=new lr;V.frame=S,x2(V,c,u,o,a),A==="rolled"&&g2(V,c,y);for(let G of V.parts)G.lamps=e;return ds(d),V.parts.length&&d.add(Cr(V.parts)),d}var m2={short04:[0,-.35,-1],ponytail01:[0,.1,-1],short01:[0,-.6,-.8]};function g2(n,t,{rest:e,cloth:i,normal:r,n:s}){let{belt:o}=Rr(t),a=(h,u,f,d)=>{let g=9,_=0;for(let v=0;v<s;v++){let y=Math.hypot(e[v*3]-h,e[v*3+1]-o-u,e[v*3+2]-f);y<g&&([g,_]=[y,v])}let m=ce(r,_),p=re(0,1,0).cross(m).normalize(),A=new ee().makeBasis(p,re().crossVectors(m,p),m),x=ce(i,_);n.at(x.x,x.y,x.z,new Ee().setFromRotationMatrix(A),d)},l=2759186,c=13081163;a(0,.022,.2,()=>{n.slab(0,0,.003,.05,.04,.007,c,0,"metal"),n.slab(0,0,.006,.032,.024,.005,l,0,"hide"),n.slab(.004,0,.009,.034,.004,.003,c,0,"metal")}),a(-.17,.02,.05,()=>{n.box(0,-.035,.016,.082,.1,.036,l,0,"hide"),n.slab(0,-.008,.036,.086,.05,.006,l,0,"hide"),n.rod(0,-.022,.04,.006,.006,c,[Math.PI/2,0,0],"metal"),n.rod(.026,.026,.016,.006,.05,12042436,0,"metal"),n.rod(.006,.022,.016,.005,.045,10234400,0,"plastic")}),a(.17,.02,.05,()=>{n.slab(0,-.005,.008,.034,.05,.012,l,0,"hide"),n.rod(0,-.055,.02,.013,.13,9410974,0,"metal"),n.rod(0,.016,.02,.0165,.03,2238251,0,"rubber")})}function x2(n,t,e,i,r){let s=un().id.head,o=e.q[s],a=ce(t.joints,s).applyQuaternion(o).negate().add(e.p[s]);if(e.palms.forEach((l,c)=>r.hold?.[c]&&n.at(l.x,l.y,l.z,0,()=>Ad[r.hold[c]](n,c?1:-1))),r.both){let l=e.palms[0].clone().add(e.palms[1]).multiplyScalar(.5);n.at(l.x,l.y,l.z,0,()=>Ed[r.both](n))}n.at(a.x,a.y,a.z,o,()=>{let[l,c]=t.eye.map(h=>h.at);if(i.glasses){let h=l.z+.0205,u=1315087;for(let f of[l,c]){let d=Math.sign(f.x);n.put("ring",u,f.x*1.03,f.y-.003,h,.0235,.0205,.012,[0,d*.09,0],"gloss"),n.rod(f.x*1.03,f.y-.003,h,.022,.0012,14543086,[Math.PI/2,0,0],"glass"),n.bar([f.x+d*.0245,f.y+.004,h-.003],[d*.076,f.y+.003,h-.105],.0016,u,"rod","gloss")}n.bar([c.x*.32,l.y+.003,h+.002],[l.x*.32,l.y+.003,h+.002],.0015,u,"rod","gloss")}if(r.earpiece){let h=l.x+.047,u=l.y-.012,f=l.z-.094,d=Math.PI/2;n.rod(h,u,f,.011,.018,1711135,[0,0,d],"plastic"),n.rod(h+.012,u,f,.008,.014,12896976,[0,0,d],"metal"),n.rod(h+.024,u,f,.0055,.014,14067290,[0,0,d],"metal")}})}var Xi=512,Dr=256,qi=6,oi=2048,Ke="#87e8ea",Ur="#ffe7b2",fn="#ffba54",kn="#fb6447",Wn="#f2faf0",Yi="#8fe886",v2="#6ea5f1",ms="#365966",Ru;function _2(){let n=oo(oi,oi),t=new Map,e=(x,v,y,b,S)=>{n.fillStyle=S,n.fillRect(x,v,y,b)};function i(x,v,y,b,S=Ur,E="left"){n.font=`bold ${b}px 'Courier New', monospace`,n.fillStyle=S,n.textAlign=E,n.textBaseline="middle",n.fillText(x,v,y)}let r=(x,v=Ke,y=2)=>{n.beginPath();for(let[b,S]of x)n.lineTo(b,S);n.strokeStyle=v,n.lineWidth=y,n.stroke()};function s(x,v,y,b,S,E=2,w=!1,M=0){n.beginPath(),n.ellipse(x,v,y,b,M,0,Math.PI*2),w?(n.fillStyle=S,n.fill()):(n.strokeStyle=S,n.lineWidth=E,n.stroke())}let o=(x,v,y,b=Ur)=>s(x,v,y,y,b,1,!0);function a(x,v){n.beginPath();for(let[y,b]of x)n.lineTo(y,b);n.closePath(),n.fillStyle=v,n.fill()}let l=0;function c(x,v,y="#081620"){let b=l++;if(b>=32)throw Error("No more display slots");let S=b%4*Xi,E=Math.floor(b/4)*Dr;t.set(x,[(S+qi)/oi,1-(E+Dr-qi)/oi,(S+Xi-qi)/oi,1-(E+qi)/oi]),n.save(),n.translate(S,E),n.beginPath(),n.rect(0,0,Xi,Dr),n.clip(),y&&e(0,0,Xi,Dr,y),v(),n.restore()}let h=1701,u=()=>(h=h*16807%2147483647)/2147483647;function f(x=135){for(let v=0;v<x;v++){let y=u()*Xi,b=u()*Dr;o(y,b,1+u()**4*3,v%7?Wn:fn),v%14||(e(y-.6,b-10,1,20,Ke),e(y-10,b-.6,20,1,Ke))}}function d(x=28){for(let v=0;v<Xi;v+=x)e(v,0,1,Dr,ms);for(let v=0;v<Dr;v+=x)e(0,v,Xi,1,ms)}let g=(x,v)=>{e(0,0,Xi,42,"#10232c"),e(14,12,5,23,kn),i(x,28,24,20),i(v,492,24,19,Ke,"right")},_=(x,v,y)=>{for(let b=0;b<y;b++)e(x,v+b*16,92,7,"#263a46"),e(x,v+b*16,13+u()*74,7,[Yi,fn,Ke,kn][b%4]),e(x-16,v+b*16,7,7,Wn)};function m(x,v,y){n.save(),n.translate(x,v),n.rotate(-.32),s(0,0,y*1.63,y*.25,fn,3),s(0,0,y*1.45,y*.195,Ke,2);let b=n.createRadialGradient(-y*.49,-y*.52,.1*y,0,0,y*1.05);b.addColorStop(0,"#ffe9b7"),b.addColorStop(.43,"#dca36a"),b.addColorStop(.85,"#a34e47"),b.addColorStop(1,"#3e2735"),o(0,0,y,b),n.save(),n.clip();for(let S=0;S<18;S++)e(-y,(S/9-1)*y,y*2,u()*9,S%3?"#f6d3a442":"#78364070");n.restore(),n.beginPath(),n.ellipse(0,0,y*1.63,y*.25,0,0,Math.PI),n.strokeStyle=Ur,n.lineWidth=4,n.stroke(),n.restore()}c("saturn",()=>{f(),m(254,120,102),o(444,55,14,Ke),o(99,193,8,Wn),i("ORBIT   \u2022   04",22,28,17,Ke),i("1.08 AU",482,224,19,Wn,"right")},"#0b1120"),c("course",()=>{d(40),f(60);for(let x=1;x<=4;x++)s(237,142,47*x,19*x,ms,2,!1,-.3);o(236,140,19,Ur),o(95,138,9,v2),o(367,151,13,fn),o(119,199,8,kn),r([[34,201],[94,164],[191,167],[280,102],[395,76],[476,91]],Ke,4);for(let[x,v]of[[94,164],[191,167],[280,102],[395,76]])s(x,v,7,7,Wn,3);g("ASTROGATION","074  \u2022  12"),i("P-7",377,183,17,Wn)}),c("target",()=>{d(26);for(let x=1;x<=4;x++)s(196,139,x*24,x*24,Ke);for(let x=0;x<48;x++){let v=x*Math.PI/24;r([98,x%4?92:85].map(y=>[196+y*Math.cos(v),139+y*Math.sin(v)]),Wn,2)}r([[196,140],[286,103],[292,130],[196,140]],Yi,3);for(let x=0;x<6;x++)o(130+u()*130,85+u()*110,5,x%3?fn:kn);e(191,135,10,10,Wn),_(375,75,8),g("SENSORS","RANGE  020"),i("M  3.4",352,222,19,fn)}),c("ship",()=>{d(32),g("SYSTEMS   /   01","NCC-1701");let x=[[36,107],[64,102],[108,91],[116,85],[123,85],[129,76],[149,76],[155,85],[171,87],[179,93],[245,104],[245,118],[204,122],[188,130],[204,154],[299,157],[324,106],[247,101],[239,89],[239,71],[251,61],[460,62],[477,73],[477,94],[456,105],[363,106],[332,160],[383,175],[375,188],[308,197],[148,210],[126,195],[128,162],[155,154],[131,136],[103,136],[36,118],[36,107]];a(x,"#153845"),r(x,Ke,3),r([[34,112],[229,112],[245,108]],fn,3),r([[247,82],[471,82]],kn,3),r([[137,183],[371,183]],Ur,3);for(let v=0;v<8;v++)e(153+v*20,164,3,28,ms);r([[236,181],[279,216],[362,216]],Yi),i("DRIVE",376,218,19,Yi)});for(let[x,v,y,b]of[["signal","SUBSPACE","CH  4",1],["reactor","MATTER  \u2022  ANTIMATTER","SYNC",2],["scan","SPECTRUM","B 26",3]])c(x,()=>{d(21),g(v,y);for(let S=0;S<3;S++){let E=77+S*61;if(b===3)for(let w=0;w<48;w++){let M=5+u()*Math.abs(Math.sin(w*.14+S))*44;e(20+w*7,E+17-M,4,M,[Ke,fn,Yi][S])}else r(Array.from({length:170},(w,M)=>[21+M*2,E+Math.sin(M*.16*(S+1)*b)*Math.cos(M*.043+b)*25]),[Ke,fn,Yi][S],3);i(["70.21","14.95","72.90"][S],480,E,24,S===1?kn:Wn,"right")}});c("bio",()=>{g("BIO  \u2022  MONITOR","BED   02");for(let x=0;x<5;x++){let v=21+x*98;e(v,56,73,130,"#132b33");for(let b=0;b<11;b++)e(v+4,61+b*11,b%5?15:25,2,Ur);e(v+33,60,6,117,ms);let y=[117,80,134,111,92][x];e(v+24,y,31,12,[kn,Ke,Yi,fn,kn][x]),i(["TEMP","RESP","PULSE","B.P.","O2"][x],v+37,202,16,Ur,"center"),i(["36.7","14","72","118","98"][x],v+37,229,21,Ke,"center")}}),c("ecg",()=>{d(24),g("LIFE  SIGNS","72   BPM");for(let x=0;x<2;x++)r(Array.from({length:230},(v,y)=>{let b=(y+12*x)%56;return[21+y*2,92+94*x+(b===22?-39:b===24?21:b===19?7:Math.sin(y*.13)*2-12*Math.exp(-(((b-33)/5)**2)))]}),x?Ke:Yi,4)}),c("lock",()=>{d(30),g("TRANSPORTER","LOCK");for(let x=0;x<2;x++)for(let v=0;v<3;v++){let y=107+v*147,b=95+x*95;for(let S=0;S<3;S++)s(y,b,15+S*10,15+S*10,S===1?fn:Ke,2);i(String(v+3*x+1),y,b,24,Wn,"center")}}),c("bay",()=>{d(32),g("FLIGHT  CONTROL","BAY 1");for(let x=0;x<6;x++)r([[160-28*x,70+x*30],[335+28*x,70+x*30]],ms);for(let x of[50,125,380,455])r([[x,227],[247+(x-247)*.31,73]],Ur,2);[87,130,173,216].forEach(x=>e(246,x,6,16,fn)),r([[170,145],[218,145],[231,130],[267,130],[278,145],[328,145]],Ke,5),i("07",446,86,27,Yi)}),c("sky",()=>{f(320),m(462,274,130),i("\u03B5  ERIDANI",30,220,21,Ke)},"#0c1023"),c("piano",()=>{for(let x=0;x<3;x++)for(let v=0;v<14;v++){let y=20+v*34,b=22+x*75;e(y,b,27,40,[Ke,kn,fn,Wn,Yi,"#213a49"][(x*9+Math.floor(v/2)+((v+x)%7?0:3))%6]),e(y,b+47,21,5,ms)}},"#10161c"),c("patch",()=>{for(let x=0;x<7;x++)for(let v=0;v<15;v++){let y=26+32*v,b=26+34*x;s(y,b,10,10,"#687787",2),o(y,b,5,(x*23+v*3)%13===1?kn:u()>.83?fn:"#0b1922")}},"#192732"),c("vents",()=>{for(let x=0;x<16;x++)e(9,11+x*15,494,10,"#102130"),e(9,11+x*15,494,2,"#9cabaf");for(let x=1;x<5;x++)e(99*x+2,4,5,246,"#6c7e86")},"#4a5560"),c("stripes",()=>{for(let x=-3;x<7;x++)a([[x*90,0],[x*90+44,0],[x*90+190,256],[x*90+146,256]],"#eda844")},"#29292b"),c("grid",()=>{for(let x=-10;x<21;x++)for(let v of[-1,1])r([[x*52,0],[x*52+256*v,256]],"#ffe6b1",4)},"#b4602c"),c("coils",()=>{for(let x=0;x<34;x++){let v=x*16;e(v,0,9,256,"#f07745"),e(v+1,0,3,256,"#ffe79e")}for(let x=1;x<6;x++)e(0,44*x,512,3,"#743c33")},"#551e25"),c("chess",()=>{for(let x=0;x<4;x++)for(let v=0;v<4;v++)e(6+x*125,6+v*61,125,61,(x+v)%2?"#407486":"#d3daba")}),c("carpet",()=>{for(let x=0;x<64;x++)e(0,x*4,512,2,"#172c38");for(let x=0;x<5e3;x++)e(u()*Xi,u()*Dr,2,2,"#ddd3ba22")},"#213641"),[["BRIDGE","TURBOLIFT","SCIENCE","COMMUNICATIONS"],["TRANSPORTER","SICKBAY","BRIEFING ROOM","CREW QUARTERS"],["RECREATION","LABORATORY","ENVIRONMENTAL","DATA PROCESSING"],["ENGINEERING","FLIGHT DECK","SERVICE  07","CARGO  02"],["01  /  HELM","02  /  NAVIGATION","POWER CONTROL","MEDICAL STORES"],["GALILEO","COLUMBUS","NCC-1701 / 7","NCC-1701 / 1"],["SURVEY  04","LIFT  A","ACCESS  12","AUXILIARY"],["07","01","NCC-1701 / 2","1701"],["MATTER STREAM","TRANSPORTER  2","LIFE SUPPORT","HYDROPONICS"],["PORT","STARBOARD","MONITOR","STANDBY"],["LIFT  B","LIFT  C","TRANSFER","LANDING"]].forEach((x,v)=>c("plate"+v,()=>x.forEach((y,b)=>{let S=64*b;e(0,S,Xi,64,v===7?"#d3cec0":"#101b24"),v!==7&&(e(18,S+14,7,36,v%2?kn:fn),e(487,S+14,7,36,v%2?kn:fn)),i(y,256,S+34,v===7&&y.length<5?52:39,v===7?"#142231":Wn,"center");let[E,,w,M]=t.get("plate"+v);t.set(y,[E,M-(S+54-qi)/oi,w,M-(S+10-qi)/oi])}))),c("numbers",()=>{let[x,,,v]=t.get("numbers");for(let y=0;y<10;y++){let b=y%5*102,S=Math.floor(y/5)*128;n.font="bold 92px Arial, sans-serif",n.fillStyle=Wn,n.textAlign="center",n.textBaseline="middle",n.fillText(String(y+1),b+51,S+62,88),e(b+16,S+113,70,5,y%2?kn:fn),t.set("deck "+(y+1),[x+(b+3-qi)/oi,v-(S+125-qi)/oi,x+(b+99-qi)/oi,v-(S+3-qi)/oi])}},"#142430");let A=ri(new ni({map:ao(n)}),{LAMPS:""},{vertexHead:`attribute float glow; varying float vGlow;
`,vertex:`vGlow = glow;
`,fragmentHead:`varying float vGlow;
`,fragment:`
        totalEmissiveRadiance += diffuseColor.rgb * vGlow;
        diffuseColor.rgb *= 1.0 - 0.9 * min(vGlow, 1.0);
        roughnessFactor = vGlow > 0.0 ? 0.14 : 0.62;
      `});return{index:t,mat:A}}var y2={piano:1.2,patch:.75,coils:.8,...Object.fromEntries(["saturn","course","target","ship","signal","reactor","scan"].concat(["bio","ecg","lock","bay","sky"]).map(n=>[n,1.1]))};function Nd(n){Ru??(Ru=_2());let t=n.length*4,e=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*2),s=new Float32Array(t),o=new Float32Array(t*4),a=new Float32Array(t*4),l=[],c=new z,h=new z;n.forEach(({name:f,m:d,lamps:g},_)=>{let m=Ru.index.get(f);if(!m)throw Error("Unknown instrument: "+f);let[p,A,x,v]=m;h.setFromMatrixColumn(d,2).normalize(),[[-.5,-.5,p,A],[.5,-.5,x,A],[.5,.5,x,v],[-.5,.5,p,v]].forEach(([b,S,E,w],M)=>{let T=_*4+M;c.set(b,S,0).applyMatrix4(d).toArray(e,T*3),h.toArray(i,T*3),r.set([E,w],T*2),s[T]=y2[f]??0;for(let L=0;L<4;L++)o[T*4+L]=g?.[L]??-1,a[T*4+L]=g?.[L+4]??-1});let y=_*4;l.push(y,y+1,y+2,y,y+2,y+3)});let u=new de;for(let[f,d,g]of[["position",e,3],["normal",i,3],["uv",r,2],["glow",s,1],["lampA",o,4],["lampB",a,4]])u.setAttribute(f,new Qt(d,g));return u.setIndex(l),new Ie(u,Ru.mat)}var Dc,Od,Lc=class extends lr{constructor(){super(...arguments);ef(this,Dc);Ei(this,"views",new Map);Ei(this,"actors",[]);Ei(this,"labels",[]);Ei(this,"crowd",[]);Ei(this,"lamps",[])}mark(e,i,r,s){this.views.set(e,{xyz:re(...i).applyMatrix4(this.frame).toArray(),dir:re(...r).transformDirection(this.frame).toArray(),width:s})}print(e,i,r,s,o,a,l=0){this.at(i,r,s,l,()=>{this.labels.push({name:e,m:this.frame.clone().scale(re(o,a,1)),lamps:null})})}lamp(e,i,r,s,o,a,l,c=[0,-1,0]){let h=re(...c).normalize(),u=Math.abs(h.x)>.9?re(0,0,1):re(1,0,0);u.addScaledVector(h,-u.dot(h)).normalize();let f=re().crossVectors(h,u),d=new ie().setFromMatrix4(this.frame);this.lamps.push({at:re(e,i,r).applyMatrix4(this.frame),u:u.multiplyScalar(s/2).applyMatrix3(d),v:f.multiplyScalar(o/2).applyMatrix3(d),aim:h.applyMatrix3(d).normalize(),area:s*o,power:new $t(a).multiplyScalar(l),glare:l})}glow(e,i,r,s,o,a,l,c="slab",h=0,u=0){let f=Math.min(s,o,a),d=s*o*a/f,g=d>.045&&f<.2&&c==="slab",_=super.glow(e,i,r,s,o,a,l,c,h,u||(g?4.4:1.5));return g&&(_.casts=!1,this.at(e,i,r,h,()=>{let m=(u||4.4)*2.2;f===o?this.lamp(0,0,0,s,a,l,m,[0,i>1.25?-1:1,0]):f===a?this.lamp(0,0,0,s,o,l,m,[0,0,1]):this.lamp(0,0,0,a,o,l,m,[e>0?-1:1,0,0])})),_}room(e){let i=[this.lamps.length,this.parts.length,this.labels.length,this.actors.length,this.crowd.length];e();let r=this.lamps.slice(i[0]).map((l,c)=>[i[0]+c,l]),s=re(),o=re(),a=(l,c)=>{let h=r.map(([u,f])=>{o.copy(f.at).sub(l);let d=Math.max(.05,o.length()-c),g=Math.max(.1,-o.normalize().dot(f.aim));return[u,f.glare*f.area*g/(d*d+f.area)]}).sort((u,f)=>f[1]-u[1]);return h.slice(0,8).filter(([,u])=>u>.012&&u>h[0][1]*.03).map(([u])=>u)};for(let l of[...this.parts.slice(i[1]),...this.crowd.slice(i[4])])l.lamps=a(s.setFromMatrixPosition(l.m),l.size*.4);for(let l of this.labels.slice(i[2]))l.lamps=a(s.setFromMatrixPosition(l.m),.3);for(let l of this.actors.slice(i[3]))l.lamps=a(s.set(0,1.2,0).applyMatrix4(l.matrix),.3)}person(e,i,r,s,o=0,a={}){let l=a.id??(this.actors.length*7+3)%Wi.length;this.at(e,i,r,o,()=>{let c={...a,id:l,wear:s};this.actors.push({matrix:this.frame.clone(),options:c});let h=new lr;h.frame=this.frame,Pd(h,c),this.crowd.push(...h.parts)})}assemble(){nf(this,Dc,Od).call(this);let e=new $e,i=re(),r=Cc(this.parts,[12,9,12]),s=Cr([...this.parts.filter(m=>m.size>=.19&&m.side==="solid"&&m.shape!=="panel"&&m.shape!=="pad"),...this.crowd],!0);e.add(s,r),this.labels.length&&e.add(Nd(this.labels)),ds(e);let o=Cr(this.crowd,!0),a=new $e;r.add(o,a);let l=this.actors.map(m=>{let p=re(0,.95,0).applyMatrix4(m.matrix);return{...m,at:p,ball:new Pi(p,1.15),detail:0,body:null}});e.userData.crew=l.length,e.userData.surfaces=this.labels.length,e.name="Occupied decks";let c=new jr,h=new ee,u=null,f=[],d=null,g=null,_=m=>{a.remove(m.body),m.body.traverse(p=>{p.geometry?.dispose(),p.dispose?.()}),m.body=null,m.detail=0};return{root:e,recruit(m){u=m,g=Ud(),a.add(Dd(m))},get waiting(){return f.length+(d?1:0)},idle(){return!!g&&!g.next().done},update(m,p){let A=m>=19,x=r.visible!==A||s.visible===A;if(r.visible=A,s.visible=!A,f=[],!A||!u)return d=null,o.visible=m<60||!u,x;p.updateMatrixWorld(),c.setFromProjectionMatrix(h.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));let v=m>430?2:1,y=l.filter(E=>c.intersectsSphere(E.ball));for(let E of y)i.copy(E.at).project(p),E.far=Math.hypot(i.x,i.y),E.want=v;d&&!(y.includes(d.a)&&d.want===v)&&(d=null),f=y.filter(E=>E.detail<v&&E!==d?.a).sort((E,w)=>E.far-w.far);let b=m<60&&this.waiting>0;x||(x=o.visible!==b),o.visible=b,a.visible=!b;let S=l.filter(E=>E.body&&!y.includes(E));for(;S.length>24;)_(S.shift());return x},work(m){let p=performance.now(),A=!1;for(;this.waiting&&performance.now()-p<m;){if(!d){let S=f.shift();d={a:S,want:S.want,steps:Fd(S.matrix,S.options,S.lamps,u,S.want)}}let{a:x,want:v,steps:y}=d,b=y.next();b.done&&(d=null,x.body&&_(x),x.body=b.value,x.detail=v,a.add(x.body),A=!0)}return!this.waiting&&o.visible&&(o.visible=!1,a.visible=A=!0),A&&a.visible}}}};Dc=new WeakSet,Od=function(){let e=Math.max(1,this.lamps.length),i=new Float32Array(e*16);this.lamps.forEach(({at:s,u:o,v:a,power:l},c)=>{s.toArray(i,c*16),o.toArray(i,c*16+4),a.toArray(i,c*16+8),l.toArray(i,c*16+12)});let r=new Xs(i,4,e,In,Sn);r.needsUpdate=!0,ze.uLamps.value=r};var _e=Math.PI,Ht=_e/2,ue=14736070,Yt=12173761,Rt=7306633,qt=11121851,Wt=2503228,Lt=1448222,Pe=724240,bi=9063469,pe=11020834,dn=7938333,pn=14246447,Me=12618292,gs=2841699,kt=16772553,We=7986936,Mi=8905135;for(let[n,t]of[[bi,"wood"],[Rt,"steel"],[qt,"steel"],[Lt,"plastic"],[Pe,"plastic"]])xu.set(n,t);var Iu=[16738885,15975786,16773083,8375792,5625528],Bd=n=>{let t=Math.sin(n*12.9898)*43758.5453;return t-Math.floor(t)},Pu=(n,t)=>Math.sin(n*9.1+t*3.7)*.5+Math.sin(n*4.3-t*11.9+1.7)*.3+Math.sin(n*23.7+t*17.1)*.2,Zi=(n,t,e)=>{let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)};De("pillow",()=>ua(40,24,(n,t)=>{let e=n*Math.PI*2,i=(t-.5)*Math.PI,r=(l,c)=>Math.sign(l)*Math.abs(l)**c,s=r(Math.cos(i),.5)*r(Math.cos(e),.45),o=r(Math.cos(i),.5)*r(Math.sin(e),.45),a=Math.sin(i)*(1-.72*(s*o)**2)-.3*Math.exp(-(s*s+o*o)*5)*(i>0?1:0);return[s*.5,a*.5+.03*Pu(s,o),o*.5]},!0));function Lu(n,t,e,i,r,s,o,a,l){De(t,()=>ua(64,34,(c,h)=>{let u=h*(o+a),f=.045,d=Math.max(0,u-o),g=Zi(u,o-f,o+f),_=(.5-c)*s,m=Math.sin(_*17+2.2*Math.sin(_*5.1))*d*.11;return[_*(1+d*.05),.012*Pu(_*.9,u)*(1-g)-(u>o-f?Math.max(0,u-o+f*.4):0),Math.min(u,o+f*.3)-o/2+m+d*.05]})),n.form(t,e,i,r,l,0,"cloth")}De("sheet",()=>ua(72,48,(n,t)=>{let e=n*1.02,i=(.5-t)*.93,r=.3-.022*Zi(e,.05,.42)-.034*Zi(e,.45,.7)+.155*Zi(e,.68,.82),s=Math.max((1-Zi(e,.2,.45))*Math.exp(-((i/.262)**6)),Math.exp(-(((i-.105)/.118)**4)),Math.exp(-(((i+.105)/.118)**4))),o=.8-.32*Zi(e,.25,.7),a=Math.max(s,o*Math.exp(-((i/.15)**4))),l=1-Zi(e,.87,.98),c=Zi(Math.abs(i),.4,.465);return[e,r*a*l+.012+.007*Pu(e*1.6,i*2)*(1-c)+.012*Math.sin(e*15+i*6)*Zi(a,.02,.2)*(1-Zi(a,.5,.8))-.12*c,i+.012*Math.sin(e*21)*c]}));function Uc(n,t,e,i,r,s,o,a,l=15525850){n.form("pillow",t,e,i,l,a,"cloth",[r,s,o])}function He(n,t,e,i,r,s,o,a=0){n.at(e,i,r,[a,0,0],()=>{n.box(0,0,-.004,s+.09,o+.09,.072,Lt),n.slab(0,0,.034,s+.022,o+.022,.006,Pe,0,"gloss");for(let l of[-1,1])n.box(l*(s/2+.026),0,.044,.03,o+.082,.026,Lt),n.box(0,l*(o/2+.026),.044,s+.03,.03,.026,Lt);n.print(t,0,0,.0385,s,o),n.glow(s/2-.03,-o/2-.026,.0575,.012,.005,.003,Mi),s*o>.09&&n.lamp(0,0,.06,s,o,7321284,.42,[0,0,1])})}function Xn(n,t,e,i,r,s=.84,o=.125){n.box(e,i,r-.004,s+.034,o+.024,.02,Rt),n.print(t,e,i,r+.0068,s,o);for(let a of[-1,1])n.rod(e+a*(s/2+.009),i,r+.007,.0045,.004,qt,[Ht,0,0])}var Aa=n=>t=>{let e=n.findIndex(([l])=>l>=t);if(e<1)return n[e?n.length-1:0][1];let[i,r]=n[e-1],[s,o]=n[e],a=(t-i)/(s-i);return r+(o-r)*a*a*(3-2*a)};De("chair-shell",()=>co({profile:[[.408,.262],[.398,.16],[.388,0],[.392,-.14],[.436,-.232],[.545,-.272],[.72,-.302],[.925,-.352]],width:Aa([[0,.45],[.18,.51],[.45,.5],[.62,.47],[.9,.49],[1,.44]]),thick:()=>.021,dish:Aa([[0,0],[.25,.03],[.5,.075],[.75,.085],[1,.045]]),end:.05,steps:46}));De("chair-seat",()=>co({profile:[[.434,.246],[.432,.1],[.426,-.05],[.438,-.182]],width:Aa([[0,.41],[.3,.452],[1,.42]]),thick:()=>.052,dish:()=>.018,soft:.6,end:.16,rise:.008}));De("chair-back",()=>co({profile:[[.53,-.236],[.7,-.266],[.895,-.316]],width:Aa([[0,.38],[.3,.41],[1,.42]]),thick:()=>.044,dish:()=>.058,soft:.6,end:.15,rise:.01}));De("chair-foot",()=>fa([[.262,0],[.264,.006],[.25,.014],[.17,.026],[.082,.05],[.047,.1],[.036,.19],[.041,.29],[.07,.35],[.13,.378],[.15,.384]]));De("command-back",()=>co({profile:[[.5,-.2],[.72,-.226],[.98,-.29]],width:Aa([[0,.5],[.7,.52],[1,.46]]),thick:n=>.084+.017*Math.abs(Math.cos(n*Math.PI*5)),dish:()=>.03,soft:.42,end:.07,steps:90}));De("command-seat",()=>co({profile:[[.446,.26],[.442,.05],[.436,-.2]],width:()=>.52,thick:()=>.12,dish:()=>.008,soft:.42,end:.1,rise:.012}));function qn(n,t,e,i,r=0,s=!1){n.at(t,e,i,r,()=>{if(!s){n.form("chair-foot",0,0,0,qt,0,"metal"),n.rod(0,.386,-.01,.12,.02,Lt),n.form("chair-shell",0,0,0,ue,0,"ceramic"),n.form("chair-seat",0,0,0,11547940,0,"cloth"),n.form("chair-back",0,0,0,11547940,0,"cloth");return}let o=2434090;n.rod(0,.018,0,.3,.036,Lt),n.rod(0,.044,0,.21,.02,qt,0,"metal"),n.rod(0,.2,0,.075,.3,Rt,0,"metal"),n.box(0,.356,-.01,.56,.05,.5,Lt),n.form("command-seat",0,0,0,o,0,"hide"),n.form("command-back",0,0,0,o,0,"hide"),n.at(0,.74,-.288,[-.17,0,0],()=>n.box(0,0,0,.5,.56,.036,Lt));for(let a of[-1,1]){n.box(a*.318,.47,-.045,.1,.3,.4,Lt),n.box(a*.318,.628,.035,.148,.128,.66,bi),n.box(a*.318,.7,.035,.154,.02,.668,Lt),n.pad(a*.318,.722,-.105,.138,.044,.37,o),n.box(a*.318,.718,.222,.142,.022,.272,Pe,[.05,0,0],"gloss");for(let l=0;l<4;l++)for(let c=0;c<2;c++)n.glow(a*.318+(c-.5)*.062,.7345-l*.0032,.132+l*.058,.038,.012,.034,Iu[(l+c+(a>0?2:0))%5],"box",[.05,0,0],.8+Bd(l*3+c+a)*1.3);n.rod(a*.318,.632,.367,.012,.006,qt,[Ht,0,0])}})}function Yn(n,t,e,i,r,s=.22,o=0,a=3){n.slab(t,e,i,r,.024,s,Pe);let l=Math.max(3,Math.floor(r/.053));for(let c=0;c<l;c++)for(let h=0;h<a;h++){let u=t+(c-(l-1)/2)*(r-.026)/l,f=i+(h-(a-1)/2)*(s-.025)/a,d=Bd(c*7.3+h*31.7+o*5.1+r*90),g=(c+h+o)%7===0||d>.9,_=[u,e+.0175,f,(r-.045)/l*.74,.015,(s-.04)/a*.78];g?n.box(..._,4541264,0,"plastic"):n.glow(..._,Iu[(Math.floor(c/3)+h+o)%Iu.length],"box",0,.55+d*1.1)}}function b2(n,t,e,i){n.box(t,e,i,.15,.27,.04,Yt),n.slab(t,e+.045,i+.02,.112,.11,.006,Lt);for(let r=0;r<6;r++)n.slab(t,e+.003+r*.017,i+.0245,.094,.006,.004,Rt);n.rod(t-.034,e-.075,i+.022,.018,.012,pe,[Ht,0,0]);for(let r=0;r<2;r++)n.glow(t+.012+r*.034,e-.075,i+.022,.022,.022,.01,[kt,Mi][r],"box")}function mo(n,t,e,i,r,s=pe,o=1.32){n.at(t,e,i,0,()=>{n.slab(0,1.1,.012,o+.22,2.2,.1,Lt);for(let a of[-1,1]){let l=a*(o*.25+.004),c=o/2-.012;n.box(l,1.066,.074,c,2.11,.036,s),n.box(l,1.62,.0925,c-.13,.82,.008,s),n.box(l,.66,.0925,c-.13,.82,.008,s),n.slab(l,.095,.0935,c-.03,.15,.004,qt,0,"metal"),n.slab(a*.005,1.066,.078,.007,2.11,.034,Pe,0,"rubber"),n.box(a*(o/2+.05),1.115,.082,.1,2.23,.112,Yt),n.box(a*(o/2+.006),1.09,.112,.016,2.18,.03,Rt)}n.box(0,2.178,.082,o+.2,.1,.112,Yt),n.glow(0,2.166,.139,o*.5,.018,.006,kt,"slab",0,3),n.box(0,.008,.15,o+.18,.016,.22,qt,0,"metal");for(let a=-3;a<=3;a++)n.slab(a*o*.14,.017,.15,.012,.004,.18,Wt);Xn(n,r,0,2.334,.073,Math.min(o*.89,1.17),.153),b2(n,-o/2-.235,1.36,.068)})}function ai(n,t,e,i,r,s,o,a=Yt,l=3){n.slab(t,e+s/2,i,r,s,o,Lt);for(let c=0;c<l;c++){let h=s/l,u=e+h*(c+.5),f=i+o/2,d=Math.min(.21,r*.42);n.box(t,u,f+.004,r-.018,h-.012,.032,a),n.slab(t,u+.12*h,f+.0205,d+.03,.046,.004,Lt),n.box(t,u+.12*h+.013,f+.03,d,.013,.022,qt,0,"metal"),h>.22&&n.slab(t-r*.31,u+.12*h,f+.021,Math.min(.12,r*.16),.036,.003,ue)}}function Zn(n,t,e,i,r=.76,s=.42,o=.53,a=Rt){n.at(t,e,i,0,()=>{let l=s*.72;n.box(0,l/2,0,r,l-.006,o,a),n.box(0,(s+l)/2,0,r,s-l-.006,o,a),n.slab(0,l,0,r-.016,.014,o-.016,Pe,0,"rubber");for(let c of[-1,1]){let h=c*r*.34;n.box(h,l/2,0,.05,l-.05,o+.018,a),n.box(h,(s+l)/2,0,.05,s-l-.02,o+.018,a),n.box(h,l-.02,o/2+.014,.046,.07,.016,qt,0,"metal"),n.box(h,l+.014,o/2+.018,.034,.016,.018,Wt);for(let u of[-1,1])for(let f of[.022,s-.022])n.box(c*(r/2-.018),f,u*(o/2-.018),.046,.05,.046,qt)}n.cable([[-.07,l*.62,o/2+.004],[-.062,l*.62,o/2+.028],[.062,l*.62,o/2+.028],[.07,l*.62,o/2+.004]],.008,Lt,8),n.slab(0,l*.3,o/2+.001,r*.26,s*.2,.004,ue),n.slab(0,l*.33,o/2+.0035,r*.2,.006,.002,Wt),n.slab(-r*.03,l*.25,o/2+.0035,r*.14,.005,.002,Wt)})}function zd(n,t,e,i,r,s,o){n.put("panel",o,t,e,i,r,s,1,0,"wall");let a=Math.max(1,Math.round(r/1.16)),l=r/a,c=e-s/2;for(let h=0;h<=a;h++){let u=t-r/2+h*l;h&&h<a&&n.slab(u,e,i+.001,.009,s,.005,Lt);for(let f of[.34,1.06,2.3])if(f<s&&h<a)for(let d of[.05,l-.05])n.rod(u+d,c+f,i+.002,.0062,.005,qt,[Ht,0,0])}n.slab(t,c+.99,i+.001,r,.008,.005,Lt)}function Vd(n,t,e,i,r,s,o=Yt){n.at(t,e,i,0,()=>{n.slab(0,.385,-.03,r,.76,.44,Wt);for(let l of[-1,1])n.box(r/2*l-l*.06,.366,.211,.085,.732,.63,o),n.box(r/2*l-l*.06,.03,.211,.11,.06,.65,Lt);n.box(0,.744,.226,r,.085,.78,o),n.box(0,.818,.183,r+.02,.068,.867,Lt),n.box(0,.836,.612,r+.024,.03,.02,qt,0,"metal"),n.slab(0,1.34,-.138,r,.882,.23,Lt);let a=(r-.06)/s.length;for(let l=0;l<s.length;l++){let c=(l-(s.length-1)/2)*a;He(n,s[l],c,1.435,-.013,a-.136,.51,-.055),n.print("piano",c,1.014,-.015,a-.114,.205),n.print("piano",c,.8525,.244,a-.114,.24,[-Ht,0,0]),Yn(n,c,.862,.49,a-.126,.124,l,2),l&&n.slab(c-a/2,1.2,-.019,.008,.62,.012,Rt)}n.box(0,1.83,-.086,r+.025,.127,.373,o),n.glow(0,1.763,.06,r*.86,.012,.05,kt,"slab",0,3.4),n.lamp(0,1.755,.06,r*.86,.08,kt,6,[0,-1,.35])})}function Hd(n,t){for(let i=-2;i<=2;i++){let r=i*4.67-1.31;n.at(r,0,-.91,0,()=>{n.slab(0,1.496,0,4.665,2.985,.17,7373453),n.put("panel",9807022,0,1.486,.094,4.581,2.937,1);for(let[s,o,a]of[[.129,.258,Wt],[.995,.128,dn],[2.821,.362,Wt]])n.slab(0,s,.144,4.646,o,.097,a);n.slab(-2.216,1.493,.274,.201,2.981,.516,ue),n.slab(-2.21,1.494,.558,.086,2.953,.059,pe),n.glow(0,2.665,.431,3.613,.064,.456,kt),n.open(()=>{n.slab(0,2.847,1.913,4.649,.209,3.599,Rt),n.slab(0,.008,1.863,4.643,.016,1.956,Wt)});for(let s of[-1,1])n.slab(0,.02,1.861+s*.923,4.648,.009,.043,Me);if(i===0||Math.abs(i)===2){mo(n,.012,0,.26,i===0?"TURBOLIFT":"ACCESS  12",i===0?pe:3696239,1.626),He(n,t%2?"ship":"course",1.572,1.512,.165,.715,.441);for(let s=0;s<3;s++)n.glow(-1.536,1.318+s*.121,.147,.543,.067,.124,[kt,We,pn][s])}else n.slab(.045,1.516,.195,2.749,1.557,.182,Wt),n.print(t%2?"signal":"ship",-.463,1.538,.293,1.544,1.064),n.print("patch",.804,1.521,.293,.918,1.174),n.print("vents",1.875,1.343,.223,.517,1.672),n.slab(.015,.883,.414,2.718,.131,.577,Lt),n.print("piano",.081,.954,.52,2.353,.248,[-Ht,0,0])})}let e=t%2?-5.97:1.91;n.person(e,.016,1.052,t%3?"support":"science",t%2?1.23:-1.342,{pose:t%3?"walk":"carry",both:t%3?void 0:"crate",head:[.035,t%2?-.297:.237]}),t===4&&(n.person(.648,.016,.737,"command",.186,{id:10,pose:"report"}),n.mark("passage",[.846,1.294,1.196],[-.101,.118,1],7.253))}function M2(n){n.box(0,3.202,-5.1,9.586,6.317,.386,4858652),n.print("coils",0,3.195,-4.888,7.91,5.794);for(let t=-3;t<=3;t++){let e=t*1.03,i=-3.25;n.rod(e,3.2,i,.15,5.1,15886882,0,"lit").coat[1]=1.15,n.rod(e,3.2,i+.125,.045,5.1,16764815,0,"lit").coat[1]=3.2,n.rod(e,3.2,i,.3,5.1,16763296,0,"glass");for(let[r,s,o]of[[.52,.42,.26],[.7,.36,.14],[5.7,.36,.14],[5.88,.42,.26]])n.rod(e,r,i,s,o,11036735,0,"metal");for(let r of[1.72,3.2,4.68])n.rod(e,r,i,.335,.05,12154698,0,"metal"),n.rod(e,r,i,.35,.018,6109994,0,"metal");for(let r of[-1,1])n.rod(e+r*.36,3.2,i+.05,.016,5.1,qt,0,"metal")}n.lamp(0,1.4,-2.3,6.6,1.2,16747077,3.2,[0,.35,-1]),n.lamp(0,3.2,-2.02,6.8,5.3,16744250,2.3,[0,0,1]);for(let t of[-1,1]){n.box(t*4.026,3.218,-3.973,1.114,6.371,4.546,dn),n.box(t*3.697,3.146,-1.666,.358,6.284,.33,9385252),n.box(t*3.497,3.192,-1.479,.101,5.574,.161,Yt);for(let e=0;e<9;e++)n.rod(t*3.697,.42+e*.68,-1.496,.022,.016,qt,[Ht,0,0]);n.slab(0,3.198+t*2.853,-2.486,7.466,.483,2.149,Wt),n.glow(0,3.202+t*2.634,-1.763,6.848,.05,.054,16756577)}n.box(0,.22,-3.2,7.3,.4,1.5,3810848);for(let t=-21;t<=21;t++)n.slab(t*.161,3.167,-2.109,.022,5.232,.05,1971476,0,"steel");for(let t=0;t<13;t++)n.slab(0,.598+t*.427,-2.07,6.911,.03,.03,1971476,0,"steel");n.box(0,6.028,-1.416,7.66,.568,.592,dn),Xn(n,"MATTER STREAM",0,6.031,-1.099,2.337,.317)}function S2(n){for(let t=-1;t<2;t++){let e=t*1.871;n.rod(e,3.15,-1.512,.766,6.152,gs);for(let i of[-.62,-.2,.2,.62])for(let r=0;r<12;r++)n.rod(e+.768*Math.sin(i),.84+r*.44,-1.512+.768*Math.cos(i),.013,.012,qt,[Ht,0,-i,"ZXY"]);for(let i of[.197,.647,1.861,3,3.887,5.14,6.097])n.rod(e,i,-1.512,.811,.138,Rt,0,"metal"),n.rod(e,i+.081,-1.512,.802,.039,Me);for(let i of[.389,2.424,4.469,5.62])n.rod(e,i,-1.512,.774,.079,t?We:kt,0,"lit");for(let i of[-1,1])n.rod(e+i*.587,3.142,-.976,.062,6.111,qt,0,"metal"),n.cable([[e+i*.43,5.999,-1.16],[e+i*.43,5.87,-.468],[e+i*.191,5.361,-.416],[e+i*.214,5.182,-1.119]],.051,dn);n.box(e,1.312,-.727,1.011,.863,.199,Rt),He(n,t<0?"scan":t?"reactor":"ship",e,1.474,-.602,.774,.319),n.print("piano",e,1.105,-.616,.786,.176)}}function w2(n,t){for(let e=0;e<10;e++)n.bar([t-.355,.213+e*.321,.594],[t+.355,.213+e*.321,.594],.028,qt);for(let e of[-1,1]){n.rod(t+e*.379,2.14,.594,.045,4.27,Me);for(let i of[.233,1.745,3.111])n.bar([t+e*.372,i,.591],[t+e*.372,i,-.872],.033,Rt)}}function Gd(n,t,e,i,r){for(let o of[.457,.907])n.bar([t,i+o,r],[e,i+o,r],.034,o>.5?pe:Rt);let s=Math.ceil((e-t)/1.27);for(let o=0;o<=s;o++){let a=t+(e-t)*o/s;n.rod(a,i+.453,r,.032,.914,qt),n.rod(a,i+.063,r,.056,.126,Wt)}}function T2(n){n.box(0,.334,0,1.002,.667,.721,Rt),n.slab(0,.092,0,1.027,.137,.756,Lt),n.slab(0,.643,0,1.036,.065,.77,Me);for(let t of[-1,1]){n.rod(t*.324,.391,.376,.123,.111,qt,[Ht,0,0],"metal"),n.rod(t*.324,.391,.451,.092,.06,Wt,[Ht,0,0]),n.put("ring",pe,t*.324,.391,.49,.093,.093,.107);for(let e=0;e<3;e++)n.slab(t*.324,.391,.49,.016,.178,.019,pe,[0,0,e*_e/3])}n.print("vents",0,.362,.367,.299,.297),n.rod(0,.806,0,.306,.238,Pe),n.rod(0,.935,0,.327,.044,Yt),n.print("stripes",0,.746,.315,.531,.126),n.rod(0,.962,0,.236,.027,We,0,"lit"),n.cable([[-.393,.561,-.211],[-.576,.192,-.101],[-.447,.034,.656],[.709,.048,.755],[.927,.053,.211],[.623,.219,-.279],[.42,.458,-.281]],.023,1974825,24)}function kd(n){n.mark("power",[0,3.083,-.919],[.104,.138,1],14.953),n.mark("repair",[-3.713,1.118,.089],[-.114,.158,1],5.197),n.mark("console",[6.854,1.141,.184],[.181,.106,1],6.148),n.slab(0,3.161,-7.159,23.899,6.363,.421,3226439),n.open(()=>{n.slab(0,.001,-1.832,23.933,.009,5.66,5200742,0,"steel");for(let t=-11;t<=11;t++)n.slab(t*1.04,.0062,-1.832,.009,.003,5.66,Lt);for(let t of[-.36,-1.5,-2.9])n.slab(0,.0062,t,23.9,.003,.009,Lt);n.slab(0,6.231,-2.022,23.995,.239,5.808,4080717)}),n.slab(0,.01,.763,22.84,.011,.039,Me),n.slab(0,.011,.866,22.84,.011,.029,ue),M2(n);for(let t of[-1,1]){n.at(t*7.234,0,0,0,()=>S2(n)),n.slab(t*7.842,3.242,-.274,8.112,.129,2.512,Rt),n.slab(t*7.842,3.178,1.021,8.221,.224,.119,dn),Gd(n,t>0?4.211:-9.568,t>0?9.568:-4.211,3.306,.855),w2(n,10.518*t);for(let e=0;e<3;e++)n.glow(t*(4.777+e*2.755),3.074,-.084,1.896,.084,.37,kt),n.glow(t*(4.777+e*2.755),6.085,-.303,1.965,.086,.331,kt);n.slab(t*11.403,3.112,-1.195,.62,6.286,3.12,dn),n.glow(t*11.412,2.313,.397,.25,4.346,.102,kt),n.slab(t*11.387,2.65,.502,.474,.128,.218,Rt),Gd(n,t>0?8.482:-11.799,t>0?11.799:-8.482,.009,1.027);for(let e=0;e<3;e++)n.print("stripes",t*(1.873+e*3.715),-.119,1.236,2.015,.106)}n.at(-3.425,.006,-.398,-.445,()=>T2(n)),n.box(-4.601,.027,.083,.619,.051,.612,3949382),n.person(-4.559,.006,.077,"engineer",1.295,{id:10,pose:"kneel",lean:.294,head:[.29,.251],hands:[[-.163,.75,.549],[.112,.427,.503]],palm:["down","side"],hold:[null,"wrench"]}),n.person(-2.286,.006,.087,"support",-.998,{id:1,rank:1,pose:"report",head:[.445,-.342]}),Zn(n,-5.633,.013,.232,1.017,.498,.568,Me),n.print("patch",-5.708,.275,.53,.362,.174),n.person(-6.927,.008,-.009,"engineer",-2.84,{id:6,pose:"reach",hands:[[-.179,1.087,.48],[.187,1.504,.517]],head:[.039,.3]}),n.person(6.674,3.309,.233,"support",-.929,{id:5,pose:"listen",head:[-.024,.156]}),n.person(-7.702,3.309,.164,"engineer",1.331,{id:2,pose:"walk"}),n.at(.449,.006,-.38,0,()=>{n.rod(0,.083,0,.859,.157,Lt),n.put("taper",Yt,0,.488,0,.558,.74,.558,[_e,0,0]),n.rod(0,.886,0,.774,.177,Rt),n.rod(0,.982,0,.719,.041,Wt),n.rod(0,1.025,0,.417,.038,16233045,0,"lit");for(let t=0;t<6;t++)n.at(0,0,0,t*_e/3,()=>{n.put("cone",t%2?16755571:16768662,.117,1.239,.052,.112,.429,.114,[0,0,-.259],"lit"),n.glow(0,1.014,.621,.28,.031,.079,t%2?kt:We)});n.rod(0,1.291,0,.407,.56,11463674,0,"glass"),n.rod(0,1.58,0,.429,.052,qt)}),n.at(6.126,.007,-.396,0,()=>{for(let t=-1;t<2;t++)ai(n,1.076*t,.016,0,1.047,.764,.677,Yt,2);n.box(0,.823,0,3.489,.104,.971,Lt);for(let t=0;t<3;t++)He(n,["ship","reactor","scan"][t],(t-1)*1.102,1.14,.189,.95,.386,-.283),Yn(n,(t-1)*1.071,.884,.369,.844,.132,t,2);Xn(n,"POWER CONTROL",0,.618,.401,1.158,.133)}),n.person(5.326,.007,.561,"support",-2.954,{id:4,rank:1,pose:"work",hands:[[-.2,.967,.49],[.179,1.007,.524]]}),n.person(7.575,.008,.462,"engineer",-.892,{id:15,pose:"report"})}var Uu=(n=0)=>{let t=new Ui;return[[-2.86,.6],[-2.86,2.52],[-2.62,2.8],[2.36,2.8],[2.68,2.72],[3.17,1.72],[3.24,1.16],[3.02,.6]].forEach(([e,i],r)=>t[r?"lineTo":"moveTo"](e-Math.sign(e)*n,i<1?i+n:i>2.5?i-n:i)),t.closePath(),t},Xd=(n,t,e)=>new is(n,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:4,curveSegments:6}),qd=(n,t)=>{let e=Uu();return e.holes.push(new Di(Uu(.095).getPoints().reverse())),Xd(e,n,t)};De("shuttle-shell",()=>qd(2.52,.035).translate(0,0,-1.26));De("shuttle-side",()=>Xd(Uu(.02),.05,.03));De("shuttle-cut",()=>qd(.02,.004));var A2=.456;function Du(n,t){let e=t===7,i=13881024;n.form("shuttle-shell",0,0,0,i),n.slab(0,.717,0,5.44,.016,2.4,3884624,0,"carpet"),n.box(-.1,2.845,0,4.7,.05,1.8,i),n.slab(-.1,2.873,0,4.4,.012,.5,11907750);for(let r of[-2.1,-.8,.5,1.8])n.slab(r,2.8365,0,.012,.006,2.5,Lt);n.at(2.925,2.23,0,[0,0,A2],()=>{for(let r of[-.8,0,.8])n.box(.012,0,r,.05,.62,.72,Lt),n.box(.03,0,r,.03,.52,.62,1054752,0,"gloss")});for(let r of[-1,1]){n.rod(-.312,.41,r*1.674,.336,5.7,qt,[0,0,Ht],"steel");for(let o=0;o<7;o++)n.rod(-2.2+o*.62,.41,r*1.674,.3385,.012,Lt,[0,0,Ht]);n.rod(2.59,.41,r*1.674,.345,.17,Wt,[0,0,Ht]),n.rod(2.7,.41,r*1.674,.32,.06,qt,[0,0,Ht],"metal"),n.put("dome",16734766,2.72,.41,r*1.674,.286,.204,.286,[0,0,-Ht],"lit",1.7),n.box(0,.583,1.36*r,2.103,.401,.687,Rt),n.box(-.502,.425,2.004*r,4.046,.13,.03,Wt),n.slab(-.524,.45,2.021*r,3.241,.022,.012,Yt);for(let o=0;o<6;o++)n.rod(-3.17+o*.09,.41,r*1.674,.351,.045,Wt,[0,0,Ht]);n.rod(-3.32,.41,r*1.674,.27,.05,Pe,[0,0,Ht]);for(let o of[-2.015,1.743])n.box(o,.061,r*1.674,.739,.09,.38,Lt,0,"rubber"),n.rod(o,.411,r*1.674,.352,.134,Rt,[0,0,Ht],"metal"),n.box(o,.13,r*1.674,.2,.12,.2,qt,0,"metal");if(n.glow(-2.604,2.6,r*1.315,.16,.06,.04,r>0?Mi:pn,"box",0,2),e&&r>0)continue;let s=r*1.302;n.form("shuttle-side",0,0,r>0?1.23:-1.28,i),n.slab(.06,1.21,r*1.314,5.86,.1,.008,pe),n.slab(.06,1.115,r*1.314,5.9,.036,.008,Me);for(let o=0;o<4;o++)n.box(-.31+o*.636,2.27,s,.52,.3,.05,Lt),n.box(-.31+o*.636,2.27,s+r*.022,.44,.22,.02,1318182,0,"gloss");n.box(-1.736,1.642,s,1.15,1.85,.05,Lt,0,"rubber"),n.box(-1.736,2.09,s+r*.018,1.1,.88,.05,i),n.box(-1.736,1.19,s+r*.018,1.1,.88,.05,i),n.slab(-1.736,1.21,s+r*.044,1.09,.1,.006,pe),n.cable([[-1.34,1.5,s+r*.04],[-1.34,1.52,s+r*.09],[-1.34,1.74,s+r*.09],[-1.34,1.76,s+r*.04]],.013,qt,8,"metal");for(let o of[-.95,1.95,2.6])n.slab(o,1.7,s+r*.0105,.01,2.1,.004,7039586);n.print(t===7?"NCC-1701 / 7":t===1?"NCC-1701 / 1":"NCC-1701 / 2",.791,1.747,r*1.3165,2.694,.339,r>0?0:_e)}e&&(n.form("shuttle-cut",0,0,1.294,pe),n.box(.036,2.62,1.2,5.3,.17,.2,i),Xn(n,"GALILEO",.067,2.6,1.308,1.335,.158),n.lamp(0,2.44,.2,4.4,.7,kt,4.5),n.glow(0,2.47,1.137,4.724,.041,.068,kt),n.at(0,.725,0,0,()=>{n.slab(0,1.674,-1.159,5.262,.066,.056,pe);for(let r=0;r<4;r++){let s=-1.597+r*1.059;r<3?(n.box(s,1.243,-1.142,.966,.549,.126,Lt),n.box(s,1.244,-1.07,.846,.443,.014,3626342),n.slab(s,1.345,-1.057,.823,.06,.019,6521484),n.glow(s,1.398,-1.041,.744,.021,.018,9880779),n.slab(s,1.176,-1.049,.833,.041,.018,1387581)):He(n,"bay",s,1.246,-1.073,.976,.476),n.slab(s+.501,.859,-1.103,.041,1.57,.084,Rt),n.glow(s,1.851,-.064,.781,.041,.258,kt)}for(let r of[-1.316,-.247])qn(n,r,0,-.507,.243),qn(n,r,0,.612,Ht);n.person(-1.316,0,.612,"science",Ht,{id:3,pose:"sit",seat:.46,head:[.306,-.342],hands:[[-.11,.784,.279],[.108,.812,.302]],both:"slate"});for(let r of[-1,1])n.at(1.438,0,.553*r,Ht,()=>{qn(n,0,0,0),n.box(0,.398,.829,1.051,.791,.438,Yt),n.box(0,.744,.687,1.076,.106,.654,Lt),Yn(n,0,.808,.503,.898,.194,r>0?2:3),He(n,r>0?"target":"course",0,1.126,.879,.865,.454,.188),n.rod(.467,.905,.641,.037,.252,Pe),n.put("ball",pe,.467,1.046,.641,.049,.068,.049)});n.person(1.438,0,.553,"command",Ht,{id:6,pose:"sit",lean:.164,seat:.46,hands:[[-.196,.859,.475],[.216,.854,.473]],head:[.153,-.262]}),n.slab(2.448,1.591,0,.132,.395,2.255,Pe),n.slab(2.36,1.584,0,.058,.296,2.175,4346721),ai(n,-2.312,.022,-.538,.604,.762,.871,Rt,3),Zn(n,-2.316,.017,.356,.464,.39,.628,12023618),n.mark("galileo",[0,.864,.382],[.181,.142,1],7.626)}))}function Wd(n){for(let t of[-1,1])for(let e of[-1,1])n.rod(t*.578,.119,e*.241,.121,.089,Pe,[Ht,0,0]),n.rod(t*.578,.121,e*.244,.056,.098,qt,[Ht,0,0]);n.box(0,.243,0,1.474,.13,.669,Rt),n.box(0,.283,0,1.458,.048,.687,Me);for(let t of[-1,1])n.bar([.667,.266,t*.268],[.822,1.065,t*.268],.023,qt);n.bar([.822,1.065,-.268],[.822,1.065,.268],.038,Wt),Zn(n,-.242,.32,0,.745,.465,.55,Yt),Zn(n,.349,.32,0,.393,.284,.495,pn),n.print("stripes",-.081,.235,.342,.73,.068)}function E2(n){n.slab(3.118,3.286,-6.832,31.813,6.502,.163,Rt);for(let t=0;t<8;t++){let e=-10.529+3.812*t;n.box(e,1.376,-6.667,3.734,2.616,.159,Wt),t%3===0?mo(n,e,.021,-6.506,"FLIGHT DECK",dn,1.713):(n.print("vents",e,1.328,-6.559,3.096,1.947),n.slab(e,1.421,-6.529,3.273,.173,.049,pe),n.print("stripes",e,.371,-6.515,3.079,.114)),n.box(e,4.194,-6.539,3.738,2.634,.226,Yt),n.box(e,4.48,-6.396,3.343,1.364,.19,Lt);for(let i=-1;i<=1;i++)n.box(e+1.093*i,4.49,-6.277,1.054,1.154,.104,3166566),n.glow(e+1.093*i,4.903,-6.219,.869,.084,.026,We),n.slab(e+1.093*i,4.246,-6.209,.732,.32,.062,2372929),n.print(i===0?"bay":"patch",e+1.093*i,4.243,-6.165,.662,.238);n.glow(e,5.716,-5.746,2.574,.136,.551,kt),n.box(e,3.226,-5.855,3.806,.142,1.742,Rt),n.box(e,3.176,-4.947,3.813,.24,.13,dn),n.slab(e-1.855,2.962,-6.224,.161,5.916,.901,ue),n.bar([e-1.896,4.263,-4.997],[e+1.915,4.263,-4.997],.031,pe);for(let i=-1;i<=1;i++)n.rod(e+i*1.332,3.763,-4.997,.032,1.011,qt)}n.person(1.909,3.298,-5.476,"support",.819,{id:14,pose:"walk"}),n.person(4.576,3.298,-5.375,"command",-.124,{id:1,pose:"listen"})}function Yd(n){n.mark("loading",[7.525,1.071,.722],[.214,.152,1],6.479),n.mark("service",[-7.028,-5.334,.459],[.103,.125,1],10.7),E2(n);for(let t=0;t<28;t++){let e=t*_e/14;n.at(0,.269,0,e,()=>{n.slab(0,0,4.801,.536,.009,.122,Me),t%7||n.glow(0,.012,4.432,.386,.023,.066,kt)})}n.print("stripes",0,.271,3.69,5.46,.23,[-Ht,0,0]),n.at(0,.266,0,0,()=>Du(n,7)),n.at(14,.002,-2.23,0,()=>Du(n,1)),n.slab(-5.801,-6.774,1.012,13.341,.128,5.045,Rt),n.slab(-5.813,-6.78,3.556,13.33,.16,.075,pe);for(let t=0;t<4;t++)n.print("stripes",-10.65+t*3.214,-6.779,3.599,2.276,.106);n.at(-8,-6.709,0,0,()=>Du(n,2)),n.at(7.739,0,.807,-.177,()=>Wd(n)),n.person(6.142,0,.553,"support",1.089,{id:2,pose:"carry",both:"crate",head:[.134,-.083]}),n.person(9.014,0,.781,"engineer",-1.037,{id:3,pose:"report",head:[.427,-.08]}),n.person(10.894,0,-.255,"support",.837,{id:5,pose:"listen"});for(let t=0;t<4;t++){let e=-11.366+t*1.158;Zn(n,e,.011,-2.282,1.103,.713,.897,t%2?Rt:Me),t<2&&Zn(n,e,.743,-2.282,1.102,.619,.872,Yt)}n.person(-8.895,0,-1.32,"engineer",.981,{id:0,pose:"walk"});for(let t of[6.027,9.975,15.887,18.226])n.slab(t,.01,3.647,.346,.019,.341,Wt),n.put("cone",pn,t,.27,3.647,.134,.516,.134),n.put("taper",ue,t,.268,3.647,.082,.077,.082,[_e,0,0]);for(let t of[-11,-8,9.5,13.5,17.5])n.slab(t,.003,0,.053,.006,8.136,Yt),n.print("stripes",t,.008,3.984,2.305,.187,[-Ht,0,0]);n.at(-3.539,-6.709,.151,-.28,()=>Wd(n)),n.person(-4.429,-6.709,1.286,"engineer",-1.913,{id:9,pose:"reach",hold:[null,"wrench"]}),n.person(-7.945,-6.709,2.653,"support",.822,{id:6,pose:"walk"})}function C2(n){n.at(-1.34,0,0,-Ht,()=>{n.box(0,.067,.881,2.83,.134,.64,Lt),n.box(0,.411,.91,2.68,.651,.51,Yt),n.box(0,.413,.628,2.479,.477,.057,Rt);for(let t of[-1,1])n.box(t*1.415,.406,.837,.151,.745,.883,ue),n.slab(t*1.493,.409,.876,.009,.493,.455,Wt),n.print("vents",t*1.5,.409,.876,.42,.453,t*Ht);n.at(0,.804,.816,[-.16,0,0],()=>{n.box(0,-.082,0,2.996,.159,1.026,ue),n.box(0,-.005,0,2.962,.042,1,Lt);for(let t of[-1,1]){let e=.692*t;Yn(n,e,.027,-.292,.925,.212,t>0?1:4),n.slab(e,.028,.089,1.08,.032,.466,Pe),n.print(t>0?"course":"target",e,.047,.091,.717,.423,[-Ht,_e,0,"YXZ"]);for(let i of[-1,1]){for(let r=0;r<3;r++)n.rod(e+i*.451,.068,-.044+r*.133,.037,.061,qt,0,"metal"),n.rod(e+i*.451,.105,-.044+r*.133,.028,.015,Wt);for(let r=0;r<4;r++)n.glow(e+i*.561,.032,-.34+r*.097,.052,.031,.062,r===1?16738885:kt,"box")}n.box(e,.143,.39,.87,.231,.156,Pe,[-.43,0,0]),n.print(t>0?"02  /  NAVIGATION":"01  /  HELM",e,.153,.297,.743,.088,[.43,_e,0,"YXZ"])}for(let t=0;t<3;t++)n.slab((t-1)*.052,.033,.02,.035,.031,.431,Rt),n.box((t-1)*.052,.067,-.057+t*.059,.048,.047,.099,t===1?pe:ue);n.box(0,.176,.439,.293,.376,.233,Yt),n.put("dome",10431524,0,.376,.436,.108,.08,.108),n.put("ring",Me,0,.371,.436,.106,.106,.073,[Ht,0,0])});for(let t of[-1,1]){let e=.692*t;qn(n,e,0,0),n.person(e,0,0,t>0?"command":"support",0,{id:t>0?5:2,rank:1,pose:"sit",seat:.46,lean:t>0?.145:.085,hands:[[-.211,.787,.472],[.213,.792,t>0?.455:.498]],feet:[[-.114,0,.375],[.123,0,.395]],curl:[.1,.16],head:t>0?[.08,.25,.038]:[.25,-.15]})}})}function R2(n){let t=["sky","course","signal","ship","reactor","target","scan"],e=["bay","scan","target","course","lock","ship","signal"];for(let i=0;i<7;i++){let r=_e+(i+.5)*_e/8,s=5.074;n.at(Math.cos(r)*s,-.15,Math.sin(r)*s,-r-Ht,()=>{n.slab(0,.5,-.064,2.062,1,.4,4343635),n.box(0,.742,.29,1.861,.154,.77,Yt),n.box(0,.813,.272,1.856,.081,.831,Lt),n.slab(0,1.42,-.108,2.016,1.267,.25,1645863),n.box(0,1.996,-.078,2.074,.11,.33,Yt),n.glow(0,1.928,.086,1.862,.03,.024,kt,"slab",0,4),n.lamp(0,1.905,.1,1.86,.1,kt,7,[0,-1,.42]),n.box(0,2.112,-.044,2.036,.165,.33,4342607),n.slab(0,2.206,-.057,2.05,.045,.326,pe),He(n,t[i],-.086,1.573,.026,1.471,.533,.068);for(let o=0;o<6;o++)n.glow(.803,1.356+o*.083,.036,.145,.044,.041,(i+o)%4===0?16217940:o%2?We:kt);n.print(e[i],-.457,1.036,.034,.721,.298),n.print("piano",.413,1.044,.034,.708,.279);for(let o=0;o<3;o++)n.print("patch",(o-1)*.546,.857,.256,.479,.284,[-Ht,0,0]),Yn(n,(o-1)*.546,.865,.529,.489,.155,(i+o)%4,2);if(n.box(-.979,1.334,.042,.045,1.194,.137,Rt),(i===2||i===5)&&(qn(n,0,0,1.111,_e),n.person(0,0,1.111,i===2?"science":"support",_e,{id:i===2?4:3,pose:"sit",seat:.46,lean:.12,head:i===2?[-.235,.35]:[.045,.15],hands:[[-.193,.898,.472],[.183,.912,.451]],earpiece:i===5})),i===1||i===6){for(let o of[-1,1])n.box(o*.107,1.121,.176,.189,.216,.299,Pe,[-.28,0,0]),n.rod(o*.107,1.166,.348,.071,.095,Rt,[Ht-.28,0,0]),n.rod(o*.107,1.187,.393,.06,.039,Pe,[Ht-.28,0,0]);Xn(n,i===1?"SCIENCE":"COMMUNICATIONS",0,.635,.163,.89,.126)}})}for(let[i,r]of[[3.49,4.188],[4.47,4.956],[5.244,5.96]]){let s=(a,l,c=3.388)=>[c*Math.cos(a),l,c*Math.sin(a)],o=(a,l)=>Array.from({length:a+1},(c,h)=>s(i+(r-i)*h/a,l));n.cable(o(8,.771),.046,pe,10,"paint"),n.cable(o(8,.4),.014,qt,10,"metal");for(let a of[i,r])n.put("ball",pe,...s(a,.771),.046,.046,.046);for(let a=0;a<=3;a++){let l=i+(r-i)*(.08+a*.28);n.bar(s(l,0),s(l,.745),.022,qt,"rod","metal"),n.bar(s(l,0),s(l,.018),.062,Rt),n.bar(s(l,.018),s(l,.05),.034,Lt),n.bar(s(l,.72),s(l,.748),.034,Lt)}}}function Zd(n){n.mark("helm",[-1.128,1.055,.037],[-.252,.21,1],5.16),n.mark("watch",[.593,1.04,-.071],[-.5,.14,1],4.284),n.mark("comms",[2.336,1.001,-.416],[.052,.105,1],4.045),n.open(()=>{n.rod(0,-.253,0,5.96,.204,4409685),n.rod(0,-.181,0,5.872,.064,5068132,0,"carpet"),n.rod(0,-.1,0,3.851,.16,3357768),n.rod(0,-.011,0,3.86,.022,qt,0,"metal"),n.rod(0,-.004,0,3.8,.012,5661296,0,"carpet")});for(let t=0;t<40;t++)n.at(0,0,0,t*_e/20,()=>n.slab(0,-.1,3.852,.006,.13,.004,Pe));n.lamp(.3,3.9,-.5,6,4.6,16773340,1.5),n.lamp(-2.2,3.2,2.6,4,1.2,16770764,2.6,[.25,-.62,-.75]),n.lamp(3.4,2.9,2.2,3,1.2,14214911,2.2,[-.3,-.6,-.8]),R2(n),C2(n),qn(n,.41,.002,0,-1.345,!0),n.person(.41,.002,0,"command",-1.345,{id:12,pose:"sit",seat:.5,rank:2,lean:-.045,head:[-.042,.294,-.044],hands:[[-.305,.768,.196],[.312,.771,.132]],feet:[[-.146,0,.47],[.156,0,.413]]}),n.person(1.66,.003,-.62,"science",-.92,{id:9,pose:"report",rank:1}),n.person(2.5,0,-1.12,"support",-.72,{id:13,pose:"listen",rank:1,head:[.08,-.08,-.05]}),n.person(.284,0,-2.698,"science",-.604,{id:8,pose:"rest",head:[.1,.155]})}function Ea(n,t,e,i,r){n.box(t,e+.034,i,r*.103+.073,.068,.161,Wt);for(let s=0;s<r;s++){let o=t+(s-(r-1)/2)*.103,a=[.207,.155,.251][s%3];n.rod(o,e+.062+a/2,i,.037,a,12771298,0,"glass"),n.rod(o,e+.067+a*.29,i,.032,a*.58,[4629672,pn,8695384,5868731][s%4]),n.rod(o,e+.066+a,i,.038,.025,qt,0,"metal")}n.box(t,e+.117,i+.065,r*.103+.014,.031,.017,Rt)}function Kd(n,t,e){n.box(-.89,.05,-1.34,1.814,.1,.751,Wt),n.box(-.89,.419,-1.34,1.717,.68,.658,8556184),n.slab(-.89,.462,-1.001,1.605,.519,.044,Yt),n.slab(-.89,.524,-.973,1.497,.217,.038,Lt),n.print("ecg",-.928,.524,-.952,.777,.186);for(let i=0;i<4;i++)for(let r of[-1,1])n.glow(-.89+.557*r,.454+i*.044,-.952,.16-i*.022,.018,.018,[We,pn,Mi,kt][i]);n.box(-.89,.81,-1.34,2.296,.13,1.013,ue,0,"ceramic"),n.slab(-.89,.8,-1.34,2.31,.022,1.027,qt,0,"metal"),n.pad(-.89,.912,-1.34,2.2,.092,.92,4879240),Uc(n,-1.7,1,-1.34,.42,.13,.66,0),e&&(n.at(.053,1.062,-1.34,[-Ht,0,Ht],()=>{n.person(0,0,0,"support",0,{id:2,hip:.918,head:[-.12,-.18],hands:[[-.118,.995,.155],[.129,1.021,.151]],feet:[[-.103,0,.013],[.11,0,.012]],toes:[-.175,-.18]})}),n.form("sheet",-.86,.95,-1.34,8366264,0,"cloth"),n.pad(-.83,1.246,-1.34,.12,.03,.42,15328728,[0,0,.05],"cloth"),n.person(-1.116,0,-2.003,"medic",-.18,{id:11,pose:"scan",lean:.145,head:[.468,-.086],hands:[[-.21,1.137,.287],[.17,1.392,.534]]})),n.box(-1.288,1.969,-2.87,2.458,1.188,.149,3949389);for(let i of[-1,1])for(let r of[-1,1])n.rod(-1.288+i*1.18,1.969+r*.55,-2.794,.012,.006,qt,[Ht,0,0]);He(n,"bio",-1.724,2.014,-2.767,1.252,.887),He(n,"ecg",-.53,2.207,-2.767,.737,.452),n.print("patch",-.536,1.69,-2.791,.786,.299),n.box(-1.29,2.628,-2.721,2.565,.092,.421,ue),n.glow(-1.29,2.565,-2.552,2.143,.038,.103,kt,"slab",0,5),n.lamp(-.9,2.7,-1.2,1.7,.5,16054527,5),ai(n,.456,.061,-2.51,.862,1.041,.646,ue,4),n.box(.456,1.128,-2.51,.916,.071,.704,Wt),Ea(n,.436,1.167,-2.457,6),n.box(.479,1.983,-2.742,.845,.796,.316,Yt),Xn(n,"MEDICAL STORES",.476,2.239,-2.56,.726,.125);for(let i=0;i<2;i++)n.slab(.476,1.747+i*.205,-2.563,.654,.131,.041,i?5339535:Wt);n.at(.706,0,-.866,-.192,()=>{for(let i of[-1,1])for(let r of[-1,1])n.rod(i*.21,.535,r*.147,.017,.92,qt,0,"metal"),n.rod(i*.21,.052,r*.147,.052,.041,Wt,[Ht,0,0]);for(let i=0;i<3;i++)n.box(0,.183+i*.404,0,.527,.048,.375,i?Yt:Rt);n.box(0,.726,0,.422,.24,.301,ue),n.slab(0,.734,.153,.162,.05,.016,pe),n.slab(0,.734,.154,.052,.159,.016,pe),Ea(n,-.081,1.02,.018,2);for(let i=0;i<2;i++)n.rod(.121,1.074,i*.125-.052,.031,.117,qt,0,"metal")})}function $d(n,t,e){n.box(-.748,.076,-1.58,3.621,.152,2.584,Rt),n.slab(-.748,.115,-.275,3.49,.064,.04,dn),n.box(-.748,.039,-.156,3.49,.078,.197,Yt),n.slab(-.748,1.488,-2.793,3.669,2.678,.198,9852214),n.print("grid",-.748,1.477,-2.686,3.586,2.557);for(let r=-3;r<=3;r++){let s=-.748+r*.571;n.rod(s,1.477,-2.657,.042,2.54,Me,0,"metal"),n.glow(s,1.5,-2.614,.016,2.31,.014,kt)}n.box(-.748,2.796,-1.563,3.588,.152,2.615,Lt);for(let r=0;r<2;r++)for(let s=0;s<3;s++){let o=-.748+(s-1)*1.052+(r?-.098:.103),a=-.972-r*1.097;for(let[l,c,h,u]of[[.173,.474,.045,Wt],[.207,.445,.043,Me],[.237,.388,.019,gs],[.248,.345,.012,14739411],[2.701,.467,.052,Me],[2.649,.413,.064,Yt]])n.rod(o,l,a,c,h,u);n.rod(o,2.606,a,.355,.025,kt,0,"lit"),n.rod(o,.257,a,.282,.009,We,0,"lit");for(let l=0;l<8;l++)n.at(o,.232,a,l*_e/4,()=>n.glow(0,0,.423,.038,.012,.026,kt))}e&&(n.person(-.748+.103,.262,-.972,"command",.307,{id:14,rank:1,pose:"rest",head:[.06,.245]}),n.person(-.748-1.15,.262,-2.069,"science",.237,{id:7,pose:"report",rank:1}),Zn(n,-.748+.97,.263,-2.069,.542,.39,.442,Yt)),n.at(1.772,0,-.834,-.415,()=>{n.box(0,.058,0,1.046,.116,.564,Wt),n.box(0,.479,0,.963,.798,.499,Yt),n.box(0,.49,.25,.816,.61,.035,3753552),n.print("vents",0,.551,.273,.624,.243),n.at(0,.986,0,[-.168,0,0],()=>{n.box(0,-.058,0,1.227,.144,.733,Lt),Yn(n,-.229,.023,-.173,.514,.213),He(n,"lock",-.206,.116,.173,.508,.211,-.4);for(let r=0;r<3;r++){let s=.153+.131*r;n.slab(s,.026,-.048,.086,.012,.458,Rt),n.slab(s,.036,-.048,.038,.014,.436,Pe),n.box(s,.077,-.07+.047*r,.109,.089,.06,pe),n.glow(s,.022,.266,.083,.024,.042,kt)}})}),e&&n.person(2.031,0,-1.497,"support",-.414,{id:6,pose:"work",hands:[[-.127,1.004,.434],[.224,1.07,.484]],head:[.09,-.53]})}function Fr(n,t,e,i,r=1,s=1){n.at(t,e,i,r*.71,()=>{n.put("cup",9655614,0,0,0,.126,.214,.126),n.rod(0,.199,0,.11,.017,4469030);for(let o=0;o<9;o++)n.put("leaf",[6660190,4417870,6919251,4949876][o%4],0,.211,0,.16,.32+o%3*.144,.32,[.065*(o%6),2.39*o,0,"YXZ"])},s)}function Jd(n,t,e,i=!1){for(let r=0;r<4;r++)ai(n,-2.221+r*.879,0,-1.451,.869,.896,.796,r%2?Yt:Rt,r%2?3:2);n.box(-.903,.928,-1.451,3.596,.084,.913,Lt),n.slab(-.899,.883,-.975,3.376,.036,.024,pn),n.slab(-.9,1.63,-2.899,3.566,1.797,.127,Wt);for(let r=0;r<3;r++){let s=-2.127+1.227*r;if(r===0||i)for(let o=0;o<2;o++){let a=1.058+o*.715;if(n.box(s,a,-2.573,1.155,.057,.551,Rt),i)for(let l=-1;l<=1;l++)Fr(n,s+l*.337,a+.034,-2.551,t+r+l,.491+(r+l+1)%3*.052);else Ea(n,s,a+.031,-2.426,8);n.glow(s,a+.59,-2.566,1.027,.041,.328,i?16764901:kt)}else He(n,r===1?"scan":"saturn",s,1.973,-2.736,1.056,.669),n.print("patch",s,1.334,-2.805,1.014,.33)}if(n.box(-.901,2.584,-2.59,3.585,.148,.603,Yt),n.glow(-.921,2.5,-2.303,3.238,.041,.073,We),i){for(let r=0;r<4;r++)Fr(n,-2.329+r*.551,.976,-1.431,r,.735+r*.167);n.box(.342,.99,-1.417,.762,.039,.606,Rt),Ea(n,.288,1.014,-1.378,4)}else{Ea(n,-2.15,.975,-1.296,6),n.box(-1.33,1.006,-1.414,.515,.07,.394,Yt),n.rod(-1.367,1.219,-1.572,.06,.413,Rt),n.box(-1.328,1.401,-1.438,.193,.164,.36,ue),n.rod(-1.331,1.252,-1.339,.056,.245,Lt);for(let r of[-1,1])n.rod(-1.337+r*.048,1.543,-1.312,.031,.253,Wt,[.73,0,0]);n.glow(-1.349,1.064,-1.316,.164,.014,.134,We),He(n,"scan",.361,1.288,-1.776,.706,.384,-.15),n.slab(.361,1.06,-1.782,.132,.186,.121,Rt),Yn(n,.377,.99,-1.356,.671,.219,2),n.at(-.427,.978,-1.563,.3,()=>{n.rod(0,.021,0,.237,.047,Rt),n.rod(0,.319,0,.216,.547,9100022,0,"glass");for(let r=0;r<5;r++)n.put("cone",r%2?9097175:12221118,-.095+.046*r,.16+r%3*.057,0,.061,.272+r%3*.069,.061,[.05,.4*r,.316-.16*r]);n.rod(0,.61,0,.228,.034,Yt)})}e&&n.person(i?.376:-.736,0,-.59,i?"medic":"science",i?-1.092:-1.27,{id:i?15:1,head:[.246,-.068],hands:[[-.188,1.031,.281],[.096,1.28,.314]],hold:[null,"flask"],rank:1})}function I2(n,t,e,i){n.rod(t,e+.028,i,.117,.056,5587769),n.rod(t,e+.159,i,.021,.277,Me,0,"metal"),n.put("taper",16766609,t,e+.331,i,.154,.212,.154,[_e,0,0],"lit"),n.rod(t,e+.446,i,.096,.018,bi)}function Fu(n,t,e,i,r){let s=[dn,3438728,Me,Yt,6244411];for(let o=0;o<r;o++){let a=.227+o*7%4*.018;n.box(t+.046*o,e+a/2,i,.043,a,.178,s[o%5]),n.slab(t+.046*o,e+a-.052,i+.092,.034,.017,.008,15126953)}}function jd(n,t,e){let i=[4561333,11628613,5278333,11489865][t%4];ai(n,-1.243,.064,-1.966,2.36,.401,.947,bi,2),n.pad(-1.242,.557,-1.951,2.36,.19,1.1,15261901,0,"cloth"),Lu(n,"blanket",-.96,.676,-1.93,1.76,1.06,.2,i),Lu(n,"fold",-1.76,.688,-1.932,.24,1.07,.16,15130834),Uc(n,-2.1,.728,-1.952,.5,.2,.8,[0,.05,-.12]),n.box(-2.457,.642,-1.974,.1,1.217,1.181,bi),n.slab(-1.226,1.556,-2.878,2.552,1.953,.144,7619638),n.box(-1.226,1.647,-2.766,2.158,1.026,.106,ue),n.print(t%2?"sky":"saturn",-1.226,1.647,-2.707,2.036,.914),n.slab(-1.226,2.463,-2.701,2.43,.064,.375,Yt),n.glow(-1.226,2.422,-2.561,1.951,.041,.107,kt),n.box(-1.214,1.034,-2.683,2.422,.044,.327,bi),Fu(n,-.693,1.059,-2.684,9),ai(n,.421,.049,-2.279,.776,.667,.637,ue,2),n.slab(.421,.74,-2.279,.841,.049,.682,Wt),I2(n,.314,.768,-2.288),ps(n,.675,.768,-2.061,i),n.slab(.438,1.743,-2.706,.842,.064,.529,bi),Fr(n,.273,1.777,-2.672,t,.814),Fu(n,.544,1.78,-2.691,5),n.box(-.628,.006,-.72,3.2,.012,1.15,[3099223,5978667,3297354,4993336][t%4],0,"carpet"),qn(n,.456,.006,-.783,-.984),e&&n.person(.456,.006,-.783,"science",-.984,{id:t%2?3:8,pose:"sit",seat:.46,lean:.088,head:[.488,.02],smile:.21,hands:[[-.128,.851,.281],[.128,.846,.287]],palm:["side","side"],both:"book"}),n.rod(-.378,.202,-.641,.068,.395,Rt),n.rod(-.378,.025,-.641,.225,.05,Lt),n.rod(-.378,.435,-.641,.344,.079,bi),ps(n,-.436,.477,-.665,ue,.34),e||Au(n,-.515,.725,-1.949,dn,.272)}function P2(n,t,e,i){n.at(t,e,i,-.375,()=>{n.rod(0,.017,0,.189,.034,Rt),n.rod(0,.212,0,.011,.402,Me,0,"metal");for(let r=0;r<3;r++){let s=(r-1)*.097,o=.083+r*.146,a=(r-1)*.084;n.box(s,o,a,.293,.012,.293,12242388),n.print("chess",s,o+.007,a,.282,.282,[-Ht,0,0]);for(let l=0;l<4;l++)for(let c=0;c<4;c++){if((l*7+c*3+r*2)%5>=2)continue;let h=s+(l-1.5)*.07,u=a+(c-1.5)*.07,f=(l+c+r)%2===0?2238003:14859893;n.rod(h,o+.014,u,.022,.014,f),n.put("taper",f,h,o+.037,u,.012,.039,.012),n.put("dot",f,h,o+.065,u,.015,.017,.015)}if(r!==1){let l=r?1:-1;n.rod(s+l*.181,o+.025,a,.006,.093,Me),n.slab(s+l*.181,o+.074,a,.12,.009,.12,7838891),n.rod(s+l*.181,o+.104,a,.016,.052,l>0?Pe:ue)}}})}function L2(n){n.box(-1.986,1.192,-2.709,1.199,2.384,.491,Yt),n.slab(-1.986,1.672,-2.451,.992,1.074,.029,Lt),n.print("piano",-1.988,1.982,-2.432,.859,.259);for(let t of[-1,1])n.slab(-1.986+t*.224,1.492,-2.429,.404,.466,.031,3688271),n.glow(-1.986+t*.224,1.704,-2.397,.336,.025,.044,kt),n.box(-1.986+t*.224,1.31,-2.347,.396,.049,.274,Rt);ps(n,-1.807,1.341,-2.311,ue),n.box(-1.987,1.092,-2.344,1.243,.065,.412,Wt),n.print("vents",-1.986,.461,-2.457,.842,.361)}function Qd(n,t,e,i=!1){i?(L2(n),He(n,"sky",-.152,1.852,-2.834,2.008,1.129),n.box(-.144,1.106,-2.675,2.19,.058,.398,bi),Fr(n,.713,1.14,-2.603,t,.538),Fu(n,-1.09,1.138,-2.622,8)):(n.slab(-.873,1.753,-2.872,3.498,1.671,.144,Rt),He(n,"saturn",-1.288,1.786,-2.766,2.423,1.257),He(n,"course",.433,2.108,-2.759,.778,.604),He(n,"signal",.433,1.408,-2.759,.778,.552),n.slab(-.873,.848,-2.715,3.452,.111,.382,ue));let r=-.73,s=-1.226;n.at(r,0,s,0,()=>{if(n.rod(0,.038,0,.362,.075,Wt),n.put("taper",Yt,0,.41,0,.122,.741,.122,[_e,0,0]),n.box(0,.759,0,1.472,.105,.873,Lt),n.put("rod",bi,0,.809,0,.97,.064,.631),n.put("rod",i?ue:7374992,0,.845,0,.963,.017,.62),i)P2(n,0,.86,0),ps(n,.54,.861,.188,dn,-.61),ps(n,-.55,.861,-.283,4285049,2.75);else{for(let o of[-1,1])n.at(o*.328,.86,0,o*Ht,()=>{n.box(0,.024,0,.542,.047,.318,Pe),He(n,o>0?"course":"ship",0,.182,-.021,.468,.244,-.298),n.print("piano",0,.051,.1,.437,.097,[-Ht,0,0])}),n.box(o*.64,.891,o*.22,.273,.062,.158,dn),n.glow(o*.64,.926,o*.22,.152,.012,.094,kt);n.rod(0,.93,-.35,.059,.144,qt),n.rod(0,1.022,-.35,.034,.066,Pe)}});for(let o of[-1,1]){let a=r+o*1.277,l=-o*Ht+o*.082;qn(n,a,0,s,l),e&&n.person(a,0,s,o<0?"science":"command",l,{id:i?o>0?0:13:o>0?14:3,pose:"sit",lean:o<0?.08:.19,rank:o<0?0:1,seat:.46,head:[i?.134:.02,o*.094],smile:.21,hands:o<0?[[-.204,.91,.445],[.202,.909,.412]]:[[-.198,.918,.477],[.151,1.136,.46]],palm:o>0?["down","up"]:["down","down"],curl:[.18,.24]})}}var D2={briefing:"BRIEFING ROOM",sickbay:"SICKBAY",quarters:"CREW QUARTERS",transporter:"TRANSPORTER",chess:"RECREATION",lab:"LABORATORY",grow:"HYDROPONICS",support:"LIFE SUPPORT",systems:"DATA PROCESSING",stores:"CARGO  02",aux:"AUXILIARY"},U2=["briefing","sickbay","lab","chess","quarters","transporter","grow","systems","support","stores"],tp=["quarters","systems","quarters","lab","support","stores","quarters","aux","systems","quarters","grow","systems"],ep=["systems","support","stores","aux","systems","stores","quarters","support","lab","aux","support"];function np(n,t,e,i,r){let s=e*11+i+(r?29:0),o=e===4&&!r,a=o?U2[i]:tp[(e*5+i+(r?7:0))%tp.length];e===5&&i===0&&r&&(a="transporter"),e===6&&i===1&&r&&(a="briefing"),e===3&&i===3&&r&&(a="chess"),e===7&&(a=r?"aux":"systems"),ip(n,t,a,s,o||s%3===1,o)}function Nu(n,t,e){let i=(t+4)*13+e,r=ep[(e+(t+4)*4)%ep.length];t===-2&&e===4&&(r="sickbay"),t===3&&e===7&&(r="transporter"),ip(n,6,r,i,i%4===0,!1)}function F2(n,t,e){for(let i=0;i<3;i++){let r=-2.07+i*1.131;n.rod(r,1.316,-1.877,.435,2.441,3630448);for(let[s,o,a]of[[.094,.485,Wt],[.255,.46,Me],[.483,.45,Rt],[1.172,.456,Wt],[1.865,.46,Me],[2.133,.445,Rt],[2.477,.47,Wt]])n.rod(r,s,-1.877,o,.109,a);n.rod(r,2.706,-1.877,.22,.389,Rt);for(let s of[.381,2.289])n.rod(r,s,-1.877,.454,.053,i===1?kt:We,0,"lit");n.box(r,1.391,-1.452,.556,.691,.122,Lt),n.print(i===0?"target":i===1?"reactor":"scan",r,1.512,-1.384,.423,.279),n.print("piano",r,1.21,-1.384,.423,.155);for(let s of[-1,1])n.rod(r+s*.325,1.159,-1.536,.045,1.28,Rt,0,"metal")}e&&n.person(-.526,0,-.718,"engineer",-2.377,{pose:"work",hands:[[-.234,1.139,.408],[.092,1.21,.417]],head:[.2,-.117]})}function N2(n,t,e,i){let r=i?["ship","reactor","target"]:t%2?["course","signal","scan"]:["sky","ship","bay"];Vd(n,-.846,0,-2.316,3.331,r,i?Rt:Yt);for(let s=0;s<3;s++){let o=-1.952+s*1.102;n.slab(o,2.284,-2.852,1.038,.634,.168,Lt),n.print(r[(s+1)%3],o,2.285,-2.761,.956,.54)}for(let s of[-1,1]){let o=-.848+s*.773;qn(n,o,0,-1.214,_e-s*.248),e&&s===-1&&n.person(o,0,-1.214,i?"support":"science",_e-s*.249,{pose:"sit",seat:.46,lean:.166,head:[-.146,-.19],hands:[[-.14,.898,.454],[.18,.906,.485]]})}e&&t%2===0&&n.person(1.13,0,-.706,i?"support":"command",-1.244,{pose:"report",rank:1})}function O2(n,t,e){for(let i=0;i<3;i++){let r=-2.032+i*1.158;for(let s of[-1,1])n.slab(r+s*.554,1.272,-2.49,.052,2.534,.869,Rt);for(let s=0;s<3;s++)n.slab(r,.127+.802*s,-2.49,1.12,.114,.853,Wt),(s+t+i)%7!==1&&Zn(n,r,.193+.802*s,-2.401,.913,.566,.654,[Me,Yt,Rt,gs][(s+t+i)%4])}for(let i=0;i<2;i++)Zn(n,-1.638,.017+i*.536,-1.056,.854,.522,.669,i?Yt:pn);n.print("stripes",-.871,.004,-.229,3.588,.122,[-Ht,0,0]),e&&n.person(.255,0,-.867,"support",1.027,{pose:"carry",both:"crate"})}var B2={briefing:["carpet",4938342,7177983],sickbay:["ceramic",7175044,6272255],quarters:["carpet",6113872,12153599],transporter:["carpet",4410712,9271551],chess:["carpet",5070684,16747597],lab:["ceramic",6583676,5234848],grow:["ceramic",6124134,16748496],support:["steel",5990514,4182976],systems:["carpet",4608095,5938687],stores:["steel",6450290,16757864],aux:["steel",5792880,7310591]};function ip(n,t,e,i,r,s){let a=t/2-.991,l=i%2?9149090:8688797,[c,h,u]=B2[e],f=c==="steel";if(n.open(()=>{n.slab(0,.017,-1.52,t,.034,3.044,Wt),n.slab(0,.02,-1.536,t-.138,.037,2.976,h,0,c)}),f)for(let d=1;d<6;d++)n.slab(-t/2+d*t/6,.0385,-1.536,.008,.003,2.9,Lt);if(c==="ceramic")for(let d=1;d<10;d++)n.slab(-t/2+d*t/10,.0385,-1.536,.003,.0014,2.9,Wt);n.slab(0,2.945/2,-3.11,t,2.945,.202,l,0,"wall"),n.slab(-t/2,2.945/2,-1.511,.161,2.945,3.204,ue,0,"wall"),n.box(-t/2,2.945/2,.066,.212,2.945,.163,pe),n.at(0,.039,0,0,()=>{s&&n.mark(e,[0,1.42,-1.454],[e==="sickbay"||e==="briefing"||e==="lab"?.061:-.091,.115,1],Math.min(t+.13,6.44)),zd(n,0,1.462,-3,t-.106,2.914,l),n.lamp(-t/2+.7,.1,-2.72,.7,.16,u,5.5,[.55,1,-.25]),n.slab(0,2.78,-2.853,t-.124,.27,.279,Wt),n.box(0,2.652,-2.7,t-.124,.03,.04,i%3?pe:Me),[[2.56,-2.86,.036,i%3?9071182:gs],[2.575,-2.765,.022,qt]].forEach(([d,g,_,m])=>n.rod(0,d,g,_,t-.18,m,[0,0,Ht],m===qt?"metal":"matte"));for(let d=0;d<4;d++){let g=-t/2+.5+d*(t-1)/3;n.slab(g,2.6,-2.82,.03,.11,.2,Rt),n.rod(g+.34,2.56,-2.86,.045,.05,Rt,[0,0,Ht])}n.box(0,.075,-2.94,t-.076,.15,.05,Wt),n.slab(0,.153,-2.938,t-.076,.008,.052,qt,0,"metal"),n.slab(-t/2+.118,1.474,-1.538,.061,2.918,3.014,Yt,0,"wall"),n.box(-t/2+.17,.075,-1.498,.05,.15,2.974,Wt);for(let d of[-1.1,-2.1])n.slab(-t/2+.15,1.45,d,.006,2.6,.009,Lt);if(n.box(-t/2+.172,2.656,-1.521,.05,.06,2.946,i%3?pe:Me),n.box(-t/2+.163,1.421,-.477,.077,2.85,.2,Lt),n.glow(-t/2+.202,1.427,-.473,.018,1.689,.05,kt),n.open(()=>{n.slab(0,2.864,-.834,t-.136,.109,.528,Rt),n.glow(0,2.799,-.766,t*.699,.043,.244,i%4?kt:14283263,"slab",0,6.2);for(let d=-2;d<=2;d++)n.slab(d*t*.14,2.774,-.766,.012,.03,.262,qt);n.slab(0,2.92,-1.549,t,.034,3.061,7502214)}),n.box(0,.012,-.132,t-.205,.016,.042,qt,0,"metal"),n.glow(a,.011,-.319,1.233,.009,.02,i%3?kt:We),mo(n,a,0,-2.931,D2[e],i%3?10498344:2908774,1.175),t>6.78){let d=(t-5.979)/2;for(let g of[-1,1]){let _=g>0?1.193+d/2:-2.853-d/2;ai(n,_,0,-2.525,d-.105,2.504,.745,Rt,4),n.print("vents",_,2.253,-2.118,d-.184,.254)}}switch(e){case"briefing":case"chess":Qd(n,i,r,e==="chess");break;case"quarters":jd(n,i,r);break;case"lab":case"grow":Jd(n,i,r,e==="grow");break;case"sickbay":Kd(n,i,r);break;case"transporter":$d(n,i,r);break;case"systems":case"aux":N2(n,i,r,e==="aux");break;case"stores":O2(n,i,r);break;case"support":F2(n,i,r);break}})}var Nr=[.11,2.48],Nc=2.8,fr=1.17,xs=-.68,wi=.98,_n=1.04,mn=.82,Vu=3.25,vs=_e/180,Kn=12158271,Ou=10771510,z2=3820119,Fc=3105128,V2=13221286,Bu=13888767,go=(n,t)=>new is(n,{depth:t,bevelEnabled:!1,curveSegments:ar(36,9)}).rotateX(Ht).translate(0,t,0);function G2(n,t,e,i=0,r=360){let s=new Ui,o=i*vs,a=r*vs;s.absarc(0,0,t,o,a,!1),r-i>=360?s.holes.push(new Di().absarc(0,0,n,0,2*_e,!0)):(s.absarc(0,0,n,a,o,!0),s.closePath());let l=go(s,e),c=l.attributes.position,h=l.attributes.normal;for(let u=0;u<c.count;u++){if(Math.abs(h.getY(u))>.5)continue;let f=c.getX(u),d=c.getZ(u),g=Math.hypot(f,d),_=(h.getX(u)*f+h.getZ(u)*d)/g;Math.abs(_)>.9&&h.setXYZ(u,Math.sign(_)*f/g,0,Math.sign(_)*d/g)}return l}var H2=n=>{for(let[t,...e]of Object.entries(n))De(t,()=>G2(...e[0]))},rp=(n,t=Nc)=>new pt(t*Math.cos(n),t*Math.sin(n)),k2=()=>new ts(rp(Nr[0]),new pt(.9,2.62),rp(Nr[1]));function zu(n,t=24){let e=k2();return e.getPoints(t).map((i,r)=>{let s=e.getTangent(r/t);return new pt(i.x-s.y*n,i.y+s.x*n)})}function Gu(n){let t=new Ui;t.absarc(0,0,Nc,Nr[1],2*_e+Nr[0],!1);for(let e of zu(.07))t.lineTo(e.x,e.y);if(n)for(let e of[-fr,fr])t.holes.push(new Di().absarc(e,xs,_n,0,2*_e,!0));return t}var op=n=>new Ui([...zu(0),...zu(n).reverse()]);De("landing",()=>go(Gu(!0),.22));De("landing-top",()=>go(Gu(!0),.02));De("landing-base",()=>go(Gu(!1),.24));De("landing-rim",()=>go(op(.17),.3));De("landing-lip",()=>go(op(.15),.06));var Si=[Nr[1]/vs,360+Nr[0]/vs];H2({"lobby-wall":[2.62,2.93,2.94,...Si],"lobby-skirt":[2.585,2.63,.17,Si[0]+1,Si[1]-1],"lobby-band":[2.6,2.63,.13,Si[0]+1,Si[1]-1],"lobby-foot":[2.92,2.96,.17,Si[0]+1,Si[0]+75],"lobby-clip":[2.92,3.09,.045,152,169],"lobby-cove":[2.55,2.63,.035,Si[0]+2,Si[1]-2],"shaft-shell":[wi,_n,Vu,163,377],"shaft-head":[wi+.005,_n+.055,.21,12,168],"shaft-line":[wi+.02,_n+.03,.018,18,162],"shaft-collar":[_n,_n+.085,.016],"shaft-rib":[wi-.03,wi,.07,168,372],"shaft-leaf":[_n-.028,_n-.012,2.2,0,71],"shaft-rail":[_n-.034,_n-.004,.09,0,71],"car-shell":[mn-.035,mn,1.9,159,381],"car-band":[mn-.02,mn+.028,.055],"car-leaf":[mn-.022,mn-.01,1.8,0,67],"car-rail":[mn-.028,mn-.002,.045,0,67],crown:[wi,_n,.08],housing:[.915,.965,2.05,156,384],"housing-head":[.92,1.01,.19,24,156],"housing-line":[.93,.99,.018,30,150],"housing-leaf":[.925,.94,2.02,0,60]});De("car-bowl",()=>fa([[.02,-.4],[.3,-.385],[.58,-.29],[.76,-.13],[mn,0]],56));De("car-dome",()=>fa([[mn,0],[.79,.12],[.66,.27],[.4,.375],[.02,.41]],56));var Un=(n,t,e,i,r)=>{let s=t*vs;n.at(e*Math.cos(s),i,e*Math.sin(s),-s-Ht,r)},W2=(n,t,e)=>n.at(0,0,0,-t*vs,e);function Hu(n,{leaf:t,rail:e,r:i,span:r,y:s,h:o,gap:a,frame:l}){for(let c of[-1,1])W2(n,(c<0?90-r:90)+c*a*(r-4),()=>{if(n.form(t,0,s,0,1451566,0,"glass"),e)for(let h of[s,s+o-.05])n.form(e,0,h,0,l,0,"metal");for(let h of[1,r-1])Un(n,h,i,s+o/2,()=>n.slab(0,0,0,.035,o,.032,l,0,"metal"));Un(n,c<0?r-7:7,i+.03,s+1.03,()=>n.rod(0,0,0,.011,.42,qt,0,"metal"))})}function ku(n,t,e,i){n.at(0,t,0,0,()=>{n.form("car-bowl",0,0,0,ue),n.form("car-dome",0,1.9,0,ue),n.form("car-shell",0,0,0,ue);for(let r of[-.03,1.87])n.form("car-band",0,r,0,Kn,0,"metal");n.rod(0,2.32,0,.13,.05,Kn,0,"metal"),n.rod(0,-.4,0,.17,.03,e?Mi:pn,0,"lit"),n.rod(0,.012,0,mn-.04,.05,Fc,0,"carpet"),n.rod(0,1.885,0,mn-.05,.03,Yt),n.put("ring",kt,0,1.855,0,.47,.47,.2,[Ht,0,0],"lit",3.2),n.lamp(0,1.83,0,.86,.86,kt,7,[0,-1,0]);for(let r=-2;r<=2;r++)Un(n,270+r*34,mn-.062,1.02,()=>{n.pad(0,.24,0,.42,.66,.06,Fc),n.pad(0,-.46,0,.42,.6,.06,Fc)});n.cable(Array.from({length:9},(r,s)=>{let o=(194+s*19)*vs;return[.69*Math.cos(o),.94,.69*Math.sin(o)]}),.016,Kn,12,"metal"),Un(n,183,mn-.06,1.2,()=>{n.box(0,0,0,.19,.42,.05,Lt),n.at(0,-.02,.028,[Ht,0,0],()=>Yn(n,0,0,0,.15,.3,3,5)),n.glow(0,.17,.028,.12,.028,.01,e?Mi:We,"box")});for(let r of[215,325])for(let s of[.18,1.7])Un(n,r,mn+.06,s,()=>n.box(0,0,0,.13,.17,.12,Rt));n.box(0,.95,-mn-.02,.24,1.3,.05,Lt),Hu(n,{leaf:"car-leaf",rail:"car-rail",r:mn-.015,span:67,y:.05,h:1.8,gap:e,frame:Kn}),i?.()})}function X2(n,t){n.slab(0,t/2,-wi+.01,.34,t,.03,Lt);for(let e=0;e<Math.round(t/.36);e++)n.box(0,.18+e*.36,-wi+.05,.24,.25,.05,Ou,0,"metal");for(let e of[215,325])Un(n,e,wi-.03,t/2,()=>{n.slab(0,0,0,.1,t,.05,Rt),n.slab(0,0,.03,.03,t,.03,qt,0,"metal")});for(let e of[242,298])Un(n,e,wi-.012,t/2,()=>n.glow(0,0,0,.06,t-.32,.02,Bu,"slab",0,4.5));n.lamp(0,t-.1,.25,1.1,.7,Bu,4.5,[0,-1,-.5])}function q2(n,t,e){n.form("shaft-shell",0,0,0,z2,0,"wall");for(let i of[0,1.05,2.1,3])n.form("shaft-rib",0,i,0,2832194,0,"steel");X2(n,Vu),n.form("shaft-collar",0,.04,0,Kn,0,"metal");for(let i of[14,166])Un(n,i,_n,1.29,()=>{n.box(0,0,0,.1,2.54,.15,Yt),n.slab(0,0,-.078,.04,2.3,.01,Kn,0,"metal")});n.form("shaft-head",0,2.33,0,Yt),n.form("shaft-line",0,2.312,0,kt,0,"lit").coat[1]=3,n.at(0,2.436,_n+.068,0,()=>Xn(n,t,0,0,0,.56,.1)),Hu(n,{leaf:"shaft-leaf",rail:"shaft-rail",r:_n-.02,span:71,y:.06,h:2.2,gap:e,frame:Rt}),n.at(_n+.02,1.2,.47,.5,()=>{n.box(0,0,0,.1,.22,.03,Yt),n.glow(0,.045,.017,.036,.036,.01,e?Mi:kt,"box"),n.glow(0,-.035,.017,.036,.036,.01,e?kt:pn,"box")})}function ap(n,t,e){n.open(()=>{e?n.form("landing-base",0,-.2,0,Rt):(n.form("landing",0,-.2,0,Rt),n.form("landing-top",0,.021,0,t,0,"carpet")),n.form("landing-rim",0,-.29,0,pe),n.form("landing-lip",0,.01,0,15790299)})}function lp(n,t,e){n.rod(0,e/2,-.16,.035,e,We,0,"lit").coat[1]=1.5,n.rod(0,e/2,-.16,.085,e,2770512,0,"glass");for(let i of[.1,e-.3])n.rod(0,i,-.16,.11,.12,Kn,0,"metal");n.box(0,1.2,.33,.13,2.36,.05,Yt),n.box(0,1.74,.355,.4,.5,.05,Lt),n.print("deck "+t,0,1.74,.383,.35,.45),n.glow(0,1.45,.383,.35,.012,.006,kt,"box")}var Y2={1:{A:[.34,0,"freight"]},2:{B:[.05,0,"single"]},4:{B:[.32,0,"pair"]},5:{A:[.04,1,"arrival"]},6:{B:[.36,0,"medic"]},7:{A:[.04,0,"single"]}},Z2={freight(n){n.box(-.26,.3,-.2,.52,.5,.44,12042434),n.box(-.26,.3,.024,.54,.06,.02,pn),n.box(-.26,.67,-.22,.44,.22,.36,Fc),n.person(.33,.04,.06,"support",.35,{id:4,pose:"rest"})},single:(n,t)=>n.person(.05,.04,-.12,t===2?"science":"command",-.2,{id:t===2?15:8,pose:t===2?"report":"rest",rank:1}),pair(n){n.person(-.33,.04,-.1,"science",.42,{id:11,pose:"report",rank:1,head:[.1,.4]}),n.person(.36,.04,-.16,"support",-.5,{id:6,pose:"rest",head:[.05,-.35]})},medic:n=>n.person(0,.04,-.1,"medic",.1,{id:9,pose:"carry",both:"crate"}),arrival:n=>n.person(-.3,.04,-.3,"command",.15,{id:0,pose:"rest",rank:1})};function cp(n,t){let e=10-t,i=[11561530,3111552,10170409,12159541][t%4],r=Y2[t]??{};ap(n,[4608606,4867664][t%2],t===0),n.form("lobby-wall",0,.02,0,t%2?V2:11121332,0,"wall"),n.form("lobby-skirt",0,.03,0,Wt),n.form("lobby-band",0,1.02,0,i),n.form("lobby-cove",0,2.66,0,kt,0,"lit").coat[1]=2.4;for(let s=Si[0]+8;s<Si[1];s+=13)Un(n,s,2.617,1.46,()=>n.slab(0,0,0,.008,2.7,.006,Lt));n.lamp(-1.95,2.6,.55,.9,.2,kt,6,[.25,-1,0]),n.lamp(2.15,2.6,-.35,.6,.2,kt,6,[-.25,-1,.2]),n.open(()=>{for(let s of[-1,1])n.glow(s*.86,3,1,1.1,.04,.17,kt,"slab",0,5)}),lp(n,e,Vu),[["A",-fr],["B",fr]].forEach(([s,o])=>n.at(o,0,xs,0,()=>{let[a,l,c]=r[s]??[];q2(n,"LIFT  "+s,l??0),c&&ku(n,a,l,()=>Z2[c](n,t)),t===0&&(n.rod(0,.14,0,.5,.2,Lt,0,"rubber"),n.rod(0,.32,0,.26,.24,pn))})),t%3?Fr(n,2.2,.04,.3,t+5,1.5):Fr(n,-1.72,.04,1.16,t+2,1.7),n.form("lobby-foot",0,.01,0,Wt),[[154,.05,11561530,"matte"],[158,.05,3111552,"matte"],[162.5,.075,qt,"metal"],[167,.032,Kn,"metal"]].forEach(([s,o,a,l])=>Un(n,s,3+o*.4,1.5,()=>n.rod(0,0,0,o,3,a,0,l)));for(let s of[.55,1.6,2.6])n.form("lobby-clip",0,s,0,Rt);t===5&&(n.mark("shafts",[.25,.1,.2],[-.2,.125,1],8.2),n.person(-1.05,.045,.98,"science",.28,{id:14,pose:"walk",rank:1}),n.person(1.12,.045,.98,"support",-2.6,{id:1,pose:"report",head:[.2,.1]})),t===4&&n.person(-.95,.045,.86,"command",2.75,{id:3,pose:"rest",rank:2}),t===2&&n.person(-1.3,.045,.85,"engineer",2.9,{id:12,pose:"stand"}),t===7&&n.person(.95,.045,.85,"medic",-2.7,{id:5,pose:"report"})}var Ca=[4.43,-.785],sp=-.807;function hp(n){let e=Ca[0]-fr,i=Ca[1]-xs,r=Math.hypot(e,i);ap(n,4608606,!1),lp(n,2,2.98);for(let[s,o]of[[-fr,xs],[fr,xs],Ca])n.at(s,0,o,0,()=>{for(let a of[48,132,228,312])Un(n,a,(wi+_n)/2,2.98/2,()=>{n.rod(0,0,0,.036,2.98,Rt,0,"metal"),n.rod(0,-2.98/2+.05,0,.075,.1,Wt)});for(let a of[.03,2.62])n.form("crown",0,a,0,Kn,0,"metal");n.lamp(0,2.6,0,1.2,1.2,Bu,2.4,[0,-1,0])});n.at(-fr,0,xs,0,()=>{n.rod(0,2.36,0,.62,.34,3111552);for(let s of[2.24,2.48])n.rod(0,s,0,.645,.05,Kn,0,"metal");n.rod(0,2.12,0,.3,.16,Ou,0,"metal")}),n.at(fr+e/2,0,xs+i/2,-Math.atan2(i,e),()=>{for(let s of[-1,1])n.box(0,.15,s*.44,r,.1,.09,Rt),n.slab(0,.215,s*.44,r,.03,.04,qt,0,"metal"),n.box(0,2.86,s*.3,r,.1,.08,Rt),n.glow(0,.12,s*.52,r-.3,.05,.02,We,"slab",0,2);for(let s=0;s<7;s++){let o=-r/2+.23+s*.467;n.slab(o,.07,0,.12,.06,1.12,Wt),n.box(o+.23,.09,0,.27,.06,.26,Ou,0,"metal"),s%2&&n.slab(o,2.93,0,.1,.05,.9,Wt)}n.at(.08,0,0,Math.atan2(i,e),()=>ku(n,.6,0,()=>{n.person(-.3,.04,-.1,"command",.3,{id:13,pose:"rest",rank:1}),n.person(.34,.04,-.1,"engineer",-.35,{id:10,pose:"report"})}))}),[196,222,248,274,300].forEach((s,o)=>Un(n,s,3.62,0,()=>{n.rod(0,1.32,0,.5,2.56,o%2?2850684:12158271);for(let a of[.12,.8,1.84,2.52])n.rod(0,a,0,.525,.09,o%2?Kn:3359311,0,"metal");n.rod(0,2.68,0,.2,.2,Rt,0,"metal")})),n.open(()=>{for(let s of[-1.2,1.4])n.glow(s,2.95,.9,1.3,.04,.17,kt,"slab",0,5);n.glow(3.4,2.95,.05,1.3,.04,.17,kt,"slab",0,5)}),n.person(.35,.045,1.05,"engineer",1,{id:2,pose:"scan"})}function up(n){n.mark("lift",[3.3,1.03,-.45],[-.6,.13,.8],4.3),n.lamp(.3,3.9,-.5,6,4.6,16773340,1.5),n.lamp(1.6,2.9,2.6,3,1.2,16772829,2.4,[.4,-.55,-.72]),n.at(Ca[0],0,Ca[1],sp,()=>{n.form("housing",0,-.15,0,4871523,0,"wall");for(let t of[.28,1.02])for(let e of[180,216,252,288,324,360])Un(n,e,.968,t,()=>n.box(0,0,0,.44,.6,.012,3818320));for(let t of[24,156])Un(n,t,.955,1.02,()=>{n.box(0,0,0,.12,2.36,.16,Yt),n.slab(0,0,-.083,.045,2.2,.01,Kn,0,"metal")});n.form("housing-head",0,2.02,0,Yt),n.form("housing-line",0,2.003,0,kt,0,"lit").coat[1]=3,n.at(0,2.115,1.024,0,()=>Xn(n,"LIFT  C",0,0,0,.56,.1)),n.rod(0,.006,0,1,.014,Kn,0,"metal"),Hu(n,{leaf:"housing-leaf",r:.932,span:60,y:0,h:2,gap:1,frame:3111552}),ku(n,.02,1),n.at(.94,1.18,.5,.55,()=>{n.box(0,0,0,.1,.22,.03,Yt),n.glow(0,.045,.017,.036,.036,.01,Mi,"box"),n.glow(0,-.035,.017,.036,.036,.01,kt,"box")})}),n.person(3.36,.003,.3,"engineer",sp-.1,{id:14,pose:"walk",head:[.02,-.12]})}var nn=Math.PI,Fn=2*nn,{sin:Ti,cos:li}=Math,dr=(...n)=>new z(...n),fp=15790299,xo=13555673,Oc=11188931,_s=8690342,Xe=5532539,Bc=2307136;var ln=11086370,dp=8200996,Wu=16749109,qe=14588745,vo=11887153,K2=2198970,ys=2525831,Or=7860223,Ai=16773565,Vc=16726548,mp=5767083,zc=new Map([[Or,.62],[Ai,.95],[Vc,.9],[mp,.45]]),pp=5794679,$2=dr(0,1,0),J2=ri(new ni({vertexColors:!0,side:Be}),{FINISH:la.paint,HULL:""}),j2=new mi({vertexColors:!0,side:Be,color:new $t(1.15,1.15,1.15)});function gp(){let n=new $e,t={},e=new Map,i=new Map,r=new Lc,s,o=!0,a=new ee;function l(C){o=!1,C(),o=!0}function c(C,...N){r.frame=a,r.room(()=>C(r,...N))}function h(C){t[C]||(t[C]=new $e,n.add(t[C])),s=t[C]}function u(C,N,B,Z,K){let at=a;a=a.clone().multiply(new ee().makeRotationY(-Z).setPosition(C,N,B)),K(),a=at}function f(C,N,B,Z,K=new Ee){e.has(s)||e.set(s,new lr);let at=e.get(s);at.frame=a,at.casts=o,at.put(C,N,...B.toArray(),...Z.toArray(),K,zc.has(N)?"lit":"matte",zc.get(N)??0)}function d(C,N,B,Z,K,at,dt,W=0){f("box",dt,dr(C,N,B),dr(Z,K,at),new Ee().setFromAxisAngle(dr(0,0,1),W))}function g(C,N,B,Z,K,at,dt){f("ball",dt,dr(C,N,B),dr(Z,K,at))}function _(C,N,B,Z,K=0){let at=dr(...C),dt=dr(...N),W=dt.clone().sub(at);f(K?"box":"rod",Z,at.lerp(dt,.5),dr(B,W.length(),K||B),new Ee().setFromUnitVectors($2,W.normalize()))}function m(C,N,B,Z,K,at){_([C,N-K/2,B],[C,N+K/2,B],Z,at)}function p(C,N,B,Z,K,at){_([C,B,Z],[N,B,Z],K,at)}function A(C,N){C.applyMatrix4(a);let B=new $t(N),Z=new Float32Array(C.attributes.position.count*3);for(let at=0;at<Z.length;at+=3)B.toArray(Z,at);C.setAttribute("color",new Qt(Z,3));let K=[s.id,zc.has(N),o].join();i.has(K)||i.set(K,{parent:s,mat:zc.has(N)?j2:J2,casts:o,list:[]}),i.get(K).list.push(C)}function x(C,N,B,Z,K,at,dt=0,W=Fn,$=Math.max(6,Math.ceil((W-dt)*Math.min(16,6+.6*Math.max(...K.map(([,lt])=>lt)))))){let lt=[],ct=[];for(let mt=0;mt<K.length-1;mt++){let Ut=lt.length/3;for(let U=0;U<=$;U++){let ot=dt+(W-dt)*U/$;for(let[st,rt]of K.slice(mt,mt+2))lt.push(...C==="x"?[N+st,B+rt*li(ot),Z+rt*Ti(ot)]:[N+rt*li(ot),B+st,Z+rt*Ti(ot)]);if(U){let st=Ut+U*2;ct.push(st-2,st-1,st,st,st-1,st+1)}}}let J=new de;J.setAttribute("position",new oe(lt,3)),J.setIndex(ct),J.computeVertexNormals(),A(J,at)}function v(C,N,B,Z,K,at,dt,W,...$){x(C,N,B,Z,[[-dt/2,K-at],[-dt/2,K],[dt/2,K],[dt/2,K-at],[-dt/2,K-at]],W,...$)}function y(C,N,B,Z,K,at,dt=0,W=!1,$="#17202a"){let lt=oo(1024,160);lt.fillStyle=$,lt.font="bold 128px Arial, sans-serif",lt.textAlign="center",lt.textBaseline="middle",lt.fillText(C,512,85,1e3);let ct=new Ie(new Fi(K,at),ri(new ni({map:ao(lt,16),transparent:!0,depthWrite:!1,roughness:.7}),{HULL:""},{fragment:`diffuseColor.a = 1.0 - pow(1.0 - diffuseColor.a, 2.6);
`}));ct.rotation.order="YXZ",ct.rotation.y=dt,W&&(ct.rotation.x=-nn/2),ct.position.set(N,B,Z),ct.applyMatrix4(a),s.add(ct)}let b=-82,[S,E]=Nr,w=[[-.7,0],[-.7,6],[.3,10],[2.2,17],[5.5,25],[8.1,32],[10.5,41],[11.4,52],[9.9,59],[10.5,61.1],[12.6,63.2],[16.9,63.6],[17.64,62.8],[18.2,56],[19.5,42],[21.2,31],[24.1,23],[26,17],[26.24,12],[28.5,10.7],[29,7.4],[31,6.6],[32.4,4.4],[33,0]];function M(C,N){x("y",b,0,0,w,xo,C,N);for(let[B,Z]of[[10.5,61.2],[12.7,63.25],[16.5,63.63],[17.72,62.7],[18.3,55.5],[21.3,31.1],[26.25,16.1],[29.08,7.5]])v("y",b,B,0,Z,.32,.14,_s,C,N);for(let B=0;B<144;B++){let Z=B*Fn/144;Z<C||Z>N||u(b,0,0,Z,()=>{B%6<4&&d(63.48,14.3,0,.26,.83,1.4,B%7===1?Bc:B%5?Ai:Or),B%6===0&&(_([42,19.52,0],[62.7,17.68,0],.075,pp),_([31,21.23,0],[42,19.53,0],.075,pp),d(63.67,14.76,0,.07,3.8,.1,_s)),B%12===3&&d(58,18.12,0,2.08,.12,.66,qe,-.085)})}}h("skin"),M(E,Fn+S),h("covers"),M(S,E);function T(C,N,B,Z,K,at){for(let dt=0;dt<C.length;dt++){let W=nn-(dt-(C.length-1)/2)*at;C[dt]!==" "&&u(b,0,0,W,()=>{let $=a;a=a.clone().multiply(new ee().makeRotationZ(-.094).setPosition(N,B,0)),y(C[dt],0,0,0,Z,K,nn/2,!0),a=$})}}h("skin"),T("NCC-1701",48,19.18,46,11,.108),T("U.S.S. ENTERPRISE",38.8,20.16,17,3.65,.052);for(let C of[-1,1])g(b,17.8,C*62,.6,.5,.66,C>0?Vc:mp),d(-30,18.75,C*9,10,1.4,1.3,Xe,-.1);for(let C=-4;C<=4;C++)C===2&&h("covers"),d(-19.7,14.8,C*1.6,3.7,3.1,1.6,Bc),d(-17.8,14.8,C*1.6,.1,1.9,1.1,Vc);h("inside");for(let C of[S,E])u(b,0,0,C,()=>{for(let N=1;N<w.length;N++){let[B,Z]=w[N-1],[K,at]=w[N];_([Z,B,0],[at,K,0],.19,ln)}});let L=[[.1,8],[3.35,19.5],[6.6,27],[9.85,37],[13.1,62.9],[16.35,62.8],[19.6,40],[22.85,25],[26.1,13.4],[29.35,7.05]];L.forEach(([C,N],B)=>{let Z=B<9?Nc-.04:0;l(()=>x("y",b,C,0,[[-.24,Z],[-.24,N],[0,N],[0,Z]],B%2?Xe:_s,E,Fn+S));let K=Math.min(N,L[B+1]?.[1]||0);for(let at of[S,E])u(b,0,0,at,()=>{l(()=>{let W=(Z+N)/2;d(W,C-.14,0,N-Z,.3,.33,ln),d(W,C+.04,0,N-Z,.06,.29,fp)});let dt=Math.floor((K-3)/5.65);if(B<8&&dt>0)for(let W=0;W<dt;W++){let $=(K-3)/dt,lt=3+(W+.5)*$;u(lt,C,0,at===E?nn:0,()=>c(np,$,B,W,at===E))}if(B===4||B===5)for(let W=0;W<8;W++)d(38+W*2.9,C-.141,0,1.78,.078,.35,Or)});if(B===4)for(let at=E+.11;at<Fn;at+=.134)u(b,0,0,at,()=>{d(54,C+1.5,0,11,2.92,.17,xo),d(49,C+1.45,0,.32,2.9,6.6,Oc),d(49,C+1.26,0,.4,2.43,1.48,ln)})}),u(b,29.67,0,0,()=>c(Zd));for(let C=0;C<3;C++)m(b,-.9-C*.53,0,6-C*1.27,.65,C===2?qe:Xe);g(b,-2.12,0,2.2,1.21,2.2,Ai);let F=C=>-33-C*.86;for(let C of[-1,1]){h(C===1?"covers":"skin");let N=[-17,11].flatMap(Z=>[-13.4,13.4].flatMap(K=>[F(Z)+K,Z,C*3.86])),B=new de;B.setAttribute("position",new oe(N,3)),B.setIndex([0,1,2,1,3,2]),B.computeVertexNormals(),A(B,xo);for(let Z=0;Z<8;Z++){let K=-14.8+Z*3.25;for(let at=-2;at<=2;at++)(Z+at)%4&&d(F(K)+at*4.53,K,C*3.89,1.42,.74,.13,Z%3?Ai:Bc)}h("skin"),_([F(-17)+C*13.3,-17,0],[F(11)+C*13.3,11,0],.67,Oc,7.8)}h("inside");for(let C=0;C<8;C++){let N=-16.2+C*3.25,B=F(N);l(()=>{d(B,N,0,26.4,.24,7.44,Xe),d(B,N,3.72,26.4,.21,.2,ln)}),u(B,N+.12,0,0,()=>c(Hd,C));for(let Z=-1;Z<=1;Z++)_([B+Z*8-3.3,N,3.6],[B+Z*8+.58,N+3.25,3.6],.22,qe)}for(let C of[-11,-4,4,11])_([F(-17)+C,-17,3.6],[F(11)+C,11,3.6],.3,ln);let O=-31,V=[[-51,0],[-51,13.1],[-48,15.5],[-41,16.64],[-28,17.1],[-11,16.95],[8,15.22],[25,13.44],[41,11.63],[55,10.82],[60,9.43],[63,7.25],[63,0]];function G(C,N){x("x",0,O,0,V,xo,C,N);for(let[B,Z]of V.slice(2,-1))v("x",B,O,0,Z+.08,.16,.18,_s,C,N);for(let B=0;B<42;B++){let Z=(B+.5)*Fn/42;if(!(Z<C||Z>N))for(let K=0;K<18;K++){let at=-41+5.36*K;if(B%3!==1||K%5===0||Math.abs(li(Z))>.91)continue;let dt=V.findIndex(mt=>mt[0]>at),[W,$]=V[dt-1],[lt,ct]=V[dt],J=$+(ct-$)*(at-W)/(lt-W);g(at,O+J*li(Z),J*Ti(Z),.72,.41,.41,K%4?Ai:Bc)}}}h("skin"),G(nn-.27,Fn+.14),h("covers"),G(.14,nn-.27),h("inside");for(let C=2;C<V.length-1;C++){let[N,B]=V[C],[Z,K]=V[C-1];for(let at of[-1,1])_([N,O+B*at,1.9],[Z,O+K*at,1.9],.25,ln);v("x",N,O,0,B-.17,.54,.5,ln,nn-.27,Fn+.14)}for(let C=-4;C<=4;C++){let N=O+C*3.3,B=C>=0?24:C===-4?14:56;if(l(()=>{C===-1?(d(-6,N,-4,72,.24,10,Xe),d(49,N,-4,14,.24,10,Xe)):C===2?(d(-31,N,-4,22,.24,10,Xe),d(11,N,-4,26,.24,10,Xe)):(d((B-42)/2,N,-4,B+42,.24,C===-4||C===4?7:10,Xe),d((B-42)/2,N,1.07,B+42,.28,.32,ln))}),C===0||C===-1)continue;if(C===-2)for(let K=0;K<2;K++)u(45+K*6,N+.1,1,0,()=>c(Nu,4,6+K));let Z=C<-1?19:C===4?-6:23;for(let K=-39;K<Z;K+=6)(C===1||C===2)&&K>-22&&K<0||u(K,N+.1,1,0,()=>c(Nu,C,(K+39)/6))}u(-12,-27.58,0,0,()=>c(kd));for(let C of[-1,1]){p(-47,29,O-1.6,C*2.1,1.47,ys);for(let N=-44;N<=27;N+=3.55)p(N,N+.39,O-1.6,C*2.1,1.61,N%2?qe:ln)}for(let C=0;C<4;C++)p(-42,26,O-.56-C*.73,3.58,.19,[vo,Or,qe,K2][C]);for(let C=-38;C<=10;C+=4){let N=-47.22+Math.max(C+11,0)*.095;m(C,(N-44.34)*.5,0,1.65,-44.34-N,ys),m(C,N+.464,0,1.73,.226,ln)}h("common");for(let C=0;C<4;C++){let N=13.4-C*2.72;x("x",-50,O,0,[[0,N+.6],[-4.5,N-.22],[-4.55,N-.69],[0,N-1.2]],C%2?vo:qe),v("x",-54.42,O,0,N-.18,.46,.3,qe)}p(-59,-49,O,0,2.23,vo),x("x",-60,O,0,[[-2.8,9.1],[-1.7,8.8],[.17,6],[1.18,3],[1.4,0]],vo),v("x",-62.75,O,0,9.18,.39,.36,qe),v("x",-60.25,O,0,6.27,.23,.24,qe),p(-69,-58,O,0,.35,qe),p(-63,-59,O,0,1.3,Xe),g(-69,O,0,.54,.54,.54,Ai);for(let C=0;C<3;C++)p(-66+C*1.28,-65.5+C*1.28,O,0,.64,vo);for(let C of[-1,1])h(C===1?"covers":"skin"),d(-19,O,16.98*C,40,.9,.28,dp),d(-20,O-1.35,16.98*C,38,.46,.28,ln),y("UNITED FEDERATION OF PLANETS",-20,O+1.48,17.22*C,29,2,C===1?0:nn);h("common"),m(-30,-48.6,0,2.93,2.14,Xe),g(-30,-50.05,0,2.45,1.14,2.45,Ai),h("inside"),d(42,-31,-1,40,.46,14,Oc);for(let C=26;C<=58;C+=4)v("x",C,O,0,10.36,.39,.42,ln,nn,Fn+.24),d(C,-30.72,4.97,2.24,.09,.24,Ai);d(42,-30.69,-5.2,36,.09,.19,qe),d(42,-30.69,4.5,36,.09,.19,qe),m(37,-30.66,0,5.64,.31,Xe),v("y",37,-30.48,0,5.36,.24,.06,qe);for(let C=0;C<3;C++){let N=-32-C*1.21;v("y",37,N,0,4.42,.4,.35,qe),m(37,N,0,1.62,1.3,Xe)}u(37,-30.77,0,0,()=>c(Yd)),L.slice(0,8).forEach(([C],N)=>u(b,C,0,0,()=>c(cp,N))),u(b,L[8][0],0,0,()=>c(hp)),u(b,29.67,0,0,()=>c(up));for(let C=0;C<6;C++)for(let N=0;N<2;N++)d(25+C*4,-39.91+N*1.54,1,3.64,1.45,3.5,N?Oc:qe),d(25+C*4,-39.91+N*1.54,2.8,.42,1.41,.09,Xe);h("skin");for(let C=0;C<8;C++)d(63.04,-36.7+C*1.65,0,.21,1.56,7.48,_s);d(63.25,-24.71,0,.32,.35,6.93,Ai);for(let C of[-1,1]){let lt=function(J,mt){x("x",0,31,B,$,xo,J,mt);for(let Ut=0;Ut<4;Ut++)v("x",10+Ut*1.37,31,B,9.48,.27,.38,Xe,J,mt);for(let[Ut,U]of[[5,9.47],[19,9.43],[48,8.98],[93,8.17],[125,7.56],[132,7.62]])v("x",Ut,31,B,U,.27,.28,_s,J,mt);for(let Ut=0;Ut<11;Ut++)v("x",108+Ut*1.44,31,B,7.84-Ut*.026,.28,.82,Xe,J,mt)},B=46*C,Z=[23,-23,8*C],K=[33,31,B],at=(J,mt=0)=>Z.map((Ut,U)=>Ut+(K[U]-Ut)*J+(U?0:mt));h(C===1?"covers":"skin");let dt=[];for(let J of[0,1])for(let mt of[-7.5,7.5])for(let Ut of[-1.8,1.8]){let[U,ot,st]=at(J,mt);dt.push(U,ot,st+Ut)}let W=new de;W.setAttribute("position",new oe(dt,3)),W.setIndex([0,2,4,2,4,6,1,3,5,3,5,7,0,1,4,1,4,5,2,3,6,3,6,7]),W.computeVertexNormals(),A(W,xo),h(C===1?"inside":"farInside");for(let J of[-7,7,-3,3,0])_(at(0,J),at(1,J),J===0?1.62:Math.abs(J)===3?.63:.34,J===0?ys:Math.abs(J)===3?qe:ln);for(let J=0;J<14;J++){let mt=J/14;_(at(mt,-7),at(mt,7),.39,ln),_(at(mt,-7),at(mt+1/14,7),.19,qe),_(at(mt),at(mt+.026),1.82,J%3?ln:Or)}let $=[[2,0],[2,8.41],[4,9.33],[11,9.38],[19,9.36],[93,8.09],[125,7.41],[131,7.65],[137,6.81],[141,5.52],[141,0]];h("skin"),lt(nn-.32,Fn+.24),h(C===1?"covers":"skin"),lt(.24,nn-.32),d(61,31-1.84,B+8.51,78,.81,.27,dp),d(61,31-3.08,B+8.17,78,.44,.29,ln),y("NCC-1701",51,31+1.48,B+9.1,26,4.48),y("NCC-1701",51,31+1.48,B-9.1,26,4.48,nn),h("skin"),d(79,31+7.99,B,74,1.42,3.34,_s,-.018),d(80,31+8.73,B,69,.25,1.62,Xe,-.018);for(let J=0;J<5;J++)d(131+J*1.6,31+6.85,B,1.07,2.43,6.94,Xe,-.08);h("common"),g(140.59,31,B,4.99,5.52,5.52,fp),v("x",140.31,31,B,5.94,.48,1.25,Xe);let ct=Array.from({length:17},(J,mt)=>[2.25-8.4*li(mt*nn/32),8.44*Ti(mt*nn/32)]);h("skin"),x("x",0,31,B,ct,11285534,nn,Fn),h(C===1?"covers":"skin"),x("x",0,31,B,ct,15157028,0,nn);for(let J=0;J<8;J++){let mt=J*Fn/8;g(-3.94,31+5.32*li(mt),B+5.32*Ti(mt),.52,.73,.71,Wu)}h(C===1?"inside":"farInside"),g(.51,31,B,4.63,4.62,4.62,Vc),g(-1.6,31,B+.72,2.8,3.37,3.56,Ai);for(let J=0;J<16;J++){let mt=J*Fn/16;_([-5.8,31,B],[2,31+8.16*li(mt),B+8.16*Ti(mt)],.16,qe),_([2,31+8.16*li(mt),B+8.16*Ti(mt)],[13,31+2.1*li(mt),B+2.1*Ti(mt)],.27,J%2?Ai:Wu),_([17,31+1.45*li(mt),B+1.45*Ti(mt)],[21,31+7.66*li(mt),B+7.66*Ti(mt)],.4,ys)}p(5,138,31,B,2.38,Xe),p(7,16,31,B,2.69,Wu);for(let J=0;J<4;J++){let mt=J*nn/2+.74,Ut=31+4.3*li(mt),U=B+4.3*Ti(mt);p(22,50,Ut,U,2.43,ys);for(let ot=0;ot<5;ot++)p(24+ot*5,24.53+ot*5,Ut,U,2.57,ot%3?qe:Or)}for(let J=0;J<19;J++){let mt=51+J*3.86,Ut=6.76-J*.047;v("x",mt,31,B,Ut,3.65,2.71,J%2?ys:3374488),v("x",mt-1.07,31,B,Ut+.17,.6,.44,qe),v("x",mt+1.18,31,B,Ut+.11,.5,.21,Or)}for(let J=3;J<138;J+=9.56){let mt=9-Math.max(0,J-19)*.018;v("x",J,31,B,mt,.53,.58,ln,nn-.3,Fn+.22)}for(let J of[-1,1])_([3,31+J*8.69,B+2],[133,31+J*6.83,B+2],.32,ln),_([16,31+J*6.32,B+4.5],[123,31+J*4.86,B+4.5],.26,qe);for(let J=-1;J<=1;J++)p(49,126,31+J*.61,B+6.98,.19,J===0?Or:vo);p(124,136,31,B,4.16,ys);for(let J=0;J<5;J++)p(125+J*2,126+J*2,31,B,4.66,Xe)}let H=[new Set,new Set];for(let[C,N]of e)[Cr(N.parts,!0),Cc(N.parts,[36,36,48])].forEach((B,Z)=>{H[Z].add(B),C.add(B)});for(let{parent:C,mat:N,casts:B,list:Z}of i.values()){let K=new Ie(ed(Z),N);B&&K.layers.enable(_i),C.add(K)}ds(n);let D=r.assemble();return t.inside.add(D.root),{ship:n,views:r.views,crew:D,detail(C,N){return H.forEach((B,Z)=>B.forEach(K=>K.visible=C>=19==!!Z)),t.inside.visible&&D.update(C,N)},show(C){t.farInside.visible=C==="frame",t.inside.visible=C!=="hull",t.covers.visible=C==="hull",t.skin.visible=C!=="frame"}}}var Q2=new Ni(-1,1,1,-1,0,1),Xu=class extends de{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},tb=new Xu,Gc=class{constructor(t){this._mesh=new Ie(tb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Q2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ra=new z(-.42,.74,.62).normalize(),Hc=new z(-.06,.8,.6).normalize(),qu=420,eb=.062;function nb(n){let t=new Jr,e=new gi,i=(o,a,l,c,h,u,f,d)=>{let g=new Ie(e,new mi({color:new $t(f).multiplyScalar(d),side:Be}));g.position.set(o,a,l),g.scale.set(c,h,u),t.add(g)};i(0,0,0,24,14,24,5858415,.34),i(0,-6.6,0,23,.4,23,5984584,.45);for(let[o,a,l,c]of[[-5,1,2.2,13],[2,0,2.2,13],[8,2,1.4,11]])i(o,6.4,a,l,.2,c,16773852,7);i(-3,2.5,11.6,7,5,.2,16774374,2.6),i(11.7,1,-2,.2,4,9,10275071,1.6),i(-11.7,0,-4,.2,3,6,16759178,1.3),i(4,-1,-11.6,9,1,.2,14217471,2);let r=new ro(n),s=r.fromScene(t,.02,.1,40,{size:128}).texture;return r.dispose(),s}var Yu=(n,t,e)=>new Gc(new Cn({uniforms:Object.fromEntries(Object.entries(n).map(([i,r])=>[i,{value:r}])),vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv;
`+t,depthTest:!1,depthWrite:!1,blending:vi,...e}));function xp(n,t,e,i){let r=n.getContext(),s=r.getExtension("WEBGL_debug_renderer_info"),o=s?r.getParameter(s.UNMASKED_RENDERER_WEBGL):"",a=/swiftshader|llvmpipe|software|basic render/i.test(o),l=matchMedia("(pointer: coarse)").matches,c=Number(new URLSearchParams(location.search).get("samples")),h=c?Ze.clamp(Math.round(c),1,512):a?24:l?28:56,u=r.getExtension("EXT_color_buffer_float"),f=h>0&&(!!u||!!r.getExtension("EXT_color_buffer_half_float"));function d(){let et=r.getExtension("WEBGL_provoking_vertex");et?.provokingVertexWEBGL(et.FIRST_VERTEX_CONVENTION_WEBGL),t.environment=nb(n)}d(),n.toneMapping=Ul,n.toneMappingExposure=1.18,t.environmentIntensity=.62,ze.uFill.value.setRGB(1.06,1.14,1.24),ze.uFloor.value.setRGB(.74,.67,.62);let g=new $t(1,.93,.83).multiplyScalar(2.15),_=new $t(.93,.97,1).multiplyScalar(1.9),m=[{lamps:8,scale:1},{lamps:4,scale:1,spare:10},{scale:1,plain:!0,spare:7},{scale:.75,plain:!0,spare:24},{scale:.5,plain:!0,spare:24}],p=a?3:l?1:0,A=Math.min(a?1024:l?1536:2048,n.capabilities.maxTextureSize),x=()=>{let et=new Qr(A,A,zi);return et.compareFunction=ra,et.minFilter=et.magFilter=hn,new En(A,A,{depthTexture:et,format:to,type:ii,minFilter:sn,magFilter:sn})},v=()=>({key:x(),sky:x(),keyTo:new ee,skyTo:new ee,at:new z(1e9,0,0),radius:1}),y=v(),b=v(),S=new Ni(-1,1,1,-1,1,qu*2),E=new Sr({side:Be,colorWrite:!1}),w=new ee().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-.0025/qu,0,0,0,1),M=null;function T(et,yt,Gt,zt){let{at:ge,radius:Le}=zt;S.position.copy(ge).addScaledVector(yt,qu),S.up.set(0,1,0),S.lookAt(ge),S.left=S.bottom=-Le,S.right=S.top=Le,S.updateProjectionMatrix(),S.updateMatrixWorld(),Gt.copy(w).multiply(S.projectionMatrix).multiply(S.matrixWorldInverse);let Ue=t.overrideMaterial;n.setRenderTarget(et),t.overrideMaterial=E;let ke=zt===y&&m[p].plain;S.layers.set(ke?ca:_i),n.render(t,S),M&&!ke&&(n.autoClear=!1,t.overrideMaterial=M,S.layers.set(Ac),n.render(t,S),n.autoClear=!0),t.overrideMaterial=Ue,n.setRenderTarget(null)}let L=()=>{let et=(e.right-e.left)/e.zoom/2,yt=(e.top-e.bottom)/e.zoom/2;return Math.hypot(et,yt)},F=!0;function O(et,yt,Gt){T(et.key,yt,et.keyTo,et),T(et.sky,Gt,et.skyTo,et)}function V(et,yt,Gt){ze.uKeyMap.value=et.key.depthTexture,ze.uSkyMap.value=et.sky.depthTexture,ze.uKeyMatrix.value.copy(et.keyTo),ze.uSkyMatrix.value.copy(et.skyTo),ze.uKeyDir.value.copy(yt),ze.uSkyDir.value.copy(Gt)}function G(et,yt){(F||y.at.distanceTo(et)+yt>y.radius||yt<y.radius*.45)&&(y.at.copy(et),y.radius=yt*1.3,F=!1,O(y,Ra,Hc)),V(y,Ra,Hc)}ze.uKeyColor.value.copy(g);let H=new En(40,26),D=new Uint8Array(1040*4),C=new Cn({side:Be,vertexShader:`#include <common>
void main(){
#include <begin_vertex>
#include <project_vertex>
}`,fragmentShader:"void main(){ float z = gl_FragCoord.z * 255.0; gl_FragColor = vec4(floor(z) / 255.0, fract(z), 1.0, 1.0); }"});async function N(){let et=t.overrideMaterial;t.overrideMaterial=C,n.setRenderTarget(H),n.render(t,e),n.setRenderTarget(null),t.overrideMaterial=et,await n.readRenderTargetPixelsAsync(H,0,0,40,26,D);let yt=[];for(let wn=0;wn<D.length;wn+=4)D[wn+2]&&yt.push((D[wn]+D[wn+1]/255)/255);let Gt=e.getWorldDirection(new z),zt=e.far-e.near,ge=new z().copy(i.target).sub(e.position).dot(Gt);if(yt.length<8){b.at.copy(i.target),b.radius=L()+3;return}yt.sort((wn,$i)=>wn-$i);let Le=yt[yt.length>>1],Ue=Math.max(7,L())/zt,ke=yt.filter(wn=>Math.abs(wn-Le)<Ue),Ki=ke[Math.floor(ke.length*.03)]*zt+e.near,Br=ke[Math.floor(ke.length*.97)]*zt+e.near;b.at.copy(i.target).addScaledVector(Gt,(Ki+Br)/2-ge),b.radius=Math.min(L()*1.04+(Br-Ki)*.42+.35,330)}let B,Z,K,at,dt,W,$,lt,ct=null,J=Yu({map:ct},"uniform sampler2D map; void main(){ gl_FragColor = min(texture2D(map, vUv), vec4(24.0)); }",{blending:Al,blendSrc:Jo,blendDst:Jo,blendEquation:Ci}),mt=Yu({map:ct,px:new pt,gain:1,knee:0},`
    uniform sampler2D map; uniform vec2 px; uniform float gain, knee;
    vec3 at(float x, float y) { vec4 s = texture2D(map, vUv + px * vec2(x, y)) * gain; vec3 c = s.rgb; return knee > 0.0 ? c * smoothstep(knee, knee * 3.5, max(c.r, max(c.g, c.b))) : c; }
    void main() {
      vec3 c = at(0.0, 0.0) * 0.125 + (at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0)) * 0.125;
      c += (at(-2.0, 0.0) + at(2.0, 0.0) + at(0.0, -2.0) + at(0.0, 2.0)) * 0.0625 + (at(-2.0, -2.0) + at(2.0, -2.0) + at(-2.0, 2.0) + at(2.0, 2.0)) * 0.03125;
      gl_FragColor = vec4(c, 1.0);
    }`),Ut=Yu({map:ct,a:ct,b:ct,c:ct,gain:1},`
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
    }`),U=(et,yt,Gt,zt)=>new En(et,yt,{type:Gt,depthBuffer:zt,minFilter:hn,magFilter:hn,generateMipmaps:!1}),ot=new pt,st=6e5,rt=a?24e5:l?32e5:9e6,nt=()=>{n.getSize(ot);let et=Math.min(devicePixelRatio||1,2);return Math.min(et,Math.sqrt(rt/(ot.x*ot.y)))};function xt(et){Math.abs(n.getPixelRatio()-et)>.001&&n.setPixelRatio(et)}function ft(){let et=nt(),yt=new pt(Math.floor(ot.x*et),Math.floor(ot.y*et));B&&B.width===yt.x&&B.height===yt.y||(St(),B=U(yt.x,yt.y,Vi,!0),Z=U(yt.x,yt.y,u&&r.getExtension("EXT_float_blend")&&!l?Sn:Vi,!1),Z.texture.minFilter=Z.texture.magFilter=sn,K=[4,12,36].map(Gt=>U(Math.max(2,Math.ceil(yt.x/Gt)),Math.max(2,Math.ceil(yt.y/Gt)),Vi,!1)))}function St(){for(let et of[B,Z,...K??[]])et?.dispose();B=Z=K=void 0}function Zt(){let et=1/W,yt=Z,Gt=et;K.forEach((ge,Le)=>{let Ue=mt.material.uniforms;Ue.map.value=yt.texture,Ue.px.value.set(1/ge.width/1.7,1/ge.height/1.7),Ue.gain.value=Gt,Ue.knee.value=Le?0:.9,n.setRenderTarget(ge),mt.render(n),yt=ge,Gt=1});let zt=Ut.material.uniforms;zt.map.value=Z.texture,[zt.a.value,zt.b.value,zt.c.value]=K.map(ge=>ge.texture),zt.gain.value=et,n.setRenderTarget(null),xt(nt()),Ut.render(n)}let Jt=et=>[(.5+et*.7548776662466927)%1,(.5+et*.5698402909980532)%1],P=new z().crossVectors(Ra,Hc).normalize(),R=new z().crossVectors(P,Ra),Y=new z,tt=new z;function ut(){let[et,yt]=Jt(W),[Gt,zt]=Jt(W+211),ge=et*Math.PI*2,Le=Math.sqrt(yt)*eb;Y.copy(Ra).addScaledVector(P,Math.cos(ge)*Le).addScaledVector(R,Math.sin(ge)*Le).normalize();let Ue=1-2*Gt,ke=Math.sqrt(1-Ue*Ue),Ki=zt*Math.PI*2;tt.set(ke*Math.cos(Ki),ke*Math.sin(Ki),Ue).addScaledVector(Hc,1.02).normalize(),O(b,Y,tt),V(b,Y,tt),Mt(!0),ze.uStill.value=1,ze.uPace.value=8,ze.uSkyColor.value.copy(_),ze.uShade.value.set(b.radius*2/A,1.5,W+1);let[Br,wn]=Jt(W+37),$i=lt.fullWidth/B.width;e.setViewOffset(lt.fullWidth,lt.fullHeight,lt.offsetX+(Br-.5)*1.15*$i,lt.offsetY+(wn-.5)*1.15*$i,lt.width,lt.height),n.setRenderTarget(B),n.render(t,e),n.autoClear=!1,n.setRenderTarget(Z),W||n.clear(),J.material.uniforms.map.value=B.texture,J.render(n),n.setRenderTarget(null),n.autoClear=!0,W++,it()}function it(){lt&&e.setViewOffset(lt.fullWidth,lt.fullHeight,lt.offsetX,lt.offsetY,lt.width,lt.height)}let Nt=et=>document.documentElement.dataset.still=et;function Mt(et){e.layers.set(et?lo:Ec)}let Ft=new Map,It=null,gt=-1;function At(et){if(r.isContextLost())return;let yt=et||!m[p].plain?lo:Ec,Gt=et?1:2,zt=[];if(t.traverse(Ue=>{let ke=Ft.get(Ue.material)??0;!Ue.isMesh||ke&Gt||!Ue.layers.isEnabled(yt)||(Ft.set(Ue.material,ke|Gt),zt.push(Ue))}),!zt.length)return;n.setRenderTarget(et?H:null);let ge=n.compileAsync({traverse:Ue=>zt.forEach(Ue),traverseVisible(){}},e,t);n.setRenderTarget(null);let Le=It=Promise.all([It,ge]).then(()=>{It===Le&&(It=null)})}let Vt=0;async function Bt(){At(!0);let et=++Vt;if(It&&await It,et!==Vt)return;Mt(!0);try{await N()}catch(Gt){if(et===Vt&&!r.isContextLost())throw Gt}if(et!==Vt)return;ft(),lt={...e.view},W=0,$=performance.now();let yt=()=>{ut();let Gt=!c&&performance.now()-$>9e3,zt=W>=h||Gt&&W>=12;if((zt||W%4===0||a&&W===2)&&Zt(),zt)return Nt("ready");let ge=++Vt;ne(Le=>{ge===Vt&&(!c&&W===2&&Le>700&&(rt=Math.max(st,rt*.7)),dt=requestAnimationFrame(yt))})};dt=requestAnimationFrame(yt)}let Tt=0;function ne(et){let yt=performance.now(),Gt=Tt,zt=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);r.flush();let ge=()=>{if(!(Gt!==Tt||r.isContextLost())){if(r.getSyncParameter(zt,r.SYNC_STATUS)!==r.SIGNALED)return setTimeout(ge,3);r.deleteSync(zt),et(performance.now()-yt)}};setTimeout(ge,1)}let k=!1,vt=0,wt=0,Pt=0;function _t(){let et=n.info.programs.length;if(k||et!==Pt){Pt=et;return}k=!0,ne(yt=>{k=!1,vt=yt>52?vt+(yt>130?2:1):0,wt=yt<m[p].spare?wt+1:0,vt>3&&p<m.length-1&&(p++,vt=0),wt>40&&(p--,wt=0)})}function ht(){Vt++,clearTimeout(at),cancelAnimationFrame(dt),Nt("developing")}return{set fringe(et){M=et},touch(){F=!0},pause:ht,renew(){Tt++,B=Z=K=void 0,Ft.clear(),It=null,gt=-1,k=!1,F=!0,d()},prepare(){At(!1),At(!0)},draw(et){if(ht(),r.isContextLost())return;let{lamps:yt=0,scale:Gt,plain:zt}=m[p];(F||p!==gt)&&At(!1),gt=p,Mt(!zt),G(i.target,L()+3),ze.uStill.value=0,ze.uPace.value=yt,ze.uSkyColor.value.copy(_).multiplyScalar(.7),ze.uShade.value.set(y.radius*2/A,2.4,0),xt(nt()*Gt),n.setRenderTarget(null),n.render(t,e),_t(),!et&&(f?at=setTimeout(Bt,a?320:140):Nt("ready"))}}}var ib=[[0,"helm","Helm & navigation","\u0420\u0443\u043B\u044C \u0438 \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F"],[0,"watch","Command chair","\u041A\u0440\u0435\u0441\u043B\u043E \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u0430"],[0,"comms","Bridge watch","\u0412\u0430\u0445\u0442\u0430 \u043D\u0430 \u043C\u043E\u0441\u0442\u0438\u043A\u0435"],[0,"lift","Bridge lift","\u041B\u0438\u0444\u0442 \u043D\u0430 \u043C\u043E\u0441\u0442\u0438\u043A\u0435"],[1,"shafts","Central lifts","\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u043B\u0438\u0444\u0442\u044B"],[1,"briefing","Briefing room","\u0417\u0430\u043B \u0441\u043E\u0432\u0435\u0449\u0430\u043D\u0438\u0439"],[1,"sickbay","Sickbay","\u041C\u0435\u0434\u043E\u0442\u0441\u0435\u043A"],[1,"lab","Science lab","\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F"],[1,"chess","Three-level chess","\u0422\u0440\u0451\u0445\u043C\u0435\u0440\u043D\u044B\u0435 \u0448\u0430\u0445\u043C\u0430\u0442\u044B"],[1,"quarters","Crew quarters","\u041A\u0430\u044E\u0442\u0430 \u044D\u043A\u0438\u043F\u0430\u0436\u0430"],[1,"transporter","Transporter room","\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430\u0442\u043E\u0440"],[1,"grow","Hydroponics","\u041E\u0440\u0430\u043D\u0436\u0435\u0440\u0435\u044F"],[1,"systems","Data processing","\u0412\u044B\u0447\u0438\u0441\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0441\u0442"],[1,"support","Life support","\u0416\u0438\u0437\u043D\u0435\u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0435\u043D\u0438\u0435"],[1,"stores","Stores","\u0421\u043A\u043B\u0430\u0434"],[2,"passage","Turbolift lobby","\u0423 \u0442\u0443\u0440\u0431\u043E\u043B\u0438\u0444\u0442\u0430"],[4,"power","Power gallery","\u0421\u0438\u043B\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"],[4,"repair","Field repair","\u0420\u0435\u043C\u043E\u043D\u0442 \u043A\u043B\u0430\u043F\u0430\u043D\u0430"],[4,"console","Power control","\u041F\u0443\u043B\u044C\u0442 \u044D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u043A\u0430"],[5,"galileo","Shuttle 7 \xB7 Galileo","\u0428\u0430\u0442\u0442\u043B \xAB\u0413\u0430\u043B\u0438\u043B\u0435\u043E\xBB"],[5,"loading","Loading crew","\u041F\u043E\u0433\u0440\u0443\u0437\u043A\u0430"],[5,"service","Service deck","\u0420\u0435\u043C\u043E\u043D\u0442\u043D\u0430\u044F \u043F\u0430\u043B\u0443\u0431\u0430"]],ci=n=>document.getElementById(n),vp=n=>String(n).padStart(2,"0");function _p(n,t,e,i){let r=new Map,s=ci("directory"),o=ci("directory-list"),a=null,l=ib.map(([h,u,f,d],g)=>{let _=t.views.get(u);if(!_)throw Error("Missing inspection view: "+u);if(!r.has(h)){let A=document.createElement("h3");o.append(A),r.set(h,A)}let m=document.createElement("button");m.dataset.shot=u,m.innerHTML=`<span>${vp(g+1)}</span><span></span>`;let p={section:h,id:u,en:f,ru:d,index:g,b:m,camera:_,path:`${n[h].anchor}/${u}`};return m.onclick=()=>{s.close(),e(h,p)},o.append(m),p});ci("crew").onclick=()=>{s.showModal();let h=a||l.find(u=>u.section===i())||l[0];h.b.focus({preventScroll:!0}),h.index===0?s.scrollTop=0:h.b.scrollIntoView({block:"center"})},ci("leave-directory").onclick=()=>s.close(),s.addEventListener("click",h=>{if(h.target!==s)return;let u=s.getBoundingClientRect();(h.clientX<u.left||h.clientX>u.right||h.clientY<u.top||h.clientY>u.bottom)&&s.close()});function c(h){if(!a)return;let u=l.length,f=l[(a.index+h+u)%u];e(f.section,f)}return ci("prev-detail").onclick=()=>c(-1),ci("next-detail").onclick=()=>c(1),{get current(){return a},step:c,find:h=>l.find(u=>u.path===h),select(h){a=h,document.body.classList.toggle("inspecting",!!h),ci("prev-detail").hidden=ci("next-detail").hidden=!h,ci("desc").hidden=!!h;for(let u of l)u.b.setAttribute("aria-pressed",String(u===h))},translate(h){for(let[u,f]of r)f.textContent=n[u][h].name;for(let u of l)u.b.lastElementChild.textContent=u[h]},caption(h){ci("num").textContent=`${n[a.section][h].name}  \xB7  ${vp(a.index+1)} / ${l.length}`,ci("title").textContent=a[h],ci("desc").textContent=""},frame(h,u){let f=document.querySelector("header").getBoundingClientRect().bottom+9,d=document.querySelector("footer").getBoundingClientRect().top-8,g=Math.max(108,d-f),_=h-(h>760&&u>570?112:12);document.body.style.setProperty("--hud-top",`${f+32}px`),document.body.style.setProperty("--hud-bottom",`${u-d+32}px`);let{xyz:m,dir:p,width:A}=a.camera,x=a.section===1?.493:a.id==="galileo"?.427:a.id==="power"?.45:.52;return[m,p,Math.max(A*h/_,A*x*h/g),(u-f-d)/2]}}}var Zu=ye;async function rb(n){if(n.startsWith("data:"))return Uint8Array.from(atob(n.slice(n.indexOf(",")+1)),e=>e.charCodeAt(0));let t=await fetch(n);if(!t.ok)throw Error(`${t.status} ${n}`);return new Uint8Array(await t.arrayBuffer())}async function yp(n){let t=new Image,e=new Promise((r,s)=>{t.onload=r,t.onerror=()=>s(Error("Cannot load "+n.slice(0,80)))});t.src=n,await e,await Promise.race([t.decode().catch(()=>{}),new Promise(r=>setTimeout(r,1500))]);let i=new on(t);return i.colorSpace=cn,i.anisotropy=8,i.needsUpdate=!0,i}async function bp(){let[n,t,e]=await Promise.all([rb(Zu.mesh),yp(Zu.skin),yp(Zu.hair)]);return xd(n),{skin:t,hair:e,fringe:ba(t,e).fringe}}var me=n=>document.getElementById(n),Ku=(...n)=>new z(...n),bs=[{anchor:"bridge",xyz:[-81.7,30.68,-.22],width:12.75,dir:[-.275,.205,1],pin:"rev",en:{name:"Bridge",desc:"The captain\u2019s chair sits at the center, with the helm and navigation consoles ahead and a curved bank of workstations along the outer wall. A lift opens behind the chair."},ru:{name:"\u041C\u043E\u0441\u0442\u0438\u043A",desc:"\u041A\u0440\u0435\u0441\u043B\u043E \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u0430 \u0432 \u0446\u0435\u043D\u0442\u0440\u0435, \u0434\u0432\u0435 \u043A\u043E\u043D\u0441\u043E\u043B\u0438 \u0440\u0443\u043B\u0435\u0432\u044B\u0445 \u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0438 \u0434\u0443\u0433\u0430 \u0440\u0430\u0431\u043E\u0447\u0438\u0445 \u0441\u0442\u0430\u043D\u0446\u0438\u0439 \u0443 \u0432\u043D\u0435\u0448\u043D\u0435\u0439 \u0441\u0442\u0435\u043D\u044B. \u0417\u0430 \u043A\u0440\u0435\u0441\u043B\u043E\u043C \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0434\u0432\u0435\u0440\u0438 \u043B\u0438\u0444\u0442\u0430."}},{anchor:"decks",xyz:[-78,14,0],width:123,dir:[-.18,.19,1],pin:null,en:{name:"Saucer decks",desc:"Two lifts climb through the middle, with crew on the move between decks. Just two decks fit at the rim of the saucer, but there\u2019s room for more toward the center."},ru:{name:"\u041F\u0430\u043B\u0443\u0431\u044B",desc:"\u0427\u0435\u0440\u0435\u0437 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0443 \u0434\u0438\u0441\u043A\u0430 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442\u0441\u044F \u0434\u0432\u0430 \u043B\u0438\u0444\u0442\u0430, \u044D\u043A\u0438\u043F\u0430\u0436 \u0432 \u043F\u0443\u0442\u0438 \u043C\u0435\u0436\u0434\u0443 \u043F\u0430\u043B\u0443\u0431\u0430\u043C\u0438. \u0423 \u043E\u0431\u043E\u0434\u0430 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432\u0441\u0435\u0433\u043E \u043F\u0430\u0440\u0430 \u0443\u0440\u043E\u0432\u043D\u0435\u0439, \u0431\u043B\u0438\u0436\u0435 \u043A \u0446\u0435\u043D\u0442\u0440\u0443 \u0438\u0445 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0431\u043E\u043B\u044C\u0448\u0435."}},{anchor:"neck",xyz:[-31,-3,2],width:52,dir:[-.29,.12,1],pin:null,en:{name:"Neck",desc:"The sloping neck connects the saucer to the engineering hull. Passageways run behind the red support beams."},ru:{name:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434",desc:"\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u0430\u044F \u0448\u0435\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0436\u0438\u043B\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u0441 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u043C. \u0417\u0430 \u043A\u0440\u0430\u0441\u043D\u044B\u043C\u0438 \u0440\u0430\u043C\u0430\u043C\u0438 \u0432\u0438\u0434\u043D\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u044B \u043C\u0435\u0436\u0434\u0443 \u0441\u0435\u043A\u0446\u0438\u044F\u043C\u0438."}},{anchor:"deflector",xyz:[-59,-31,0],width:48,dir:[-.76,.19,1],pin:"down rev",en:{name:"Deflector",desc:"The copper dish faces forward on the engineering hull. Behind the antenna, concentric rings surround the main conduit."},ru:{name:"\u0414\u0435\u0444\u043B\u0435\u043A\u0442\u043E\u0440",desc:"\u041C\u0435\u0434\u043D\u0430\u044F \u0447\u0430\u0448\u0430 \u043D\u0430 \u043D\u043E\u0441\u0443 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430. \u0417\u0430 \u0430\u043D\u0442\u0435\u043D\u043D\u043E\u0439 \u0432\u0438\u0434\u043D\u044B \u0432\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043B\u044C\u0446\u0430 \u0438 \u043D\u0430\u0447\u0430\u043B\u043E \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u043E\u0439 \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u0438."}},{anchor:"engineering",xyz:[-12,-25.2,0],width:32.6,dir:[-.11,.16,1],pin:null,en:{name:"Main engineering",desc:"A two-level gallery overlooks rows of power units above the pipes that run the length of the engineering hull."},ru:{name:"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u0435",desc:"\u041D\u0430\u0434 \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u044B\u043C\u0438 \u0442\u0440\u0443\u0431\u043E\u043F\u0440\u043E\u0432\u043E\u0434\u0430\u043C\u0438 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0430 \u0434\u0432\u0443\u0445\u044A\u044F\u0440\u0443\u0441\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0441 \u0440\u044F\u0434\u0430\u043C\u0438 \u0441\u0438\u043B\u043E\u0432\u044B\u0445 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043E\u043A."}},{anchor:"hangar",xyz:[41,-29,0],width:44,dir:[.18,.24,1],pin:"down",en:{name:"Shuttle bay",desc:"Shuttlecraft 7 rests on a circular platform. A lift beneath it leads down to the maintenance deck."},ru:{name:"\u0410\u043D\u0433\u0430\u0440",desc:"\u0428\u0430\u0442\u0442\u043B \u2116 7 \u0441\u0442\u043E\u0438\u0442 \u043D\u0430 \u043A\u0440\u0443\u0433\u043B\u043E\u0439 \u043F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0435. \u041F\u043E\u0434 \u043D\u0435\u0439 \u2014 \u043F\u043E\u0434\u044A\u0451\u043C\u043D\u0438\u043A \u0438 \u043D\u0438\u0436\u043D\u044F\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F."}},{anchor:"warp",xyz:[67,31,46],width:161,dir:[-.12,.18,1],pin:"",en:{name:"Warp nacelle",desc:"A Bussard collector sits at the front of the nacelle. Equipment modules and a series of ring-shaped warp coils extend aft."},ru:{name:"\u0412\u0430\u0440\u043F-\u0433\u043E\u043D\u0434\u043E\u043B\u0430",desc:"\u0412 \u043D\u043E\u0441\u043E\u0432\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u2014 \u043A\u043E\u043B\u043B\u0435\u043A\u0442\u043E\u0440 \u0411\u0430\u0441\u0441\u0430\u0440\u0434\u0430. \u0414\u0430\u043B\u044C\u0448\u0435 \u043F\u043E \u043E\u0441\u0438 \u0438\u0434\u0443\u0442 \u0431\u043B\u043E\u043A\u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u0440\u044F\u0434 \u043A\u043E\u043B\u044C\u0446\u0435\u0432\u044B\u0445 \u043A\u0430\u0442\u0443\u0448\u0435\u043A."}},{anchor:"collector",xyz:[5,31,46],width:36,dir:[-.42,.16,1],pin:null,en:{name:"Bussard collector",desc:"Beneath the red dome, ribs fan out around the Bussard collector where it connects to the nacelle."},ru:{name:"\u041A\u043E\u043B\u043B\u0435\u043A\u0442\u043E\u0440",desc:"\u041F\u043E\u0434 \u043A\u0440\u0430\u0441\u043D\u044B\u043C \u043A\u043E\u043B\u043F\u0430\u043A\u043E\u043C \u0432\u0438\u0434\u0435\u043D \u0432\u0435\u0435\u0440 \u0440\u0451\u0431\u0435\u0440 \u0432\u043E\u043A\u0440\u0443\u0433 \u043A\u043E\u043B\u043B\u0435\u043A\u0442\u043E\u0440\u0430 \u0411\u0430\u0441\u0441\u0430\u0440\u0434\u0430 \u0438 \u0443\u0437\u0435\u043B \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043A \u0433\u043E\u043D\u0434\u043E\u043B\u0435."}}],Mp=bs.map(n=>n.anchor),wp="enterprise-cutaway:language",Tp=document.querySelectorAll("#languages button"),sb=Array.from(document.querySelectorAll("[data-ru]"),n=>{let t=n.hasAttribute("aria-label")?"aria-label":n.tagName==="META"?"content":null,e=t?n.getAttribute(t):n.textContent;return i=>{let r=i==="ru"?n.dataset.ru:e;t?n.setAttribute(t,r):n.textContent=r,n.hasAttribute("title")&&(n.title=r)}});function $u(n){if(location.protocol!=="about:")try{history.replaceState(null,"",n)}catch(t){if(t.name!=="SecurityError")throw t}}function ob(){let n=new URLSearchParams(location.search).get("lang");if(n==="ru"||n==="en")return n;try{return localStorage.getItem(wp)==="ru"?"ru":"en"}catch{return"en"}}var $n=ob(),Ia=()=>{};function Ap(){document.documentElement.lang=$n,sb.forEach(n=>n($n)),Tp.forEach(n=>n.setAttribute("aria-pressed",String(n.lang===$n))),Ia()}for(let n of Tp)n.onclick=()=>{$n=n.lang;try{localStorage.setItem(wp,$n)}catch{}let t=new URL(location.href);t.searchParams.has("lang")&&(t.searchParams.set("lang",$n),$u(t)),Ap()};Ap();function Sp(n,t){let e=me("sky"),i=e.getContext("2d");e.width=n,e.height=t;let r=i.createRadialGradient(n*.47,t*.45,0,n*.47,t*.45,Math.max(n,t)*.67);r.addColorStop(0,"#162d42"),r.addColorStop(.57,"#0b1726"),r.addColorStop(1,"#050b13"),i.fillStyle=r,i.fillRect(0,0,n,t);let s=1701,o=()=>(s=s*16807%2147483647)/2147483647;for(let a=0;a<n*t/890;a++){let l=o()*n,c=o()*t;i.fillStyle=`rgba(213,231,255,${.12+o()*.7})`,i.beginPath(),i.arc(l,c,.22+o()**5*.87,0,Math.PI*2),i.fill()}}function ab(){let n=me("scene"),t=new bc({canvas:n,antialias:!0,alpha:!0,preserveDrawingBuffer:!1}),e=new Jr,i=new Ni(-1,1,1,-1,.1,1800),r=new wc(i,n);r.zoomToCursor=!0,r.minZoom=.48,r.enableDamping=!1,r.rotateSpeed=.66;let s=gp();e.add(s.ship);let o=xp(t,e,i,r),a="cut",l=-1,c=!1,h,u,f,d=!0,g=!1,_=[],m=[],p=document.querySelector("aside");function A(D,C){D.setAttribute("aria-pressed",String(C))}bs.forEach(({xyz:D,pin:C},N)=>{let B=String(N+1).padStart(2,"0"),Z=document.createElement("button");if(Z.innerHTML=`<span>${B}</span><span class="section-name"></span>`,Z.onclick=()=>F(N),document.querySelector("nav").append(Z),m.push(Z),C===null)return;let K=document.createElement("button");K.className="pin "+C+(N===6?" warp":""),K.innerHTML='<svg viewBox="0 0 53 43" preserveAspectRatio="none"><path fill="none" d="M0 43L29 0H53"/></svg><b></b>',K.onclick=Z.onclick,me("pins").append(K),_.push([K,Ku(...D),N])});let x=_p(bs,s,F,()=>l);function v(D){if(x.current)return x.caption($n);let{name:C,desc:N}=bs[D][$n];me("num").textContent=($n==="ru"?"\u041E\u0422\u0421\u0415\u041A":"SECTION")+" / "+String(D+1).padStart(2,"0"),me("title").textContent=C,me("desc").textContent=N}Ia=()=>{x.translate($n),m.forEach((D,C)=>D.lastElementChild.textContent=bs[C][$n].name);for(let[D,,C]of _)D.querySelector("b").textContent=bs[C][$n].name.toUpperCase();l>=0?(v(l),m[l].scrollIntoView({block:"nearest",inline:"nearest"})):me("num").textContent=me("title").textContent=me("desc").textContent="",y()},Ia();function y(){if(g&&(document.body.classList.toggle("detail",i.zoom>1.22),s.detail(h*i.zoom/f,i)&&o.touch(),o.draw(s.crew.waiting),w(),me("pins").hidden=!d||l!==-1||i.zoom>1.45,!me("pins").hidden)){let D=[me("tools"),me("crew"),me("side"),me("modes"),document.querySelector("header")].map(C=>C.getBoundingClientRect());for(let[C,N,B]of _){let Z=N.clone().project(i);C.style.setProperty("--reach",Math.max(42,Math.min(h*.071,116))*i.zoom+"px"),C.style.left=(Z.x+1)*h/2+"px",C.style.top=(1-Z.y)*u/2+"px",C.hidden=!1;let K=C.querySelector("b").getBoundingClientRect();C.hidden=K.left<6||K.right>h-8||K.top<(u<570?48:86)||K.bottom>u-(u<570?79:133)||D.some(at=>at.right+12>K.left&&at.left-12<K.right&&at.bottom+8>K.top&&at.top-8<K.bottom),C.hidden||D.push(K)}}}let b=0,S=!1,E=0;function w(){cancelAnimationFrame(b),s.crew.waiting&&(b=requestAnimationFrame(()=>{S=s.crew.work(16)||S;let{waiting:D}=s.crew;(!D||S&&performance.now()-E>160)&&(S&&o.touch(),o.draw(D),S=!1,E=performance.now()),w()}))}function M(D,C,N,B=u<570?15:26){let Z=Ku(...D),K=Ku(...C).normalize().multiplyScalar(700);i.setViewOffset(h,u,0,B,h,u),i.zoom=f/N,i.position.copy(Z).add(K),r.target.copy(Z),i.lookAt(Z),i.updateProjectionMatrix(),r.removeEventListener("change",y),r.update(),r.addEventListener("change",y),y()}function T(D=!1){l>=0&&$u(location.pathname+location.search),l=-1,x.select(null),p.hidden=!0,c=D,m.forEach(C=>A(C,!1)),M([0,0,0],D?[0,0,1]:[-.4,.235,1],f)}function L(D){a=D,s.show(D),o.touch();for(let C of document.querySelectorAll("[data-mode]"))A(C,C.dataset.mode===D);D==="hull"&&l!==-1?T():y()}function F(D,C=null){a==="hull"&&L("cut"),l=D,x.select(C),$u("#"+(C?.path??Mp[D]));let{xyz:N,width:B,dir:Z}=bs[D];if(v(D),p.hidden=!1,m.forEach((K,at)=>A(K,at===D)),m[D].scrollIntoView({block:"nearest",inline:"nearest"}),C)return M(...x.frame(h,u));M(N,Z,Math.max(B,B*h/u*(D===6?.29:D===1?.48:D===0?.58:.71)))}function O(){h=innerWidth,u=innerHeight,Sp(h,u),t.setSize(h,u,!1);let D=u<570?120:245;f=Math.max(h<760?330:346,118*h/Math.max(u-D,140));let C=f*u/h;r.maxZoom=f/.92,Object.assign(i,{left:-f/2,right:f/2,top:C/2,bottom:-C/2}),g=!0,l>=0?F(l,x.current):T(c)}r.addEventListener("change",y),window.addEventListener("resize",O),n.addEventListener("webglcontextlost",o.pause),n.addEventListener("webglcontextrestored",()=>{o.renew(),y()}),me("sky").addEventListener("contextrestored",()=>Sp(h,u));function V(D){i.zoom=Ze.clamp(i.zoom*D,r.minZoom,r.maxZoom),i.updateProjectionMatrix(),y()}me("plus").onclick=()=>V(1.4),me("minus").onclick=()=>V(1/1.4),me("home").onclick=me("close").onclick=()=>T(),me("side").onclick=()=>T(!0),me("labels").onclick=()=>{d=!d,A(me("labels"),d),y()},me("full").hidden=!document.fullscreenEnabled,me("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),me("info").onclick=()=>me("about").showModal(),me("dismiss").onclick=()=>me("dismiss").parentElement.close(),document.querySelectorAll("[data-mode]").forEach(D=>D.onclick=()=>L(D.dataset.mode)),n.addEventListener("dblclick",D=>{let C=new Ko;C.layers.enableAll(),C.setFromCamera({x:D.clientX*2/h-1,y:1-D.clientY*2/u},i);let N=[];e.traverseVisible(K=>{K.isMesh&&N.push(K)});let B=C.intersectObjects(N,!1)[0];if(!B)return;let Z=B.point.clone().sub(r.target);r.target.add(Z),i.position.add(Z),r.update(),V(2)}),window.addEventListener("keydown",D=>{if(!document.querySelector("dialog[open]")){if(x.current&&(D.key==="ArrowLeft"||D.key==="ArrowRight")){D.preventDefault(),x.step(D.key==="ArrowLeft"?-1:1);return}(D.key==="Escape"||D.key==="Home")&&T(),(D.key==="+"||D.key==="=")&&V(1.4),D.key==="-"&&V(1/1.4),/^[1-8]$/.test(D.key)&&F(+D.key-1)}}),L(a),O();function G(){let D=location.hash.slice(1),C=x.find(D),N=Mp.indexOf(D);C?F(C.section,C):N!==-1?F(N):l!==-1&&T()}window.addEventListener("hashchange",G),G(),me("loading").hidden=!0;let H=D=>document.documentElement.dataset.crew=D;bp().then(D=>{o.fringe=D.fringe,s.crew.recruit(D),o.prepare(),H("aboard"),y();let C=globalThis.requestIdleCallback??(N=>setTimeout(N,60));C(function N(){s.crew.idle()&&C(N)})}).catch(D=>{H("ashore"),console.warn("Crew stayed ashore:",D)})}try{ab()}catch(n){Ia=()=>{me("loading").hidden=!1,me("loading").textContent=$n==="ru"?"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C 3D. \u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0432\u043A\u043B\u044E\u0447\u0451\u043D \u043B\u0438 WebGL 2 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.":"Could not load the 3D model. Make sure WebGL 2 is enabled in your browser."},Ia(),console.error(n)}})();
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
