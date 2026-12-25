(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Io="180",lu=0,el=1,cu=2,gc=1,uu=2,qn=3,li=0,cn=1,vn=2,ai=0,xi=1,Lt=2,tl=3,nl=4,hu=5,yi=100,fu=101,du=102,pu=103,mu=104,gu=200,_u=201,vu=202,Mu=203,Oa=204,ka=205,yu=206,Su=207,bu=208,xu=209,Tu=210,Eu=211,wu=212,Au=213,Ru=214,za=0,Ba=1,Ga=2,ss=3,Ha=4,Va=5,Wa=6,Xa=7,_c=0,Cu=1,Pu=2,oi=0,Du=1,Iu=2,Lu=3,vc=4,Uu=5,Nu=6,Fu=7,Mc=300,rs=301,as=302,qa=303,Ya=304,Xr=306,Ns=1e3,ri=1001,Za=1002,Rn=1003,Ou=1004,Qs=1005,Un=1006,Kr=1007,bi=1008,On=1009,yc=1010,Sc=1011,Fs=1012,Lo=1013,Ti=1014,Zn=1015,Xs=1016,Uo=1017,No=1018,Os=1020,bc=35902,xc=35899,Tc=1021,Ec=1022,An=1023,ks=1026,zs=1027,wc=1028,Fo=1029,Ac=1030,Oo=1031,ko=1033,Ur=33776,Nr=33777,Fr=33778,Or=33779,$a=35840,Ka=35841,Ja=35842,ja=35843,Qa=36196,eo=37492,to=37496,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,uo=37816,ho=37817,fo=37818,po=37819,mo=37820,go=37821,_o=36492,vo=36494,Mo=36495,yo=36283,So=36284,bo=36285,xo=36286,ku=3200,zu=3201,Rc=0,Bu=1,si="",an="srgb",os="srgb-linear",Br="linear",Tt="srgb",Ii=7680,il=519,Gu=512,Hu=513,Vu=514,Cc=515,Wu=516,Xu=517,qu=518,Yu=519,To=35044,sl="300 es",Nn=2e3,Gr=2001;class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rl=1234567;const Ps=Math.PI/180,Bs=180/Math.PI;function Fn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function zo(i,e){return(i%e+e)%e}function Zu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $u(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function Ku(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function Ju(i,e=1){return e-Math.abs(zo(i,e*2)-e)}function ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function eh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function th(i,e){return i+Math.random()*(e-i)}function nh(i){return i*(.5-Math.random())}function ih(i){i!==void 0&&(rl=i);let e=rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sh(i){return i*Ps}function rh(i){return i*Bs}function ah(i){return(i&i-1)===0&&i!==0}function oh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ch(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),u=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),l=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*h,u*f,u*d,a*c);break;case"YZY":i.set(u*d,a*h,u*f,a*c);break;case"ZXZ":i.set(u*f,u*d,a*h,a*c);break;case"XZX":i.set(a*h,u*_,u*l,a*c);break;case"YXY":i.set(u*l,a*h,u*_,a*c);break;case"ZYZ":i.set(u*_,u*l,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const er={DEG2RAD:Ps,RAD2DEG:Bs,generateUUID:Fn,clamp:ut,euclideanModulo:zo,mapLinear:Zu,inverseLerp:$u,lerp:Ds,damp:Ku,pingpong:Ju,smoothstep:ju,smootherstep:Qu,randInt:eh,randFloat:th,randFloatSpread:nh,seededRandom:ih,degToRad:sh,radToDeg:rh,isPowerOfTwo:ah,ceilPowerOfTwo:oh,floorPowerOfTwo:lh,setQuaternionFromProperEuler:ch,normalize:bt,denormalize:wn};class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let u=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const d=r[o+0],l=r[o+1],_=r[o+2],b=r[o+3];if(a===0){e[t+0]=u,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=l,e[t+2]=_,e[t+3]=b;return}if(f!==b||u!==d||c!==l||h!==_){let v=1-a;const m=u*d+c*l+h*_+f*b,g=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const D=Math.sqrt(M),I=Math.atan2(D,m*g);v=Math.sin(v*I)/D,a=Math.sin(a*I)/D}const y=a*g;if(u=u*v+d*y,c=c*v+l*y,h=h*v+_*y,f=f*v+b*y,v===1-a){const D=1/Math.sqrt(u*u+c*c+h*h+f*f);u*=D,c*=D,h*=D,f*=D}}e[t]=u,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],u=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],l=r[o+2],_=r[o+3];return e[t]=a*_+h*f+u*l-c*d,e[t+1]=u*_+h*d+c*f-a*l,e[t+2]=c*_+h*l+a*d-u*f,e[t+3]=h*_-a*f-u*d-c*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,u=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=u(n/2),l=u(s/2),_=u(r/2);switch(o){case"XYZ":this._x=d*h*f+c*l*_,this._y=c*l*f-d*h*_,this._z=c*h*_+d*l*f,this._w=c*h*f-d*l*_;break;case"YXZ":this._x=d*h*f+c*l*_,this._y=c*l*f-d*h*_,this._z=c*h*_-d*l*f,this._w=c*h*f+d*l*_;break;case"ZXY":this._x=d*h*f-c*l*_,this._y=c*l*f+d*h*_,this._z=c*h*_+d*l*f,this._w=c*h*f-d*l*_;break;case"ZYX":this._x=d*h*f-c*l*_,this._y=c*l*f+d*h*_,this._z=c*h*_-d*l*f,this._w=c*h*f+d*l*_;break;case"YZX":this._x=d*h*f+c*l*_,this._y=c*l*f+d*h*_,this._z=c*h*_-d*l*f,this._w=c*h*f-d*l*_;break;case"XZY":this._x=d*h*f-c*l*_,this._y=c*l*f-d*h*_,this._z=c*h*_+d*l*f,this._w=c*h*f+d*l*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],u=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){const l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(h-u)*l,this._y=(r-c)*l,this._z=(o-s)*l}else if(n>a&&n>f){const l=2*Math.sqrt(1+n-a-f);this._w=(h-u)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+c)/l}else if(a>f){const l=2*Math.sqrt(1+a-n-f);this._w=(r-c)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(u+h)/l}else{const l=2*Math.sqrt(1+f-n-a);this._w=(o-s)/l,this._x=(r+c)/l,this._y=(u+h)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,u=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*u,this._y=s*h+o*u+r*a-n*c,this._z=r*h+o*c+n*u-s*a,this._w=o*h-n*a-s*u-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const u=1-a*a;if(u<=Number.EPSILON){const l=1-t;return this._w=l*o+t*this._w,this._x=l*n+t*this._x,this._y=l*s+t*this._y,this._z=l*r+t*this._z,this.normalize(),this}const c=Math.sqrt(u),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,u=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+u*c+o*f-a*h,this.y=n+u*h+a*c-r*f,this.z=s+u*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,u=t.z;return this.x=s*u-r*a,this.y=r*o-n*u,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jr.copy(this).projectOnVector(e),this.sub(Jr)}reflect(e){return this.sub(Jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jr=new H,al=new qs;class at{constructor(e,t,n,s,r,o,a,u,c){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,u,c)}set(e,t,n,s,r,o,a,u,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=u,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],u=n[6],c=n[1],h=n[4],f=n[7],d=n[2],l=n[5],_=n[8],b=s[0],v=s[3],m=s[6],g=s[1],M=s[4],y=s[7],D=s[2],I=s[5],k=s[8];return r[0]=o*b+a*g+u*D,r[3]=o*v+a*M+u*I,r[6]=o*m+a*y+u*k,r[1]=c*b+h*g+f*D,r[4]=c*v+h*M+f*I,r[7]=c*m+h*y+f*k,r[2]=d*b+l*g+_*D,r[5]=d*v+l*M+_*I,r[8]=d*m+l*y+_*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*u+s*r*c-s*o*u}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*u-h*r,l=c*r-o*u,_=t*f+n*d+s*l;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/_;return e[0]=f*b,e[1]=(s*c-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(h*t-s*u)*b,e[5]=(s*r-a*t)*b,e[6]=l*b,e[7]=(n*u-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const u=Math.cos(r),c=Math.sin(r);return this.set(n*u,n*c,-n*(u*o+c*a)+o+e,-s*c,s*u,-s*(-c*o+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jr.makeScale(e,t)),this}rotate(e){return this.premultiply(jr.makeRotation(-e)),this}translate(e,t){return this.premultiply(jr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jr=new at;function Pc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uh(){const i=Hr("canvas");return i.style.display="block",i}const ol={};function Gs(i){i in ol||(ol[i]=!0,console.warn(i))}function hh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const ll=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fh(){const i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:e,whitePoint:n,transfer:Br,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const mt=fh();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class dh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Li===void 0&&(Li=Hr("canvas")),Li.width=e.width,Li.height=e.height;const s=Li.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ph=0;class Bo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qr(s[o].image)):r.push(Qr(s[o]))}else r=Qr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mh=0;const ea=new H;class jt extends us{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=ri,s=ri,r=Un,o=bi,a=An,u=On,c=jt.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=Fn(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=u,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ns:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ns:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Mc;jt.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,n=0,s=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const u=e.elements,c=u[0],h=u[4],f=u[8],d=u[1],l=u[5],_=u[9],b=u[2],v=u[6],m=u[10];if(Math.abs(h-d)<.01&&Math.abs(f-b)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+b)<.1&&Math.abs(_+v)<.1&&Math.abs(c+l+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(l+1)/2,D=(m+1)/2,I=(h+d)/4,k=(f+b)/4,G=(_+v)/4;return M>y&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=I/n,r=k/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=G/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=k/r,s=G/r),this.set(n,s,r,t),this}let g=Math.sqrt((v-_)*(v-_)+(f-b)*(f-b)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-_)/g,this.y=(f-b)/g,this.z=(d-h)/g,this.w=Math.acos((c+l+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gh extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new jt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends gh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Dc extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _h extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ys{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),nr.subVectors(this.max,Ms),Ui.subVectors(e.a,Ms),Ni.subVectors(e.b,Ms),Fi.subVectors(e.c,Ms),jn.subVectors(Ni,Ui),Qn.subVectors(Fi,Ni),hi.subVectors(Ui,Fi);let t=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-hi.z,hi.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,hi.z,0,-hi.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-hi.y,hi.x,0];return!ta(t,Ui,Ni,Fi,nr)||(t=[1,0,0,0,1,0,0,0,1],!ta(t,Ui,Ni,Fi,nr))?!1:(ir.crossVectors(jn,Qn),t=[ir.x,ir.y,ir.z],ta(t,Ui,Ni,Fi,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gn=[new H,new H,new H,new H,new H,new H,new H,new H],bn=new H,tr=new Ys,Ui=new H,Ni=new H,Fi=new H,jn=new H,Qn=new H,hi=new H,Ms=new H,nr=new H,ir=new H,fi=new H;function ta(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fi.fromArray(i,r);const a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),u=e.dot(fi),c=t.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(u,c,h),Math.min(u,c,h))>a)return!1}return!0}const vh=new Ys,ys=new H,na=new H;class qr{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):vh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);const t=ys.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(na)),this.expandByPoint(ys.copy(e.center).sub(na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Hn=new H,ia=new H,sr=new H,ei=new H,sa=new H,rr=new H,ra=new H;class Ic{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ia.copy(e).add(t).multiplyScalar(.5),sr.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(ia);const r=e.distanceTo(t)*.5,o=-this.direction.dot(sr),a=ei.dot(this.direction),u=-ei.dot(sr),c=ei.lengthSq(),h=Math.abs(1-o*o);let f,d,l,_;if(h>0)if(f=o*u-a,d=o*a-u,_=r*h,f>=0)if(d>=-_)if(d<=_){const b=1/h;f*=b,d*=b,l=f*(f+o*d+2*a)+d*(o*f+d+2*u)+c}else d=r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*u)+c;else d=-r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*u)+c;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-u),r),l=-f*f+d*(d+2*u)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-u),r),l=d*(d+2*u)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-u),r),l=-f*f+d*(d+2*u)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ia).addScaledVector(sr,d),l}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,u;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,u=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,u=(e.min.z-d.z)*f),n>u||a>s)||((a>n||n!==n)&&(n=a),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){sa.subVectors(t,e),rr.subVectors(n,e),ra.crossVectors(sa,rr);let o=this.direction.dot(ra),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,e);const u=a*this.direction.dot(rr.crossVectors(ei,rr));if(u<0)return null;const c=a*this.direction.dot(sa.cross(ei));if(c<0||u+c>o)return null;const h=-a*ei.dot(ra);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,n,s,r,o,a,u,c,h,f,d,l,_,b,v){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,u,c,h,f,d,l,_,b,v)}set(e,t,n,s,r,o,a,u,c,h,f,d,l,_,b,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=u,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=l,m[7]=_,m[11]=b,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),o=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=o*h,l=o*f,_=a*h,b=a*f;t[0]=u*h,t[4]=-u*f,t[8]=c,t[1]=l+_*c,t[5]=d-b*c,t[9]=-a*u,t[2]=b-d*c,t[6]=_+l*c,t[10]=o*u}else if(e.order==="YXZ"){const d=u*h,l=u*f,_=c*h,b=c*f;t[0]=d+b*a,t[4]=_*a-l,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=l*a-_,t[6]=b+d*a,t[10]=o*u}else if(e.order==="ZXY"){const d=u*h,l=u*f,_=c*h,b=c*f;t[0]=d-b*a,t[4]=-o*f,t[8]=_+l*a,t[1]=l+_*a,t[5]=o*h,t[9]=b-d*a,t[2]=-o*c,t[6]=a,t[10]=o*u}else if(e.order==="ZYX"){const d=o*h,l=o*f,_=a*h,b=a*f;t[0]=u*h,t[4]=_*c-l,t[8]=d*c+b,t[1]=u*f,t[5]=b*c+d,t[9]=l*c-_,t[2]=-c,t[6]=a*u,t[10]=o*u}else if(e.order==="YZX"){const d=o*u,l=o*c,_=a*u,b=a*c;t[0]=u*h,t[4]=b-d*f,t[8]=_*f+l,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=l*f+_,t[10]=d-b*f}else if(e.order==="XZY"){const d=o*u,l=o*c,_=a*u,b=a*c;t[0]=u*h,t[4]=-f,t[8]=c*h,t[1]=d*f+b,t[5]=o*h,t[9]=l*f-_,t[2]=_*f-l,t[6]=a*h,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mh,e,yh)}lookAt(e,t,n){const s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ti.crossVectors(n,un),ti.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ti.crossVectors(n,un)),ti.normalize(),ar.crossVectors(un,ti),s[0]=ti.x,s[4]=ar.x,s[8]=un.x,s[1]=ti.y,s[5]=ar.y,s[9]=un.y,s[2]=ti.z,s[6]=ar.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],u=n[8],c=n[12],h=n[1],f=n[5],d=n[9],l=n[13],_=n[2],b=n[6],v=n[10],m=n[14],g=n[3],M=n[7],y=n[11],D=n[15],I=s[0],k=s[4],G=s[8],w=s[12],p=s[1],B=s[5],Z=s[9],q=s[13],le=s[2],se=s[6],ie=s[10],de=s[14],ne=s[3],Me=s[7],Se=s[11],we=s[15];return r[0]=o*I+a*p+u*le+c*ne,r[4]=o*k+a*B+u*se+c*Me,r[8]=o*G+a*Z+u*ie+c*Se,r[12]=o*w+a*q+u*de+c*we,r[1]=h*I+f*p+d*le+l*ne,r[5]=h*k+f*B+d*se+l*Me,r[9]=h*G+f*Z+d*ie+l*Se,r[13]=h*w+f*q+d*de+l*we,r[2]=_*I+b*p+v*le+m*ne,r[6]=_*k+b*B+v*se+m*Me,r[10]=_*G+b*Z+v*ie+m*Se,r[14]=_*w+b*q+v*de+m*we,r[3]=g*I+M*p+y*le+D*ne,r[7]=g*k+M*B+y*se+D*Me,r[11]=g*G+M*Z+y*ie+D*Se,r[15]=g*w+M*q+y*de+D*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],u=e[9],c=e[13],h=e[2],f=e[6],d=e[10],l=e[14],_=e[3],b=e[7],v=e[11],m=e[15];return _*(+r*u*f-s*c*f-r*a*d+n*c*d+s*a*l-n*u*l)+b*(+t*u*l-t*c*d+r*o*d-s*o*l+s*c*h-r*u*h)+v*(+t*c*f-t*a*l-r*o*f+n*o*l+r*a*h-n*c*h)+m*(-s*a*h-t*u*f+t*a*d+s*o*f-n*o*d+n*u*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],c=e[7],h=e[8],f=e[9],d=e[10],l=e[11],_=e[12],b=e[13],v=e[14],m=e[15],g=f*v*c-b*d*c+b*u*l-a*v*l-f*u*m+a*d*m,M=_*d*c-h*v*c-_*u*l+o*v*l+h*u*m-o*d*m,y=h*b*c-_*f*c+_*a*l-o*b*l-h*a*m+o*f*m,D=_*f*u-h*b*u-_*a*d+o*b*d+h*a*v-o*f*v,I=t*g+n*M+s*y+r*D;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/I;return e[0]=g*k,e[1]=(b*d*r-f*v*r-b*s*l+n*v*l+f*s*m-n*d*m)*k,e[2]=(a*v*r-b*u*r+b*s*c-n*v*c-a*s*m+n*u*m)*k,e[3]=(f*u*r-a*d*r-f*s*c+n*d*c+a*s*l-n*u*l)*k,e[4]=M*k,e[5]=(h*v*r-_*d*r+_*s*l-t*v*l-h*s*m+t*d*m)*k,e[6]=(_*u*r-o*v*r-_*s*c+t*v*c+o*s*m-t*u*m)*k,e[7]=(o*d*r-h*u*r+h*s*c-t*d*c-o*s*l+t*u*l)*k,e[8]=y*k,e[9]=(_*f*r-h*b*r-_*n*l+t*b*l+h*n*m-t*f*m)*k,e[10]=(o*b*r-_*a*r+_*n*c-t*b*c-o*n*m+t*a*m)*k,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*l-t*a*l)*k,e[12]=D*k,e[13]=(h*b*s-_*f*s+_*n*d-t*b*d-h*n*v+t*f*v)*k,e[14]=(_*a*s-o*b*s-_*n*u+t*b*u+o*n*v-t*a*v)*k,e[15]=(o*f*s-h*a*s+h*n*u-t*f*u-o*n*d+t*a*d)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,u=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*u,c*u+s*a,0,c*a+s*u,h*a+n,h*u-s*o,0,c*u-s*a,h*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,u=t._w,c=r+r,h=o+o,f=a+a,d=r*c,l=r*h,_=r*f,b=o*h,v=o*f,m=a*f,g=u*c,M=u*h,y=u*f,D=n.x,I=n.y,k=n.z;return s[0]=(1-(b+m))*D,s[1]=(l+y)*D,s[2]=(_-M)*D,s[3]=0,s[4]=(l-y)*I,s[5]=(1-(d+m))*I,s[6]=(v+g)*I,s[7]=0,s[8]=(_+M)*k,s[9]=(v-g)*k,s[10]=(1-(d+b))*k,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Oi.set(s[0],s[1],s[2]).length();const o=Oi.set(s[4],s[5],s[6]).length(),a=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);const c=1/r,h=1/o,f=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Nn,u=!1){const c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),l=(n+s)/(n-s);let _,b;if(u)_=r/(o-r),b=o*r/(o-r);else if(a===Nn)_=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Gr)_=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Nn,u=!1){const c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),l=-(n+s)/(n-s);let _,b;if(u)_=1/(o-r),b=o/(o-r);else if(a===Nn)_=-2/(o-r),b=-(o+r)/(o-r);else if(a===Gr)_=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=l,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Oi=new H,xn=new At,Mh=new H(0,0,0),yh=new H(1,1,1),ti=new H,ar=new H,un=new H,ul=new At,hl=new qs;class kn{constructor(e=0,t=0,n=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],u=s[1],c=s[5],h=s[9],f=s[2],d=s[6],l=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sh=0;const fl=new H,ki=new qs,Vn=new At,or=new H,Ss=new H,bh=new H,xh=new qs,dl=new H(1,0,0),pl=new H(0,1,0),ml=new H(0,0,1),gl={type:"added"},Th={type:"removed"},zi={type:"childadded",child:null},aa={type:"childremoved",child:null};class Ht extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new H,t=new kn,n=new qs,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new at}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return fl.copy(e).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?or.copy(e):or.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ss,or,this.up):Vn.lookAt(or,Ss,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Vn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Th),aa.child=e,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,bh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const u=a.shapes;if(Array.isArray(u))for(let c=0,h=u.length;c<h;c++){const f=u[c];r(e.shapes,f)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let u=0,c=this.material.length;u<c;u++)a.push(r(e.materials,this.material[u]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const u=this.animations[a];s.animations.push(r(e.animations,u))}}if(t){const a=o(e.geometries),u=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),l=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),l.length>0&&(n.animations=l),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const u=[];for(const c in a){const h=a[c];delete h.metadata,u.push(h)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ht.DEFAULT_UP=new H(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new H,Wn=new H,oa=new H,Xn=new H,Bi=new H,Gi=new H,_l=new H,la=new H,ca=new H,ua=new H,ha=new Et,fa=new Et,da=new Et;class Mn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),Wn.subVectors(n,t),oa.subVectors(e,t);const o=Tn.dot(Tn),a=Tn.dot(Wn),u=Tn.dot(oa),c=Wn.dot(Wn),h=Wn.dot(oa),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,l=(c*u-a*h)*d,_=(o*h-a*u)*d;return r.set(1-l-_,_,l)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,o,a,u){return this.getBarycoord(e,t,n,s,Xn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Xn.x),u.addScaledVector(o,Xn.y),u.addScaledVector(a,Xn.z),u)}static getInterpolatedAttribute(e,t,n,s,r,o){return ha.setScalar(0),fa.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),da.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ha,r.x),o.addScaledVector(fa,r.y),o.addScaledVector(da,r.z),o}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),Wn.subVectors(e,t),Tn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Tn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Mn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Bi.subVectors(s,n),Gi.subVectors(r,n),la.subVectors(e,n);const u=Bi.dot(la),c=Gi.dot(la);if(u<=0&&c<=0)return t.copy(n);ca.subVectors(e,s);const h=Bi.dot(ca),f=Gi.dot(ca);if(h>=0&&f<=h)return t.copy(s);const d=u*f-h*c;if(d<=0&&u>=0&&h<=0)return o=u/(u-h),t.copy(n).addScaledVector(Bi,o);ua.subVectors(e,r);const l=Bi.dot(ua),_=Gi.dot(ua);if(_>=0&&l<=_)return t.copy(r);const b=l*c-u*_;if(b<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Gi,a);const v=h*_-l*f;if(v<=0&&f-h>=0&&l-_>=0)return _l.subVectors(r,s),a=(f-h)/(f-h+(l-_)),t.copy(s).addScaledVector(_l,a);const m=1/(v+b+d);return o=b*m,a=d*m,t.copy(n).addScaledVector(Bi,o).addScaledVector(Gi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},lr={h:0,s:0,l:0};function pa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=zo(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=pa(o,r,e+1/3),this.g=pa(o,r,e),this.b=pa(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const n=Uc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return mt.workingToColorSpace(Yt.copy(this),e),Math.round(ut(Yt.r*255,0,255))*65536+Math.round(ut(Yt.g*255,0,255))*256+Math.round(ut(Yt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Yt.copy(this),t);const n=Yt.r,s=Yt.g,r=Yt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let u,c;const h=(a+o)/2;if(a===o)u=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:u=(s-r)/f+(s<r?6:0);break;case s:u=(r-n)/f+2;break;case r:u=(n-s)/f+4;break}u/=6}return e.h=u,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=an){mt.workingToColorSpace(Yt.copy(this),e);const t=Yt.r,n=Yt.g,s=Yt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(lr);const n=Ds(ni.h,lr.h,t),s=Ds(ni.s,lr.s,t),r=Ds(ni.l,lr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new st;st.NAMES=Uc;let Eh=0;class Ri extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=xi,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=ka,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const u=r[a];delete u.metadata,o.push(u)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class _n extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new H,cr=new Te;let wh=0;class yn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=To,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==To&&(e.usage=this.usage),e}}class Nc extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fc extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ah=0;const gn=new At,ma=new Ht,Hi=new H,hn=new Ys,bs=new Ys,Bt=new H;class Gt extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pc(e)?Fc:Nc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return ma.lookAt(e),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(hn.min,bs.min),hn.expandByPoint(Bt),Bt.addVectors(hn.max,bs.max),hn.expandByPoint(Bt)):(hn.expandByPoint(bs.min),hn.expandByPoint(bs.max))}hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],u=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bt.fromBufferAttribute(a,c),u&&(Hi.fromBufferAttribute(e,c),Bt.add(Hi)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],u=[];for(let G=0;G<n.count;G++)a[G]=new H,u[G]=new H;const c=new H,h=new H,f=new H,d=new Te,l=new Te,_=new Te,b=new H,v=new H;function m(G,w,p){c.fromBufferAttribute(n,G),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,p),d.fromBufferAttribute(r,G),l.fromBufferAttribute(r,w),_.fromBufferAttribute(r,p),h.sub(c),f.sub(c),l.sub(d),_.sub(d);const B=1/(l.x*_.y-_.x*l.y);isFinite(B)&&(b.copy(h).multiplyScalar(_.y).addScaledVector(f,-l.y).multiplyScalar(B),v.copy(f).multiplyScalar(l.x).addScaledVector(h,-_.x).multiplyScalar(B),a[G].add(b),a[w].add(b),a[p].add(b),u[G].add(v),u[w].add(v),u[p].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let G=0,w=g.length;G<w;++G){const p=g[G],B=p.start,Z=p.count;for(let q=B,le=B+Z;q<le;q+=3)m(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const M=new H,y=new H,D=new H,I=new H;function k(G){D.fromBufferAttribute(s,G),I.copy(D);const w=a[G];M.copy(w),M.sub(D.multiplyScalar(D.dot(w))).normalize(),y.crossVectors(I,w);const B=y.dot(u[G])<0?-1:1;o.setXYZW(G,M.x,M.y,M.z,B)}for(let G=0,w=g.length;G<w;++G){const p=g[G],B=p.start,Z=p.count;for(let q=B,le=B+Z;q<le;q+=3)k(e.getX(q+0)),k(e.getX(q+1)),k(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,l=n.count;d<l;d++)n.setXYZ(d,0,0,0);const s=new H,r=new H,o=new H,a=new H,u=new H,c=new H,h=new H,f=new H;if(e)for(let d=0,l=e.count;d<l;d+=3){const _=e.getX(d+0),b=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,v),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,_),u.fromBufferAttribute(n,b),c.fromBufferAttribute(n,v),a.add(h),u.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,u.x,u.y,u.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,l=t.count;d<l;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,u){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(u.length*h);let l=0,_=0;for(let b=0,v=u.length;b<v;b++){a.isInterleavedBufferAttribute?l=u[b]*a.data.stride+a.offset:l=u[b]*h;for(let m=0;m<h;m++)d[_++]=c[l++]}return new yn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,n=this.index.array,s=this.attributes;for(const a in s){const u=s[a],c=e(u,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const u=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],l=e(d,n);u.push(l)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,u=o.length;a<u;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const c in u)u[c]!==void 0&&(e[c]=u[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const c=n[u];e.data.attributes[u]=c.toJSON(e.data)}const s={};let r=!1;for(const u in this.morphAttributes){const c=this.morphAttributes[u],h=[];for(let f=0,d=c.length;f<d;f++){const l=c[f];h.push(l.toJSON(e.data))}h.length>0&&(s[u]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,l=f.length;d<l;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new At,di=new Ic,ur=new qr,Ml=new H,hr=new H,fr=new H,dr=new H,ga=new H,pr=new H,yl=new H,mr=new H;class ct extends Ht{constructor(e=new Gt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){pr.set(0,0,0);for(let u=0,c=r.length;u<c;u++){const h=a[u],f=r[u];h!==0&&(ga.fromBufferAttribute(f,e),o?pr.addScaledVector(ga,h):pr.addScaledVector(ga.sub(t),h))}t.add(pr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),di.copy(e.ray).recast(e.near),!(ur.containsPoint(di.origin)===!1&&(di.intersectSphere(ur,Ml)===null||di.origin.distanceToSquared(Ml)>(e.far-e.near)**2))&&(vl.copy(r).invert(),di.copy(e.ray).applyMatrix4(vl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,u=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,b=d.length;_<b;_++){const v=d[_],m=o[v.materialIndex],g=Math.max(v.start,l.start),M=Math.min(a.count,Math.min(v.start+v.count,l.start+l.count));for(let y=g,D=M;y<D;y+=3){const I=a.getX(y),k=a.getX(y+1),G=a.getX(y+2);s=gr(this,m,e,n,c,h,f,I,k,G),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const _=Math.max(0,l.start),b=Math.min(a.count,l.start+l.count);for(let v=_,m=b;v<m;v+=3){const g=a.getX(v),M=a.getX(v+1),y=a.getX(v+2);s=gr(this,o,e,n,c,h,f,g,M,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let _=0,b=d.length;_<b;_++){const v=d[_],m=o[v.materialIndex],g=Math.max(v.start,l.start),M=Math.min(u.count,Math.min(v.start+v.count,l.start+l.count));for(let y=g,D=M;y<D;y+=3){const I=y,k=y+1,G=y+2;s=gr(this,m,e,n,c,h,f,I,k,G),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const _=Math.max(0,l.start),b=Math.min(u.count,l.start+l.count);for(let v=_,m=b;v<m;v+=3){const g=v,M=v+1,y=v+2;s=gr(this,o,e,n,c,h,f,g,M,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function Rh(i,e,t,n,s,r,o,a){let u;if(e.side===cn?u=n.intersectTriangle(o,r,s,!0,a):u=n.intersectTriangle(s,r,o,e.side===li,a),u===null)return null;mr.copy(a),mr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(mr);return c<t.near||c>t.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,e,t,n,s,r,o,a,u,c){i.getVertexPosition(a,hr),i.getVertexPosition(u,fr),i.getVertexPosition(c,dr);const h=Rh(i,e,t,n,hr,fr,dr,yl);if(h){const f=new H;Mn.getBarycoord(yl,hr,fr,dr,f),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,u,c,f,new Te)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,a,u,c,f,new Te)),o&&(h.normal=Mn.getInterpolatedAttribute(o,a,u,c,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:u,c,normal:new H,materialIndex:0};Mn.getNormal(hr,fr,dr,d.normal),h.face=d,h.barycoord=f}return h}class ci extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const u=[],c=[],h=[],f=[];let d=0,l=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function _(b,v,m,g,M,y,D,I,k,G,w){const p=y/k,B=D/G,Z=y/2,q=D/2,le=I/2,se=k+1,ie=G+1;let de=0,ne=0;const Me=new H;for(let Se=0;Se<ie;Se++){const we=Se*B-q;for(let Fe=0;Fe<se;Fe++){const Ge=Fe*p-Z;Me[b]=Ge*g,Me[v]=we*M,Me[m]=le,c.push(Me.x,Me.y,Me.z),Me[b]=0,Me[v]=0,Me[m]=I>0?1:-1,h.push(Me.x,Me.y,Me.z),f.push(Fe/k),f.push(1-Se/G),de+=1}}for(let Se=0;Se<G;Se++)for(let we=0;we<k;we++){const Fe=d+we+se*Se,Ge=d+we+se*(Se+1),Ke=d+(we+1)+se*(Se+1),Ye=d+(we+1)+se*Se;u.push(Fe,Ge,Ye),u.push(Ge,Ke,Ye),ne+=6}a.addGroup(l,ne,w),l+=ne,d+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ls(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Jt(i){const e={};for(let t=0;t<i.length;t++){const n=ls(i[t]);for(const s in n)e[s]=n[s]}return e}function Ch(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Ph={clone:ls,merge:Jt};var Dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dh,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Ch(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class kc extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new H,Sl=new Te,bl=new Te;class dn extends kc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,Sl,bl),t.subVectors(bl,Sl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/u,t-=o.offsetY*n/c,s*=o.width/u,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vi=-90,Wi=1;class Lh extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(Vi,Wi,e,t);s.layers=this.layers,this.add(s);const r=new dn(Vi,Wi,e,t);r.layers=this.layers,this.add(r);const o=new dn(Vi,Wi,e,t);o.layers=this.layers,this.add(o);const a=new dn(Vi,Wi,e,t);a.layers=this.layers,this.add(a);const u=new dn(Vi,Wi,e,t);u.layers=this.layers,this.add(u);const c=new dn(Vi,Wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,u]=t;for(const c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,u,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,l),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class zc extends jt{constructor(e=[],t=rs,n,s,r,o,a,u,c,h){super(e,t,n,s,r,o,a,u,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Uh extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ai});r.uniforms.tEquirect.value=t;const o=new ct(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=Un),new Lh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Qe extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nh={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,u=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const b of e.hand.values()){const v=t.getJointPose(b,n),m=this._getHandJoint(c,b);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),l=.02,_=.005;c.inputState.pinching&&d>l+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=l-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nh)))}return a!==null&&(a.visible=s!==null),u!==null&&(u.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Go{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(e),this.density=t}clone(){return new Go(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fh extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Oh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=To,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kt=new H;class Vr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class on extends Ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Xi;const xs=new H,qi=new H,Yi=new H,Zi=new Te,Ts=new Te,Bc=new At,_r=new H,Es=new H,vr=new H,xl=new Te,va=new Te,Tl=new Te;class Zt extends Ht{constructor(e=new on){if(super(),this.isSprite=!0,this.type="Sprite",Xi===void 0){Xi=new Gt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oh(t,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new Vr(n,3,0,!1)),Xi.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=Xi,this.material=e,this.center=new Te(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qi.setFromMatrixScale(this.matrixWorld),Bc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qi.multiplyScalar(-Yi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Mr(_r.set(-.5,-.5,0),Yi,o,qi,s,r),Mr(Es.set(.5,-.5,0),Yi,o,qi,s,r),Mr(vr.set(.5,.5,0),Yi,o,qi,s,r),xl.set(0,0),va.set(1,0),Tl.set(1,1);let a=e.ray.intersectTriangle(_r,Es,vr,!1,xs);if(a===null&&(Mr(Es.set(-.5,.5,0),Yi,o,qi,s,r),va.set(0,1),a=e.ray.intersectTriangle(_r,vr,Es,!1,xs),a===null))return;const u=e.ray.origin.distanceTo(xs);u<e.near||u>e.far||t.push({distance:u,point:xs.clone(),uv:Mn.getInterpolation(xs,_r,Es,vr,xl,va,Tl,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Mr(i,e,t,n,s,r){Zi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ts.x=r*Zi.x-s*Zi.y,Ts.y=s*Zi.x+r*Zi.y):Ts.copy(Zi),i.copy(e),i.x+=Ts.x,i.y+=Ts.y,i.applyMatrix4(Bc)}const Ma=new H,kh=new H,zh=new at;class vi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ma.subVectors(n,t).cross(kh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ma),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||zh.getNormalMatrix(e),s=this.coplanarPoint(Ma).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new qr,Bh=new Te(.5,.5),yr=new H;class Ho{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],u=r[2],c=r[3],h=r[4],f=r[5],d=r[6],l=r[7],_=r[8],b=r[9],v=r[10],m=r[11],g=r[12],M=r[13],y=r[14],D=r[15];if(s[0].setComponents(c-o,l-h,m-_,D-g).normalize(),s[1].setComponents(c+o,l+h,m+_,D+g).normalize(),s[2].setComponents(c+a,l+f,m+b,D+M).normalize(),s[3].setComponents(c-a,l-f,m-b,D-M).normalize(),n)s[4].setComponents(u,d,v,y).normalize(),s[5].setComponents(c-u,l-d,m-v,D-y).normalize();else if(s[4].setComponents(c-u,l-d,m-v,D-y).normalize(),t===Nn)s[5].setComponents(c+u,l+d,m+v,D+y).normalize();else if(t===Gr)s[5].setComponents(u,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);const t=Bh.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(yr.x=s.normal.x>0?e.max.x:e.min.x,yr.y=s.normal.y>0?e.max.y:e.min.y,yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gc extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const El=new At,Eo=new Ic,Sr=new qr,br=new H;class Gh extends Ht{constructor(e=new Gt,t=new Gc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=r,e.ray.intersectsSphere(Sr)===!1)return;El.copy(s).invert(),Eo.copy(e.ray).applyMatrix4(El);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),l=Math.min(c.count,o.start+o.count);for(let _=d,b=l;_<b;_++){const v=c.getX(_);br.fromBufferAttribute(f,v),wl(br,v,u,s,e,t,this)}}else{const d=Math.max(0,o.start),l=Math.min(f.count,o.start+o.count);for(let _=d,b=l;_<b;_++)br.fromBufferAttribute(f,_),wl(br,_,u,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function wl(i,e,t,n,s,r,o){const a=Eo.distanceSqToPoint(i);if(a<t){const u=new H;Eo.closestPointToPoint(i,u),u.applyMatrix4(n);const c=s.ray.origin.distanceTo(u);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Hh extends jt{constructor(e,t,n,s,r,o,a,u,c){super(e,t,n,s,r,o,a,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hc extends jt{constructor(e,t,n=Ti,s,r,o,a=Rn,u=Rn,c,h=ks,f=1){if(h!==ks&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,r,o,a,u,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Vc extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vo extends Gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],u=[],c=new H,h=new Te;o.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const l=n+f/t*s;c.x=e*Math.cos(l),c.y=e*Math.sin(l),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,u.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rn extends Gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:u};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],l=[];let _=0;const b=[],v=n/2;let m=0;g(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(l,2));function g(){const y=new H,D=new H;let I=0;const k=(t-e)/n;for(let G=0;G<=r;G++){const w=[],p=G/r,B=p*(t-e)+e;for(let Z=0;Z<=s;Z++){const q=Z/s,le=q*u+a,se=Math.sin(le),ie=Math.cos(le);D.x=B*se,D.y=-p*n+v,D.z=B*ie,f.push(D.x,D.y,D.z),y.set(se,k,ie).normalize(),d.push(y.x,y.y,y.z),l.push(q,1-p),w.push(_++)}b.push(w)}for(let G=0;G<s;G++)for(let w=0;w<r;w++){const p=b[w][G],B=b[w+1][G],Z=b[w+1][G+1],q=b[w][G+1];(e>0||w!==0)&&(h.push(p,B,q),I+=3),(t>0||w!==r-1)&&(h.push(B,Z,q),I+=3)}c.addGroup(m,I,0),m+=I}function M(y){const D=_,I=new Te,k=new H;let G=0;const w=y===!0?e:t,p=y===!0?1:-1;for(let Z=1;Z<=s;Z++)f.push(0,v*p,0),d.push(0,p,0),l.push(.5,.5),_++;const B=_;for(let Z=0;Z<=s;Z++){const le=Z/s*u+a,se=Math.cos(le),ie=Math.sin(le);k.x=w*ie,k.y=v*p,k.z=w*se,f.push(k.x,k.y,k.z),d.push(0,p,0),I.x=se*.5+.5,I.y=ie*.5*p+.5,l.push(I.x,I.y),_++}for(let Z=0;Z<s;Z++){const q=D+Z,le=B+Z;y===!0?h.push(le,le+1,q):h.push(le+1,le,q),G+=3}c.addGroup(m,G,y===!0?1:2),m+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Is extends rn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Is(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wo extends Gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const M=new H,y=new H,D=new H;for(let I=0;I<t.length;I+=3)l(t[I+0],M),l(t[I+1],y),l(t[I+2],D),u(M,y,D,g)}function u(g,M,y,D){const I=D+1,k=[];for(let G=0;G<=I;G++){k[G]=[];const w=g.clone().lerp(y,G/I),p=M.clone().lerp(y,G/I),B=I-G;for(let Z=0;Z<=B;Z++)Z===0&&G===I?k[G][Z]=w:k[G][Z]=w.clone().lerp(p,Z/B)}for(let G=0;G<I;G++)for(let w=0;w<2*(I-G)-1;w++){const p=Math.floor(w/2);w%2===0?(d(k[G][p+1]),d(k[G+1][p]),d(k[G][p])):(d(k[G][p+1]),d(k[G+1][p+1]),d(k[G+1][p]))}}function c(g){const M=new H;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(g),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const g=new H;for(let M=0;M<r.length;M+=3){g.x=r[M+0],g.y=r[M+1],g.z=r[M+2];const y=v(g)/2/Math.PI+.5,D=m(g)/Math.PI+.5;o.push(y,1-D)}_(),f()}function f(){for(let g=0;g<o.length;g+=6){const M=o[g+0],y=o[g+2],D=o[g+4],I=Math.max(M,y,D),k=Math.min(M,y,D);I>.9&&k<.1&&(M<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),D<.2&&(o[g+4]+=1))}}function d(g){r.push(g.x,g.y,g.z)}function l(g,M){const y=g*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function _(){const g=new H,M=new H,y=new H,D=new H,I=new Te,k=new Te,G=new Te;for(let w=0,p=0;w<r.length;w+=9,p+=6){g.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),I.set(o[p+0],o[p+1]),k.set(o[p+2],o[p+3]),G.set(o[p+4],o[p+5]),D.copy(g).add(M).add(y).divideScalar(3);const B=v(D);b(I,p+0,g,B),b(k,p+2,M,B),b(G,p+4,y,B)}}function b(g,M,y,D){D<0&&g.x===1&&(o[M]=g.x-1),y.x===0&&y.z===0&&(o[M]=D/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function m(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.vertices,e.indices,e.radius,e.details)}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,u=r-1,c;for(;a<=u;)if(s=Math.floor(a+(u-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)u=s-1;else{u=s;break}if(s=u,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,l=(o-h)/d;return(s+l)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),u=t||(o.isVector2?new Te:new H);return u.copy(a).sub(o).normalize(),u}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,s=[],r=[],o=[],a=new H,u=new At;for(let l=0;l<=e;l++){const _=l/e;s[l]=this.getTangentAt(_,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=e;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ut(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(u.makeRotationAxis(a,_))}o[l].crossVectors(s[l],r[l])}if(t===!0){let l=Math.acos(ut(r[0].dot(r[e]),-1,1));l/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(l=-l);for(let _=1;_<=e;_++)r[_].applyMatrix4(u.makeRotationAxis(s[_],l*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Xo extends zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=u}getPoint(e,t=new Te){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let u=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=u-this.aX,l=c-this.aY;u=d*h-l*f+this.aX,c=d*f+l*h+this.aY}return n.set(u,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vh extends Xo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qo(){let i=0,e=0,t=0,n=0;function s(r,o,a,u){i=r,e=a,t=-3*r+3*o-2*a-u,n=2*r-2*o+a+u}return{initCatmullRom:function(r,o,a,u,c){s(o,a,c*(a-r),c*(u-o))},initNonuniformCatmullRom:function(r,o,a,u,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,l=(a-o)/h-(u-o)/(h+f)+(u-a)/f;d*=h,l*=h,s(o,a,d,l)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const xr=new H,ya=new qo,Sa=new qo,ba=new qo;class Wh extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),u=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:u===0&&a===r-1&&(a=r-2,u=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xr.subVectors(s[0],s[1]).add(s[0]),c=xr);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xr),this.curveType==="centripetal"||this.curveType==="chordal"){const l=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),l),b=Math.pow(f.distanceToSquared(d),l),v=Math.pow(d.distanceToSquared(h),l);b<1e-4&&(b=1),_<1e-4&&(_=b),v<1e-4&&(v=b),ya.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,_,b,v),Sa.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,_,b,v),ba.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,_,b,v)}else this.curveType==="catmullrom"&&(ya.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Sa.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),ba.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(ya.calc(u),Sa.calc(u),ba.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Al(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,u=i*a;return(2*t-2*n+r+o)*u+(-3*t+3*n-2*r-o)*a+r*i+t}function Xh(i,e){const t=1-i;return t*t*e}function qh(i,e){return 2*(1-i)*i*e}function Yh(i,e){return i*i*e}function Ls(i,e,t,n){return Xh(i,e)+qh(i,t)+Yh(i,n)}function Zh(i,e){const t=1-i;return t*t*t*e}function $h(i,e){const t=1-i;return 3*t*t*i*e}function Kh(i,e){return 3*(1-i)*i*i*e}function Jh(i,e){return i*i*i*e}function Us(i,e,t,n,s){return Zh(i,e)+$h(i,t)+Kh(i,n)+Jh(i,s)}class Wc extends zn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,s.x,r.x,o.x,a.x),Us(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jh extends zn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,s.x,r.x,o.x,a.x),Us(e,s.y,r.y,o.y,a.y),Us(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xc extends zn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qh extends zn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qc extends zn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(e,s.x,r.x,o.x),Ls(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ef extends zn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(e,s.x,r.x,o.x),Ls(e,s.y,r.y,o.y),Ls(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yc extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,u=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Al(a,u.x,c.x,h.x,f.x),Al(a,u.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Te().fromArray(s))}return this}}var wo=Object.freeze({__proto__:null,ArcCurve:Vh,CatmullRomCurve3:Wh,CubicBezierCurve:Wc,CubicBezierCurve3:jh,EllipseCurve:Xo,LineCurve:Xc,LineCurve3:Qh,QuadraticBezierCurve:qc,QuadraticBezierCurve3:ef,SplineCurve:Yc});class tf extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],u=a.getLength(),c=u===0?0:1-o/u;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,u=o.getPoints(a);for(let c=0;c<u.length;c++){const h=u[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new wo[s.type]().fromJSON(s))}return this}}class Rl extends tf{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Xc(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new qc(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Wc(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Yc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+a,t+u,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,u){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,u),this}absellipse(e,t,n,s,r,o,a,u){const c=new Xo(e,t,n,s,r,o,a,u);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Zc extends Rl{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Rl().fromJSON(s))}return this}}function nf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=$c(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,u,c;if(n&&(r=lf(i,e,r,t)),i.length>80*t){a=1/0,u=1/0;let h=-1/0,f=-1/0;for(let d=t;d<s;d+=t){const l=i[d],_=i[d+1];l<a&&(a=l),_<u&&(u=_),l>h&&(h=l),_>f&&(f=_)}c=Math.max(h-a,f-u),c=c!==0?32767/c:0}return Hs(r,o,t,a,u,c,0),o}function $c(i,e,t,n,s){let r;if(s===Mf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Cl(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Cl(o/n|0,i[o],i[o+1],r);return r&&cs(r,r.next)&&(Ws(r),r=r.next),r}function wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(cs(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&df(i,n,s,r);let a=i;for(;i.prev!==i.next;){const u=i.prev,c=i.next;if(r?rf(i,n,s,r):sf(i)){e.push(u.i,i.i,c.i),Ws(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=af(wi(i),e),Hs(i,e,t,n,s,r,2)):o===2&&of(i,e,t,n,s,r):Hs(wi(i),e,t,n,s,r,1);break}}}function sf(i){const e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,u=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,u,c),d=Math.max(s,r,o),l=Math.max(a,u,c);let _=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=f&&_.y<=l&&Rs(s,a,r,u,o,c,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function rf(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;const a=s.x,u=r.x,c=o.x,h=s.y,f=r.y,d=o.y,l=Math.min(a,u,c),_=Math.min(h,f,d),b=Math.max(a,u,c),v=Math.max(h,f,d),m=Ao(l,_,e,t,n),g=Ao(b,v,e,t,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=g;){if(M.x>=l&&M.x<=b&&M.y>=_&&M.y<=v&&M!==s&&M!==o&&Rs(a,h,u,f,c,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=l&&y.x<=b&&y.y>=_&&y.y<=v&&y!==s&&y!==o&&Rs(a,h,u,f,c,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=l&&M.x<=b&&M.y>=_&&M.y<=v&&M!==s&&M!==o&&Rs(a,h,u,f,c,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=g;){if(y.x>=l&&y.x<=b&&y.y>=_&&y.y<=v&&y!==s&&y!==o&&Rs(a,h,u,f,c,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function af(i,e){let t=i;do{const n=t.prev,s=t.next.next;!cs(n,s)&&Jc(n,t,t.next,s)&&Vs(n,s)&&Vs(s,n)&&(e.push(n.i,t.i,s.i),Ws(t),Ws(t.next),t=i=s),t=t.next}while(t!==i);return wi(t)}function of(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gf(o,a)){let u=jc(o,a);o=wi(o,o.next),u=wi(u,u.next),Hs(o,e,t,n,s,r,0),Hs(u,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function lf(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,u=r<o-1?e[r+1]*n:i.length,c=$c(i,a,u,n,!1);c===c.next&&(c.steiner=!0),s.push(mf(c))}s.sort(cf);for(let r=0;r<s.length;r++)t=uf(s[r],t);return t}function cf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function uf(i,e){const t=hf(i,e);if(!t)return e;const n=jc(t,i);return wi(n,n.next),wi(t,t.next)}function hf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(cs(i,t))return t;do{if(cs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,u=o.x,c=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Kc(s<c?n:r,s,u,c,s<c?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);Vs(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&ff(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function ff(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function df(i,e,t,n){let s=i;do s.z===0&&(s.z=Ao(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pf(s)}function pf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let u=t;for(;a>0||u>0&&o;)a!==0&&(u===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ao(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Kc(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Rs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Kc(i,e,t,n,s,r,o,a)}function gf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_f(i,e)&&(Vs(i,e)&&Vs(e,i)&&vf(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||cs(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function cs(i,e){return i.x===e.x&&i.y===e.y}function Jc(i,e,t,n){const s=Er(Dt(i,e,t)),r=Er(Dt(i,e,n)),o=Er(Dt(t,n,i)),a=Er(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&Tr(i,t,e)||r===0&&Tr(i,n,e)||o===0&&Tr(t,i,n)||a===0&&Tr(t,e,n))}function Tr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Er(i){return i>0?1:i<0?-1:0}function _f(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vs(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function vf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function jc(i,e){const t=Ro(i.i,i.x,i.y),n=Ro(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cl(i,e,t,n){const s=Ro(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ro(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class yf{static triangulate(e,t,n=2){return nf(e,t,n)}}class Qi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Qi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Pl(e),Dl(n,e);let o=e.length;t.forEach(Pl);for(let u=0;u<t.length;u++)s.push(o),o+=t[u].length,Dl(n,t[u]);const a=yf.triangulate(n,s);for(let u=0;u<a.length;u+=3)r.push(a.slice(u,u+3));return r}}function Pl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Yo extends Gt{constructor(e=new Zc([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,u=e.length;a<u;a++){const c=e[a];o(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){const u=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,l=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:l-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Sf;let M,y=!1,D,I,k,G;m&&(M=m.getSpacedPoints(h),y=!0,d=!1,D=m.computeFrenetFrames(h,!1),I=new H,k=new H,G=new H),d||(v=0,l=0,_=0,b=0);const w=a.extractPoints(c);let p=w.shape;const B=w.holes;if(!Qi.isClockWise(p)){p=p.reverse();for(let pe=0,re=B.length;pe<re;pe++){const he=B[pe];Qi.isClockWise(he)&&(B[pe]=he.reverse())}}function q(pe){const he=10000000000000001e-36;let fe=pe[0];for(let be=1;be<=pe.length;be++){const ve=be%pe.length,Pe=pe[ve],Je=Pe.x-fe.x,ye=Pe.y-fe.y,F=Je*Je+ye*ye,x=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(fe.x),Math.abs(fe.y)),$=he*x*x;if(F<=$){pe.splice(ve,1),be--;continue}fe=Pe}}q(p),B.forEach(q);const le=B.length,se=p;for(let pe=0;pe<le;pe++){const re=B[pe];p=p.concat(re)}function ie(pe,re,he){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(re,he)}const de=p.length;function ne(pe,re,he){let fe,be,ve;const Pe=pe.x-re.x,Je=pe.y-re.y,ye=he.x-pe.x,F=he.y-pe.y,x=Pe*Pe+Je*Je,$=Pe*F-Je*ye;if(Math.abs($)>Number.EPSILON){const ce=Math.sqrt(x),me=Math.sqrt(ye*ye+F*F),ue=re.x-Je/ce,He=re.y+Pe/ce,Ee=he.x-F/me,Ue=he.y+ye/me,Ne=((Ee-ue)*F-(Ue-He)*ye)/(Pe*F-Je*ye);fe=ue+Pe*Ne-pe.x,be=He+Je*Ne-pe.y;const xe=fe*fe+be*be;if(xe<=2)return new Te(fe,be);ve=Math.sqrt(xe/2)}else{let ce=!1;Pe>Number.EPSILON?ye>Number.EPSILON&&(ce=!0):Pe<-Number.EPSILON?ye<-Number.EPSILON&&(ce=!0):Math.sign(Je)===Math.sign(F)&&(ce=!0),ce?(fe=-Je,be=Pe,ve=Math.sqrt(x)):(fe=Pe,be=Je,ve=Math.sqrt(x/2))}return new Te(fe/ve,be/ve)}const Me=[];for(let pe=0,re=se.length,he=re-1,fe=pe+1;pe<re;pe++,he++,fe++)he===re&&(he=0),fe===re&&(fe=0),Me[pe]=ne(se[pe],se[he],se[fe]);const Se=[];let we,Fe=Me.concat();for(let pe=0,re=le;pe<re;pe++){const he=B[pe];we=[];for(let fe=0,be=he.length,ve=be-1,Pe=fe+1;fe<be;fe++,ve++,Pe++)ve===be&&(ve=0),Pe===be&&(Pe=0),we[fe]=ne(he[fe],he[ve],he[Pe]);Se.push(we),Fe=Fe.concat(we)}let Ge;if(v===0)Ge=Qi.triangulateShape(se,B);else{const pe=[],re=[];for(let he=0;he<v;he++){const fe=he/v,be=l*Math.cos(fe*Math.PI/2),ve=_*Math.sin(fe*Math.PI/2)+b;for(let Pe=0,Je=se.length;Pe<Je;Pe++){const ye=ie(se[Pe],Me[Pe],ve);ze(ye.x,ye.y,-be),fe===0&&pe.push(ye)}for(let Pe=0,Je=le;Pe<Je;Pe++){const ye=B[Pe];we=Se[Pe];const F=[];for(let x=0,$=ye.length;x<$;x++){const ce=ie(ye[x],we[x],ve);ze(ce.x,ce.y,-be),fe===0&&F.push(ce)}fe===0&&re.push(F)}}Ge=Qi.triangulateShape(pe,re)}const Ke=Ge.length,Ye=_+b;for(let pe=0;pe<de;pe++){const re=d?ie(p[pe],Fe[pe],Ye):p[pe];y?(k.copy(D.normals[0]).multiplyScalar(re.x),I.copy(D.binormals[0]).multiplyScalar(re.y),G.copy(M[0]).add(k).add(I),ze(G.x,G.y,G.z)):ze(re.x,re.y,0)}for(let pe=1;pe<=h;pe++)for(let re=0;re<de;re++){const he=d?ie(p[re],Fe[re],Ye):p[re];y?(k.copy(D.normals[pe]).multiplyScalar(he.x),I.copy(D.binormals[pe]).multiplyScalar(he.y),G.copy(M[pe]).add(k).add(I),ze(G.x,G.y,G.z)):ze(he.x,he.y,f/h*pe)}for(let pe=v-1;pe>=0;pe--){const re=pe/v,he=l*Math.cos(re*Math.PI/2),fe=_*Math.sin(re*Math.PI/2)+b;for(let be=0,ve=se.length;be<ve;be++){const Pe=ie(se[be],Me[be],fe);ze(Pe.x,Pe.y,f+he)}for(let be=0,ve=B.length;be<ve;be++){const Pe=B[be];we=Se[be];for(let Je=0,ye=Pe.length;Je<ye;Je++){const F=ie(Pe[Je],we[Je],fe);y?ze(F.x,F.y+M[h-1].y,M[h-1].x+he):ze(F.x,F.y,f+he)}}}ee(),_e();function ee(){const pe=s.length/3;if(d){let re=0,he=de*re;for(let fe=0;fe<Ke;fe++){const be=Ge[fe];Ae(be[2]+he,be[1]+he,be[0]+he)}re=h+v*2,he=de*re;for(let fe=0;fe<Ke;fe++){const be=Ge[fe];Ae(be[0]+he,be[1]+he,be[2]+he)}}else{for(let re=0;re<Ke;re++){const he=Ge[re];Ae(he[2],he[1],he[0])}for(let re=0;re<Ke;re++){const he=Ge[re];Ae(he[0]+de*h,he[1]+de*h,he[2]+de*h)}}n.addGroup(pe,s.length/3-pe,0)}function _e(){const pe=s.length/3;let re=0;De(se,re),re+=se.length;for(let he=0,fe=B.length;he<fe;he++){const be=B[he];De(be,re),re+=be.length}n.addGroup(pe,s.length/3-pe,1)}function De(pe,re){let he=pe.length;for(;--he>=0;){const fe=he;let be=he-1;be<0&&(be=pe.length-1);for(let ve=0,Pe=h+v*2;ve<Pe;ve++){const Je=de*ve,ye=de*(ve+1),F=re+fe+Je,x=re+be+Je,$=re+be+ye,ce=re+fe+ye;nt(F,x,$,ce)}}}function ze(pe,re,he){u.push(pe),u.push(re),u.push(he)}function Ae(pe,re,he){Ie(pe),Ie(re),Ie(he);const fe=s.length/3,be=g.generateTopUV(n,s,fe-3,fe-2,fe-1);z(be[0]),z(be[1]),z(be[2])}function nt(pe,re,he,fe){Ie(pe),Ie(re),Ie(fe),Ie(re),Ie(he),Ie(fe);const be=s.length/3,ve=g.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);z(ve[0]),z(ve[1]),z(ve[3]),z(ve[1]),z(ve[2]),z(ve[3])}function Ie(pe){s.push(u[pe*3+0]),s.push(u[pe*3+1]),s.push(u[pe*3+2])}function z(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wo[s.type]().fromJSON(s)),new Yo(n,e.options)}}const Sf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],u=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,o),new Te(a,u),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],u=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],l=e[s*3+1],_=e[s*3+2],b=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Te(o,1-u),new Te(c,1-f),new Te(d,1-_),new Te(b,1-m)]:[new Te(a,1-u),new Te(h,1-f),new Te(l,1-_),new Te(v,1-m)]}};function bf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Wr extends Wo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wr(e.radius,e.detail)}}class ns extends Gt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);const r=[],o=[],a=[],u=[],c=[],h=1/t,f=new H,d=new Te,l=new H,_=new H,b=new H;let v=0,m=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,l.x=m*1,l.y=-v,l.z=m*0,b.copy(l),l.normalize(),u.push(l.x,l.y,l.z);break;case e.length-1:u.push(b.x,b.y,b.z);break;default:v=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,l.x=m*1,l.y=-v,l.z=m*0,_.copy(l),l.x+=b.x,l.y+=b.y,l.z+=b.z,l.normalize(),u.push(l.x,l.y,l.z),b.copy(_)}for(let g=0;g<=t;g++){const M=n+g*h*s,y=Math.sin(M),D=Math.cos(M);for(let I=0;I<=e.length-1;I++){f.x=e[I].x*y,f.y=e[I].y,f.z=e[I].x*D,o.push(f.x,f.y,f.z),d.x=g/t,d.y=I/(e.length-1),a.push(d.x,d.y);const k=u[3*I+0]*y,G=u[3*I+1],w=u[3*I+0]*D;c.push(k,G,w)}}for(let g=0;g<t;g++)for(let M=0;M<e.length-1;M++){const y=M+g*e.length,D=y,I=y+e.length,k=y+e.length+1,G=y+1;r.push(D,I,G),r.push(k,G,I)}this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.points,e.segments,e.phiStart,e.phiLength)}}class Ai extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),u=Math.floor(s),c=a+1,h=u+1,f=e/a,d=t/u,l=[],_=[],b=[],v=[];for(let m=0;m<h;m++){const g=m*d-o;for(let M=0;M<c;M++){const y=M*f-r;_.push(y,-g,0),b.push(0,0,1),v.push(M/a),v.push(1-m/u)}}for(let m=0;m<u;m++)for(let g=0;g<a;g++){const M=g+c*m,y=g+c*(m+1),D=g+1+c*(m+1),I=g+1+c*m;l.push(M,y,I),l.push(y,D,I)}this.setIndex(l),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(b,3)),this.setAttribute("uv",new yt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zo extends Gt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],u=[],c=[],h=[];let f=e;const d=(t-e)/s,l=new H,_=new Te;for(let b=0;b<=s;b++){for(let v=0;v<=n;v++){const m=r+v/n*o;l.x=f*Math.cos(m),l.y=f*Math.sin(m),u.push(l.x,l.y,l.z),c.push(0,0,1),_.x=(l.x/t+1)/2,_.y=(l.y/t+1)/2,h.push(_.x,_.y)}f+=d}for(let b=0;b<s;b++){const v=b*(n+1);for(let m=0;m<n;m++){const g=m+v,M=g,y=g+n+1,D=g+n+2,I=g+1;a.push(M,y,I),a.push(y,D,I)}}this.setIndex(a),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ln extends Gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(o+a,Math.PI);let c=0;const h=[],f=new H,d=new H,l=[],_=[],b=[],v=[];for(let m=0;m<=n;m++){const g=[],M=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&u===Math.PI&&(y=-.5/t);for(let D=0;D<=t;D++){const I=D/t;f.x=-e*Math.cos(s+I*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(s+I*r)*Math.sin(o+M*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),v.push(I+y,1-M),g.push(c++)}h.push(g)}for(let m=0;m<n;m++)for(let g=0;g<t;g++){const M=h[m][g+1],y=h[m][g],D=h[m+1][g],I=h[m+1][g+1];(m!==0||o>0)&&l.push(M,y,I),(m!==n-1||u<Math.PI)&&l.push(y,D,I)}this.setIndex(l),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(b,3)),this.setAttribute("uv",new yt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yn extends Gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],u=[],c=[],h=new H,f=new H,d=new H;for(let l=0;l<=n;l++)for(let _=0;_<=s;_++){const b=_/s*r,v=l/n*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(b),f.y=(e+t*Math.cos(v))*Math.sin(b),f.z=t*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),d.subVectors(f,h).normalize(),u.push(d.x,d.y,d.z),c.push(_/s),c.push(l/n)}for(let l=1;l<=n;l++)for(let _=1;_<=s;_++){const b=(s+1)*l+_-1,v=(s+1)*(l-1)+_-1,m=(s+1)*(l-1)+_,g=(s+1)*l+_;o.push(b,v,g),o.push(v,m,g)}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ze extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xf extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tf extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qc extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ef extends Qc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const xa=new At,Il=new H,Ll=new H;class wf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ho,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Il.setFromMatrixPosition(e.matrixWorld),t.position.copy(Il),Ll.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ll),t.updateMatrixWorld(),xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ul=new At,ws=new H,Ta=new H;class Af extends wf{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(ws),Ta.copy(n.position),Ta.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ta),n.updateMatrixWorld(),s.makeTranslation(-ws.x,-ws.y,-ws.z),Ul.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul,n.coordinateSystem,n.reversedDepth)}}class eu extends Qc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Af}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Rf extends kc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,u=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,u=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Cf extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Pf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Nl(i,e,t,n){const s=Df(n);switch(t){case Tc:return i*e;case wc:return i*e/s.components*s.byteLength;case Fo:return i*e/s.components*s.byteLength;case Ac:return i*e*2/s.components*s.byteLength;case Oo:return i*e*2/s.components*s.byteLength;case Ec:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case ko:return i*e*4/s.components*s.byteLength;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case ja:return Math.max(i,16)*Math.max(e,8)/4;case $a:case Ja:return Math.max(i,8)*Math.max(e,8)/2;case Qa:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _o:case vo:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bo:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Df(i){switch(i){case On:case yc:return{byteLength:1,components:1};case Fs:case Sc:case Xs:return{byteLength:2,components:1};case Uo:case No:return{byteLength:2,components:4};case Ti:case Lo:case Zn:return{byteLength:4,components:1};case bc:case xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Io}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Io);function tu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function If(i){const e=new WeakMap;function t(a,u){const c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(u,d),i.bufferData(u,c,h),a.onUploadCallback();let l;if(c instanceof Float32Array)l=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)l=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)l=i.SHORT;else if(c instanceof Uint32Array)l=i.UNSIGNED_INT;else if(c instanceof Int32Array)l=i.INT;else if(c instanceof Int8Array)l=i.BYTE;else if(c instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:l,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,u,c){const h=u.array,f=u.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((l,_)=>l.start-_.start);let d=0;for(let l=1;l<f.length;l++){const _=f[d],b=f[l];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++d,f[d]=b)}f.length=d+1;for(let l=0,_=f.length;l<_;l++){const b=f[l];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const u=e.get(a);u&&(i.deleteBuffer(u.buffer),e.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,u));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,u),c.version=a.version}}return{get:s,remove:r,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,Bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nd=`#define PI 3.141592653589793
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
} // validated`,id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sd=`vec3 transformedNormal = objectNormal;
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
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hd=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yd=`#ifdef USE_GRADIENTMAP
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
}`,Sd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Td=`uniform bool receiveShadow;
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
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pd=`PhysicalMaterial material;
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
#endif`,Dd=`struct PhysicalMaterial {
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
}`,Id=`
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hd=`#if defined( USE_POINTS_UV )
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
#endif`,Vd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zd=`#ifdef USE_MORPHTARGETS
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
#endif`,$d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,ep=`#define PHONG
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
}`,tp=`#define PHONG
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
}`,np=`#define STANDARD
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
}`,ip=`#define STANDARD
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
}`,sp=`#define TOON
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
}`,rp=`#define TOON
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
}`,ap=`uniform float size;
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
}`,op=`uniform vec3 diffuse;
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
}`,lp=`#include <common>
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
}`,cp=`uniform vec3 color;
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
}`,up=`uniform float rotation;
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
}`,hp=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Lf,alphahash_pars_fragment:Uf,alphamap_fragment:Nf,alphamap_pars_fragment:Ff,alphatest_fragment:Of,alphatest_pars_fragment:kf,aomap_fragment:zf,aomap_pars_fragment:Bf,batching_pars_vertex:Gf,batching_vertex:Hf,begin_vertex:Vf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:Jf,color_fragment:jf,color_pars_fragment:Qf,color_pars_vertex:ed,color_vertex:td,common:nd,cube_uv_reflection_fragment:id,defaultnormal_vertex:sd,displacementmap_pars_vertex:rd,displacementmap_vertex:ad,emissivemap_fragment:od,emissivemap_pars_fragment:ld,colorspace_fragment:cd,colorspace_pars_fragment:ud,envmap_fragment:hd,envmap_common_pars_fragment:fd,envmap_pars_fragment:dd,envmap_pars_vertex:pd,envmap_physical_pars_fragment:Ed,envmap_vertex:md,fog_vertex:gd,fog_pars_vertex:_d,fog_fragment:vd,fog_pars_fragment:Md,gradientmap_pars_fragment:yd,lightmap_pars_fragment:Sd,lights_lambert_fragment:bd,lights_lambert_pars_fragment:xd,lights_pars_begin:Td,lights_toon_fragment:wd,lights_toon_pars_fragment:Ad,lights_phong_fragment:Rd,lights_phong_pars_fragment:Cd,lights_physical_fragment:Pd,lights_physical_pars_fragment:Dd,lights_fragment_begin:Id,lights_fragment_maps:Ld,lights_fragment_end:Ud,logdepthbuf_fragment:Nd,logdepthbuf_pars_fragment:Fd,logdepthbuf_pars_vertex:Od,logdepthbuf_vertex:kd,map_fragment:zd,map_pars_fragment:Bd,map_particle_fragment:Gd,map_particle_pars_fragment:Hd,metalnessmap_fragment:Vd,metalnessmap_pars_fragment:Wd,morphinstance_vertex:Xd,morphcolor_vertex:qd,morphnormal_vertex:Yd,morphtarget_pars_vertex:Zd,morphtarget_vertex:$d,normal_fragment_begin:Kd,normal_fragment_maps:Jd,normal_pars_fragment:jd,normal_pars_vertex:Qd,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:a0,packing:o0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:_0,skinbase_vertex:v0,skinning_pars_vertex:M0,skinning_vertex:y0,skinnormal_vertex:S0,specularmap_fragment:b0,specularmap_pars_fragment:x0,tonemapping_fragment:T0,tonemapping_pars_fragment:E0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:D0,background_vert:I0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:F0,cube_frag:O0,depth_vert:k0,depth_frag:z0,distanceRGBA_vert:B0,distanceRGBA_frag:G0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:Z0,meshlambert_frag:$0,meshmatcap_vert:K0,meshmatcap_frag:J0,meshnormal_vert:j0,meshnormal_frag:Q0,meshphong_vert:ep,meshphong_frag:tp,meshphysical_vert:np,meshphysical_frag:ip,meshtoon_vert:sp,meshtoon_frag:rp,points_vert:ap,points_frag:op,shadow_vert:lp,shadow_frag:cp,sprite_vert:up,sprite_frag:hp},Oe={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ln={basic:{uniforms:Jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Jt([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Jt([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Jt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Jt([Oe.points,Oe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Jt([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Jt([Oe.common,Oe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Jt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Jt([Oe.sprite,Oe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Jt([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Jt([Oe.lights,Oe.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ln.physical={uniforms:Jt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const wr={r:0,b:0,g:0},mi=new kn,fp=new At;function dp(i,e,t,n,s,r,o){const a=new st(0);let u=r===!0?0:1,c,h,f=null,d=0,l=null;function _(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function b(M){let y=!1;const D=_(M);D===null?m(a,u):D&&D.isColor&&(m(D,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,y){const D=_(y);D&&(D.isCubeTexture||D.mapping===Xr)?(h===void 0&&(h=new ct(new ci(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:ls(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,k,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(y.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fp.makeRotationFromEuler(mi)),h.material.toneMapped=mt.getTransfer(D.colorSpace)!==Tt,(f!==D||d!==D.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,f=D,d=D.version,l=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new ct(new Ai(2,2),new Kn({name:"BackgroundMaterial",uniforms:ls(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=mt.getTransfer(D.colorSpace)!==Tt,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||d!==D.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,f=D,d=D.version,l=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,y){M.getRGB(wr,Oc(i)),n.buffers.color.setClear(wr.r,wr.g,wr.b,y,o)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),u=y,m(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(M){u=M,m(a,u)},render:b,addToRenderList:v,dispose:g}}function pp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(p,B,Z,q,le){let se=!1;const ie=f(q,Z,B);r!==ie&&(r=ie,c(r.object)),se=l(p,q,Z,le),se&&_(p,q,Z,le),le!==null&&e.update(le,i.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,y(p,B,Z,q),le!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function u(){return i.createVertexArray()}function c(p){return i.bindVertexArray(p)}function h(p){return i.deleteVertexArray(p)}function f(p,B,Z){const q=Z.wireframe===!0;let le=n[p.id];le===void 0&&(le={},n[p.id]=le);let se=le[B.id];se===void 0&&(se={},le[B.id]=se);let ie=se[q];return ie===void 0&&(ie=d(u()),se[q]=ie),ie}function d(p){const B=[],Z=[],q=[];for(let le=0;le<t;le++)B[le]=0,Z[le]=0,q[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:q,object:p,attributes:{},index:null}}function l(p,B,Z,q){const le=r.attributes,se=B.attributes;let ie=0;const de=Z.getAttributes();for(const ne in de)if(de[ne].location>=0){const Se=le[ne];let we=se[ne];if(we===void 0&&(ne==="instanceMatrix"&&p.instanceMatrix&&(we=p.instanceMatrix),ne==="instanceColor"&&p.instanceColor&&(we=p.instanceColor)),Se===void 0||Se.attribute!==we||we&&Se.data!==we.data)return!0;ie++}return r.attributesNum!==ie||r.index!==q}function _(p,B,Z,q){const le={},se=B.attributes;let ie=0;const de=Z.getAttributes();for(const ne in de)if(de[ne].location>=0){let Se=se[ne];Se===void 0&&(ne==="instanceMatrix"&&p.instanceMatrix&&(Se=p.instanceMatrix),ne==="instanceColor"&&p.instanceColor&&(Se=p.instanceColor));const we={};we.attribute=Se,Se&&Se.data&&(we.data=Se.data),le[ne]=we,ie++}r.attributes=le,r.attributesNum=ie,r.index=q}function b(){const p=r.newAttributes;for(let B=0,Z=p.length;B<Z;B++)p[B]=0}function v(p){m(p,0)}function m(p,B){const Z=r.newAttributes,q=r.enabledAttributes,le=r.attributeDivisors;Z[p]=1,q[p]===0&&(i.enableVertexAttribArray(p),q[p]=1),le[p]!==B&&(i.vertexAttribDivisor(p,B),le[p]=B)}function g(){const p=r.newAttributes,B=r.enabledAttributes;for(let Z=0,q=B.length;Z<q;Z++)B[Z]!==p[Z]&&(i.disableVertexAttribArray(Z),B[Z]=0)}function M(p,B,Z,q,le,se,ie){ie===!0?i.vertexAttribIPointer(p,B,Z,le,se):i.vertexAttribPointer(p,B,Z,q,le,se)}function y(p,B,Z,q){b();const le=q.attributes,se=Z.getAttributes(),ie=B.defaultAttributeValues;for(const de in se){const ne=se[de];if(ne.location>=0){let Me=le[de];if(Me===void 0&&(de==="instanceMatrix"&&p.instanceMatrix&&(Me=p.instanceMatrix),de==="instanceColor"&&p.instanceColor&&(Me=p.instanceColor)),Me!==void 0){const Se=Me.normalized,we=Me.itemSize,Fe=e.get(Me);if(Fe===void 0)continue;const Ge=Fe.buffer,Ke=Fe.type,Ye=Fe.bytesPerElement,ee=Ke===i.INT||Ke===i.UNSIGNED_INT||Me.gpuType===Lo;if(Me.isInterleavedBufferAttribute){const _e=Me.data,De=_e.stride,ze=Me.offset;if(_e.isInstancedInterleavedBuffer){for(let Ae=0;Ae<ne.locationSize;Ae++)m(ne.location+Ae,_e.meshPerAttribute);p.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ae=0;Ae<ne.locationSize;Ae++)v(ne.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Ae=0;Ae<ne.locationSize;Ae++)M(ne.location+Ae,we/ne.locationSize,Ke,Se,De*Ye,(ze+we/ne.locationSize*Ae)*Ye,ee)}else{if(Me.isInstancedBufferAttribute){for(let _e=0;_e<ne.locationSize;_e++)m(ne.location+_e,Me.meshPerAttribute);p.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let _e=0;_e<ne.locationSize;_e++)v(ne.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let _e=0;_e<ne.locationSize;_e++)M(ne.location+_e,we/ne.locationSize,Ke,Se,we*Ye,we/ne.locationSize*_e*Ye,ee)}}else if(ie!==void 0){const Se=ie[de];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(ne.location,Se);break;case 3:i.vertexAttrib3fv(ne.location,Se);break;case 4:i.vertexAttrib4fv(ne.location,Se);break;default:i.vertexAttrib1fv(ne.location,Se)}}}}g()}function D(){G();for(const p in n){const B=n[p];for(const Z in B){const q=B[Z];for(const le in q)h(q[le].object),delete q[le];delete B[Z]}delete n[p]}}function I(p){if(n[p.id]===void 0)return;const B=n[p.id];for(const Z in B){const q=B[Z];for(const le in q)h(q[le].object),delete q[le];delete B[Z]}delete n[p.id]}function k(p){for(const B in n){const Z=n[B];if(Z[p.id]===void 0)continue;const q=Z[p.id];for(const le in q)h(q[le].object),delete q[le];delete Z[p.id]}}function G(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:G,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:I,releaseStatesOfProgram:k,initAttributes:b,enableAttribute:v,disableUnusedAttributes:g}}function mp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let l=0;for(let _=0;_<f;_++)l+=h[_];t.update(l,n,1)}function u(c,h,f,d){if(f===0)return;const l=e.get("WEBGL_multi_draw");if(l===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{l.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let _=0;for(let b=0;b<f;b++)_+=h[b]*d[b];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function gp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(k){return!(k!==An&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(k){const G=k===Xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==On&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Zn&&!G)}function u(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=u(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:l,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:D,maxSamples:I}}function _p(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new vi,a=new at,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const l=f.length!==0||d||n!==0||s;return s=d,n=f.length,l},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,l){const _=f.clippingPlanes,b=f.clipIntersection,v=f.clipShadows,m=i.get(f);if(!s||_===null||_.length===0||r&&!v)r?h(null):c();else{const g=r?0:n,M=g*4;let y=m.clippingState||null;u.value=y,y=h(_,d,M,l);for(let D=0;D!==M;++D)y[D]=t[D];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=g}};function c(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,l,_){const b=f!==null?f.length:0;let v=null;if(b!==0){if(v=u.value,_!==!0||v===null){const m=l+b*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let M=0,y=l;M!==b;++M,y+=4)o.copy(f[M]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}u.value=v,u.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,v}}function vp(i){let e=new WeakMap;function t(o,a){return a===qa?o.mapping=rs:a===Ya&&(o.mapping=as),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===qa||a===Ya)if(e.has(o)){const u=e.get(o).texture;return t(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const c=new Uh(u.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const es=4,Fl=[.125,.215,.35,.446,.526,.582],Si=20,Ea=new Rf,Ol=new st;let wa=null,Aa=0,Ra=0,Ca=!1;const Mi=(1+Math.sqrt(5))/2,$i=1/Mi,kl=[new H(-Mi,$i,0),new H(Mi,$i,0),new H(-$i,0,Mi),new H($i,0,Mi),new H(0,Mi,-$i),new H(0,Mi,$i),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Mp=new H;class zl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Mp}=r;wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,s,u,a),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wa,Aa,Ra),this._renderer.xr.enabled=Ca,e.scissorTest=!1,Ar(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wa=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Xs,format:An,colorSpace:os,depthBuffer:!1},s=Bl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yp(r)),this._blurMaterial=Sp(r,e,t)}return s}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,n,s,r){const u=new dn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,l=f.toneMapping;f.getClearColor(Ol),f.toneMapping=oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const b=new _n({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),v=new ct(new ci,b);let m=!1;const g=e.background;g?g.isColor&&(b.color.copy(g),e.background=null,m=!0):(b.color.copy(Ol),m=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(u.up.set(0,c[M],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+h[M],r.y,r.z)):y===1?(u.up.set(0,0,c[M]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+h[M],r.z)):(u.up.set(0,c[M],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+h[M]));const D=this._cubeSize;Ar(s,y*D,M>2?D:0,D,D),f.setRenderTarget(s),m&&f.render(v,u),f.render(e,u)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=l,f.autoClear=d,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===rs||e.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const u=this._cubeSize;Ar(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,Ea)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kl[(s-r-1)%kl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const u=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ct(this._lodPlanes[s],c),d=c.uniforms,l=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*Si-1),b=r/_,v=isFinite(r)?1+Math.floor(h*b):Si;v>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Si}`);const m=[];let g=0;for(let k=0;k<Si;++k){const G=k/b,w=Math.exp(-G*G/2);m.push(w),k===0?g+=w:k<v&&(g+=2*w)}for(let k=0;k<m.length;k++)m[k]=m[k]/g;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=_,d.mipInt.value=M-n;const y=this._sizeLods[s],D=3*y*(s>M-es?s-M+es:0),I=4*(this._cubeSize-y);Ar(t,D,I,3*y,2*y),u.setRenderTarget(t),u.render(f,Ea)}}function yp(i){const e=[],t=[],n=[];let s=i;const r=i-es+1+Fl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let u=1/a;o>i-es?u=Fl[o-i+es-1]:o===0&&(u=0),n.push(u);const c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],l=6,_=6,b=3,v=2,m=1,g=new Float32Array(b*_*l),M=new Float32Array(v*_*l),y=new Float32Array(m*_*l);for(let I=0;I<l;I++){const k=I%3*2/3-1,G=I>2?0:-1,w=[k,G,0,k+2/3,G,0,k+2/3,G+1,0,k,G,0,k+2/3,G+1,0,k,G+1,0];g.set(w,b*_*I),M.set(d,v*_*I);const p=[I,I,I,I,I,I];y.set(p,m*_*I)}const D=new Gt;D.setAttribute("position",new yn(g,b)),D.setAttribute("uv",new yn(M,v)),D.setAttribute("faceIndex",new yn(y,m)),e.push(D),s>es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bl(i,e,t){const n=new Ei(i,e,t);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sp(i,e,t){const n=new Float32Array(Si),s=new H(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$o(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Gl(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$o(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Hl(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function $o(){return`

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
	`}function bp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const u=a.mapping,c=u===qa||u===Ya,h=u===rs||u===as;if(c||h){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new zl(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const l=a.image;return c&&l&&l.height>0||h&&l&&s(l)?(t===null&&(t=new zl(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let u=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&u++;return u===c}function r(a){const u=a.target;u.removeEventListener("dispose",r);const c=e.get(u);c!==void 0&&(e.delete(u),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function xp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tp(i,e,t,n){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];const l=r.get(d);l&&(e.remove(l),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function u(f){const d=f.attributes;for(const l in d)e.update(d[l],i.ARRAY_BUFFER)}function c(f){const d=[],l=f.index,_=f.attributes.position;let b=0;if(l!==null){const g=l.array;b=l.version;for(let M=0,y=g.length;M<y;M+=3){const D=g[M+0],I=g[M+1],k=g[M+2];d.push(D,I,I,k,k,D)}}else if(_!==void 0){const g=_.array;b=_.version;for(let M=0,y=g.length/3-1;M<y;M+=3){const D=M+0,I=M+1,k=M+2;d.push(D,I,I,k,k,D)}}else return;const v=new(Pc(d)?Fc:Nc)(d,1);v.version=b;const m=r.get(f);m&&e.remove(m),r.set(f,v)}function h(f){const d=r.get(f);if(d){const l=f.index;l!==null&&d.version<l.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:u,getWireframeAttribute:h}}function Ep(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function u(d,l){i.drawElements(n,l,r,d*o),t.update(l,n,1)}function c(d,l,_){_!==0&&(i.drawElementsInstanced(n,l,r,d*o,_),t.update(l,n,_))}function h(d,l,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,d,0,_);let v=0;for(let m=0;m<_;m++)v+=l[m];t.update(v,n,1)}function f(d,l,_,b){if(_===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<d.length;m++)c(d[m]/o,l[m],b[m]);else{v.multiDrawElementsInstancedWEBGL(n,l,0,r,d,0,b,0,_);let m=0;for(let g=0;g<_;g++)m+=l[g]*b[g];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=u,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function wp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ap(i,e,t){const n=new WeakMap,s=new Et;function r(o,a,u){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let p=function(){G.dispose(),n.delete(a),a.removeEventListener("dispose",p)};var l=p;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;_===!0&&(y=1),b===!0&&(y=2),v===!0&&(y=3);let D=a.attributes.position.count*y,I=1;D>e.maxTextureSize&&(I=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const k=new Float32Array(D*I*4*f),G=new Dc(k,D,I,f);G.type=Zn,G.needsUpdate=!0;const w=y*4;for(let B=0;B<f;B++){const Z=m[B],q=g[B],le=M[B],se=D*I*4*B;for(let ie=0;ie<Z.count;ie++){const de=ie*w;_===!0&&(s.fromBufferAttribute(Z,ie),k[se+de+0]=s.x,k[se+de+1]=s.y,k[se+de+2]=s.z,k[se+de+3]=0),b===!0&&(s.fromBufferAttribute(q,ie),k[se+de+4]=s.x,k[se+de+5]=s.y,k[se+de+6]=s.z,k[se+de+7]=0),v===!0&&(s.fromBufferAttribute(le,ie),k[se+de+8]=s.x,k[se+de+9]=s.y,k[se+de+10]=s.z,k[se+de+11]=le.itemSize===4?s.w:1)}}d={count:f,texture:G,size:new Te(D,I)},n.set(a,d),a.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let v=0;v<c.length;v++)_+=c[v];const b=a.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",c)}u.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rp(i,e,t,n){let s=new WeakMap;function r(u){const c=n.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),s.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const d=u.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(u){const c=u.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const nu=new jt,Vl=new Hc(1,1),iu=new Dc,su=new _h,ru=new zc,Wl=[],Xl=[],ql=new Float32Array(16),Yl=new Float32Array(9),Zl=new Float32Array(4);function hs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Wl[s];if(r===void 0&&(r=new Float32Array(s),Wl[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yr(i,e){let t=Xl[e];t===void 0&&(t=new Int32Array(e),Xl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Dp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Lp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Zl.set(n),i.uniformMatrix2fv(this.addr,!1,Zl),Ft(t,n)}}function Up(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Yl.set(n),i.uniformMatrix3fv(this.addr,!1,Yl),Ft(t,n)}}function Np(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),Ft(t,n)}}function Fp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function kp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function zp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Bp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Vp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Wp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vl.compareFunction=Cc,r=Vl):r=nu,t.setTexture2D(e||r,s)}function Xp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||su,s)}function qp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ru,s)}function Yp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||iu,s)}function Zp(i){switch(i){case 5126:return Cp;case 35664:return Pp;case 35665:return Dp;case 35666:return Ip;case 35674:return Lp;case 35675:return Up;case 35676:return Np;case 5124:case 35670:return Fp;case 35667:case 35671:return Op;case 35668:case 35672:return kp;case 35669:case 35673:return zp;case 5125:return Bp;case 36294:return Gp;case 36295:return Hp;case 36296:return Vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return qp;case 36289:case 36303:case 36311:case 36292:return Yp}}function $p(i,e){i.uniform1fv(this.addr,e)}function Kp(i,e){const t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function Jp(i,e){const t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function jp(i,e){const t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function Qp(i,e){const t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function em(i,e){const t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tm(i,e){const t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nm(i,e){i.uniform1iv(this.addr,e)}function im(i,e){i.uniform2iv(this.addr,e)}function sm(i,e){i.uniform3iv(this.addr,e)}function rm(i,e){i.uniform4iv(this.addr,e)}function am(i,e){i.uniform1uiv(this.addr,e)}function om(i,e){i.uniform2uiv(this.addr,e)}function lm(i,e){i.uniform3uiv(this.addr,e)}function cm(i,e){i.uniform4uiv(this.addr,e)}function um(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||nu,r[o])}function hm(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||su,r[o])}function fm(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ru,r[o])}function dm(i,e,t){const n=this.cache,s=e.length,r=Yr(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||iu,r[o])}function pm(i){switch(i){case 5126:return $p;case 35664:return Kp;case 35665:return Jp;case 35666:return jp;case 35674:return Qp;case 35675:return em;case 35676:return tm;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return am;case 36294:return om;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return dm}}class mm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zp(t.type)}}class gm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pm(t.type)}}class _m{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Pa=/(\w+)(\])?(\[|\.)?/g;function $l(i,e){i.seq.push(e),i.map[e.id]=e}function vm(i,e,t){const n=i.name,s=n.length;for(Pa.lastIndex=0;;){const r=Pa.exec(n),o=Pa.lastIndex;let a=r[1];const u=r[2]==="]",c=r[3];if(u&&(a=a|0),c===void 0||c==="["&&o+2===s){$l(t,c===void 0?new mm(a,i,e):new gm(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new _m(a),$l(t,f)),t=f}}}class kr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);vm(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],u=n[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Kl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Mm=37297;let ym=0;function Sm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Jl=new at;function bm(i){mt._getMatrix(Jl,mt.workingColorSpace,i);const e=`mat3( ${Jl.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Br:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Sm(i.getShaderSource(e),a)}else return r}function xm(i,e){const t=bm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tm(i,e){let t;switch(e){case Du:t="Linear";break;case Iu:t="Reinhard";break;case Lu:t="Cineon";break;case vc:t="ACESFilmic";break;case Nu:t="AgX";break;case Fu:t="Neutral";break;case Uu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rr=new H;function Em(){mt.getLuminanceCoefficients(Rr);const i=Rr.x.toFixed(4),e=Rr.y.toFixed(4),t=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Am(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Cs(i){return i!==""}function Ql(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ec(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Co(i){return i.replace(Cm,Dm)}const Pm=new Map;function Dm(i,e){let t=lt[e];if(t===void 0){const n=Pm.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Co(t)}const Im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tc(i){return i.replace(Im,Lm)}function Lm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Um(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Nm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case as:e="ENVMAP_TYPE_CUBE";break;case Xr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Fm(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===as&&(e="ENVMAP_MODE_REFRACTION"),e}function Om(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _c:e="ENVMAP_BLENDING_MULTIPLY";break;case Cu:e="ENVMAP_BLENDING_MIX";break;case Pu:e="ENVMAP_BLENDING_ADD";break}return e}function km(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zm(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const u=Um(t),c=Nm(t),h=Fm(t),f=Om(t),d=km(t),l=wm(t),_=Am(r),b=s.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Cs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Cs).join(`
`),m.length>0&&(m+=`
`)):(v=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),m=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?lt.tonemapping_pars_fragment:"",t.toneMapping!==oi?Tm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,xm("linearToOutputTexel",t.outputColorSpace),Em(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),o=Co(o),o=Ql(o,t),o=ec(o,t),a=Co(a),a=Ql(a,t),a=ec(a,t),o=tc(o),a=tc(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+v+o,y=g+m+a,D=Kl(s,s.VERTEX_SHADER,M),I=Kl(s,s.FRAGMENT_SHADER,y);s.attachShader(b,D),s.attachShader(b,I),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function k(B){if(i.debug.checkShaderErrors){const Z=s.getProgramInfoLog(b)||"",q=s.getShaderInfoLog(D)||"",le=s.getShaderInfoLog(I)||"",se=Z.trim(),ie=q.trim(),de=le.trim();let ne=!0,Me=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,D,I);else{const Se=jl(s,D,"vertex"),we=jl(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+se+`
`+Se+`
`+we)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(ie===""||de==="")&&(Me=!1);Me&&(B.diagnostics={runnable:ne,programLog:se,vertexShader:{log:ie,prefix:v},fragmentShader:{log:de,prefix:m}})}s.deleteShader(D),s.deleteShader(I),G=new kr(s,b),w=Rm(s,b)}let G;this.getUniforms=function(){return G===void 0&&k(this),G};let w;this.getAttributes=function(){return w===void 0&&k(this),w};let p=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(b,Mm)),p},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ym++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=I,this}let Bm=0;class Gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Hm(e),t.set(e,n)),n}}class Hm{constructor(e){this.id=Bm++,this.code=e,this.usedTimes=0}}function Vm(i,e,t,n,s,r,o){const a=new Lc,u=new Gm,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let l=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return c.add(w),w===0?"uv":`uv${w}`}function v(w,p,B,Z,q){const le=Z.fog,se=q.geometry,ie=w.isMeshStandardMaterial?Z.environment:null,de=(w.isMeshStandardMaterial?t:e).get(w.envMap||ie),ne=de&&de.mapping===Xr?de.image.height:null,Me=_[w.type];w.precision!==null&&(l=s.getMaxPrecision(w.precision),l!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",l,"instead."));const Se=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,we=Se!==void 0?Se.length:0;let Fe=0;se.morphAttributes.position!==void 0&&(Fe=1),se.morphAttributes.normal!==void 0&&(Fe=2),se.morphAttributes.color!==void 0&&(Fe=3);let Ge,Ke,Ye,ee;if(Me){const j=Ln[Me];Ge=j.vertexShader,Ke=j.fragmentShader}else Ge=w.vertexShader,Ke=w.fragmentShader,u.update(w),Ye=u.getVertexShaderID(w),ee=u.getFragmentShaderID(w);const _e=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),ze=q.isInstancedMesh===!0,Ae=q.isBatchedMesh===!0,nt=!!w.map,Ie=!!w.matcap,z=!!de,pe=!!w.aoMap,re=!!w.lightMap,he=!!w.bumpMap,fe=!!w.normalMap,be=!!w.displacementMap,ve=!!w.emissiveMap,Pe=!!w.metalnessMap,Je=!!w.roughnessMap,ye=w.anisotropy>0,F=w.clearcoat>0,x=w.dispersion>0,$=w.iridescence>0,ce=w.sheen>0,me=w.transmission>0,ue=ye&&!!w.anisotropyMap,He=F&&!!w.clearcoatMap,Ee=F&&!!w.clearcoatNormalMap,Ue=F&&!!w.clearcoatRoughnessMap,Ne=$&&!!w.iridescenceMap,xe=$&&!!w.iridescenceThicknessMap,U=ce&&!!w.sheenColorMap,C=ce&&!!w.sheenRoughnessMap,T=!!w.specularMap,E=!!w.specularColorMap,N=!!w.specularIntensityMap,S=me&&!!w.transmissionMap,A=me&&!!w.thicknessMap,P=!!w.gradientMap,O=!!w.alphaMap,W=w.alphaTest>0,V=!!w.alphaHash,X=!!w.extensions;let te=oi;w.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(te=i.toneMapping);const Y={shaderID:Me,shaderType:w.type,shaderName:w.name,vertexShader:Ge,fragmentShader:Ke,defines:w.defines,customVertexShaderID:Ye,customFragmentShaderID:ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:l,batching:Ae,batchingColor:Ae&&q._colorsTexture!==null,instancing:ze,instancingColor:ze&&q.instanceColor!==null,instancingMorph:ze&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:os,alphaToCoverage:!!w.alphaToCoverage,map:nt,matcap:Ie,envMap:z,envMapMode:z&&de.mapping,envMapCubeUVHeight:ne,aoMap:pe,lightMap:re,bumpMap:he,normalMap:fe,displacementMap:d&&be,emissiveMap:ve,normalMapObjectSpace:fe&&w.normalMapType===Bu,normalMapTangentSpace:fe&&w.normalMapType===Rc,metalnessMap:Pe,roughnessMap:Je,anisotropy:ye,anisotropyMap:ue,clearcoat:F,clearcoatMap:He,clearcoatNormalMap:Ee,clearcoatRoughnessMap:Ue,dispersion:x,iridescence:$,iridescenceMap:Ne,iridescenceThicknessMap:xe,sheen:ce,sheenColorMap:U,sheenRoughnessMap:C,specularMap:T,specularColorMap:E,specularIntensityMap:N,transmission:me,transmissionMap:S,thicknessMap:A,gradientMap:P,opaque:w.transparent===!1&&w.blending===xi&&w.alphaToCoverage===!1,alphaMap:O,alphaTest:W,alphaHash:V,combine:w.combine,mapUv:nt&&b(w.map.channel),aoMapUv:pe&&b(w.aoMap.channel),lightMapUv:re&&b(w.lightMap.channel),bumpMapUv:he&&b(w.bumpMap.channel),normalMapUv:fe&&b(w.normalMap.channel),displacementMapUv:be&&b(w.displacementMap.channel),emissiveMapUv:ve&&b(w.emissiveMap.channel),metalnessMapUv:Pe&&b(w.metalnessMap.channel),roughnessMapUv:Je&&b(w.roughnessMap.channel),anisotropyMapUv:ue&&b(w.anisotropyMap.channel),clearcoatMapUv:He&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:U&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:C&&b(w.sheenRoughnessMap.channel),specularMapUv:T&&b(w.specularMap.channel),specularColorMapUv:E&&b(w.specularColorMap.channel),specularIntensityMapUv:N&&b(w.specularIntensityMap.channel),transmissionMapUv:S&&b(w.transmissionMap.channel),thicknessMapUv:A&&b(w.thicknessMap.channel),alphaMapUv:O&&b(w.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(fe||ye),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!se.attributes.uv&&(nt||O),fog:!!le,useFog:w.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:De,skinning:q.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Fe,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:nt&&w.map.isVideoTexture===!0&&mt.getTransfer(w.map.colorSpace)===Tt,decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&mt.getTransfer(w.emissiveMap.colorSpace)===Tt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===vn,flipSided:w.side===cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:X&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&w.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Y.vertexUv1s=c.has(1),Y.vertexUv2s=c.has(2),Y.vertexUv3s=c.has(3),c.clear(),Y}function m(w){const p=[];if(w.shaderID?p.push(w.shaderID):(p.push(w.customVertexShaderID),p.push(w.customFragmentShaderID)),w.defines!==void 0)for(const B in w.defines)p.push(B),p.push(w.defines[B]);return w.isRawShaderMaterial===!1&&(g(p,w),M(p,w),p.push(i.outputColorSpace)),p.push(w.customProgramCacheKey),p.join()}function g(w,p){w.push(p.precision),w.push(p.outputColorSpace),w.push(p.envMapMode),w.push(p.envMapCubeUVHeight),w.push(p.mapUv),w.push(p.alphaMapUv),w.push(p.lightMapUv),w.push(p.aoMapUv),w.push(p.bumpMapUv),w.push(p.normalMapUv),w.push(p.displacementMapUv),w.push(p.emissiveMapUv),w.push(p.metalnessMapUv),w.push(p.roughnessMapUv),w.push(p.anisotropyMapUv),w.push(p.clearcoatMapUv),w.push(p.clearcoatNormalMapUv),w.push(p.clearcoatRoughnessMapUv),w.push(p.iridescenceMapUv),w.push(p.iridescenceThicknessMapUv),w.push(p.sheenColorMapUv),w.push(p.sheenRoughnessMapUv),w.push(p.specularMapUv),w.push(p.specularColorMapUv),w.push(p.specularIntensityMapUv),w.push(p.transmissionMapUv),w.push(p.thicknessMapUv),w.push(p.combine),w.push(p.fogExp2),w.push(p.sizeAttenuation),w.push(p.morphTargetsCount),w.push(p.morphAttributeCount),w.push(p.numDirLights),w.push(p.numPointLights),w.push(p.numSpotLights),w.push(p.numSpotLightMaps),w.push(p.numHemiLights),w.push(p.numRectAreaLights),w.push(p.numDirLightShadows),w.push(p.numPointLightShadows),w.push(p.numSpotLightShadows),w.push(p.numSpotLightShadowsWithMaps),w.push(p.numLightProbes),w.push(p.shadowMapType),w.push(p.toneMapping),w.push(p.numClippingPlanes),w.push(p.numClipIntersection),w.push(p.depthPacking)}function M(w,p){a.disableAll(),p.supportsVertexTextures&&a.enable(0),p.instancing&&a.enable(1),p.instancingColor&&a.enable(2),p.instancingMorph&&a.enable(3),p.matcap&&a.enable(4),p.envMap&&a.enable(5),p.normalMapObjectSpace&&a.enable(6),p.normalMapTangentSpace&&a.enable(7),p.clearcoat&&a.enable(8),p.iridescence&&a.enable(9),p.alphaTest&&a.enable(10),p.vertexColors&&a.enable(11),p.vertexAlphas&&a.enable(12),p.vertexUv1s&&a.enable(13),p.vertexUv2s&&a.enable(14),p.vertexUv3s&&a.enable(15),p.vertexTangents&&a.enable(16),p.anisotropy&&a.enable(17),p.alphaHash&&a.enable(18),p.batching&&a.enable(19),p.dispersion&&a.enable(20),p.batchingColor&&a.enable(21),p.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const p=_[w.type];let B;if(p){const Z=Ln[p];B=Ph.clone(Z.uniforms)}else B=w.uniforms;return B}function D(w,p){let B;for(let Z=0,q=h.length;Z<q;Z++){const le=h[Z];if(le.cacheKey===p){B=le,++B.usedTimes;break}}return B===void 0&&(B=new zm(i,p,w,r),h.push(B)),B}function I(w){if(--w.usedTimes===0){const p=h.indexOf(w);h[p]=h[h.length-1],h.pop(),w.destroy()}}function k(w){u.remove(w)}function G(){u.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:y,acquireProgram:D,releaseProgram:I,releaseShaderCache:k,programs:h,dispose:G}}function Wm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,u){i.get(o)[a]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ic(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,l,_,b,v){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:l,groupOrder:_,renderOrder:f.renderOrder,z:b,group:v},i[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=l,m.groupOrder=_,m.renderOrder=f.renderOrder,m.z=b,m.group=v),e++,m}function a(f,d,l,_,b,v){const m=o(f,d,l,_,b,v);l.transmission>0?n.push(m):l.transparent===!0?s.push(m):t.push(m)}function u(f,d,l,_,b,v){const m=o(f,d,l,_,b,v);l.transmission>0?n.unshift(m):l.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,d){t.length>1&&t.sort(f||Xm),n.length>1&&n.sort(d||ic),s.length>1&&s.sort(d||ic)}function h(){for(let f=e,d=i.length;f<d;f++){const l=i[f];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:u,finish:h,sort:c}}function qm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new sc,i.set(n,[o])):s>=r.length?(o=new sc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ym(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new st};break;case"SpotLight":t={position:new H,direction:new H,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Zm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let $m=0;function Km(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jm(i){const e=new Ym,t=Zm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new At,o=new At;function a(c){let h=0,f=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let l=0,_=0,b=0,v=0,m=0,g=0,M=0,y=0,D=0,I=0,k=0;c.sort(Km);for(let w=0,p=c.length;w<p;w++){const B=c[w],Z=B.color,q=B.intensity,le=B.distance,se=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=Z.r*q,f+=Z.g*q,d+=Z.b*q;else if(B.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(B.sh.coefficients[ie],q);k++}else if(B.isDirectionalLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const de=B.shadow,ne=t.get(B);ne.shadowIntensity=de.intensity,ne.shadowBias=de.bias,ne.shadowNormalBias=de.normalBias,ne.shadowRadius=de.radius,ne.shadowMapSize=de.mapSize,n.directionalShadow[l]=ne,n.directionalShadowMap[l]=se,n.directionalShadowMatrix[l]=B.shadow.matrix,g++}n.directional[l]=ie,l++}else if(B.isSpotLight){const ie=e.get(B);ie.position.setFromMatrixPosition(B.matrixWorld),ie.color.copy(Z).multiplyScalar(q),ie.distance=le,ie.coneCos=Math.cos(B.angle),ie.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ie.decay=B.decay,n.spot[b]=ie;const de=B.shadow;if(B.map&&(n.spotLightMap[D]=B.map,D++,de.updateMatrices(B),B.castShadow&&I++),n.spotLightMatrix[b]=de.matrix,B.castShadow){const ne=t.get(B);ne.shadowIntensity=de.intensity,ne.shadowBias=de.bias,ne.shadowNormalBias=de.normalBias,ne.shadowRadius=de.radius,ne.shadowMapSize=de.mapSize,n.spotShadow[b]=ne,n.spotShadowMap[b]=se,y++}b++}else if(B.isRectAreaLight){const ie=e.get(B);ie.color.copy(Z).multiplyScalar(q),ie.halfWidth.set(B.width*.5,0,0),ie.halfHeight.set(0,B.height*.5,0),n.rectArea[v]=ie,v++}else if(B.isPointLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),ie.distance=B.distance,ie.decay=B.decay,B.castShadow){const de=B.shadow,ne=t.get(B);ne.shadowIntensity=de.intensity,ne.shadowBias=de.bias,ne.shadowNormalBias=de.normalBias,ne.shadowRadius=de.radius,ne.shadowMapSize=de.mapSize,ne.shadowCameraNear=de.camera.near,ne.shadowCameraFar=de.camera.far,n.pointShadow[_]=ne,n.pointShadowMap[_]=se,n.pointShadowMatrix[_]=B.shadow.matrix,M++}n.point[_]=ie,_++}else if(B.isHemisphereLight){const ie=e.get(B);ie.skyColor.copy(B.color).multiplyScalar(q),ie.groundColor.copy(B.groundColor).multiplyScalar(q),n.hemi[m]=ie,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const G=n.hash;(G.directionalLength!==l||G.pointLength!==_||G.spotLength!==b||G.rectAreaLength!==v||G.hemiLength!==m||G.numDirectionalShadows!==g||G.numPointShadows!==M||G.numSpotShadows!==y||G.numSpotMaps!==D||G.numLightProbes!==k)&&(n.directional.length=l,n.spot.length=b,n.rectArea.length=v,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+D-I,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=k,G.directionalLength=l,G.pointLength=_,G.spotLength=b,G.rectAreaLength=v,G.hemiLength=m,G.numDirectionalShadows=g,G.numPointShadows=M,G.numSpotShadows=y,G.numSpotMaps=D,G.numLightProbes=k,n.version=$m++)}function u(c,h){let f=0,d=0,l=0,_=0,b=0;const v=h.matrixWorldInverse;for(let m=0,g=c.length;m<g;m++){const M=c[m];if(M.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),f++}else if(M.isSpotLight){const y=n.spot[l];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),l++}else if(M.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(M.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(v),d++}else if(M.isHemisphereLight){const y=n.hemi[b];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(v),b++}}}return{setup:a,setupView:u,state:n}}function rc(i){const e=new Jm(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:u,pushLight:r,pushShadow:o}}function jm(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new rc(i),e.set(s,[a])):r>=o.length?(a=new rc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function tg(i,e,t){let n=new Ho;const s=new Te,r=new Te,o=new Et,a=new xf({depthPacking:zu}),u=new Tf,c={},h=t.maxTextureSize,f={[li]:cn,[cn]:li,[vn]:vn},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Qm,fragmentShader:eg}),l=d.clone();l.defines.HORIZONTAL_PASS=1;const _=new Gt;_.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ct(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gc;let m=this.type;this.render=function(I,k,G){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||I.length===0)return;const w=i.getRenderTarget(),p=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(ai),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const q=m!==qn&&this.type===qn,le=m===qn&&this.type!==qn;for(let se=0,ie=I.length;se<ie;se++){const de=I[se],ne=de.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);const Me=ne.getFrameExtents();if(s.multiply(Me),r.copy(ne.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Me.x),s.x=r.x*Me.x,ne.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Me.y),s.y=r.y*Me.y,ne.mapSize.y=r.y)),ne.map===null||q===!0||le===!0){const we=this.type!==qn?{minFilter:Rn,magFilter:Rn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new Ei(s.x,s.y,we),ne.map.texture.name=de.name+".shadowMap",ne.camera.updateProjectionMatrix()}i.setRenderTarget(ne.map),i.clear();const Se=ne.getViewportCount();for(let we=0;we<Se;we++){const Fe=ne.getViewport(we);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),Z.viewport(o),ne.updateMatrices(de,we),n=ne.getFrustum(),y(k,G,ne.camera,de,this.type)}ne.isPointLightShadow!==!0&&this.type===qn&&g(ne,G),ne.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(w,p,B)};function g(I,k){const G=e.update(b);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,l.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ei(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(k,null,G,d,b,null),l.uniforms.shadow_pass.value=I.mapPass.texture,l.uniforms.resolution.value=I.mapSize,l.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(k,null,G,l,b,null)}function M(I,k,G,w){let p=null;const B=G.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(B!==void 0)p=B;else if(p=G.isPointLight===!0?u:a,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){const Z=p.uuid,q=k.uuid;let le=c[Z];le===void 0&&(le={},c[Z]=le);let se=le[q];se===void 0&&(se=p.clone(),le[q]=se,k.addEventListener("dispose",D)),p=se}if(p.visible=k.visible,p.wireframe=k.wireframe,w===qn?p.side=k.shadowSide!==null?k.shadowSide:k.side:p.side=k.shadowSide!==null?k.shadowSide:f[k.side],p.alphaMap=k.alphaMap,p.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,p.map=k.map,p.clipShadows=k.clipShadows,p.clippingPlanes=k.clippingPlanes,p.clipIntersection=k.clipIntersection,p.displacementMap=k.displacementMap,p.displacementScale=k.displacementScale,p.displacementBias=k.displacementBias,p.wireframeLinewidth=k.wireframeLinewidth,p.linewidth=k.linewidth,G.isPointLight===!0&&p.isMeshDistanceMaterial===!0){const Z=i.properties.get(p);Z.light=G}return p}function y(I,k,G,w,p){if(I.visible===!1)return;if(I.layers.test(k.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&p===qn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,I.matrixWorld);const q=e.update(I),le=I.material;if(Array.isArray(le)){const se=q.groups;for(let ie=0,de=se.length;ie<de;ie++){const ne=se[ie],Me=le[ne.materialIndex];if(Me&&Me.visible){const Se=M(I,Me,w,p);I.onBeforeShadow(i,I,k,G,q,Se,ne),i.renderBufferDirect(G,null,q,Se,I,ne),I.onAfterShadow(i,I,k,G,q,Se,ne)}}}else if(le.visible){const se=M(I,le,w,p);I.onBeforeShadow(i,I,k,G,q,se,null),i.renderBufferDirect(G,null,q,se,I,null),I.onAfterShadow(i,I,k,G,q,se,null)}}const Z=I.children;for(let q=0,le=Z.length;q<le;q++)y(Z[q],k,G,w,p)}function D(I){I.target.removeEventListener("dispose",D);for(const G in c){const w=c[G],p=I.target.uuid;p in w&&(w[p].dispose(),delete w[p])}}}const ng={[za]:Ba,[Ga]:Wa,[Ha]:Xa,[ss]:Va,[Ba]:za,[Wa]:Ga,[Xa]:Ha,[Va]:ss};function ig(i,e){function t(){let S=!1;const A=new Et;let P=null;const O=new Et(0,0,0,0);return{setMask:function(W){P!==W&&!S&&(i.colorMask(W,W,W,W),P=W)},setLocked:function(W){S=W},setClear:function(W,V,X,te,Y){Y===!0&&(W*=te,V*=te,X*=te),A.set(W,V,X,te),O.equals(A)===!1&&(i.clearColor(W,V,X,te),O.copy(A))},reset:function(){S=!1,P=null,O.set(-1,0,0,0)}}}function n(){let S=!1,A=!1,P=null,O=null,W=null;return{setReversed:function(V){if(A!==V){const X=e.get("EXT_clip_control");V?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),A=V;const te=W;W=null,this.setClear(te)}},getReversed:function(){return A},setTest:function(V){V?_e(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(V){P!==V&&!S&&(i.depthMask(V),P=V)},setFunc:function(V){if(A&&(V=ng[V]),O!==V){switch(V){case za:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=V}},setLocked:function(V){S=V},setClear:function(V){W!==V&&(A&&(V=1-V),i.clearDepth(V),W=V)},reset:function(){S=!1,P=null,O=null,W=null,A=!1}}}function s(){let S=!1,A=null,P=null,O=null,W=null,V=null,X=null,te=null,Y=null;return{setTest:function(j){S||(j?_e(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(j){A!==j&&!S&&(i.stencilMask(j),A=j)},setFunc:function(j,Re,Le){(P!==j||O!==Re||W!==Le)&&(i.stencilFunc(j,Re,Le),P=j,O=Re,W=Le)},setOp:function(j,Re,Le){(V!==j||X!==Re||te!==Le)&&(i.stencilOp(j,Re,Le),V=j,X=Re,te=Le)},setLocked:function(j){S=j},setClear:function(j){Y!==j&&(i.clearStencil(j),Y=j)},reset:function(){S=!1,A=null,P=null,O=null,W=null,V=null,X=null,te=null,Y=null}}}const r=new t,o=new n,a=new s,u=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,l=[],_=null,b=!1,v=null,m=null,g=null,M=null,y=null,D=null,I=null,k=new st(0,0,0),G=0,w=!1,p=null,B=null,Z=null,q=null,le=null;const se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,de=0;const ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ie=de>=1):ne.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ie=de>=2);let Me=null,Se={};const we=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Ge=new Et().fromArray(we),Ke=new Et().fromArray(Fe);function Ye(S,A,P,O){const W=new Uint8Array(4),V=i.createTexture();i.bindTexture(S,V),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<P;X++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(A,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(A+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return V}const ee={};ee[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(ss),he(!1),fe(el),_e(i.CULL_FACE),pe(ai);function _e(S){h[S]!==!0&&(i.enable(S),h[S]=!0)}function De(S){h[S]!==!1&&(i.disable(S),h[S]=!1)}function ze(S,A){return f[S]!==A?(i.bindFramebuffer(S,A),f[S]=A,S===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=A),S===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=A),!0):!1}function Ae(S,A){let P=l,O=!1;if(S){P=d.get(A),P===void 0&&(P=[],d.set(A,P));const W=S.textures;if(P.length!==W.length||P[0]!==i.COLOR_ATTACHMENT0){for(let V=0,X=W.length;V<X;V++)P[V]=i.COLOR_ATTACHMENT0+V;P.length=W.length,O=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,O=!0);O&&i.drawBuffers(P)}function nt(S){return _!==S?(i.useProgram(S),_=S,!0):!1}const Ie={[yi]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[du]:i.FUNC_REVERSE_SUBTRACT};Ie[pu]=i.MIN,Ie[mu]=i.MAX;const z={[gu]:i.ZERO,[_u]:i.ONE,[vu]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[bu]:i.DST_COLOR,[yu]:i.DST_ALPHA,[Mu]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[xu]:i.ONE_MINUS_DST_COLOR,[Su]:i.ONE_MINUS_DST_ALPHA,[Eu]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Ru]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(S,A,P,O,W,V,X,te,Y,j){if(S===ai){b===!0&&(De(i.BLEND),b=!1);return}if(b===!1&&(_e(i.BLEND),b=!0),S!==hu){if(S!==v||j!==w){if((m!==yi||y!==yi)&&(i.blendEquation(i.FUNC_ADD),m=yi,y=yi),j)switch(S){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lt:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}else switch(S){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}g=null,M=null,D=null,I=null,k.set(0,0,0),G=0,v=S,w=j}return}W=W||A,V=V||P,X=X||O,(A!==m||W!==y)&&(i.blendEquationSeparate(Ie[A],Ie[W]),m=A,y=W),(P!==g||O!==M||V!==D||X!==I)&&(i.blendFuncSeparate(z[P],z[O],z[V],z[X]),g=P,M=O,D=V,I=X),(te.equals(k)===!1||Y!==G)&&(i.blendColor(te.r,te.g,te.b,Y),k.copy(te),G=Y),v=S,w=!1}function re(S,A){S.side===vn?De(i.CULL_FACE):_e(i.CULL_FACE);let P=S.side===cn;A&&(P=!P),he(P),S.blending===xi&&S.transparent===!1?pe(ai):pe(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),o.setFunc(S.depthFunc),o.setTest(S.depthTest),o.setMask(S.depthWrite),r.setMask(S.colorWrite);const O=S.stencilWrite;a.setTest(O),O&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),ve(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(S){p!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),p=S)}function fe(S){S!==lu?(_e(i.CULL_FACE),S!==B&&(S===el?i.cullFace(i.BACK):S===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),B=S}function be(S){S!==Z&&(ie&&i.lineWidth(S),Z=S)}function ve(S,A,P){S?(_e(i.POLYGON_OFFSET_FILL),(q!==A||le!==P)&&(i.polygonOffset(A,P),q=A,le=P)):De(i.POLYGON_OFFSET_FILL)}function Pe(S){S?_e(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function Je(S){S===void 0&&(S=i.TEXTURE0+se-1),Me!==S&&(i.activeTexture(S),Me=S)}function ye(S,A,P){P===void 0&&(Me===null?P=i.TEXTURE0+se-1:P=Me);let O=Se[P];O===void 0&&(O={type:void 0,texture:void 0},Se[P]=O),(O.type!==S||O.texture!==A)&&(Me!==P&&(i.activeTexture(P),Me=P),i.bindTexture(S,A||ee[S]),O.type=S,O.texture=A)}function F(){const S=Se[Me];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function ce(){try{i.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function me(){try{i.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Ee(){try{i.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Ue(){try{i.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Ne(){try{i.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function xe(){try{i.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function U(S){Ge.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),Ge.copy(S))}function C(S){Ke.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),Ke.copy(S))}function T(S,A){let P=c.get(A);P===void 0&&(P=new WeakMap,c.set(A,P));let O=P.get(S);O===void 0&&(O=i.getUniformBlockIndex(A,S.name),P.set(S,O))}function E(S,A){const O=c.get(A).get(S);u.get(A)!==O&&(i.uniformBlockBinding(A,O,S.__bindingPointIndex),u.set(A,O))}function N(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Me=null,Se={},f={},d=new WeakMap,l=[],_=null,b=!1,v=null,m=null,g=null,M=null,y=null,D=null,I=null,k=new st(0,0,0),G=0,w=!1,p=null,B=null,Z=null,q=null,le=null,Ge.set(0,0,i.canvas.width,i.canvas.height),Ke.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:De,bindFramebuffer:ze,drawBuffers:Ae,useProgram:nt,setBlending:pe,setMaterial:re,setFlipSided:he,setCullFace:fe,setLineWidth:be,setPolygonOffset:ve,setScissorTest:Pe,activeTexture:Je,bindTexture:ye,unbindTexture:F,compressedTexImage2D:x,compressedTexImage3D:$,texImage2D:Ne,texImage3D:xe,updateUBOMapping:T,uniformBlockBinding:E,texStorage2D:Ee,texStorage3D:Ue,texSubImage2D:ce,texSubImage3D:me,compressedTexSubImage2D:ue,compressedTexSubImage3D:He,scissor:U,viewport:C,reset:N}}function sg(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap;let f;const d=new WeakMap;let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,x){return l?new OffscreenCanvas(F,x):Hr("canvas")}function b(F,x,$){let ce=1;const me=ye(F);if((me.width>$||me.height>$)&&(ce=$/Math.max(me.width,me.height)),ce<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const ue=Math.floor(ce*me.width),He=Math.floor(ce*me.height);f===void 0&&(f=_(ue,He));const Ee=x?_(ue,He):f;return Ee.width=ue,Ee.height=He,Ee.getContext("2d").drawImage(F,0,0,ue,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ue+"x"+He+")."),Ee}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),F;return F}function v(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function g(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,x,$,ce,me=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ue=x;if(x===i.RED&&($===i.FLOAT&&(ue=i.R32F),$===i.HALF_FLOAT&&(ue=i.R16F),$===i.UNSIGNED_BYTE&&(ue=i.R8)),x===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.R8UI),$===i.UNSIGNED_SHORT&&(ue=i.R16UI),$===i.UNSIGNED_INT&&(ue=i.R32UI),$===i.BYTE&&(ue=i.R8I),$===i.SHORT&&(ue=i.R16I),$===i.INT&&(ue=i.R32I)),x===i.RG&&($===i.FLOAT&&(ue=i.RG32F),$===i.HALF_FLOAT&&(ue=i.RG16F),$===i.UNSIGNED_BYTE&&(ue=i.RG8)),x===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.RG8UI),$===i.UNSIGNED_SHORT&&(ue=i.RG16UI),$===i.UNSIGNED_INT&&(ue=i.RG32UI),$===i.BYTE&&(ue=i.RG8I),$===i.SHORT&&(ue=i.RG16I),$===i.INT&&(ue=i.RG32I)),x===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),$===i.UNSIGNED_INT&&(ue=i.RGB32UI),$===i.BYTE&&(ue=i.RGB8I),$===i.SHORT&&(ue=i.RGB16I),$===i.INT&&(ue=i.RGB32I)),x===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),$===i.UNSIGNED_INT&&(ue=i.RGBA32UI),$===i.BYTE&&(ue=i.RGBA8I),$===i.SHORT&&(ue=i.RGBA16I),$===i.INT&&(ue=i.RGBA32I)),x===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),x===i.RGBA){const He=me?Br:mt.getTransfer(ce);$===i.FLOAT&&(ue=i.RGBA32F),$===i.HALF_FLOAT&&(ue=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ue=He===Tt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function y(F,x){let $;return F?x===null||x===Ti||x===Os?$=i.DEPTH24_STENCIL8:x===Zn?$=i.DEPTH32F_STENCIL8:x===Fs&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ti||x===Os?$=i.DEPTH_COMPONENT24:x===Zn?$=i.DEPTH_COMPONENT32F:x===Fs&&($=i.DEPTH_COMPONENT16),$}function D(F,x){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==Rn&&F.minFilter!==Un?Math.log2(Math.max(x.width,x.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?x.mipmaps.length:1}function I(F){const x=F.target;x.removeEventListener("dispose",I),G(x),x.isVideoTexture&&h.delete(x)}function k(F){const x=F.target;x.removeEventListener("dispose",k),p(x)}function G(F){const x=n.get(F);if(x.__webglInit===void 0)return;const $=F.source,ce=d.get($);if(ce){const me=ce[x.__cacheKey];me.usedTimes--,me.usedTimes===0&&w(F),Object.keys(ce).length===0&&d.delete($)}n.remove(F)}function w(F){const x=n.get(F);i.deleteTexture(x.__webglTexture);const $=F.source,ce=d.get($);delete ce[x.__cacheKey],o.memory.textures--}function p(F){const x=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(x.__webglFramebuffer[ce]))for(let me=0;me<x.__webglFramebuffer[ce].length;me++)i.deleteFramebuffer(x.__webglFramebuffer[ce][me]);else i.deleteFramebuffer(x.__webglFramebuffer[ce]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ce])}else{if(Array.isArray(x.__webglFramebuffer))for(let ce=0;ce<x.__webglFramebuffer.length;ce++)i.deleteFramebuffer(x.__webglFramebuffer[ce]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ce=0;ce<x.__webglColorRenderbuffer.length;ce++)x.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ce]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const $=F.textures;for(let ce=0,me=$.length;ce<me;ce++){const ue=n.get($[ce]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove($[ce])}n.remove(F)}let B=0;function Z(){B=0}function q(){const F=B;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),B+=1,F}function le(F){const x=[];return x.push(F.wrapS),x.push(F.wrapT),x.push(F.wrapR||0),x.push(F.magFilter),x.push(F.minFilter),x.push(F.anisotropy),x.push(F.internalFormat),x.push(F.format),x.push(F.type),x.push(F.generateMipmaps),x.push(F.premultiplyAlpha),x.push(F.flipY),x.push(F.unpackAlignment),x.push(F.colorSpace),x.join()}function se(F,x){const $=n.get(F);if(F.isVideoTexture&&Pe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){const ce=F.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee($,F,x);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+x)}function ie(F,x){const $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){ee($,F,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+x)}function de(F,x){const $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){ee($,F,x);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+x)}function ne(F,x){const $=n.get(F);if(F.version>0&&$.__version!==F.version){_e($,F,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+x)}const Me={[Ns]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},Se={[Rn]:i.NEAREST,[Ou]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},we={[Gu]:i.NEVER,[Yu]:i.ALWAYS,[Hu]:i.LESS,[Cc]:i.LEQUAL,[Vu]:i.EQUAL,[qu]:i.GEQUAL,[Wu]:i.GREATER,[Xu]:i.NOTEQUAL};function Fe(F,x){if(x.type===Zn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Un||x.magFilter===Kr||x.magFilter===Qs||x.magFilter===bi||x.minFilter===Un||x.minFilter===Kr||x.minFilter===Qs||x.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Me[x.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Me[x.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Me[x.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Se[x.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Se[x.minFilter]),x.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,we[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Rn||x.minFilter!==Qs&&x.minFilter!==bi||x.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ge(F,x){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,x.addEventListener("dispose",I));const ce=x.source;let me=d.get(ce);me===void 0&&(me={},d.set(ce,me));const ue=le(x);if(ue!==F.__cacheKey){me[ue]===void 0&&(me[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),me[ue].usedTimes++;const He=me[F.__cacheKey];He!==void 0&&(me[F.__cacheKey].usedTimes--,He.usedTimes===0&&w(x)),F.__cacheKey=ue,F.__webglTexture=me[ue].texture}return $}function Ke(F,x,$){return Math.floor(Math.floor(F/$)/x)}function Ye(F,x,$,ce){const ue=F.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,$,ce,x.data);else{ue.sort((xe,U)=>xe.start-U.start);let He=0;for(let xe=1;xe<ue.length;xe++){const U=ue[He],C=ue[xe],T=U.start+U.count,E=Ke(C.start,x.width,4),N=Ke(U.start,x.width,4);C.start<=T+1&&E===N&&Ke(C.start+C.count-1,x.width,4)===E?U.count=Math.max(U.count,C.start+C.count-U.start):(++He,ue[He]=C)}ue.length=He+1;const Ee=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xe=0,U=ue.length;xe<U;xe++){const C=ue[xe],T=Math.floor(C.start/4),E=Math.ceil(C.count/4),N=T%x.width,S=Math.floor(T/x.width),A=E,P=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,N),i.pixelStorei(i.UNPACK_SKIP_ROWS,S),t.texSubImage2D(i.TEXTURE_2D,0,N,S,A,P,$,ce,x.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function ee(F,x,$){let ce=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ce=i.TEXTURE_3D);const me=Ge(F,x),ue=x.source;t.bindTexture(ce,F.__webglTexture,i.TEXTURE0+$);const He=n.get(ue);if(ue.version!==He.__version||me===!0){t.activeTexture(i.TEXTURE0+$);const Ee=mt.getPrimaries(mt.workingColorSpace),Ue=x.colorSpace===si?null:mt.getPrimaries(x.colorSpace),Ne=x.colorSpace===si||Ee===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let xe=b(x.image,!1,s.maxTextureSize);xe=Je(x,xe);const U=r.convert(x.format,x.colorSpace),C=r.convert(x.type);let T=M(x.internalFormat,U,C,x.colorSpace,x.isVideoTexture);Fe(ce,x);let E;const N=x.mipmaps,S=x.isVideoTexture!==!0,A=He.__version===void 0||me===!0,P=ue.dataReady,O=D(x,xe);if(x.isDepthTexture)T=y(x.format===zs,x.type),A&&(S?t.texStorage2D(i.TEXTURE_2D,1,T,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,T,xe.width,xe.height,0,U,C,null));else if(x.isDataTexture)if(N.length>0){S&&A&&t.texStorage2D(i.TEXTURE_2D,O,T,N[0].width,N[0].height);for(let W=0,V=N.length;W<V;W++)E=N[W],S?P&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,E.width,E.height,U,C,E.data):t.texImage2D(i.TEXTURE_2D,W,T,E.width,E.height,0,U,C,E.data);x.generateMipmaps=!1}else S?(A&&t.texStorage2D(i.TEXTURE_2D,O,T,xe.width,xe.height),P&&Ye(x,xe,U,C)):t.texImage2D(i.TEXTURE_2D,0,T,xe.width,xe.height,0,U,C,xe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){S&&A&&t.texStorage3D(i.TEXTURE_2D_ARRAY,O,T,N[0].width,N[0].height,xe.depth);for(let W=0,V=N.length;W<V;W++)if(E=N[W],x.format!==An)if(U!==null)if(S){if(P)if(x.layerUpdates.size>0){const X=Nl(E.width,E.height,x.format,x.type);for(const te of x.layerUpdates){const Y=E.data.subarray(te*X/E.data.BYTES_PER_ELEMENT,(te+1)*X/E.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,te,E.width,E.height,1,U,Y)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,E.width,E.height,xe.depth,U,E.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,T,E.width,E.height,xe.depth,0,E.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else S?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,E.width,E.height,xe.depth,U,C,E.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,T,E.width,E.height,xe.depth,0,U,C,E.data)}else{S&&A&&t.texStorage2D(i.TEXTURE_2D,O,T,N[0].width,N[0].height);for(let W=0,V=N.length;W<V;W++)E=N[W],x.format!==An?U!==null?S?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,E.width,E.height,U,E.data):t.compressedTexImage2D(i.TEXTURE_2D,W,T,E.width,E.height,0,E.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):S?P&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,E.width,E.height,U,C,E.data):t.texImage2D(i.TEXTURE_2D,W,T,E.width,E.height,0,U,C,E.data)}else if(x.isDataArrayTexture)if(S){if(A&&t.texStorage3D(i.TEXTURE_2D_ARRAY,O,T,xe.width,xe.height,xe.depth),P)if(x.layerUpdates.size>0){const W=Nl(xe.width,xe.height,x.format,x.type);for(const V of x.layerUpdates){const X=xe.data.subarray(V*W/xe.data.BYTES_PER_ELEMENT,(V+1)*W/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,V,xe.width,xe.height,1,U,C,X)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,U,C,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,T,xe.width,xe.height,xe.depth,0,U,C,xe.data);else if(x.isData3DTexture)S?(A&&t.texStorage3D(i.TEXTURE_3D,O,T,xe.width,xe.height,xe.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,U,C,xe.data)):t.texImage3D(i.TEXTURE_3D,0,T,xe.width,xe.height,xe.depth,0,U,C,xe.data);else if(x.isFramebufferTexture){if(A)if(S)t.texStorage2D(i.TEXTURE_2D,O,T,xe.width,xe.height);else{let W=xe.width,V=xe.height;for(let X=0;X<O;X++)t.texImage2D(i.TEXTURE_2D,X,T,W,V,0,U,C,null),W>>=1,V>>=1}}else if(N.length>0){if(S&&A){const W=ye(N[0]);t.texStorage2D(i.TEXTURE_2D,O,T,W.width,W.height)}for(let W=0,V=N.length;W<V;W++)E=N[W],S?P&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,U,C,E):t.texImage2D(i.TEXTURE_2D,W,T,U,C,E);x.generateMipmaps=!1}else if(S){if(A){const W=ye(xe);t.texStorage2D(i.TEXTURE_2D,O,T,W.width,W.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,U,C,xe)}else t.texImage2D(i.TEXTURE_2D,0,T,U,C,xe);v(x)&&m(ce),He.__version=ue.version,x.onUpdate&&x.onUpdate(x)}F.__version=x.version}function _e(F,x,$){if(x.image.length!==6)return;const ce=Ge(F,x),me=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+$);const ue=n.get(me);if(me.version!==ue.__version||ce===!0){t.activeTexture(i.TEXTURE0+$);const He=mt.getPrimaries(mt.workingColorSpace),Ee=x.colorSpace===si?null:mt.getPrimaries(x.colorSpace),Ue=x.colorSpace===si||He===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ne=x.isCompressedTexture||x.image[0].isCompressedTexture,xe=x.image[0]&&x.image[0].isDataTexture,U=[];for(let V=0;V<6;V++)!Ne&&!xe?U[V]=b(x.image[V],!0,s.maxCubemapSize):U[V]=xe?x.image[V].image:x.image[V],U[V]=Je(x,U[V]);const C=U[0],T=r.convert(x.format,x.colorSpace),E=r.convert(x.type),N=M(x.internalFormat,T,E,x.colorSpace),S=x.isVideoTexture!==!0,A=ue.__version===void 0||ce===!0,P=me.dataReady;let O=D(x,C);Fe(i.TEXTURE_CUBE_MAP,x);let W;if(Ne){S&&A&&t.texStorage2D(i.TEXTURE_CUBE_MAP,O,N,C.width,C.height);for(let V=0;V<6;V++){W=U[V].mipmaps;for(let X=0;X<W.length;X++){const te=W[X];x.format!==An?T!==null?S?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,X,0,0,te.width,te.height,T,te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,X,N,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):S?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,X,0,0,te.width,te.height,T,E,te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,X,N,te.width,te.height,0,T,E,te.data)}}}else{if(W=x.mipmaps,S&&A){W.length>0&&O++;const V=ye(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,O,N,V.width,V.height)}for(let V=0;V<6;V++)if(xe){S?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,U[V].width,U[V].height,T,E,U[V].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,N,U[V].width,U[V].height,0,T,E,U[V].data);for(let X=0;X<W.length;X++){const Y=W[X].image[V].image;S?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,X+1,0,0,Y.width,Y.height,T,E,Y.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,X+1,N,Y.width,Y.height,0,T,E,Y.data)}}else{S?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,T,E,U[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,N,T,E,U[V]);for(let X=0;X<W.length;X++){const te=W[X];S?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,X+1,0,0,T,E,te.image[V]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,X+1,N,T,E,te.image[V])}}}v(x)&&m(i.TEXTURE_CUBE_MAP),ue.__version=me.version,x.onUpdate&&x.onUpdate(x)}F.__version=x.version}function De(F,x,$,ce,me,ue){const He=r.convert($.format,$.colorSpace),Ee=r.convert($.type),Ue=M($.internalFormat,He,Ee,$.colorSpace),Ne=n.get(x),xe=n.get($);if(xe.__renderTarget=x,!Ne.__hasExternalTextures){const U=Math.max(1,x.width>>ue),C=Math.max(1,x.height>>ue);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ue,Ue,U,C,x.depth,0,He,Ee,null):t.texImage2D(me,ue,Ue,U,C,0,He,Ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),ve(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,me,xe.__webglTexture,0,be(x)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,me,xe.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(F,x,$){if(i.bindRenderbuffer(i.RENDERBUFFER,F),x.depthBuffer){const ce=x.depthTexture,me=ce&&ce.isDepthTexture?ce.type:null,ue=y(x.stencilBuffer,me),He=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=be(x);ve(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,ue,x.width,x.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ue,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,F)}else{const ce=x.textures;for(let me=0;me<ce.length;me++){const ue=ce[me],He=r.convert(ue.format,ue.colorSpace),Ee=r.convert(ue.type),Ue=M(ue.internalFormat,He,Ee,ue.colorSpace),Ne=be(x);$&&ve(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ue,x.width,x.height):ve(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(F,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ce=n.get(x.depthTexture);ce.__renderTarget=x,(!ce.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),se(x.depthTexture,0);const me=ce.__webglTexture,ue=be(x);if(x.depthTexture.format===ks)ve(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(x.depthTexture.format===zs)ve(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function nt(F){const x=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==F.depthTexture){const ce=F.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ce){const me=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ce.removeEventListener("dispose",me)};ce.addEventListener("dispose",me),x.__depthDisposeCallback=me}x.__boundDepthTexture=ce}if(F.depthTexture&&!x.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const ce=F.texture.mipmaps;ce&&ce.length>0?Ae(x.__webglFramebuffer[0],F):Ae(x.__webglFramebuffer,F)}else if($){x.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ce]),x.__webglDepthbuffer[ce]===void 0)x.__webglDepthbuffer[ce]=i.createRenderbuffer(),ze(x.__webglDepthbuffer[ce],F,!1);else{const me=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ue)}}else{const ce=F.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ze(x.__webglDepthbuffer,F,!1);else{const me=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ue)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(F,x,$){const ce=n.get(F);x!==void 0&&De(ce.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&nt(F)}function z(F){const x=F.texture,$=n.get(F),ce=n.get(x);F.addEventListener("dispose",k);const me=F.textures,ue=F.isWebGLCubeRenderTarget===!0,He=me.length>1;if(He||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=x.version,o.memory.textures++),ue){$.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(x.mipmaps&&x.mipmaps.length>0){$.__webglFramebuffer[Ee]=[];for(let Ue=0;Ue<x.mipmaps.length;Ue++)$.__webglFramebuffer[Ee][Ue]=i.createFramebuffer()}else $.__webglFramebuffer[Ee]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ee=0;Ee<x.mipmaps.length;Ee++)$.__webglFramebuffer[Ee]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(He)for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){const Ne=n.get(me[Ee]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&ve(F)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ee=0;Ee<me.length;Ee++){const Ue=me[Ee];$.__webglColorRenderbuffer[Ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Ee]);const Ne=r.convert(Ue.format,Ue.colorSpace),xe=r.convert(Ue.type),U=M(Ue.internalFormat,Ne,xe,Ue.colorSpace,F.isXRRenderTarget===!0),C=be(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,C,U,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,$.__webglColorRenderbuffer[Ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ze($.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,x);for(let Ee=0;Ee<6;Ee++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ue=0;Ue<x.mipmaps.length;Ue++)De($.__webglFramebuffer[Ee][Ue],F,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ue);else De($.__webglFramebuffer[Ee],F,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);v(x)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){const Ne=me[Ee],xe=n.get(Ne);let U=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(U=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,xe.__webglTexture),Fe(U,Ne),De($.__webglFramebuffer,F,Ne,i.COLOR_ATTACHMENT0+Ee,U,0),v(Ne)&&m(U)}t.unbindTexture()}else{let Ee=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ee=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ce.__webglTexture),Fe(Ee,x),x.mipmaps&&x.mipmaps.length>0)for(let Ue=0;Ue<x.mipmaps.length;Ue++)De($.__webglFramebuffer[Ue],F,x,i.COLOR_ATTACHMENT0,Ee,Ue);else De($.__webglFramebuffer,F,x,i.COLOR_ATTACHMENT0,Ee,0);v(x)&&m(Ee),t.unbindTexture()}F.depthBuffer&&nt(F)}function pe(F){const x=F.textures;for(let $=0,ce=x.length;$<ce;$++){const me=x[$];if(v(me)){const ue=g(F),He=n.get(me).__webglTexture;t.bindTexture(ue,He),m(ue),t.unbindTexture()}}}const re=[],he=[];function fe(F){if(F.samples>0){if(ve(F)===!1){const x=F.textures,$=F.width,ce=F.height;let me=i.COLOR_BUFFER_BIT;const ue=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(F),Ee=x.length>1;if(Ee)for(let Ne=0;Ne<x.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);const Ue=F.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ne=0;Ne<x.length;Ne++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),Ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[Ne]);const xe=n.get(x[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,$,ce,0,0,$,ce,me,i.NEAREST),u===!0&&(re.length=0,he.length=0,re.push(i.COLOR_ATTACHMENT0+Ne),F.depthBuffer&&F.resolveDepthBuffer===!1&&(re.push(ue),he.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ee)for(let Ne=0;Ne<x.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,He.__webglColorRenderbuffer[Ne]);const xe=n.get(x[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&u){const x=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function be(F){return Math.min(s.maxSamples,F.samples)}function ve(F){const x=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Pe(F){const x=o.render.frame;h.get(F)!==x&&(h.set(F,x),F.update())}function Je(F,x){const $=F.colorSpace,ce=F.format,me=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==os&&$!==si&&(mt.getTransfer($)===Tt?(ce!==An||me!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),x}function ye(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=Z,this.setTexture2D=se,this.setTexture2DArray=ie,this.setTexture3D=de,this.setTextureCube=ne,this.rebindTextures=Ie,this.setupRenderTarget=z,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=De,this.useMultisampledRTT=ve}function rg(i,e){function t(n,s=si){let r;const o=mt.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Xs)return i.HALF_FLOAT;if(n===Tc)return i.ALPHA;if(n===Ec)return i.RGB;if(n===An)return i.RGBA;if(n===ks)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===Ac)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===Ur||n===Nr||n===Fr||n===Or)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===Ja||n===ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===eo)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===to)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===vo||n===Mo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===So||n===bo||n===xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`;class lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kn({vertexShader:ag,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cg extends us{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",u=1,c=null,h=null,f=null,d=null,l=null,_=null;const b=typeof XRWebGLBinding<"u",v=new lg,m={},g=t.getContextAttributes();let M=null,y=null;const D=[],I=[],k=new Te;let G=null;const w=new dn;w.viewport=new Et;const p=new dn;p.viewport=new Et;const B=[w,p],Z=new Cf;let q=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let _e=D[ee];return _e===void 0&&(_e=new _a,D[ee]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ee){let _e=D[ee];return _e===void 0&&(_e=new _a,D[ee]=_e),_e.getGripSpace()},this.getHand=function(ee){let _e=D[ee];return _e===void 0&&(_e=new _a,D[ee]=_e),_e.getHandSpace()};function se(ee){const _e=I.indexOf(ee.inputSource);if(_e===-1)return;const De=D[_e];De!==void 0&&(De.update(ee.inputSource,ee.frame,c||o),De.dispatchEvent({type:ee.type,data:ee.inputSource}))}function ie(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",de);for(let ee=0;ee<D.length;ee++){const _e=I[ee];_e!==null&&(I[ee]=null,D[ee].disconnect(_e))}q=null,le=null,v.reset();for(const ee in m)delete m[ee];e.setRenderTarget(M),l=null,d=null,f=null,s=null,y=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(G),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",de),g.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(k),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,ze=null,Ae=null;g.depth&&(Ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=g.stencil?zs:ks,ze=g.stencil?Os:Ti);const nt={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ei(d.textureWidth,d.textureHeight,{format:An,type:On,depthTexture:new Hc(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const De={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),y=new Ei(l.framebufferWidth,l.framebufferHeight,{format:An,type:On,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),c=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function de(ee){for(let _e=0;_e<ee.removed.length;_e++){const De=ee.removed[_e],ze=I.indexOf(De);ze>=0&&(I[ze]=null,D[ze].disconnect(De))}for(let _e=0;_e<ee.added.length;_e++){const De=ee.added[_e];let ze=I.indexOf(De);if(ze===-1){for(let nt=0;nt<D.length;nt++)if(nt>=I.length){I.push(De),ze=nt;break}else if(I[nt]===null){I[nt]=De,ze=nt;break}if(ze===-1)break}const Ae=D[ze];Ae&&Ae.connect(De)}}const ne=new H,Me=new H;function Se(ee,_e,De){ne.setFromMatrixPosition(_e.matrixWorld),Me.setFromMatrixPosition(De.matrixWorld);const ze=ne.distanceTo(Me),Ae=_e.projectionMatrix.elements,nt=De.projectionMatrix.elements,Ie=Ae[14]/(Ae[10]-1),z=Ae[14]/(Ae[10]+1),pe=(Ae[9]+1)/Ae[5],re=(Ae[9]-1)/Ae[5],he=(Ae[8]-1)/Ae[0],fe=(nt[8]+1)/nt[0],be=Ie*he,ve=Ie*fe,Pe=ze/(-he+fe),Je=Pe*-he;if(_e.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Je),ee.translateZ(Pe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Ae[10]===-1)ee.projectionMatrix.copy(_e.projectionMatrix),ee.projectionMatrixInverse.copy(_e.projectionMatrixInverse);else{const ye=Ie+Pe,F=z+Pe,x=be-Je,$=ve+(ze-Je),ce=pe*z/F*ye,me=re*z/F*ye;ee.projectionMatrix.makePerspective(x,$,ce,me,ye,F),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function we(ee,_e){_e===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(_e.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let _e=ee.near,De=ee.far;v.texture!==null&&(v.depthNear>0&&(_e=v.depthNear),v.depthFar>0&&(De=v.depthFar)),Z.near=p.near=w.near=_e,Z.far=p.far=w.far=De,(q!==Z.near||le!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),q=Z.near,le=Z.far),Z.layers.mask=ee.layers.mask|6,w.layers.mask=Z.layers.mask&3,p.layers.mask=Z.layers.mask&5;const ze=ee.parent,Ae=Z.cameras;we(Z,ze);for(let nt=0;nt<Ae.length;nt++)we(Ae[nt],ze);Ae.length===2?Se(Z,w,p):Z.projectionMatrix.copy(w.projectionMatrix),Fe(ee,Z,ze)};function Fe(ee,_e,De){De===null?ee.matrix.copy(_e.matrixWorld):(ee.matrix.copy(De.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(_e.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(_e.projectionMatrix),ee.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Bs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&l===null))return u},this.setFoveation=function(ee){u=ee,d!==null&&(d.fixedFoveation=ee),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(Z)},this.getCameraTexture=function(ee){return m[ee]};let Ge=null;function Ke(ee,_e){if(h=_e.getViewerPose(c||o),_=_e,h!==null){const De=h.views;l!==null&&(e.setRenderTargetFramebuffer(y,l.framebuffer),e.setRenderTarget(y));let ze=!1;De.length!==Z.cameras.length&&(Z.cameras.length=0,ze=!0);for(let z=0;z<De.length;z++){const pe=De[z];let re=null;if(l!==null)re=l.getViewport(pe);else{const fe=f.getViewSubImage(d,pe);re=fe.viewport,z===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let he=B[z];he===void 0&&(he=new dn,he.layers.enable(z),he.viewport=new Et,B[z]=he),he.matrix.fromArray(pe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(pe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(re.x,re.y,re.width,re.height),z===0&&(Z.matrix.copy(he.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ze===!0&&Z.cameras.push(he)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();const z=f.getDepthInformation(De[0]);z&&z.isValid&&z.texture&&v.init(z,s.renderState)}if(Ae&&Ae.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let z=0;z<De.length;z++){const pe=De[z].camera;if(pe){let re=m[pe];re||(re=new Vc,m[pe]=re);const he=f.getCameraImage(pe);re.sourceTexture=he}}}}for(let De=0;De<D.length;De++){const ze=I[De],Ae=D[De];ze!==null&&Ae!==void 0&&Ae.update(ze,_e,c||o)}Ge&&Ge(ee,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),_=null}const Ye=new tu;Ye.setAnimationLoop(Ke),this.setAnimationLoop=function(ee){Ge=ee},this.dispose=function(){}}}const gi=new kn,ug=new At;function hg(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,Oc(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,g,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),f(v,m)):m.isMeshPhongMaterial?(r(v,m),h(v,m)):m.isMeshStandardMaterial?(r(v,m),d(v,m),m.isMeshPhysicalMaterial&&l(v,m,y)):m.isMeshMatcapMaterial?(r(v,m),_(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),b(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?u(v,m,g,M):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===cn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===cn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const g=e.get(m),M=g.envMap,y=g.envMapRotation;M&&(v.envMap.value=M,gi.copy(y),gi.x*=-1,gi.y*=-1,gi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),v.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(gi)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function u(v,m,g,M){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*g,v.scale.value=M*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function f(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function l(v,m,g){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,m){m.matcap&&(v.matcap.value=m.matcap)}function b(v,m){const g=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fg(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(g,M){const y=M.program;n.uniformBlockBinding(g,y)}function c(g,M){let y=s[g.id];y===void 0&&(_(g),y=h(g),s[g.id]=y,g.addEventListener("dispose",v));const D=M.program;n.updateUBOMapping(g,D);const I=e.render.frame;r[g.id]!==I&&(d(g),r[g.id]=I)}function h(g){const M=f();g.__bindingPointIndex=M;const y=i.createBuffer(),D=g.__size,I=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function f(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){const M=s[g.id],y=g.uniforms,D=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let I=0,k=y.length;I<k;I++){const G=Array.isArray(y[I])?y[I]:[y[I]];for(let w=0,p=G.length;w<p;w++){const B=G[w];if(l(B,I,w,D)===!0){const Z=B.__offset,q=Array.isArray(B.value)?B.value:[B.value];let le=0;for(let se=0;se<q.length;se++){const ie=q[se],de=b(ie);typeof ie=="number"||typeof ie=="boolean"?(B.__data[0]=ie,i.bufferSubData(i.UNIFORM_BUFFER,Z+le,B.__data)):ie.isMatrix3?(B.__data[0]=ie.elements[0],B.__data[1]=ie.elements[1],B.__data[2]=ie.elements[2],B.__data[3]=0,B.__data[4]=ie.elements[3],B.__data[5]=ie.elements[4],B.__data[6]=ie.elements[5],B.__data[7]=0,B.__data[8]=ie.elements[6],B.__data[9]=ie.elements[7],B.__data[10]=ie.elements[8],B.__data[11]=0):(ie.toArray(B.__data,le),le+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(g,M,y,D){const I=g.value,k=M+"_"+y;if(D[k]===void 0)return typeof I=="number"||typeof I=="boolean"?D[k]=I:D[k]=I.clone(),!0;{const G=D[k];if(typeof I=="number"||typeof I=="boolean"){if(G!==I)return D[k]=I,!0}else if(G.equals(I)===!1)return G.copy(I),!0}return!1}function _(g){const M=g.uniforms;let y=0;const D=16;for(let k=0,G=M.length;k<G;k++){const w=Array.isArray(M[k])?M[k]:[M[k]];for(let p=0,B=w.length;p<B;p++){const Z=w[p],q=Array.isArray(Z.value)?Z.value:[Z.value];for(let le=0,se=q.length;le<se;le++){const ie=q[le],de=b(ie),ne=y%D,Me=ne%de.boundary,Se=ne+Me;y+=Me,Se!==0&&D-Se<de.storage&&(y+=D-Se),Z.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=y,y+=de.storage}}}const I=y%D;return I>0&&(y+=D-I),g.__size=y,g.__cache={},this}function b(g){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=48,M.storage=48):g.isMatrix4?(M.boundary=64,M.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),M}function v(g){const M=g.target;M.removeEventListener("dispose",v);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const g in s)i.deleteBuffer(s[g]);o=[],s={},r={}}return{bind:u,update:c,dispose:m}}class dg{constructor(e={}){const{canvas:t=uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;const _=new Uint32Array(4),b=new Int32Array(4);let v=null,m=null;const g=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let D=!1;this._outputColorSpace=an;let I=0,k=0,G=null,w=-1,p=null;const B=new Et,Z=new Et;let q=null;const le=new st(0);let se=0,ie=t.width,de=t.height,ne=1,Me=null,Se=null;const we=new Et(0,0,ie,de),Fe=new Et(0,0,ie,de);let Ge=!1;const Ke=new Ho;let Ye=!1,ee=!1;const _e=new At,De=new H,ze=new Et,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function Ie(){return G===null?ne:1}let z=n;function pe(R,K){return t.getContext(R,K)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Io}`),t.addEventListener("webglcontextlost",P,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",W,!1),z===null){const K="webgl2";if(z=pe(K,R),z===null)throw pe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,he,fe,be,ve,Pe,Je,ye,F,x,$,ce,me,ue,He,Ee,Ue,Ne,xe,U,C,T,E,N;function S(){re=new xp(z),re.init(),T=new rg(z,re),he=new gp(z,re,e,T),fe=new ig(z,re),he.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),be=new wp(z),ve=new Wm,Pe=new sg(z,re,fe,ve,he,T,be),Je=new vp(y),ye=new bp(y),F=new If(z),E=new pp(z,F),x=new Tp(z,F,be,E),$=new Rp(z,x,F,be),xe=new Ap(z,he,Pe),Ee=new _p(ve),ce=new Vm(y,Je,ye,re,he,E,Ee),me=new hg(y,ve),ue=new qm,He=new jm(re),Ne=new dp(y,Je,ye,fe,$,l,u),Ue=new tg(y,$,he),N=new fg(z,be,he,fe),U=new mp(z,re,be),C=new Ep(z,re,be),be.programs=ce.programs,y.capabilities=he,y.extensions=re,y.properties=ve,y.renderLists=ue,y.shadowMap=Ue,y.state=fe,y.info=be}S();const A=new cg(y,z);this.xr=A,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(R){R!==void 0&&(ne=R,this.setSize(ie,de,!1))},this.getSize=function(R){return R.set(ie,de)},this.setSize=function(R,K,ae=!0){if(A.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=R,de=K,t.width=Math.floor(R*ne),t.height=Math.floor(K*ne),ae===!0&&(t.style.width=R+"px",t.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(ie*ne,de*ne).floor()},this.setDrawingBufferSize=function(R,K,ae){ie=R,de=K,ne=ae,t.width=Math.floor(R*ae),t.height=Math.floor(K*ae),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(we)},this.setViewport=function(R,K,ae,oe){R.isVector4?we.set(R.x,R.y,R.z,R.w):we.set(R,K,ae,oe),fe.viewport(B.copy(we).multiplyScalar(ne).round())},this.getScissor=function(R){return R.copy(Fe)},this.setScissor=function(R,K,ae,oe){R.isVector4?Fe.set(R.x,R.y,R.z,R.w):Fe.set(R,K,ae,oe),fe.scissor(Z.copy(Fe).multiplyScalar(ne).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(R){fe.setScissorTest(Ge=R)},this.setOpaqueSort=function(R){Me=R},this.setTransparentSort=function(R){Se=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,ae=!0){let oe=0;if(R){let J=!1;if(G!==null){const Ce=G.texture.format;J=Ce===ko||Ce===Oo||Ce===Fo}if(J){const Ce=G.texture.type,ke=Ce===On||Ce===Ti||Ce===Fs||Ce===Os||Ce===Uo||Ce===No,We=Ne.getClearColor(),Ve=Ne.getClearAlpha(),$e=We.r,et=We.g,Xe=We.b;ke?(_[0]=$e,_[1]=et,_[2]=Xe,_[3]=Ve,z.clearBufferuiv(z.COLOR,0,_)):(b[0]=$e,b[1]=et,b[2]=Xe,b[3]=Ve,z.clearBufferiv(z.COLOR,0,b))}else oe|=z.COLOR_BUFFER_BIT}K&&(oe|=z.DEPTH_BUFFER_BIT),ae&&(oe|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",P,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",W,!1),Ne.dispose(),ue.dispose(),He.dispose(),ve.dispose(),Je.dispose(),ye.dispose(),$.dispose(),E.dispose(),N.dispose(),ce.dispose(),A.dispose(),A.removeEventListener("sessionstart",Le),A.removeEventListener("sessionend",ot),wt.stop()};function P(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const R=be.autoReset,K=Ue.enabled,ae=Ue.autoUpdate,oe=Ue.needsUpdate,J=Ue.type;S(),be.autoReset=R,Ue.enabled=K,Ue.autoUpdate=ae,Ue.needsUpdate=oe,Ue.type=J}function W(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function V(R){const K=R.target;K.removeEventListener("dispose",V),X(K)}function X(R){te(R),ve.remove(R)}function te(R){const K=ve.get(R).programs;K!==void 0&&(K.forEach(function(ae){ce.releaseProgram(ae)}),R.isShaderMaterial&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,ae,oe,J,Ce){K===null&&(K=Ae);const ke=J.isMesh&&J.matrixWorld.determinant()<0,We=Zr(R,K,ae,oe,J);fe.setMaterial(oe,ke);let Ve=ae.index,$e=1;if(oe.wireframe===!0){if(Ve=x.getWireframeAttribute(ae),Ve===void 0)return;$e=2}const et=ae.drawRange,Xe=ae.attributes.position;let ht=et.start*$e,rt=(et.start+et.count)*$e;Ce!==null&&(ht=Math.max(ht,Ce.start*$e),rt=Math.min(rt,(Ce.start+Ce.count)*$e)),Ve!==null?(ht=Math.max(ht,0),rt=Math.min(rt,Ve.count)):Xe!=null&&(ht=Math.max(ht,0),rt=Math.min(rt,Xe.count));const vt=rt-ht;if(vt<0||vt===1/0)return;E.setup(J,oe,We,ae,Ve);let St,gt=U;if(Ve!==null&&(St=F.get(Ve),gt=C,gt.setIndex(St)),J.isMesh)oe.wireframe===!0?(fe.setLineWidth(oe.wireframeLinewidth*Ie()),gt.setMode(z.LINES)):gt.setMode(z.TRIANGLES);else if(J.isLine){let qe=oe.linewidth;qe===void 0&&(qe=1),fe.setLineWidth(qe*Ie()),J.isLineSegments?gt.setMode(z.LINES):J.isLineLoop?gt.setMode(z.LINE_LOOP):gt.setMode(z.LINE_STRIP)}else J.isPoints?gt.setMode(z.POINTS):J.isSprite&&gt.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))gt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const qe=J._multiDrawStarts,dt=J._multiDrawCounts,ft=J._multiDrawCount,Wt=Ve?F.get(Ve).bytesPerElement:1,Cn=ve.get(oe).currentProgram.getUniforms();for(let kt=0;kt<ft;kt++)Cn.setValue(z,"_gl_DrawID",kt),gt.render(qe[kt]/Wt,dt[kt])}else if(J.isInstancedMesh)gt.renderInstances(ht,vt,J.count);else if(ae.isInstancedBufferGeometry){const qe=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,dt=Math.min(ae.instanceCount,qe);gt.renderInstances(ht,vt,dt)}else gt.render(ht,vt)};function Y(R,K,ae){R.transparent===!0&&R.side===vn&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,Pi(R,K,ae),R.side=li,R.needsUpdate=!0,Pi(R,K,ae),R.side=vn):Pi(R,K,ae)}this.compile=function(R,K,ae=null){ae===null&&(ae=R),m=He.get(ae),m.init(K),M.push(m),ae.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),R!==ae&&R.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights();const oe=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ce=J.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){const We=Ce[ke];Y(We,ae,J),oe.add(We)}else Y(Ce,ae,J),oe.add(Ce)}),m=M.pop(),oe},this.compileAsync=function(R,K,ae=null){const oe=this.compile(R,K,ae);return new Promise(J=>{function Ce(){if(oe.forEach(function(ke){ve.get(ke).currentProgram.isReady()&&oe.delete(ke)}),oe.size===0){J(R);return}setTimeout(Ce,10)}re.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let j=null;function Re(R){j&&j(R)}function Le(){wt.stop()}function ot(){wt.start()}const wt=new tu;wt.setAnimationLoop(Re),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(R){j=R,A.setAnimationLoop(R),R===null?wt.stop():wt.start()},A.addEventListener("sessionstart",Le),A.addEventListener("sessionend",ot),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),A.enabled===!0&&A.isPresenting===!0&&(A.cameraAutoUpdate===!0&&A.updateCamera(K),K=A.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,K,G),m=He.get(R,M.length),m.init(K),M.push(m),_e.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Ke.setFromProjectionMatrix(_e,Nn,K.reversedDepth),ee=this.localClippingEnabled,Ye=Ee.init(this.clippingPlanes,ee),v=ue.get(R,g.length),v.init(),g.push(v),A.enabled===!0&&A.isPresenting===!0){const Ce=y.xr.getDepthSensingMesh();Ce!==null&&Qt(Ce,K,-1/0,y.sortObjects)}Qt(R,K,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(Me,Se),nt=A.enabled===!1||A.isPresenting===!1||A.hasDepthSensing()===!1,nt&&Ne.addToRenderList(v,R),this.info.render.frame++,Ye===!0&&Ee.beginShadows();const ae=m.state.shadowsArray;Ue.render(ae,R,K),Ye===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=v.opaque,J=v.transmissive;if(m.setupLights(),K.isArrayCamera){const Ce=K.cameras;if(J.length>0)for(let ke=0,We=Ce.length;ke<We;ke++){const Ve=Ce[ke];$t(oe,J,R,Ve)}nt&&Ne.render(R);for(let ke=0,We=Ce.length;ke<We;ke++){const Ve=Ce[ke];Pt(v,R,Ve,Ve.viewport)}}else J.length>0&&$t(oe,J,R,K),nt&&Ne.render(R),Pt(v,R,K);G!==null&&k===0&&(Pe.updateMultisampleRenderTarget(G),Pe.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(y,R,K),E.resetDefaultState(),w=-1,p=null,M.pop(),M.length>0?(m=M[M.length-1],Ye===!0&&Ee.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function Qt(R,K,ae,oe){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ke.intersectsSprite(R)){oe&&ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_e);const ke=$.update(R),We=R.material;We.visible&&v.push(R,ke,We,ae,ze.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ke.intersectsObject(R))){const ke=$.update(R),We=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ze.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ze.copy(ke.boundingSphere.center)),ze.applyMatrix4(R.matrixWorld).applyMatrix4(_e)),Array.isArray(We)){const Ve=ke.groups;for(let $e=0,et=Ve.length;$e<et;$e++){const Xe=Ve[$e],ht=We[Xe.materialIndex];ht&&ht.visible&&v.push(R,ke,ht,ae,ze.z,Xe)}}else We.visible&&v.push(R,ke,We,ae,ze.z,null)}}const Ce=R.children;for(let ke=0,We=Ce.length;ke<We;ke++)Qt(Ce[ke],K,ae,oe)}function Pt(R,K,ae,oe){const J=R.opaque,Ce=R.transmissive,ke=R.transparent;m.setupLightsView(ae),Ye===!0&&Ee.setGlobalState(y.clippingPlanes,ae),oe&&fe.viewport(B.copy(oe)),J.length>0&&Vt(J,K,ae),Ce.length>0&&Vt(Ce,K,ae),ke.length>0&&Vt(ke,K,ae),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function $t(R,K,ae,oe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new Ei(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Xs:On,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const Ce=m.state.transmissionRenderTarget[oe.id],ke=oe.viewport||B;Ce.setSize(ke.z*y.transmissionResolutionScale,ke.w*y.transmissionResolutionScale);const We=y.getRenderTarget(),Ve=y.getActiveCubeFace(),$e=y.getActiveMipmapLevel();y.setRenderTarget(Ce),y.getClearColor(le),se=y.getClearAlpha(),se<1&&y.setClearColor(16777215,.5),y.clear(),nt&&Ne.render(ae);const et=y.toneMapping;y.toneMapping=oi;const Xe=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),Ye===!0&&Ee.setGlobalState(y.clippingPlanes,oe),Vt(R,ae,oe),Pe.updateMultisampleRenderTarget(Ce),Pe.updateRenderTargetMipmap(Ce),re.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let rt=0,vt=K.length;rt<vt;rt++){const St=K[rt],gt=St.object,qe=St.geometry,dt=St.material,ft=St.group;if(dt.side===vn&&gt.layers.test(oe.layers)){const Wt=dt.side;dt.side=cn,dt.needsUpdate=!0,Ci(gt,ae,oe,qe,dt,ft),dt.side=Wt,dt.needsUpdate=!0,ht=!0}}ht===!0&&(Pe.updateMultisampleRenderTarget(Ce),Pe.updateRenderTargetMipmap(Ce))}y.setRenderTarget(We,Ve,$e),y.setClearColor(le,se),Xe!==void 0&&(oe.viewport=Xe),y.toneMapping=et}function Vt(R,K,ae){const oe=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Ce=R.length;J<Ce;J++){const ke=R[J],We=ke.object,Ve=ke.geometry,$e=ke.group;let et=ke.material;et.allowOverride===!0&&oe!==null&&(et=oe),We.layers.test(ae.layers)&&Ci(We,K,ae,Ve,et,$e)}}function Ci(R,K,ae,oe,J,Ce){R.onBeforeRender(y,K,ae,oe,J,Ce),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(y,K,ae,oe,R,Ce),J.transparent===!0&&J.side===vn&&J.forceSinglePass===!1?(J.side=cn,J.needsUpdate=!0,y.renderBufferDirect(ae,K,oe,J,R,Ce),J.side=li,J.needsUpdate=!0,y.renderBufferDirect(ae,K,oe,J,R,Ce),J.side=vn):y.renderBufferDirect(ae,K,oe,J,R,Ce),R.onAfterRender(y,K,ae,oe,J,Ce)}function Pi(R,K,ae){K.isScene!==!0&&(K=Ae);const oe=ve.get(R),J=m.state.lights,Ce=m.state.shadowsArray,ke=J.state.version,We=ce.getParameters(R,J.state,Ce,K,ae),Ve=ce.getProgramCacheKey(We);let $e=oe.programs;oe.environment=R.isMeshStandardMaterial?K.environment:null,oe.fog=K.fog,oe.envMap=(R.isMeshStandardMaterial?ye:Je).get(R.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,$e===void 0&&(R.addEventListener("dispose",V),$e=new Map,oe.programs=$e);let et=$e.get(Ve);if(et!==void 0){if(oe.currentProgram===et&&oe.lightsStateVersion===ke)return Jn(R,We),et}else We.uniforms=ce.getUniforms(R),R.onBeforeCompile(We,y),et=ce.acquireProgram(We,Ve),$e.set(Ve,et),oe.uniforms=We.uniforms;const Xe=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=Ee.uniform),Jn(R,We),oe.needsLights=Bn(R),oe.lightsStateVersion=ke,oe.needsLights&&(Xe.ambientLightColor.value=J.state.ambient,Xe.lightProbe.value=J.state.probe,Xe.directionalLights.value=J.state.directional,Xe.directionalLightShadows.value=J.state.directionalShadow,Xe.spotLights.value=J.state.spot,Xe.spotLightShadows.value=J.state.spotShadow,Xe.rectAreaLights.value=J.state.rectArea,Xe.ltc_1.value=J.state.rectAreaLTC1,Xe.ltc_2.value=J.state.rectAreaLTC2,Xe.pointLights.value=J.state.point,Xe.pointLightShadows.value=J.state.pointShadow,Xe.hemisphereLights.value=J.state.hemi,Xe.directionalShadowMap.value=J.state.directionalShadowMap,Xe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xe.spotShadowMap.value=J.state.spotShadowMap,Xe.spotLightMatrix.value=J.state.spotLightMatrix,Xe.spotLightMap.value=J.state.spotLightMap,Xe.pointShadowMap.value=J.state.pointShadowMap,Xe.pointShadowMatrix.value=J.state.pointShadowMatrix),oe.currentProgram=et,oe.uniformsList=null,et}function Zs(R){if(R.uniformsList===null){const K=R.currentProgram.getUniforms();R.uniformsList=kr.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Jn(R,K){const ae=ve.get(R);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.batchingColor=K.batchingColor,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.instancingMorph=K.instancingMorph,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function Zr(R,K,ae,oe,J){K.isScene!==!0&&(K=Ae),Pe.resetTextureUnits();const Ce=K.fog,ke=oe.isMeshStandardMaterial?K.environment:null,We=G===null?y.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:os,Ve=(oe.isMeshStandardMaterial?ye:Je).get(oe.envMap||ke),$e=oe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,et=!!ae.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Xe=!!ae.morphAttributes.position,ht=!!ae.morphAttributes.normal,rt=!!ae.morphAttributes.color;let vt=oi;oe.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(vt=y.toneMapping);const St=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,gt=St!==void 0?St.length:0,qe=ve.get(oe),dt=m.state.lights;if(Ye===!0&&(ee===!0||R!==p)){const zt=R===p&&oe.id===w;Ee.setState(oe,R,zt)}let ft=!1;oe.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==dt.state.version||qe.outputColorSpace!==We||J.isBatchedMesh&&qe.batching===!1||!J.isBatchedMesh&&qe.batching===!0||J.isBatchedMesh&&qe.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&qe.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&qe.instancing===!1||!J.isInstancedMesh&&qe.instancing===!0||J.isSkinnedMesh&&qe.skinning===!1||!J.isSkinnedMesh&&qe.skinning===!0||J.isInstancedMesh&&qe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qe.instancingMorph===!1&&J.morphTexture!==null||qe.envMap!==Ve||oe.fog===!0&&qe.fog!==Ce||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ee.numPlanes||qe.numIntersection!==Ee.numIntersection)||qe.vertexAlphas!==$e||qe.vertexTangents!==et||qe.morphTargets!==Xe||qe.morphNormals!==ht||qe.morphColors!==rt||qe.toneMapping!==vt||qe.morphTargetsCount!==gt)&&(ft=!0):(ft=!0,qe.__version=oe.version);let Wt=qe.currentProgram;ft===!0&&(Wt=Pi(oe,K,J));let Cn=!1,kt=!1,Pn=!1;const xt=Wt.getUniforms(),en=qe.uniforms;if(fe.useProgram(Wt.program)&&(Cn=!0,kt=!0,Pn=!0),oe.id!==w&&(w=oe.id,kt=!0),Cn||p!==R){fe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(z,"projectionMatrix",R.projectionMatrix),xt.setValue(z,"viewMatrix",R.matrixWorldInverse);const Xt=xt.map.cameraPosition;Xt!==void 0&&Xt.setValue(z,De.setFromMatrixPosition(R.matrixWorld)),he.logarithmicDepthBuffer&&xt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&xt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),p!==R&&(p=R,kt=!0,Pn=!0)}if(J.isSkinnedMesh){xt.setOptional(z,J,"bindMatrix"),xt.setOptional(z,J,"bindMatrixInverse");const zt=J.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),xt.setValue(z,"boneTexture",zt.boneTexture,Pe))}J.isBatchedMesh&&(xt.setOptional(z,J,"batchingTexture"),xt.setValue(z,"batchingTexture",J._matricesTexture,Pe),xt.setOptional(z,J,"batchingIdTexture"),xt.setValue(z,"batchingIdTexture",J._indirectTexture,Pe),xt.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&xt.setValue(z,"batchingColorTexture",J._colorsTexture,Pe));const tn=ae.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&xe.update(J,ae,Wt),(kt||qe.receiveShadow!==J.receiveShadow)&&(qe.receiveShadow=J.receiveShadow,xt.setValue(z,"receiveShadow",J.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(en.envMap.value=Ve,en.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&K.environment!==null&&(en.envMapIntensity.value=K.environmentIntensity),kt&&(xt.setValue(z,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&fs(en,Pn),Ce&&oe.fog===!0&&me.refreshFogUniforms(en,Ce),me.refreshMaterialUniforms(en,oe,ne,de,m.state.transmissionRenderTarget[R.id]),kr.upload(z,Zs(qe),en,Pe)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(kr.upload(z,Zs(qe),en,Pe),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&xt.setValue(z,"center",J.center),xt.setValue(z,"modelViewMatrix",J.modelViewMatrix),xt.setValue(z,"normalMatrix",J.normalMatrix),xt.setValue(z,"modelMatrix",J.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const zt=oe.uniformsGroups;for(let Xt=0,L=zt.length;Xt<L;Xt++){const Q=zt[Xt];N.update(Q,Wt),N.bind(Q,Wt)}}return Wt}function fs(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Bn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,K,ae){const oe=ve.get(R);oe.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),ve.get(R.texture).__webglTexture=K,ve.get(R.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ae,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){const ae=ve.get(R);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0};const ui=z.createFramebuffer();this.setRenderTarget=function(R,K=0,ae=0){G=R,I=K,k=ae;let oe=!0,J=null,Ce=!1,ke=!1;if(R){const Ve=ve.get(R);if(Ve.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(z.FRAMEBUFFER,null),oe=!1;else if(Ve.__webglFramebuffer===void 0)Pe.setupRenderTarget(R);else if(Ve.__hasExternalTextures)Pe.rebindTextures(R,ve.get(R.texture).__webglTexture,ve.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Xe=R.depthTexture;if(Ve.__boundDepthTexture!==Xe){if(Xe!==null&&ve.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(R)}}const $e=R.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(ke=!0);const et=ve.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[K])?J=et[K][ae]:J=et[K],Ce=!0):R.samples>0&&Pe.useMultisampledRTT(R)===!1?J=ve.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?J=et[ae]:J=et,B.copy(R.viewport),Z.copy(R.scissor),q=R.scissorTest}else B.copy(we).multiplyScalar(ne).floor(),Z.copy(Fe).multiplyScalar(ne).floor(),q=Ge;if(ae!==0&&(J=ui),fe.bindFramebuffer(z.FRAMEBUFFER,J)&&oe&&fe.drawBuffers(R,J),fe.viewport(B),fe.scissor(Z),fe.setScissorTest(q),Ce){const Ve=ve.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ve.__webglTexture,ae)}else if(ke){const Ve=K;for(let $e=0;$e<R.textures.length;$e++){const et=ve.get(R.textures[$e]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+$e,et.__webglTexture,ae,Ve)}}else if(R!==null&&ae!==0){const Ve=ve.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ve.__webglTexture,ae)}w=-1},this.readRenderTargetPixels=function(R,K,ae,oe,J,Ce,ke,We=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve){fe.bindFramebuffer(z.FRAMEBUFFER,Ve);try{const $e=R.textures[We],et=$e.format,Xe=$e.type;if(!he.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-oe&&ae>=0&&ae<=R.height-J&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+We),z.readPixels(K,ae,oe,J,T.convert(et),T.convert(Xe),Ce))}finally{const $e=G!==null?ve.get(G).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,K,ae,oe,J,Ce,ke,We=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve)if(K>=0&&K<=R.width-oe&&ae>=0&&ae<=R.height-J){fe.bindFramebuffer(z.FRAMEBUFFER,Ve);const $e=R.textures[We],et=$e.format,Xe=$e.type;if(!he.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ht),z.bufferData(z.PIXEL_PACK_BUFFER,Ce.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+We),z.readPixels(K,ae,oe,J,T.convert(et),T.convert(Xe),0);const rt=G!==null?ve.get(G).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,rt);const vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await hh(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ht),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ce),z.deleteBuffer(ht),z.deleteSync(vt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,ae=0){const oe=Math.pow(2,-ae),J=Math.floor(R.image.width*oe),Ce=Math.floor(R.image.height*oe),ke=K!==null?K.x:0,We=K!==null?K.y:0;Pe.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,ke,We,J,Ce),fe.unbindTexture()};const ds=z.createFramebuffer(),Di=z.createFramebuffer();this.copyTextureToTexture=function(R,K,ae=null,oe=null,J=0,Ce=null){Ce===null&&(J!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=J,J=0):Ce=0);let ke,We,Ve,$e,et,Xe,ht,rt,vt;const St=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(ae!==null)ke=ae.max.x-ae.min.x,We=ae.max.y-ae.min.y,Ve=ae.isBox3?ae.max.z-ae.min.z:1,$e=ae.min.x,et=ae.min.y,Xe=ae.isBox3?ae.min.z:0;else{const tn=Math.pow(2,-J);ke=Math.floor(St.width*tn),We=Math.floor(St.height*tn),R.isDataArrayTexture?Ve=St.depth:R.isData3DTexture?Ve=Math.floor(St.depth*tn):Ve=1,$e=0,et=0,Xe=0}oe!==null?(ht=oe.x,rt=oe.y,vt=oe.z):(ht=0,rt=0,vt=0);const gt=T.convert(K.format),qe=T.convert(K.type);let dt;K.isData3DTexture?(Pe.setTexture3D(K,0),dt=z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Pe.setTexture2DArray(K,0),dt=z.TEXTURE_2D_ARRAY):(Pe.setTexture2D(K,0),dt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,K.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,K.unpackAlignment);const ft=z.getParameter(z.UNPACK_ROW_LENGTH),Wt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Cn=z.getParameter(z.UNPACK_SKIP_PIXELS),kt=z.getParameter(z.UNPACK_SKIP_ROWS),Pn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,St.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,$e),z.pixelStorei(z.UNPACK_SKIP_ROWS,et),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xe);const xt=R.isDataArrayTexture||R.isData3DTexture,en=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){const tn=ve.get(R),zt=ve.get(K),Xt=ve.get(tn.__renderTarget),L=ve.get(zt.__renderTarget);fe.bindFramebuffer(z.READ_FRAMEBUFFER,Xt.__webglFramebuffer),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let Q=0;Q<Ve;Q++)xt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ve.get(R).__webglTexture,J,Xe+Q),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ve.get(K).__webglTexture,Ce,vt+Q)),z.blitFramebuffer($e,et,ke,We,ht,rt,ke,We,z.DEPTH_BUFFER_BIT,z.NEAREST);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||ve.has(R)){const tn=ve.get(R),zt=ve.get(K);fe.bindFramebuffer(z.READ_FRAMEBUFFER,ds),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Di);for(let Xt=0;Xt<Ve;Xt++)xt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,J,Xe+Xt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,J),en?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.__webglTexture,Ce,vt+Xt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,zt.__webglTexture,Ce),J!==0?z.blitFramebuffer($e,et,ke,We,ht,rt,ke,We,z.COLOR_BUFFER_BIT,z.NEAREST):en?z.copyTexSubImage3D(dt,Ce,ht,rt,vt+Xt,$e,et,ke,We):z.copyTexSubImage2D(dt,Ce,ht,rt,$e,et,ke,We);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else en?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(dt,Ce,ht,rt,vt,ke,We,Ve,gt,qe,St.data):K.isCompressedArrayTexture?z.compressedTexSubImage3D(dt,Ce,ht,rt,vt,ke,We,Ve,gt,St.data):z.texSubImage3D(dt,Ce,ht,rt,vt,ke,We,Ve,gt,qe,St):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ce,ht,rt,ke,We,gt,qe,St.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ce,ht,rt,St.width,St.height,gt,St.data):z.texSubImage2D(z.TEXTURE_2D,Ce,ht,rt,ke,We,gt,qe,St);z.pixelStorei(z.UNPACK_ROW_LENGTH,ft),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Wt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Cn),z.pixelStorei(z.UNPACK_SKIP_ROWS,kt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pn),Ce===0&&K.generateMipmaps&&z.generateMipmap(dt),fe.unbindTexture()},this.initRenderTarget=function(R){ve.get(R).__webglFramebuffer===void 0&&Pe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Pe.setTextureCube(R,0):R.isData3DTexture?Pe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Pe.setTexture2DArray(R,0):Pe.setTexture2D(R,0),fe.unbindTexture()},this.resetState=function(){I=0,k=0,G=null,fe.reset(),E.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}function Ot(i=1){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}function Ct(i,e,t,{repeat:n=!0,clamp:s=!1}={}){const r=document.createElement("canvas");r.width=i,r.height=e;const o=r.getContext("2d");t(o,i,e);const a=new Hh(r);return a.colorSpace=an,s?a.wrapS=a.wrapT=ri:n&&(a.wrapS=a.wrapT=Ns),a.anisotropy=4,a}function mn(i,e,t,n,s=1800,r=.05){for(let o=0;o<s;o++){const a=n()>.5?255:0;i.fillStyle=`rgba(${a},${a},${a},${r*n()})`,i.fillRect(n()*e,n()*t,1+n()*2,1+n()*2)}}function pn(i,e,t,n,s,r=36,o=110,a=.07){for(let u=0;u<r;u++){const c=n()*e,h=n()*t,f=16+n()*o,d=i.createRadialGradient(c,h,0,c,h,f);d.addColorStop(0,`rgba(${s},${a})`),d.addColorStop(1,`rgba(${s},0)`),i.fillStyle=d,i.fillRect(c-f,h-f,f*2,f*2)}}function pg(i,e,t,n=.4){i.save(),i.scale(t,t),i.fillStyle=e,i.strokeStyle=e,i.globalAlpha=n,i.beginPath(),i.moveTo(0,-58),i.bezierCurveTo(26,-38,40,-16,0,10),i.bezierCurveTo(-40,-16,-26,-38,0,-58),i.fill(),i.beginPath(),i.moveTo(0,58),i.bezierCurveTo(22,40,34,20,0,4),i.bezierCurveTo(-34,20,-22,40,0,58),i.fill();for(const s of[-1,1])i.beginPath(),i.ellipse(s*31,-2,13,27,s*.72,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(s*16,27,8,15,s*.55,0,Math.PI*2),i.fill();i.globalAlpha=n*.9,i.beginPath(),i.moveTo(0,-17),i.lineTo(12,0),i.lineTo(0,17),i.lineTo(-12,0),i.closePath(),i.fill(),i.globalCompositeOperation="destination-out",i.globalAlpha=.55,i.beginPath(),i.moveTo(0,-9),i.lineTo(6,0),i.lineTo(0,9),i.lineTo(-6,0),i.closePath(),i.fill(),i.restore()}function _i({base:i="#2b2027",base2:e="#1a1318",accent:t="#a2804c",pattern:n="damask",seed:s=1}){return Ct(512,512,(r,o,a)=>{const u=Ot(s),c=r.createLinearGradient(0,0,0,a);c.addColorStop(0,i),c.addColorStop(.55,i),c.addColorStop(1,e),r.fillStyle=c,r.fillRect(0,0,o,a);for(let f=0;f<o;f+=32)r.fillStyle=f%64===0?"rgba(255,235,200,0.035)":"rgba(0,0,0,0.06)",r.fillRect(f,0,16,a),r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(f,0,1.5,a);if(n==="damask"){for(let f=-1;f<5;f++)for(let d=-1;d<5;d++){const l=d*128+(f%2?64:0)+32,_=f*128+64;for(const b of[-512,0,512])r.save(),r.translate(l+b,_),pg(r,t,1,.4),r.restore()}r.strokeStyle=t,r.globalAlpha=.22,r.lineWidth=2;for(let f=0;f<=o;f+=64)r.beginPath(),r.moveTo(f,0),r.lineTo(f,a),r.stroke();r.globalAlpha=1}else if(n==="stripe")for(let f=0;f<=o;f+=128)r.fillStyle=t,r.globalAlpha=.3,r.fillRect(f+24,0,10,a),r.fillRect(f+94,0,10,a),r.globalAlpha=.6,r.beginPath(),r.moveTo(f+64,20),r.lineTo(f+84,52),r.lineTo(f+64,84),r.lineTo(f+44,52),r.closePath(),r.fill(),r.fillStyle=i,r.beginPath(),r.moveTo(f+64,38),r.lineTo(f+73,52),r.lineTo(f+64,66),r.lineTo(f+55,52),r.closePath(),r.fill(),r.globalAlpha=1;else if(n==="botanical"){r.strokeStyle=t,r.fillStyle=t;for(let f=0;f<4;f++){const d=f*128+64;r.globalAlpha=.28,r.lineWidth=5,r.beginPath(),r.moveTo(d,0),r.bezierCurveTo(d-36,120,d+42,230,d,360),r.bezierCurveTo(d-30,440,d+18,490,d,512),r.stroke();for(let l=0;l<6;l++){const _=60+l*74+f%2*22;for(const b of[-1,1])r.save(),r.translate(d+b*14,_),r.rotate(b*.85+(u()-.5)*.3),r.beginPath(),r.ellipse(0,0,12,31,0,0,Math.PI*2),r.fill(),r.restore()}r.globalAlpha=1}}pn(r,o,a,u,"0,0,0",26,120,.16),pn(r,o,a,u,"255,205,150",10,90,.035),mn(r,o,a,u,1400,.045);const h=r.createLinearGradient(0,a*.72,0,a);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(6,4,3,0.35)"),r.fillStyle=h,r.fillRect(0,a*.72,o,a*.28)})}function Cr({seed:i=3,light:e=[92,58,35],dark:t=[38,23,14],rows:n=8}={}){return Ct(512,512,(s,r,o)=>{const a=Ot(i),u=o/n;for(let c=0;c<n;c++){const h=c*u,f=[0,150+a()*140,340+a()*120,r];for(let d=0;d<3;d++){const l=f[d],_=f[d+1],b=.25+a()*.6,v=e.map((m,g)=>Math.round(m*(1-b*.45)+t[g]*b*.45+(a()-.5)*14));s.fillStyle=`rgb(${v[0]},${v[1]},${v[2]})`,s.fillRect(l,h,_-l,u),s.strokeStyle="rgba(20,10,5,0.22)";for(let m=0;m<10;m++){const g=h+5+a()*(u-10);s.lineWidth=.6+a()*1.4,s.beginPath(),s.moveTo(l+2,g),s.bezierCurveTo((l+_)/2-20,g+(a()-.5)*9,(l+_)/2+20,g+(a()-.5)*9,_-2,g+(a()-.5)*4),s.stroke()}s.fillStyle="rgba(255,205,150,0.05)",s.fillRect(l,h+1,_-l,2),s.fillStyle="rgba(8,4,2,0.6)",s.fillRect(l,h,2.5,u)}s.fillStyle="rgba(7,4,2,0.72)",s.fillRect(0,h,r,3),s.fillStyle="rgba(255,210,160,0.045)",s.fillRect(0,h+3,r,1.5)}pn(s,r,o,a,"0,0,0",18,100,.15),pn(s,r,o,a,"220,170,110",8,80,.05),mn(s,r,o,a,2200,.05)})}function Da({seed:i=8,light:e="#b9b2a2",dark:t="#15171b",n=2}={}){return Ct(512,512,(s,r,o)=>{const a=Ot(i),u=r/n;for(let c=0;c<n;c++)for(let h=0;h<n;h++){const f=c*u,d=h*u,l=(c+h)%2===0;s.fillStyle=l?t:e,s.fillRect(f,d,u,u);for(let b=0;b<7;b++){s.strokeStyle=l?`rgba(160,165,175,${.06+a()*.09})`:`rgba(55,50,45,${.08+a()*.12})`,s.lineWidth=.7+a()*2.2,s.beginPath();let v=f+a()*u,m=d+a()*u;s.moveTo(v,m);for(let g=0;g<4;g++)v+=(a()-.35)*u*.34,m+=(a()-.35)*u*.34,s.lineTo(Math.min(f+u,Math.max(f,v)),Math.min(d+u,Math.max(d,m)));s.stroke()}const _=s.createLinearGradient(f,d,f+u,d+u);_.addColorStop(0,"rgba(255,255,255,0.07)"),_.addColorStop(.4,"rgba(255,255,255,0)"),_.addColorStop(1,"rgba(0,0,0,0.14)"),s.fillStyle=_,s.fillRect(f,d,u,u),s.strokeStyle="rgba(5,5,6,0.8)",s.lineWidth=4,s.strokeRect(f+1,d+1,u-2,u-2),s.strokeStyle="rgba(255,240,210,0.06)",s.lineWidth=1,s.strokeRect(f+5,d+5,u-10,u-10)}pn(s,r,o,a,"0,0,0",14,90,.18),mn(s,r,o,a,1600,.04)})}function mg({seed:i=12}={}){return Ct(512,512,(e,t,n)=>{const s=Ot(i),r=t/2,o="#1c3a36",a="#b5a98d",u="#8c7040",c="#0c1717";for(let h=0;h<2;h++)for(let f=0;f<2;f++){const d=h*r,l=f*r;e.fillStyle=o,e.fillRect(d,l,r,r),e.strokeStyle=a,e.lineWidth=10,e.strokeRect(d+16,l+16,r-32,r-32),e.strokeStyle=u,e.lineWidth=3,e.strokeRect(d+30,l+30,r-60,r-60),e.fillStyle=a;for(const[_,b]of[[36,36],[r-36,36],[36,r-36],[r-36,r-36]])e.save(),e.translate(d+_,l+b),e.rotate(Math.PI/4),e.fillRect(-9,-9,18,18),e.restore();e.save(),e.translate(d+r/2,l+r/2),e.fillStyle=c,e.beginPath(),e.arc(0,0,76,0,Math.PI*2),e.fill(),e.strokeStyle=a,e.lineWidth=6,e.beginPath(),e.arc(0,0,72,0,Math.PI*2),e.stroke(),e.fillStyle=a;for(let _=0;_<4;_++)e.rotate(Math.PI/2),e.beginPath(),e.ellipse(0,-36,20,32,0,0,Math.PI*2),e.fill();e.fillStyle=u,e.beginPath(),e.arc(0,0,18,0,Math.PI*2),e.fill(),e.fillStyle=c,e.beginPath(),e.arc(0,0,8,0,Math.PI*2),e.fill(),e.restore(),e.strokeStyle="rgba(5,8,8,0.85)",e.lineWidth=5,e.strokeRect(d+1,l+1,r-2,r-2)}pn(e,t,n,s,"0,0,0",16,80,.22),pn(e,t,n,s,"120,160,120",10,70,.05),mn(e,t,n,s,2e3,.05)})}function Pr({seed:i=5,base:e=[74,46,28],streak:t=[30,17,10]}={}){return Ct(256,256,(n,s,r)=>{const o=Ot(i),a=n.createLinearGradient(0,0,s,0);a.addColorStop(0,`rgb(${e[0]},${e[1]},${e[2]})`),a.addColorStop(1,`rgb(${e[0]*.82},${e[1]*.82},${e[2]*.82})`),n.fillStyle=a,n.fillRect(0,0,s,r);for(let u=0;u<70;u++){const c=o()*s;n.strokeStyle=`rgba(${t[0]},${t[1]},${t[2]},${.1+o()*.28})`,n.lineWidth=.6+o()*2.4,n.beginPath(),n.moveTo(c,0),n.bezierCurveTo(c+(o()-.5)*22,r*.35,c+(o()-.5)*22,r*.7,c+(o()-.5)*10,r),n.stroke()}for(let u=0;u<2;u++){const c=40+o()*(s-80),h=40+o()*(r-80);for(let f=3;f<14;f+=3)n.strokeStyle="rgba(18,9,5,0.3)",n.lineWidth=1.4,n.beginPath(),n.ellipse(c,h,f*.6,f,0,0,Math.PI*2),n.stroke()}mn(n,s,r,o,500,.04)})}function gg({seed:i=4}={}){return Ct(256,256,(e,t,n)=>{const s=Ot(i);e.fillStyle="#1b1513",e.fillRect(0,0,t,n),pn(e,t,n,s,"80,60,45",18,70,.12),pn(e,t,n,s,"0,0,0",18,80,.25),mn(e,t,n,s,1500,.06),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=1;for(let r=0;r<4;r++){let o=s()*t,a=s()*n;e.beginPath(),e.moveTo(o,a);for(let u=0;u<5;u++)o+=(s()-.5)*50,a+=(s()-.5)*50,e.lineTo(o,a);e.stroke()}})}function ac({seed:i=6,base:e=[78,40,30],mortar:t=[26,21,18]}={}){return Ct(512,512,(n,s,r)=>{const o=Ot(i);n.fillStyle=`rgb(${t[0]},${t[1]},${t[2]})`,n.fillRect(0,0,s,r);const a=10,u=5,c=r/a,h=s/u;for(let f=0;f<a;f++){const d=f%2*h/2;for(let l=-1;l<u+1;l++){const _=l*h+d+3,b=f*c+3,v=.72+o()*.4;n.fillStyle=`rgb(${Math.round(e[0]*v)},${Math.round(e[1]*v)},${Math.round(e[2]*v)})`,n.fillRect(_,b,h-6,c-6),n.fillStyle="rgba(255,190,140,0.07)",n.fillRect(_,b,h-6,2),n.fillStyle="rgba(0,0,0,0.2)",n.fillRect(_,b+c-8,h-6,2)}}pn(n,s,r,o,"0,0,0",28,80,.25),pn(n,s,r,o,"225,150,90",8,60,.06),mn(n,s,r,o,2500,.06)})}function _g(){return{wallpapers:{hall:_i({base:"#2d2433",base2:"#15121c",accent:"#b18b54",pattern:"damask",seed:11}),library:_i({base:"#24352c",base2:"#101c16",accent:"#b09358",pattern:"damask",seed:12}),gallery:_i({base:"#40222a",base2:"#201015",accent:"#c09a5a",pattern:"damask",seed:13}),music:_i({base:"#452b36",base2:"#22141b",accent:"#b8966d",pattern:"stripe",seed:14}),study:_i({base:"#22343f",base2:"#111c24",accent:"#b29862",pattern:"stripe",seed:15}),dining:_i({base:"#461d22",base2:"#220d10",accent:"#c39b5c",pattern:"damask",seed:16}),conservatory:_i({base:"#29382b",base2:"#132016",accent:"#8c9d76",pattern:"botanical",seed:17})},woodFloorDark:Cr({seed:21,light:[74,45,27],dark:[28,17,10]}),woodFloorWarm:Cr({seed:22,light:[100,62,36],dark:[39,23,13]}),woodFloorRed:Cr({seed:23,light:[86,42,28],dark:[34,15,10]}),woodFloorGreen:Cr({seed:24,light:[72,52,34],dark:[27,19,12]}),marbleCheck:Da({seed:31,light:"#b9b0a0",dark:"#14161b",n:2}),marbleDark:Da({seed:32,light:"#4a403a",dark:"#141317",n:2}),marbleCream:Da({seed:33,light:"#b9ac96",dark:"#2d2b30",n:1}),tiles:mg({seed:35}),wood:Pr({seed:41,base:[78,48,28],streak:[28,15,8]}),woodRed:Pr({seed:42,base:[64,26,22],streak:[22,8,7]}),woodDark:Pr({seed:43,base:[42,27,19],streak:[12,8,6]}),woodPale:Pr({seed:44,base:[118,88,58],streak:[50,32,18]}),plaster:gg({seed:51}),brick:ac({seed:61}),brickSoot:ac({seed:62,base:[52,30,25],mortar:[17,14,13]})}}function Dr(i,e,t,n,s,r,o=.85,a=1){i.save(),i.translate(e,t),i.scale(n*a,s*a),i.globalAlpha=o,i.strokeStyle=r,i.fillStyle=r,i.lineWidth=4,i.lineCap="round",i.beginPath(),i.moveTo(20,86),i.bezierCurveTo(24,42,44,24,92,20),i.stroke(),i.lineWidth=2.5,i.beginPath(),i.moveTo(34,86),i.bezierCurveTo(38,52,52,38,88,34),i.stroke(),i.beginPath(),i.moveTo(62,62),i.bezierCurveTo(74,48,90,50,98,66),i.bezierCurveTo(84,78,68,76,62,62),i.fill(),i.beginPath(),i.moveTo(52,52),i.bezierCurveTo(46,36,58,24,72,30),i.bezierCurveTo(68,44,60,52,52,52),i.fill(),i.beginPath(),i.arc(42,42,7,0,Math.PI*2),i.fill(),i.restore()}function Ir({seed:i=71,field:e="#521a1d",border:t="#1b1216",accent:n="#c5a05c",second:s="#2b5452",w:r=512,h:o=384}={}){return Ct(r,o,a=>{const u=Ot(i);a.fillStyle=t,a.fillRect(0,0,r,o);const c=r*.085;a.strokeStyle=n,a.lineWidth=6,a.strokeRect(10,10,r-20,o-20),a.strokeStyle=n,a.globalAlpha=.7,a.lineWidth=2.5,a.strokeRect(20,20,r-40,o-40),a.globalAlpha=1;for(let l=54;l<r-40;l+=46)for(const _ of[30,o-30])a.fillStyle=n,a.beginPath(),a.moveTo(l,_-8),a.lineTo(l+9,_),a.lineTo(l,_+8),a.lineTo(l-9,_),a.closePath(),a.fill(),a.fillStyle=s,a.beginPath(),a.arc(l,_,3,0,Math.PI*2),a.fill();for(let l=64;l<o-40;l+=46)for(const _ of[30,r-30])a.fillStyle=n,a.beginPath(),a.moveTo(_,l-8),a.lineTo(_+8,l),a.lineTo(_,l+8),a.lineTo(_-8,l),a.closePath(),a.fill();a.fillStyle=e,a.fillRect(c,c,r-c*2,o-c*2),a.globalAlpha=.06,a.strokeStyle="#000",a.lineWidth=1;for(let l=0;l<r;l+=4)a.beginPath(),a.moveTo(l,0),a.lineTo(l,o),a.stroke();a.globalAlpha=1,a.strokeStyle=n,a.globalAlpha=.65,a.lineWidth=4,a.strokeRect(c+12,c+12,r-c*2-24,o-c*2-24),a.globalAlpha=.35,a.lineWidth=1.5,a.strokeRect(c+20,c+20,r-c*2-40,o-c*2-40),a.globalAlpha=1,Dr(a,c+22,c+20,1,1,n,.85,r/512),Dr(a,r-c-22,c+20,-1,1,n,.85,r/512),Dr(a,c+22,o-c-20,1,-1,n,.85,r/512),Dr(a,r-c-22,o-c-20,-1,-1,n,.85,r/512);const h=r/2,f=o/2,d=Math.min(r,o)*.27;a.save(),a.translate(h,f),a.fillStyle=s,a.strokeStyle=n,a.lineWidth=Math.max(4,r*.009),a.beginPath();for(let l=0;l<=64;l++){const _=l/64*Math.PI*2,b=d*(1+.13*Math.cos(_*8)),v=Math.cos(_)*b*1.32,m=Math.sin(_)*b;l===0?a.moveTo(v,m):a.lineTo(v,m)}a.closePath(),a.fill(),a.stroke(),a.fillStyle=n,a.strokeStyle=t,a.lineWidth=3,a.beginPath();for(let l=0;l<=32;l++){const _=l/32*Math.PI*2,b=d*.68*(l%2?.72:1.06),v=Math.cos(_)*b*1.28,m=Math.sin(_)*b;l===0?a.moveTo(v,m):a.lineTo(v,m)}a.closePath(),a.fill(),a.stroke(),a.fillStyle=e,a.beginPath(),a.ellipse(0,0,d*.52,d*.42,0,0,Math.PI*2),a.fill(),a.strokeStyle=n,a.lineWidth=2.5,a.stroke(),a.fillStyle=n;for(let l=0;l<8;l++)a.save(),a.rotate(l*Math.PI/4),a.beginPath(),a.ellipse(0,-d*.24,d*.07,d*.2,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle=s,a.beginPath(),a.arc(0,0,d*.14,0,Math.PI*2),a.fill(),a.fillStyle=n,a.beginPath(),a.arc(0,0,d*.06,0,Math.PI*2),a.fill();for(const l of[-1,1])a.fillStyle=n,a.globalAlpha=.65,a.beginPath(),a.ellipse(l*d*1.95,0,d*.42,d*.2,0,0,Math.PI*2),a.fill(),a.globalAlpha=1;a.restore();for(let l=0;l<30;l++){const _=c+42+u()*(r-c*2-84),b=c+42+u()*(o-c*2-84);if(!(Math.abs(_-h)<d*1.5&&Math.abs(b-f)<d*1.05)){a.fillStyle=n,a.globalAlpha=.38+u()*.25,a.beginPath(),a.arc(_,b,2+u()*2.5,0,Math.PI*2),a.fill(),a.globalAlpha=.3;for(let v=0;v<4;v++)a.save(),a.translate(_,b),a.rotate(v*Math.PI/2+.6),a.beginPath(),a.ellipse(0,-9,2.5,7,0,0,Math.PI*2),a.fill(),a.restore()}}a.globalAlpha=1,pn(a,r,o,u,"0,0,0",20,90,.25),mn(a,r,o,u,2600,.07)},{clamp:!0})}function oc({seed:i=75,field:e="#57171b",accent:t="#cda55e",second:n="#1c3d3f"}={}){return Ct(256,1024,o=>{const a=Ot(i);o.fillStyle="#180f12",o.fillRect(0,0,256,1024),o.strokeStyle=t,o.lineWidth=5,o.strokeRect(8,0,240,1024),o.globalAlpha=.6,o.lineWidth=2,o.strokeRect(17,0,222,1024),o.globalAlpha=1,o.fillStyle=e,o.fillRect(27,0,202,1024);for(let u=12;u<1024;u+=32){for(const c of[10,246])o.fillStyle=t,o.beginPath(),o.moveTo(c,u-5),o.lineTo(c+5,u),o.lineTo(c,u+5),o.lineTo(c-5,u),o.closePath(),o.fill();for(const c of[22,234])o.fillStyle=t,o.globalAlpha=.7,o.fillRect(c-2,u,4,14),o.globalAlpha=1}for(let u=96;u<1024;u+=208){o.save(),o.translate(256/2,u),o.fillStyle=n,o.strokeStyle=t,o.lineWidth=4,o.beginPath(),o.moveTo(0,-84),o.lineTo(72,0),o.lineTo(0,84),o.lineTo(-72,0),o.closePath(),o.fill(),o.stroke(),o.strokeStyle=t,o.lineWidth=2,o.globalAlpha=.7,o.beginPath(),o.moveTo(0,-66),o.lineTo(56,0),o.lineTo(0,66),o.lineTo(-56,0),o.closePath(),o.stroke(),o.globalAlpha=1,o.fillStyle=t,o.beginPath(),o.moveTo(0,-50),o.bezierCurveTo(30,-18,34,12,0,42),o.bezierCurveTo(-34,12,-30,-18,0,-50),o.fill(),o.fillStyle=e,o.beginPath(),o.moveTo(0,-24),o.bezierCurveTo(14,-6,15,12,0,26),o.bezierCurveTo(-15,12,-14,-6,0,-24),o.fill(),o.fillStyle=t;for(const c of[-1,1])o.beginPath(),o.ellipse(c*46,0,11,24,c*.5,0,Math.PI*2),o.fill();for(const c of[-1,1])o.fillStyle=t,o.globalAlpha=.8,o.beginPath(),o.moveTo(0,c*104-12),o.lineTo(10,c*104),o.lineTo(0,c*104+12),o.lineTo(-10,c*104),o.closePath(),o.fill(),o.globalAlpha=1;o.restore(),o.strokeStyle=t,o.globalAlpha=.55,o.lineWidth=2.5;for(const c of[-1,1])o.beginPath(),o.moveTo(256/2+c*80,u-86),o.bezierCurveTo(256/2+c*68,u-30,256/2+c*94,u+30,256/2+c*80,u+84),o.stroke();o.globalAlpha=1}pn(o,256,1024,a,"0,0,0",20,80,.25),mn(o,256,1024,a,2400,.06)},{clamp:!0})}function Ia({seed:i=81,palette:e=["#5b1d20","#1e3a34","#24334f","#6a4a24","#3b2440","#7a6038","#31231b"],gilded:t="#c9a456"}={}){return Ct(512,128,(n,s,r)=>{const o=Ot(i);n.fillStyle="#090605",n.fillRect(0,0,s,r);let a=2;for(;a<s-8;){const c=10+o()*22,h=82+o()*42,f=o()<.09?(o()-.5)*.24:0,d=e[Math.floor(o()*e.length)];n.save(),n.translate(a+c/2,r-2),n.rotate(f),n.fillStyle=d,n.fillRect(-c/2,-h,c,h);const l=n.createLinearGradient(-c/2,0,c/2,0);l.addColorStop(0,"rgba(0,0,0,0.42)"),l.addColorStop(.3,"rgba(255,230,190,0.12)"),l.addColorStop(.65,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.5)"),n.fillStyle=l,n.fillRect(-c/2,-h,c,h),n.fillStyle=t,n.globalAlpha=.55+o()*.35;const _=2+Math.floor(o()*3);for(let b=0;b<_;b++){const v=-h+12+b*((h-26)/Math.max(1,_-1));n.fillRect(-c/2+2,v,c-4,2+o()*1.6)}o()<.65&&(n.fillRect(-c*.22,-h+22,c*.44,2),n.fillRect(-c*.16,-h+27,c*.32,1.5)),o()<.45&&(n.beginPath(),n.arc(0,-h*.46,Math.min(4,c*.2),0,Math.PI*2),n.fill()),n.globalAlpha=1,o()<.25&&(n.fillStyle="rgba(205,188,148,0.5)",n.fillRect(-c/2+1,-h,c-2,3)),n.restore(),a+=c+(o()<.12?6+o()*10:1)}const u=n.createLinearGradient(0,0,0,26);u.addColorStop(0,"rgba(0,0,0,0.75)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.fillRect(0,0,s,26),mn(n,s,r,o,800,.06)})}function au(i,e,t,n,s=8){i.strokeStyle="rgba(15,10,8,0.35)",i.lineWidth=1;for(let o=0;o<s;o++){let a=n()*e,u=n()*t;i.beginPath(),i.moveTo(a,u);for(let c=0;c<5;c++)a+=(n()-.5)*60,u+=(n()-.5)*70,i.lineTo(a,u);i.stroke()}const r=i.createRadialGradient(e/2,t*.46,t*.18,e/2,t/2,t*.78);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(.72,"rgba(0,0,0,0.18)"),r.addColorStop(1,"rgba(0,0,0,0.68)"),i.fillStyle=r,i.fillRect(0,0,e,t)}function Ki({seed:i=91,bg:e=["#20323d","#0b1218"],coat:t="#1a1216",coatTrim:n="#7d5c2f",hair:s="#2a1c17",skin:r="#cdb59f",collar:o="#bfb6a2"}={}){return Ct(512,640,(a,u,c)=>{const h=Ot(i),f=a.createRadialGradient(u*.52,c*.34,20,u*.5,c*.45,c*.72);f.addColorStop(0,e[0]),f.addColorStop(1,e[1]),a.fillStyle=f,a.fillRect(0,0,u,c);for(let _=0;_<14;_++){a.strokeStyle=`rgba(${h()>.5?"150,170,190":"0,0,0"},${.04+h()*.06})`,a.lineWidth=8+h()*26,a.beginPath();const b=h()*u;a.moveTo(b,0),a.bezierCurveTo(b+60,c*.3,b-50,c*.6,b+30,c),a.stroke()}const d=a.createRadialGradient(u*.5,c*.33,20,u*.5,c*.36,210);if(d.addColorStop(0,"rgba(230,205,160,0.24)"),d.addColorStop(1,"rgba(230,205,160,0)"),a.fillStyle=d,a.fillRect(0,0,u,c),a.fillStyle=t,a.beginPath(),a.moveTo(u*.06,c),a.bezierCurveTo(u*.1,c*.72,u*.28,c*.61,u*.4,c*.58),a.lineTo(u*.6,c*.58),a.bezierCurveTo(u*.72,c*.61,u*.9,c*.72,u*.94,c),a.closePath(),a.fill(),a.fillStyle="rgba(255,230,200,0.07)",a.beginPath(),a.moveTo(u*.14,c),a.bezierCurveTo(u*.19,c*.76,u*.3,c*.65,u*.4,c*.62),a.lineTo(u*.34,c),a.closePath(),a.fill(),a.strokeStyle=n,a.lineWidth=5,a.globalAlpha=.75,a.beginPath(),a.moveTo(u*.42,c*.59),a.bezierCurveTo(u*.46,c*.74,u*.47,c*.86,u*.45,c),a.stroke(),a.beginPath(),a.moveTo(u*.58,c*.59),a.bezierCurveTo(u*.54,c*.74,u*.53,c*.86,u*.55,c),a.stroke(),a.globalAlpha=1,a.fillStyle=o,a.beginPath(),a.moveTo(u*.43,c*.59),a.lineTo(u*.5,c*.7),a.lineTo(u*.57,c*.59),a.lineTo(u*.54,c*.56),a.lineTo(u*.46,c*.56),a.closePath(),a.fill(),a.fillStyle="rgba(40,20,20,0.55)",a.beginPath(),a.moveTo(u*.5,c*.62),a.lineTo(u*.535,c*.72),a.lineTo(u*.5,c*.77),a.lineTo(u*.465,c*.72),a.closePath(),a.fill(),a.fillStyle=r,a.beginPath(),a.ellipse(u*.5,c*.555,36,54,0,0,Math.PI*2),a.fill(),a.fillStyle="rgba(60,30,20,0.3)",a.beginPath(),a.ellipse(u*.5,c*.57,34,22,0,0,Math.PI),a.fill(),a.fillStyle=s,a.beginPath(),a.ellipse(u*.5,c*.33,96,132,0,0,Math.PI*2),a.fill(),i%2===0)for(const _ of[-1,1])a.beginPath(),a.ellipse(u*.5+_*88,c*.46,34,100,_*.12,0,Math.PI*2),a.fill(),a.beginPath(),a.ellipse(u*.5+_*74,c*.57,26,68,_*.25,0,Math.PI*2),a.fill();const l=a.createRadialGradient(u*.47,c*.3,10,u*.5,c*.35,100);l.addColorStop(0,"#e6d2bd"),l.addColorStop(.55,r),l.addColorStop(1,"#6e5648"),a.fillStyle=l,a.beginPath(),a.ellipse(u*.5,c*.355,64,86,0,0,Math.PI*2),a.fill(),a.fillStyle="rgba(25,12,10,0.32)",a.beginPath(),a.ellipse(u*.56,c*.37,52,82,.1,-Math.PI*.5,Math.PI*.5),a.fill(),a.fillStyle=s,a.beginPath(),a.moveTo(u*.38,c*.3),a.bezierCurveTo(u*.4,c*.2,u*.48,c*.21,u*.5,c*.26),a.bezierCurveTo(u*.54,c*.2,u*.63,c*.21,u*.63,c*.32),a.bezierCurveTo(u*.58,c*.27,u*.52,c*.27,u*.5,c*.31),a.bezierCurveTo(u*.46,c*.27,u*.42,c*.28,u*.38,c*.3),a.fill(),a.strokeStyle="rgba(35,20,16,0.85)",a.lineWidth=5,a.lineCap="round",a.beginPath(),a.moveTo(u*.43,c*.335),a.quadraticCurveTo(u*.455,c*.325,u*.48,c*.335),a.stroke(),a.beginPath(),a.moveTo(u*.52,c*.335),a.quadraticCurveTo(u*.545,c*.325,u*.57,c*.335),a.stroke(),a.fillStyle="rgba(35,20,18,0.62)",a.beginPath(),a.ellipse(u*.455,c*.36,21,12,0,0,Math.PI*2),a.fill(),a.beginPath(),a.ellipse(u*.545,c*.36,21,12,0,0,Math.PI*2),a.fill(),a.fillStyle="#0c0707",a.beginPath(),a.ellipse(u*.455,c*.362,8,7,0,0,Math.PI*2),a.fill(),a.beginPath(),a.ellipse(u*.545,c*.362,8,7,0,0,Math.PI*2),a.fill(),a.fillStyle="rgba(240,235,220,0.85)",a.beginPath(),a.arc(u*.451,c*.358,2.2,0,Math.PI*2),a.fill(),a.beginPath(),a.arc(u*.541,c*.358,2.2,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(70,40,30,0.5)",a.lineWidth=4,a.beginPath(),a.moveTo(u*.498,c*.36),a.quadraticCurveTo(u*.49,c*.405,u*.482,c*.42),a.quadraticCurveTo(u*.5,c*.43,u*.52,c*.42),a.stroke(),a.strokeStyle="rgba(75,32,32,0.75)",a.lineWidth=5,a.beginPath(),a.moveTo(u*.462,c*.452),a.quadraticCurveTo(u*.5,c*.442,u*.54,c*.452),a.stroke(),a.fillStyle="rgba(100,50,45,0.35)",a.beginPath(),a.ellipse(u*.5,c*.462,20,5,0,0,Math.PI*2),a.fill(),a.fillStyle="rgba(110,55,45,0.14)",a.beginPath(),a.ellipse(u*.41,c*.415,20,13,0,0,Math.PI*2),a.fill(),a.beginPath(),a.ellipse(u*.59,c*.415,20,13,0,0,Math.PI*2),a.fill(),a.fillStyle=n,a.beginPath(),a.ellipse(u*.5,c*.75,15,19,0,0,Math.PI*2),a.fill(),a.fillStyle=i%3===0?"#7a1f22":"#22464a",a.beginPath(),a.ellipse(u*.5,c*.75,8,11,0,0,Math.PI*2),a.fill();for(let _=0;_<220;_++){a.strokeStyle=`rgba(${h()>.5?"255,235,205":"0,0,0"},${.02+h()*.035})`,a.lineWidth=1+h()*3;const b=h()*u,v=h()*c,m=h()*Math.PI;a.beginPath(),a.moveTo(b,v),a.lineTo(b+Math.cos(m)*(8+h()*28),v+Math.sin(m)*(8+h()*28)),a.stroke()}au(a,u,c,h,9),mn(a,u,c,h,1800,.06)},{clamp:!0})}function La({seed:i=101,variant:e=0}={}){return Ct(512,400,(t,n,s)=>{const r=Ot(i),o=[["#1d3146","#6d7f83","#c7a878"],["#2a2030","#7d5a60","#d8a56b"],["#122328","#3c6462","#b9a778"]],a=o[e%o.length],u=t.createLinearGradient(0,0,0,s);u.addColorStop(0,a[0]),u.addColorStop(.55,a[1]),u.addColorStop(1,a[2]),t.fillStyle=u,t.fillRect(0,0,n,s);for(let l=0;l<22;l++){const _=r()*n,b=r()*s*.55,v=40+r()*100,m=8+r()*24,g=t.createRadialGradient(_,b,0,_,b,v);g.addColorStop(0,`rgba(${e===1?"240,205,175":"215,225,225"},${.08+r()*.14})`),g.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=g,t.save(),t.translate(_,b),t.scale(1,m/v),t.beginPath(),t.arc(0,0,v,0,Math.PI*2),t.fill(),t.restore()}const c=n*(.24+.5*r()),h=s*.25,f=t.createRadialGradient(c,h,4,c,h,90);f.addColorStop(0,"rgba(255,242,210,0.95)"),f.addColorStop(.25,"rgba(255,225,170,0.5)"),f.addColorStop(1,"rgba(255,225,170,0)"),t.fillStyle=f,t.fillRect(c-100,h-100,200,200),t.fillStyle="#f3ead2",t.beginPath(),t.arc(c,h,26,0,Math.PI*2),t.fill();for(let l=0;l<3;l++){const _=s*(.62+l*.1);t.fillStyle=["rgba(22,30,34,0.82)","rgba(14,21,22,0.92)","#0b1110"][l],t.beginPath(),t.moveTo(0,s);for(let b=0;b<=n;b+=24)t.lineTo(b,_+Math.sin(b*.012+l*2+i)*22+Math.sin(b*.031+l)*9-r()*5);t.lineTo(n,s),t.closePath(),t.fill()}if(e!==1){t.fillStyle="#080c0d";const l=n*.58,_=s*.56;t.fillRect(l,_,92,82),t.beginPath(),t.moveTo(l-6,_),t.lineTo(l+22,_-46),t.lineTo(l+34,_),t.closePath(),t.fill(),t.beginPath(),t.moveTo(l+54,_),t.lineTo(l+76,_-74),t.lineTo(l+92,_),t.closePath(),t.fill(),t.fillRect(l+66,_-40,20,40),t.beginPath(),t.moveTo(l+62,_-40),t.lineTo(l+76,_-96),t.lineTo(l+90,_-40),t.closePath(),t.fill(),t.fillStyle="rgba(255,184,92,0.95)";for(const[m,g]of[[l+16,_+22],[l+44,_+34],[l+72,_+12],[l+72,_+34],[l+30,_+52]])t.beginPath(),t.moveTo(m,g+12),t.lineTo(m,g+4),t.quadraticCurveTo(m+5,g-4,m+10,g+4),t.lineTo(m+10,g+12),t.closePath(),t.fill()}t.strokeStyle="#070909",t.lineCap="round";function d(l,_,b,v,m,g){if(m<=0)return;const M=l+Math.cos(v)*b,y=_+Math.sin(v)*b;t.lineWidth=g,t.beginPath(),t.moveTo(l,_),t.lineTo(M,y),t.stroke(),d(M,y,b*.7,v-.35-r()*.25,m-1,g*.64),d(M,y,b*.66,v+.3+r()*.3,m-1,g*.64)}if(d(n*.1,s,98,-Math.PI/2-.1,5,14),d(n*.93,s,86,-Math.PI/2+.16,5,12),e===1){const l=t.createLinearGradient(0,s*.72,0,s);l.addColorStop(0,"rgba(190,170,140,0.36)"),l.addColorStop(1,"rgba(20,22,25,0.1)"),t.fillStyle=l,t.fillRect(n*.2,s*.73,n*.62,s*.27),t.fillStyle="#080b0c",t.beginPath(),t.moveTo(0,s),t.lineTo(0,s*.86),t.quadraticCurveTo(n*.2,s*.82,n*.36,s),t.closePath(),t.fill()}for(let l=0;l<380;l++){t.strokeStyle=`rgba(${r()>.5?"255,225,185":"0,0,0"},${.02+r()*.035})`,t.lineWidth=1+r()*2.5;const _=r()*n,b=r()*s,v=r()*.6-.3;t.beginPath(),t.moveTo(_,b),t.lineTo(_+10+r()*20,b+v*12),t.stroke()}au(t,n,s,r,5),mn(t,n,s,r,1400,.05)},{clamp:!0})}function is(i,e,t,n,s,r,o,a){if(r<=0)return;const u=e+Math.cos(s)*n,c=t+Math.sin(s)*n;i.lineWidth=o,i.beginPath(),i.moveTo(e,t),i.lineTo(u,c),i.stroke();const h=.32+a()*.28;is(i,u,c,n*(.66+a()*.1),s-h,r-1,o*.64,a),is(i,u,c,n*(.62+a()*.12),s+h,r-1,o*.64,a),a()<.4&&is(i,u,c,n*.55,s+(a()-.5)*.4,r-2,o*.5,a)}function As({seed:i=111,arched:e=!0,variant:t=0}={}){return Ct(512,768,(r,o,a)=>{const u=Ot(i);r.clearRect(0,0,o,a);const c=new Path2D,h=14;e?(c.moveTo(h,a-h),c.lineTo(h,260),c.arc(o/2,260,o/2-h,Math.PI,0,!1),c.lineTo(o-h,a-h),c.closePath()):c.rect(h,h,o-h*2,a-h*2),r.save(),r.clip(c);const d=[["#050a18","#12223f","#33486a"],["#080b1c","#1d2847","#4a4c67"],["#041016","#0f2a33","#2e5059"]][t%3],l=r.createLinearGradient(0,0,0,a);l.addColorStop(0,d[0]),l.addColorStop(.55,d[1]),l.addColorStop(1,d[2]),r.fillStyle=l,r.fillRect(0,0,o,a);for(let D=0;D<70;D++){const I=u()*o,k=u()*a*.6,G=.6+u()*1.8;r.fillStyle=`rgba(225,235,255,${.3+u()*.6})`,r.beginPath(),r.arc(I,k,G,0,Math.PI*2),r.fill()}const _=o*(t===1?.34:.62),b=a*(t===2?.2:.24),v=44+(t===1?8:0),m=r.createRadialGradient(_,b,v*.5,_,b,230);m.addColorStop(0,"rgba(210,228,255,0.62)"),m.addColorStop(.25,"rgba(140,180,230,0.3)"),m.addColorStop(1,"rgba(70,110,190,0)"),r.fillStyle=m,r.fillRect(0,0,o,a);const g=r.createRadialGradient(_-v*.3,b-v*.3,2,_,b,v);g.addColorStop(0,"#fdfff4"),g.addColorStop(.65,"#dbe6f2"),g.addColorStop(1,"#a9bdd8"),r.fillStyle=g,r.beginPath(),r.arc(_,b,v,0,Math.PI*2),r.fill(),r.fillStyle="rgba(130,150,180,0.26)";for(const[D,I,k]of[[-14,-8,11],[16,12,15],[-6,20,8],[22,-16,7],[4,-22,6]])r.beginPath(),r.ellipse(_+D,b+I,k,k*.72,.3,0,Math.PI*2),r.fill();for(let D=0;D<14;D++){const I=u()*o,k=a*(.14+u()*.36),G=80+u()*150,w=12+u()*28,p=r.createRadialGradient(I,k,0,I,k,G);p.addColorStop(0,`rgba(125,150,195,${.1+u()*.16})`),p.addColorStop(1,"rgba(60,90,130,0)"),r.save(),r.translate(I,k),r.scale(1,w/G),r.fillStyle=p,r.beginPath(),r.arc(0,0,G,0,Math.PI*2),r.fill(),r.restore()}r.fillStyle="rgba(7,14,22,0.85)",r.beginPath(),r.moveTo(0,a);for(let D=0;D<=o;D+=20)r.lineTo(D,a*.68+Math.sin(D*.018+i)*22+Math.sin(D*.045)*9);if(r.lineTo(o,a),r.closePath(),r.fill(),t!==2){r.fillStyle="#060b13";const D=o*.56,I=a*.59;r.fillRect(D,I,104,88),r.beginPath(),r.moveTo(D+4,I),r.lineTo(D+26,I-44),r.lineTo(D+48,I),r.closePath(),r.fill(),r.fillRect(D+62,I-42,26,42),r.beginPath(),r.moveTo(D+58,I-42),r.lineTo(D+75,I-100),r.lineTo(D+92,I-42),r.closePath(),r.fill(),r.fillStyle="rgba(255,188,100,0.95)";for(const[w,p]of[[D+18,I+28],[D+42,I+44],[D+70,I+2],[D+70,I+24]])r.fillRect(w,p,9,14),r.beginPath(),r.moveTo(w-2,p),r.lineTo(w+4.5,p-7),r.lineTo(w+11,p),r.fill()}r.strokeStyle="#03070b",r.lineCap="round",is(r,o*(t===1?.85:.12),a,150,-Math.PI/2-.14,6,22,u),is(r,o*.92,a,118,-Math.PI/2+.1,5,16,u),is(r,o*(t===1?.08:.3),a,72,-Math.PI/2-.05,4,8,u),r.strokeStyle="rgba(10,20,14,0.75)",r.lineWidth=3;for(let D=0;D<4;D++){let I=o*(D*.28+.05),k=a*.86+u()*40;r.beginPath(),r.moveTo(I,k);for(let G=0;G<10;G++)I+=(u()-.5)*48,k-=30+u()*26,r.lineTo(I,k);r.stroke()}const M=r.createLinearGradient(0,a*.58,0,a);M.addColorStop(0,"rgba(130,165,205,0)"),M.addColorStop(.65,"rgba(130,165,205,0.22)"),M.addColorStop(1,"rgba(160,190,225,0.36)"),r.fillStyle=M,r.fillRect(0,a*.58,o,a*.42),r.strokeStyle="#070a0f",r.lineCap="butt",r.lineWidth=13;const y=260;for(const D of[o*.36,o*.64])r.beginPath(),r.moveTo(D,h),r.lineTo(D,a-h),r.stroke();for(const D of[y+4,y+162,y+324,y+486])r.beginPath(),r.moveTo(h,D),r.lineTo(o-h,D),r.stroke();if(e){for(let D=0;D<3;D++)r.beginPath(),r.moveTo(o/2,y),r.lineTo(o/2+Math.cos(Math.PI+(D+.5)*Math.PI/4)*320,y+Math.sin(Math.PI+(D+.5)*Math.PI/4)*320),r.stroke();r.beginPath(),r.arc(o/2,y,64,Math.PI,0),r.stroke()}r.strokeStyle="rgba(90,130,170,0.28)",r.lineWidth=2;for(const D of[o*.36,o*.64])r.beginPath(),r.moveTo(D-7,h),r.lineTo(D-7,a-h),r.stroke();for(const D of[y+4,y+162,y+324,y+486])r.beginPath(),r.moveTo(h,D-7),r.lineTo(o-h,D-7),r.stroke();r.restore(),r.strokeStyle="#05070b",r.lineWidth=16,r.stroke(c),r.strokeStyle="rgba(110,140,170,0.35)",r.lineWidth=3,r.stroke(c)},{clamp:!0})}function vg({seed:i=121}={}){return Ct(512,512,(e,t,n)=>{const s=Ot(i);e.clearRect(0,0,t,n);const r=t/2,o=n/2,a=244;e.save(),e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.clip(),e.fillStyle="#060810",e.fillRect(0,0,t,n);const u=["#a5242b","#1f4f8c","#d1912e","#4d2d7c","#17695f","#b23a55","#2e66a8","#c87825"];for(let h=0;h<16;h++){const f=h/16*Math.PI*2,d=(h+1)/16*Math.PI*2;e.beginPath(),e.moveTo(r,o),e.arc(r,o,a,f,d),e.closePath(),e.fillStyle=u[h%u.length],e.globalAlpha=.88,e.fill();const l=e.createRadialGradient(r,o,a*.4,r,o,a);l.addColorStop(0,"rgba(255,235,190,0.25)"),l.addColorStop(1,"rgba(0,0,0,0.42)"),e.fillStyle=l,e.globalAlpha=1,e.fill()}for(let h=0;h<8;h++){e.save(),e.translate(r,o),e.rotate(h*Math.PI/4);const f=["#1d4f93","#b02a30","#d99a35","#235d7a"];e.fillStyle=f[h%4],e.globalAlpha=.94,e.beginPath(),e.moveTo(0,-54),e.bezierCurveTo(86,-92,104,-160,46,-204),e.bezierCurveTo(18,-170,-18,-170,-46,-204),e.bezierCurveTo(-104,-160,-86,-92,0,-54),e.closePath(),e.fill(),e.fillStyle="rgba(255,220,150,0.2)",e.beginPath(),e.ellipse(0,-140,15,44,0,0,Math.PI*2),e.fill(),e.restore()}e.globalAlpha=1,e.fillStyle="#070910",e.beginPath(),e.arc(r,o,92,0,Math.PI*2),e.fill(),e.fillStyle="#1b3d62",e.beginPath(),e.arc(r,o,82,0,Math.PI*2),e.fill();const c=e.createRadialGradient(r,o+8,4,r,o,78);c.addColorStop(0,"#fff3c2"),c.addColorStop(.35,"#f0a735"),c.addColorStop(1,"rgba(150,58,16,0.2)"),e.fillStyle=c,e.beginPath(),e.moveTo(r,o-68),e.bezierCurveTo(r+48,o-22,r+42,o+26,r,o+54),e.bezierCurveTo(r-42,o+26,r-48,o-22,r,o-68),e.fill(),e.fillStyle="#fff4cf",e.beginPath(),e.moveTo(r,o-24),e.bezierCurveTo(r+20,o+2,r+18,o+24,r,o+40),e.bezierCurveTo(r-18,o+24,r-20,o+2,r,o-24),e.fill(),e.strokeStyle="#05070c",e.lineWidth=9,e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.stroke(),e.lineWidth=6,e.beginPath(),e.arc(r,o,220,0,Math.PI*2),e.stroke(),e.lineWidth=8,e.beginPath(),e.arc(r,o,98,0,Math.PI*2),e.stroke();for(let h=0;h<16;h++){const f=h/16*Math.PI*2;e.lineWidth=5,e.beginPath(),e.moveTo(r+Math.cos(f)*92,o+Math.sin(f)*92),e.lineTo(r+Math.cos(f)*244,o+Math.sin(f)*244),e.stroke()}for(let h=0;h<60;h++)e.fillStyle=`rgba(255,245,220,${s()*.25})`,e.fillRect(r-a+s()*a*2,o-a+s()*a*2,2+s()*4,2+s()*4);e.restore()},{clamp:!0})}function Mg({seed:i=131}={}){return Ct(512,512,(e,t,n)=>{const s=Ot(i),r=e.createLinearGradient(0,0,t*.4,n);r.addColorStop(0,"#081226"),r.addColorStop(.5,"#102445"),r.addColorStop(1,"#1b3358"),e.fillStyle=r,e.fillRect(0,0,t,n);for(let a=0;a<130;a++)e.fillStyle=`rgba(225,235,255,${.25+s()*.65})`,e.beginPath(),e.arc(s()*t,s()*n,.5+s()*1.8,0,Math.PI*2),e.fill();const o=e.createRadialGradient(t*.68,n*.28,4,t*.68,n*.28,150);o.addColorStop(0,"rgba(225,238,255,0.75)"),o.addColorStop(.2,"rgba(150,190,240,0.35)"),o.addColorStop(1,"rgba(80,120,190,0)"),e.fillStyle=o,e.fillRect(0,0,t,n);for(let a=0;a<16;a++){const u=s()*t,c=s()*n,h=50+s()*90,f=10+s()*22,d=e.createRadialGradient(u,c,0,u,c,h);d.addColorStop(0,`rgba(150,175,215,${.08+s()*.12})`),d.addColorStop(1,"rgba(40,60,100,0)"),e.save(),e.translate(u,c),e.scale(1,f/h),e.fillStyle=d,e.beginPath(),e.arc(0,0,h,0,Math.PI*2),e.fill(),e.restore()}e.strokeStyle="#060b14",e.lineWidth=7;for(let a=0;a<=4;a++){const u=a*t/4;e.beginPath(),e.moveTo(u,0),e.lineTo(u,n),e.stroke(),e.beginPath(),e.moveTo(0,u),e.lineTo(t,u),e.stroke()}e.strokeStyle="rgba(130,165,210,0.28)",e.lineWidth=2;for(let a=0;a<=4;a++){const u=a*t/4+4;e.beginPath(),e.moveTo(u,0),e.lineTo(u,n),e.stroke()}for(let a=0;a<18;a++){const u=s()*t,c=s()*n,h=20+s()*70,f=e.createRadialGradient(u,c,0,u,c,h);f.addColorStop(0,"rgba(20,40,35,0.24)"),f.addColorStop(1,"rgba(20,40,35,0)"),e.fillStyle=f,e.fillRect(u-h,c-h,h*2,h*2)}},{clamp:!0})}function yg(){return Ct(64,96,(i,e,t)=>{i.clearRect(0,0,e,t),i.globalCompositeOperation="lighter";let n=i.createRadialGradient(e/2,t*.68,2,e/2,t*.64,44);n.addColorStop(0,"rgba(255,170,60,0.9)"),n.addColorStop(.45,"rgba(255,120,25,0.4)"),n.addColorStop(1,"rgba(255,90,10,0)"),i.fillStyle=n,i.beginPath(),i.ellipse(e/2,t*.65,30,40,0,0,Math.PI*2),i.fill();const s=(r,o,a)=>{i.save(),i.translate(e/2,t*.9),i.scale(r,o),i.fillStyle=a,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(-17,-14,-17,-38,-3,-58),i.bezierCurveTo(-2,-72,4,-84,8,-90),i.bezierCurveTo(12,-70,20,-56,17,-36),i.bezierCurveTo(15,-18,10,-6,0,0),i.fill(),i.restore()};s(1.05,.95,"rgba(255,140,30,0.95)"),s(.72,.72,"rgba(255,218,110,0.98)"),s(.4,.48,"rgba(255,252,228,0.98)")},{clamp:!0})}function Sg(i=128){return Ct(i,i,(e,t,n)=>{e.clearRect(0,0,t,n);const s=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.22,"rgba(255,255,255,0.62)"),s.addColorStop(.55,"rgba(255,255,255,0.16)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,t,n)},{clamp:!0})}function bg({seed:i=141}={}){return Ct(128,128,(e,t,n)=>{const s=Ot(i);e.clearRect(0,0,t,n);for(let a=0;a<26;a++){const u=s()*Math.PI*2,c=s()*34,h=t/2+Math.cos(u)*c,f=n/2+Math.sin(u)*c,d=16+s()*30,l=e.createRadialGradient(h,f,0,h,f,d);l.addColorStop(0,`rgba(255,255,255,${.07+s()*.08})`),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(h-d,f-d,d*2,d*2)}const r=e.createRadialGradient(t/2,n/2,20,t/2,n/2,t/2);r.addColorStop(0,"rgba(255,255,255,0.35)"),r.addColorStop(.6,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,t,n),e.globalCompositeOperation="destination-in";const o=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t/2-2);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.68,"rgba(0,0,0,0.85)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(0,0,t,n)},{clamp:!0})}function xg(){return Ct(256,256,(i,e,t)=>{const n=e/2,s=t*.5,r=i.createRadialGradient(n,s,6,n,s,e*.72);r.addColorStop(0,"#ffffff"),r.addColorStop(.22,"#e4eeff"),r.addColorStop(.5,"#98b6e4"),r.addColorStop(.82,"#3c5688"),r.addColorStop(1,"#0a1024"),i.fillStyle=r,i.fillRect(0,0,e,t),i.save(),i.globalCompositeOperation="lighter";for(let c=0;c<11;c++){const h=Math.PI*(.08+.84*(c/10))+.04*Math.sin(c*2.1),f=.03+.02*Math.abs(Math.sin(c*1.7));i.beginPath(),i.moveTo(n,s),i.lineTo(n+Math.cos(h-f)*250,s+Math.sin(h-f)*250),i.lineTo(n+Math.cos(h+f)*250,s+Math.sin(h+f)*250),i.closePath(),i.fillStyle="rgba(228,240,255,0.055)",i.fill()}i.restore();const o=(c,h,f,d,l)=>{i.fillStyle=l;for(let _=0;_<3;_++){const b=h-f+f*.24*_,v=h-f+f*.58*(_+1),m=d*(.36+.32*_);i.beginPath(),i.moveTo(c,b),i.lineTo(c+m,v),i.lineTo(c-m,v),i.closePath(),i.fill()}i.fillRect(c-d*.07,h-5,d*.14,7)},a=t*.84;i.fillStyle="rgba(44,64,108,0.7)",i.fillRect(0,a-1,e,t-a+1);for(let c=0;c<19;c++){const h=c*14+4+3*Math.sin(c*3.7),f=30+26*Math.abs(Math.sin(c*1.9+.6));o(h,a,f,15,"rgba(44,64,108,0.7)")}const u=t*.93;i.fillStyle="rgba(7,12,30,0.94)",i.fillRect(0,u-1,e,t-u+1);for(let c=0;c<12;c++){const h=6+c*22.5+2.5*Math.sin(c*2.6),f=Math.min(1,Math.abs(h-n)/(e*.44)),d=30+58*f+8*Math.sin(c*1.3);o(h,u,d,17+4*f,"rgba(7,12,30,0.94)")}},{clamp:!0})}function Tg(){return Ct(256,256,(i,e,t)=>{const n=e/2,s=t/2;i.clearRect(0,0,e,t),i.strokeStyle="rgba(210,170,95,0.9)",i.fillStyle="rgba(210,170,95,0.9)",i.lineWidth=5,i.beginPath(),i.arc(n,s,108,0,Math.PI*2),i.stroke(),i.lineWidth=2,i.beginPath(),i.arc(n,s,96,0,Math.PI*2),i.stroke(),i.lineWidth=3;for(const r of[0,Math.PI/3]){i.beginPath();for(let o=0;o<3;o++){const a=r+o*Math.PI*2/3-Math.PI/2,u=n+Math.cos(a)*92,c=s+Math.sin(a)*92;o===0?i.moveTo(u,c):i.lineTo(u,c)}i.closePath(),i.stroke()}i.beginPath(),i.arc(n,s,38,0,Math.PI*2),i.fillStyle="rgba(10,7,8,0.85)",i.fill(),i.stroke(),i.fillStyle="rgba(235,180,90,0.9)",i.beginPath(),i.moveTo(n,s-29),i.bezierCurveTo(n+20,s-4,n+15,s+18,n,s+28),i.bezierCurveTo(n-15,s+18,n-20,s-4,n,s-29),i.fill();for(let r=0;r<12;r++){const o=r/12*Math.PI*2;i.save(),i.translate(n+Math.cos(o)*102,s+Math.sin(o)*102),i.rotate(o+Math.PI/2),i.fillRect(-2,-6,4,12),i.restore()}},{clamp:!0})}function Eg(){return Ct(256,256,(i,e,t)=>{const n=e/2,s=t/2;i.clearRect(0,0,e,t),i.fillStyle="#d3c39f",i.beginPath(),i.arc(n,s,120,0,Math.PI*2),i.fill(),i.strokeStyle="#3b2a19",i.lineWidth=7,i.stroke(),i.fillStyle="#2a1c12";for(let o=0;o<12;o++){const a=o/12*Math.PI*2,u=n+Math.cos(a)*98,c=s+Math.sin(a)*98;i.save(),i.translate(u,c),i.rotate(a+Math.PI/2),i.fillRect(-4,-12,8,24),i.restore();const h=n+Math.cos(a-Math.PI/2)*72,f=s+Math.sin(a-Math.PI/2)*72;i.save(),i.translate(h,f),i.rotate(a),i.font="bold 22px Georgia",i.textAlign="center",i.textBaseline="middle",i.fillText(["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"][o],0,0),i.restore()}i.lineCap="round",i.strokeStyle="#1a110b",i.lineWidth=10,i.beginPath(),i.moveTo(n,s),i.lineTo(n-38,s-40),i.stroke(),i.lineWidth=7,i.beginPath(),i.moveTo(n,s),i.lineTo(n+54,s-66),i.stroke(),i.fillStyle="#3b2a19",i.beginPath(),i.arc(n,s,11,0,Math.PI*2),i.fill();const r=i.createRadialGradient(n,s,30,n,s,124);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(55,35,15,0.5)"),i.fillStyle=r,i.beginPath(),i.arc(n,s,120,0,Math.PI*2),i.fill()},{clamp:!0})}function wg({seed:i=151}={}){return Ct(512,256,(e,t,n)=>{const s=Ot(i),r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,"#4a6f7e"),r.addColorStop(.5,"#2c5663"),r.addColorStop(1,"#234650"),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle="#b49b6f";for(let o=0;o<9;o++){const a=s()*t,u=45+s()*(n-90);for(let c=0;c<12;c++){const h=s()*Math.PI*2,f=s()*44;e.beginPath(),e.ellipse(a+Math.cos(h)*f,u+Math.sin(h)*f*.6,12+s()*24,8+s()*18,s()*3,0,Math.PI*2),e.fill()}}e.strokeStyle="rgba(20,30,35,0.35)",e.lineWidth=2;for(let o=0;o<=t;o+=32)e.beginPath(),e.moveTo(o,0),e.lineTo(o,n),e.stroke();for(let o=0;o<=n;o+=32)e.beginPath(),e.moveTo(0,o),e.lineTo(t,o),e.stroke();e.strokeStyle="rgba(215,180,115,0.55)",e.lineWidth=6,e.beginPath(),e.moveTo(0,n/2),e.lineTo(t,n/2),e.stroke(),e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,0,60,n),e.fillRect(t-60,0,60,n)})}function Ag({seed:i=161}={}){return Ct(256,320,(e,t,n)=>{const s=Ot(i);e.fillStyle="#c9b995",e.fillRect(0,0,t,n),e.strokeStyle="rgba(60,40,25,0.35)",e.lineWidth=1.5;for(let o=0;o<5;o++){const a=40+o*54;for(let u=0;u<5;u++)e.beginPath(),e.moveTo(25,a+u*7),e.lineTo(t-25,a+u*7),e.stroke();e.fillStyle="#2d1c12";for(let u=0;u<10;u++){const c=36+u*19+s()*5,h=a+Math.floor(s()*9)*3.5;e.beginPath(),e.ellipse(c,h,5,3.6,-.4,0,Math.PI*2),e.fill(),e.fillRect(c+4,h-23,1.5,23)}}const r=e.createRadialGradient(t/2,n/2,20,t/2,n/2,t*.72);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(60,35,15,0.55)"),e.fillStyle=r,e.fillRect(0,0,t,n)},{clamp:!0})}function Po({seed:i=171,color:e="#4a1b1e",title:t=!0}={}){return Ct(128,180,(n,s,r)=>{const o=Ot(i);n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle="rgba(212,175,100,0.8)",n.lineWidth=3,n.strokeRect(8,8,s-16,r-16),n.lineWidth=1.5,n.strokeRect(15,15,s-30,r-30),n.fillStyle="rgba(212,175,100,0.8)",t&&(n.fillRect(s/2-28,38,56,4),n.fillRect(s/2-20,48,40,3),n.fillRect(s/2-6,32,12,20)),n.beginPath(),n.arc(s/2,r*.68,15,0,Math.PI*2),n.stroke(),mn(n,s,r,o,500,.07)},{clamp:!0})}function Rg(){return{portraits:{lord:Ki({seed:91,bg:["#243b44","#0a1114"],coat:"#15131a",coatTrim:"#a17d3e",hair:"#2a1b14",collar:"#c2b9a5"}),lady:Ki({seed:92,bg:["#44252e","#170b10"],coat:"#2c1740",coatTrim:"#bd9650",hair:"#4a2a18",collar:"#d0c3a4"}),countess:Ki({seed:94,bg:["#3d2b20","#140d0a"],coat:"#172327",coatTrim:"#b68d45",hair:"#16100e",skin:"#d4beac",collar:"#c8bca6"}),major:Ki({seed:93,bg:["#23332a","#090f0c"],coat:"#591d1d",coatTrim:"#c49b48",hair:"#77736a",skin:"#c3a58d",collar:"#c5b89f"}),widow:Ki({seed:95,bg:["#2d2540","#0d0a16"],coat:"#101014",coatTrim:"#8f7444",hair:"#0f0c0d",skin:"#c8b6a8",collar:"#aba392"}),child:Ki({seed:96,bg:["#3b3d2e","#12130d"],coat:"#3a2f45",coatTrim:"#b59151",hair:"#5b3a20",skin:"#d3bba7",collar:"#d2c6ac"})},landscapes:[La({seed:101,variant:0}),La({seed:102,variant:1}),La({seed:103,variant:2})],windows:{gothicA:As({seed:111,arched:!0,variant:0}),gothicB:As({seed:112,arched:!0,variant:1}),gothicC:As({seed:113,arched:!0,variant:2}),tallA:As({seed:114,arched:!1,variant:0}),tallB:As({seed:115,arched:!1,variant:1})},stained:vg({seed:121}),glassRoof:Mg({seed:131}),clock:Eg(),globe:wg({seed:151}),sheetMusic:Ag({seed:161})}}function Cg(){return{flame:yg(),glow:Sg(128),smoke:bg({seed:141}),dawn:xg(),sigil:Tg()}}const In=4.3,sn=3.15,pt=.34,Do=[{id:"library",label:"THE LIBRARY",minX:-16,maxX:-4,minZ:-14,maxZ:-5},{id:"gallery",label:"THE PORTRAIT GALLERY",minX:4,maxX:16,minZ:-14,maxZ:-5},{id:"music",label:"THE MUSIC ROOM",minX:-16,maxX:-4,minZ:-5,maxZ:4},{id:"study",label:"THE STUDY",minX:4,maxX:16,minZ:-5,maxZ:4},{id:"dining",label:"THE DINING ROOM",minX:-16,maxX:-4,minZ:4,maxZ:14},{id:"conservatory",label:"THE CONSERVATORY",minX:4,maxX:16,minZ:4,maxZ:14},{id:"hall",label:"THE GREAT HALL",minX:-4,maxX:4,minZ:-14,maxZ:4},{id:"foyer",label:"THE FOYER",minX:-4,maxX:4,minZ:4,maxZ:14}];function zr(i,e){for(const t of Do)if(i>=t.minX&&i<=t.maxX&&e>=t.minZ&&e<=t.maxZ)return t;return Do[7]}function Pg(i){const e=_g(),t=Rg(),n=Cg(),s=new Qe;s.name="manor",i.add(s);const r=[],o=[],a=[],u=[],c={chandeliers:[],pendulum:null,dust:null,curtains:[]},h=(U,C={})=>new Ze({map:U,roughness:.86,metalness:.02,...C}),f=(U,C=1,T=1)=>{const E=U.clone();return E.wrapS=E.wrapT=Ns,E.repeat.set(C,T),E.needsUpdate=!0,E},d=(U,C,T,E={})=>h(f(U,C,T),{roughness:.9,...E}),l={trim:h(e.wood,{color:9335382,roughness:.62}),trimDark:h(e.woodDark,{color:9139811,roughness:.7}),wood:h(e.wood,{color:13217166,roughness:.62}),woodDark:h(e.woodDark,{color:12034186,roughness:.66}),woodRed:h(e.woodRed,{color:11768707,roughness:.58}),woodPale:h(e.woodPale,{color:14206120,roughness:.7}),blackLacquer:new Ze({color:592140,roughness:.22,metalness:.3}),brass:new Ze({color:11569730,roughness:.34,metalness:.86}),brassDark:new Ze({color:7099690,roughness:.48,metalness:.8}),iron:new Ze({color:1776930,roughness:.5,metalness:.75}),silver:new Ze({color:11449014,roughness:.26,metalness:.92}),stone:new Ze({color:9209725,roughness:.92}),stoneDark:new Ze({color:4407100,roughness:.95}),marble:new Ze({color:12103068,roughness:.42,metalness:.05}),marbleDark:new Ze({color:2237224,roughness:.38,metalness:.05}),velvetRed:new Ze({color:4592409,roughness:.96}),velvetGreen:new Ze({color:1520423,roughness:.96}),velvetBlue:new Ze({color:1319220,roughness:.96}),velvetGold:new Ze({color:7229988,roughness:.94}),leather:new Ze({color:2366229,roughness:.64}),leatherGreen:new Ze({color:1520941,roughness:.7}),ivory:new Ze({color:14274745,roughness:.55}),wax:new Ze({color:14206366,roughness:.55,emissive:2759173,emissiveIntensity:.4}),paper:new Ze({color:13220245,roughness:.9}),black:new Ze({color:197380,roughness:1}),brick:d(e.brick,2.2,2.6,{roughness:.95}),brickSoot:d(e.brickSoot,2,2.2,{roughness:.96}),foliage:new Ze({color:1911844,roughness:.94,flatShading:!0}),foliageDead:new Ze({color:3813668,roughness:.96,flatShading:!0}),bark:new Ze({color:2498071,roughness:1}),crystal:new Ze({color:1452596,roughness:.12,metalness:.55,emissive:661536,emissiveIntensity:.5}),water:new Ze({color:729890,roughness:.1,metalness:.6,emissive:398356,emissiveIntensity:.6}),glassGreen:new Ze({color:1784365,roughness:.25,metalness:.2,emissive:795668,emissiveIntensity:.8})},_={flame:new on({map:n.flame,color:16766880,blending:Lt,transparent:!0,depthWrite:!1,toneMapped:!1}),glowWarm:new on({map:n.glow,color:16753998,blending:Lt,transparent:!0,opacity:.26,depthWrite:!1,toneMapped:!1}),glowBlue:new on({map:n.glow,color:6988543,blending:Lt,transparent:!0,opacity:.26,depthWrite:!1,toneMapped:!1}),glowGold:new on({map:n.glow,color:16761178,blending:Lt,transparent:!0,opacity:.42,depthWrite:!1,toneMapped:!1}),smoke:new on({map:n.smoke,color:11125976,transparent:!0,opacity:.18,depthWrite:!1}),mist:new on({map:n.smoke,color:9418198,transparent:!0,opacity:.15,depthWrite:!1,blending:Lt,toneMapped:!1}),ember:new on({map:n.glow,color:16742946,blending:Lt,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1})},b=new Map,v=(U,C,T)=>{const E=`${U.toFixed(3)}|${C.toFixed(3)}|${T.toFixed(3)}`;return b.has(E)||b.set(E,new ci(U,C,T)),b.get(E)};function m(U,C,T,E=0,N=0,S=0,A={}){const P=new ct(U,C);return P.position.set(E,N,S),A.rx&&(P.rotation.x=A.rx),A.ry&&(P.rotation.y=A.ry),A.rz&&(P.rotation.z=A.rz),P.castShadow=A.cast!==!1,P.receiveShadow=A.receive!==!1,(T||s).add(P),P}function g(U,C,T,E,N,S,A,P,O={}){return m(v(C,T,E),N,U,S,A,P,O)}function M(U,C,T,E,N,S,A,P,O={}){return m(new rn(C,T,E,O.seg||14,1,O.open||!1),N,U,S,A,P,O)}function y(U,C,T,E,N,S,A={}){const P=m(new ln(C,A.ws||16,A.hs||12),T,U,E,N,S,A);return(A.sx||A.sy||A.sz)&&P.scale.set(A.sx||1,A.sy||1,A.sz||1),P}function D(U,C,T,E,N,S,A,P={}){return m(new Yn(C,T,P.rs||8,P.ts||28,P.arc||Math.PI*2),E,U,N,S,A,P)}function I(U,C,T,E,N,S,A,P={}){return m(new Is(C,T,P.seg||12,1,P.open||!1),E,U,N,S,A,P)}function k(U,C,T,E,N,S,A,P={}){return m(new Ai(C,T),E,U,N,S,A,P)}function G(U,C,T,E){r.push({minX:U,maxX:C,minZ:T,maxZ:E})}function w(U,C,T,E){r.push({minX:U-T/2,maxX:U+T/2,minZ:C-E/2,maxZ:C+E/2})}function p(U,C,T,E,N=1,S={}){const A=S.mat||_.flame,P=new Zt(A);if(P.position.set(C,T,E),P.scale.set(.2*N,.36*N,1),U.add(P),o.push({sprite:P,bx:C,by:T,bz:E,scale:N,phase:Math.random()*20,speed:5+Math.random()*5,light:S.light||null,base:S.base||1}),S.halo){const O=new Zt(_.glowWarm);O.position.set(C,T+.02,E),O.scale.setScalar(.95*N),U.add(O)}return P}function B(U,C,T,E=2,N=0,S=0,A=0,P={}){const O=new eu(U,C,T,E);return O.position.set(N,S,A),P.castShadow&&(O.castShadow=!0,O.shadow.mapSize.set(512,512),O.shadow.bias=-.002,O.shadow.normalBias=.04),(P.parent||s).add(O),O}function Z(U,C,T){return d(e.wallpapers[U],C/1.6,T/2.35,{roughness:.93})}function q(U,C,T,E){const N=T-C;if(N<.04)return;const S=(C+T)/2,A=In-1.12;g(s,N,A,pt,Z(E,N,A),S,1.12+A/2,U,{cast:!1}),g(s,N,1.12,pt+.1,l.trimDark,S,.56,U,{cast:!1}),g(s,N,.1,pt+.18,l.trim,S,1.15,U,{cast:!1}),g(s,N,.15,pt+.22,l.trimDark,S,.075,U,{cast:!1});const P=Math.max(1,Math.round(N/1.05)),O=N/P;for(let W=0;W<P;W++){const V=C+O*(W+.5);g(s,O-.16,.68,.035,l.trimDark,V,.62,U+pt/2+.062,{cast:!1}),g(s,O-.16,.68,.035,l.trimDark,V,.62,U-pt/2-.062,{cast:!1,ry:Math.PI}),g(s,O-.24,.58,.03,l.trim,V,.62,U+pt/2+.073,{cast:!1}),g(s,O-.24,.58,.03,l.trim,V,.62,U-pt/2-.073,{cast:!1})}G(C,T,U-pt/2-.1,U+pt/2+.1)}function le(U,C,T,E){const N=T-C;if(N<.04)return;const S=(C+T)/2,A=In-1.12;g(s,pt,A,N,Z(E,N,A),U,1.12+A/2,S,{cast:!1}),g(s,pt+.1,1.12,N,l.trimDark,U,.56,S,{cast:!1}),g(s,pt+.18,.1,N,l.trim,U,1.15,S,{cast:!1}),g(s,pt+.22,.15,N,l.trimDark,U,.075,S,{cast:!1});const P=Math.max(1,Math.round(N/1.05)),O=N/P;for(let W=0;W<P;W++){const V=C+O*(W+.5);g(s,.035,.68,O-.16,l.trimDark,U+pt/2+.062,.62,V,{cast:!1}),g(s,.035,.68,O-.16,l.trimDark,U-pt/2-.062,.62,V,{cast:!1}),g(s,.03,.58,O-.24,l.trim,U+pt/2+.073,.62,V,{cast:!1}),g(s,.03,.58,O-.24,l.trim,U-pt/2-.073,.62,V,{cast:!1})}G(U-pt/2-.1,U+pt/2+.1,C,T)}function se(U,C,T,E){const N=T-C,S=In-sn;g(s,N,S,pt,Z(E,N,S),(C+T)/2,sn+S/2,U,{cast:!1})}function ie(U,C,T,E){const N=T-C,S=In-sn;g(s,pt,S,N,Z(E,N,S),U,sn+S/2,(C+T)/2,{cast:!1})}function de(U,C,T,E=!1){const N=E?.24:.16;for(const S of[C-.05,T+.05])g(s,pt+.16,sn+.05,N,l.trim,U,(sn+.05)/2,S),g(s,pt+.25,.3,N+.1,l.trimDark,U,.15,S),g(s,pt+.24,.16,N+.08,l.trim,U,sn-.22,S);g(s,pt+.26,.2,T-C+.5,l.trim,U,sn+.09,(C+T)/2),g(s,pt+.34,.1,T-C+.72,l.trimDark,U,sn+.22,(C+T)/2)}function ne(U,C,T,E=!1){const N=E?.24:.16;for(const S of[C-.05,T+.05])g(s,N,sn+.05,pt+.16,l.trim,S,(sn+.05)/2,U),g(s,N+.1,.3,pt+.25,l.trimDark,S,.15,U),g(s,N+.08,.16,pt+.24,l.trim,S,sn-.22,U);g(s,T-C+.5,.2,pt+.26,l.trim,(C+T)/2,sn+.09,U),g(s,T-C+.72,.1,pt+.34,l.trimDark,(C+T)/2,sn+.22,U)}function Me(U,C,T,E,N=[]){N=[...N].sort((A,P)=>A.from-P.from);let S=C;for(const A of N)A.from>S+.03&&le(U,S,A.from,E),ie(U,A.from,A.to,E),de(U,A.from,A.to,A.grand),S=A.to;S<T-.03&&le(U,S,T,E)}function Se(U,C,T,E,N=[]){N=[...N].sort((A,P)=>A.from-P.from);let S=C;for(const A of N)A.from>S+.03&&q(U,S,A.from,E),se(U,A.from,A.to,E),ne(U,A.from,A.to,A.grand),S=A.to;S<T-.03&&q(U,S,T,E)}const we={red:h(Ir({seed:71,field:"#53181c",border:"#1c1115",accent:"#c9a25c",second:"#214a4a"}),{roughness:.97}),teal:h(Ir({seed:72,field:"#174340",border:"#171112",accent:"#c2a060",second:"#5e2025"}),{roughness:.97}),blue:h(Ir({seed:73,field:"#1a2a4d",border:"#141014",accent:"#c1a062",second:"#6a2424"}),{roughness:.97}),green:h(Ir({seed:74,field:"#243f32",border:"#1c1310",accent:"#c7a25f",second:"#5c2021"}),{roughness:.97}),runnerRed:new Ze({map:oc({seed:75,field:"#59171c"}),roughness:.97}),runnerGreen:new Ze({map:oc({seed:76,field:"#183a35"}),roughness:.97})},Fe=new Map;function Ge(U,C,T,E,N,S="red",A=0,P=.022,O=16777215){const W=S+O;if(!Fe.has(W)){const Y=we[S].clone();O!==16777215&&Y.color.setHex(O),Fe.set(W,Y)}const V=Fe.get(W);V.polygonOffset=!0,V.polygonOffsetFactor=-2,V.polygonOffsetUnits=-2;const X=k(U,E,N,V,C,P,T,{rx:-Math.PI/2,cast:!1,receive:!0});return X.rotation.z=A,X}function Ke(U,C,T,E,N,S,A={}){const P=C-U,O=E-T,W=(U+C)/2,V=(T+E)/2,X=d(N,P/S,O/S,{roughness:A.roughness??.78,color:A.tint??16777215,metalness:A.metalness??.04}),te=k(s,P,O,X,W,0,V,{rx:-Math.PI/2,cast:!1,receive:!0});let Y;if(A.ceiling==="glass")Y=new _n({map:f(t.glassRoof,1,1),color:10332880,fog:!0}),k(s,P,O,Y,W,In-.03,V,{rx:Math.PI/2,cast:!1,receive:!1});else{const j=d(e.plaster,P/2.4,O/2.4,{roughness:1,color:A.ceilTint??9210508});k(s,P,O,j,W,In,V,{rx:Math.PI/2,cast:!1,receive:!1})}return te}function Ye(U,C,T,E,N=1,S={}){return M(U,.075*N,.06*N,.025*N,l.brass,C,T+.012*N,E,{seg:12}),M(U,.022*N,.04*N,.05*N,l.brass,C,T+.045*N,E,{seg:10}),M(U,.032*N,.036*N,.27*N,l.wax,C,T+.19*N,E,{seg:10}),M(U,.004,.004,.03*N,l.black,C,T+.335*N,E,{seg:5,cast:!1}),p(U,C,T+.335*N+.115*N,E,N,S)}function ee(U,C,T,E,N,S,A,P=0,O={}){const W=new Qe;W.position.set(N,S,A),W.rotation.y=P,U.add(W);const V=O.frameMat||l.brassDark,X=O.depth||.08,te=O.fw||Math.max(.09,T*.085);g(W,T+te*2,E+te*2,X,l.woodDark,0,0,0,{cast:!1});const Y=new Ze({map:C,roughness:.72,emissive:16777215,emissiveMap:C,emissiveIntensity:O.glow??.12});return k(W,T,E,Y,0,0,X/2+.006,{cast:!1,receive:!1}),g(W,T+te*2+.04,te,X+.07,V,0,E/2+te/2,.02),g(W,T+te*2+.04,te,X+.07,V,0,-E/2-te/2,.02),g(W,te,E+.02,X+.07,V,-T/2-te/2,0,.02),g(W,te,E+.02,X+.07,V,T/2+te/2,0,.02),g(W,T+.05,.028,X+.09,l.brass,0,E/2+.014,.035,{cast:!1}),g(W,T+.05,.028,X+.09,l.brass,0,-E/2-.014,.035,{cast:!1}),O.nameplate&&g(W,T*.28,.06,.02,l.brass,0,-E/2-te-.09,.06,{cast:!1}),W}function _e(U,C,T,E,N,S,A,P,O={}){const W=new Qe;W.position.set(T,E,N),W.rotation.y=S,U.add(W);const V=new _n({map:C,transparent:!0,alphaTest:.08,toneMapped:!1,fog:!0,color:O.tint??13621482});if(k(W,A,P,V,0,0,0,{cast:!1,receive:!1}),g(W,A+.34,.12,.22,l.stoneDark,0,-P/2-.04,.06),g(W,A+.2,.08,.16,l.stone,0,-P/2-.13,.05),g(W,.12,P,.14,l.trimDark,-A/2-.02,0,.04),g(W,.12,P,.14,l.trimDark,A/2+.02,0,.04),O.curtainMat){for(const X of[-1,1]){const te=O.curtainW||.46,Y=X*(A/2+te*.42),j=new Qe;j.position.set(Y,.06,.14),W.add(j);for(let Re=0;Re<4;Re++){const Le=g(j,te/4+.035,P+.18,.08,O.curtainMat,-te/2+te*(Re+.5)/4,0,Re%2*.035-.02,{cast:!1});Le.rotation.y=X*.06*(Re-1.5)}g(j,te+.1,.24,.11,O.curtainMat,0,P/2+.16,0,{cast:!1}),g(j,te*.9,.07,.12,l.brass,-X*.06,-P*.12,.02,{cast:!1}),c.curtains.push({drape:j,base:j.rotation.x,phase:Math.random()*6,s:X})}M(W,.035,.035,A+1,l.brassDark,0,P/2+.22,.1,{rz:Math.PI/2,seg:8})}return W}function De(U,C,T,E,N=0,S=7315424,A=.18){const P=new _n({map:n.glow,color:S,transparent:!0,opacity:A,blending:Lt,depthWrite:!1,toneMapped:!1}),O=k(s,T,E,P,U,.04,C,{rx:-Math.PI/2,cast:!1,receive:!1});return O.rotation.z=N,O}function ze(U,C,T,E,N=3,S=.14){const A=_.mist.clone();A.opacity=S;const P=new Zt(A);return P.position.set(C,T,E),P.scale.set(N*1.8,N*.7,1),U.add(P),u.push({s:P,bx:C,bz:E,phase:Math.random()*10,amp:.4+Math.random()*.5,baseOpacity:S}),P}Se(-14,-16,-4,"library"),Se(-14,-4,4,"hall"),Se(-14,4,16,"gallery"),Me(-16,-14,-5,"library"),Me(-16,-5,4,"music"),Me(-16,4,14,"dining"),Me(16,-14,-5,"gallery"),Me(16,-5,4,"study"),Me(16,4,14,"conservatory"),Se(14,-16,-4,"dining"),Se(14,-4,4,"hall",[{from:-1.72,to:1.72,grand:!0}]),Se(14,4,16,"conservatory"),Se(-5,-16,-4,"library"),Se(-5,4,16,"gallery"),Se(4,-16,-4,"music"),Se(4,4,16,"study"),Me(-4,-14,14,"hall",[{from:-10.7,to:-8.3},{from:-1.8,to:.8,grand:!0},{from:7.8,to:10.2}]),Me(4,-14,14,"hall",[{from:-10.7,to:-8.3},{from:-1.8,to:.8,grand:!0},{from:7.8,to:10.2}]),Ke(-16,-4,-14,-5,e.woodFloorDark,2.4,{ceilTint:8028300}),Ke(4,16,-14,-5,e.marbleCheck,3.2,{metalness:.1,ceilTint:9077384}),Ke(-16,-4,-5,4,e.woodFloorWarm,2.5,{ceilTint:9207940}),Ke(4,16,-5,4,e.woodFloorGreen,2.4,{ceilTint:8225674}),Ke(-16,-4,4,14,e.woodFloorRed,2.5,{ceilTint:9141888}),Ke(4,16,4,14,e.tiles,2.6,{ceiling:"glass"}),Ke(-4,4,-14,14,e.marbleCheck,3.2,{metalness:.1,ceilTint:7565679});for(let U=-12.4;U<=12.5;U+=3.1)g(s,7.8,.26,.3,l.woodDark,0,In-.16,U,{cast:!1}),g(s,.24,.22,.24,l.trimDark,-3.55,In-.4,U,{cast:!1}),g(s,.24,.22,.24,l.trimDark,3.55,In-.4,U,{cast:!1});Ge(s,0,1.25,1.95,25,"runnerRed",0,.02);for(const U of[13.6,12,10.4,8.8,7.2,5.6,4,2.4,.8,-.8,-2.4,-4,-5.6,-7.2,-8.8,-10.4])M(s,.022,.022,2.02,l.brassDark,0,.03,U,{rz:Math.PI/2,seg:6,cast:!1});for(const U of[-3.76,3.76])for(const C of[-8.15,-1.6,.62,7.62,10.38])M(s,.19,.21,3.05,l.stone,U,1.74,C,{seg:12,cast:!1}),g(s,.46,.14,.46,l.trim,U,.22,C,{cast:!1}),g(s,.48,.12,.48,l.trim,U,3.2,C,{cast:!1}),g(s,.44,.28,.44,l.trimDark,U,3.38,C,{cast:!1});const Ae=new Qe;s.add(Ae);const nt=new Ze({color:5642525,roughness:.95});for(let U=0;U<8;U++){const C=(U+1)*.18,T=-11.72-U*.29;g(Ae,6.5,C,.3,U%2?l.trimDark:l.woodDark,0,C/2,T,{cast:!1}),g(Ae,6.6,.045,.34,l.trim,0,C+.01,T+.01,{cast:!1}),g(Ae,1.55,.03,.31,nt,0,C+.04,T+.015,{cast:!1})}g(Ae,6.6,.34,1.5,l.woodDark,0,1.44-.17,-13.25,{cast:!1}),g(Ae,1.55,.025,1.4,nt,0,1.45,-13.25,{cast:!1}),G(-3.4,3.4,-14,-11.42);for(const U of[-3.25,3.25]){g(Ae,.28,1.35,.28,l.trimDark,U,.675,-11.46),y(Ae,.19,l.trim,U,1.4,-11.46,{ws:12,hs:8});const C=Math.hypot(2.1,1.44),T=Math.atan2(1.44,2.1);g(Ae,.16,.12,C+.3,l.trim,U,1.15,-12.5,{rx:-T}),g(Ae,.12,.09,C+.2,l.trimDark,U,.68,-12.5,{rx:-T});for(let E=0;E<8;E++){const N=-11.68-E*.29,S=(E+1)*.18;M(Ae,.035,.045,.62,l.trimDark,U,S+.31,N,{seg:8})}g(Ae,.26,1.2,.26,l.trimDark,U,1.98,-13.95),y(Ae,.18,l.trim,U,2.66,-13.95,{ws:12,hs:8})}{const U=new _n({map:t.stained,transparent:!0,alphaTest:.05,toneMapped:!1,fog:!0,color:14673919});k(s,2.15,2.15,U,0,2.92,-13.79,{cast:!1,receive:!1,ry:0}),D(s,1.12,.09,l.stoneDark,0,2.92,-13.77,{cast:!1});const C=new _n({map:t.windows.gothicA,transparent:!0,alphaTest:.08,toneMapped:!1,fog:!0,color:12110079});for(const E of[-1.72,1.72])k(s,.84,1.95,C,E,2.98,-13.8,{cast:!1,receive:!1,ry:0}),g(s,.14,2.1,.16,l.stoneDark,E-.48,2.98,-13.76,{cast:!1}),g(s,.14,2.1,.16,l.stoneDark,E+.48,2.98,-13.76,{cast:!1});g(s,4.6,.16,.26,l.stoneDark,0,2.08,-13.74,{cast:!1});const T=B(8232680,26,11,2,0,2.9,-12.2);c.stainedLight=T}function Ie(U,C,T,E=1,N=!0,S=22,A=16757866){const P=new Qe;P.position.set(U,C,T),s.add(P);const O=E;for(let V=0;V<8;V++)D(P,.06*O,.018*O,l.brassDark,(V%2?.03:-.03)*O,V*.15*O+.3*O,0,{rx:Math.PI/2,ry:V%2?.6:-.6,rs:5,ts:10,cast:!1});D(P,.82*O,.055*O,l.brassDark,0,0,0,{rx:Math.PI/2,rs:8,ts:32}),D(P,.46*O,.04*O,l.brassDark,0,.38*O,0,{rx:Math.PI/2,rs:7,ts:24}),y(P,.13*O,l.brassDark,0,-.14*O,0);for(let V=0;V<8;V++){const X=V/8*Math.PI*2,te=Math.cos(X)*.82*O,Y=Math.sin(X)*.82*O;g(P,.03*O,.03*O,.42*O,l.brassDark,Math.cos(X)*.65*O,.05*O,Math.sin(X)*.65*O,{ry:-X,cast:!1}),M(P,.052*O,.07*O,.06*O,l.brassDark,te,.055*O,Y,{seg:8,cast:!1}),M(P,.035*O,.04*O,.24*O,l.wax,te,.19*O,Y,{seg:8,cast:!1}),N?p(P,te,.43*O,Y,.8*O,{halo:!1}):M(P,.004,.004,.045*O,l.black,te,.33*O,Y,{seg:5,cast:!1})}for(let V=0;V<16;V++){const X=V/16*Math.PI*2+.2,te=V%2?.72*O:.58*O;I(P,.035*O,.16*O,l.crystal,Math.cos(X)*te,-.1*O-V%3*.035*O,Math.sin(X)*te,{rx:Math.PI,seg:5,cast:!1})}let W=null;if(N){W=B(A,S,13*O,2,U,C-.2,T);const V=new Zt(_.glowWarm.clone());V.material.opacity=.2,V.scale.setScalar(2.6*O),V.position.set(U,C+.2,T),s.add(V),c.chandeliers.push({g:P,light:W,phase:Math.random()*10,baseI:S,halo:V,sway:!1})}else c.chandeliers.push({g:P,light:null,phase:Math.random()*10,baseI:0,sway:!0});return P}Ie(0,2.85,4.2,1,!0,34);const z=B(16757866,20,8,2,0,2.4,11);c.foyerLight=z;for(const U of[-1,1]){const C=U*3.42,T=11.95;g(s,.66,.06,1.3,l.wood,C,.9,T),g(s,.52,.82,1.14,l.woodDark,C,.45,T),w(C,T,.74,1.38);const E=C-U*.03,N=T-.28;M(s,.16,.11,.1,l.stoneDark,E,.98,N,{seg:12}),y(s,.24,l.stoneDark,E,1.26,N,{ws:14,hs:10,sy:1.25}),M(s,.17,.2,.16,l.stoneDark,E,1.52,N,{seg:12});for(let P=0;P<4;P++){const O=P*1.6+U;M(s,.012,.02,.75,l.bark,E+Math.cos(O)*.12,1.9,N+Math.sin(O)*.12,{rz:Math.cos(O)*.45,rx:Math.sin(O)*.45,seg:5})}const S=C-U*.02,A=T+.32;M(s,.07,.1,.05,l.brass,S,.95,A,{seg:10}),M(s,.022,.032,.36,l.brass,S,1.14,A,{seg:8});for(const P of[-.15,0,.15])P!==0&&g(s,.03,.03,Math.abs(P)*2,l.brass,S,1.27,A+P/2,{ry:0,cast:!1}),Ye(s,S,1.31,A+P,P===0?.9:.72,{halo:P===0})}function pe(U,C,T=0){const E=new Qe;E.position.set(U,0,C),E.rotation.y=T,s.add(E),g(E,.75,.5,.75,l.stoneDark,0,.25,0),g(E,.62,.08,.62,l.stone,0,.54,0);for(const N of[-1,1])M(E,.085,.075,.62,l.iron,N*.16,.88,0,{seg:8}),y(E,.112,l.iron,N*.16,1.2,.02,{sx:.95,sy:1.05,sz:.95}),g(E,.17,.1,.3,l.iron,N*.16,.61,.06);M(E,.27,.35,.34,l.iron,0,1.24,0,{seg:8}),y(E,.34,l.iron,0,1.62,0,{sx:.95,sy:1.06,sz:.68}),g(E,.12,.18,.03,l.brassDark,0,1.68,.235,{cast:!1});for(const N of[-1,1])y(E,.21,l.iron,N*.38,1.82,0,{sy:.76,sx:1.05}),M(E,.085,.07,.56,l.iron,N*.44,1.48,.02,{rz:N*.1,seg:8}),y(E,.09,l.iron,N*.48,1.16,.06);M(E,.14,.2,.18,l.iron,0,2.02,0,{seg:10}),M(E,.17,.18,.32,l.iron,0,2.24,0,{seg:12}),y(E,.18,l.iron,0,2.42,0,{sy:.75}),g(E,.26,.035,.05,l.black,0,2.25,.16,{cast:!1}),g(E,.035,.2,.06,l.black,0,2.27,.17,{cast:!1});for(let N=0;N<4;N++)I(E,.045,.22,l.brassDark,0,2.52-N*.02,-.16+N*.09,{rx:-.5,seg:5,cast:!1});M(E,.022,.026,2.6,l.woodDark,.53,1.55,.06,{seg:7}),g(E,.04,.5,.26,l.iron,.53,2.72,.2,{cast:!1}),g(E,.04,.16,.42,l.iron,.53,2.95,.1,{cast:!1}),I(E,.05,.2,l.iron,.53,3.1,0,{seg:6,cast:!1}),w(U,C,.82,.82)}pe(-2.95,6.55,.35),pe(2.95,6.55,-.35);{const U=new Qe;U.position.set(-3.46,0,5),U.rotation.y=Math.PI/2,s.add(U),g(U,.82,.5,.52,l.woodDark,0,.25,0),g(U,.72,1.7,.44,l.woodDark,0,1.35,0),g(U,.86,.16,.54,l.trim,0,2.28,0),g(U,.82,.72,.48,l.trimDark,0,2.66,0),g(U,.96,.16,.58,l.trim,0,3.08,0),I(U,.58,.38,l.woodDark,0,3.36,0,{seg:4,rx:0,ry:Math.PI/4,cast:!1}),y(U,.07,l.brass,0,3.6,0);const C=new Ze({map:t.clock,roughness:.6,emissive:16777215,emissiveMap:t.clock,emissiveIntensity:.12});M(U,.3,.3,.03,l.brass,0,2.7,.25,{rx:Math.PI/2,seg:28,cast:!1});const T=new ct(new Vo(.27,32),C);T.position.set(0,2.7,.272),U.add(T),g(U,.42,.92,.02,l.black,0,1.35,.225,{cast:!1});const E=new Qe;E.position.set(0,1.76,.24),U.add(E),g(E,.025,.72,.015,l.brass,0,-.36,0,{cast:!1}),M(E,.09,.09,.025,l.brass,0,-.76,0,{rx:Math.PI/2,seg:18,cast:!1}),c.pendulum=E,w(-3.46,5,.62,.92)}ee(s,t.portraits.lord,1.15,1.45,-3.78,2.72,-5.35,Math.PI/2,{nameplate:!0}),ee(s,t.landscapes[0],1.55,1.15,-3.78,2.7,3.15,Math.PI/2),ee(s,t.portraits.widow,1.2,1.5,-3.78,2.72,11.9,Math.PI/2,{nameplate:!0}),ee(s,t.portraits.lady,1.15,1.45,3.78,2.72,-5.3,-Math.PI/2,{nameplate:!0}),ee(s,t.landscapes[1],1.55,1.15,3.78,2.7,3.35,-Math.PI/2),ee(s,t.portraits.major,1.2,1.5,3.78,2.72,11.9,-Math.PI/2,{nameplate:!0});for(const U of[-3.74,3.74])for(const C of[-2.3,6.9]){const T=new Qe;T.position.set(U,2.5,C),T.rotation.y=U<0?Math.PI/2:-Math.PI/2,s.add(T),g(T,.16,.34,.05,l.brassDark,0,0,0),g(T,.1,.05,.26,l.brassDark,0,-.05,.13,{rx:.3,cast:!1}),Ye(T,0,.14,.22,.72,{halo:!0})}const re=(()=>{const U=new Qe;s.add(U);const C=1.68,T=3.04,E=(j,Re)=>{const Le=new Qe;Le.position.set(j,0,13.94),U.add(Le);const ot=new Qe;Le.add(ot);const wt=h(e.woodRed,{color:9402982,roughness:.62});g(ot,C,T,.13,wt,Re*C/2,T/2,0);for(const Pt of[.075,-.075]){for(const[$t,Vt]of[[.78,1.08],[2.08,1.42]])g(ot,C-.4,Vt,.045,l.trimDark,Re*C/2,$t,Pt),g(ot,C-.56,Vt-.16,.03,l.trim,Re*C/2,$t,Pt+Math.sign(Pt)*.02);for(const $t of[.62,2.42]){g(ot,C*.72,.11,.035,l.iron,Re*(.25+C*.3),$t,Pt+Math.sign(Pt)*.04,{cast:!1});for(let Vt=0;Vt<5;Vt++)y(ot,.03,l.iron,Re*(.12+Vt*.26),$t,Pt+Math.sign(Pt)*.07,{ws:6,hs:5,cast:!1})}D(ot,.1,.022,l.brass,Re*(C-.24),1.56,Pt+Math.sign(Pt)*.05,{cast:!1,rs:6,ts:18}),y(ot,.055,l.brassDark,Re*(C-.24),1.68,Pt+Math.sign(Pt)*.05,{ws:8,hs:6,cast:!1})}const Qt=new Qe;return Qt.position.set(Re*C/2,1.52,-.1),ot.add(Qt),g(Qt,.42,.42,.03,l.brassDark,0,0,0,{rz:Math.PI/4,cast:!1}),I(Qt,.12,.26,l.brass,0,0,-.035,{rx:Math.PI,seg:3,cast:!1}),Le},N=E(-1.7,1),S=E(1.7,-1),A=[];for(let j=0;j<6;j++){const Re=-1.45+j*.58,Le=new Qe;Le.position.set(Re,3.6,13.78),Le.rotation.y=Math.PI,U.add(Le);const ot=D(Le,.145,.035,l.brassDark,0,0,0,{rs:6,ts:20,cast:!1}),wt=new Ze({color:2759964,roughness:.3,metalness:.3,emissive:0,emissiveIntensity:0}),Qt=M(Le,.1,.1,.05,wt,0,0,0,{rx:Math.PI/2,seg:6,cast:!1});for(let Pt=0;Pt<6;Pt++){const $t=Pt/6*Math.PI*2;I(Le,.028,.1,l.brass,Math.cos($t)*.2,Math.sin($t)*.2,0,{rz:$t-Math.PI/2,seg:4,cast:!1})}A.push({gem:Qt,gemMat:wt,ring:ot})}const P=new _n({map:n.sigil,transparent:!0,opacity:.55,blending:Lt,depthWrite:!1,toneMapped:!1}),O=new ct(new Ai(.62,.62),P);O.position.set(0,3.22,13.79),O.rotation.y=Math.PI,U.add(O);const W=new _n({map:n.dawn,color:12768498,toneMapped:!1,fog:!1});k(s,4.4,4.2,W,0,2,15.55,{cast:!1,receive:!1,ry:Math.PI});const V=d(e.marbleCream,3,1,{roughness:.6});k(s,4.4,2.2,V,0,0,14.9,{rx:-Math.PI/2,cast:!1});const X=B(13623551,0,9,2,0,2.2,14.75),te=new Zt(_.glowBlue.clone());te.material.opacity=.16,te.scale.set(3.8,2.2,1),te.position.set(0,1.35,14.9),s.add(te),G(-1.75,1.75,13.72,14.16);const Y=r[r.length-1];return{group:U,left:N,right:S,sigils:A,crest:O,sigilMat:P,frontCollider:Y,dawnLight:X,mist:te,open:0,targetOpen:0,removed:!1,setSeal(j){for(let Re=0;Re<6;Re++){const Le=Re<j;A[Re].gemMat.color.setHex(Le?16764794:2759964),A[Re].gemMat.emissive.setHex(Le?16751150:0),A[Re].gemMat.emissiveIntensity=Le?2.6:0}},unlock(){this.targetOpen=1,this.sigilMat.opacity=.25}}})();re.setSeal(0);for(const U of[-1.94,1.94])M(s,.17,.2,3.45,l.stone,U,1.78,13.72,{seg:12,cast:!1}),g(s,.48,.2,.48,l.trim,U,.12,13.72,{cast:!1}),g(s,.52,.16,.52,l.trim,U,3.5,13.72,{cast:!1});g(s,4.4,.26,.55,l.trim,0,3.7,13.7,{cast:!1}),g(s,4.9,.16,.7,l.trimDark,0,3.86,13.69,{cast:!1}),I(s,.34,.5,l.trimDark,0,4.1,13.72,{seg:4,ry:Math.PI/4,cast:!1});const he={a:Ia({seed:181}),b:Ia({seed:182,palette:["#6e2a1d","#253f3e","#4a2a4f","#8a6b32","#3d2b1a","#7a2f33","#2c3e55"]}),c:Ia({seed:183,palette:["#2f4235","#55241f","#2b3550","#7b5d2e","#42304f","#876b45","#26201a"]})},fe=[he.a,he.b,he.c];function be(U,C,T,E,N=0){const S=Math.abs(Math.cos(N)),A=Math.abs(Math.sin(N)),P=(T*S+E*A)/2,O=(T*A+E*S)/2;G(U-P,U+P,C-O,C+O)}function ve(U,C,T,E,N,S=5,A={}){const P=new Qe;P.position.set(U,0,C),P.rotation.y=N,s.add(P);const O=A.depth||.42,W=A.mat||l.woodDark;g(P,T,.14,O,W,0,.07,0),g(P,T+.06,.14,O+.06,l.trim,0,E-.07,0),g(P,.13,E,O,W,-T/2+.065,E/2,0),g(P,.13,E,O,W,T/2-.065,E/2,0),g(P,T-.22,.12,O,W,0,E-.16,0,{cast:!1}),g(P,T-.25,E-.24,.05,l.woodDark,0,E/2,-O/2+.05,{cast:!1}),g(P,T+.12,.08,O+.12,l.trimDark,0,E+.02,0,{cast:!1});const V=E-.2,X=.16,te=(V-X)/S;for(let Y=0;Y<S;Y++){const j=X+Y*te;g(P,T-.22,.055,O,W,0,j-.028,0,{cast:!1});const Re=te-.15,Le=A.bookTex||fe[(Y+(A.variant||0))%fe.length],ot=f(Le,Math.max(1,T/1.75),1);ot.offset.x=(Y*.37+(A.variant||0)*.21)%1;const wt=new Ze({map:ot,roughness:.86,emissive:16777215,emissiveMap:ot,emissiveIntensity:.09,color:A.tint??14207154});k(P,T-.24,Re,wt,0,j+Re/2+.005,O/2-.055,{cast:!1})}if(A.clutter){const Y=Po({seed:171+(A.variant||0),color:["#4f1a1d","#1d3a35","#2a3554","#5c4320"][(A.variant||0)%4]}),j=new Ze({map:Y,roughness:.84});g(P,.06,.28,.22,j,T*.3,.38,O/2+.03,{rz:.18,cast:!1})}return A.collide!==!1&&be(U,C,T+.08,O+.08,N),P}function Pe(U,C,T,E={}){const N=new Qe;N.position.set(U,0,C),N.rotation.y=T,s.add(N);const S=E.w||2.4,A=E.brick||l.brick,P=E.lit!==!1;g(N,S,3.1,.5,A,0,1.55,0,{cast:!1}),g(N,S+.16,.22,.6,l.trimDark,0,1.56,.04),g(N,S+.36,.13,.78,l.trim,0,1.74,.08),g(N,S+.26,.14,.64,l.trimDark,0,3.14,.02,{cast:!1});for(const j of[-1,1])g(N,.34,1.52,.64,l.stoneDark,j*(S/2-.42),.76,.04),g(N,.4,.16,.7,l.stone,j*(S/2-.42),.08,.04),g(N,.38,.14,.68,l.stone,j*(S/2-.42),1.46,.04);g(N,1.28,1.14,.1,l.black,0,.72,.24,{cast:!1});const O=new ct(new rn(.64,.64,.1,20,1,!1,0,Math.PI),l.black);O.rotation.x=Math.PI/2,O.rotation.z=Math.PI,O.position.set(0,1.29,.24),N.add(O);for(const j of[-.15,.15])g(N,.2,.15,.6,l.iron,j*.45,.25,.44,{cast:!1});g(N,.95,.05,.05,l.iron,0,.22,.62,{cast:!1});for(let j=0;j<4;j++){const Re=-.3+j*.2,Le=j%2?.45:-.4;M(N,.075,.085,.72,j%2?l.bark:l.woodDark,Re,.3+j%2*.06,.46,{rx:Math.PI/2,rz:Le*.25,seg:7})}y(N,.38,new Ze({color:3814962,roughness:1}),0,.2,.46,{sy:.22,sx:1.25});const W=new _n({map:n.glow,color:16738850,transparent:!0,opacity:P?.5:.08,blending:Lt,depthWrite:!1,toneMapped:!1});k(N,1.2,.8,W,0,.5,.27,{cast:!1,receive:!1}),g(N,S+.5,.11,.85,l.stoneDark,0,.055,.56),g(N,S+.3,.04,.7,l.stone,0,.125,.52,{cast:!1});let V=null;const X={g:N,flames:[],glowMat:W,light:V,base:0};if(P){for(const[j,Re,Le,ot]of[[-.32,.43,.46,1.25],[0,.5,.5,1.65],[.3,.42,.46,1.15],[-.1,.36,.55,.85],[.17,.38,.55,.8]])p(N,j,Re,Le,ot,{halo:!1}),X.flames.push(o[o.length-1]);for(let j=0;j<7;j++){const Re=_.ember.clone(),Le=new Zt(Re);Le.position.set((Math.random()-.5)*.8,.3+Math.random()*.2,.56),Le.scale.setScalar(.07+Math.random()*.08),N.add(Le),X.flames.push({sprite:Le,ember:!0,bx:Le.position.x,by:Le.position.y,bz:Le.position.z,phase:Math.random()*10,speed:.5+Math.random()*.8,scale:1})}V=B(16742956,E.intensity||22,E.distance||8,2,0,.72,.95,{parent:N}),X.light=V,X.base=E.intensity||22}a.push(X),E.mantel!==!1&&(Ye(N,-S/2+.3,1.805,.16,.8),Ye(N,S/2-.3,1.805,.16,.8),g(N,.34,.42,.2,l.woodDark,0,2,.1),y(N,.14,l.brassDark,0,2.26,.1));const te=U+Math.sin(T)*.3,Y=C+Math.cos(T)*.3;return be(te,Y,S+.2,1.25,T),X}function Je(U,C,T,E,N=0,S=1,A=l.paper){const P=new Qe;P.position.set(C,T,E),P.rotation.y=N,U.add(P);for(const O of[-1,1]){g(P,.24*S,.025*S,.34*S,A,O*.125*S,.02*S,0,{rz:O*-.08,cast:!1}),g(P,.26*S,.018*S,.38*S,l.leather,O*.13*S,.004,0,{cast:!1});for(let W=0;W<4;W++)g(P,.15*S,.004,.012,l.woodDark,O*.12*S,.037*S,(-.1+W*.055)*S,{rz:O*-.08,cast:!1})}return P}function ye(U,C,T,E,N=3,S=1,A=1){const P=["#4f1a1d","#1d3a35","#2c3652","#5c4320","#41264a"];let O=T;for(let W=0;W<N;W++){const V=(.07+W%2*.02)*A,X=(.42-W*.03)*A,te=.56*A,Y=new Ze({map:Po({seed:S+W,color:P[(S+W)%P.length],title:!1}),roughness:.82});g(U,X,V,te,Y,C+(W%2?.035:-.02)*A,O+V/2,E+(W%2?.025:-.015)*A,{ry:W%2?.2:-.12}),O+=V+.002}return O}function F(U,C,T,E,N=l.velvetGreen){const S=new Qe;S.position.set(C,0,T),S.rotation.y=E,U.add(S);for(const A of[-.36,.36])for(const P of[-.34,.34])g(S,.09,.22,.09,l.woodDark,A,.11,P);g(S,.86,.22,.84,N,0,.33,0),g(S,.86,.15,.72,N,0,.49,.03);for(const A of[-1,1])g(S,.16,.44,.86,N,A*.43,.56,0),y(S,.11,N,A*.43,.79,.36,{sx:.72,sy:.72,sz:1}),g(S,.15,.84,.2,l.woodDark,A*.42,.72,-.4);g(S,.86,1.05,.16,N,0,.95,-.4,{rx:-.08});for(const A of[-.24,0,.24])for(const P of[.68,.96,1.24])y(S,.035,l.brassDark,A,P,-.3,{ws:6,hs:5,cast:!1});return g(S,.96,.12,.2,l.woodDark,0,1.46,-.43,{rx:-.08}),be(C,T,1.02,1.02,E),S}const x=[],$=[];(function(){Ge(s,-9.9,-9.1,5.2,3.7,"green",0,.026);for(let E=0;E<4;E++)ve(-14.35+E*2.52,-13.56,2.38,3.48,0,5,{variant:E,clutter:E===1});ve(-15.5,-12.25,2.4,3.45,Math.PI/2,5,{variant:2,clutter:!0}),ve(-15.5,-6.15,2.4,3.45,Math.PI/2,5,{variant:1}),ve(-6.25,-5.46,2.5,3.45,Math.PI,5,{variant:0}),ve(-9.1,-5.46,2.5,3.45,Math.PI,5,{variant:2,clutter:!0}),Pe(-15.72,-9.25,Math.PI/2,{w:2.3,intensity:20,distance:7.5}),_e(s,t.windows.gothicA,-12.7,2.62,-5.215,Math.PI,1.42,2.62,{curtainMat:l.velvetGreen,curtainW:.46,tint:11451888}),B(7312093,16,8,2,-12.7,2.7,-6.6),De(-12.7,-6.7,4.2,2.5,.1,6195928,.17);const C=-10.55,T=-9.35;g(s,2.5,.08,1.28,l.wood,C,.86,T),g(s,2.3,.1,1.08,l.woodDark,C,.77,T);for(const E of[-1,1])for(const N of[-1,1])g(s,.14,.74,.14,l.woodDark,C+E*1.08,.37,T+N*.52),g(s,.19,.1,.19,l.trim,C+E*1.08,.05,T+N*.52);G(C-1.32,C+1.32,T-.72,T+.64),Je(s,C-.42,.905,T-.05,.22,1.15),ye(s,C-.92,.905,T-.3,3,11),ye(s,C+.76,.905,T-.32,2,14),Ye(s,C+.96,.905,T+.26,1,{halo:!0}),M(s,.055,.07,.09,l.black,C+.25,.95,T-.28,{seg:10}),M(s,.008,.015,.34,l.ivory,C+.32,1.14,T-.32,{rz:-.38,rx:.2,seg:5}),M(s,.12,.16,.04,l.brassDark,C-.88,.92,T+.3,{seg:10}),M(s,.018,.026,.42,l.brass,C-.88,1.14,T+.3,{seg:8}),I(s,.22,.22,l.velvetGreen,C-.88,1.38,T+.3,{seg:12,open:!0}),y(s,.05,l.wax,C-.88,1.28,T+.3,{ws:8,hs:6}),F(s,-12.25,-8.05,Math.PI-.22,l.velvetGreen),F(s,-13.55,-9.4,-Math.PI/2,l.velvetGreen);{const E=new Qe;E.position.set(-10.05,0,-13.14),E.rotation.x=-.17,s.add(E);for(const N of[-.26,.26])g(E,.06,3.35,.07,l.woodPale,N,1.68,0);for(let N=0;N<10;N++)g(E,.56,.045,.06,l.woodPale,0,.3+N*.3,0);for(const N of[-.26,.26])M(E,.07,.07,.05,l.brassDark,N,.07,.02,{rx:Math.PI/2,seg:10})}{const E=new Qe;E.position.set(-5,0,-10.2),s.add(E),g(E,.5,.06,.5,l.wood,0,.8,0),M(E,.055,.07,.74,l.woodDark,0,.4,0,{seg:10}),g(E,.5,.08,.5,l.woodDark,0,.06,0),M(E,.05,.08,.06,l.brassDark,0,.86,0,{seg:10});const N=new Ze({map:t.globe,roughness:.55,metalness:.1});y(E,.2,N,0,1.08,0,{ws:18,hs:12,ry:.6}),D(E,.22,.016,l.brass,0,1.08,0,{rz:.3,rs:6,ts:20}),w(-5,-10.2,.6,.6)}$.push({id:"librarian",home:new H(-7.1,0,-9.1),room:"library",speed:1.42,color:8238808}),x.push({id:"match-library",room:"THE LIBRARY",pos:new H(C+.25,.955,T+.42),truePos:!0})})(),(function(){Ge(s,7.3,-9.55,1.9,5.7,"runnerRed",Math.PI/2,.024),Ge(s,11.4,-7.5,3.4,1.8,"red",0,.024),ee(s,t.portraits.countess,3,2.36,10,2.78,-13.79,0,{fw:.22,depth:.12,frameMat:l.brassDark,nameplate:!0,glow:.16});for(const V of[8.9,11.1])M(s,.05,.07,.18,l.brassDark,V,4.02,-13.3,{rx:.8,seg:8,cast:!1}),g(s,.32,.06,.12,l.brassDark,V,3.98,-13.15,{rx:.35,cast:!1});[[8.5,t.portraits.lady,1.12,1.45],[11,t.portraits.major,1.25,1.6],[13.5,t.portraits.widow,1.12,1.45]].forEach(([V,X,te,Y],j)=>ee(s,X,te,Y,15.79,2.68,V,-Math.PI/2,{nameplate:j!==1,glow:.14})),ee(s,t.portraits.lord,1.1,1.42,4.21,2.65,-12.25,Math.PI/2,{nameplate:!0}),ee(s,t.landscapes[0],1.3,1,4.21,2.68,-6.65,Math.PI/2),ee(s,t.portraits.child,1.1,1.4,6.6,2.65,-5.22,Math.PI,{nameplate:!0}),ee(s,t.landscapes[2],1.8,1.3,11.4,2.68,-5.22,Math.PI),ee(s,t.portraits.lady,1.05,1.38,14.2,2.65,-5.22,Math.PI),_e(s,t.windows.tallB,15.79,2.64,6.4,-Math.PI/2,1.35,2.55,{curtainMat:l.velvetRed,curtainW:.46,tint:11123691});function T(V,X){M(s,.035,.05,.92,l.brass,V,.46,X,{seg:10}),M(s,.14,.16,.05,l.brassDark,V,.025,X,{seg:12}),y(s,.075,l.brass,V,.96,X,{ws:10,hs:8})}[[9.8,-8],[12.8,-8],[9.8,-10.8],[12.8,-10.8]].forEach(([V,X])=>T(V,X));const N=new Ze({color:7016984,roughness:.95});function S(V,X,te,Y){const j=Math.hypot(te-V,Y-X);return g(s,j,.06,.06,N,(V+te)/2,.78,(X+Y)/2,{ry:-Math.atan2(Y-X,te-V),cast:!1})}S(9.8,-10.8,9.8,-8),S(12.8,-10.8,12.8,-8),S(9.8,-8,12.8,-8);const A=11.35,P=-9.4;g(s,.82,.16,.82,l.marbleDark,A,.08,P),g(s,.68,.78,.68,l.marble,A,.55,P),g(s,.78,.1,.78,l.marble,A,.99,P),g(s,.86,.08,.86,l.marbleDark,A,1.085,P),g(s,.56,.075,.56,l.velvetRed,A,1.16,P);for(const[V,X]of[[-1,-1],[1,-1],[-1,1],[1,1]])y(s,.038,l.brass,A+V*.25,1.2,P+X*.25,{ws:6,hs:5,cast:!1});w(A,P,.92,.92);function O(V,X,te,Y=l.marble){const j=new Qe;j.position.set(V,0,X),j.rotation.y=te,s.add(j),g(j,.62,.14,.62,l.marbleDark,0,.07,0),g(j,.46,.86,.46,l.marble,0,.57,0),g(j,.56,.1,.56,l.marbleDark,0,1.05,0),y(j,.32,Y,0,1.45,0,{sx:1.05,sy:.42,sz:.72}),g(j,.26,.24,.22,Y,0,1.63,0),y(j,.22,Y,0,1.92,.01,{sx:.9,sy:1.12,sz:.96}),y(j,.235,Y,0,2.02,-.035,{sx:.95,sy:.82,sz:.98}),I(j,.045,.13,Y,0,1.9,.215,{rx:Math.PI/2,seg:5,cast:!1}),y(j,.035,l.stoneDark,-.08,1.95,.185,{ws:6,hs:5,cast:!1}),y(j,.035,l.stoneDark,.08,1.95,.185,{ws:6,hs:5,cast:!1}),be(V,X,.66,.66,te)}O(6.2,-12.5,.3,l.marble),O(13.75,-12.35,-.25,l.stone),O(14.9,-7.1,-.6,l.marble),pe(7.55,-12.95,.18),pe(12.45,-12.95,-.18);function W(V,X,te){const Y=new Qe;Y.position.set(V,0,X),Y.rotation.y=te,s.add(Y);for(const j of[-.85,.85])for(const Re of[-.26,.26])g(Y,.1,.24,.1,l.woodDark,j,.12,Re);g(Y,2,.2,.72,l.velvetRed,0,.38,0),g(Y,2,.7,.16,l.velvetRed,0,.76,-.32,{rx:-.06});for(const j of[-1,1])g(Y,.16,.42,.74,l.velvetRed,j*.97,.58,0);for(const j of[-.55,0,.55])y(Y,.035,l.brassDark,j,.86,-.22,{ws:6,hs:5,cast:!1});g(Y,2.08,.12,.14,l.woodDark,0,1.1,-.34),be(V,X,2.16,.8,te)}W(8.9,-5.85,Math.PI),Ie(10.25,3.05,-9.25,.86,!0,24,16758646),$.push({id:"countess",home:new H(8.6,0,-11.2),room:"gallery",speed:1.5,color:9349088}),x.push({id:"match-gallery",room:"THE PORTRAIT GALLERY",pos:new H(A,1.235,P)})})();function ce(U,C,T,E,N=2.45,S=l.velvetRed){const A=new Qe;A.position.set(C,0,T),A.rotation.y=E,U.add(A);for(const P of[-N/2+.14,N/2-.14])for(const O of[-.26,.26])g(A,.11,.24,.11,l.woodDark,P,.12,O);g(A,N,.22,.78,S,0,.38,0);for(let P=-1;P<=1;P++)g(A,N/3-.05,.13,.66,S,P*N/3,.54,.04);g(A,N,.82,.18,S,0,.84,-.34,{rx:-.08});for(let P=0;P<3;P++)g(A,N/3-.08,.62,.1,S,(P-1)*N/3,.86,-.23,{rx:-.08});for(const P of[-1,1])M(A,.18,.18,.88,S,P*(N/2+.02),.63,.02,{rx:Math.PI/2,seg:12}),g(A,.12,.5,.72,S,P*(N/2-.02),.58,0);g(A,N+.12,.12,.14,l.woodDark,0,1.25,-.4);for(let P=0;P<12;P++)y(A,.022,l.brass,-N/2+.12+P*(N-.24)/11,.3,.4,{ws:5,hs:4,cast:!1});return be(C,T,N+.3,.95,E),A}function me(U,C,T,E,N=.4,S=.5){const A=_.glowWarm.clone();A.color.setHex(E),A.opacity=S;const P=new Zt(A);return P.position.set(U,C,T),P.scale.setScalar(N),s.add(P),P}(function(){Ge(s,-10.3,-.65,6.3,4.5,"red",.18,.026),_e(s,t.windows.gothicB,-15.79,2.62,-.35,Math.PI/2,2.72,3.06,{curtainMat:l.velvetRed,curtainW:.62,tint:11188718}),B(7311576,21,9,2,-14.2,2.8,-.35),De(-13.5,-.55,5.4,3.3,.15,6393050,.19);const C=new Qe;C.position.set(-10.4,0,-.85),C.rotation.y=.36,s.add(C);const T=new Zc;T.moveTo(-1.3,-1.12),T.lineTo(-1.3,.92),T.lineTo(.64,.92),T.lineTo(.64,.54),T.bezierCurveTo(1.25,.46,1.48,-.12,1.08,-.55),T.bezierCurveTo(.86,-.9,.42,-1.2,-.05,-1.2),T.quadraticCurveTo(-.65,-1.2,-1.3,-1.12);const E=new Yo(T,{depth:.27,bevelEnabled:!1,curveSegments:16}),N=new ct(E,l.blackLacquer);N.rotation.x=Math.PI/2,N.position.y=.99,N.castShadow=!0,N.receiveShadow=!0,C.add(N);const S=new Qe;S.position.set(-1.3,1.02,0),S.rotation.z=.52,C.add(S);const A=new ct(E,l.blackLacquer);A.rotation.x=Math.PI/2,A.position.set(1.3,.08,0),A.castShadow=!0,S.add(A),g(S,2.45,.025,.08,l.brassDark,1.25,.055,.95,{cast:!1}),M(C,.025,.03,1.35,l.blackLacquer,.95,1.62,-.35,{rz:-.45,seg:8});for(const[Y,j]of[[-1.05,-.8],[.95,-.45],[-1.05,.72]])M(C,.085,.05,.7,l.blackLacquer,Y,.36,j,{seg:10}),M(C,.12,.08,.08,l.blackLacquer,Y,.7,j,{seg:10}),y(C,.07,l.brassDark,Y,.07,j);g(C,.46,.05,.06,l.blackLacquer,0,.46,.52);for(const Y of[-.14,0,.14])g(C,.06,.03,.22,l.brass,Y,.2,.72,{rx:.18,cast:!1}),g(C,.02,.48,.02,l.brassDark,Y,.46,.52,{cast:!1});g(C,1.72,.16,.4,l.blackLacquer,-.34,.9,1.08),g(C,1.62,.035,.28,l.ivory,-.34,.985,1.11,{cast:!1});for(let Y=0;Y<22;Y++)[2,6,9,13,16,20].includes(Y%7)||Y%7===2||Y%7===6||g(C,.036,.035,.16,l.black,-1.1+Y*.0705,1.013,1.045,{cast:!1});g(C,1.68,.28,.06,l.blackLacquer,-.34,1.12,.9,{rx:.22}),g(C,.94,.4,.035,l.blackLacquer,-.3,1.3,.77,{rx:-.24});const P=new Ze({map:t.sheetMusic,roughness:.9,emissive:16777215,emissiveMap:t.sheetMusic,emissiveIntensity:.12});k(C,.72,.34,P,-.36,1.305,.792,{rx:-.24,ry:Math.PI,cast:!1,receive:!1}),k(C,.72,.34,P,-.19,1.305,.792,{rx:-.24,ry:Math.PI,cast:!1,receive:!1}),g(C,1.74,.045,.045,l.brassDark,-.34,.985,1.295,{cast:!1});const O=new Qe;O.position.set(-.25,0,1.62),C.add(O);for(const Y of[-.48,.48])for(const j of[-.16,.16])g(O,.07,.46,.07,l.blackLacquer,Y,.23,j);g(O,1.08,.12,.44,l.blackLacquer,0,.48,0),g(O,.98,.08,.38,l.leather,0,.57,0),C.updateMatrixWorld(!0);const W=new H(.7,1.025,1.22).applyMatrix4(C.matrixWorld);be(-10.47,-.82,2.9,2.55,.36);const V=new H(-.25,0,1.62).applyMatrix4(C.matrixWorld);be(V.x,V.z,1.24,.72,.36),ce(s,-12.1,3.1,Math.PI,2.5,l.velvetGold),ee(s,t.portraits.lady,1.25,1.58,-12.1,2.72,3.77,Math.PI,{nameplate:!0});const X=-7.3,te=3.45;g(s,2,.07,.55,l.wood,X,.86,te),g(s,1.86,.12,.42,l.woodDark,X,.76,te);for(const Y of[-.86,.86])for(const j of[-.19,.19])g(s,.09,.78,.09,l.woodDark,X+Y,.39,te+j);w(X,te,2.1,.66),ee(s,t.portraits.major,1.15,1.45,X,2.74,3.77,Math.PI,{nameplate:!0});{const Y=new Qe;Y.position.set(X-.35,.895,te-.03),s.add(Y),g(Y,.56,.22,.56,l.woodRed,0,.11,0),g(Y,.52,.05,.52,l.trim,0,.235,0),M(Y,.21,.21,.03,l.black,0,.275,0,{seg:24}),M(Y,.18,.18,.012,l.brassDark,0,.292,0,{seg:24,cast:!1}),M(Y,.018,.018,.2,l.brass,.35,.14,0,{rz:Math.PI/2,seg:6}),g(Y,.05,.16,.05,l.woodDark,.43,.14,.07);const j=new Ze({color:11700802,roughness:.32,metalness:.88,side:vn}),Re=[new Te(.035,0),new Te(.055,.08),new Te(.09,.18),new Te(.15,.3),new Te(.24,.43),new Te(.36,.56),new Te(.46,.65)],Le=new ct(new ns(Re,28),j);Le.position.set(-.06,.38,-.02),Le.rotation.x=Math.PI/2-.55,Le.rotation.z=-.12,Le.castShadow=!0,Y.add(Le),M(Y,.025,.03,.2,l.brassDark,.05,.36,-.02,{rz:-.6,seg:8})}Ye(s,X+.62,.9,te-.04,.95,{halo:!0}),ye(s,X+.1,.9,te+.12,2,21,.9);for(const[Y,j,Re]of[[-8.35,.15,-.9],[-12.3,1.15,1]]){const Le=new Qe;Le.position.set(Y,0,j),Le.rotation.y=Re,s.add(Le),M(Le,.025,.03,1.25,l.iron,0,.63,0,{seg:7});for(let ot=0;ot<3;ot++){const wt=ot/3*Math.PI*2;g(Le,.04,.04,.38,l.iron,Math.cos(wt)*.14,.1,Math.sin(wt)*.14,{ry:-wt,rx:.5,cast:!1})}g(Le,.62,.44,.035,l.woodDark,0,1.38,0,{rx:-.42}),k(Le,.5,.34,P,0,1.4,.028,{rx:-.42,ry:Math.PI,cast:!1,receive:!1})}$.push({id:"pianist",home:new H(-6.85,0,-1.7),room:"music",speed:1.46,color:11701206}),x.push({id:"match-music",room:"THE MUSIC ROOM",pos:W})})(),(function(){Ge(s,10.65,-.25,5.4,3.9,"blue",-.06,.026),Pe(8.55,-4.72,0,{w:2.3,intensity:24,distance:8.5}),De(8.55,-2.7,4.2,2.6,0,16747066,.075),ve(15.5,-3.45,2.35,3.5,-Math.PI/2,5,{variant:1,clutter:!0}),ve(15.5,-.85,2.35,3.5,-Math.PI/2,5,{variant:0}),ve(15.5,1.75,2.35,3.5,-Math.PI/2,5,{variant:2,clutter:!0}),ve(4.52,2.5,2.15,3.45,Math.PI/2,5,{variant:1});const C=new Qe;C.position.set(10.75,0,-.35),C.rotation.y=-.06,s.add(C),g(C,2.7,.1,1.22,l.woodDark,0,.84,0),g(C,2.52,.035,.82,l.leatherGreen,0,.9,.12,{cast:!1}),g(C,2.56,.028,.86,l.brassDark,0,.888,.12,{cast:!1});for(const Y of[-1,1]){g(C,.56,.74,1,l.woodDark,Y*1,.42,0);for(let j=0;j<3;j++)g(C,.44,.19,.035,l.trim,Y*1,.2+j*.23,.515,{cast:!1}),y(C,.035,l.brass,Y*1,.2+j*.23,.55,{ws:8,hs:6,cast:!1})}g(C,.94,.34,.9,l.woodDark,0,.64,0,{cast:!1}),g(C,1.1,.22,.06,l.trimDark,0,.73,.58),y(C,.14,l.trimDark,0,.72,.62,{sx:1.4,sy:.7,sz:.3,ws:10,hs:6,cast:!1}),be(10.75,-.35,2.82,1.3,-.06);{const Y=new Qe;Y.position.set(10.72,0,-1.28),Y.rotation.y=.1,s.add(Y);for(const j of[-.36,.36])for(const Re of[-.3,.3])g(Y,.08,.25,.08,l.woodDark,j,.125,Re);g(Y,.9,.16,.84,l.leatherGreen,0,.52,0),g(Y,.94,1.05,.16,l.leatherGreen,0,1.12,-.36,{rx:-.1});for(const j of[-1,1])g(Y,.14,.36,.8,l.leatherGreen,j*.43,.68,0);for(const j of[-.22,0,.22])for(const Re of[.82,1.12,1.42])y(Y,.028,l.brassDark,j,Re,-.25,{ws:6,hs:4,cast:!1});g(Y,1,.14,.2,l.woodDark,0,1.72,-.42,{rx:-.1}),be(10.72,-1.28,1.05,1.05,.1)}const T=(Y,j,Re)=>new H(Y,j,Re).applyMatrix4(C.matrixWorld);C.updateMatrixWorld(!0);const E=T(-.82,.92,-.2);M(s,.14,.17,.04,l.brass,E.x,E.y+.02,E.z,{seg:14}),M(s,.02,.028,.4,l.brass,E.x,E.y+.22,E.z,{seg:8}),g(s,.46,.11,.2,l.glassGreen,E.x,E.y+.44,E.z,{ry:-.06}),me(E.x,E.y+.4,E.z,16765322,.28,.45),B(9167013,4.5,3.6,2,E.x,E.y+.42,E.z);const N=new Qe,S=T(.75,.92,.28);N.position.copy(S),s.add(N);const A=new Ze({color:13156004,roughness:.72});y(N,.12,A,0,.13,0,{sx:.92,sy:1,sz:1.05}),g(N,.13,.09,.13,A,0,.045,.045),y(N,.035,l.black,-.045,.145,.11,{ws:8,hs:6,cast:!1}),y(N,.035,l.black,.045,.145,.11,{ws:8,hs:6,cast:!1}),I(N,.026,.055,l.black,0,.095,.135,{rx:Math.PI/2,seg:5,cast:!1});const P=T(-.05,.925,.18);Je(s,P.x,P.y,P.z,.16,1.05);const O=T(.28,.925,-.08);Je(s,O.x,O.y,O.z,.55,.92);const W=T(.55,.925,-.3);M(s,.045,.06,.085,l.black,W.x,W.y+.04,W.z,{seg:10}),M(s,.008,.018,.38,l.ivory,W.x+.08,W.y+.25,W.z,{rz:-.42,rx:.1,seg:5});const V=T(-1.15,.92,.25);ye(s,V.x,V.y,V.z,3,31,.95);const X=T(.25,.92,-.32);{const Y=new Qe;Y.position.copy(X),s.add(Y),M(Y,.1,.11,.035,l.woodDark,0,.018,0,{seg:12}),M(Y,.1,.11,.035,l.woodDark,0,.3,0,{seg:12}),I(Y,.075,.13,l.crystal,0,.228,0,{seg:12,rx:Math.PI}),I(Y,.075,.13,l.crystal,0,.098,0,{seg:12,rx:0});for(let j=0;j<3;j++){const Re=j/3*Math.PI*2;M(Y,.012,.012,.27,l.brassDark,Math.cos(Re)*.085,.16,Math.sin(Re)*.085,{seg:5,cast:!1})}}C.updateMatrixWorld(!0);const te=T(.36,.94,.36);F(s,7.05,-2.6,2.9,l.leatherGreen);{const Y=new Qe;Y.position.set(6.75,0,-.85),s.add(Y),M(Y,.36,.36,.06,l.woodDark,0,.68,0,{seg:18}),M(Y,.045,.065,.66,l.woodDark,0,.33,0,{seg:10}),M(Y,.24,.28,.06,l.woodDark,0,.03,0,{seg:14});const j=new Ze({color:7027232,roughness:.15,metalness:.2,transparent:!0,opacity:.82});y(Y,.13,j,-.08,.86,.02,{sy:1.1}),M(Y,.035,.055,.16,j,-.08,1.04,.02,{seg:10}),y(Y,.045,j,-.08,1.14,.02,{ws:8,hs:6}),M(Y,.055,.04,.1,l.crystal,.16,.76,.08,{seg:10}),w(6.75,-.85,.72,.72)}{const Y=new Qe;Y.position.set(14.25,0,3.12),s.add(Y);for(let Re=0;Re<3;Re++){const Le=Re/3*Math.PI*2;M(Y,.028,.04,.82,l.woodDark,Math.cos(Le)*.24,.4,Math.sin(Le)*.24,{rz:Math.cos(Le)*.25,rx:-Math.sin(Le)*.25,seg:8})}D(Y,.25,.035,l.woodDark,0,.82,0,{rx:Math.PI/2,rs:6,ts:24});const j=new Ze({map:t.globe,roughness:.52,metalness:.12});y(Y,.33,j,0,1.2,0,{ws:22,hs:16,ry:2.1}),D(Y,.36,.025,l.brass,0,1.2,0,{rz:.36,rs:6,ts:26}),w(14.25,3.12,.78,.78)}ee(s,t.landscapes[1],1.42,1.05,4.23,2.68,-3.25,Math.PI/2),ee(s,t.portraits.major,1.15,1.46,13,2.7,3.77,Math.PI,{nameplate:!0}),Ie(10.25,3.16,-.25,.7,!0,20,16760188),$.push({id:"scholar",home:new H(12.9,0,-2.6),room:"study",speed:1.52,color:7976649}),x.push({id:"match-study",room:"THE STUDY",pos:te})})();function ue(U,C,T,E,N={}){const S=new Qe;S.position.set(C,0,T),S.rotation.y=E,U.add(S);const A=N.wood||l.woodDark,P=N.uph||l.velvetRed,O=N.head?1.55:1.38;for(const W of[-.22,.22])for(const V of[-.22,.22])g(S,.07,.46,.07,A,W,.23,V);g(S,.56,.09,.56,A,0,.46,0),g(S,.47,.07,.47,P,0,.53,0);for(const W of[-.24,.24])g(S,.075,O,.08,A,W,O/2+.08,-.24,{rx:-.05});g(S,.5,O-.46,.07,A,0,(O+.46)/2,-.255,{rx:-.05}),g(S,.4,O-.6,.05,P,0,(O+.5)/2,-.2,{rx:-.05});for(const W of[-.17,0,.17])for(let V=0;V<(N.head?4:3);V++)y(S,.022,l.brassDark,W,.72+V*.19,-.162,{ws:5,hs:4,cast:!1});return g(S,.6,.1,.1,A,0,O+.12,-.255),y(S,.085,A,0,O+.2,-.26,{sx:1.6,sy:.8,sz:.7,ws:10,hs:6}),S}function He(U,C,T,E,N=2.6,S=3.05,A={}){const P=new Qe;P.position.set(C,0,T),P.rotation.y=E,U.add(P);const O=.52;g(P,N,.9,O+.08,l.woodDark,0,.45,.02),g(P,N+.12,.09,O+.18,l.trim,0,.94,.02),g(P,N+.06,.16,O+.06,l.woodDark,0,.08,.02);for(const te of[-1,1])g(P,N*.42,.6,.04,l.trim,te*N*.235,.48,O/2+.075,{cast:!1}),y(P,.04,l.brass,te*N*.08,.48,O/2+.11,{ws:8,hs:6,cast:!1});const W=S-1.12;g(P,N-.06,W,O-.08,l.woodDark,0,1+W/2,-.03,{cast:!1}),g(P,N+.16,.16,O+.05,l.trim,0,S-.08,0),g(P,N+.08,.12,O+.02,l.trimDark,0,S+.05,0,{cast:!1}),I(P,.35,.34,l.woodDark,0,S+.25,-.03,{seg:4,ry:Math.PI/4,cast:!1}),y(P,.09,l.brass,0,S+.46,-.03);const V=new Ze({color:10336450,roughness:.12,metalness:.3,transparent:!0,opacity:.18,depthWrite:!1}),X=2;for(let te=0;te<X;te++){const Y=(te-(X-1)/2)*(N-.42)/X,j=(N-.42)/X-.05;for(let Re=0;Re<3;Re++){const Le=1.2+Re*.56;g(P,j,.05,.04,l.trim,Y,Le,O/2-.085,{cast:!1});for(let ot=0;ot<3;ot++)M(P,.15,.15,.025,l.ivory,Y-.24+ot*.24,Le+.18,O/2-.11,{rx:Math.PI/2-.15,seg:16,cast:!1}),M(P,.1,.1,.028,l.marbleDark,Y-.24+ot*.24,Le+.18,O/2-.1,{rx:Math.PI/2-.15,seg:16,cast:!1})}k(P,j,W-.2,V,Y,1.03+W/2,O/2-.05,{cast:!1,receive:!1}),g(P,.055,W-.06,.05,l.woodDark,Y-j/2-.02,1.03+W/2,O/2-.04,{cast:!1}),g(P,.055,W-.06,.05,l.woodDark,Y+j/2+.02,1.03+W/2,O/2-.04,{cast:!1})}return g(P,.08,W-.05,.06,l.woodDark,0,1.03+W/2,O/2-.03,{cast:!1}),be(C,T,N+.22,O+.28,E),P}(function(){Ge(s,-10.3,8.95,7.1,3.9,"red",0,.026),Pe(-15.72,8.9,Math.PI/2,{w:2.6,intensity:27,distance:9.5}),_e(s,t.windows.gothicC,-12.6,2.62,13.79,Math.PI,1.72,2.86,{curtainMat:l.velvetRed,curtainW:.72,tint:10859494}),B(7245526,15,8,2,-12.6,2.7,12.3),De(-12.6,12.2,4.6,2.7,0,6260946,.16),He(s,-10.9,4.55,0,2.7,3.05),He(s,-4.56,12.35,-Math.PI/2,2.5,3.05),ee(s,t.landscapes[2],1.6,1.2,-4.2,2.7,5.72,-Math.PI/2),ee(s,t.portraits.lord,1.45,1.85,-8.45,2.74,13.77,Math.PI,{nameplate:!0,glow:.14});const C=-10.3,T=8.9,E=5.7,N=1.86;g(s,E,.1,N,l.woodDark,C,.85,T),g(s,E+.16,.055,N+.16,l.trim,C,.93,T),g(s,E-.5,.16,N-.36,l.woodDark,C,.76,T);for(const S of[-1,1])for(const A of[-1,1]){const P=C+S*(E/2-.32),O=T+A*(N/2-.24);g(s,.2,.82,.2,l.woodDark,P,.41,O),g(s,.28,.12,.28,l.trim,P,.78,O),g(s,.26,.12,.26,l.trim,P,.06,O),y(s,.13,l.woodDark,P,.34,O,{sy:1.2})}g(s,E-.25,.025,.7,l.velvetRed,C,.968,T,{cast:!1}),g(s,E-.25,.03,.035,l.brassDark,C,.972,T-.33,{cast:!1}),g(s,E-.25,.03,.035,l.brassDark,C,.972,T+.33,{cast:!1});for(const S of[-1,1])g(s,.025,.34,.68,l.velvetRed,C+S*(E/2-.15),.8,T,{cast:!1});for(const S of[-12.35,-10.3,-8.25])for(const A of[-1,1]){const P=T+A*.64;M(s,.21,.23,.028,l.ivory,S,.985,P,{seg:22,cast:!1}),M(s,.15,.16,.014,l.marbleCream||l.stone,S,1.002,P,{seg:20,cast:!1});const O=S+.3*(A===1?1:-1);M(s,.06,.06,.018,l.brassDark,O,.98,P+A*.03,{seg:12,cast:!1}),M(s,.014,.018,.12,l.brassDark,O,1.05,P+A*.03,{seg:8,cast:!1}),M(s,.07,.04,.14,l.brassDark,O,1.17,P+A*.03,{seg:12,open:!0,cast:!1}),g(s,.025,.012,.3,l.silver,S-.3,.978,P,{ry:.06,cast:!1}),g(s,.028,.012,.3,l.silver,S+.3,.978,P,{ry:-.05,cast:!1})}{const S=C-.35,A=T;M(s,.48,.44,.035,l.silver,S,.985,A,{seg:26});const P=new ct(new ln(.34,22,12,0,Math.PI*2,0,Math.PI/2),l.silver);P.position.set(S,1,A),P.scale.y=.86,P.castShadow=!0,s.add(P),y(s,.06,l.brassDark,S,1.31,A,{ws:10,hs:8}),D(s,.065,.018,l.brassDark,S,1.35,A,{rx:Math.PI/2,rs:6,ts:14});const O=C-1.75,W=T;M(s,.14,.18,.05,l.brassDark,O,.99,W,{seg:14}),M(s,.035,.06,.52,l.brass,O,1.26,W,{seg:10});for(const X of[-.42,-.21,0,.21,.42]){const te=1.5-Math.abs(X)*.25;X!==0&&g(s,Math.abs(X),.035,.035,l.brass,O+X/2,1.34,W,{rz:X>0?.36:-.36,cast:!1}),Ye(s,O+X,te,W,X===0?.82:.66,{halo:X===0})}const V=C+1.75;M(s,.14,.18,.05,l.brassDark,V,.99,T,{seg:14}),M(s,.035,.06,.5,l.brassDark,V,1.25,T,{seg:10});for(const X of[-.32,0,.32])M(s,.045,.06,.05,l.brassDark,V+X,1.5,T,{seg:8,cast:!1}),M(s,.032,.038,.25,l.wax,V+X,1.65,T,{seg:8,cast:!1}),M(s,.004,.004,.04,l.black,V+X,1.8,T,{seg:5,cast:!1})}for(const S of[-12.25,-10.3,-8.35])ue(s,S,10.35,Math.PI),ue(s,S,7.45,0);ue(s,-14.05,8.9,Math.PI/2,{head:!0}),ue(s,-6.55,8.9,-Math.PI/2,{head:!0}),G(-14.45,-6.2,7.15,10.72),Ie(C,2.95,T,.96,!0,32,16757868),$.push({id:"steward",home:new H(-6.15,0,6.75),room:"dining",speed:1.48,color:9422771}),x.push({id:"match-dining",room:"THE DINING ROOM",pos:new H(-9.25,.985,9.76)})})();function Ee(U,C,T,E=1,N=1,S={}){const A=new Qe;A.position.set(C,0,T),A.rotation.y=N*.9,U.add(A),g(A,1,.62,1,l.stoneDark,0,.31,0),g(A,1.1,.13,1.1,l.stone,0,.65,0),g(A,.84,.05,.84,new Ze({color:1511950,roughness:1}),0,.7,0,{cast:!1});const P=2.2*E;M(A,.09*E,.15*E,P,l.bark,.04,.7+P/2,0,{rz:.08,seg:8});const O=(()=>{let X=N*9187+3;return()=>(X=X*16807%2147483647,X/2147483647)})(),W=[],V=S.dead?7:6;for(let X=0;X<V;X++){const te=X*2.4+O()*.8,Y=.45+O()*.55,j=(1.1+O()*.9)*E,Re=.7+P*(.55+O()*.4),Le=Math.cos(te)*Math.sin(Y)*j*.5,ot=Math.sin(te)*Math.sin(Y)*j*.5,wt=Re+Math.cos(Y)*j*.5;M(A,.025*E,.06*E,j,l.bark,Le,wt,ot,{seg:6,rz:-Math.cos(te)*Y,rx:Math.sin(te)*Y}),W.push({x:Le*2,y:wt+Math.cos(Y)*j*.5,z:ot*2,a:te})}if(!S.dead){const X=S.foliage||l.foliage;for(const te of W)for(let Y=0;Y<3;Y++){const j=(.34+O()*.26)*E,Re=new ct(new Wr(j,1),X);Re.position.set(te.x+(O()-.5)*.5*E,te.y+(O()-.3)*.45*E,te.z+(O()-.5)*.5*E),Re.scale.set(1.1,.74,1),Re.rotation.set(O()*2,O()*2,O()*2),Re.castShadow=!0,Re.receiveShadow=!0,A.add(Re)}for(let te=0;te<7;te++){const Y=te/7*Math.PI*2+.3,j=new Qe;j.position.set(Math.cos(Y)*.06,.72+P,Math.sin(Y)*.06),A.add(j),g(j,.1*E,.025,1.35*E,X,0,0,.62*E,{rx:.55});const Re=new ct(new Is(.22*E,1*E,5),X);Re.position.set(0,.42*E,1.28*E),Re.rotation.x=Math.PI/2+.5,Re.scale.set(.5,1,1),j.add(Re),j.rotation.y=Y}}return be(C,T,1.1,1.1,0),A}function Ue(U,C,T=2,E=1){const N=new Qe;N.position.set(U,In-.1,C),s.add(N);const S=(()=>{let W=E*4127+7;return()=>(W=W*16807%2147483647,W/2147483647)})();let A=0,P=0;const O=Math.round(T/.34);for(let W=0;W<O;W++){const V=A+(S()-.5)*.24,X=P+(S()-.5)*.24,te=-.2-W*.34;if(M(N,.012,.014,.36,l.foliage,(A+V)/2,te,(P+X)/2,{rx:(X-P)*.8,rz:(A-V)*.8,seg:5,cast:!1}),W%2===0){const Y=new ct(new Wr(.1+S()*.08,0),l.foliage);Y.position.set(V+(S()-.5)*.16,te+.1,X+(S()-.5)*.16),Y.scale.set(1.2,.5,1),Y.rotation.set(S(),S()*3,S()),N.add(Y)}A=V,P=X}return N}(function(){Ge(s,6.55,9.05,1.8,4.6,"runnerGreen",Math.PI/2,.024);const C=l.iron;for(const X of[6.85,9.85,12.85]){const te=new ct(new Yn(6,.055,7,42,Math.PI),C);te.position.set(10,.08,X),te.scale.y=.69,te.castShadow=!1,s.add(te),g(s,12,.11,.11,C,10,4.06,X,{cast:!1});for(const Y of[6.1,10,13.9])g(s,.09,.13,.5,C,Y,4.02,X,{cast:!1})}for(const X of[6.1,10,13.9])g(s,.1,.1,9.9,C,X,4.11,9.85,{cast:!1});const T=[6.4,10,13.6],E=[t.windows.gothicA,t.windows.gothicB,t.windows.gothicC];T.forEach((X,te)=>{_e(s,E[te],X,2.66,13.79,Math.PI,2.28,2.96,{tint:te===1?10466303:10928366}),De(X,12.2,3.6,2.3,0,6000096,.2)}),[5.95,9,12.05].forEach((X,te)=>{_e(s,E[(te+1)%3],15.79,2.66,X,-Math.PI/2,2.16,2.92,{tint:10402047}),De(14.3,X,2.9,2.6,0,6000096,.18)}),B(7051498,26,10,2,10,3,12),B(7446504,24,9,2,14.1,2.9,8.9),B(7051498,20,9,2,9.2,3,5.1),ze(s,7.2,.55,11.7,3.6,.16),ze(s,12.6,.5,7.4,3.4,.13),ze(s,10.6,.45,10.6,4.2,.12),ze(s,6,.4,6.1,2.8,.12);const S=10.6,A=9.85,P=l.stoneDark,O=l.stone;M(s,1.64,1.72,.28,P,S,.14,A,{seg:36}),M(s,1.62,1.58,.46,O,S,.5,A,{seg:36}),M(s,1.68,1.68,.14,O,S,.7,A,{seg:36}),D(s,1.62,.075,l.marble,S,.78,A,{rx:Math.PI/2,rs:8,ts:40}),M(s,1.42,1.42,.04,l.water,S,.66,A,{seg:36,cast:!1});for(let X=0;X<8;X++){const te=X/8*Math.PI*2;y(s,.28,P,S+Math.cos(te)*1.52,.2,A+Math.sin(te)*1.52,{sx:.9,sy:.7,sz:.9})}M(s,.2,.34,.55,O,S,.92,A,{seg:14}),M(s,.42,.28,.26,O,S,1.25,A,{seg:18}),M(s,.92,.32,.32,O,S,1.5,A,{seg:28}),D(s,.9,.07,l.marble,S,1.67,A,{rx:Math.PI/2,rs:8,ts:36}),M(s,.82,.82,.03,l.water,S,1.645,A,{seg:28,cast:!1}),M(s,.12,.2,.5,O,S,1.93,A,{seg:12}),M(s,.46,.14,.22,O,S,2.2,A,{seg:24}),D(s,.45,.055,l.marble,S,2.31,A,{rx:Math.PI/2,rs:7,ts:28}),M(s,.4,.4,.025,l.water,S,2.295,A,{seg:22,cast:!1}),M(s,.1,.14,.34,O,S,2.48,A,{seg:10}),y(s,.17,l.marble,S,2.72,A,{ws:14,hs:10}),I(s,.1,.24,l.marble,S,2.92,A,{seg:10});const W=me(S,1.38,A,5224393,2.2,.22);W.material.blending=Lt,B(4171448,6.5,4.8,2,S,1.6,A);const V=[];for(let X=0;X<10;X++){const te=_.glowBlue.clone();te.color.setHex(10479856),te.opacity=.35;const Y=new Zt(te),j=Math.random()*Math.PI*2,Re=.75+Math.random()*.1;Y.position.set(S+Math.cos(j)*Re,1.65,A+Math.sin(j)*Re),Y.scale.setScalar(.045),s.add(Y),V.push({s:Y,a:j,rr:Re,y0:1.6+Math.random()*.1,t:Math.random()*1.2,speed:1+Math.random()*.8})}c.drops=V,G(S-1.72,S+1.72,A-1.72,A+1.72),Ee(s,14.05,5.35,1.08,3,{}),Ee(s,5.42,12.92,1,7,{dead:!0}),Ee(s,14.55,12.85,.96,5,{}),Ee(s,5.4,5.25,.9,9,{}),Ee(s,8.35,4.95,.86,11,{dead:!0}),Ee(s,15.12,7.46,.78,13,{dead:!0}),Ue(6.3,7,2.1,1),Ue(14.4,6.9,2.6,2),Ue(6.7,12.3,1.8,3),Ue(13.2,12.4,2.2,4),Ue(11.7,5,1.7,5),Ue(5,10.5,1.5,6),Ue(15,11.3,2,7);for(const[X,te,Y]of[[8.9,11.9,.8],[12.2,6.4,.7],[12.6,12.45,.85],[6.1,7.7,.65]])for(let j=0;j<8;j++){const Re=j/8*Math.PI*2,Le=new ct(new Is(.12*Y,.95*Y,4),l.foliage);Le.position.set(X+Math.cos(Re)*.28*Y,.3*Y,te+Math.sin(Re)*.28*Y),Le.rotation.z=Math.cos(Re)*.9,Le.rotation.x=-Math.sin(Re)*.9,Le.castShadow=!0,s.add(Le)}{for(const Y of[-.8,.8])g(s,.22,.48,.5,l.stoneDark,10.25+Y,.24,4.74),y(s,.14,l.stoneDark,10.25+Y,.52,4.74,{sx:1.2,sy:.5,sz:1.5});g(s,2.05,.14,.58,l.stone,10.25,.57,4.74),g(s,1.9,.09,.46,l.velvetGreen,10.25,.66,4.74+.01,{cast:!1}),g(s,2.1,.72,.12,l.stoneDark,10.25,.94,4.74-.26,{rx:-.1}),g(s,1.84,.5,.08,l.velvetGreen,10.25,.98,4.74-.19,{rx:-.1,cast:!1}),G(10.25-1.1,10.25+1.1,4.74-.38,4.74+.34)}$.push({id:"gardener",home:new H(7,0,11.55),room:"conservatory",speed:1.5,color:7916219}),x.push({id:"match-conservatory",room:"THE CONSERVATORY",pos:new H(9.02,.81,9.55)})})();{const C=new Float32Array(1680);let T=424242;const E=()=>(T=T*16807%2147483647,T/2147483647);for(let P=0;P<560;P++)C[P*3]=-15.4+E()*30.8,C[P*3+1]=.35+E()*3.7,C[P*3+2]=-13.4+E()*27;const N=new Gt;N.setAttribute("position",new yn(C,3));const S=new Gc({size:.05,map:n.glow,color:16766894,transparent:!0,opacity:.3,depthWrite:!1,blending:Lt,sizeAttenuation:!0,toneMapped:!1,fog:!0}),A=new Gh(N,S);A.frustumCulled=!1,s.add(A),c.dust=A}const Ne=(U,C)=>.86+.085*Math.sin(U*11.3+C)+.055*Math.sin(U*17.7+C*2.3)+.035*Math.sin(U*29.1+C*.7);function xe(U,C){for(const T of o){const E=T.sprite;if(E.visible)if(T.ember){const N=(C*T.speed*.42+T.phase)%1;E.position.y=T.by+N*1.45,E.position.x=T.bx+Math.sin(C*2.2+T.phase*3.1)*.14*N,E.material.opacity=.85*(1-N)*(.65+.35*Math.sin(C*9+T.phase)),E.scale.setScalar(.06+.09*(1-N*.5))}else{const N=Ne(C,T.phase);E.scale.set(.2*T.scale*(1+.1*Math.sin(C*8.6+T.phase*2)),.36*T.scale*(.88+.18*N),1),E.position.x=T.bx+Math.sin(C*8.1+T.phase)*.011*T.scale,E.position.y=T.by+Math.sin(C*12.4+T.phase)*.012*T.scale,T.light&&(T.light.intensity=T.base*N)}}for(const T of a){const E=Ne(C,T.g.position.x*.37+T.g.position.z*.21);T.light&&(T.light.intensity=(T.base||22)*(.82+.26*E)),T.glowMat.opacity=(T.glowMat.userData.base??=T.glowMat.opacity)*(.72+.4*E)}for(const T of c.chandeliers){const E=Ne(C,T.phase);T.light&&(T.light.intensity=T.baseI*(.9+.14*E)),T.halo&&(T.halo.material.opacity=.17+.05*E,T.halo.scale.setScalar(2.4+.2*E)),T.sway&&(T.g.rotation.z=Math.sin(C*.35+T.phase)*.01)}c.foyerLight&&(c.foyerLight.intensity=20*(.86+.16*Ne(C,4.2))),c.stainedLight&&(c.stainedLight.intensity=26*(.86+.14*Math.sin(C*1.1)+.05*Math.sin(C*2.7))),c.pendulum&&(c.pendulum.rotation.z=Math.sin(C*2.3)*.13);for(const T of c.curtains)T.drape.rotation.x=T.base+Math.sin(C*.7+T.phase)*.004;c.dust&&(c.dust.rotation.y=Math.sin(C*.07)*.04,c.dust.position.y=Math.sin(C*.23)*.05);for(const T of u)T.s.position.x=T.bx+Math.sin(C*.16+T.phase)*T.amp,T.s.position.z=T.bz+Math.cos(C*.13+T.phase*1.7)*T.amp*.6,T.s.material.opacity=T.baseOpacity*(.72+.28*Math.sin(C*.45+T.phase));if(c.drops)for(const T of c.drops){T.t+=U*T.speed;const E=T.t%1.35/1.35;T.s.position.set(10.6+Math.cos(T.a)*T.rr,T.y0-E*1,9.85+Math.sin(T.a)*T.rr),T.s.material.opacity=.42*(1-E*.75)*(.6+.4*Math.sin(T.t*9))}if(re.targetOpen>re.open){re.open=Math.min(1,re.open+U*.52);const T=re.open<.5?2*re.open*re.open:1-Math.pow(-2*re.open+2,2)/2;if(re.left.rotation.y=T*1.66,re.right.rotation.y=-T*1.66,re.dawnLight.intensity=T*15,re.mist.material.opacity=.14+T*.2,re.open>.12&&!re.removed){const E=r.indexOf(re.frontCollider);E>=0&&r.splice(E,1),re.removed=!0}}return re.crest.rotation.z=C*.22,re.open}return{world:s,colliders:r,MAT:l,S:e,ART:t,FX:n,spriteMats:_,doors:re,flames:o,fireplaces:a,mistSprites:u,extras:c,matchSpawns:x,ghostSpawns:$,rooms:Do,roomAt:zr,update:xe,tileMat:d,cloned:f,std:h,mesh:m,box:g,cyl:M,sph:y,torus:D,cone:I,plane:k,addColliderBounds:G,addColliderCenter:w,addFlameSprite:p,makeLight:B,propCandle:Ye,addPainting:ee,addWindow:_e,moonPool:De,addMist:ze,addRug:Ge,addFloorCeil:Ke,rugMats:we}}const Dg=6.9,Ig=1.45,lc=1.42,Lg=`
  uniform float uTime;
  uniform float uWard;
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewDir;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vec3 p = position;
    float h = clamp(uv.y, 0.0, 1.0);
    float low = 1.0 - h;
    float wave = sin(p.y * 2.5 + uTime * 1.7 + uv.x * 12.566);
    float wave2 = cos(p.y * 1.8 + uTime * 1.15 + uv.x * 6.283);
    p.x += wave * 0.085 * (0.25 + low) + sin(uTime * 2.2 + p.y * 4.0) * 0.035 * uWard;
    p.z += wave2 * 0.07 * (0.25 + low);
    // ragged, tattered hem
    float hem = smoothstep(0.42, 0.0, h);
    float rip = sin(uv.x * 43.98 + uTime * 0.9) * 0.5 + sin(uv.x * 21.99 + 1.7) * 0.5;
    p.xz *= 1.0 + 0.22 * rip * hem;
    p.y += 0.075 * sin(uv.x * 31.41 + uTime * 2.3) * hem;
    p.x += sin(uv.x * 18.85 + uTime * 5.0) * 0.10 * uWard * hem;
    p.z += cos(uv.x * 15.7 + uTime * 4.2) * 0.10 * uWard * hem;
    vPos = p;
    vNormalV = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,Ug=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uWard;
  uniform float uFade;
  uniform float uTime;
  uniform float uFrenzy;
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewDir;
  varying vec3 vPos;
  void main() {
    float fres = pow(1.0 - abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.55);
    float bands = 0.5 + 0.5 * sin(vPos.y * 21.0 + uTime * 2.4 + vUv.x * 12.0);
    float weave = 0.5 + 0.5 * sin(vUv.x * 70.0 + vPos.y * 14.0);
    float bodyFade = smoothstep(0.0, 0.34, vUv.y) * (1.0 - smoothstep(0.9, 1.0, vUv.y) * 0.45);
    vec3 col = uColor * (0.55 + 0.5 * bands * 0.4 + uFrenzy * 0.25);
    col += uColor * fres * 1.45;
    col += vec3(0.75, 0.9, 1.0) * fres * fres * 0.65;
    vec3 ember = vec3(1.0, 0.48, 0.12);
    col = mix(col, ember * (0.9 + fres * 1.7), clamp(uWard, 0.0, 1.0) * 0.88);
    col += vec3(1.0, 0.8, 0.45) * fres * uWard * 1.3;
    float alpha = (0.2 + fres * 0.82 + weave * 0.06 + bands * 0.04) * bodyFade;
    alpha *= uOpacity * uFade * (1.0 + uWard * 0.28);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
  }
`;function Ua(i){return i.map(([e,t])=>new Te(e,t))}function Ng(i,e,t){const n=[],s=[],r=(()=>{let M=99173;return()=>(M=M*16807%2147483647,M/2147483647)})(),o=Ua([[.58,.02],[.54,.18],[.5,.42],[.44,.74],[.35,1.08],[.39,1.34],[.47,1.52],[.4,1.66],[.25,1.74]]),a=Ua([[.45,0],[.42,.12],[.35,.3],[.29,.46],[.22,.62],[.13,.76],[.03,.86]]),u=Ua([[.068,0],[.06,.22],[.052,.5],[.058,.78],[.085,.92]]),c=new ns(o,30),h=new ns(a,26),f=new ns(u,10);f.rotateX(Math.PI);for(const M of[c,h])M.rotateX(Math.PI),M.translate(0,M===c?1.78:.86,0);const d=new ln(.165,20,16),l=new ln(.04,10,8),_=new ln(.05,10,8);for(const M of e){const y=new Qe;y.position.set(M.home.x,0,M.home.z),y.visible=!1,i.add(y);const D={uTime:{value:r()*20},uWard:{value:0},uFade:{value:0},uOpacity:{value:.92},uFrenzy:{value:0},uColor:{value:new st(M.color||9421021)}},I=new Kn({uniforms:D,vertexShader:Lg,fragmentShader:Ug,transparent:!0,depthWrite:!1,side:vn,blending:xi}),k=new ct(c,I);M.scale&&k.scale.setScalar(M.scale),y.add(k);const G=new ct(h,I);G.position.set(0,1.5,-.035),y.add(G);const w=[];for(const we of[-1,1]){const Fe=new Qe;Fe.position.set(we*.37,1.46,.02),y.add(Fe);const Ge=new ct(f,I);Ge.scale.set(.95,.95,.95),Ge.position.set(0,-.02,0),Fe.add(Ge);const Ke=new ct(new ln(.085,10,8),I);Ke.position.set(0,-.92,0),Ke.scale.set(.85,1,.75),Fe.add(Ke);for(let Ye=0;Ye<3;Ye++){const ee=new ct(new rn(.012,.026,.26,5),I);ee.position.set((Ye-1)*.05,-1.08,.01),ee.rotation.x=.35,ee.rotation.z=(Ye-1)*.18,Fe.add(ee)}w.push({pivot:Fe,side:we,fingers:[]})}const p=new Ze({color:14144708,roughness:.62,metalness:.04,emissive:new st(M.color||9421021),emissiveIntensity:.55}),B=new ct(d,p);B.position.set(0,1.9,.19),B.scale.set(.86,1.16,.56),y.add(B);const Z=new ct(new ln(.13,12,6),p);Z.position.set(0,1.985,.245),Z.scale.set(1.12,.3,.45),Z.rotation.x=.2,y.add(Z);const q=new ct(new ln(.11,12,8),p);q.position.set(0,1.8,.208),q.scale.set(.86,.74,.5),y.add(q);const le=new _n({color:131845});for(const we of[-1,1]){const Fe=new ct(l,le);Fe.position.set(we*.066,1.935,.278),Fe.scale.set(.92,1.32,.34),Fe.rotation.z=we*-.15,y.add(Fe)}const se=new ct(_,le);se.position.set(0,1.815,.282),se.scale.set(.86,1.35,.3),y.add(se);const ie=new on({map:t.FX.glow,color:12576511,blending:Lt,transparent:!0,depthWrite:!1,opacity:.9,toneMapped:!1}),de=ie.clone(),ne=new Zt(ie);ne.position.set(-.064,1.94,.325),ne.scale.setScalar(.12),y.add(ne);const Me=new Zt(de);Me.position.set(.064,1.94,.325),Me.scale.setScalar(.12),y.add(Me);const Se=[];for(let we=0;we<3;we++){const Fe=t.spriteMats.smoke.clone();Fe.color.setHex(M.color||9421021),Fe.opacity=.22,Fe.blending=Lt;const Ge=new Zt(Fe);Ge.position.set((r()-.5)*.7,.25+we*.35,(r()-.5)*.5),Ge.scale.set(1.5+we*.3,1.1+we*.2,1),y.add(Ge),Se.push({sp:Ge,phase:r()*9,baseY:Ge.position.y,baseX:Ge.position.x})}n.push({def:M,group:y,mat:I,uniforms:D,body:k,hood:G,arms:w,mask:B,maskMat:p,eyeA:ne,eyeB:Me,eyeMats:[ie,de],smokes:Se,id:M.id,home:M.home.clone(),room:M.room,baseSpeed:M.speed||1.5,color:M.color||9421021,pos:M.home.clone(),state:"dormant",alive:!0,active:!1,fade:0,ward:0,stun:0,attackCd:0,banishT:0,wakeDelay:0,sinceAttack:99,phase:r()*20,lunge:0,startle:0,alert:0,returning:!1,orbit:r()*6.28,lastWard:0,onlyFinal:!!M.onlyFinal,banishedAt:0})}new Te,new Te;function b(M,y,D={}){s.push({type:M,ghost:y,...D})}function v(M,y,D){const I=D.playerPos.x,k=D.playerPos.z,G=D.sealCount||0,w=G>=6;for(const p of n){if(!p.alive||p.onlyFinal&&G<6)continue;const B=I-p.pos.x,Z=k-p.pos.z,q=Math.hypot(B,Z),le=Math.hypot(p.pos.x-p.home.x,p.pos.z-p.home.z),se=D.roomId===p.room,ie=p.onlyFinal?G>=6&&se&&q<13:(se||q<5.2)&&q<15.5,de=Dg,ne=D.candleLit&&D.candleRaised&&q<de&&p.state!=="banished"&&p.state!=="dormant";if(p.attackCd>0&&(p.attackCd-=M),p.lunge>0&&(p.lunge=Math.max(0,p.lunge-M*2.4)),p.startle>0&&(p.startle=Math.max(0,p.startle-M)),p.state==="dormant"){p.group.visible=!1,ie&&(p.state="lurk",p.active=!0,p.wakeDelay=p.onlyFinal?1.2:.7,p.pos.copy(p.home),p.orbit=Math.atan2(p.pos.z-k,p.pos.x-I),p.group.visible=!0,b("wake",p));continue}if(p.state==="banished"){p.banishT+=M;const Ie=Math.min(1,p.banishT/.95);p.fade=Math.max(0,1-Ie),p.uniforms.uWard.value=1,p.uniforms.uFade.value=p.fade,p.uniforms.uTime.value=y+p.phase,p.group.position.y+=M*.9,p.group.scale.setScalar(1+Ie*.45),p.group.rotation.y+=M*2.2,p.eyeA.scale.setScalar(.12+Ie*.55),p.eyeB.scale.setScalar(.12+Ie*.55),p.eyeMats.forEach(z=>{z.color.setHex(16756821),z.opacity=1-Ie}),p.maskMat.emissive.setHex(16747050),p.maskMat.emissiveIntensity=2.2*(1-Ie),p.mask.scale.set(.86+Ie*.2,1.16*(1+Ie*.4),.56),p.banishT>=.95&&(p.group.visible=!1,p.alive=!1,p.state="gone");continue}let Me=ie||p.state==="hunt"&&q<12.5&&le<17.5&&!p.returning;p.state==="hunt"&&!ie&&(D.roomId!==p.room&&q>7.5&&(p.returning=!0),p.returning&&(Me=q>3.4&&le>1.2)),p.returning&&le<1.1&&(p.returning=!1,p.state="lurk"),!Me&&p.state==="hunt"&&(p.state="return"),(p.state==="lurk"||p.state==="return")&&ie&&!p.returning&&(Me=!0),p.active=Me||p.state==="hunt"||p.state==="banished";const Se=Me?1:0;if(p.fade+=(Se-p.fade)*Math.min(1,M*(Se>p.fade?2.4:1.8)),!Me&&p.fade<.03&&p.state!=="banished"){p.group.visible=!1,p.state==="return"&&le<2.2&&(p.state="lurk",p.pos.copy(p.home)),p.uniforms.uFade.value=p.fade;continue}p.fade>.01&&(p.group.visible=!0),p.wakeDelay>0?(p.wakeDelay-=M,p.wakeDelay<=0&&(p.state="hunt",b("hunt",p))):(p.state==="lurk"||p.state==="return")&&Me&&ie&&!p.returning&&p.fade>.2&&(p.state="hunt",b("hunt",p));const we=ne&&p.state!=="lurk"&&p.wakeDelay<=0&&p.stun<=0;if(we){if(p.ward<=.001&&b("wardStart",p),p.ward=Math.min(1.0001,p.ward+M/(Ig+(p.onlyFinal?.25:0)+(w?.1:0))),p.startle=.25,p.ward>=1){p.state="banished",p.banishT=0,p.active=!0,p.group.visible=!0,b("banish",p);continue}}else p.ward>0&&(p.ward=Math.max(0,p.ward-M*.5));let Fe=B,Ge=Z;const Ke=1+G*.055+(w?.16:0)+(D.candleLit?0:.22)+(p.onlyFinal?.12:0);if(p.state==="lurk"||p.state==="return"||p.wakeDelay>0){p.orbit+=M*.42;const Ie=p.home.x+Math.cos(p.orbit)*1.15,z=p.home.z+Math.sin(p.orbit*.8)*1,pe=(p.state==="return",Ie),re=z,he=pe-p.pos.x,fe=re-p.pos.z,be=Math.hypot(he,fe),ve=(p.state==="return"?2:.65)*Math.min(1,be*.9);be>.02&&(p.pos.x+=he/be*ve*M,p.pos.z+=fe/be*ve*M,Fe=he,Ge=fe)}else if(p.stun>0){p.stun-=M,p.attackCd=Math.max(p.attackCd,.45);const Ie=q||1,z=2.65;p.pos.x-=B/Ie*z*M,p.pos.z-=Z/Ie*z*M,Fe=B,Ge=Z}else if(we){const Ie=q||1,z=.78+p.ward*.32,pe=Math.sin(y*6.5+p.phase)*.35,re=-B/Ie,he=-Z/Ie;p.pos.x+=(re+-he*pe)*z*M,p.pos.z+=(he+re*pe)*z*M,p.pos.x=er.clamp(p.pos.x,-16.8,16.8),p.pos.z=er.clamp(p.pos.z,-14.8,14.8),Fe=B,Ge=Z}else{p.state="hunt",p.returning=!1;let Ie=B/(q||1),z=Z/(q||1);const pe=Math.sin(y*1.9+p.phase)*.36,re=Ie+-z*pe,he=z+Ie*pe,fe=Math.hypot(re,he)||1,be=p.baseSpeed*Ke;q>lc*.92&&(p.pos.x+=re/fe*be*M,p.pos.z+=he/fe*be*M),q<lc+.25&&p.attackCd<=0&&(p.attackCd=3.4,p.stun=2.25,p.lunge=1,b("attack",p,{dirX:Ie,dirZ:z,strength:1})),Fe=re,Ge=he}p.pos.x=er.clamp(p.pos.x,-16.9,16.9),p.pos.z=er.clamp(p.pos.z,-14.9,15.4),p.group.position.x=p.pos.x,p.group.position.z=p.pos.z;const Ye=Math.sin(y*1.25+p.phase)*.075+.08;p.group.position.y=p.stun>0?Math.max(.02,.08-Math.sin(Math.min(1,(2.25-p.stun)/.3)*Math.PI)*0):Ye;let _e=Math.atan2(Fe,Ge)-p.group.rotation.y;_e=Math.atan2(Math.sin(_e),Math.cos(_e)),p.group.rotation.y+=_e*Math.min(1,M*4.5),p.group.rotation.x=Math.sin(y*.9+p.phase)*.035+(p.stun>0?-.16:0),p.group.rotation.z=Math.sin(y*1.3+p.phase*2)*.045-(we?Math.sin(y*24+p.phase)*.035*p.ward:0);const De=p.uniforms;De.uTime.value=y+p.phase,De.uWard.value=p.ward,De.uFade.value=p.fade,De.uFrenzy.value=w?1:0;for(const Ie of p.arms){let z,pe;p.stun>0?(z=-.35,pe=.55):we?(z=-.45-.25*Math.sin(y*9+p.phase+Ie.side),pe=.75+p.ward*.65+.2*Math.sin(y*15+Ie.side)):p.state==="hunt"?(z=-(p.lunge>0?1.42:.96+.08*Math.sin(y*3.2+p.phase)),pe=.2+.06*Math.sin(y*2.1+Ie.side+p.phase)):(z=-.22+.07*Math.sin(y*1.6+p.phase+Ie.side),pe=.25+.06*Math.sin(y*1.2+Ie.side*2+p.phase)),Ie.pivot.rotation.x=z,Ie.pivot.rotation.z=pe*Ie.side}const ze=p.ward,Ae=new st(p.color).lerp(new st(16756821),Math.min(1,ze*1.4));(p.state==="hunt"||p.stun>0)&&Ae.lerp(new st(16773850),.25),p.eyeMats.forEach(Ie=>{Ie.color.copy(Ae),Ie.opacity=Math.min(1,.55+p.fade*.45+ze*.4)});const nt=.105+.03*Math.sin(y*5.5+p.phase)+p.ward*.11+(p.state==="hunt"?.03:0);p.eyeA.scale.setScalar(nt),p.eyeB.scale.setScalar(nt),p.maskMat.emissive.set(p.color),p.maskMat.emissiveIntensity=.42+p.fade*.25+p.ward*1.5+(p.state==="hunt"?.12:0),p.mask.scale.set(.86,1.16+(p.stun>0?.12:0)+p.ward*.07,.56),p.mask.position.y=1.9+(p.stun>0?Math.sin(y*33)*.009:p.ward*.03),p.eyeA.position.y=p.mask.position.y+.04,p.eyeB.position.y=p.mask.position.y+.04,p.body.rotation.z=Math.sin(y*.7+p.phase)*.015;for(const Ie of p.smokes)Ie.sp.position.x=Ie.baseX+Math.sin(y*.8+Ie.phase)*.22,Ie.sp.position.y=Ie.baseY+Math.sin(y*.65+Ie.phase*1.3)*.16,Ie.sp.material.opacity=(.12+.07*Math.sin(y*1.1+Ie.phase))*p.fade*(p.state==="lurk"?.7:1),Ie.sp.material.color.setHex(p.color).lerp(new st(16747066),p.ward*.8)}}function m(M,y){let D=null,I=1e9,k=null,G=1e9,w=0;for(const p of n){if(!p.alive||!p.group.visible||p.fade<.2||p.state==="dormant"||p.state==="banished")continue;const B=Math.hypot(p.pos.x-M,p.pos.z-y);B<I&&(I=B,D=p),(p.state==="hunt"||p.stun>0)&&w++,p.ward>.01&&B<G&&(G=B,k=p)}return{nearest:D,dist:I,wardingGhost:k,wardingDist:G,hunting:w}}function g(){for(const M of n)M.alive=!0,M.state="dormant",M.active=!1,M.fade=0,M.ward=0,M.stun=0,M.attackCd=0,M.banishT=0,M.returning=!1,M.wakeDelay=0,M.pos.copy(M.home),M.group.visible=!1,M.group.position.set(M.home.x,0,M.home.z),M.group.scale.setScalar(1),M.group.rotation.set(0,0,0),M.uniforms.uWard.value=0,M.uniforms.uFade.value=0;s.length=0}return{ghosts:n,events:s,update:v,threatInfo:m,reset:g,get banishedCount(){return n.filter(M=>M.state==="banished"||M.state==="gone").length}}}class Fg{constructor(){this.ctx=null,this.master=null,this.reverb=null,this.reverbSend=null,this.started=!1,this.muted=!1,this.paused=!1,this.volume=.62,this.layers={},this.crackleTimer=0,this.heartTimer=1,this.stepFlip=!1,this.lastWhisper=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const t=new e;this.ctx=t;const n=t.createGain();n.gain.value=this.muted?0:this.volume;const s=t.createDynamicsCompressor();s.threshold.value=-16,s.knee.value=22,s.ratio.value=4,s.attack.value=.01,s.release.value=.28,n.connect(s),s.connect(t.destination),this.master=n;const r=Math.floor(t.sampleRate*3),o=t.createBuffer(2,r,t.sampleRate);for(let f=0;f<2;f++){const d=o.getChannelData(f);for(let l=0;l<r;l++){const _=l/r;d[l]=(Math.random()*2-1)*Math.pow(1-_,2.6)*(1-Math.exp(-l/400))}}const a=t.createConvolver();a.buffer=o;const u=t.createGain();u.gain.value=.5,a.connect(u),u.connect(n),this.reverb=a;const c=t.createBuffer(1,t.sampleRate*2,t.sampleRate),h=c.getChannelData(0);for(let f=0;f<h.length;f++)h[f]=Math.random()*2-1;this.noiseBuf=c}catch{this.ctx=null}}_now(){return this.ctx?this.ctx.currentTime:0}_send(e,t=.28){if(!this.ctx||!this.reverb)return;const n=this.ctx.createGain();n.gain.value=t,e.connect(n),n.connect(this.reverb)}_noiseSource(){const e=this.ctx.createBufferSource();return e.buffer=this.noiseBuf,e.loop=!0,e}startAmbience(){if(!this.ctx||this.started)return;this.started=!0;const e=this.ctx,t=e.createGain();t.gain.value=1e-4,t.connect(this.master),t.gain.exponentialRampToValueAtTime(.9,e.currentTime+2.2),this.ambientBus=t;const n=e.createGain();n.gain.value=.085,n.connect(t);const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=180,s.Q.value=.7,s.connect(n);for(const[se,ie,de]of[[42.5,.36,"sine"],[63.8,.2,"sine"],[85.4,.13,"triangle"],[127.1,.055,"sine"]]){const ne=e.createOscillator();ne.type=de,ne.frequency.value=se;const Me=e.createGain();Me.gain.value=ie,ne.connect(Me),Me.connect(s),ne.start();const Se=e.createOscillator();Se.frequency.value=.04+Math.random()*.06;const we=e.createGain();we.gain.value=.35+Math.random()*.4,Se.connect(we),we.connect(ne.detune),Se.start()}const r=this._noiseSource(),o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=340,o.Q.value=1.1;const a=e.createGain();a.gain.value=.035,r.connect(o),o.connect(a),a.connect(t),r.start();const u=e.createOscillator();u.frequency.value=.07;const c=e.createGain();c.gain.value=140,u.connect(c),c.connect(o.frequency),u.start();const h=e.createOscillator();h.frequency.value=.11;const f=e.createGain();f.gain.value=.018,h.connect(f),f.connect(a.gain),h.start(),this.layers.windGain=a;const d=this._noiseSource(),l=e.createBiquadFilter();l.type="highpass",l.frequency.value=4200,l.Q.value=.5;const _=e.createGain();_.gain.value=0,d.connect(l),l.connect(_),_.connect(t),d.start(),this.layers.hissGain=_;const b=this._noiseSource(),v=e.createBiquadFilter();v.type="bandpass",v.frequency.value=1150,v.Q.value=5.5;const m=e.createGain();m.gain.value=0,b.connect(v),v.connect(m),m.connect(t),b.start();const g=e.createOscillator();g.frequency.value=.7;const M=e.createGain();M.gain.value=420,g.connect(M),M.connect(v.frequency),g.start();const y=e.createOscillator();y.frequency.value=4.3;const D=e.createGain();D.gain.value=.015,y.connect(D),D.connect(m.gain),y.start(),this.layers.whisperGain=m,this.layers.whisperFilter=v;const I=e.createOscillator();I.type="sine",I.frequency.value=33.5;const k=e.createGain();k.gain.value=0,I.connect(k),k.connect(t),I.start(),this.layers.subGain=k;const G=this._noiseSource(),w=e.createBiquadFilter();w.type="bandpass",w.frequency.value=820,w.Q.value=.65;const p=e.createGain();p.gain.value=0,G.connect(w),w.connect(p),p.connect(t),G.start();const B=e.createOscillator();B.frequency.value=6.2;const Z=e.createGain();Z.gain.value=.018,B.connect(Z),Z.connect(p.gain),B.start();const q=e.createOscillator();q.type="triangle",q.frequency.value=92;const le=e.createGain();le.gain.value=0,q.connect(le),le.connect(t),q.start(),this.layers.wardGain=p,this.layers.throbGain=le}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:this.paused?.12:this.volume,this.ctx.currentTime,.08)}setPaused(e){this.paused=e,this.master&&this.master.gain.setTargetAtTime(this.muted?0:e?.1:this.volume,this.ctx.currentTime,.12)}_tone({freq:e=440,to:t=null,type:n="sine",dur:s=.4,gain:r=.12,attack:o=.008,when:a=0,wet:u=.25,pan:c=0}){if(!this.ctx)return;const h=this.ctx,f=h.currentTime+a,d=h.createOscillator();d.type=n,d.frequency.setValueAtTime(e,f),t&&d.frequency.exponentialRampToValueAtTime(Math.max(20,t),f+s);const l=h.createGain();if(l.gain.setValueAtTime(1e-4,f),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),f+o),l.gain.exponentialRampToValueAtTime(1e-4,f+Math.max(o+.02,s)),d.connect(l),l.connect(this.master),c&&h.createStereoPanner){const _=h.createStereoPanner();_.pan.value=c,l.disconnect(),l.connect(_),_.connect(this.master),u&&this._send(_,u)}else u&&this._send(l,u);d.start(f),d.stop(f+s+.06)}_noise({dur:e=.2,gain:t=.15,type:n="bandpass",freq:s=1200,to:r=null,Q:o=1,attack:a=.005,when:u=0,wet:c=.22}){if(!this.ctx)return;const h=this.ctx,f=h.currentTime+u,d=this._noiseSource(),l=h.createBiquadFilter();l.type=n,l.frequency.setValueAtTime(s,f),l.Q.value=o,r&&l.frequency.exponentialRampToValueAtTime(Math.max(30,r),f+e);const _=h.createGain();_.gain.setValueAtTime(1e-4,f),_.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),f+a),_.gain.exponentialRampToValueAtTime(1e-4,f+e),d.connect(l),l.connect(_),_.connect(this.master),c&&this._send(_,c),d.start(f,Math.random()*1.5),d.stop(f+e+.05)}footstep(e="wood"){if(!this.ctx)return;this.stepFlip=!this.stepFlip;const n=(e==="marble"?96:e==="tile"?82:68)*(this.stepFlip?1:.9);this._tone({freq:n,to:n*.55,type:"sine",dur:.16,gain:.2,attack:.004,wet:.12}),this._noise({dur:e==="marble"||e==="tile"?.11:.14,gain:e==="marble"?.075:.055,type:"lowpass",freq:e==="marble"?700:440,Q:.8,wet:.14}),(e==="marble"||e==="tile")&&this._noise({dur:.045,gain:.02,type:"highpass",freq:2600,Q:.8,when:.008,wet:.1})}pickup(){this.ctx&&([587.33,739.99,880,1174.66,1479.98].forEach((e,t)=>{this._tone({freq:e,type:"triangle",dur:.75+t*.1,gain:.085-t*.01,attack:.01,when:t*.075,wet:.4}),this._tone({freq:e*2.004,type:"sine",dur:.45,gain:.024,when:t*.075+.01,wet:.5})}),this._noise({dur:.6,gain:.045,type:"highpass",freq:5200,Q:.7,when:.04,wet:.45}),this._tone({freq:146.83,type:"sine",dur:.9,gain:.12,attack:.03,wet:.3}))}relight(){this.ctx&&(this._noise({dur:.2,gain:.22,type:"bandpass",freq:3800,to:1700,Q:.7,wet:.15}),this._noise({dur:.1,gain:.12,type:"highpass",freq:5e3,when:.1,wet:.1}),this._noise({dur:.65,gain:.18,type:"bandpass",freq:320,to:860,Q:.6,when:.15,wet:.2}),this._tone({freq:220,to:329.63,type:"sine",dur:.8,gain:.09,attack:.12,when:.22,wet:.4}),this._tone({freq:659.25,type:"triangle",dur:.9,gain:.055,when:.3,wet:.5}))}waxLow(){this.ctx&&this._tone({freq:98,to:70,type:"sine",dur:.5,gain:.09,attack:.04,wet:.3})}wardStart(){this.ctx&&(this._noise({dur:.42,gain:.17,type:"bandpass",freq:650,to:1500,Q:.8,wet:.2}),this._tone({freq:392,to:523.25,type:"triangle",dur:.5,gain:.045,attack:.05,wet:.5}))}attack(){this.ctx&&(this._tone({freq:62,to:28,type:"sine",dur:.85,gain:.55,attack:.005,wet:.2}),this._noise({dur:.7,gain:.3,type:"lowpass",freq:900,to:160,Q:.8,wet:.35}),this._noise({dur:.45,gain:.12,type:"bandpass",freq:2400,to:900,Q:4,wet:.4}),this._tone({freq:310,to:180,type:"sawtooth",dur:.5,gain:.04,wet:.5}))}banish(){if(!this.ctx)return;const e=this.ctx.currentTime;if(this._noise({dur:.5,gain:.26,type:"bandpass",freq:500,to:3e3,Q:.8,wet:.35}),this.ctx.createOscillator){const t=this.ctx.createOscillator();t.type="sawtooth",t.frequency.setValueAtTime(1040,e+.12),t.frequency.exponentialRampToValueAtTime(155,e+1.05);const n=this.ctx.createOscillator();n.frequency.value=21;const s=this.ctx.createGain();s.gain.value=55,n.connect(s),s.connect(t.frequency),n.start(e+.12),n.stop(e+1.15);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1500,e+.12),r.frequency.exponentialRampToValueAtTime(500,e+1),r.Q.value=5;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e+.12),o.gain.exponentialRampToValueAtTime(.2,e+.16),o.gain.exponentialRampToValueAtTime(1e-4,e+1.08),t.connect(r),r.connect(o),o.connect(this.master),this._send(o,.55),t.start(e+.12),t.stop(e+1.15)}this._tone({freq:146.83,to:73.42,type:"sine",dur:1.1,gain:.24,attack:.03,wet:.3}),this._noise({dur:1.1,gain:.14,type:"highpass",freq:3600,when:.35,wet:.4}),[587.33,880,1174.66].forEach((t,n)=>this._tone({freq:t,type:"sine",dur:1.2,gain:.045,when:.5+n*.06,wet:.6}))}sealBreak(){if(!this.ctx)return;[73.42,110,146.83,174.61,220,293.66].forEach((t,n)=>{this._tone({freq:t,type:n%2?"triangle":"sine",dur:4.2,gain:.11-n*.01,attack:.5,when:n*.05,wet:.55}),this._tone({freq:t*2.002,type:"sine",dur:2.6,gain:.03,attack:.7,when:.1+n*.05,wet:.6})}),this._noise({dur:2.8,gain:.09,type:"bandpass",freq:500,to:2400,Q:.8,attack:.7,wet:.5});for(let t=0;t<3;t++)this._tone({freq:587.33,type:"sine",dur:1.4,gain:.035,when:1+t*.45,wet:.65})}doorOpen(){if(!this.ctx)return;const e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(58,t),n.frequency.linearRampToValueAtTime(86,t+.6),n.frequency.linearRampToValueAtTime(62,t+1.5);const s=e.createBiquadFilter();s.type="bandpass",s.frequency.value=360,s.Q.value=11;const r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.13,t+.25),r.gain.exponentialRampToValueAtTime(1e-4,t+2.1),n.connect(s),s.connect(r),r.connect(this.master),this._send(r,.45),n.start(t),n.stop(t+2.2),this._noise({dur:2.2,gain:.14,type:"lowpass",freq:160,to:420,Q:.7,attack:.25,wet:.3}),[146.83,220,293.66,369.99,440].forEach((o,a)=>this._tone({freq:o,type:"sine",dur:4.8,gain:.08,attack:1.6,when:.5+a*.08,wet:.6})),this._noise({dur:3.5,gain:.075,type:"highpass",freq:2600,attack:1.3,when:.6,wet:.55})}win(){if(!this.ctx)return;[293.66,369.99,440,587.33,739.99,880].forEach((t,n)=>{this._tone({freq:t,type:"triangle",dur:2.6,gain:.1,attack:.06,when:n*.22,wet:.55}),this._tone({freq:t/2,type:"sine",dur:3,gain:.075,attack:.2,when:n*.22,wet:.4})}),[146.83,220,369.99,440].forEach((t,n)=>this._tone({freq:t,type:"sine",dur:5.5,gain:.07,attack:1,when:.2+n*.08,wet:.65})),this._noise({dur:4,gain:.05,type:"highpass",freq:5e3,attack:1.4,wet:.6})}lose(){this.ctx&&([110,103.8,98,92.5,82.4,61.7].forEach((e,t)=>this._tone({freq:e,to:e*.49,type:"sawtooth",dur:3.6,gain:.075,attack:.25,when:t*.16,wet:.55})),this._tone({freq:44,to:28,type:"sine",dur:4,gain:.4,attack:.1,wet:.25}),this._noise({dur:3.2,gain:.19,type:"bandpass",freq:900,to:160,Q:3.2,attack:.3,wet:.5}),this._noise({dur:1.4,gain:.2,type:"lowpass",freq:420,to:80,when:.1,wet:.4}))}uiClick(){this.ctx&&(this._tone({freq:520,to:700,type:"triangle",dur:.16,gain:.07,wet:.3}),this._noise({dur:.06,gain:.04,type:"highpass",freq:3e3,wet:.2}))}heartbeat(e=1){this.ctx&&(this._tone({freq:54,to:38,type:"sine",dur:.19,gain:.24*e,attack:.01,wet:.08}),this._tone({freq:48,to:34,type:"sine",dur:.2,gain:.16*e,attack:.01,when:.19,wet:.08}))}update(e,t={}){if(!this.ctx||!this.started)return;const n=this.ctx,s=n.currentTime,r=!!t.lit,o=!!t.raised&&r,a=t.nearestDist??99,u=!!t.warding,c=t.danger??0;this.layers.hissGain&&this.layers.hissGain.gain.setTargetAtTime(r?o?.05:.025:0,s,.15);const h=Math.max(0,1-Math.max(0,a-1.2)/9.5),f=r?h*.085*(o?.55:1):Math.min(.16,.03+h*.12);this.layers.whisperGain&&this.layers.whisperGain.gain.setTargetAtTime(f,s,.25),this.layers.subGain&&this.layers.subGain.gain.setTargetAtTime(h*.12+(c>.4?.06:0)+(t.unlit?.12:0),s,.35),this.layers.wardGain&&this.layers.wardGain.gain.setTargetAtTime(u?.12:0,s,u?.08:.22),this.layers.throbGain&&this.layers.throbGain.gain.setTargetAtTime(u?.06:0,s,.1),this.layers.windGain&&this.layers.windGain.gain.setTargetAtTime(t.paused?.018:.035,s,.6),r&&(this.crackleTimer-=e*(o?1.8:1),this.crackleTimer<=0&&(this.crackleTimer=.08+Math.random()*.34,this._noise({dur:.025+Math.random()*.035,gain:.035+Math.random()*.045,type:"highpass",freq:2200+Math.random()*2400,Q:.8,wet:.1}),Math.random()<.35&&this._noise({dur:.04,gain:.025,type:"bandpass",freq:700+Math.random()*600,Q:1.2,wet:.08})));const d=Math.max(c,t.unlit?1:0,h>.55?(h-.55)/.45*.85:0);d>.2&&!t.paused?(this.heartTimer-=e*(.85+d*.9),this.heartTimer<=0&&(this.heartTimer=1.15-d*.35,this.heartbeat(Math.min(1,d)))):this.heartTimer=Math.min(this.heartTimer,.6)}}const tt=i=>document.getElementById(i),cc=1.68,Og=.34,uc=3.25,hc=5,kg=2.55,Ji=100,zg=34,Na=100,Bg=.95,Gg=2.35,Hg=4,fn=6,Vg=0,Wg=13.2,Lr=.0021,Xg=.0042,qg=.0036,fc=0,dc=10.35,Yg={librarian:"The Librarian",countess:"The Countess",pianist:"The Pianist",scholar:"The Scholar",steward:"The Steward",gardener:"The Gardener"},Zg={library:"#1d4737",gallery:"#651d27",music:"#472a5b",study:"#203656",dining:"#5b1c21",conservatory:"#1d463f"},pc=[.28,-.32,.4,-.22,.18,-.36],En=(i,e,t)=>Math.min(t,Math.max(e,i)),ji=(i,e,t)=>i+(e-i)*t,mc=i=>i*i*(3-2*i),Fa=i=>i.toLowerCase().replace(/\b\w/g,e=>e.toUpperCase()),$g=i=>{const e=Math.max(0,Math.floor(i));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`};function Kg(){const i={app:tt("app"),canvas:tt("scene"),hud:tt("hud"),danger:tt("danger"),flash:tt("flash"),roomName:tt("room-name"),sealPips:tt("seal-pips"),sealCount:tt("seal-count"),objective:tt("objective"),healthFill:tt("health-fill"),healthText:tt("health-text"),healthBar:document.querySelector(".health-bar"),vitalsCard:document.querySelector(".vitals-card"),crosshair:tt("crosshair"),toast:tt("toast"),prompt:tt("prompt"),promptKey:tt("prompt-key"),promptText:tt("prompt-text"),candleCard:document.querySelector(".candle-card"),candleState:tt("candle-state"),waxFill:tt("wax-fill"),waxBar:document.querySelector(".wax-bar"),waxText:tt("wax-text"),matchCount:tt("match-count"),matchLabel:tt("match-label"),btnStart:tt("btn-start"),btnPause:tt("btn-pause"),btnMute:tt("btn-mute"),btnMutePause:tt("btn-mute-pause"),btnResume:tt("btn-resume"),btnRestartPause:tt("btn-restart-pause"),btnTitlePause:tt("btn-title-pause"),btnAgainWin:tt("btn-again-win"),btnTitleWin:tt("btn-title-win"),btnAgainLose:tt("btn-again-lose"),btnTitleLose:tt("btn-title-lose"),btnTouchMatch:tt("btn-touch-match"),btnTouchUse:tt("btn-touch-use"),btnTouchRaise:tt("btn-touch-raise"),joystick:tt("joystick"),joystickKnob:tt("joystick-knob"),screens:{title:tt("screen-title"),pause:tt("screen-pause"),win:tt("screen-win"),lose:tt("screen-lose")},statTimeWin:tt("stat-time-win"),statSpiritsWin:tt("stat-spirits-win"),statSealsWin:tt("stat-seals-win"),statTimeLose:tt("stat-time-lose"),statSealsLose:tt("stat-seals-lose"),statSpiritsLose:tt("stat-spirits-lose"),fatal:tt("fatal"),fatalText:tt("fatal-text")},e=new URLSearchParams(window.location.search),t=e.has("touch")?e.get("touch")!=="0":window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&window.matchMedia("(hover: none)").matches;document.body.classList.toggle("touch",t);let n;const s=(()=>{try{const L=document.createElement("canvas"),Q=L.getContext("webgl2")||L.getContext("webgl");if(!Q)return!1;const ge=Q.getExtension("WEBGL_debug_renderer_info"),Be=ge?String(Q.getParameter(ge.UNMASKED_RENDERER_WEBGL)):"",it=Q.getExtension("WEBGL_lose_context");return it&&it.loseContext(),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(Be)}catch{return!1}})();let r=s?.65:1;try{n=new dg({canvas:i.canvas,antialias:!s,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(L){throw i.fatal.classList.remove("hidden"),i.fatalText.textContent="This browser could not start WebGL. Try a current version of Chrome, Firefox, Edge or Safari with hardware acceleration enabled.",L}if(!n.capabilities.isWebGL2)throw i.fatal.classList.remove("hidden"),i.fatalText.textContent="Emberwood needs WebGL 2. Please enable hardware acceleration or try another browser.",new Error("WebGL2 unavailable");const o=s?.9:t?1.35:1.75,a=()=>{n.setPixelRatio(Math.min(window.devicePixelRatio||1,o)*r),n.setSize(window.innerWidth,window.innerHeight,!1)};a(),n.outputColorSpace=an,n.toneMapping=vc,n.toneMappingExposure=1.08,n.shadowMap.enabled=!1;const u=new Fh;u.background=new st(263434),u.fog=new Go(461074,.019);const c=new dn(61,window.innerWidth/window.innerHeight,.045,85);c.rotation.order="YXZ",u.add(c);const h=new Ef(3951218,1445386,.5);u.add(h);const f=Pg(u),d=Ng(u,f.ghostSpawns,f),l=new Fg,_=new Qe;_.name="candleViewmodel",c.add(_);const b=new Ze({color:11963206,roughness:.32,metalness:.85}),v=new Ze({color:7032872,roughness:.46,metalness:.8}),m=new Ze({color:15127208,roughness:.56,emissive:16747051,emissiveIntensity:0}),g=new Ze({color:1183243,roughness:.9});{const L=(ge,Be,it,je,Rt,It=0,Mt=0)=>{const _t=new ct(ge,Be);return _t.position.set(it,je,Rt),_t.rotation.x=It,_t.rotation.z=Mt,_t.castShadow=!1,_t.receiveShadow=!1,_t.frustumCulled=!1,_.add(_t),_t};L(new rn(.072,.088,.018,26),b,0,0,0),L(new Yn(.077,.0085,8,28),b,0,.012,0,Math.PI/2),L(new Yn(.046,.0065,8,24),v,0,.02,0,Math.PI/2),L(new Yn(.046,.008,8,24),b,-.105,.004,0),L(new ln(.013,10,8),v,-.068,.01,0),L(new rn(.019,.03,.072,14),b,0,.055,0),L(new Yn(.026,.007,8,18),b,0,.095,0,Math.PI/2),L(new rn(.05,.036,.028,20),b,0,.112,0),L(new Yn(.05,.006,8,24),v,0,.124,0,Math.PI/2),L(new rn(.031,.035,.19,20),m,0,.223,0),L(new ln(.033,16,10),m,0,.316,0).scale.set(1,.42,1),L(new rn(.006,.009,.08,7),m,.027,.268,.012),L(new ln(.009,8,6),m,.027,.226,.012),L(new rn(.005,.008,.055,7),m,-.024,.288,-.016),L(new rn(.0032,.004,.032,6),g,0,.347,0,.08)}const M=new on({map:f.FX.flame,color:16769200,blending:Lt,transparent:!0,depthWrite:!1,toneMapped:!1}),y=new Zt(M);y.position.set(0,.372,0),y.scale.set(.082,.158,1),y.frustumCulled=!1,_.add(y);const D=new Zt(new on({map:f.FX.glow,color:16751684,blending:Lt,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));D.position.copy(y.position),D.scale.setScalar(.56),D.frustumCulled=!1,_.add(D),_.position.set(.33,-.405,-.6),_.visible=!1;const I=new eu(16757610,0,9.5,2);u.add(I);const k=[];{const L=new rn(.0055,.0065,.25,6),Q=new ln(.015,8,6),ge=new ci(.33,.036,.225),Be=new ci(.318,.028,.216),it=new Ai(.305,.212),je=new Zo(.31,.345,44),Rt=new Ze({color:14204306,roughness:.8,emissive:2825228,emissiveIntensity:.25}),It=new Ze({color:9252125,roughness:.55,emissive:8003338,emissiveIntensity:.85});f.matchSpawns.forEach((Mt,_t)=>{const nn=zr(Mt.pos.x,Mt.pos.z).id,ps=Zg[nn]||"#4a1b1e",$s=Po({seed:240+_t*13,color:ps,title:!0}),Sn=new Qe;Sn.position.copy(Mt.pos),Sn.rotation.y=pc[_t%pc.length],u.add(Sn);const Dn=new Qe;Sn.add(Dn);const ms=new Ze({color:new st(ps).multiplyScalar(.72),roughness:.72}),gs=new ct(ge,ms);gs.position.y=.023,Dn.add(gs);const Ko=new ct(Be,f.MAT.paper);Ko.position.set(.006,.022,.002),Dn.add(Ko);const Jo=new Ze({map:$s,roughness:.64,metalness:.1,emissive:16777215,emissiveMap:$s,emissiveIntensity:.34}),$r=new ct(it,Jo);$r.rotation.x=-Math.PI/2,$r.position.y=.0425,Dn.add($r);for(let _s=0;_s<3;_s++){const vs=new Qe;vs.position.set(.03+_s*.012,.014,.155+_s*.038),vs.rotation.y=-.3+_s*.12;const jo=new ct(L,Rt);jo.rotation.z=Math.PI/2,vs.add(jo);const Qo=new ct(Q,It);Qo.position.x=.135,vs.add(Qo),Dn.add(vs)}const ou=new _n({color:16761706,transparent:!0,opacity:.26,blending:Lt,depthWrite:!1,side:vn,toneMapped:!1}),Ks=new ct(je,ou);Ks.rotation.x=-Math.PI/2,Ks.position.y=.008,Sn.add(Ks);const Js=new Zt(new on({map:f.FX.glow,color:16761962,transparent:!0,opacity:.36,blending:Lt,depthWrite:!1,toneMapped:!1}));Js.position.set(0,.24,0),Js.scale.set(1.05,1.05,1),Sn.add(Js);const js=new Zt(new on({map:f.FX.glow,color:16773324,transparent:!0,opacity:.75,blending:Lt,depthWrite:!1,toneMapped:!1}));js.position.set(.1,.42,.02),js.scale.setScalar(.2),Sn.add(js),k.push({def:Mt,group:Sn,book:Dn,ring:Ks,glow:Js,sparkle:js,topMat:Jo,taken:!1,x:Mt.pos.x,z:Mt.pos.z,baseY:Mt.pos.y,baseRot:Sn.rotation.y,phase:_t*1.73+.4,label:Mt.room,roomId:nn})})}const G=[];function w(L,Q,ge,Be=16761962,it=2.2){const je=new on({map:f.FX.glow,color:Be,transparent:!0,opacity:.85,blending:Lt,depthWrite:!1,toneMapped:!1}),Rt=new Zt(je);Rt.position.set(L,Q,ge),Rt.scale.setScalar(.3),u.add(Rt),G.push({sprite:Rt,life:0,max:.62,size:it})}function p(L){for(let Q=G.length-1;Q>=0;Q--){const ge=G[Q];ge.life+=L;const Be=Math.min(1,ge.life/ge.max);ge.sprite.scale.setScalar(.3+(ge.size-.3)*(1-Math.pow(1-Be,2))),ge.sprite.material.opacity=.85*(1-Be),Be>=1&&(u.remove(ge.sprite),ge.sprite.material.dispose(),G.splice(Q,1))}}function B(){for(const L of G)u.remove(L.sprite),L.sprite.material.dispose();G.length=0}const Z=[];for(let L=0;L<fn;L++){const Q=document.createElement("span");Q.className="seal-pip",i.sealPips.appendChild(Q),Z.push(Q)}let q="title",le=null,se=0,ie=0,de=0,ne=Ji,Me=Na,Se=!1,we=0,Fe=!1,Ge=!1,Ke=0,Ye=-99,ee=0,_e=!1,De=new Set,ze=!1,Ae=!1,nt=!1,Ie=0,z=0,pe=0,re=0,he=0,fe=0,be=0,ve=0,Pe=-1e9,Je=!1;const ye={x:fc,z:dc,yaw:0,pitch:0},F={x:0,z:0},x={x:0,z:0},$={x:0,y:0},ce=new H,me=new Set;let ue=!1,He=!1,Ee=!1;const Ue={joyX:0,joyY:0},Ne=[];let xe=0;function U(L,Q=3,ge="",Be=!1,it=""){if(Be){for(let je=Ne.length-1;je>=0;je--)Ne[je].urgent||Ne.splice(je,1);xe>.4&&(xe=.32)}if(it)for(let je=Ne.length-1;je>=0;je--)Ne[je].key===it&&Ne.splice(je,1);Ne.push({text:L,dur:Q,tone:ge,urgent:!!Be,key:it})}function C(){Ne.length=0,xe=0,i.toast.textContent="",i.toast.className=""}function T(L){if(xe>0&&(xe-=L),xe<=0)if(Ne.length){const Q=Ne.shift();i.toast.textContent=Q.text,i.toast.className="show"+(Q.tone?" "+Q.tone:""),xe=Q.dur}else i.toast.classList.contains("show")&&(i.toast.className="")}const E={current:null},N={red:"radial-gradient(ellipse at 50% 50%, rgba(170,20,16,0) 30%, rgba(180,24,18,0.82) 100%)",gold:"radial-gradient(ellipse at 50% 50%, rgba(255,210,130,0.32) 0%, rgba(255,170,70,0.5) 55%, rgba(120,50,10,0.6) 100%)",warm:"radial-gradient(ellipse at 50% 60%, rgba(255,214,150,0.35), rgba(255,160,60,0.2) 60%, rgba(0,0,0,0) 100%)"};function S(L,Q=.6){i.flash.style.background=N[L]||N.warm,E.current&&E.current.cancel(),E.current=i.flash.animate([{opacity:Q},{opacity:Q*.55,offset:.3},{opacity:0}],{duration:720,easing:"ease-out"})}function A(L){for(const Q of Object.keys(i.screens))i.screens[Q].classList.toggle("active",Q===L)}function P(){for(const L of Object.keys(i.screens))i.screens[L].classList.remove("active")}const O={};function W(L,Q,ge){O[Q]!==ge&&(O[Q]=ge,L.textContent=ge)}function V(L,Q,ge){O[Q]!==ge&&(O[Q]=ge,L.style.width=ge)}function X(L,Q,ge,Be){const it=Q+"|"+ge,je=!!Be;O[it]!==je&&(O[it]=je,L.classList.toggle(ge,je))}function te(){for(let Q=0;Q<Z.length;Q++)Z[Q].classList.toggle("lit",Q<ie);i.sealCount.textContent=ie===0?"0 of 6 seals":`${ie} of 6 ${ie===1?"seal":"seals"}`;let L;Ge?L="Step through the doors into the dawn.":ie>=fn?L="The doors are unbound. Return to the front doors.":ie===0?L="Find the matchbooks hidden in the six haunted rooms.":L=`${fn-ie} ${fn-ie===1?"seal":"seals"} remain. Search the haunted rooms.`,i.objective.textContent=L,i.objective.classList.toggle("gold",!!(Ge||ie>=fn))}function Y(L){const Q=Fa(L.label);i.roomName.textContent=Q,i.roomName.classList.remove("room-enter"),i.roomName.offsetWidth,i.roomName.classList.add("room-enter")}const j={text:null,key:null,locked:null,focus:null};function Re(){if(q!=="playing")return null;let L=null;for(const ge of k){if(ge.taken)continue;const Be=Math.hypot(ge.x-ye.x,ge.z-ye.z);Be<2.1&&(!L||Be<L.d)&&(L={type:"match",pickup:ge,d:Be})}const Q=Math.hypot(ye.x-Vg,ye.z-Wg);return!Ge&&ye.z>11.72&&Math.abs(ye.x)<2.4&&Q<2.95&&(L||(L={type:"door",d:Q})),L}function Le(){const L=En(ne,0,Ji);V(i.healthFill,"hpw",`${Math.round(L*2)/2}%`);const Q=L<=0?"Gone":L<28?"Failing":L<55?"Shaken":L<80?"Uneasy":"Steady";W(i.healthText,"hpt",Q),X(i.vitalsCard,"vitals","low",L<35);const ge=En(Me,0,Na);V(i.waxFill,"waxw",`${Math.round(ge*2)/2}%`);const Be=ot();let it;Se?Ae?it="Banishing":Be?it="Raised":it="Burning":it=ge<=.5?"Burnt out":"Unlit",W(i.candleState,"cstate",it),W(i.waxText,"waxtext",ge<=0&&!Se?"Wax spent":`Wax ${Math.ceil(ge)}%`),W(i.matchCount,"matches",String(de)),W(i.matchLabel,"matchlabel",de===1?"match":"matches"),X(i.candleCard,"candle","lit",Se),X(i.candleCard,"candle","low",Se&&ge<27),X(i.candleCard,"candle","warding",Se&&Ae),X(i.candleCard,"candle","empty",!Se&&ge<=.5);const je=Re();let Rt="",It="",Mt=!1;je&&(je.type==="match"?(Rt=t?"USE":"E",It=t?"Take the matchbook":`Take the matchbook — ${Fa(je.pickup.label)}`):(Rt=t?"USE":"E",Fe?It="Open the front doors":(Mt=!0,It=t?`Sealed — ${fn-ie} of 6 sigils remain`:`Sealed — ${fn-ie} of 6 sigils remain`)));const _t=!!je,nn=je?je.type+(je.pickup?":"+je.pickup.def.id:""):"";O.promptShow!==_t&&(O.promptShow=_t,i.prompt.classList.toggle("hidden",!_t)),(j.text!==It||j.key!==Rt||j.locked!==Mt)&&(j.text=It,j.key=Rt,j.locked=Mt,i.promptText.textContent=It,i.promptKey.textContent=Rt,i.promptKey.classList.toggle("locked",Mt)),j.focus!==nn&&(j.focus=nn,i.crosshair.classList.toggle("focus",_t),i.btnTouchUse.classList.toggle("ready",_t)),i.crosshair.classList.toggle("ward",Se&&Be&&!_t)}function ot(){return ue||He||Ee||Je}function wt(){me.clear(),ue=!1,He=!1,Ee=!1,Je=!1,Ue.joyX=0,Ue.joyY=0,rt=null,vt=null,i.joystick&&(i.joystick.classList.remove("active"),i.joystickKnob.style.transform="translate(0px, 0px)"),i.btnTouchRaise&&i.btnTouchRaise.classList.remove("active")}function Qt(L,Q,ge,Be){!L&&!Q||(ye.yaw-=L*ge,ye.pitch=En(ye.pitch-Q*Be,-1.12,1.12),$.x=En($.x+L,-70,70),$.y=En($.y+Q,-70,70))}let Pt=!1;function $t(){if(!t&&i.canvas.requestPointerLock){performance.now();try{const L=i.canvas.requestPointerLock();L&&typeof L.catch=="function"&&L.catch(()=>{})}catch{}}}function Vt(){if(document.pointerLockElement===i.canvas&&document.exitPointerLock)try{document.exitPointerLock()}catch{}}document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===i.canvas){Pt=!0;return}Pt&&q==="playing"&&!t&&(Pt=!1,ui())}),document.addEventListener("pointerlockerror",()=>{});function Ci(){if(q!=="playing")return;if(Se){U("Your candle already burns.",1500,"",!0);return}if(de<=0){l.uiClick(),U("No matches. Search the haunted rooms.",2300,"danger",!0);return}de-=1;const L=Me<34;L&&(Me=70),Se=!0,l.relight(),S("warm",.3),ee=Math.max(ee,.08),U(L&&Me<=70?"A fresh stub catches. Keep it close.":"The wick catches. Keep it close.",2400,"gold",!0),Le()}function Pi(L){if(!(!L||L.taken)){if(L.taken=!0,L.group.visible=!1,ie=Math.min(fn,ie+1),de+=Hg,ne=Math.min(Ji,ne+22),f.doors.setSeal(ie),w(L.x,L.baseY+.35,L.z,16764800,2.4),w(L.x,L.baseY+.1,L.z,16751165,1.6),ee=Math.max(ee,.16),ie>=fn)Fe=!0,l.sealBreak(),S("gold",.5),U("The sixth seal breaks. The front doors stand unbound.",3900,"gold",!0,"pickup"),U("Return to the foyer and open the doors.",3400,"gold",!0,"guide");else{l.pickup(),S("gold",.22);const Q=fn-ie;U(`Matchbook taken — ${Fa(L.label)}. ${Q} ${Q===1?"seal":"seals"} remain.`,2800,"",!0,"pickup"),!Se&&ie===1&&U(t?"Tap STRIKE to light your candle. Hold RAISE to burn back spirits.":"Press R to light your candle. Hold RMB or F to raise it at spirits.",4200,"",!0,"guide")}te(),Le()}}function Zs(){if(!Fe){l.waxLow(),ee=Math.max(ee,.14);const L=fn-ie;U(`The doors are bound by ${L} wax ${L===1?"seal":"seals"}.`,2400,"danger",!0);return}Ge||(Ge=!0,f.doors.unlock(),l.doorOpen(),S("warm",.32),ee=Math.max(ee,.18),U("Dawn pours through the doorway. Step into the light.",4200,"gold",!0),te())}function Jn(){if(q!=="playing")return;const L=Re();L&&(L.type==="match"?Pi(L.pickup):L.type==="door"&&Zs())}function Zr(){for(const L of d.events){const Q=Yg[L.ghost.id]||"A spirit";if(L.type==="wake")De.has(L.ghost.id)||(De.add(L.ghost.id),U(`${Q} stirs in the dark...`,2500,"danger"));else if(L.type==="hunt")Se&&!_e&&(_e=!0,U(t?"Hold RAISE to burn the spirit back!":"Hold RMB or F to raise your candle!",3e3,"danger",!0));else if(L.type==="wardStart")l.wardStart(),_e=!0,ee=Math.max(ee,.1);else if(L.type==="banish")we+=1,l.banish(),S("gold",.68),ee=Math.max(ee,.36),w(L.ghost.pos.x,1.3,L.ghost.pos.z,16765578,3.4),U(`${Q} is banished to ash.`,2800,"gold",!0);else if(L.type==="attack"&&Ke<=0){if(l.attack(),ne=Math.max(0,ne-zg),Ke=.9,Ye=se,x.x=(L.dirX||0)*6.4,x.z=(L.dirZ||0)*6.4,ee=Math.max(ee,.64),S("red",.68),ne<=0){ae();break}U("The cold claws through you. Raise your candle!",2500,"danger",!0)}}d.events.length=0}function fs(){ye.x=fc,ye.z=dc,ye.yaw=0,ye.pitch=0,F.x=0,F.z=0,x.x=0,x.z=0,$.x=0,$.y=0,se=0,ie=0,de=0,ne=Ji,Me=Na,Se=!1,we=0,Fe=!1,Ge=!1,Ke=0,Ye=-99,ee=0,Ae=!1,nt=!1,Ie=0,he=0,fe=0,be=0,ve=0,_e=!1,De=new Set,le=null,z=0,wt(),C(),B(),O.promptShow=void 0,j.text=null,j.key=null,j.locked=null,j.focus=null;for(const Q of Object.keys(O))delete O[Q];d.reset();for(const Q of k)Q.taken=!1,Q.group.visible=!0;const L=f.doors;L.open=0,L.targetOpen=0,L.left.rotation.y=0,L.right.rotation.y=0,L.dawnLight.intensity=0,L.mist.material.opacity=.2,L.sigilMat.opacity=.55,L.setSeal(0),L.removed&&(L.removed=!1,f.colliders.includes(L.frontCollider)||f.colliders.push(L.frontCollider)),_.visible=!1,I.intensity=0,y.visible=!1,D.visible=!1,m.emissiveIntensity=0,_.position.set(.33,-.405,-.6),i.danger.style.opacity="0",i.prompt.classList.add("hidden"),O.promptShow=!1,i.crosshair.classList.remove("focus","ward"),te()}function Bn(){document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),fs(),q="playing",i.app.dataset.state="playing",P(),i.hud.classList.remove("hidden"),_.visible=!0,l.init(),l.setPaused(!1),l.startAmbience(),t||$t(),Le(),U("The doors seal behind you. Find the matchbooks hidden in the rooms.",3600),U(t?"Use the left stick to move, drag to look, and USE to take what glows.":"WASD to move · E to take what glows · R to strike a match.",4e3)}function ui(){q==="playing"&&(q="paused",i.app.dataset.state="paused",wt(),i.btnTouchRaise.classList.remove("active"),Pe=performance.now(),l.setPaused(!0),l.uiClick(),Vt(),A("pause"),document.activeElement&&document.activeElement.blur&&document.activeElement.blur())}function ds(){q==="paused"&&(document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),q="playing",i.app.dataset.state="playing",l.setPaused(!1),l.uiClick(),P(),t||$t())}function Di(){fs(),q="title",i.app.dataset.state="title",Vt(),Pt=!1,l.setPaused(!0),i.hud.classList.add("hidden"),_.visible=!1,I.intensity=0,A("title")}function R(L){const Q=$g(se),ge=`${we} / ${fn}`,Be=`${ie} / ${fn}`;L==="win"?(i.statTimeWin.textContent=Q,i.statSpiritsWin.textContent=ge,i.statSealsWin.textContent=Be):(i.statTimeLose.textContent=Q,i.statSealsLose.textContent=Be,i.statSpiritsLose.textContent=ge)}function K(){q==="playing"&&(q="won",i.app.dataset.state="won",wt(),Vt(),l.win(),R("win"),_.visible=!1,I.intensity=0,i.hud.classList.add("hidden"),i.danger.style.opacity="0",S("warm",.85),A("win"))}function ae(){q==="playing"&&(q="lost",i.app.dataset.state="lost",wt(),Vt(),l.setPaused(!1),l.lose(),R("lose"),z=0,pe=ye.pitch,i.hud.classList.add("hidden"),i.danger.style.opacity="0",A("lose"))}function oe(){ze=!ze,l.setMuted(ze),document.body.classList.toggle("muted",ze),i.btnMute.setAttribute("aria-label",ze?"Unmute sound":"Mute sound"),i.btnMute.title=`${ze?"Unmute sound":"Mute sound"} (M)`,i.btnMutePause.textContent=`Sound: ${ze?"Off":"On"}`,ze||l.uiClick()}function J(L,Q){const ge=Og,Be=f.colliders;for(let it=0;it<Be.length;it++){const je=Be[it];ye.x>je.minX-ge&&ye.x<je.maxX+ge&&ye.z>je.minZ-ge&&ye.z<je.maxZ+ge&&(L==="x"?ye.x=Q>0?je.minX-ge:je.maxX+ge:ye.z=Q>0?je.minZ-ge:je.maxZ+ge)}}function Ce(L,Q){const ge=zr(L,Q).id;return ge==="hall"||ge==="foyer"||ge==="gallery"?"marble":ge==="conservatory"?"tile":"wood"}function ke(L){let Q=(me.has("KeyW")||me.has("ArrowUp")?1:0)-(me.has("KeyS")||me.has("ArrowDown")?1:0),ge=(me.has("KeyD")||me.has("ArrowRight")?1:0)-(me.has("KeyA")||me.has("ArrowLeft")?1:0);Q+=Ue.joyY,ge+=Ue.joyX;const Be=Math.hypot(Q,ge);Be>1&&(Q/=Be,ge/=Be);const it=ot();nt=(me.has("ShiftLeft")||me.has("ShiftRight"))&&Be>.55&&Q>.1&&!it;const Rt=it?kg:nt?hc:uc,It=Math.sin(ye.yaw),Mt=Math.cos(ye.yaw),_t=(-It*Q+Mt*ge)*Rt,nn=(-Mt*Q-It*ge)*Rt,ps=1-Math.exp(-L*(Be>.02?11:14));F.x+=(_t-F.x)*ps,F.z+=(nn-F.z)*ps,x.x*=Math.exp(-L*5.4),x.z*=Math.exp(-L*5.4);const $s=ye.x,Sn=ye.z,Dn=(F.x+x.x)*L,ms=(F.z+x.z)*L;if(Dn!==0&&(ye.x+=Dn,J("x",Dn)),ms!==0&&(ye.z+=ms,J("z",ms)),ye.x=En(ye.x,-15.35,15.35),ye.z=En(ye.z,-13.1,15.1),Ge&&f.doors.open<.58&&Math.abs(ye.x)<1.95&&ye.z>13.36&&(ye.z=13.36),he=Math.hypot(ye.x-$s,ye.z-Sn)/Math.max(L,1e-4),Be>.08&&he>.35){fe+=he*L;const gs=nt?2.15:1.62;fe>gs&&(fe-=gs,l.footstep(Ce(ye.x,ye.z)))}else fe=Math.min(fe,.5)}function We(L,Q){const ge=he>.4&&Math.hypot(F.x,F.z)>.5?En(he/uc,0,1.35):0;ve+=(ge-ve)*Math.min(1,L*8.5),ve>.015&&(be+=L*(5.2+Math.min(he,hc)*1.35));const Be=Math.sin(be*2)*.022*ve,it=Math.cos(be)*.016*ve,je=Math.sin(ye.yaw),Rt=Math.cos(ye.yaw),It=ee*.06,Mt=Math.sin(Q*47.3)*It,_t=Math.sin(Q*53.7+1.7)*It;c.position.set(ye.x+it*Rt+Mt*.4,cc+Be+_t*.22,ye.z-it*je+_t*.4),c.rotation.set(ye.pitch+_t*.8,ye.yaw+Mt*.55,Math.sin(be)*.0035*ve+Mt*.3);const nn=67+(nt&&ve>.7?5.5:0)+Ie*1.5;Math.abs(c.fov-nn)>.01&&(c.fov+=(nn-c.fov)*Math.min(1,L*6),c.updateProjectionMatrix())}function Ve(L,Q){const ge=ot();Ie+=((ge?1:0)-Ie)*Math.min(1,L*(ge?10:7)),Se&&(Me-=L*(ge?Gg:Bg)*(Ae?1.15:1),Me<=0&&(Me=0,Se=!1,l.waxLow(),U("The candle gutters out. Strike another match.",2900,"danger",!0)));const Be=mc(En(Ie,0,1)),it=Math.exp(-L*7);$.x*=it,$.y*=it;const je=Math.sin(be)*.011*ve,Rt=-Math.abs(Math.cos(be))*.013*ve+Math.sin(Q*1.35)*.0035,It=Ae?Math.sin(Q*58)*.0045:0;_.position.set(ji(.33,.105,Be)+je-$.x*38e-5+It,ji(-.405,-.292,Be)+Rt+$.y*32e-5,ji(-.6,-.505,Be)),_.rotation.set(.09+Math.sin(Q*.8)*.012+(1-Be)*.02,-.24+Be*.21,.055-Be*.055+Math.sin(be)*.009*ve+It*1.4);const Mt=.9+.1*Math.sin(Q*15.7)+.06*Math.sin(Q*27.3+1.1)+.04*Math.sin(Q*43.1+.4);if(Se){const _t=1+Be*.22+(Ae?.28:0);y.visible=!0,D.visible=!0,y.scale.set(.082*_t*(1+.06*Math.sin(Q*19.1)),.158*_t*Mt,1),y.position.set(Math.sin(Q*12.1)*.004,.372+Math.sin(Q*18.3)*.004,0),D.position.copy(y.position),D.scale.setScalar((.52+.1*Mt)*_t),D.material.opacity=(.3+.1*Mt)*(Ae?1.35:1),M.color.setHex(Ae?16773324:16769200),m.emissiveIntensity=.15+.07*Mt+Be*.08;const nn=17.5*(1+Be*.72)*(Ae?1.18:1);I.intensity=nn*(.88+.08*Math.sin(Q*13.1)+.05*Math.sin(Q*23.7+1.3)+.03*Math.sin(Q*41.3)),I.distance=ji(9.5,12.5,Be),I.color.setHex(Ae?16763274:16757610)}else y.visible=!1,D.visible=!1,m.emissiveIntensity=0,I.intensity=0}function $e(L,Q){for(const ge of k){if(ge.taken)continue;ge.group.position.y=ge.baseY+Math.sin(Q*1.8+ge.phase)*.016,ge.group.rotation.y=ge.baseRot+Math.sin(Q*.7+ge.phase)*.13,ge.book.rotation.x=Math.sin(Q*1.2+ge.phase)*.04;const Be=.5+.5*Math.sin(Q*2.4+ge.phase*1.3);ge.ring.scale.setScalar(1+.06*Be),ge.ring.material.opacity=.2+.12*Be,ge.glow.material.opacity=.26+.12*Be,ge.sparkle.position.y=.4+Math.sin(Q*2.1+ge.phase)*.07,ge.sparkle.material.opacity=.4+.35*(.5+.5*Math.sin(Q*3.2+ge.phase*2)),ge.sparkle.scale.setScalar(.16+.06*Be)}}function et(L,Q){f.update(L,Q),$e(L,Q),p(L),c.position.set(Math.sin(Q*.09+.5)*.62,1.64+Math.sin(Q*.17)*.045,10.15-Math.sin(Q*.06)*1.25),c.rotation.set(.03+Math.sin(Q*.12)*.012,Math.sin(Q*.075)*.09,0),c.fov!==61&&(c.fov=61,c.updateProjectionMatrix()),I.intensity=0}function Xe(L,Q){se+=L,Ke>0&&(Ke-=L),ee>0&&(ee=Math.max(0,ee-L*1.8)),Ye>=0&&se-Ye>6.5&&ne>0&&ne<Ji&&(ne=Math.min(Ji,ne+L*1.6)),ke(L),We(L,Q);const ge=zr(ye.x,ye.z);ge.id!==le&&(le=ge.id,Y(ge)),Ve(L,Q),f.update(L,Q),ce.set(ye.x,0,ye.z),d.update(L,Q,{playerPos:ce,roomId:le,candleLit:Se,candleRaised:ot(),sealCount:ie});const Be=d.threatInfo(ye.x,ye.z);if(Ae=Se&&ot()&&!!Be.wardingGhost,Zr(),q!=="playing"){Le();return}if(Ge&&f.doors.open>.62&&ye.z>14&&Math.abs(ye.x)<1.7){K();return}c.updateMatrixWorld(!0),y.getWorldPosition(I.position),$e(L,Q),p(L),T(L),Le();let it=0;Be.nearest&&(Be.nearest.state==="hunt"||Be.nearest.stun>0)&&(it=En(1-Math.max(0,Be.dist-1.4)/6.5,0,1));let je=it*.85;ne<40&&(je=Math.max(je,(1-ne/40)*.5)),Ae&&(je*=.55),i.danger.style.opacity=Math.min(.95,je).toFixed(2),l.update(L,{lit:Se,raised:ot(),nearestDist:Be.nearest?Be.dist:99,warding:Ae,danger:it,paused:!1,unlit:!1})}function ht(L){z=Math.min(1,z+L*.85);const Q=mc(z);c.position.y=ji(cc,.62,Q),c.rotation.x=ji(pe,-.34,Q),c.rotation.z=.3*Q}window.addEventListener("keydown",L=>{if(L.code==="KeyM"&&!L.repeat){oe();return}if(q==="title"&&(L.code==="Enter"||L.code==="NumpadEnter")){L.preventDefault(),Bn();return}if(L.code==="Escape"){if(L.repeat)return;if(q==="playing"){ui();return}if(q==="paused"&&performance.now()-Pe>300){ds();return}return}q==="playing"&&((L.code==="Space"||L.code==="ArrowUp"||L.code==="ArrowDown"||L.code==="ArrowLeft"||L.code==="ArrowRight")&&L.preventDefault(),!L.repeat&&(me.add(L.code),L.code==="KeyE"?Jn():L.code==="KeyR"?Ci():L.code==="KeyF"&&(ue=!0)))}),window.addEventListener("keyup",L=>{me.delete(L.code),L.code==="KeyF"&&(ue=!1)}),window.addEventListener("blur",()=>{me.clear(),ue=!1,He=!1,rt=null,vt=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&q==="playing"&&ui()});let rt=null;window.addEventListener("mousedown",L=>{if(!(q!=="playing"||t)){if(L.button===2){L.preventDefault(),He=!0;return}L.button===0&&(document.pointerLockElement===i.canvas?Jn():L.target===i.canvas&&(rt={x:L.clientX,y:L.clientY,moved:0}))}}),window.addEventListener("mousemove",L=>{if(!(q!=="playing"||t)){if(document.pointerLockElement===i.canvas)Qt(L.movementX||0,L.movementY||0,Lr,Lr);else if(rt){const Q=L.clientX-rt.x,ge=L.clientY-rt.y;rt.x=L.clientX,rt.y=L.clientY,rt.moved+=Math.abs(Q)+Math.abs(ge),Qt(Q,ge,Lr*1.25,Lr*1.25)}}}),window.addEventListener("mouseup",L=>{if(L.button===2&&(He=!1),L.button===0&&rt){const Q=rt.moved;rt=null,Q<6&&q==="playing"&&Jn()}}),window.addEventListener("contextmenu",L=>{L.preventDefault()});let vt=null,St=0,gt=0;i.canvas.addEventListener("pointerdown",L=>{if(!(q!=="playing"||L.pointerType==="mouse")&&vt===null){vt=L.pointerId,St=L.clientX,gt=L.clientY;try{i.canvas.setPointerCapture(L.pointerId)}catch{}}}),i.canvas.addEventListener("pointermove",L=>{if(L.pointerId!==vt)return;const Q=L.clientX-St,ge=L.clientY-gt;St=L.clientX,gt=L.clientY,Qt(Q,ge,Xg,qg)});const qe=L=>{L.pointerId===vt&&(vt=null)};i.canvas.addEventListener("pointerup",qe),i.canvas.addEventListener("pointercancel",qe),i.canvas.addEventListener("lostpointercapture",qe);const dt={pointerId:null,cx:0,cy:0,max:40};function ft(){dt.pointerId=null,Ue.joyX=0,Ue.joyY=0,i.joystick.classList.remove("active"),i.joystickKnob.style.transform="translate(0px, 0px)"}function Wt(L){if(L.pointerId!==dt.pointerId)return;const Q=L.clientX-dt.cx,ge=L.clientY-dt.cy,Be=Math.hypot(Q,ge),it=Math.min(1,Be/dt.max),je=.14;let Rt=it<=je?0:(it-je)/(1-je),It=Be>.001?Q/Be:0,Mt=Be>.001?ge/Be:0;Ue.joyX=It*Rt,Ue.joyY=-Mt*Rt;const _t=It*it*dt.max,nn=Mt*it*dt.max;i.joystickKnob.style.transform=`translate(${_t.toFixed(1)}px, ${nn.toFixed(1)}px)`}i.joystick.addEventListener("pointerdown",L=>{if(q!=="playing")return;L.preventDefault(),dt.pointerId=L.pointerId;const Q=i.joystick.getBoundingClientRect();dt.cx=Q.left+Q.width/2,dt.cy=Q.top+Q.height/2,dt.max=Q.width*.35,i.joystick.classList.add("active");try{i.joystick.setPointerCapture(L.pointerId)}catch{}Wt(L)}),i.joystick.addEventListener("pointermove",Wt),i.joystick.addEventListener("pointerup",ft),i.joystick.addEventListener("pointercancel",ft),i.joystick.addEventListener("lostpointercapture",ft),i.btnTouchUse.addEventListener("pointerdown",L=>{L.preventDefault(),q==="playing"&&Jn()}),i.btnTouchMatch.addEventListener("pointerdown",L=>{L.preventDefault(),q==="playing"&&Ci()}),i.btnTouchRaise.addEventListener("pointerdown",L=>{if(L.preventDefault(),q==="playing"){Ee=!0,i.btnTouchRaise.classList.add("active");try{i.btnTouchRaise.setPointerCapture(L.pointerId)}catch{}}});const Cn=()=>{Ee=!1,i.btnTouchRaise.classList.remove("active")};i.btnTouchRaise.addEventListener("pointerup",Cn),i.btnTouchRaise.addEventListener("pointercancel",Cn),i.btnTouchRaise.addEventListener("lostpointercapture",Cn),document.addEventListener("gesturestart",L=>L.preventDefault()),document.addEventListener("dblclick",L=>L.preventDefault()),i.btnStart.addEventListener("click",()=>Bn()),i.btnPause.addEventListener("click",()=>ui()),i.btnMute.addEventListener("click",()=>oe()),i.btnMutePause.addEventListener("click",()=>oe()),i.btnResume.addEventListener("click",()=>ds()),i.btnRestartPause.addEventListener("click",()=>Bn()),i.btnTitlePause.addEventListener("click",()=>Di()),i.btnAgainWin.addEventListener("click",()=>Bn()),i.btnTitleWin.addEventListener("click",()=>Di()),i.btnAgainLose.addEventListener("click",()=>Bn()),i.btnTitleLose.addEventListener("click",()=>Di());let kt=0,Pn=0,xt=2;function en(L){if(xt-=L,document.hidden||L>1.2||(kt+=L,Pn+=1,xt>0||Pn<4||kt<.7))return;const Q=kt/Pn;kt=0,Pn=0;let ge=r;Q>1/27&&r>.56?ge=Math.max(.55,r-.15):Q<1/56&&r<1&&(ge=Math.min(1,r+.1)),ge!==r?(r=ge,a(),xt=1.6):xt=.8}window.addEventListener("resize",()=>{const L=window.innerWidth,Q=window.innerHeight;a(),c.aspect=L/Q,c.updateProjectionMatrix()}),fs(),q="title",i.app.dataset.state="title",i.hud.classList.add("hidden"),A("title"),c.position.set(0,1.64,10.15),c.rotation.set(.03,0,0);const tn=new Pf;let zt=0;function Xt(){const L=tn.getDelta(),Q=Math.min(L,.05);if(en(L),zt+=1,q==="playing")re+=Q,Xe(Q,re);else if(q==="title")re+=Q,et(Q,re);else{const ge=Q*.22;re+=ge,f.update(ge,re),$e(ge,re),p(ge),q==="lost"&&ht(Q)}n.render(u,c)}n.setAnimationLoop(Xt),window.__emberwood={get state(){return q},snapshot(){return{state:q,x:+ye.x.toFixed(3),z:+ye.z.toFixed(3),yaw:+ye.yaw.toFixed(3),pitch:+ye.pitch.toFixed(3),room:le,health:+ne.toFixed(1),wax:+Me.toFixed(1),matches:de,seals:ie,banished:we,unlocked:Fe,opening:Ge,doorOpen:+f.doors.open.toFixed(3),candleLit:Se,raised:ot(),warding:Ae,elapsed:+se.toFixed(2),invuln:+Ke.toFixed(2),ghosts:d.ghosts.map(L=>({id:L.id,room:L.room,state:L.state,alive:L.alive,visible:L.group.visible,fade:+L.fade.toFixed(2),ward:+L.ward.toFixed(2),x:+L.pos.x.toFixed(2),z:+L.pos.z.toFixed(2)})),pickups:k.map(L=>({id:L.def.id,taken:L.taken,x:+L.x.toFixed(2),z:+L.z.toFixed(2)})),frames:zt,renderScale:+r.toFixed(2)}},teleport(L,Q,ge,Be){ye.x=L,ye.z=Q,typeof ge=="number"&&(ye.yaw=ge),typeof Be=="number"&&(ye.pitch=Be),F.x=0,F.z=0,x.x=0,x.z=0},look(L,Q){typeof L=="number"&&(ye.yaw=L),typeof Q=="number"&&(ye.pitch=En(Q,-1.12,1.12))},giveMatches(L=3){de+=L},setRaise(L){Je=!!L},strike:()=>Ci(),interact:()=>Jn(),start:()=>Bn(),pause:()=>ui(),resume:()=>ds(),title:()=>Di(),restart:()=>Bn(),pickups:()=>k.map(L=>({id:L.def.id,room:L.roomId,label:L.label,x:L.x,z:L.z})),ghostDefs:()=>d.ghosts.map(L=>({id:L.id,room:L.room,homeX:L.home.x,homeZ:L.home.z})),colliders:()=>f.colliders.map(L=>({minX:L.minX,maxX:L.maxX,minZ:L.minZ,maxZ:L.maxZ})),rooms:()=>f.rooms.map(L=>({id:L.id,label:L.label,minX:L.minX,maxX:L.maxX,minZ:L.minZ,maxZ:L.maxZ}))}}try{Kg()}catch(i){console.error("[Emberwood] boot failed:",i);const e=document.getElementById("fatal"),t=document.getElementById("fatal-text");e&&t&&(e.classList.remove("hidden"),t.textContent="Something went wrong while opening the manor: "+(i&&i.message?i.message:String(i)))}
