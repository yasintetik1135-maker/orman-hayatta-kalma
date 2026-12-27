(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pa="170",Gl=0,ka=1,Vl=2,tl=1,el=2,vn=3,Un=0,Se=1,tn=2,In=0,Si=1,Ba=2,Oa=3,za=4,Wl=5,Yn=100,Xl=101,ql=102,Yl=103,$l=104,Kl=200,jl=201,Zl=202,Jl=203,Cr=204,Rr=205,Ql=206,tc=207,ec=208,nc=209,ic=210,sc=211,rc=212,ac=213,oc=214,Pr=0,Lr=1,Ir=2,Ti=3,Dr=4,Ur=5,Nr=6,Fr=7,nl=0,lc=1,cc=2,Dn=0,hc=1,uc=2,dc=3,il=4,fc=5,pc=6,mc=7,sl=300,Ai=301,Ci=302,kr=303,Br=304,Vs=306,Zn=1e3,Kn=1001,Or=1002,Ge=1003,gc=1004,ns=1005,on=1006,Ks=1007,jn=1008,yn=1009,rl=1010,al=1011,ji=1012,ma=1013,Jn=1014,ln=1015,Ji=1016,ga=1017,_a=1018,Ri=1020,ol=35902,ll=1021,cl=1022,nn=1023,hl=1024,ul=1025,bi=1026,Pi=1027,va=1028,xa=1029,dl=1030,Ma=1031,ya=1033,Is=33776,Ds=33777,Us=33778,Ns=33779,zr=35840,Hr=35841,Gr=35842,Vr=35843,Wr=36196,Xr=37492,qr=37496,Yr=37808,$r=37809,Kr=37810,jr=37811,Zr=37812,Jr=37813,Qr=37814,ta=37815,ea=37816,na=37817,ia=37818,sa=37819,ra=37820,aa=37821,Fs=36492,oa=36494,la=36495,fl=36283,ca=36284,ha=36285,ua=36286,_c=3200,vc=3201,pl=0,xc=1,Pn="",Ne="srgb",Ii="srgb-linear",Ws="linear",Jt="srgb",si=7680,Ha=519,Mc=512,yc=513,Sc=514,ml=515,bc=516,wc=517,Ec=518,Tc=519,Ga=35044,Ac=35048,Va="300 es",xn=2e3,Bs=2001;class Di{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wa=1234567;const $i=Math.PI/180,Zi=180/Math.PI;function Ui(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Me[s&255]+Me[s>>8&255]+Me[s>>16&255]+Me[s>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]).toLowerCase()}function Pe(s,t,e){return Math.max(t,Math.min(e,s))}function Sa(s,t){return(s%t+t)%t}function Cc(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Rc(s,t,e){return s!==t?(e-s)/(t-s):0}function Ki(s,t,e){return(1-e)*s+e*t}function Pc(s,t,e,n){return Ki(s,t,1-Math.exp(-e*n))}function Lc(s,t=1){return t-Math.abs(Sa(s,t*2)-t)}function Ic(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Dc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Uc(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Nc(s,t){return s+Math.random()*(t-s)}function Fc(s){return s*(.5-Math.random())}function kc(s){s!==void 0&&(Wa=s);let t=Wa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bc(s){return s*$i}function Oc(s){return s*Zi}function zc(s){return(s&s-1)===0&&s!==0}function Hc(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Gc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Vc(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*c,l*d,l*f,o*h);break;case"YZY":s.set(l*f,o*c,l*d,o*h);break;case"ZXZ":s.set(l*d,l*f,o*c,o*h);break;case"XZX":s.set(o*c,l*g,l*p,o*h);break;case"YXY":s.set(l*p,o*c,l*g,o*h);break;case"ZYZ":s.set(l*g,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const cn={DEG2RAD:$i,RAD2DEG:Zi,generateUUID:Ui,clamp:Pe,euclideanModulo:Sa,mapLinear:Cc,inverseLerp:Rc,lerp:Ki,damp:Pc,pingpong:Lc,smoothstep:Ic,smootherstep:Dc,randInt:Uc,randFloat:Nc,randFloatSpread:Fc,seededRandom:kc,degToRad:Bc,radToDeg:Oc,isPowerOfTwo:zc,ceilPowerOfTwo:Hc,floorPowerOfTwo:Gc,setQuaternionFromProperEuler:Vc,normalize:Ae,denormalize:Mi};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dt{constructor(t,e,n,i,r,a,o,l,h){Dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h)}set(t,e,n,i,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],f=n[2],p=n[5],g=n[8],_=i[0],m=i[3],u=i[6],x=i[1],b=i[4],v=i[7],R=i[2],T=i[5],A=i[8];return r[0]=a*_+o*x+l*R,r[3]=a*m+o*b+l*T,r[6]=a*u+o*v+l*A,r[1]=h*_+c*x+d*R,r[4]=h*m+c*b+d*T,r[7]=h*u+c*v+d*A,r[2]=f*_+p*x+g*R,r[5]=f*m+p*b+g*T,r[8]=f*u+p*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,f=o*l-c*r,p=h*r-a*l,g=e*d+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*h-c*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(c*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=p*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(js.makeScale(t,e)),this}rotate(t){return this.premultiply(js.makeRotation(-t)),this}translate(t,e){return this.premultiply(js.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const js=new Dt;function gl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Os(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wc(){const s=Os("canvas");return s.style.display="block",s}const Xa={};function qi(s){s in Xa||(Xa[s]=!0,console.warn(s))}function Xc(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qc(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qt={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Jt&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Jt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Ws:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const qa=[.64,.33,.3,.6,.15,.06],Ya=[.2126,.7152,.0722],$a=[.3127,.329],Ka=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ja=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[Ii]:{primaries:qa,whitePoint:$a,transfer:Ws,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:Ya,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:qa,whitePoint:$a,transfer:Jt,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:Ya,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let ri;class $c{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ri===void 0&&(ri=Os("canvas")),ri.width=t.width,ri.height=t.height;const n=ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Os("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Mn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mn(e[n]/255)*255):e[n]=Mn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kc=0;class _l{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Zs(i[a].image)):r.push(Zs(i[a]))}else r=Zs(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Zs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$c.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jc=0;class be extends Di{constructor(t=be.DEFAULT_IMAGE,e=be.DEFAULT_MAPPING,n=Kn,i=Kn,r=on,a=jn,o=nn,l=yn,h=be.DEFAULT_ANISOTROPY,c=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=Ui(),this.name="",this.source=new _l(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zn:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zn:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=sl;be.DEFAULT_ANISOTROPY=1;class Qt{constructor(t=0,e=0,n=0,i=1){Qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,h=l[0],c=l[4],d=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(h+1)/2,v=(p+1)/2,R=(u+1)/2,T=(c+f)/4,A=(d+_)/4,C=(g+m)/4;return b>v&&b>R?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=A/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=A/r,i=C/r),this.set(n,i,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-_)/x,this.z=(f-c)/x,this.w=Math.acos((h+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zc extends Di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new _l(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Zc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vl extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jc extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],d=n[i+3];const f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==f||h!==p||c!==g){let m=1-o;const u=l*f+h*p+c*g+d*_,x=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){const R=Math.sqrt(b),T=Math.atan2(R,u*x);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}const v=o*x;if(l=l*m+f*v,h=h*m+p*v,c=c*m+g*v,d=d*m+_*v,m===1-o){const R=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=R,h*=R,c*=R,d*=R}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+c*d+l*p-h*f,t[e+1]=l*g+c*f+h*d-o*p,t[e+2]=h*g+c*p+o*f-l*d,t[e+3]=c*g-o*d-l*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),d=o(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*c*d+h*p*g,this._y=h*p*d-f*c*g,this._z=h*c*g+f*p*d,this._w=h*c*d-f*p*g;break;case"YXZ":this._x=f*c*d+h*p*g,this._y=h*p*d-f*c*g,this._z=h*c*g-f*p*d,this._w=h*c*d+f*p*g;break;case"ZXY":this._x=f*c*d-h*p*g,this._y=h*p*d+f*c*g,this._z=h*c*g+f*p*d,this._w=h*c*d-f*p*g;break;case"ZYX":this._x=f*c*d-h*p*g,this._y=h*p*d+f*c*g,this._z=h*c*g-f*p*d,this._w=h*c*d+f*p*g;break;case"YZX":this._x=f*c*d+h*p*g,this._y=h*p*d+f*c*g,this._z=h*c*g-f*p*d,this._w=h*c*d-f*p*g;break;case"XZY":this._x=f*c*d-h*p*g,this._y=h*p*d-f*c*g,this._z=h*c*g+f*p*d,this._w=h*c*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],f=n+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-i)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(c-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+h)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-h)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Za.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Za.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),c=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=i+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Js.copy(this).projectOnVector(t),this.sub(Js)}reflect(t){return this.sub(Js.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Js=new L,Za=new Qi;class ti{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ze):Ze.fromBufferAttribute(r,a),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),is.copy(n.boundingBox)),is.applyMatrix4(t.matrixWorld),this.union(is)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bi),ss.subVectors(this.max,Bi),ai.subVectors(t.a,Bi),oi.subVectors(t.b,Bi),li.subVectors(t.c,Bi),wn.subVectors(oi,ai),En.subVectors(li,oi),Bn.subVectors(ai,li);let e=[0,-wn.z,wn.y,0,-En.z,En.y,0,-Bn.z,Bn.y,wn.z,0,-wn.x,En.z,0,-En.x,Bn.z,0,-Bn.x,-wn.y,wn.x,0,-En.y,En.x,0,-Bn.y,Bn.x,0];return!Qs(e,ai,oi,li,ss)||(e=[1,0,0,0,1,0,0,0,1],!Qs(e,ai,oi,li,ss))?!1:(rs.crossVectors(wn,En),e=[rs.x,rs.y,rs.z],Qs(e,ai,oi,li,ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fn=[new L,new L,new L,new L,new L,new L,new L,new L],Ze=new L,is=new ti,ai=new L,oi=new L,li=new L,wn=new L,En=new L,Bn=new L,Bi=new L,ss=new L,rs=new L,On=new L;function Qs(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){On.fromArray(s,r);const o=i.x*Math.abs(On.x)+i.y*Math.abs(On.y)+i.z*Math.abs(On.z),l=t.dot(On),h=e.dot(On),c=n.dot(On);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Qc=new ti,Oi=new L,tr=new L;class ei{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oi.subVectors(t,this.center);const e=Oi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Oi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oi.copy(t.center).add(tr)),this.expandByPoint(Oi.copy(t.center).sub(tr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pn=new L,er=new L,as=new L,Tn=new L,nr=new L,os=new L,ir=new L;class ba{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){er.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),Tn.copy(this.origin).sub(er);const r=t.distanceTo(e)*.5,a=-this.direction.dot(as),o=Tn.dot(this.direction),l=-Tn.dot(as),h=Tn.lengthSq(),c=Math.abs(1-a*a);let d,f,p,g;if(c>0)if(d=a*l-o,f=a*o-l,g=r*c,d>=0)if(f>=-g)if(f<=g){const _=1/c;d*=_,f*=_,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+h}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+h;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+h;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+h):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+h):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+h);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(er).addScaledVector(as,f),p}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),i=pn.dot(pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,i=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,i=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,i,r){nr.subVectors(e,t),os.subVectors(n,t),ir.crossVectors(nr,os);let a=this.direction.dot(ir),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Tn.subVectors(this.origin,t);const l=o*this.direction.dot(os.crossVectors(Tn,os));if(l<0)return null;const h=o*this.direction.dot(nr.cross(Tn));if(h<0||l+h>a)return null;const c=-o*Tn.dot(ir);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,i,r,a,o,l,h,c,d,f,p,g,_,m){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h,c,d,f,p,g,_,m)}set(t,e,n,i,r,a,o,l,h,c,d,f,p,g,_,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=h,u[6]=c,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*c,p=a*d,g=o*c,_=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=p+g*h,e[5]=f-_*h,e[9]=-o*l,e[2]=_-f*h,e[6]=g+p*h,e[10]=a*l}else if(t.order==="YXZ"){const f=l*c,p=l*d,g=h*c,_=h*d;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*c,p=l*d,g=h*c,_=h*d;e[0]=f-_*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*c,e[9]=_-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*c,p=a*d,g=o*c,_=o*d;e[0]=l*c,e[4]=g*h-p,e[8]=f*h+_,e[1]=l*d,e[5]=_*h+f,e[9]=p*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=_-f*d,e[8]=g*d+p,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*d+g,e[10]=f-_*d}else if(t.order==="XZY"){const f=a*l,p=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=f*d+_,e[5]=a*c,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*c,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(th,t,eh)}lookAt(t,e,n){const i=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),An.crossVectors(n,ze),An.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),An.crossVectors(n,ze)),An.normalize(),ls.crossVectors(ze,An),i[0]=An.x,i[4]=ls.x,i[8]=ze.x,i[1]=An.y,i[5]=ls.y,i[9]=ze.y,i[2]=An.z,i[6]=ls.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],u=n[14],x=n[3],b=n[7],v=n[11],R=n[15],T=i[0],A=i[4],C=i[8],w=i[12],y=i[1],P=i[5],z=i[9],k=i[13],W=i[2],$=i[6],V=i[10],Z=i[14],H=i[3],st=i[7],ht=i[11],bt=i[15];return r[0]=a*T+o*y+l*W+h*H,r[4]=a*A+o*P+l*$+h*st,r[8]=a*C+o*z+l*V+h*ht,r[12]=a*w+o*k+l*Z+h*bt,r[1]=c*T+d*y+f*W+p*H,r[5]=c*A+d*P+f*$+p*st,r[9]=c*C+d*z+f*V+p*ht,r[13]=c*w+d*k+f*Z+p*bt,r[2]=g*T+_*y+m*W+u*H,r[6]=g*A+_*P+m*$+u*st,r[10]=g*C+_*z+m*V+u*ht,r[14]=g*w+_*k+m*Z+u*bt,r[3]=x*T+b*y+v*W+R*H,r[7]=x*A+b*P+v*$+R*st,r[11]=x*C+b*z+v*V+R*ht,r[15]=x*w+b*k+v*Z+R*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+r*l*d-i*h*d-r*o*f+n*h*f+i*o*p-n*l*p)+_*(+e*l*p-e*h*f+r*a*f-i*a*p+i*h*c-r*l*c)+m*(+e*h*d-e*o*p-r*a*d+n*a*p+r*o*c-n*h*c)+u*(-i*o*c-e*l*d+e*o*f+i*a*d-n*a*f+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],u=t[15],x=d*m*h-_*f*h+_*l*p-o*m*p-d*l*u+o*f*u,b=g*f*h-c*m*h-g*l*p+a*m*p+c*l*u-a*f*u,v=c*_*h-g*d*h+g*o*p-a*_*p-c*o*u+a*d*u,R=g*d*l-c*_*l-g*o*f+a*_*f+c*o*m-a*d*m,T=e*x+n*b+i*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(_*f*r-d*m*r-_*i*p+n*m*p+d*i*u-n*f*u)*A,t[2]=(o*m*r-_*l*r+_*i*h-n*m*h-o*i*u+n*l*u)*A,t[3]=(d*l*r-o*f*r-d*i*h+n*f*h+o*i*p-n*l*p)*A,t[4]=b*A,t[5]=(c*m*r-g*f*r+g*i*p-e*m*p-c*i*u+e*f*u)*A,t[6]=(g*l*r-a*m*r-g*i*h+e*m*h+a*i*u-e*l*u)*A,t[7]=(a*f*r-c*l*r+c*i*h-e*f*h-a*i*p+e*l*p)*A,t[8]=v*A,t[9]=(g*d*r-c*_*r-g*n*p+e*_*p+c*n*u-e*d*u)*A,t[10]=(a*_*r-g*o*r+g*n*h-e*_*h-a*n*u+e*o*u)*A,t[11]=(c*o*r-a*d*r-c*n*h+e*d*h+a*n*p-e*o*p)*A,t[12]=R*A,t[13]=(c*_*i-g*d*i+g*n*f-e*_*f-c*n*m+e*d*m)*A,t[14]=(g*o*i-a*_*i-g*n*l+e*_*l+a*n*m-e*o*m)*A,t[15]=(a*d*i-c*o*i+c*n*l-e*d*l-a*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,f=r*h,p=r*c,g=r*d,_=a*c,m=a*d,u=o*d,x=l*h,b=l*c,v=l*d,R=n.x,T=n.y,A=n.z;return i[0]=(1-(_+u))*R,i[1]=(p+v)*R,i[2]=(g-b)*R,i[3]=0,i[4]=(p-v)*T,i[5]=(1-(f+u))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(g+b)*A,i[9]=(m-x)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ci.set(i[0],i[1],i[2]).length();const a=ci.set(i[4],i[5],i[6]).length(),o=ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Je.copy(this);const h=1/r,c=1/a,d=1/o;return Je.elements[0]*=h,Je.elements[1]*=h,Je.elements[2]*=h,Je.elements[4]*=c,Je.elements[5]*=c,Je.elements[6]*=c,Je.elements[8]*=d,Je.elements[9]*=d,Je.elements[10]*=d,e.setFromRotationMatrix(Je),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=xn){const l=this.elements,h=2*r/(e-t),c=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let p,g;if(o===xn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Bs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=xn){const l=this.elements,h=1/(e-t),c=1/(n-i),d=1/(a-r),f=(e+t)*h,p=(n+i)*c;let g,_;if(o===xn)g=(a+r)*d,_=-2*d;else if(o===Bs)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ci=new L,Je=new te,th=new L(0,0,0),eh=new L(1,1,1),An=new L,ls=new L,ze=new L,Ja=new te,Qa=new Qi;class hn{constructor(t=0,e=0,n=0,i=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],d=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ja.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ja,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qa.setFromEuler(this),this.setFromQuaternion(Qa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nh=0;const to=new L,hi=new Qi,mn=new te,cs=new L,zi=new L,ih=new L,sh=new Qi,eo=new L(1,0,0),no=new L(0,1,0),io=new L(0,0,1),so={type:"added"},rh={type:"removed"},ui={type:"childadded",child:null},sr={type:"childremoved",child:null};class de extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new L,e=new hn,n=new Qi,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Dt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(eo,t)}rotateY(t){return this.rotateOnAxis(no,t)}rotateZ(t){return this.rotateOnAxis(io,t)}translateOnAxis(t,e){return to.copy(t).applyQuaternion(this.quaternion),this.position.add(to.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eo,t)}translateY(t){return this.translateOnAxis(no,t)}translateZ(t){return this.translateOnAxis(io,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cs.copy(t):cs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(zi,cs,this.up):mn.lookAt(cs,zi,this.up),this.quaternion.setFromRotationMatrix(mn),i&&(mn.extractRotation(i.matrixWorld),hi.setFromRotationMatrix(mn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(so),ui.child=t,this.dispatchEvent(ui),ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rh),sr.child=t,this.dispatchEvent(sr),sr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(so),ui.child=t,this.dispatchEvent(ui),ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,t,ih),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,sh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}de.DEFAULT_UP=new L(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new L,gn=new L,rr=new L,_n=new L,di=new L,fi=new L,ro=new L,ar=new L,or=new L,lr=new L,cr=new Qt,hr=new Qt,ur=new Qt;class en{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qe.subVectors(t,e),i.cross(Qe);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Qe.subVectors(i,e),gn.subVectors(n,e),rr.subVectors(t,e);const a=Qe.dot(Qe),o=Qe.dot(gn),l=Qe.dot(rr),h=gn.dot(gn),c=gn.dot(rr),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(h*l-o*c)*f,g=(a*c-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return cr.setScalar(0),hr.setScalar(0),ur.setScalar(0),cr.fromBufferAttribute(t,e),hr.fromBufferAttribute(t,n),ur.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(cr,r.x),a.addScaledVector(hr,r.y),a.addScaledVector(ur,r.z),a}static isFrontFacing(t,e,n,i){return Qe.subVectors(n,e),gn.subVectors(t,e),Qe.cross(gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Qe.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return en.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;di.subVectors(i,n),fi.subVectors(r,n),ar.subVectors(t,n);const l=di.dot(ar),h=fi.dot(ar);if(l<=0&&h<=0)return e.copy(n);or.subVectors(t,i);const c=di.dot(or),d=fi.dot(or);if(c>=0&&d<=c)return e.copy(i);const f=l*d-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(di,a);lr.subVectors(t,r);const p=di.dot(lr),g=fi.dot(lr);if(g>=0&&p<=g)return e.copy(r);const _=p*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(fi,o);const m=c*g-p*d;if(m<=0&&d-c>=0&&p-g>=0)return ro.subVectors(r,i),o=(d-c)/(d-c+(p-g)),e.copy(i).addScaledVector(ro,o);const u=1/(m+_+f);return a=_*u,o=f*u,e.copy(n).addScaledVector(di,a).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function dr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=qt.workingColorSpace){if(t=Sa(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dr(a,r,t+1/3),this.g=dr(a,r,t),this.b=dr(a,r,t-1/3)}return qt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=Ml[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return qt.fromWorkingColorSpace(ye.copy(this),t),Math.round(Pe(ye.r*255,0,255))*65536+Math.round(Pe(ye.g*255,0,255))*256+Math.round(Pe(ye.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(ye.copy(this),e);const n=ye.r,i=ye.g,r=ye.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=Ne){qt.fromWorkingColorSpace(ye.copy(this),t);const e=ye.r,n=ye.g,i=ye.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(hs);const n=Ki(Cn.h,hs.h,e),i=Ki(Cn.s,hs.s,e),r=Ki(Cn.l,hs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ye=new pt;pt.NAMES=Ml;let ah=0;class ni extends Di{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Ui(),this.name="",this.blending=Si,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=Rr,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cr&&(n.blendSrc=this.blendSrc),this.blendDst!==Rr&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ha&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ke extends ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fe=new L,us=new kt;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)us.fromBufferAttribute(this,e),us.applyMatrix3(t),this.setXY(e,us.x,us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ga&&(t.usage=this.usage),t}}class yl extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sl extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let oh=0;const Xe=new te,fr=new de,pi=new L,He=new ti,Hi=new ti,_e=new L;class we extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gl(t)?Sl:yl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return fr.lookAt(t),fr.updateMatrix(),this.applyMatrix4(fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pi).negate(),this.translate(pi.x,pi.y,pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Hi.setFromBufferAttribute(o),this.morphTargetsRelative?(_e.addVectors(He.min,Hi.min),He.expandByPoint(_e),_e.addVectors(He.max,Hi.max),He.expandByPoint(_e)):(He.expandByPoint(Hi.min),He.expandByPoint(Hi.max))}He.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)_e.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(_e));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)_e.fromBufferAttribute(o,h),l&&(pi.fromBufferAttribute(t,h),_e.add(pi)),i=Math.max(i,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;const h=new L,c=new L,d=new L,f=new kt,p=new kt,g=new kt,_=new L,m=new L;function u(C,w,y){h.fromBufferAttribute(n,C),c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),c.sub(h),d.sub(h),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(P),o[C].add(_),o[w].add(_),o[y].add(_),l[C].add(m),l[w].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,w=x.length;C<w;++C){const y=x[C],P=y.start,z=y.count;for(let k=P,W=P+z;k<W;k+=3)u(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const b=new L,v=new L,R=new L,T=new L;function A(C){R.fromBufferAttribute(i,C),T.copy(R);const w=o[C];b.copy(w),b.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(T,w);const P=v.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,P)}for(let C=0,w=x.length;C<w;++C){const y=x[C],P=y.start,z=y.count;for(let k=P,W=P+z;k<W;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,a=new L,o=new L,l=new L,h=new L,c=new L,d=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),c.subVectors(a,r),d.subVectors(i,r),c.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),d.subVectors(i,r),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,d=o.normalized,f=new h.constructor(l.length*c);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let u=0;u<c;u++)f[g++]=h[p++]}return new Be(f,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){const f=h[c],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,f=h.length;d<f;d++){const p=h[d];c.push(p.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],d=r[h];for(let f=0,p=d.length;f<p;f++)c.push(d[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ao=new te,zn=new ba,ds=new ei,oo=new L,fs=new L,ps=new L,ms=new L,pr=new L,gs=new L,lo=new L,_s=new L;class Y extends de{constructor(t=new we,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){gs.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],d=r[l];c!==0&&(pr.fromBufferAttribute(d,t),a?gs.addScaledVector(pr,c):gs.addScaledVector(pr.sub(e),c))}e.add(gs)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(r),zn.copy(t.ray).recast(t.near),!(ds.containsPoint(zn.origin)===!1&&(zn.intersectSphere(ds,oo)===null||zn.origin.distanceToSquared(oo)>(t.far-t.near)**2))&&(ao.copy(r).invert(),zn.copy(t.ray).applyMatrix4(ao),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],u=a[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,R=b;v<R;v+=3){const T=o.getX(v),A=o.getX(v+1),C=o.getX(v+2);i=vs(this,u,t,n,h,c,d,T,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const x=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=vs(this,a,t,n,h,c,d,x,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],u=a[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,R=b;v<R;v+=3){const T=v,A=v+1,C=v+2;i=vs(this,u,t,n,h,c,d,T,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const x=m,b=m+1,v=m+2;i=vs(this,a,t,n,h,c,d,x,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function lh(s,t,e,n,i,r,a,o){let l;if(t.side===Se?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Un,o),l===null)return null;_s.copy(o),_s.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(_s);return h<e.near||h>e.far?null:{distance:h,point:_s.clone(),object:s}}function vs(s,t,e,n,i,r,a,o,l,h){s.getVertexPosition(o,fs),s.getVertexPosition(l,ps),s.getVertexPosition(h,ms);const c=lh(s,t,e,n,fs,ps,ms,lo);if(c){const d=new L;en.getBarycoord(lo,fs,ps,ms,d),i&&(c.uv=en.getInterpolatedAttribute(i,o,l,h,d,new kt)),r&&(c.uv1=en.getInterpolatedAttribute(r,o,l,h,d,new kt)),a&&(c.normal=en.getInterpolatedAttribute(a,o,l,h,d,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:h,normal:new L,materialIndex:0};en.getNormal(fs,ps,ms,f.normal),c.face=f,c.barycoord=d}return c}class St extends we{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(d,2));function g(_,m,u,x,b,v,R,T,A,C,w){const y=v/A,P=R/C,z=v/2,k=R/2,W=T/2,$=A+1,V=C+1;let Z=0,H=0;const st=new L;for(let ht=0;ht<V;ht++){const bt=ht*P-k;for(let Bt=0;Bt<$;Bt++){const ee=Bt*y-z;st[_]=ee*x,st[m]=bt*b,st[u]=W,h.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[u]=T>0?1:-1,c.push(st.x,st.y,st.z),d.push(Bt/A),d.push(1-ht/C),Z+=1}}for(let ht=0;ht<C;ht++)for(let bt=0;bt<A;bt++){const Bt=f+bt+$*ht,ee=f+bt+$*(ht+1),q=f+(bt+1)+$*(ht+1),et=f+(bt+1)+$*ht;l.push(Bt,ee,et),l.push(ee,q,et),H+=6}o.addGroup(p,H,w),p+=H,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new St(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Li(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ce(s){const t={};for(let e=0;e<s.length;e++){const n=Li(s[e]);for(const i in n)t[i]=n[i]}return t}function ch(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const hh={clone:Li,merge:Ce};var uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uh,this.fragmentShader=dh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=ch(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wl extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Rn=new L,co=new kt,ho=new kt;class Fe extends wl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($i*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan($i*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z)}getViewSize(t,e){return this.getViewBounds(t,co,ho),e.subVectors(ho,co)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($i*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mi=-90,gi=1;class fh extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Fe(mi,gi,t,e);i.layers=this.layers,this.add(i);const r=new Fe(mi,gi,t,e);r.layers=this.layers,this.add(r);const a=new Fe(mi,gi,t,e);a.layers=this.layers,this.add(a);const o=new Fe(mi,gi,t,e);o.layers=this.layers,this.add(o);const l=new Fe(mi,gi,t,e);l.layers=this.layers,this.add(l);const h=new Fe(mi,gi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class El extends be{constructor(t,e,n,i,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ph extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new El(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new St(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:In});r.uniforms.tEquirect.value=e;const a=new Y(i,r),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=on),new fh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const mr=new L,mh=new L,gh=new Dt;class Xn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=mr.subVectors(n,e).cross(mh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(mr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gh.getNormalMatrix(t),i=this.coplanarPoint(mr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hn=new ei,xs=new L;class wa{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],h=i[4],c=i[5],d=i[6],f=i[7],p=i[8],g=i[9],_=i[10],m=i[11],u=i[12],x=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-r,f-h,m-p,v-u).normalize(),n[1].setComponents(l+r,f+h,m+p,v+u).normalize(),n[2].setComponents(l+a,f+c,m+g,v+x).normalize(),n[3].setComponents(l-a,f-c,m-g,v-x).normalize(),n[4].setComponents(l-o,f-d,m-_,v-b).normalize(),e===xn)n[5].setComponents(l+o,f+d,m+_,v+b).normalize();else if(e===Bs)n[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(xs.x=i.normal.x>0?t.max.x:t.min.x,xs.y=i.normal.y>0?t.max.y:t.min.y,xs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(xs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Tl(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function _h(s){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){const c=l.array,d=l.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,c);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];s.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:r,update:a}}class Fn extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,d=t/o,f=e/l,p=[],g=[],_=[],m=[];for(let u=0;u<c;u++){const x=u*f-a;for(let b=0;b<h;b++){const v=b*d-r;g.push(v,-x,0),_.push(0,0,1),m.push(b/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let x=0;x<o;x++){const b=x+h*u,v=x+h*(u+1),R=x+1+h*(u+1),T=x+1+h*u;p.push(b,v,T),p.push(v,R,T)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.widthSegments,t.heightSegments)}}var vh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xh=`#ifdef USE_ALPHAHASH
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
#endif`,Mh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wh=`#ifdef USE_AOMAP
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
#endif`,Eh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Th=`#ifdef USE_BATCHING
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
#endif`,Ah=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ph=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lh=`#ifdef USE_IRIDESCENCE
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
#endif`,Ih=`#ifdef USE_BUMPMAP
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
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Oh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hh=`#define PI 3.141592653589793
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
} // validated`,Gh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vh=`vec3 transformedNormal = objectNormal;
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
#endif`,Wh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$h="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jh=`#ifdef USE_ENVMAP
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
#endif`,Zh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tu=`#ifdef USE_ENVMAP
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
#endif`,eu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,su=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ru=`#ifdef USE_GRADIENTMAP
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
}`,au=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ou=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cu=`uniform bool receiveShadow;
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
#endif`,hu=`#ifdef USE_ENVMAP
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
#endif`,uu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mu=`PhysicalMaterial material;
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
#endif`,gu=`struct PhysicalMaterial {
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
}`,_u=`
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
#endif`,vu=`#if defined( RE_IndirectDiffuse )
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
#endif`,xu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Su=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Au=`#if defined( USE_POINTS_UV )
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
#endif`,Cu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ru=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Iu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Du=`#ifdef USE_MORPHTARGETS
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
#endif`,Uu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ou=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zu=`#ifdef USE_NORMALMAP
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
#endif`,Hu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$u=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ku=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ju=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ju=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ed=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nd=`float getShadowMask() {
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
}`,id=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sd=`#ifdef USE_SKINNING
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
#endif`,rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ad=`#ifdef USE_SKINNING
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
#endif`,od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ld=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ud=`#ifdef USE_TRANSMISSION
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
#endif`,dd=`#ifdef USE_TRANSMISSION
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
#endif`,fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _d=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vd=`uniform sampler2D t2D;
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Md=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bd=`#include <common>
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
}`,wd=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ed=`#define DISTANCE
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
}`,Td=`#define DISTANCE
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
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rd=`uniform float scale;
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
}`,Pd=`uniform vec3 diffuse;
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
}`,Ld=`#include <common>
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
}`,Id=`uniform vec3 diffuse;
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
}`,Dd=`#define LAMBERT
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
}`,Ud=`#define LAMBERT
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
}`,Nd=`#define MATCAP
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
}`,Fd=`#define MATCAP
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
}`,kd=`#define NORMAL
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
}`,Bd=`#define NORMAL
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
}`,Od=`#define PHONG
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
}`,zd=`#define PHONG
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
}`,Hd=`#define STANDARD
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
}`,Gd=`#define STANDARD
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
}`,Vd=`#define TOON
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
}`,Wd=`#define TOON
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
}`,Xd=`uniform float size;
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
}`,qd=`uniform vec3 diffuse;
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
}`,Yd=`#include <common>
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
}`,$d=`uniform vec3 color;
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
}`,Kd=`uniform float rotation;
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
}`,jd=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:vh,alphahash_pars_fragment:xh,alphamap_fragment:Mh,alphamap_pars_fragment:yh,alphatest_fragment:Sh,alphatest_pars_fragment:bh,aomap_fragment:wh,aomap_pars_fragment:Eh,batching_pars_vertex:Th,batching_vertex:Ah,begin_vertex:Ch,beginnormal_vertex:Rh,bsdfs:Ph,iridescence_fragment:Lh,bumpmap_pars_fragment:Ih,clipping_planes_fragment:Dh,clipping_planes_pars_fragment:Uh,clipping_planes_pars_vertex:Nh,clipping_planes_vertex:Fh,color_fragment:kh,color_pars_fragment:Bh,color_pars_vertex:Oh,color_vertex:zh,common:Hh,cube_uv_reflection_fragment:Gh,defaultnormal_vertex:Vh,displacementmap_pars_vertex:Wh,displacementmap_vertex:Xh,emissivemap_fragment:qh,emissivemap_pars_fragment:Yh,colorspace_fragment:$h,colorspace_pars_fragment:Kh,envmap_fragment:jh,envmap_common_pars_fragment:Zh,envmap_pars_fragment:Jh,envmap_pars_vertex:Qh,envmap_physical_pars_fragment:hu,envmap_vertex:tu,fog_vertex:eu,fog_pars_vertex:nu,fog_fragment:iu,fog_pars_fragment:su,gradientmap_pars_fragment:ru,lightmap_pars_fragment:au,lights_lambert_fragment:ou,lights_lambert_pars_fragment:lu,lights_pars_begin:cu,lights_toon_fragment:uu,lights_toon_pars_fragment:du,lights_phong_fragment:fu,lights_phong_pars_fragment:pu,lights_physical_fragment:mu,lights_physical_pars_fragment:gu,lights_fragment_begin:_u,lights_fragment_maps:vu,lights_fragment_end:xu,logdepthbuf_fragment:Mu,logdepthbuf_pars_fragment:yu,logdepthbuf_pars_vertex:Su,logdepthbuf_vertex:bu,map_fragment:wu,map_pars_fragment:Eu,map_particle_fragment:Tu,map_particle_pars_fragment:Au,metalnessmap_fragment:Cu,metalnessmap_pars_fragment:Ru,morphinstance_vertex:Pu,morphcolor_vertex:Lu,morphnormal_vertex:Iu,morphtarget_pars_vertex:Du,morphtarget_vertex:Uu,normal_fragment_begin:Nu,normal_fragment_maps:Fu,normal_pars_fragment:ku,normal_pars_vertex:Bu,normal_vertex:Ou,normalmap_pars_fragment:zu,clearcoat_normal_fragment_begin:Hu,clearcoat_normal_fragment_maps:Gu,clearcoat_pars_fragment:Vu,iridescence_pars_fragment:Wu,opaque_fragment:Xu,packing:qu,premultiplied_alpha_fragment:Yu,project_vertex:$u,dithering_fragment:Ku,dithering_pars_fragment:ju,roughnessmap_fragment:Zu,roughnessmap_pars_fragment:Ju,shadowmap_pars_fragment:Qu,shadowmap_pars_vertex:td,shadowmap_vertex:ed,shadowmask_pars_fragment:nd,skinbase_vertex:id,skinning_pars_vertex:sd,skinning_vertex:rd,skinnormal_vertex:ad,specularmap_fragment:od,specularmap_pars_fragment:ld,tonemapping_fragment:cd,tonemapping_pars_fragment:hd,transmission_fragment:ud,transmission_pars_fragment:dd,uv_pars_fragment:fd,uv_pars_vertex:pd,uv_vertex:md,worldpos_vertex:gd,background_vert:_d,background_frag:vd,backgroundCube_vert:xd,backgroundCube_frag:Md,cube_vert:yd,cube_frag:Sd,depth_vert:bd,depth_frag:wd,distanceRGBA_vert:Ed,distanceRGBA_frag:Td,equirect_vert:Ad,equirect_frag:Cd,linedashed_vert:Rd,linedashed_frag:Pd,meshbasic_vert:Ld,meshbasic_frag:Id,meshlambert_vert:Dd,meshlambert_frag:Ud,meshmatcap_vert:Nd,meshmatcap_frag:Fd,meshnormal_vert:kd,meshnormal_frag:Bd,meshphong_vert:Od,meshphong_frag:zd,meshphysical_vert:Hd,meshphysical_frag:Gd,meshtoon_vert:Vd,meshtoon_frag:Wd,points_vert:Xd,points_frag:qd,shadow_vert:Yd,shadow_frag:$d,sprite_vert:Kd,sprite_frag:jd},nt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},an={basic:{uniforms:Ce([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Ce([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Ce([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Ce([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Ce([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Ce([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Ce([nt.points,nt.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Ce([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Ce([nt.common,nt.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Ce([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Ce([nt.sprite,nt.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Ce([nt.common,nt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Ce([nt.lights,nt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};an.physical={uniforms:Ce([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};const Ms={r:0,b:0,g:0},Gn=new hn,Zd=new te;function Jd(s,t,e,n,i,r,a){const o=new pt(0);let l=r===!0?0:1,h,c,d=null,f=0,p=null;function g(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?e:t).get(b)),b}function _(x){let b=!1;const v=g(x);v===null?u(o,l):v&&v.isColor&&(u(v,1),b=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,b){const v=g(b);v&&(v.isCubeTexture||v.mapping===Vs)?(c===void 0&&(c=new Y(new St(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Li(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Gn.copy(b.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zd.makeRotationFromEuler(Gn)),c.material.toneMapped=qt.getTransfer(v.colorSpace)!==Jt,(d!==v||f!==v.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=v,f=v.version,p=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new Y(new Fn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Li(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=qt.getTransfer(v.colorSpace)!==Jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,p=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function u(x,b){x.getRGB(Ms,bl(s)),n.buffers.color.setClear(Ms.r,Ms.g,Ms.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),l=b,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(o,l)},render:_,addToRenderList:m}}function Qd(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,P,z,k,W){let $=!1;const V=d(k,z,P);r!==V&&(r=V,h(r.object)),$=p(y,k,z,W),$&&g(y,k,z,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(y,P,z,k),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function h(y){return s.bindVertexArray(y)}function c(y){return s.deleteVertexArray(y)}function d(y,P,z){const k=z.wireframe===!0;let W=n[y.id];W===void 0&&(W={},n[y.id]=W);let $=W[P.id];$===void 0&&($={},W[P.id]=$);let V=$[k];return V===void 0&&(V=f(l()),$[k]=V),V}function f(y){const P=[],z=[],k=[];for(let W=0;W<e;W++)P[W]=0,z[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,P,z,k){const W=r.attributes,$=P.attributes;let V=0;const Z=z.getAttributes();for(const H in Z)if(Z[H].location>=0){const ht=W[H];let bt=$[H];if(bt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function g(y,P,z,k){const W={},$=P.attributes;let V=0;const Z=z.getAttributes();for(const H in Z)if(Z[H].location>=0){let ht=$[H];ht===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));const bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),W[H]=bt,V++}r.attributes=W,r.attributesNum=V,r.index=k}function _(){const y=r.newAttributes;for(let P=0,z=y.length;P<z;P++)y[P]=0}function m(y){u(y,0)}function u(y,P){const z=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;z[y]=1,k[y]===0&&(s.enableVertexAttribArray(y),k[y]=1),W[y]!==P&&(s.vertexAttribDivisor(y,P),W[y]=P)}function x(){const y=r.newAttributes,P=r.enabledAttributes;for(let z=0,k=P.length;z<k;z++)P[z]!==y[z]&&(s.disableVertexAttribArray(z),P[z]=0)}function b(y,P,z,k,W,$,V){V===!0?s.vertexAttribIPointer(y,P,z,W,$):s.vertexAttribPointer(y,P,z,k,W,$)}function v(y,P,z,k){_();const W=k.attributes,$=z.getAttributes(),V=P.defaultAttributeValues;for(const Z in $){const H=$[Z];if(H.location>=0){let st=W[Z];if(st===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const ht=st.normalized,bt=st.itemSize,Bt=t.get(st);if(Bt===void 0)continue;const ee=Bt.buffer,q=Bt.type,et=Bt.bytesPerElement,xt=q===s.INT||q===s.UNSIGNED_INT||st.gpuType===ma;if(st.isInterleavedBufferAttribute){const rt=st.data,At=rt.stride,Pt=st.offset;if(rt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<H.locationSize;Ot++)u(H.location+Ot,rt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ot=0;Ot<H.locationSize;Ot++)m(H.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Ot=0;Ot<H.locationSize;Ot++)b(H.location+Ot,bt/H.locationSize,q,ht,At*et,(Pt+bt/H.locationSize*Ot)*et,xt)}else{if(st.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)u(H.location+rt,st.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<H.locationSize;rt++)m(H.location+rt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let rt=0;rt<H.locationSize;rt++)b(H.location+rt,bt/H.locationSize,q,ht,bt*et,bt/H.locationSize*rt*et,xt)}}else if(V!==void 0){const ht=V[Z];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(H.location,ht);break;case 3:s.vertexAttrib3fv(H.location,ht);break;case 4:s.vertexAttrib4fv(H.location,ht);break;default:s.vertexAttrib1fv(H.location,ht)}}}}x()}function R(){C();for(const y in n){const P=n[y];for(const z in P){const k=P[z];for(const W in k)c(k[W].object),delete k[W];delete P[z]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const z in P){const k=P[z];for(const W in k)c(k[W].object),delete k[W];delete P[z]}delete n[y.id]}function A(y){for(const P in n){const z=n[P];if(z[y.id]===void 0)continue;const k=z[y.id];for(const W in k)c(k[W].object),delete k[W];delete z[y.id]}}function C(){w(),a=!0,r!==i&&(r=i,h(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function tf(s,t,e){let n;function i(h){n=h}function r(h,c){s.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(s.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let p=0;for(let g=0;g<d;g++)p+=c[g];e.update(p,n,1)}function l(h,c,d,f){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)a(h[g],c[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,c,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=c[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ef(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==nn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==yn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ln&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:T}}function nf(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Xn,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||i;return i=f,n=d.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=c(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?c(null):h();else{const x=r?0:n,b=x*4;let v=u.clippingState||null;l.value=v,v=c(g,f,b,p);for(let R=0;R!==b;++R)v[R]=e[R];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,f,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const u=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<u)&&(m=new Float32Array(u));for(let b=0,v=p;b!==_;++b,v+=4)a.copy(d[b]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function sf(s){let t=new WeakMap;function e(a,o){return o===kr?a.mapping=Ai:o===Br&&(a.mapping=Ci),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===kr||o===Br)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new ph(l.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Al extends wl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const yi=4,uo=[.125,.215,.35,.446,.526,.582],$n=20,gr=new Al,fo=new pt;let _r=null,vr=0,xr=0,Mr=!1;const qn=(1+Math.sqrt(5))/2,_i=1/qn,po=[new L(-qn,_i,0),new L(qn,_i,0),new L(-_i,0,qn),new L(_i,0,qn),new L(0,qn,-_i),new L(0,qn,_i),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class mo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){_r=this._renderer.getRenderTarget(),vr=this._renderer.getActiveCubeFace(),xr=this._renderer.getActiveMipmapLevel(),Mr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_o(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_r,vr,xr),this._renderer.xr.enabled=Mr,t.scissorTest=!1,ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_r=this._renderer.getRenderTarget(),vr=this._renderer.getActiveCubeFace(),xr=this._renderer.getActiveMipmapLevel(),Mr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Ji,format:nn,colorSpace:Ii,depthBuffer:!1},i=go(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=go(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rf(r)),this._blurMaterial=af(r,t,e)}return i}_compileMaterial(t){const e=new Y(this._lodPlanes[0],t);this._renderer.compile(e,gr)}_sceneToCubeUV(t,e,n,i){const o=new Fe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(fo),c.toneMapping=Dn,c.autoClear=!1;const p=new ke({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),g=new Y(new St,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(fo),_=!0);for(let u=0;u<6;u++){const x=u%3;x===0?(o.up.set(0,l[u],0),o.lookAt(h[u],0,0)):x===1?(o.up.set(0,0,l[u]),o.lookAt(0,h[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,h[u]));const b=this._cubeSize;ys(i,x*b,u>2?b:0,b,b),c.setRenderTarget(i),_&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ai||t.mapping===Ci;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_o());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Y(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ys(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,gr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=po[(i-r-1)%po.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new Y(this._lodPlanes[i],h),f=h.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$n-1),_=r/g,m=isFinite(r)?1+Math.floor(c*_):$n;m>$n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$n}`);const u=[];let x=0;for(let A=0;A<$n;++A){const C=A/_,w=Math.exp(-C*C/2);u.push(w),A===0?x+=w:A<m&&(x+=2*w)}for(let A=0;A<u.length;A++)u[A]=u[A]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;const v=this._sizeLods[i],R=3*v*(i>b-yi?i-b+yi:0),T=4*(this._cubeSize-v);ys(e,R,T,3*v,2*v),l.setRenderTarget(e),l.render(d,gr)}}function rf(s){const t=[],e=[],n=[];let i=s;const r=s-yi+1+uo.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-yi?l=uo[a-s+yi-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,d=1+h,f=[c,c,d,c,d,d,c,c,d,d,c,d],p=6,g=6,_=3,m=2,u=1,x=new Float32Array(_*g*p),b=new Float32Array(m*g*p),v=new Float32Array(u*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,C=T>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(w,_*g*T),b.set(f,m*g*T);const y=[T,T,T,T,T,T];v.set(y,u*g*T)}const R=new we;R.setAttribute("position",new Be(x,_)),R.setAttribute("uv",new Be(b,m)),R.setAttribute("faceIndex",new Be(v,u)),t.push(R),i>yi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function go(s,t,e){const n=new Qn(s,t,e);return n.texture.mapping=Vs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function af(s,t,e){const n=new Float32Array($n),i=new L(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function _o(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function vo(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ea(){return`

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
	`}function of(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===kr||l===Br,c=l===Ai||l===Ci;if(h||c){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new mo(s)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return h&&p&&p.height>0||c&&p&&i(p)?(e===null&&(e=new mo(s)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function lf(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cf(s,t,e,n){const i={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,u=_.length;m<u;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete i[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)t.update(f[g],s.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const _=p[g];for(let m=0,u=_.length;m<u;m++)t.update(_[m],s.ARRAY_BUFFER)}}function h(d){const f=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let b=0,v=x.length;b<v;b+=3){const R=x[b+0],T=x[b+1],A=x[b+2];f.push(R,T,T,A,A,R)}}else if(g!==void 0){const x=g.array;_=g.version;for(let b=0,v=x.length/3-1;b<v;b+=3){const R=b+0,T=b+1,A=b+2;f.push(R,T,T,A,A,R)}}else return;const m=new(gl(f)?Sl:yl)(f,1);m.version=_;const u=r.get(d);u&&t.remove(u),r.set(d,m)}function c(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function hf(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),e.update(p,n,1)}function h(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function c(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function d(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)h(f[u]/a,p[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let u=0;for(let x=0;x<g;x++)u+=p[x]*_[x];e.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function uf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function df(s,t,e){const n=new WeakMap,i=new Qt;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let R=o.attributes.position.count*v,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*T*4*d),C=new vl(A,R,T,d);C.type=ln,C.needsUpdate=!0;const w=v*4;for(let P=0;P<d;P++){const z=u[P],k=x[P],W=b[P],$=R*T*4*P;for(let V=0;V<z.count;V++){const Z=V*w;g===!0&&(i.fromBufferAttribute(z,V),A[$+Z+0]=i.x,A[$+Z+1]=i.y,A[$+Z+2]=i.z,A[$+Z+3]=0),_===!0&&(i.fromBufferAttribute(k,V),A[$+Z+4]=i.x,A[$+Z+5]=i.y,A[$+Z+6]=i.z,A[$+Z+7]=0),m===!0&&(i.fromBufferAttribute(W,V),A[$+Z+8]=i.x,A[$+Z+9]=i.y,A[$+Z+10]=i.z,A[$+Z+11]=W.itemSize===4?i.w:1)}}f={count:d,texture:C,size:new kt(R,T)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ff(s,t,e,n){let i=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,d=t.get(l,c);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==h&&(f.update(),i.set(f,h))}return d}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}class Cl extends be{constructor(t,e,n,i,r,a,o,l,h,c=bi){if(c!==bi&&c!==Pi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===bi&&(n=Jn),n===void 0&&c===Pi&&(n=Ri),super(null,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ge,this.minFilter=l!==void 0?l:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Rl=new be,xo=new Cl(1,1),Pl=new vl,Ll=new Jc,Il=new El,Mo=[],yo=[],So=new Float32Array(16),bo=new Float32Array(9),wo=new Float32Array(4);function Ni(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Mo[i];if(r===void 0&&(r=new Float32Array(i),Mo[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Xs(s,t){let e=yo[t];e===void 0&&(e=new Int32Array(t),yo[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function pf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function mf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;s.uniform2fv(this.addr,t),ge(e,t)}}function gf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;s.uniform3fv(this.addr,t),ge(e,t)}}function _f(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;s.uniform4fv(this.addr,t),ge(e,t)}}function vf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;wo.set(n),s.uniformMatrix2fv(this.addr,!1,wo),ge(e,n)}}function xf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;bo.set(n),s.uniformMatrix3fv(this.addr,!1,bo),ge(e,n)}}function Mf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;So.set(n),s.uniformMatrix4fv(this.addr,!1,So),ge(e,n)}}function yf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Sf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;s.uniform2iv(this.addr,t),ge(e,t)}}function bf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;s.uniform3iv(this.addr,t),ge(e,t)}}function wf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;s.uniform4iv(this.addr,t),ge(e,t)}}function Ef(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Tf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;s.uniform2uiv(this.addr,t),ge(e,t)}}function Af(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;s.uniform3uiv(this.addr,t),ge(e,t)}}function Cf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;s.uniform4uiv(this.addr,t),ge(e,t)}}function Rf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(xo.compareFunction=ml,r=xo):r=Rl,e.setTexture2D(t||r,i)}function Pf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ll,i)}function Lf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Il,i)}function If(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pl,i)}function Df(s){switch(s){case 5126:return pf;case 35664:return mf;case 35665:return gf;case 35666:return _f;case 35674:return vf;case 35675:return xf;case 35676:return Mf;case 5124:case 35670:return yf;case 35667:case 35671:return Sf;case 35668:case 35672:return bf;case 35669:case 35673:return wf;case 5125:return Ef;case 36294:return Tf;case 36295:return Af;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Pf;case 35680:case 36300:case 36308:case 36293:return Lf;case 36289:case 36303:case 36311:case 36292:return If}}function Uf(s,t){s.uniform1fv(this.addr,t)}function Nf(s,t){const e=Ni(t,this.size,2);s.uniform2fv(this.addr,e)}function Ff(s,t){const e=Ni(t,this.size,3);s.uniform3fv(this.addr,e)}function kf(s,t){const e=Ni(t,this.size,4);s.uniform4fv(this.addr,e)}function Bf(s,t){const e=Ni(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Of(s,t){const e=Ni(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zf(s,t){const e=Ni(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Hf(s,t){s.uniform1iv(this.addr,t)}function Gf(s,t){s.uniform2iv(this.addr,t)}function Vf(s,t){s.uniform3iv(this.addr,t)}function Wf(s,t){s.uniform4iv(this.addr,t)}function Xf(s,t){s.uniform1uiv(this.addr,t)}function qf(s,t){s.uniform2uiv(this.addr,t)}function Yf(s,t){s.uniform3uiv(this.addr,t)}function $f(s,t){s.uniform4uiv(this.addr,t)}function Kf(s,t,e){const n=this.cache,i=t.length,r=Xs(e,i);me(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Rl,r[a])}function jf(s,t,e){const n=this.cache,i=t.length,r=Xs(e,i);me(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ll,r[a])}function Zf(s,t,e){const n=this.cache,i=t.length,r=Xs(e,i);me(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Il,r[a])}function Jf(s,t,e){const n=this.cache,i=t.length,r=Xs(e,i);me(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Pl,r[a])}function Qf(s){switch(s){case 5126:return Uf;case 35664:return Nf;case 35665:return Ff;case 35666:return kf;case 35674:return Bf;case 35675:return Of;case 35676:return zf;case 5124:case 35670:return Hf;case 35667:case 35671:return Gf;case 35668:case 35672:return Vf;case 35669:case 35673:return Wf;case 5125:return Xf;case 36294:return qf;case 36295:return Yf;case 36296:return $f;case 35678:case 36198:case 36298:case 36306:case 35682:return Kf;case 35679:case 36299:case 36307:return jf;case 35680:case 36300:case 36308:case 36293:return Zf;case 36289:case 36303:case 36311:case 36292:return Jf}}class tp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Df(e.type)}}class ep{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qf(e.type)}}class np{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const yr=/(\w+)(\])?(\[|\.)?/g;function Eo(s,t){s.seq.push(t),s.map[t.id]=t}function ip(s,t,e){const n=s.name,i=n.length;for(yr.lastIndex=0;;){const r=yr.exec(n),a=yr.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){Eo(e,h===void 0?new tp(o,s,t):new ep(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new np(o),Eo(e,d)),e=d}}}class ks{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);ip(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function To(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const sp=37297;let rp=0;function ap(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ao=new Dt;function op(s){qt._getMatrix(Ao,qt.workingColorSpace,s);const t=`mat3( ${Ao.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case Ws:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Co(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ap(s.getShaderSource(t),a)}else return i}function lp(s,t){const e=op(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cp(s,t){let e;switch(t){case hc:e="Linear";break;case uc:e="Reinhard";break;case dc:e="Cineon";break;case il:e="ACESFilmic";break;case pc:e="AgX";break;case mc:e="Neutral";break;case fc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ss=new L;function hp(){qt.getLuminanceCoefficients(Ss);const s=Ss.x.toFixed(4),t=Ss.y.toFixed(4),e=Ss.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function up(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yi).join(`
`)}function dp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fp(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Yi(s){return s!==""}function Ro(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Po(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pp=/^[ \t]*#include +<([\w\d./]+)>/gm;function da(s){return s.replace(pp,gp)}const mp=new Map;function gp(s,t){let e=Nt[t];if(e===void 0){const n=mp.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return da(e)}const _p=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lo(s){return s.replace(_p,vp)}function vp(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Io(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===tl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===el?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ai:case Ci:t="ENVMAP_TYPE_CUBE";break;case Vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ci:t="ENVMAP_MODE_REFRACTION";break}return t}function Sp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nl:t="ENVMAP_BLENDING_MULTIPLY";break;case lc:t="ENVMAP_BLENDING_MIX";break;case cc:t="ENVMAP_BLENDING_ADD";break}return t}function bp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wp(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=xp(e),h=Mp(e),c=yp(e),d=Sp(e),f=bp(e),p=up(e),g=dp(r),_=i.createProgram();let m,u,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yi).join(`
`),u.length>0&&(u+=`
`)):(m=[Io(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),u=[Io(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Nt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?cp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,lp("linearToOutputTexel",e.outputColorSpace),hp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yi).join(`
`)),a=da(a),a=Ro(a,e),a=Po(a,e),o=da(o),o=Ro(o,e),o=Po(o,e),a=Lo(a),o=Lo(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const b=x+m+a,v=x+u+o,R=To(i,i.VERTEX_SHADER,b),T=To(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(P){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(_).trim(),k=i.getShaderInfoLog(R).trim(),W=i.getShaderInfoLog(T).trim();let $=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,T);else{const Z=Co(i,R,"vertex"),H=Co(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+Z+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||W==="")&&(V=!1);V&&(P.diagnostics={runnable:$,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:W,prefix:u}})}i.deleteShader(R),i.deleteShader(T),C=new ks(i,_),w=fp(i,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,sp)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}let Ep=0;class Tp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ap(t),e.set(t,n)),n}}class Ap{constructor(t){this.id=Ep++,this.code=t,this.usedTimes=0}}function Cp(s,t,e,n,i,r,a){const o=new xl,l=new Tp,h=new Set,c=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,y,P,z,k){const W=z.fog,$=k.geometry,V=w.isMeshStandardMaterial?z.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),H=Z&&Z.mapping===Vs?Z.image.height:null,st=g[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const ht=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bt=ht!==void 0?ht.length:0;let Bt=0;$.morphAttributes.position!==void 0&&(Bt=1),$.morphAttributes.normal!==void 0&&(Bt=2),$.morphAttributes.color!==void 0&&(Bt=3);let ee,q,et,xt;if(st){const jt=an[st];ee=jt.vertexShader,q=jt.fragmentShader}else ee=w.vertexShader,q=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),xt=l.getFragmentShaderID(w);const rt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Pt=k.isInstancedMesh===!0,Ot=k.isBatchedMesh===!0,ce=!!w.map,Wt=!!w.matcap,ue=!!Z,N=!!w.aoMap,Ve=!!w.lightMap,zt=!!w.bumpMap,Ht=!!w.normalMap,Et=!!w.displacementMap,re=!!w.emissiveMap,wt=!!w.metalnessMap,E=!!w.roughnessMap,M=w.anisotropy>0,F=w.clearcoat>0,K=w.dispersion>0,J=w.iridescence>0,X=w.sheen>0,Mt=w.transmission>0,at=M&&!!w.anisotropyMap,ut=F&&!!w.clearcoatMap,Xt=F&&!!w.clearcoatNormalMap,Q=F&&!!w.clearcoatRoughnessMap,dt=J&&!!w.iridescenceMap,Tt=J&&!!w.iridescenceThicknessMap,Ct=X&&!!w.sheenColorMap,ft=X&&!!w.sheenRoughnessMap,Gt=!!w.specularMap,Ut=!!w.specularColorMap,ne=!!w.specularIntensityMap,I=Mt&&!!w.transmissionMap,it=Mt&&!!w.thicknessMap,G=!!w.gradientMap,j=!!w.alphaMap,ct=w.alphaTest>0,ot=!!w.alphaHash,Lt=!!w.extensions;let he=Dn;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(he=s.toneMapping);const xe={shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:ee,fragmentShader:q,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&k._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,instancingMorph:Pt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ii,alphaToCoverage:!!w.alphaToCoverage,map:ce,matcap:Wt,envMap:ue,envMapMode:ue&&Z.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:Ve,bumpMap:zt,normalMap:Ht,displacementMap:f&&Et,emissiveMap:re,normalMapObjectSpace:Ht&&w.normalMapType===xc,normalMapTangentSpace:Ht&&w.normalMapType===pl,metalnessMap:wt,roughnessMap:E,anisotropy:M,anisotropyMap:at,clearcoat:F,clearcoatMap:ut,clearcoatNormalMap:Xt,clearcoatRoughnessMap:Q,dispersion:K,iridescence:J,iridescenceMap:dt,iridescenceThicknessMap:Tt,sheen:X,sheenColorMap:Ct,sheenRoughnessMap:ft,specularMap:Gt,specularColorMap:Ut,specularIntensityMap:ne,transmission:Mt,transmissionMap:I,thicknessMap:it,gradientMap:G,opaque:w.transparent===!1&&w.blending===Si&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:ct,alphaHash:ot,combine:w.combine,mapUv:ce&&_(w.map.channel),aoMapUv:N&&_(w.aoMap.channel),lightMapUv:Ve&&_(w.lightMap.channel),bumpMapUv:zt&&_(w.bumpMap.channel),normalMapUv:Ht&&_(w.normalMap.channel),displacementMapUv:Et&&_(w.displacementMap.channel),emissiveMapUv:re&&_(w.emissiveMap.channel),metalnessMapUv:wt&&_(w.metalnessMap.channel),roughnessMapUv:E&&_(w.roughnessMap.channel),anisotropyMapUv:at&&_(w.anisotropyMap.channel),clearcoatMapUv:ut&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ft&&_(w.sheenRoughnessMap.channel),specularMapUv:Gt&&_(w.specularMap.channel),specularColorMapUv:Ut&&_(w.specularColorMap.channel),specularIntensityMapUv:ne&&_(w.specularIntensityMap.channel),transmissionMapUv:I&&_(w.transmissionMap.channel),thicknessMapUv:it&&_(w.thicknessMap.channel),alphaMapUv:j&&_(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ht||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(ce||j),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:At,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Bt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:ce&&w.map.isVideoTexture===!0&&qt.getTransfer(w.map.colorSpace)===Jt,decodeVideoTextureEmissive:re&&w.emissiveMap.isVideoTexture===!0&&qt.getTransfer(w.emissiveMap.colorSpace)===Jt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===tn,flipSided:w.side===Se,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Lt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&w.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return xe.vertexUv1s=h.has(1),xe.vertexUv2s=h.has(2),xe.vertexUv3s=h.has(3),h.clear(),xe}function u(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(x(y,w),b(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function x(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const y=g[w.type];let P;if(y){const z=an[y];P=hh.clone(z.uniforms)}else P=w.uniforms;return P}function R(w,y){let P;for(let z=0,k=c.length;z<k;z++){const W=c[z];if(W.cacheKey===y){P=W,++P.usedTimes;break}}return P===void 0&&(P=new wp(s,y,w,r),c.push(P)),P}function T(w){if(--w.usedTimes===0){const y=c.indexOf(w);c[y]=c[c.length-1],c.pop(),w.destroy()}}function A(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:C}}function Rp(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Pp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Do(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Uo(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,f,p,g,_,m){let u=s[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=m),t++,u}function o(d,f,p,g,_,m){const u=a(d,f,p,g,_,m);p.transmission>0?n.push(u):p.transparent===!0?i.push(u):e.push(u)}function l(d,f,p,g,_,m){const u=a(d,f,p,g,_,m);p.transmission>0?n.unshift(u):p.transparent===!0?i.unshift(u):e.unshift(u)}function h(d,f){e.length>1&&e.sort(d||Pp),n.length>1&&n.sort(f||Do),i.length>1&&i.sort(f||Do)}function c(){for(let d=t,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:c,sort:h}}function Lp(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Uo,s.set(n,[a])):i>=r.length?(a=new Uo,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ip(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new pt};break;case"SpotLight":e={position:new L,direction:new L,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Dp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Up=0;function Np(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Fp(s){const t=new Ip,e=Dp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);const i=new L,r=new te,a=new te;function o(h){let c=0,d=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,_=0,m=0,u=0,x=0,b=0,v=0,R=0,T=0,A=0;h.sort(Np);for(let w=0,y=h.length;w<y;w++){const P=h[w],z=P.color,k=P.intensity,W=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=z.r*k,d+=z.g*k,f+=z.b*k;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],k);A++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,H=e.get(P);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=P.shadow.matrix,x++}n.directional[p]=V,p++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(z).multiplyScalar(k),V.distance=W,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;const Z=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,Z.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=Z.matrix,P.castShadow){const H=e.get(P);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=$,v++}_++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(z).multiplyScalar(k),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const Z=P.shadow,H=e.get(P);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(k),V.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[u]=V,u++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==x||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==R||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=x,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=R,C.numLightProbes=A,n.version=Up++)}function l(h,c){let d=0,f=0,p=0,g=0,_=0;const m=c.matrixWorldInverse;for(let u=0,x=h.length;u<x;u++){const b=h[u];if(b.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function No(s){const t=new Fp(s),e=[],n=[];function i(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kp(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new No(s),t.set(i,[o])):r>=a.length?(o=new No(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Bp extends ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_c,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Op extends ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const zp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hp=`uniform sampler2D shadow_pass;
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
}`;function Gp(s,t,e){let n=new wa;const i=new kt,r=new kt,a=new Qt,o=new Bp({depthPacking:vc}),l=new Op,h={},c=e.maxTextureSize,d={[Un]:Se,[Se]:Un,[tn]:tn},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:zp,fragmentShader:Hp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Y(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let u=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),z=s.state;z.setBlending(In),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=u!==vn&&this.type===vn,W=u===vn&&this.type!==vn;for(let $=0,V=T.length;$<V;$++){const Z=T[$],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const st=H.getFrameExtents();if(i.multiply(st),r.copy(H.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/st.x),i.x=r.x*st.x,H.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/st.y),i.y=r.y*st.y,H.mapSize.y=r.y)),H.map===null||k===!0||W===!0){const bt=this.type!==vn?{minFilter:Ge,magFilter:Ge}:{};H.map!==null&&H.map.dispose(),H.map=new Qn(i.x,i.y,bt),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ht=H.getViewportCount();for(let bt=0;bt<ht;bt++){const Bt=H.getViewport(bt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),z.viewport(a),H.updateMatrices(Z,bt),n=H.getFrustum(),v(A,C,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===vn&&x(H,C),H.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(w,y,P)};function x(T,A){const C=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,C,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,C,p,_,null)}function b(T,A,C,w){let y=null;const P=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=y.uuid,k=A.uuid;let W=h[z];W===void 0&&(W={},h[z]=W);let $=W[k];$===void 0&&($=y.clone(),W[k]=$,A.addEventListener("dispose",R)),y=$}if(y.visible=A.visible,y.wireframe=A.wireframe,w===vn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=s.properties.get(y);z.light=C}return y}function v(T,A,C,w,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const k=t.update(T),W=T.material;if(Array.isArray(W)){const $=k.groups;for(let V=0,Z=$.length;V<Z;V++){const H=$[V],st=W[H.materialIndex];if(st&&st.visible){const ht=b(T,st,w,y);T.onBeforeShadow(s,T,A,C,k,ht,H),s.renderBufferDirect(C,null,k,ht,T,H),T.onAfterShadow(s,T,A,C,k,ht,H)}}}else if(W.visible){const $=b(T,W,w,y);T.onBeforeShadow(s,T,A,C,k,$,null),s.renderBufferDirect(C,null,k,$,T,null),T.onAfterShadow(s,T,A,C,k,$,null)}}const z=T.children;for(let k=0,W=z.length;k<W;k++)v(z[k],A,C,w,y)}function R(T){T.target.removeEventListener("dispose",R);for(const C in h){const w=h[C],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Vp={[Pr]:Lr,[Ir]:Nr,[Dr]:Fr,[Ti]:Ur,[Lr]:Pr,[Nr]:Ir,[Fr]:Dr,[Ur]:Ti};function Wp(s,t){function e(){let I=!1;const it=new Qt;let G=null;const j=new Qt(0,0,0,0);return{setMask:function(ct){G!==ct&&!I&&(s.colorMask(ct,ct,ct,ct),G=ct)},setLocked:function(ct){I=ct},setClear:function(ct,ot,Lt,he,xe){xe===!0&&(ct*=he,ot*=he,Lt*=he),it.set(ct,ot,Lt,he),j.equals(it)===!1&&(s.clearColor(ct,ot,Lt,he),j.copy(it))},reset:function(){I=!1,G=null,j.set(-1,0,0,0)}}}function n(){let I=!1,it=!1,G=null,j=null,ct=null;return{setReversed:function(ot){if(it!==ot){const Lt=t.get("EXT_clip_control");it?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const he=ct;ct=null,this.setClear(he)}it=ot},getReversed:function(){return it},setTest:function(ot){ot?rt(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(ot){G!==ot&&!I&&(s.depthMask(ot),G=ot)},setFunc:function(ot){if(it&&(ot=Vp[ot]),j!==ot){switch(ot){case Pr:s.depthFunc(s.NEVER);break;case Lr:s.depthFunc(s.ALWAYS);break;case Ir:s.depthFunc(s.LESS);break;case Ti:s.depthFunc(s.LEQUAL);break;case Dr:s.depthFunc(s.EQUAL);break;case Ur:s.depthFunc(s.GEQUAL);break;case Nr:s.depthFunc(s.GREATER);break;case Fr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=ot}},setLocked:function(ot){I=ot},setClear:function(ot){ct!==ot&&(it&&(ot=1-ot),s.clearDepth(ot),ct=ot)},reset:function(){I=!1,G=null,j=null,ct=null,it=!1}}}function i(){let I=!1,it=null,G=null,j=null,ct=null,ot=null,Lt=null,he=null,xe=null;return{setTest:function(jt){I||(jt?rt(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(jt){it!==jt&&!I&&(s.stencilMask(jt),it=jt)},setFunc:function(jt,Ke,un){(G!==jt||j!==Ke||ct!==un)&&(s.stencilFunc(jt,Ke,un),G=jt,j=Ke,ct=un)},setOp:function(jt,Ke,un){(ot!==jt||Lt!==Ke||he!==un)&&(s.stencilOp(jt,Ke,un),ot=jt,Lt=Ke,he=un)},setLocked:function(jt){I=jt},setClear:function(jt){xe!==jt&&(s.clearStencil(jt),xe=jt)},reset:function(){I=!1,it=null,G=null,j=null,ct=null,ot=null,Lt=null,he=null,xe=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,h=new WeakMap;let c={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,x=null,b=null,v=null,R=null,T=null,A=new pt(0,0,0),C=0,w=!1,y=null,P=null,z=null,k=null,W=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Z>=2);let st=null,ht={};const bt=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),ee=new Qt().fromArray(bt),q=new Qt().fromArray(Bt);function et(I,it,G,j){const ct=new Uint8Array(4),ot=s.createTexture();s.bindTexture(I,ot),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<G;Lt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(it+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ot}const xt={};xt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Ti),zt(!1),Ht(ka),rt(s.CULL_FACE),N(In);function rt(I){c[I]!==!0&&(s.enable(I),c[I]=!0)}function At(I){c[I]!==!1&&(s.disable(I),c[I]=!1)}function Pt(I,it){return d[I]!==it?(s.bindFramebuffer(I,it),d[I]=it,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=it),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Ot(I,it){let G=p,j=!1;if(I){G=f.get(it),G===void 0&&(G=[],f.set(it,G));const ct=I.textures;if(G.length!==ct.length||G[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Lt=ct.length;ot<Lt;ot++)G[ot]=s.COLOR_ATTACHMENT0+ot;G.length=ct.length,j=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,j=!0);j&&s.drawBuffers(G)}function ce(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const Wt={[Yn]:s.FUNC_ADD,[Xl]:s.FUNC_SUBTRACT,[ql]:s.FUNC_REVERSE_SUBTRACT};Wt[Yl]=s.MIN,Wt[$l]=s.MAX;const ue={[Kl]:s.ZERO,[jl]:s.ONE,[Zl]:s.SRC_COLOR,[Cr]:s.SRC_ALPHA,[ic]:s.SRC_ALPHA_SATURATE,[ec]:s.DST_COLOR,[Ql]:s.DST_ALPHA,[Jl]:s.ONE_MINUS_SRC_COLOR,[Rr]:s.ONE_MINUS_SRC_ALPHA,[nc]:s.ONE_MINUS_DST_COLOR,[tc]:s.ONE_MINUS_DST_ALPHA,[sc]:s.CONSTANT_COLOR,[rc]:s.ONE_MINUS_CONSTANT_COLOR,[ac]:s.CONSTANT_ALPHA,[oc]:s.ONE_MINUS_CONSTANT_ALPHA};function N(I,it,G,j,ct,ot,Lt,he,xe,jt){if(I===In){_===!0&&(At(s.BLEND),_=!1);return}if(_===!1&&(rt(s.BLEND),_=!0),I!==Wl){if(I!==m||jt!==w){if((u!==Yn||v!==Yn)&&(s.blendEquation(s.FUNC_ADD),u=Yn,v=Yn),jt)switch(I){case Si:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ba:s.blendFunc(s.ONE,s.ONE);break;case Oa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case za:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ba:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Oa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case za:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,b=null,R=null,T=null,A.set(0,0,0),C=0,m=I,w=jt}return}ct=ct||it,ot=ot||G,Lt=Lt||j,(it!==u||ct!==v)&&(s.blendEquationSeparate(Wt[it],Wt[ct]),u=it,v=ct),(G!==x||j!==b||ot!==R||Lt!==T)&&(s.blendFuncSeparate(ue[G],ue[j],ue[ot],ue[Lt]),x=G,b=j,R=ot,T=Lt),(he.equals(A)===!1||xe!==C)&&(s.blendColor(he.r,he.g,he.b,xe),A.copy(he),C=xe),m=I,w=!1}function Ve(I,it){I.side===tn?At(s.CULL_FACE):rt(s.CULL_FACE);let G=I.side===Se;it&&(G=!G),zt(G),I.blending===Si&&I.transparent===!1?N(In):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const j=I.stencilWrite;o.setTest(j),j&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),re(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(I){y!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),y=I)}function Ht(I){I!==Gl?(rt(s.CULL_FACE),I!==P&&(I===ka?s.cullFace(s.BACK):I===Vl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),P=I}function Et(I){I!==z&&(V&&s.lineWidth(I),z=I)}function re(I,it,G){I?(rt(s.POLYGON_OFFSET_FILL),(k!==it||W!==G)&&(s.polygonOffset(it,G),k=it,W=G)):At(s.POLYGON_OFFSET_FILL)}function wt(I){I?rt(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function E(I){I===void 0&&(I=s.TEXTURE0+$-1),st!==I&&(s.activeTexture(I),st=I)}function M(I,it,G){G===void 0&&(st===null?G=s.TEXTURE0+$-1:G=st);let j=ht[G];j===void 0&&(j={type:void 0,texture:void 0},ht[G]=j),(j.type!==I||j.texture!==it)&&(st!==G&&(s.activeTexture(G),st=G),s.bindTexture(I,it||xt[I]),j.type=I,j.texture=it)}function F(){const I=ht[st];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xt(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(I){ee.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function ft(I){q.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function Gt(I,it){let G=h.get(it);G===void 0&&(G=new WeakMap,h.set(it,G));let j=G.get(I);j===void 0&&(j=s.getUniformBlockIndex(it,I.name),G.set(I,j))}function Ut(I,it){const j=h.get(it).get(I);l.get(it)!==j&&(s.uniformBlockBinding(it,j,I.__bindingPointIndex),l.set(it,j))}function ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},st=null,ht={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,x=null,b=null,v=null,R=null,T=null,A=new pt(0,0,0),C=0,w=!1,y=null,P=null,z=null,k=null,W=null,ee.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:At,bindFramebuffer:Pt,drawBuffers:Ot,useProgram:ce,setBlending:N,setMaterial:Ve,setFlipSided:zt,setCullFace:Ht,setLineWidth:Et,setPolygonOffset:re,setScissorTest:wt,activeTexture:E,bindTexture:M,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:dt,texImage3D:Tt,updateUBOMapping:Gt,uniformBlockBinding:Ut,texStorage2D:Xt,texStorage3D:Q,texSubImage2D:X,texSubImage3D:Mt,compressedTexSubImage2D:at,compressedTexSubImage3D:ut,scissor:Ct,viewport:ft,reset:ne}}function Fo(s,t,e,n){const i=Xp(n);switch(e){case ll:return s*t;case hl:return s*t;case ul:return s*t*2;case va:return s*t/i.components*i.byteLength;case xa:return s*t/i.components*i.byteLength;case dl:return s*t*2/i.components*i.byteLength;case Ma:return s*t*2/i.components*i.byteLength;case cl:return s*t*3/i.components*i.byteLength;case nn:return s*t*4/i.components*i.byteLength;case ya:return s*t*4/i.components*i.byteLength;case Is:case Ds:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Us:case Ns:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hr:case Vr:return Math.max(s,16)*Math.max(t,8)/4;case zr:case Gr:return Math.max(s,8)*Math.max(t,8)/2;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $r:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Kr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case jr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Zr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Jr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ta:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ea:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case na:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ia:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case sa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ra:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case aa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fs:case oa:case la:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fl:case ca:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ha:case ua:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xp(s){switch(s){case yn:case rl:return{byteLength:1,components:1};case ji:case al:case Ji:return{byteLength:2,components:1};case ga:case _a:return{byteLength:2,components:4};case Jn:case ma:case ln:return{byteLength:4,components:1};case ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function qp(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new kt,c=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return p?new OffscreenCanvas(E,M):Os("canvas")}function _(E,M,F){let K=1;const J=wt(E);if((J.width>F||J.height>F)&&(K=F/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const X=Math.floor(K*J.width),Mt=Math.floor(K*J.height);d===void 0&&(d=g(X,Mt));const at=M?g(X,Mt):d;return at.width=X,at.height=Mt,at.getContext("2d").drawImage(E,0,0,X,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+Mt+")."),at}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function u(E){s.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,M,F,K,J=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=M;if(M===s.RED&&(F===s.FLOAT&&(X=s.R32F),F===s.HALF_FLOAT&&(X=s.R16F),F===s.UNSIGNED_BYTE&&(X=s.R8)),M===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.R8UI),F===s.UNSIGNED_SHORT&&(X=s.R16UI),F===s.UNSIGNED_INT&&(X=s.R32UI),F===s.BYTE&&(X=s.R8I),F===s.SHORT&&(X=s.R16I),F===s.INT&&(X=s.R32I)),M===s.RG&&(F===s.FLOAT&&(X=s.RG32F),F===s.HALF_FLOAT&&(X=s.RG16F),F===s.UNSIGNED_BYTE&&(X=s.RG8)),M===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.RG8UI),F===s.UNSIGNED_SHORT&&(X=s.RG16UI),F===s.UNSIGNED_INT&&(X=s.RG32UI),F===s.BYTE&&(X=s.RG8I),F===s.SHORT&&(X=s.RG16I),F===s.INT&&(X=s.RG32I)),M===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.RGB8UI),F===s.UNSIGNED_SHORT&&(X=s.RGB16UI),F===s.UNSIGNED_INT&&(X=s.RGB32UI),F===s.BYTE&&(X=s.RGB8I),F===s.SHORT&&(X=s.RGB16I),F===s.INT&&(X=s.RGB32I)),M===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),F===s.UNSIGNED_INT&&(X=s.RGBA32UI),F===s.BYTE&&(X=s.RGBA8I),F===s.SHORT&&(X=s.RGBA16I),F===s.INT&&(X=s.RGBA32I)),M===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),M===s.RGBA){const Mt=J?Ws:qt.getTransfer(K);F===s.FLOAT&&(X=s.RGBA32F),F===s.HALF_FLOAT&&(X=s.RGBA16F),F===s.UNSIGNED_BYTE&&(X=Mt===Jt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(E,M){let F;return E?M===null||M===Jn||M===Ri?F=s.DEPTH24_STENCIL8:M===ln?F=s.DEPTH32F_STENCIL8:M===ji&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Jn||M===Ri?F=s.DEPTH_COMPONENT24:M===ln?F=s.DEPTH_COMPONENT32F:M===ji&&(F=s.DEPTH_COMPONENT16),F}function R(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ge&&E.minFilter!==on?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function T(E){const M=E.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&c.delete(M)}function A(E){const M=E.target;M.removeEventListener("dispose",A),y(M)}function C(E){const M=n.get(E);if(M.__webglInit===void 0)return;const F=E.source,K=f.get(F);if(K){const J=K[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(E),Object.keys(K).length===0&&f.delete(F)}n.remove(E)}function w(E){const M=n.get(E);s.deleteTexture(M.__webglTexture);const F=E.source,K=f.get(F);delete K[M.__cacheKey],a.memory.textures--}function y(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let J=0;J<M.__webglFramebuffer[K].length;J++)s.deleteFramebuffer(M.__webglFramebuffer[K][J]);else s.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)s.deleteFramebuffer(M.__webglFramebuffer[K]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const F=E.textures;for(let K=0,J=F.length;K<J;K++){const X=n.get(F[K]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[K])}n.remove(E)}let P=0;function z(){P=0}function k(){const E=P;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),P+=1,E}function W(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function $(E,M){const F=n.get(E);if(E.isVideoTexture&&Et(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){const K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,E,M);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+M)}function V(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){q(F,E,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+M)}function Z(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){q(F,E,M);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+M)}function H(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){et(F,E,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+M)}const st={[Zn]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[Or]:s.MIRRORED_REPEAT},ht={[Ge]:s.NEAREST,[gc]:s.NEAREST_MIPMAP_NEAREST,[ns]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[Ks]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},bt={[Mc]:s.NEVER,[Tc]:s.ALWAYS,[yc]:s.LESS,[ml]:s.LEQUAL,[Sc]:s.EQUAL,[Ec]:s.GEQUAL,[bc]:s.GREATER,[wc]:s.NOTEQUAL};function Bt(E,M){if(M.type===ln&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===on||M.magFilter===Ks||M.magFilter===ns||M.magFilter===jn||M.minFilter===on||M.minFilter===Ks||M.minFilter===ns||M.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,st[M.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,st[M.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,st[M.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ht[M.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ht[M.minFilter]),M.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,bt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ge||M.minFilter!==ns&&M.minFilter!==jn||M.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ee(E,M){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",T));const K=M.source;let J=f.get(K);J===void 0&&(J={},f.set(K,J));const X=W(M);if(X!==E.__cacheKey){J[X]===void 0&&(J[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[X].usedTimes++;const Mt=J[E.__cacheKey];Mt!==void 0&&(J[E.__cacheKey].usedTimes--,Mt.usedTimes===0&&w(M)),E.__cacheKey=X,E.__webglTexture=J[X].texture}return F}function q(E,M,F){let K=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=s.TEXTURE_3D);const J=ee(E,M),X=M.source;e.bindTexture(K,E.__webglTexture,s.TEXTURE0+F);const Mt=n.get(X);if(X.version!==Mt.__version||J===!0){e.activeTexture(s.TEXTURE0+F);const at=qt.getPrimaries(qt.workingColorSpace),ut=M.colorSpace===Pn?null:qt.getPrimaries(M.colorSpace),Xt=M.colorSpace===Pn||at===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Q=_(M.image,!1,i.maxTextureSize);Q=re(M,Q);const dt=r.convert(M.format,M.colorSpace),Tt=r.convert(M.type);let Ct=b(M.internalFormat,dt,Tt,M.colorSpace,M.isVideoTexture);Bt(K,M);let ft;const Gt=M.mipmaps,Ut=M.isVideoTexture!==!0,ne=Mt.__version===void 0||J===!0,I=X.dataReady,it=R(M,Q);if(M.isDepthTexture)Ct=v(M.format===Pi,M.type),ne&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,Ct,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,Ct,Q.width,Q.height,0,dt,Tt,null));else if(M.isDataTexture)if(Gt.length>0){Ut&&ne&&e.texStorage2D(s.TEXTURE_2D,it,Ct,Gt[0].width,Gt[0].height);for(let G=0,j=Gt.length;G<j;G++)ft=Gt[G],Ut?I&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,ft.width,ft.height,dt,Tt,ft.data):e.texImage2D(s.TEXTURE_2D,G,Ct,ft.width,ft.height,0,dt,Tt,ft.data);M.generateMipmaps=!1}else Ut?(ne&&e.texStorage2D(s.TEXTURE_2D,it,Ct,Q.width,Q.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,dt,Tt,Q.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,Q.width,Q.height,0,dt,Tt,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ut&&ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,Ct,Gt[0].width,Gt[0].height,Q.depth);for(let G=0,j=Gt.length;G<j;G++)if(ft=Gt[G],M.format!==nn)if(dt!==null)if(Ut){if(I)if(M.layerUpdates.size>0){const ct=Fo(ft.width,ft.height,M.format,M.type);for(const ot of M.layerUpdates){const Lt=ft.data.subarray(ot*ct/ft.data.BYTES_PER_ELEMENT,(ot+1)*ct/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,ot,ft.width,ft.height,1,dt,Lt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,ft.width,ft.height,Q.depth,dt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,Ct,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,ft.width,ft.height,Q.depth,dt,Tt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,G,Ct,ft.width,ft.height,Q.depth,0,dt,Tt,ft.data)}else{Ut&&ne&&e.texStorage2D(s.TEXTURE_2D,it,Ct,Gt[0].width,Gt[0].height);for(let G=0,j=Gt.length;G<j;G++)ft=Gt[G],M.format!==nn?dt!==null?Ut?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,G,Ct,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?I&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,ft.width,ft.height,dt,Tt,ft.data):e.texImage2D(s.TEXTURE_2D,G,Ct,ft.width,ft.height,0,dt,Tt,ft.data)}else if(M.isDataArrayTexture)if(Ut){if(ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,Ct,Q.width,Q.height,Q.depth),I)if(M.layerUpdates.size>0){const G=Fo(Q.width,Q.height,M.format,M.type);for(const j of M.layerUpdates){const ct=Q.data.subarray(j*G/Q.data.BYTES_PER_ELEMENT,(j+1)*G/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,Q.width,Q.height,1,dt,Tt,ct)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(M.isData3DTexture)Ut?(ne&&e.texStorage3D(s.TEXTURE_3D,it,Ct,Q.width,Q.height,Q.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(M.isFramebufferTexture){if(ne)if(Ut)e.texStorage2D(s.TEXTURE_2D,it,Ct,Q.width,Q.height);else{let G=Q.width,j=Q.height;for(let ct=0;ct<it;ct++)e.texImage2D(s.TEXTURE_2D,ct,Ct,G,j,0,dt,Tt,null),G>>=1,j>>=1}}else if(Gt.length>0){if(Ut&&ne){const G=wt(Gt[0]);e.texStorage2D(s.TEXTURE_2D,it,Ct,G.width,G.height)}for(let G=0,j=Gt.length;G<j;G++)ft=Gt[G],Ut?I&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,dt,Tt,ft):e.texImage2D(s.TEXTURE_2D,G,Ct,dt,Tt,ft);M.generateMipmaps=!1}else if(Ut){if(ne){const G=wt(Q);e.texStorage2D(s.TEXTURE_2D,it,Ct,G.width,G.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Tt,Q)}else e.texImage2D(s.TEXTURE_2D,0,Ct,dt,Tt,Q);m(M)&&u(K),Mt.__version=X.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function et(E,M,F){if(M.image.length!==6)return;const K=ee(E,M),J=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+F);const X=n.get(J);if(J.version!==X.__version||K===!0){e.activeTexture(s.TEXTURE0+F);const Mt=qt.getPrimaries(qt.workingColorSpace),at=M.colorSpace===Pn?null:qt.getPrimaries(M.colorSpace),ut=M.colorSpace===Pn||Mt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Xt=M.isCompressedTexture||M.image[0].isCompressedTexture,Q=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Xt&&!Q?dt[j]=_(M.image[j],!0,i.maxCubemapSize):dt[j]=Q?M.image[j].image:M.image[j],dt[j]=re(M,dt[j]);const Tt=dt[0],Ct=r.convert(M.format,M.colorSpace),ft=r.convert(M.type),Gt=b(M.internalFormat,Ct,ft,M.colorSpace),Ut=M.isVideoTexture!==!0,ne=X.__version===void 0||K===!0,I=J.dataReady;let it=R(M,Tt);Bt(s.TEXTURE_CUBE_MAP,M);let G;if(Xt){Ut&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Gt,Tt.width,Tt.height);for(let j=0;j<6;j++){G=dt[j].mipmaps;for(let ct=0;ct<G.length;ct++){const ot=G[ct];M.format!==nn?Ct!==null?Ut?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,0,0,ot.width,ot.height,Ct,ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,Gt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,0,0,ot.width,ot.height,Ct,ft,ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,Gt,ot.width,ot.height,0,Ct,ft,ot.data)}}}else{if(G=M.mipmaps,Ut&&ne){G.length>0&&it++;const j=wt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Gt,j.width,j.height)}for(let j=0;j<6;j++)if(Q){Ut?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Ct,ft,dt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,dt[j].width,dt[j].height,0,Ct,ft,dt[j].data);for(let ct=0;ct<G.length;ct++){const Lt=G[ct].image[j].image;Ut?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,0,0,Lt.width,Lt.height,Ct,ft,Lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,Gt,Lt.width,Lt.height,0,Ct,ft,Lt.data)}}else{Ut?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct,ft,dt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,Ct,ft,dt[j]);for(let ct=0;ct<G.length;ct++){const ot=G[ct];Ut?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,0,0,Ct,ft,ot.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,Gt,Ct,ft,ot.image[j])}}}m(M)&&u(s.TEXTURE_CUBE_MAP),X.__version=J.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function xt(E,M,F,K,J,X){const Mt=r.convert(F.format,F.colorSpace),at=r.convert(F.type),ut=b(F.internalFormat,Mt,at,F.colorSpace),Xt=n.get(M),Q=n.get(F);if(Q.__renderTarget=M,!Xt.__hasExternalTextures){const dt=Math.max(1,M.width>>X),Tt=Math.max(1,M.height>>X);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,X,ut,dt,Tt,M.depth,0,Mt,at,null):e.texImage2D(J,X,ut,dt,Tt,0,Mt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Ht(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,J,Q.__webglTexture,0,zt(M)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,J,Q.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(E,M,F){if(s.bindRenderbuffer(s.RENDERBUFFER,E),M.depthBuffer){const K=M.depthTexture,J=K&&K.isDepthTexture?K.type:null,X=v(M.stencilBuffer,J),Mt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=zt(M);Ht(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,X,M.width,M.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,X,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,X,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,E)}else{const K=M.textures;for(let J=0;J<K.length;J++){const X=K[J],Mt=r.convert(X.format,X.colorSpace),at=r.convert(X.type),ut=b(X.internalFormat,Mt,at,X.colorSpace),Xt=zt(M);F&&Ht(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,ut,M.width,M.height):Ht(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,ut,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ut,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);const J=K.__webglTexture,X=zt(M);if(M.depthTexture.format===bi)Ht(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(M.depthTexture.format===Pi)Ht(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Pt(E){const M=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const K=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=K}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");At(M.__webglFramebuffer,E)}else if(F){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=s.createRenderbuffer(),rt(M.__webglDepthbuffer[K],E,!1);else{const J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),rt(M.__webglDepthbuffer,E,!1);else{const K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(E,M,F){const K=n.get(E);M!==void 0&&xt(K.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Pt(E)}function ce(E){const M=E.texture,F=n.get(E),K=n.get(M);E.addEventListener("dispose",A);const J=E.textures,X=E.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=M.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer[at]=[];for(let ut=0;ut<M.mipmaps.length;ut++)F.__webglFramebuffer[at][ut]=s.createFramebuffer()}else F.__webglFramebuffer[at]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)F.__webglFramebuffer[at]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let at=0,ut=J.length;at<ut;at++){const Xt=n.get(J[at]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&Ht(E)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){const ut=J[at];F.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[at]);const Xt=r.convert(ut.format,ut.colorSpace),Q=r.convert(ut.type),dt=b(ut.internalFormat,Xt,Q,ut.colorSpace,E.isXRRenderTarget===!0),Tt=zt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,dt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,F.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,M);for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)xt(F.__webglFramebuffer[at][ut],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,ut);else xt(F.__webglFramebuffer[at],E,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(M)&&u(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let at=0,ut=J.length;at<ut;at++){const Xt=J[at],Q=n.get(Xt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),Bt(s.TEXTURE_2D,Xt),xt(F.__webglFramebuffer,E,Xt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),m(Xt)&&u(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(at=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),Bt(at,M),M.mipmaps&&M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)xt(F.__webglFramebuffer[ut],E,M,s.COLOR_ATTACHMENT0,at,ut);else xt(F.__webglFramebuffer,E,M,s.COLOR_ATTACHMENT0,at,0);m(M)&&u(at),e.unbindTexture()}E.depthBuffer&&Pt(E)}function Wt(E){const M=E.textures;for(let F=0,K=M.length;F<K;F++){const J=M[F];if(m(J)){const X=x(E),Mt=n.get(J).__webglTexture;e.bindTexture(X,Mt),u(X),e.unbindTexture()}}}const ue=[],N=[];function Ve(E){if(E.samples>0){if(Ht(E)===!1){const M=E.textures,F=E.width,K=E.height;let J=s.COLOR_BUFFER_BIT;const X=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(E),at=M.length>1;if(at)for(let ut=0;ut<M.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ut=0;ut<M.length;ut++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[ut]);const Xt=n.get(M[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,F,K,0,0,F,K,J,s.NEAREST),l===!0&&(ue.length=0,N.length=0,ue.push(s.COLOR_ATTACHMENT0+ut),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ue.push(X),N.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let ut=0;ut<M.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[ut]);const Xt=n.get(M[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function zt(E){return Math.min(i.maxSamples,E.samples)}function Ht(E){const M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Et(E){const M=a.render.frame;c.get(E)!==M&&(c.set(E,M),E.update())}function re(E,M){const F=E.colorSpace,K=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Ii&&F!==Pn&&(qt.getTransfer(F)===Jt?(K!==nn||J!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),M}function wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Ot,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Ht}function Yp(s,t){function e(n,i=Pn){let r;const a=qt.getTransfer(i);if(n===yn)return s.UNSIGNED_BYTE;if(n===ga)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ol)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===rl)return s.BYTE;if(n===al)return s.SHORT;if(n===ji)return s.UNSIGNED_SHORT;if(n===ma)return s.INT;if(n===Jn)return s.UNSIGNED_INT;if(n===ln)return s.FLOAT;if(n===Ji)return s.HALF_FLOAT;if(n===ll)return s.ALPHA;if(n===cl)return s.RGB;if(n===nn)return s.RGBA;if(n===hl)return s.LUMINANCE;if(n===ul)return s.LUMINANCE_ALPHA;if(n===bi)return s.DEPTH_COMPONENT;if(n===Pi)return s.DEPTH_STENCIL;if(n===va)return s.RED;if(n===xa)return s.RED_INTEGER;if(n===dl)return s.RG;if(n===Ma)return s.RG_INTEGER;if(n===ya)return s.RGBA_INTEGER;if(n===Is||n===Ds||n===Us||n===Ns)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zr||n===Hr||n===Gr||n===Vr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wr||n===Xr||n===qr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wr||n===Xr)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yr||n===$r||n===Kr||n===jr||n===Zr||n===Jr||n===Qr||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$r)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qr)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ea)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===na)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ia)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ra)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fs||n===oa||n===la)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fs)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===ca||n===ha||n===ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class $p extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zt extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kp={type:"move"};class Sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),u=this._getHandJoint(h,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=c.position.distanceTo(d.position),p=.02,g=.005;h.inputState.pinching&&f>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const jp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zp=`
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

}`;class Jp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new be,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Nn({vertexShader:jp,fragmentShader:Zp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qp extends Di{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,f=null,p=null,g=null;const _=new Jp,m=e.getContextAttributes();let u=null,x=null;const b=[],v=[],R=new kt;let T=null;const A=new Fe;A.viewport=new Qt;const C=new Fe;C.viewport=new Qt;const w=[A,C],y=new $p;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=b[q];return et===void 0&&(et=new Sr,b[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=b[q];return et===void 0&&(et=new Sr,b[q]=et),et.getGripSpace()},this.getHand=function(q){let et=b[q];return et===void 0&&(et=new Sr,b[q]=et),et.getHandSpace()};function k(q){const et=v.indexOf(q.inputSource);if(et===-1)return;const xt=b[et];xt!==void 0&&(xt.update(q.inputSource,q.frame,h||a),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",$);for(let q=0;q<b.length;q++){const et=v[q];et!==null&&(v[q]=null,b[q].disconnect(et))}P=null,z=null,_.reset(),t.setRenderTarget(u),p=null,f=null,d=null,i=null,x=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(u=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",W),i.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Qn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,xt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Pi:bi,xt=m.stencil?Ri:Jn);const At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(At),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Qn(f.textureWidth,f.textureHeight,{format:nn,type:yn,depthTexture:new Cl(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(q){for(let et=0;et<q.removed.length;et++){const xt=q.removed[et],rt=v.indexOf(xt);rt>=0&&(v[rt]=null,b[rt].disconnect(xt))}for(let et=0;et<q.added.length;et++){const xt=q.added[et];let rt=v.indexOf(xt);if(rt===-1){for(let Pt=0;Pt<b.length;Pt++)if(Pt>=v.length){v.push(xt),rt=Pt;break}else if(v[Pt]===null){v[Pt]=xt,rt=Pt;break}if(rt===-1)break}const At=b[rt];At&&At.connect(xt)}}const V=new L,Z=new L;function H(q,et,xt){V.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(xt.matrixWorld);const rt=V.distanceTo(Z),At=et.projectionMatrix.elements,Pt=xt.projectionMatrix.elements,Ot=At[14]/(At[10]-1),ce=At[14]/(At[10]+1),Wt=(At[9]+1)/At[5],ue=(At[9]-1)/At[5],N=(At[8]-1)/At[0],Ve=(Pt[8]+1)/Pt[0],zt=Ot*N,Ht=Ot*Ve,Et=rt/(-N+Ve),re=Et*-N;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(re),q.translateZ(Et),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),At[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const wt=Ot+Et,E=ce+Et,M=zt-re,F=Ht+(rt-re),K=Wt*ce/E*wt,J=ue*ce/E*wt;q.projectionMatrix.makePerspective(M,F,K,J,wt,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function st(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let et=q.near,xt=q.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),y.near=C.near=A.near=et,y.far=C.far=A.far=xt,(P!==y.near||z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,z=y.far),A.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,y.layers.mask=A.layers.mask|C.layers.mask;const rt=q.parent,At=y.cameras;st(y,rt);for(let Pt=0;Pt<At.length;Pt++)st(At[Pt],rt);At.length===2?H(y,A,C):y.projectionMatrix.copy(A.projectionMatrix),ht(q,y,rt)};function ht(q,et,xt){xt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let bt=null;function Bt(q,et){if(c=et.getViewerPose(h||a),g=et,c!==null){const xt=c.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let rt=!1;xt.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Pt=0;Pt<xt.length;Pt++){const Ot=xt[Pt];let ce=null;if(p!==null)ce=p.getViewport(Ot);else{const ue=d.getViewSubImage(f,Ot);ce=ue.viewport,Pt===0&&(t.setRenderTargetTextures(x,ue.colorTexture,f.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(x))}let Wt=w[Pt];Wt===void 0&&(Wt=new Fe,Wt.layers.enable(Pt),Wt.viewport=new Qt,w[Pt]=Wt),Wt.matrix.fromArray(Ot.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ot.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ce.x,ce.y,ce.width,ce.height),Pt===0&&(y.matrix.copy(Wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(Wt)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")){const Pt=d.getDepthInformation(xt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,i.renderState)}}for(let xt=0;xt<b.length;xt++){const rt=v[xt],At=b[xt];rt!==null&&At!==void 0&&At.update(rt,et,h||a)}bt&&bt(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const ee=new Tl;ee.setAnimationLoop(Bt),this.setAnimationLoop=function(q){bt=q},this.dispose=function(){}}}const Vn=new hn,tm=new te;function em(s,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,bl(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function i(m,u,x,b,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),c(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,v)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,x,b):u.isSpriteMaterial?h(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Se&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Se&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const x=t.get(u),b=x.envMap,v=x.envMapRotation;b&&(m.envMap.value=b,Vn.copy(v),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),m.envMapRotation.value.setFromMatrix4(tm.makeRotationFromEuler(Vn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,x,b){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*x,m.scale.value=b*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,x){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Se&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const x=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nm(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const v=b.program;n.uniformBlockBinding(x,v)}function h(x,b){let v=i[x.id];v===void 0&&(g(x),v=c(x),i[x.id]=v,x.addEventListener("dispose",m));const R=b.program;n.updateUBOMapping(x,R);const T=t.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function c(x){const b=d();x.__bindingPointIndex=b;const v=s.createBuffer(),R=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const b=i[x.id],v=x.uniforms,R=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,A=v.length;T<A;T++){const C=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,y=C.length;w<y;w++){const P=C[w];if(p(P,T,w,R)===!0){const z=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let $=0;$<k.length;$++){const V=k[$],Z=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,z+W,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,W),W+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(x,b,v,R){const T=x.value,A=b+"_"+v;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{const C=R[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(x){const b=x.uniforms;let v=0;const R=16;for(let A=0,C=b.length;A<C;A++){const w=Array.isArray(b[A])?b[A]:[b[A]];for(let y=0,P=w.length;y<P;y++){const z=w[y],k=Array.isArray(z.value)?z.value:[z.value];for(let W=0,$=k.length;W<$;W++){const V=k[W],Z=_(V),H=v%R,st=H%Z.boundary,ht=H+st;v+=st,ht!==0&&R-ht<Z.storage&&(v+=R-ht),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Z.storage}}}const T=v%R;return T>0&&(v+=R-T),x.__size=v,x.__cache={},this}function _(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function u(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:h,dispose:u}}class im{constructor(t={}){const{canvas:e=Wc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Dn,this.toneMappingExposure=1;const v=this;let R=!1,T=0,A=0,C=null,w=-1,y=null;const P=new Qt,z=new Qt;let k=null;const W=new pt(0);let $=0,V=e.width,Z=e.height,H=1,st=null,ht=null;const bt=new Qt(0,0,V,Z),Bt=new Qt(0,0,V,Z);let ee=!1;const q=new wa;let et=!1,xt=!1;const rt=new te,At=new te,Pt=new L,Ot=new Qt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ue(){return C===null?H:1}let N=n;function Ve(S,D){return e.getContext(S,D)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pa}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",ot,!1),N===null){const D="webgl2";if(N=Ve(D,S),N===null)throw Ve(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let zt,Ht,Et,re,wt,E,M,F,K,J,X,Mt,at,ut,Xt,Q,dt,Tt,Ct,ft,Gt,Ut,ne,I;function it(){zt=new lf(N),zt.init(),Ut=new Yp(N,zt),Ht=new ef(N,zt,t,Ut),Et=new Wp(N,zt),Ht.reverseDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),re=new uf(N),wt=new Rp,E=new qp(N,zt,Et,wt,Ht,Ut,re),M=new sf(v),F=new of(v),K=new _h(N),ne=new Qd(N,K),J=new cf(N,K,re,ne),X=new ff(N,J,K,re),Ct=new df(N,Ht,E),Q=new nf(wt),Mt=new Cp(v,M,F,zt,Ht,ne,Q),at=new em(v,wt),ut=new Lp,Xt=new kp(zt),Tt=new Jd(v,M,F,Et,X,p,l),dt=new Gp(v,X,Ht),I=new nm(N,re,Ht,Et),ft=new tf(N,zt,re),Gt=new hf(N,zt,re),re.programs=Mt.programs,v.capabilities=Ht,v.extensions=zt,v.properties=wt,v.renderLists=ut,v.shadowMap=dt,v.state=Et,v.info=re}it();const G=new Qp(v,N);this.xr=G,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(V,Z,!1))},this.getSize=function(S){return S.set(V,Z)},this.setSize=function(S,D,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,Z=D,e.width=Math.floor(S*H),e.height=Math.floor(D*H),B===!0&&(e.style.width=S+"px",e.style.height=D+"px"),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(V*H,Z*H).floor()},this.setDrawingBufferSize=function(S,D,B){V=S,Z=D,H=B,e.width=Math.floor(S*B),e.height=Math.floor(D*B),this.setViewport(0,0,S,D)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(bt)},this.setViewport=function(S,D,B,O){S.isVector4?bt.set(S.x,S.y,S.z,S.w):bt.set(S,D,B,O),Et.viewport(P.copy(bt).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(Bt)},this.setScissor=function(S,D,B,O){S.isVector4?Bt.set(S.x,S.y,S.z,S.w):Bt.set(S,D,B,O),Et.scissor(z.copy(Bt).multiplyScalar(H).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(S){Et.setScissorTest(ee=S)},this.setOpaqueSort=function(S){st=S},this.setTransparentSort=function(S){ht=S},this.getClearColor=function(S){return S.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(S=!0,D=!0,B=!0){let O=0;if(S){let U=!1;if(C!==null){const tt=C.texture.format;U=tt===ya||tt===Ma||tt===xa}if(U){const tt=C.texture.type,lt=tt===yn||tt===Jn||tt===ji||tt===Ri||tt===ga||tt===_a,gt=Tt.getClearColor(),_t=Tt.getClearAlpha(),Rt=gt.r,It=gt.g,vt=gt.b;lt?(g[0]=Rt,g[1]=It,g[2]=vt,g[3]=_t,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Rt,_[1]=It,_[2]=vt,_[3]=_t,N.clearBufferiv(N.COLOR,0,_))}else O|=N.COLOR_BUFFER_BIT}D&&(O|=N.DEPTH_BUFFER_BIT),B&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ut.dispose(),Xt.dispose(),wt.dispose(),M.dispose(),F.dispose(),X.dispose(),ne.dispose(),I.dispose(),Mt.dispose(),G.dispose(),G.removeEventListener("sessionstart",Ra),G.removeEventListener("sessionend",Pa),kn.stop()};function j(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=re.autoReset,D=dt.enabled,B=dt.autoUpdate,O=dt.needsUpdate,U=dt.type;it(),re.autoReset=S,dt.enabled=D,dt.autoUpdate=B,dt.needsUpdate=O,dt.type=U}function ot(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Lt(S){const D=S.target;D.removeEventListener("dispose",Lt),he(D)}function he(S){xe(S),wt.remove(S)}function xe(S){const D=wt.get(S).programs;D!==void 0&&(D.forEach(function(B){Mt.releaseProgram(B)}),S.isShaderMaterial&&Mt.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,B,O,U,tt){D===null&&(D=ce);const lt=U.isMesh&&U.matrixWorld.determinant()<0,gt=Ol(S,D,B,O,U);Et.setMaterial(O,lt);let _t=B.index,Rt=1;if(O.wireframe===!0){if(_t=J.getWireframeAttribute(B),_t===void 0)return;Rt=2}const It=B.drawRange,vt=B.attributes.position;let Yt=It.start*Rt,ie=(It.start+It.count)*Rt;tt!==null&&(Yt=Math.max(Yt,tt.start*Rt),ie=Math.min(ie,(tt.start+tt.count)*Rt)),_t!==null?(Yt=Math.max(Yt,0),ie=Math.min(ie,_t.count)):vt!=null&&(Yt=Math.max(Yt,0),ie=Math.min(ie,vt.count));const ae=ie-Yt;if(ae<0||ae===1/0)return;ne.setup(U,O,gt,B,_t);let De,$t=ft;if(_t!==null&&(De=K.get(_t),$t=Gt,$t.setIndex(De)),U.isMesh)O.wireframe===!0?(Et.setLineWidth(O.wireframeLinewidth*ue()),$t.setMode(N.LINES)):$t.setMode(N.TRIANGLES);else if(U.isLine){let yt=O.linewidth;yt===void 0&&(yt=1),Et.setLineWidth(yt*ue()),U.isLineSegments?$t.setMode(N.LINES):U.isLineLoop?$t.setMode(N.LINE_LOOP):$t.setMode(N.LINE_STRIP)}else U.isPoints?$t.setMode(N.POINTS):U.isSprite&&$t.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)$t.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))$t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const yt=U._multiDrawStarts,dn=U._multiDrawCounts,Kt=U._multiDrawCount,je=_t?K.get(_t).bytesPerElement:1,ii=wt.get(O).currentProgram.getUniforms();for(let Oe=0;Oe<Kt;Oe++)ii.setValue(N,"_gl_DrawID",Oe),$t.render(yt[Oe]/je,dn[Oe])}else if(U.isInstancedMesh)$t.renderInstances(Yt,ae,U.count);else if(B.isInstancedBufferGeometry){const yt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,dn=Math.min(B.instanceCount,yt);$t.renderInstances(Yt,ae,dn)}else $t.render(Yt,ae)};function jt(S,D,B){S.transparent===!0&&S.side===tn&&S.forceSinglePass===!1?(S.side=Se,S.needsUpdate=!0,es(S,D,B),S.side=Un,S.needsUpdate=!0,es(S,D,B),S.side=tn):es(S,D,B)}this.compile=function(S,D,B=null){B===null&&(B=S),u=Xt.get(B),u.init(D),b.push(u),B.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),S!==B&&S.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();const O=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const tt=U.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){const gt=tt[lt];jt(gt,B,U),O.add(gt)}else jt(tt,B,U),O.add(tt)}),b.pop(),u=null,O},this.compileAsync=function(S,D,B=null){const O=this.compile(S,D,B);return new Promise(U=>{function tt(){if(O.forEach(function(lt){wt.get(lt).currentProgram.isReady()&&O.delete(lt)}),O.size===0){U(S);return}setTimeout(tt,10)}zt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Ke=null;function un(S){Ke&&Ke(S)}function Ra(){kn.stop()}function Pa(){kn.start()}const kn=new Tl;kn.setAnimationLoop(un),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(S){Ke=S,G.setAnimationLoop(S),S===null?kn.stop():kn.start()},G.addEventListener("sessionstart",Ra),G.addEventListener("sessionend",Pa),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,D,C),u=Xt.get(S,b.length),u.init(D),b.push(u),At.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(At),xt=this.localClippingEnabled,et=Q.init(this.clippingPlanes,xt),m=ut.get(S,x.length),m.init(),x.push(m),G.enabled===!0&&G.isPresenting===!0){const tt=v.xr.getDepthSensingMesh();tt!==null&&$s(tt,D,-1/0,v.sortObjects)}$s(S,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(st,ht),Wt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Wt&&Tt.addToRenderList(m,S),this.info.render.frame++,et===!0&&Q.beginShadows();const B=u.state.shadowsArray;dt.render(B,S,D),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=m.opaque,U=m.transmissive;if(u.setupLights(),D.isArrayCamera){const tt=D.cameras;if(U.length>0)for(let lt=0,gt=tt.length;lt<gt;lt++){const _t=tt[lt];Ia(O,U,S,_t)}Wt&&Tt.render(S);for(let lt=0,gt=tt.length;lt<gt;lt++){const _t=tt[lt];La(m,S,_t,_t.viewport)}}else U.length>0&&Ia(O,U,S,D),Wt&&Tt.render(S),La(m,S,D);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(v,S,D),ne.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(u=b[b.length-1],et===!0&&Q.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function $s(S,D,B,O){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){O&&Ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(At);const lt=X.update(S),gt=S.material;gt.visible&&m.push(S,lt,gt,B,Ot.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){const lt=X.update(S),gt=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ot.copy(S.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ot.copy(lt.boundingSphere.center)),Ot.applyMatrix4(S.matrixWorld).applyMatrix4(At)),Array.isArray(gt)){const _t=lt.groups;for(let Rt=0,It=_t.length;Rt<It;Rt++){const vt=_t[Rt],Yt=gt[vt.materialIndex];Yt&&Yt.visible&&m.push(S,lt,Yt,B,Ot.z,vt)}}else gt.visible&&m.push(S,lt,gt,B,Ot.z,null)}}const tt=S.children;for(let lt=0,gt=tt.length;lt<gt;lt++)$s(tt[lt],D,B,O)}function La(S,D,B,O){const U=S.opaque,tt=S.transmissive,lt=S.transparent;u.setupLightsView(B),et===!0&&Q.setGlobalState(v.clippingPlanes,B),O&&Et.viewport(P.copy(O)),U.length>0&&ts(U,D,B),tt.length>0&&ts(tt,D,B),lt.length>0&&ts(lt,D,B),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ia(S,D,B,O){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[O.id]===void 0&&(u.state.transmissionRenderTarget[O.id]=new Qn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Ji:yn,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const tt=u.state.transmissionRenderTarget[O.id],lt=O.viewport||P;tt.setSize(lt.z,lt.w);const gt=v.getRenderTarget();v.setRenderTarget(tt),v.getClearColor(W),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&Tt.render(B);const _t=v.toneMapping;v.toneMapping=Dn;const Rt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),u.setupLightsView(O),et===!0&&Q.setGlobalState(v.clippingPlanes,O),ts(S,B,O),E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let vt=0,Yt=D.length;vt<Yt;vt++){const ie=D[vt],ae=ie.object,De=ie.geometry,$t=ie.material,yt=ie.group;if($t.side===tn&&ae.layers.test(O.layers)){const dn=$t.side;$t.side=Se,$t.needsUpdate=!0,Da(ae,B,O,De,$t,yt),$t.side=dn,$t.needsUpdate=!0,It=!0}}It===!0&&(E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt))}v.setRenderTarget(gt),v.setClearColor(W,$),Rt!==void 0&&(O.viewport=Rt),v.toneMapping=_t}function ts(S,D,B){const O=D.isScene===!0?D.overrideMaterial:null;for(let U=0,tt=S.length;U<tt;U++){const lt=S[U],gt=lt.object,_t=lt.geometry,Rt=O===null?lt.material:O,It=lt.group;gt.layers.test(B.layers)&&Da(gt,D,B,_t,Rt,It)}}function Da(S,D,B,O,U,tt){S.onBeforeRender(v,D,B,O,U,tt),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(v,D,B,O,S,tt),U.transparent===!0&&U.side===tn&&U.forceSinglePass===!1?(U.side=Se,U.needsUpdate=!0,v.renderBufferDirect(B,D,O,U,S,tt),U.side=Un,U.needsUpdate=!0,v.renderBufferDirect(B,D,O,U,S,tt),U.side=tn):v.renderBufferDirect(B,D,O,U,S,tt),S.onAfterRender(v,D,B,O,U,tt)}function es(S,D,B){D.isScene!==!0&&(D=ce);const O=wt.get(S),U=u.state.lights,tt=u.state.shadowsArray,lt=U.state.version,gt=Mt.getParameters(S,U.state,tt,D,B),_t=Mt.getProgramCacheKey(gt);let Rt=O.programs;O.environment=S.isMeshStandardMaterial?D.environment:null,O.fog=D.fog,O.envMap=(S.isMeshStandardMaterial?F:M).get(S.envMap||O.environment),O.envMapRotation=O.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Rt===void 0&&(S.addEventListener("dispose",Lt),Rt=new Map,O.programs=Rt);let It=Rt.get(_t);if(It!==void 0){if(O.currentProgram===It&&O.lightsStateVersion===lt)return Na(S,gt),It}else gt.uniforms=Mt.getUniforms(S),S.onBeforeCompile(gt,v),It=Mt.acquireProgram(gt,_t),Rt.set(_t,It),O.uniforms=gt.uniforms;const vt=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(vt.clippingPlanes=Q.uniform),Na(S,gt),O.needsLights=Hl(S),O.lightsStateVersion=lt,O.needsLights&&(vt.ambientLightColor.value=U.state.ambient,vt.lightProbe.value=U.state.probe,vt.directionalLights.value=U.state.directional,vt.directionalLightShadows.value=U.state.directionalShadow,vt.spotLights.value=U.state.spot,vt.spotLightShadows.value=U.state.spotShadow,vt.rectAreaLights.value=U.state.rectArea,vt.ltc_1.value=U.state.rectAreaLTC1,vt.ltc_2.value=U.state.rectAreaLTC2,vt.pointLights.value=U.state.point,vt.pointLightShadows.value=U.state.pointShadow,vt.hemisphereLights.value=U.state.hemi,vt.directionalShadowMap.value=U.state.directionalShadowMap,vt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,vt.spotShadowMap.value=U.state.spotShadowMap,vt.spotLightMatrix.value=U.state.spotLightMatrix,vt.spotLightMap.value=U.state.spotLightMap,vt.pointShadowMap.value=U.state.pointShadowMap,vt.pointShadowMatrix.value=U.state.pointShadowMatrix),O.currentProgram=It,O.uniformsList=null,It}function Ua(S){if(S.uniformsList===null){const D=S.currentProgram.getUniforms();S.uniformsList=ks.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Na(S,D){const B=wt.get(S);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Ol(S,D,B,O,U){D.isScene!==!0&&(D=ce),E.resetTextureUnits();const tt=D.fog,lt=O.isMeshStandardMaterial?D.environment:null,gt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ii,_t=(O.isMeshStandardMaterial?F:M).get(O.envMap||lt),Rt=O.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,It=!!B.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),vt=!!B.morphAttributes.position,Yt=!!B.morphAttributes.normal,ie=!!B.morphAttributes.color;let ae=Dn;O.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ae=v.toneMapping);const De=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$t=De!==void 0?De.length:0,yt=wt.get(O),dn=u.state.lights;if(et===!0&&(xt===!0||S!==y)){const We=S===y&&O.id===w;Q.setState(O,S,We)}let Kt=!1;O.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==dn.state.version||yt.outputColorSpace!==gt||U.isBatchedMesh&&yt.batching===!1||!U.isBatchedMesh&&yt.batching===!0||U.isBatchedMesh&&yt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&yt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&yt.instancing===!1||!U.isInstancedMesh&&yt.instancing===!0||U.isSkinnedMesh&&yt.skinning===!1||!U.isSkinnedMesh&&yt.skinning===!0||U.isInstancedMesh&&yt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&yt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&yt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&yt.instancingMorph===!1&&U.morphTexture!==null||yt.envMap!==_t||O.fog===!0&&yt.fog!==tt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Q.numPlanes||yt.numIntersection!==Q.numIntersection)||yt.vertexAlphas!==Rt||yt.vertexTangents!==It||yt.morphTargets!==vt||yt.morphNormals!==Yt||yt.morphColors!==ie||yt.toneMapping!==ae||yt.morphTargetsCount!==$t)&&(Kt=!0):(Kt=!0,yt.__version=O.version);let je=yt.currentProgram;Kt===!0&&(je=es(O,D,U));let ii=!1,Oe=!1,Fi=!1;const oe=je.getUniforms(),sn=yt.uniforms;if(Et.useProgram(je.program)&&(ii=!0,Oe=!0,Fi=!0),O.id!==w&&(w=O.id,Oe=!0),ii||y!==S){Et.buffers.depth.getReversed()?(rt.copy(S.projectionMatrix),qc(rt),Yc(rt),oe.setValue(N,"projectionMatrix",rt)):oe.setValue(N,"projectionMatrix",S.projectionMatrix),oe.setValue(N,"viewMatrix",S.matrixWorldInverse);const Sn=oe.map.cameraPosition;Sn!==void 0&&Sn.setValue(N,Pt.setFromMatrixPosition(S.matrixWorld)),Ht.logarithmicDepthBuffer&&oe.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&oe.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Oe=!0,Fi=!0)}if(U.isSkinnedMesh){oe.setOptional(N,U,"bindMatrix"),oe.setOptional(N,U,"bindMatrixInverse");const We=U.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),oe.setValue(N,"boneTexture",We.boneTexture,E))}U.isBatchedMesh&&(oe.setOptional(N,U,"batchingTexture"),oe.setValue(N,"batchingTexture",U._matricesTexture,E),oe.setOptional(N,U,"batchingIdTexture"),oe.setValue(N,"batchingIdTexture",U._indirectTexture,E),oe.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&oe.setValue(N,"batchingColorTexture",U._colorsTexture,E));const ki=B.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&Ct.update(U,B,je),(Oe||yt.receiveShadow!==U.receiveShadow)&&(yt.receiveShadow=U.receiveShadow,oe.setValue(N,"receiveShadow",U.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(sn.envMap.value=_t,sn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&D.environment!==null&&(sn.envMapIntensity.value=D.environmentIntensity),Oe&&(oe.setValue(N,"toneMappingExposure",v.toneMappingExposure),yt.needsLights&&zl(sn,Fi),tt&&O.fog===!0&&at.refreshFogUniforms(sn,tt),at.refreshMaterialUniforms(sn,O,H,Z,u.state.transmissionRenderTarget[S.id]),ks.upload(N,Ua(yt),sn,E)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ks.upload(N,Ua(yt),sn,E),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&oe.setValue(N,"center",U.center),oe.setValue(N,"modelViewMatrix",U.modelViewMatrix),oe.setValue(N,"normalMatrix",U.normalMatrix),oe.setValue(N,"modelMatrix",U.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const We=O.uniformsGroups;for(let Sn=0,bn=We.length;Sn<bn;Sn++){const Fa=We[Sn];I.update(Fa,je),I.bind(Fa,je)}}return je}function zl(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Hl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,D,B){wt.get(S.texture).__webglTexture=D,wt.get(S.depthTexture).__webglTexture=B;const O=wt.get(S);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=B===void 0,O.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,D){const B=wt.get(S);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,B=0){C=S,T=D,A=B;let O=!0,U=null,tt=!1,lt=!1;if(S){const _t=wt.get(S);if(_t.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(N.FRAMEBUFFER,null),O=!1;else if(_t.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(_t.__hasExternalTextures)E.rebindTextures(S,wt.get(S.texture).__webglTexture,wt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const vt=S.depthTexture;if(_t.__boundDepthTexture!==vt){if(vt!==null&&wt.has(vt)&&(S.width!==vt.image.width||S.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(lt=!0);const It=wt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(It[D])?U=It[D][B]:U=It[D],tt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?U=wt.get(S).__webglMultisampledFramebuffer:Array.isArray(It)?U=It[B]:U=It,P.copy(S.viewport),z.copy(S.scissor),k=S.scissorTest}else P.copy(bt).multiplyScalar(H).floor(),z.copy(Bt).multiplyScalar(H).floor(),k=ee;if(Et.bindFramebuffer(N.FRAMEBUFFER,U)&&O&&Et.drawBuffers(S,U),Et.viewport(P),Et.scissor(z),Et.setScissorTest(k),tt){const _t=wt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,_t.__webglTexture,B)}else if(lt){const _t=wt.get(S.texture),Rt=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.__webglTexture,B||0,Rt)}w=-1},this.readRenderTargetPixels=function(S,D,B,O,U,tt,lt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){Et.bindFramebuffer(N.FRAMEBUFFER,gt);try{const _t=S.texture,Rt=_t.format,It=_t.type;if(!Ht.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-O&&B>=0&&B<=S.height-U&&N.readPixels(D,B,O,U,Ut.convert(Rt),Ut.convert(It),tt)}finally{const _t=C!==null?wt.get(C).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(S,D,B,O,U,tt,lt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){const _t=S.texture,Rt=_t.format,It=_t.type;if(!Ht.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=S.width-O&&B>=0&&B<=S.height-U){Et.bindFramebuffer(N.FRAMEBUFFER,gt);const vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.bufferData(N.PIXEL_PACK_BUFFER,tt.byteLength,N.STREAM_READ),N.readPixels(D,B,O,U,Ut.convert(Rt),Ut.convert(It),0);const Yt=C!==null?wt.get(C).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,Yt);const ie=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xc(N,ie,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,tt),N.deleteBuffer(vt),N.deleteSync(ie),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,D=null,B=0){S.isTexture!==!0&&(qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,S=arguments[1]);const O=Math.pow(2,-B),U=Math.floor(S.image.width*O),tt=Math.floor(S.image.height*O),lt=D!==null?D.x:0,gt=D!==null?D.y:0;E.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,lt,gt,U,tt),Et.unbindTexture()},this.copyTextureToTexture=function(S,D,B=null,O=null,U=0){S.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1],D=arguments[2],U=arguments[3]||0,B=null);let tt,lt,gt,_t,Rt,It,vt,Yt,ie;const ae=S.isCompressedTexture?S.mipmaps[U]:S.image;B!==null?(tt=B.max.x-B.min.x,lt=B.max.y-B.min.y,gt=B.isBox3?B.max.z-B.min.z:1,_t=B.min.x,Rt=B.min.y,It=B.isBox3?B.min.z:0):(tt=ae.width,lt=ae.height,gt=ae.depth||1,_t=0,Rt=0,It=0),O!==null?(vt=O.x,Yt=O.y,ie=O.z):(vt=0,Yt=0,ie=0);const De=Ut.convert(D.format),$t=Ut.convert(D.type);let yt;D.isData3DTexture?(E.setTexture3D(D,0),yt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(E.setTexture2DArray(D,0),yt=N.TEXTURE_2D_ARRAY):(E.setTexture2D(D,0),yt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);const dn=N.getParameter(N.UNPACK_ROW_LENGTH),Kt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),je=N.getParameter(N.UNPACK_SKIP_PIXELS),ii=N.getParameter(N.UNPACK_SKIP_ROWS),Oe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ae.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ae.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_t),N.pixelStorei(N.UNPACK_SKIP_ROWS,Rt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,It);const Fi=S.isDataArrayTexture||S.isData3DTexture,oe=D.isDataArrayTexture||D.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const sn=wt.get(S),ki=wt.get(D),We=wt.get(sn.__renderTarget),Sn=wt.get(ki.__renderTarget);Et.bindFramebuffer(N.READ_FRAMEBUFFER,We.__webglFramebuffer),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let bn=0;bn<gt;bn++)Fi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(S).__webglTexture,U,It+bn),S.isDepthTexture?(oe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(D).__webglTexture,U,ie+bn),N.blitFramebuffer(_t,Rt,tt,lt,vt,Yt,tt,lt,N.DEPTH_BUFFER_BIT,N.NEAREST)):oe?N.copyTexSubImage3D(yt,U,vt,Yt,ie+bn,_t,Rt,tt,lt):N.copyTexSubImage2D(yt,U,vt,Yt,ie+bn,_t,Rt,tt,lt);Et.bindFramebuffer(N.READ_FRAMEBUFFER,null),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else oe?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(yt,U,vt,Yt,ie,tt,lt,gt,De,$t,ae.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(yt,U,vt,Yt,ie,tt,lt,gt,De,ae.data):N.texSubImage3D(yt,U,vt,Yt,ie,tt,lt,gt,De,$t,ae):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,vt,Yt,tt,lt,De,$t,ae.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,vt,Yt,ae.width,ae.height,De,ae.data):N.texSubImage2D(N.TEXTURE_2D,U,vt,Yt,tt,lt,De,$t,ae);N.pixelStorei(N.UNPACK_ROW_LENGTH,dn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,je),N.pixelStorei(N.UNPACK_SKIP_ROWS,ii),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oe),U===0&&D.generateMipmaps&&N.generateMipmap(yt),Et.unbindTexture()},this.copyTextureToTexture3D=function(S,D,B=null,O=null,U=0){return S.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,O=arguments[1]||null,S=arguments[2],D=arguments[3],U=arguments[4]||0),qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,D,B,O,U)},this.initRenderTarget=function(S){wt.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),Et.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,Et.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}class Ta{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new Ta(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ko extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sm extends be{constructor(t=null,e=1,n=1,i,r,a,o,l,h=Ge,c=Ge,d,f){super(null,a,o,l,h,c,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bo extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vi=new te,Oo=new te,bs=[],zo=new ti,rm=new te,Gi=new Y,Vi=new ei;class rn extends Y{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),zo.copy(t.boundingBox).applyMatrix4(vi),this.boundingBox.union(zo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),Vi.copy(t.boundingSphere).applyMatrix4(vi),this.boundingSphere.union(Vi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Gi.geometry=this.geometry,Gi.material=this.material,Gi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vi.copy(this.boundingSphere),Vi.applyMatrix4(n),t.ray.intersectsSphere(Vi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vi),Oo.multiplyMatrices(n,vi),Gi.matrixWorld=Oo,Gi.raycast(t,bs);for(let a=0,o=bs.length;a<o;a++){const l=bs[a];l.instanceId=r,l.object=this,e.push(l)}bs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sm(new Float32Array(i*this.count),i,this.count,va,ln));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Dl extends ni{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zs=new L,Hs=new L,Ho=new te,Wi=new ba,ws=new ei,br=new L,Go=new L;class am extends de{constructor(t=new we,e=new Dl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zs.fromBufferAttribute(e,i-1),Hs.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zs.distanceTo(Hs);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(i),ws.radius+=r,t.ray.intersectsSphere(ws)===!1)return;Ho.copy(i).invert(),Wi.copy(t.ray).applyMatrix4(Ho);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=h){const u=c.getX(_),x=c.getX(_+1),b=Es(this,t,Wi,l,u,x);b&&e.push(b)}if(this.isLineLoop){const _=c.getX(g-1),m=c.getX(p),u=Es(this,t,Wi,l,_,m);u&&e.push(u)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=h){const u=Es(this,t,Wi,l,_,_+1);u&&e.push(u)}if(this.isLineLoop){const _=Es(this,t,Wi,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Es(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(zs.fromBufferAttribute(a,i),Hs.fromBufferAttribute(a,r),e.distanceSqToSegment(zs,Hs,br,Go)>n)return;br.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(br);if(!(l<t.near||l>t.far))return{distance:l,point:Go.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Vo=new L,Wo=new L;class om extends am{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Vo.fromBufferAttribute(e,i),Wo.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vo.distanceTo(Wo);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ul extends ni{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xo=new te,fa=new ba,Ts=new ei,As=new L;class lm extends de{constructor(t=new we,e=new Ul){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(i),Ts.radius+=r,t.ray.intersectsSphere(Ts)===!1)return;Xo.copy(i).invert(),fa.copy(t.ray).applyMatrix4(Xo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,_=p;g<_;g++){const m=h.getX(g);As.fromBufferAttribute(d,m),qo(As,m,l,i,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,_=p;g<_;g++)As.fromBufferAttribute(d,g),qo(As,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qo(s,t,e,n,i,r,a){const o=fa.distanceSqToPoint(s);if(o<e){const l=new L;fa.closestPointToPoint(s,l),l.applyMatrix4(n);const h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class cm extends be{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qs extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],h=new L,c=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const p=n+d/e*i;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ft extends we{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const c=[],d=[],f=[],p=[];let g=0;const _=[],m=n/2;let u=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(p,2));function x(){const v=new L,R=new L;let T=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const w=[],y=C/r,P=y*(e-t)+t;for(let z=0;z<=i;z++){const k=z/i,W=k*l+o,$=Math.sin(W),V=Math.cos(W);R.x=P*$,R.y=-y*n+m,R.z=P*V,d.push(R.x,R.y,R.z),v.set($,A,V).normalize(),f.push(v.x,v.y,v.z),p.push(k,1-y),w.push(g++)}_.push(w)}for(let C=0;C<i;C++)for(let w=0;w<r;w++){const y=_[w][C],P=_[w+1][C],z=_[w+1][C+1],k=_[w][C+1];(t>0||w!==0)&&(c.push(y,P,k),T+=3),(e>0||w!==r-1)&&(c.push(P,z,k),T+=3)}h.addGroup(u,T,0),u+=T}function b(v){const R=g,T=new kt,A=new L;let C=0;const w=v===!0?t:e,y=v===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const P=g;for(let z=0;z<=i;z++){const W=z/i*l+o,$=Math.cos(W),V=Math.sin(W);A.x=w*V,A.y=m*y,A.z=w*$,d.push(A.x,A.y,A.z),f.push(0,y,0),T.x=$*.5+.5,T.y=V*.5*y+.5,p.push(T.x,T.y),g++}for(let z=0;z<i;z++){const k=R+z,W=P+z;v===!0?c.push(W,W+1,k):c.push(W+1,W,k),C+=3}h.addGroup(u,C,v===!0?1:2),u+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Le extends Ft{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Le(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Aa extends we{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),h(n),c(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new L,v=new L,R=new L;for(let T=0;T<e.length;T+=3)p(e[T+0],b),p(e[T+1],v),p(e[T+2],R),l(b,v,R,x)}function l(x,b,v,R){const T=R+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const w=x.clone().lerp(v,C/T),y=b.clone().lerp(v,C/T),P=T-C;for(let z=0;z<=P;z++)z===0&&C===T?A[C][z]=w:A[C][z]=w.clone().lerp(y,z/P)}for(let C=0;C<T;C++)for(let w=0;w<2*(T-C)-1;w++){const y=Math.floor(w/2);w%2===0?(f(A[C][y+1]),f(A[C+1][y]),f(A[C][y])):(f(A[C][y+1]),f(A[C+1][y+1]),f(A[C+1][y]))}}function h(x){const b=new L;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(x),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function c(){const x=new L;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const v=m(x)/2/Math.PI+.5,R=u(x)/Math.PI+.5;a.push(v,1-R)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){const b=a[x+0],v=a[x+2],R=a[x+4],T=Math.max(b,v,R),A=Math.min(b,v,R);T>.9&&A<.1&&(b<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,b){const v=x*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function g(){const x=new L,b=new L,v=new L,R=new L,T=new kt,A=new kt,C=new kt;for(let w=0,y=0;w<r.length;w+=9,y+=6){x.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),T.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),R.copy(x).add(b).add(v).divideScalar(3);const P=m(R);_(T,y+0,x,P),_(A,y+2,b,P),_(C,y+4,v,P)}}function _(x,b,v,R){R<0&&x.x===1&&(a[b]=x.x-1),v.x===0&&v.z===0&&(a[b]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.vertices,t.indices,t.radius,t.details)}}class Ye extends Aa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ye(t.radius,t.detail)}}class Ie extends we{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],d=new L,f=new L,p=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){const x=[],b=u/n;let v=0;u===0&&a===0?v=.5/e:u===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const T=R/e;d.x=-t*Math.cos(i+T*r)*Math.sin(a+b*o),d.y=t*Math.cos(a+b*o),d.z=t*Math.sin(i+T*r)*Math.sin(a+b*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(T+v,1-b),x.push(h++)}c.push(x)}for(let u=0;u<n;u++)for(let x=0;x<e;x++){const b=c[u][x+1],v=c[u][x],R=c[u+1][x],T=c[u+1][x+1];(u!==0||a>0)&&p.push(b,v,T),(u!==n-1||l<Math.PI)&&p.push(v,R,T)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ca extends we{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],h=[],c=new L,d=new L,f=new L;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),f.subVectors(d,c).normalize(),l.push(f.x,f.y,f.z),h.push(g/i),h.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,u=(i+1)*(p-1)+g,x=(i+1)*p+g;a.push(_,m,x),a.push(m,u,x)}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class mt extends ni{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ys extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Nl extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wr=new te,Yo=new L,$o=new L;class Fl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Yo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yo),$o.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($o),e.updateMatrixWorld(),wr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ko=new te,Xi=new L,Er=new L;class hm extends Fl{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xi),Er.copy(n.position),Er.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Er),n.updateMatrixWorld(),i.makeTranslation(-Xi.x,-Xi.y,-Xi.z),Ko.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ko)}}class Ei extends Ys{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class um extends Fl{constructor(){super(new Al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kl extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new um}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dm extends Ys{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pa);const xi={low:{pixelRatioCap:.9,shadowMapSize:512,shadowsEnabled:!1,grassCount:180,far:155,fogScale:1.25},medium:{pixelRatioCap:1.25,shadowMapSize:1024,shadowsEnabled:!0,grassCount:420,far:195,fogScale:1},high:{pixelRatioCap:1.6,shadowMapSize:2048,shadowsEnabled:!0,grassCount:680,far:240,fogScale:.88}};class fm{constructor(t,e="medium"){this.canvas=t,this.quality=xi[e]?e:"medium",this.renderer=new im({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Ne,this.renderer.toneMapping=il,this.renderer.toneMappingExposure=1.24,this.renderer.shadowMap.enabled=xi[this.quality].shadowsEnabled,this.renderer.shadowMap.type=el,this.renderer.autoClear=!1,this.scene=new ko,this.scene.background=new pt(8168122),this.scene.fog=new Ta(8956346,.0088),this.camera=new Fe(72,window.innerWidth/Math.max(1,window.innerHeight),.15,xi[this.quality].far),this.viewModelScene=new ko,this.viewModelCamera=new Fe(62,window.innerWidth/Math.max(1,window.innerHeight),.03,10),this.vmAmbient=new Nl(14215413,5524028,1.2),this.viewModelScene.add(this.vmAmbient),this.vmDir=new kl(16774365,1.25),this.vmDir.position.set(1.5,2.5,2),this.viewModelScene.add(this.vmDir),this.resize(),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize)}get preset(){return xi[this.quality]}setQuality(t){if(!xi[t])return;this.quality=t;const e=xi[t];this.renderer.shadowMap.enabled=e.shadowsEnabled,this.camera.far=e.far,this.camera.updateProjectionMatrix(),this.resize()}resize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),n=Math.min(window.devicePixelRatio||1,this.preset.pixelRatioCap);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.viewModelCamera.aspect=t/e,this.viewModelCamera.updateProjectionMatrix()}updateViewModelLight(t,e,n,i){this.vmAmbient.color.copy(t),this.vmAmbient.groundColor.copy(e),this.vmAmbient.intensity=Math.max(.18,n*.95),this.vmDir.color.copy(i),this.vmDir.intensity=Math.max(.08,n*.85)}render(t=!0){this.renderer.clear(!0,!0,!0),this.renderer.render(this.scene,this.camera),t&&(this.renderer.clearDepth(),this.renderer.render(this.viewModelScene,this.viewModelCamera))}dispose(){window.removeEventListener("resize",this._onResize),this.renderer.dispose()}}function Ue(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ee(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Te(s,t=1,e=1,n=!0){const i=new cm(s);return i.wrapS=Zn,i.wrapT=Zn,i.repeat.set(t,e),n&&(i.colorSpace=Ne),i.needsUpdate=!0,i}class pm{constructor(){this.cache=new Map}get(t,e=1,n=1){const i=`${t}:${e}:${n}`;if(this.cache.has(i))return this.cache.get(i);let r;if(this.cache.has(`__base_${t}`)?r=this.cache.get(`__base_${t}`):(r=this._buildBase(t),this.cache.set(`__base_${t}`,r)),e===1&&n===1)return r;const a=r.clone();return a.wrapS=Zn,a.wrapT=Zn,a.repeat.set(e,n),a.needsUpdate=!0,this.cache.set(i,a),a}_buildBase(t){switch(t){case"bark":return this._bark();case"barkBump":return this._barkBump();case"birchBark":return this._birchBark();case"pineNeedles":return this._pineNeedles();case"terrainDetail":return this._terrainDetail();case"rock":return this._rock();case"rockBump":return this._rockBump();case"caveWall":return this._caveWall();case"airplaneMetal":return this._airplaneMetal();case"suitcase":return this._suitcase();case"woodPlank":return this._woodPlank();case"logEnd":return this._logEnd();case"cannibalSkin":return this._cannibalSkin();case"leaf":return this._leaf();case"waterNormal":return this._waterNormal();default:return this._terrainDetail()}}_bark(){const t=Ee(256,256),e=t.getContext("2d"),n=Ue(101);e.fillStyle="#3b291d",e.fillRect(0,0,256,256);for(let i=0;i<160;i++){const r=n()*256,a=2+n()*8,o=Math.floor(38+n()*44);e.fillStyle=`rgb(${o+18}, ${o}, ${Math.floor(o*.62)})`,e.fillRect(r,0,a,256)}for(let i=0;i<240;i++){const r=n()*256,a=n()*256,o=14+n()*46;e.fillStyle=n()>.35?"rgba(20,12,8,0.55)":"rgba(92,70,48,0.28)",e.fillRect(r,a,1+n()*3,o)}return Te(t,1,2,!0)}_barkBump(){const t=Ee(128,128),e=t.getContext("2d"),n=Ue(102);e.fillStyle="#808080",e.fillRect(0,0,128,128);for(let i=0;i<120;i++){const r=n()*128,a=Math.floor(60+n()*140);e.fillStyle=`rgb(${a},${a},${a})`,e.fillRect(r,0,1+n()*4,128)}return Te(t,1,2,!1)}_birchBark(){const t=Ee(256,256),e=t.getContext("2d"),n=Ue(103);e.fillStyle="#d4d0c5",e.fillRect(0,0,256,256);for(let i=0;i<110;i++){const r=n()*256,a=n()*256,o=10+n()*34,l=2+n()*6;e.fillStyle=n()>.25?"rgba(42,38,34,0.8)":"rgba(96,86,74,0.45)",e.fillRect(r,a,o,l)}return Te(t,1,2,!0)}_pineNeedles(){const t=Ee(256,256),e=t.getContext("2d"),n=Ue(104);e.fillStyle="#335935",e.fillRect(0,0,256,256);for(let i=0;i<900;i++){const r=n()*256,a=n()*256,o=n()*Math.PI*2,l=8+n()*16,h=Math.floor(78+n()*64);e.strokeStyle=`rgb(${Math.floor(h*.56)}, ${h}, ${Math.floor(h*.48)})`,e.lineWidth=2.2,e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.cos(o)*l,a+Math.sin(o)*l),e.stroke()}return Te(t,2,2,!0)}_terrainDetail(){const t=Ee(256,256),e=t.getContext("2d"),n=Ue(105);e.fillStyle="#d8d8d2",e.fillRect(0,0,256,256);for(let i=0;i<1600;i++){const r=n()*256,a=n()*256,o=1+n()*4.5,l=Math.floor(175+n()*75);e.fillStyle=`rgba(${l},${l},${l-8},0.35)`,e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.fill()}for(let i=0;i<320;i++){const r=n()*256,a=n()*256;e.strokeStyle=n()>.5?"rgba(92,82,66,0.28)":"rgba(255,250,235,0.22)",e.lineWidth=1,e.beginPath(),e.moveTo(r,a),e.lineTo(r+(n()-.5)*9,a+(n()-.5)*9),e.stroke()}return Te(t,26,26,!0)}_rock(){const t=Ee(256,256),e=t.getContext("2d"),n=Ue(106);e.fillStyle="#5c5f5a",e.fillRect(0,0,256,256);for(let i=0;i<420;i++){const r=n()*256,a=n()*256,o=4+n()*18,l=Math.floor(65+n()*75),h=n()>.84?14:0;e.fillStyle=`rgba(${l-h/2}, ${l+h}, ${l-4}, 0.25)`,e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(24,26,24,0.45)",e.lineWidth=1.5;for(let i=0;i<28;i++){let r=n()*256,a=n()*256;e.beginPath(),e.moveTo(r,a);for(let o=0;o<4;o++)r+=(n()-.5)*32,a+=(n()-.5)*32,e.lineTo(r,a);e.stroke()}return Te(t,2,2,!0)}_rockBump(){const t=Ee(128,128),e=t.getContext("2d"),n=Ue(107);e.fillStyle="#808080",e.fillRect(0,0,128,128);for(let i=0;i<260;i++){const r=Math.floor(40+n()*170);e.fillStyle=`rgba(${r},${r},${r},0.35)`,e.beginPath(),e.arc(n()*128,n()*128,2+n()*12,0,Math.PI*2),e.fill()}return Te(t,2,2,!1)}_caveWall(){const t=Ee(256,256),e=t.getContext("2d"),n=Ue(108);e.fillStyle="#242322",e.fillRect(0,0,256,256);for(let i=0;i<480;i++){const r=Math.floor(22+n()*44);e.fillStyle=`rgba(${r+4},${r+2},${r},0.32)`,e.beginPath(),e.arc(n()*256,n()*256,4+n()*22,0,Math.PI*2),e.fill()}for(let i=0;i<45;i++){e.strokeStyle="rgba(10,10,10,0.65)",e.lineWidth=2,e.beginPath();const r=n()*256,a=n()*256;e.moveTo(r,a),e.lineTo(r+(n()-.5)*44,a+(n()-.5)*44),e.stroke()}return Te(t,3,2,!0)}_airplaneMetal(){const t=Ee(256,256),e=t.getContext("2d"),n=Ue(109);e.fillStyle="#cfd3d4",e.fillRect(0,0,256,256);const i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(60,64,66,0.18)"),i.addColorStop(.55,"rgba(220,224,225,0.0)"),i.addColorStop(1,"rgba(58,48,38,0.48)"),e.fillStyle=i,e.fillRect(0,0,256,256),e.fillStyle="#9e2822",e.fillRect(0,128,256,22),e.fillStyle="#1f2b38",e.fillRect(0,152,256,6),e.strokeStyle="rgba(70,74,78,0.45)",e.lineWidth=1.5;for(let r=0;r<256;r+=64)e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke();for(let r=0;r<256;r+=64)e.beginPath(),e.moveTo(0,r),e.lineTo(256,r),e.stroke();for(let r=0;r<65;r++){e.strokeStyle=`rgba(38,34,30,${.12+n()*.25})`,e.beginPath();const a=n()*256,o=n()*256;e.moveTo(a,o),e.lineTo(a+(n()-.5)*40,o+(n()-.5)*8),e.stroke()}return Te(t,2,1,!0)}_suitcase(){const t=Ee(128,128),e=t.getContext("2d"),n=Ue(110);e.fillStyle="#b4b9be",e.fillRect(0,0,128,128);for(let i=0;i<128;i+=8)e.fillStyle=i%16===0?"rgba(255,255,255,0.18)":"rgba(0,0,0,0.16)",e.fillRect(0,i,128,3);for(let i=0;i<120;i++)e.fillStyle=`rgba(0,0,0,${n()*.12})`,e.fillRect(n()*128,n()*128,4,2);return Te(t,1,1,!0)}_woodPlank(){const t=Ee(256,128),e=t.getContext("2d"),n=Ue(111);e.fillStyle="#6c4b30",e.fillRect(0,0,256,128);for(let i=0;i<120;i++){const r=n()*128,a=1+n()*3.5,o=Math.floor(n()*34-16);e.fillStyle=`rgb(${108+o}, ${75+o}, ${48+Math.floor(o*.7)})`,e.fillRect(0,r,256,a)}for(let i=32;i<128;i+=32)e.fillStyle="rgba(24,14,8,0.5)",e.fillRect(0,i,256,2);return Te(t,1,1,!0)}_logEnd(){const t=Ee(128,128),e=t.getContext("2d");e.fillStyle="#9e7448",e.fillRect(0,0,128,128);const n=64,i=64;for(let r=60;r>4;r-=5)e.strokeStyle=r%10===0?"#74502d":"#b78c5d",e.lineWidth=2.5,e.beginPath(),e.arc(n,i,r,0,Math.PI*2),e.stroke();return e.strokeStyle="#382518",e.lineWidth=6,e.beginPath(),e.arc(n,i,61,0,Math.PI*2),e.stroke(),Te(t,1,1,!0)}_cannibalSkin(){const t=Ee(128,128),e=t.getContext("2d"),n=Ue(112);e.fillStyle="#a99e90",e.fillRect(0,0,128,128);for(let i=0;i<200;i++)e.fillStyle=n()>.5?"rgba(65,58,50,0.2)":"rgba(205,195,180,0.18)",e.beginPath(),e.arc(n()*128,n()*128,3+n()*10,0,Math.PI*2),e.fill();return e.fillStyle="rgba(138,24,20,0.75)",e.fillRect(0,26,128,10),e.fillRect(0,52,128,7),e.fillStyle="rgba(232,226,214,0.68)",e.fillRect(0,39,128,6),e.fillRect(0,68,128,5),Te(t,1,1,!0)}_leaf(){const t=Ee(128,128),e=t.getContext("2d"),n=Ue(113);e.fillStyle="#2d4b26",e.fillRect(0,0,128,128);for(let i=0;i<160;i++){const r=n()*128,a=n()*128;e.save(),e.translate(r,a),e.rotate(n()*Math.PI*2);const o=Math.floor(55+n()*52);e.fillStyle=`rgb(${Math.floor(o*.56)}, ${o}, ${Math.floor(o*.36)})`,e.beginPath(),e.ellipse(0,0,12,5,0,0,Math.PI*2),e.fill(),e.restore()}return Te(t,2,2,!0)}_waterNormal(){const t=Ee(128,128),e=t.getContext("2d"),n=Ue(114);e.fillStyle="#8080ff",e.fillRect(0,0,128,128);for(let i=0;i<180;i++){const r=n()*128,a=n()*128,o=10+n()*24,l=Math.floor(110+n()*45);e.fillStyle=`rgba(${l},${l+8},255,0.28)`,e.fillRect(r,a,o,2+n()*4)}return Te(t,8,8,!1)}}class mm{constructor(){this.ctx=null,this.masterGain=null,this.volume=.7,this.enabled=!1,this.paused=!1,this.windGain=null,this.rainGain=null,this.caveGain=null,this.noiseBuffer=null,this.ambientTimer=0}unlock(){if(this.enabled&&this.ctx){this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.volume,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this._createPinkNoiseBuffer(3),this._startAmbientBeds(),this.enabled=!0}catch{this.enabled=!1}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.05)}setPaused(t){this.paused=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.enabled&&this.ctx.resume().catch(()=>{}))}_createPinkNoiseBuffer(t){const e=this.ctx.sampleRate,n=Math.floor(e*t),i=this.ctx.createBuffer(1,n,e),r=i.getChannelData(0);let a=0,o=0,l=0,h=0,c=0,d=0,f=0;for(let p=0;p<n;p++){const g=Math.random()*2-1;a=.99886*a+g*.0555179,o=.99332*o+g*.0750759,l=.969*l+g*.153852,h=.8665*h+g*.3104856,c=.55*c+g*.5329522,d=-.7616*d-g*.016898,r[p]=(a+o+l+h+c+d+f+g*.5362)*.08,f=g*.115926}return i}_startAmbientBeds(){const t=(i,r,a,o)=>{const l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;const h=this.ctx.createBiquadFilter();h.type=r,h.frequency.value=i,h.Q.value=a;const c=this.ctx.createGain();return c.gain.value=o,l.connect(h),h.connect(c),c.connect(this.masterGain),l.start(),c};this.windGain=t(320,"bandpass",.8,.14),this.rainGain=t(1800,"highpass",.5,0);const e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=46;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=110,this.caveGain=this.ctx.createGain(),this.caveGain.gain.value=0,e.connect(n),n.connect(this.caveGain),this.caveGain.connect(this.masterGain),e.start()}updateAmbience(t,{isCave:e,isNight:n,rainIntensity:i}){if(!this.enabled||!this.ctx||this.paused)return;const r=this.ctx.currentTime;this.windGain.gain.setTargetAtTime(e?.02:.14+i*.18+(n?.04:0),r,.4),this.rainGain.gain.setTargetAtTime(e?0:i*.25,r,.35),this.caveGain.gain.setTargetAtTime(e?.16:0,r,.45),this.ambientTimer-=t,this.ambientTimer<=0&&(e?(this._playWaterDrip(),this.ambientTimer=3.5+Math.random()*5):!n&&i<.4?(this._playBirdChirp(),this.ambientTimer=4+Math.random()*7):n?(Math.random()<.22?this.playCannibalScream(.16):this._playCricketChirp(),this.ambientTimer=3+Math.random()*6):this.ambientTimer=5)}_playBirdChirp(){if(!this.enabled)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine";const i=1800+Math.random()*1400;e.frequency.setValueAtTime(i,t),e.frequency.exponentialRampToValueAtTime(i*1.4,t+.08),e.frequency.exponentialRampToValueAtTime(i*.9,t+.16),n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.035,t+.03),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.22)}_playCricketChirp(){if(!this.enabled)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.value=3900+Math.random()*300;const r=t+e*.09;i.gain.setValueAtTime(.001,r),i.gain.linearRampToValueAtTime(.02,r+.02),i.gain.exponentialRampToValueAtTime(.001,r+.06),n.connect(i),i.connect(this.masterGain),n.start(r),n.stop(r+.07)}}_playWaterDrip(){if(!this.enabled)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(900+Math.random()*500,t),e.frequency.exponentialRampToValueAtTime(2200,t+.07),n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.08,t+.01),n.gain.exponentialRampToValueAtTime(.001,t+.14),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.15)}_playNoiseBurst(t,e,n,i="bandpass",r=1.2){if(!this.enabled||!this.noiseBuffer)return;const a=this.ctx.currentTime,o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type=i,l.frequency.value=t,l.Q.value=r;const h=this.ctx.createGain();h.gain.setValueAtTime(n,a),h.gain.exponentialRampToValueAtTime(.001,a+e),o.connect(l),l.connect(h),h.connect(this.masterGain),o.start(a,Math.random()*1.5,e)}_playTone(t,e,n,i="sine",r=.18){if(!this.enabled)return;const a=this.ctx.currentTime,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=i,o.frequency.setValueAtTime(t,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+n),l.gain.setValueAtTime(r,a),l.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(l),l.connect(this.masterGain),o.start(a),o.stop(a+n+.02)}playChop(){this._playTone(155,58,.11,"triangle",.34),this._playNoiseBurst(620,.09,.28,"bandpass",1.4)}playTreeFall(){this._playTone(95,32,.85,"sawtooth",.14),setTimeout(()=>{this._playTone(72,26,.45,"triangle",.42),this._playNoiseBurst(180,.55,.42,"lowpass",1)},650)}playSwing(){this._playNoiseBurst(420,.14,.18,"bandpass",1.8)}playHitFlesh(){this._playTone(190,52,.14,"sawtooth",.24),this._playNoiseBurst(900,.12,.26,"bandpass",1.1)}playBlock(){this._playTone(540,260,.12,"square",.16),this._playNoiseBurst(1400,.08,.18,"highpass",1)}playFootstep(t="grass"){const e=t==="sand"?950:t==="rock"?420:t==="water"?1300:280;this._playNoiseBurst(e+Math.random()*120,.08,t==="water"?.18:.09,"bandpass",1.2)}playLighterFlick(){this._playTone(1950,980,.04,"square",.12),setTimeout(()=>this._playNoiseBurst(2600,.11,.16,"bandpass",1.5),40)}playSuitcaseSmash(){this._playTone(220,75,.16,"square",.2),this._playNoiseBurst(1100,.22,.3,"bandpass",.9)}playBuildPlace(){this._playTone(300,140,.14,"triangle",.24),this._playNoiseBurst(500,.12,.2,"bandpass",1)}playBuildComplete(){this._playTone(320,480,.18,"triangle",.22),setTimeout(()=>this._playTone(480,640,.24,"triangle",.22),110)}playCraft(){this._playTone(420,560,.14,"triangle",.18),setTimeout(()=>this._playNoiseBurst(800,.12,.16,"bandpass",1.4),70)}playEat(){this._playNoiseBurst(750,.14,.18,"bandpass",1.6),setTimeout(()=>this._playNoiseBurst(680,.12,.16,"bandpass",1.6),140)}playDrink(){this._playTone(340,580,.14,"sine",.14),setTimeout(()=>this._playTone(360,520,.12,"sine",.12),140)}playCookSizzle(){this._playNoiseBurst(3200,.45,.14,"highpass",.8)}playCannibalScream(t=.28){if(!this.enabled)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createOscillator(),r=this.ctx.createGain(),a=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(520+Math.random()*140,e),n.frequency.exponentialRampToValueAtTime(920,e+.18),n.frequency.exponentialRampToValueAtTime(240,e+.65),i.frequency.value=18,r.gain.value=45,i.connect(r),r.connect(n.frequency);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=950,o.Q.value=1.6,a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(t,e+.06),a.gain.exponentialRampToValueAtTime(.001,e+.72),n.connect(o),o.connect(a),a.connect(this.masterGain),n.start(e),i.start(e),n.stop(e+.74),i.stop(e+.74)}playPlayerHurt(){this._playTone(130,42,.22,"sawtooth",.34),this._playNoiseBurst(360,.18,.24,"lowpass",1)}playThunder(){this._playNoiseBurst(120,1.5,.42,"lowpass",.6),this._playTone(68,28,1.2,"triangle",.28)}playMolotovExplode(){this._playNoiseBurst(260,.9,.48,"lowpass",.7),this._playTone(120,34,.45,"sawtooth",.32)}playBowShoot(){this._playTone(260,95,.16,"triangle",.24),this._playNoiseBurst(1900,.14,.16,"bandpass",2)}playUiClick(){this._playTone(580,420,.05,"sine",.1)}playBookPage(){this._playNoiseBurst(1700,.11,.14,"bandpass",1.4)}}class gm{constructor(t={}){this.lookSensitivity=t.lookSensitivity??1,this.invertY=t.invertY??!1,this.onAction=t.onAction||(()=>{}),this.moveX=0,this.moveY=0,this.sprint=!1,this.sprintToggle=!1,this.crouch=!1,this.lookDeltaX=0,this.lookDeltaY=0,this.attackHeld=!1,this.blockHeld=!1,this.keys=new Set,this.movePointerId=null,this.moveOriginX=0,this.moveOriginY=0,this.moveMaxRadius=48,this.lookPointerId=null,this.lookLastX=0,this.lookLastY=0,this.joystickEl=null,this.joystickThumbEl=null,this.isTouchActive=!1,this.pointerLocked=!1,this.paused=!0,this._bindEvents()}setPaused(t){this.paused=t,t&&this.resetMovement()}resetMovement(){this.moveX=0,this.moveY=0,this.lookDeltaX=0,this.lookDeltaY=0,this.attackHeld=!1,this.blockHeld=!1,this.movePointerId=null,this.lookPointerId=null,this.keys.clear(),this.joystickEl&&this.joystickEl.classList.remove("active"),this.joystickThumbEl&&(this.joystickThumbEl.style.transform="translate(0px, 0px)")}attachTouchZones(t,e,n,i){if(this.joystickEl=n,this.joystickThumbEl=i,t){t.addEventListener("pointerdown",a=>{if(!this.paused&&(a.preventDefault(),a.stopPropagation(),this.isTouchActive=!0,this.movePointerId===null)){this.movePointerId=a.pointerId;try{t.setPointerCapture(a.pointerId)}catch{}this.moveOriginX=a.clientX,this.moveOriginY=a.clientY,this.joystickEl&&(this.joystickEl.style.left=`${a.clientX}px`,this.joystickEl.style.top=`${a.clientY}px`,this.joystickEl.classList.add("active")),this.joystickThumbEl&&(this.joystickThumbEl.style.transform="translate(0px, 0px)")}}),t.addEventListener("pointermove",a=>{if(a.pointerId!==this.movePointerId)return;a.preventDefault();const o=a.clientX-this.moveOriginX,l=a.clientY-this.moveOriginY,h=Math.hypot(o,l),c=Math.min(h,this.moveMaxRadius),d=Math.atan2(l,o),f=h>6?Math.cos(d)*c/this.moveMaxRadius:0,p=h>6?Math.sin(d)*c/this.moveMaxRadius:0;this.moveX=f,this.moveY=p,this.sprint=this.sprintToggle||h>this.moveMaxRadius*.88&&p<-.35,this.joystickThumbEl&&(this.joystickThumbEl.style.transform=`translate(${f*this.moveMaxRadius*.72}px, ${p*this.moveMaxRadius*.72}px)`)});const r=a=>{a.pointerId===this.movePointerId&&(this.movePointerId=null,this.moveX=0,this.moveY=0,this.sprint=this.sprintToggle,this.joystickEl&&this.joystickEl.classList.remove("active"),this.joystickThumbEl&&(this.joystickThumbEl.style.transform="translate(0px, 0px)"))};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)}if(e){e.addEventListener("pointerdown",a=>{if(!this.paused&&(a.preventDefault(),a.pointerType==="touch"&&(this.isTouchActive=!0),this.lookPointerId===null)){this.lookPointerId=a.pointerId;try{e.setPointerCapture(a.pointerId)}catch{}this.lookLastX=a.clientX,this.lookLastY=a.clientY}}),e.addEventListener("pointermove",a=>{if(a.pointerId!==this.lookPointerId)return;a.preventDefault();const o=a.clientX-this.lookLastX,l=a.clientY-this.lookLastY;this.lookLastX=a.clientX,this.lookLastY=a.clientY;const h=.0052*this.lookSensitivity;this.lookDeltaX+=o*h,this.lookDeltaY+=l*h*(this.invertY?-1:1)});const r=a=>{a.pointerId===this.lookPointerId&&(this.lookPointerId=null)};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r)}}_bindEvents(){window.addEventListener("keydown",t=>{if(!(t.repeat&&["KeyB","KeyI","Tab","KeyM","KeyE","KeyL","KeyC","Escape","KeyG","KeyR","Space"].includes(t.code))){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(t.code)&&(this.paused||t.preventDefault()),this.keys.add(t.code),t.code==="Escape"){this.onAction("pause");return}if(t.code==="KeyB"){this.onAction("book");return}if(t.code==="KeyI"||t.code==="Tab"){t.preventDefault(),this.onAction("inventory");return}if(t.code==="KeyM"){this.onAction("map");return}this.paused||(t.code==="Space"?this.onAction("jump"):t.code==="KeyC"||t.code==="ControlLeft"?this.onAction("crouch"):t.code==="KeyL"?this.onAction("lighter"):t.code==="KeyE"?this.onAction("interact"):t.code==="KeyG"?this.onAction("dropLog"):t.code==="KeyR"?this.onAction("bpRotate"):t.code==="Enter"?this.onAction("bpConfirm"):t.code==="Digit1"?this.onAction("hotbar",0):t.code==="Digit2"?this.onAction("hotbar",1):t.code==="Digit3"?this.onAction("hotbar",2):t.code==="Digit4"?this.onAction("hotbar",3):t.code==="KeyF"&&this.onAction("attack"))}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=!!document.pointerLockElement}),window.addEventListener("mousemove",t=>{if(this.paused||!this.pointerLocked)return;const e=.0024*this.lookSensitivity;this.lookDeltaX+=t.movementX*e,this.lookDeltaY+=t.movementY*e*(this.invertY?-1:1)}),window.addEventListener("mousedown",t=>{this.paused||!this.pointerLocked||(t.button===0?(this.attackHeld=!0,this.onAction("attack")):t.button===2&&(this.blockHeld=!0))}),window.addEventListener("mouseup",t=>{t.button===0&&(this.attackHeld=!1),t.button===2&&(this.blockHeld=!1)}),window.addEventListener("contextmenu",t=>{this.paused||t.preventDefault()})}sampleMovement(){let t=this.moveX,e=this.moveY,n=!1;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1,n=!0),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1,n=!0),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1,n=!0),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1,n=!0);const i=Math.hypot(t,e);i>1&&(t/=i,e/=i);const r=n?this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.sprintToggle:this.sprint,a=this.lookDeltaX,o=this.lookDeltaY;return this.lookDeltaX=0,this.lookDeltaY=0,{moveX:t,moveY:e,sprint:r,lookDeltaX:a,lookDeltaY:o}}}function Cs(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function _m(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=Cs(e,n),h=Cs(e+1,n),c=Cs(e,n+1),d=Cs(e+1,n+1);return l+(h-l)*a+(c-l)*o+(l-h-c+d)*a*o}function Rs(s,t,e=4){let n=0,i=.5,r=1;for(let a=0;a<e;a++)n+=_m(s*r,t*r)*i,r*=2.02,i*=.5;return n}function qe(s,t,e){const n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)}const Gs=180,Tr=128,jo=Gs/2,se={x:-32,z:22,radius:11.5,waterY:2.6},Vt={x:-4,z:-6},$e={x:18,z:-50},ve={x:300,z:0};class vm{constructor(t,e){this.scene=t,this.size=Gs,this.segments=Tr,this.heights=new Float32Array((Tr+1)*(Tr+1)),this._generateMesh(e)}_computeRawHeight(t,e){const n=t/74,i=e/68,r=Math.sqrt(n*n+i*i),a=(Rs(t*.025+11.3,e*.025-4.7,3)-.5)*.28,o=1-qe(.68,1.04,r+a),l=Rs(t*.022+3.1,e*.022+7.4,4)*7.2,h=(Rs(t*.08,e*.08,2)-.5)*.85;let c=-2.2+o*(4.6+l+h);const d=qe(34,62,e);c=cn.lerp(c,Math.max(-1.6,c*.35+.4),d*.78);const f=Math.hypot((t-12)*.75,e+55),p=(1-qe(6,28,f))*11.5;c+=p*o;const g=Math.hypot(t-$e.x,e-($e.z+5)),_=1-qe(4.5,11,g);c=cn.lerp(c,7.6,_*.85);const m=Math.hypot(t-Vt.x,e-Vt.z),u=1-qe(8.5,22,m);c=cn.lerp(c,4.6,u*.92);const x=Math.hypot(t-se.x,e-se.z);if(x<se.radius+7){const b=1-qe(se.radius-4.5,se.radius+6.5,x);c=cn.lerp(c,1.55,b*.96)}return c}_generateMesh(t){const e=new Fn(this.size,this.size,this.segments,this.segments);e.rotateX(-Math.PI/2);const n=e.attributes.position,i=new Float32Array(n.count*3);for(let _=0;_<=this.segments;_++)for(let m=0;m<=this.segments;m++){const u=_*(this.segments+1)+m,x=n.getX(u),b=n.getZ(u),v=this._computeRawHeight(x,b);n.setY(u,v),this.heights[u]=v}e.computeVertexNormals();const r=e.attributes.normal,a=new pt(12560254),o=new pt(8153681),l=new pt(3889456),h=new pt(4670766),c=new pt(6112816),d=new pt(6448479),f=new pt(4932658),p=new pt;for(let _=0;_<n.count;_++){const m=n.getX(_),u=n.getY(_),x=n.getZ(_),v=1-r.getY(_),R=Math.hypot(m-se.x,x-se.z),T=Math.hypot(m-Vt.x,x-Vt.z),A=Rs(m*.09+4.2,x*.09-1.9,2);if(u<.25?p.copy(o):u<1.65?p.copy(o).lerp(a,qe(.25,1.3,u)):u<2.7?p.copy(a).lerp(l,qe(1.65,2.7,u)):p.copy(l).lerp(h,A*.72),R<se.radius+3.8&&u<3.4){const C=1-qe(se.radius-1.5,se.radius+3.6,R);p.lerp(f,C*.85)}if(T<12){const C=(1-qe(3,12,T))*(.45+A*.4);p.lerp(c,C*.7)}if(v>.16||u>10.5){const C=Math.max(qe(.16,.34,v),qe(10.5,14.2,u)*.85);p.lerp(d,C)}i[_*3]=p.r,i[_*3+1]=p.g,i[_*3+2]=p.b}e.setAttribute("color",new Be(i,3));const g=new mt({vertexColors:!0,map:t.get("terrainDetail"),roughness:.94,metalness:.02});this.mesh=new Y(e,g),this.mesh.receiveShadow=!0,this.scene.add(this.mesh)}getHeightAt(t,e){if(t>250)return this.getCaveHeightAt(t,e);const n=(t+jo)/this.size*this.segments,i=(e+jo)/this.size*this.segments,r=Math.max(0,Math.min(this.segments-1,Math.floor(n))),a=Math.max(0,Math.min(this.segments-1,Math.floor(i))),o=Math.max(0,Math.min(1,n-r)),l=Math.max(0,Math.min(1,i-a)),h=this.segments+1,c=this.heights[a*h+r],d=this.heights[a*h+r+1],f=this.heights[(a+1)*h+r],p=this.heights[(a+1)*h+r+1],g=c+(d-c)*o,_=f+(p-f)*o;return g+(_-g)*l}getCaveHeightAt(t,e){const n=t-ve.x,i=e-ve.z;return Math.sin(n*.25)*.12+Math.cos(i*.22)*.12}getNormalYAt(t,e){const i=this.getHeightAt(t-.7,e),r=this.getHeightAt(t+.7,e),a=this.getHeightAt(t,e-.7),o=this.getHeightAt(t,e+.7);return new L(i-r,2*.7,a-o).normalize().y}isInPond(t,e){return Math.hypot(t-se.x,e-se.z)<se.radius-1.2}getSurfaceType(t,e){if(t>250)return"rock";const n=this.getHeightAt(t,e);return this.isInPond(t,e)&&n<se.waterY-.1||n<.25?"water":n<1.85?"sand":this.getNormalYAt(t,e)<.85||n>11.2?"rock":"grass"}}const Ar=520;class xm{constructor(t,e){this.scene=t,this.gameRenderer=e,this.day=1,this.timeOfDay=8.5,this.hoursPerSecond=24/540,this.weather="CLEAR",this.weatherTimer=140,this.rainIntensity=0,this.thunderTimer=18,this.lightningFlash=0,this.sunLight=new kl(16773590,2),this.sunLight.castShadow=!0;const n=e.preset.shadowMapSize;this.sunLight.shadow.mapSize.set(n,n),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=110,this.sunLight.shadow.camera.left=-32,this.sunLight.shadow.camera.right=32,this.sunLight.shadow.camera.top=32,this.sunLight.shadow.camera.bottom=-32,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new Nl(12441583,3885102,.85),t.add(this.hemiLight),this.ambientLight=new dm(2109504,.14),t.add(this.ambientLight);const i=new Ie(185,16,12);this.skyMat=new ke({color:8103101,side:Se,fog:!1}),this.skyDome=new Y(i,this.skyMat),t.add(this.skyDome),this.sunDisc=new Y(new Ie(4.2,10,10),new ke({color:16774351,fog:!1})),t.add(this.sunDisc),this.moonDisc=new Y(new Ie(2.8,10,10),new ke({color:14280447,fog:!1})),t.add(this.moonDisc);const r=new Float32Array(320*3);for(let o=0;o<320;o++){const l=Math.random()*Math.PI*2,h=Math.acos(.15+Math.random()*.85),c=172;r[o*3]=c*Math.sin(h)*Math.cos(l),r[o*3+1]=c*Math.cos(h),r[o*3+2]=c*Math.sin(h)*Math.sin(l)}const a=new we;a.setAttribute("position",new Be(r,3)),this.starMat=new Ul({color:15134719,size:1.4,transparent:!0,opacity:0,fog:!1}),this.stars=new lm(a,this.starMat),t.add(this.stars),this.rainGeo=new we,this.rainPositions=new Float32Array(Ar*6);for(let o=0;o<Ar;o++){const l=(Math.random()-.5)*32,h=Math.random()*18,c=(Math.random()-.5)*32;this.rainPositions[o*6]=l,this.rainPositions[o*6+1]=h,this.rainPositions[o*6+2]=c,this.rainPositions[o*6+3]=l,this.rainPositions[o*6+4]=h-.85,this.rainPositions[o*6+5]=c}this.rainGeo.setAttribute("position",new Be(this.rainPositions,3)),this.rainMat=new Dl({color:11454170,transparent:!0,opacity:0}),this.rainLines=new om(this.rainGeo,this.rainMat),this.rainLines.frustumCulled=!1,t.add(this.rainLines),this.tmpSky=new pt,this.tmpFog=new pt,this.tmpSun=new pt,this.tmpGround=new pt}get isNight(){return this.timeOfDay<5.7||this.timeOfDay>=19.7}getFormattedTime(){const t=Math.floor(this.timeOfDay)%24,e=Math.floor((this.timeOfDay-Math.floor(this.timeOfDay))*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}advanceToMorning(){this.timeOfDay>=7&&(this.day+=1),this.timeOfDay=7,this.weather=Math.random()<.72?"CLEAR":"OVERCAST",this.weatherTimer=130}update(t,e,n,i){if(this.timeOfDay+=t*this.hoursPerSecond,this.timeOfDay>=24&&(this.timeOfDay-=24,this.day+=1),this.weatherTimer-=t,this.weatherTimer<=0){const x=Math.random();this.weather==="CLEAR"?(this.weather=x<.55?"OVERCAST":"RAIN",this.weatherTimer=90+Math.random()*60):this.weather==="OVERCAST"?(this.weather=x<.45?"RAIN":x<.7?"STORM":"CLEAR",this.weatherTimer=85+Math.random()*55):(this.weather=x<.65?"CLEAR":"OVERCAST",this.weatherTimer=120+Math.random()*80)}const r=this.weather==="STORM"?1:this.weather==="RAIN"?.68:0;if(this.rainIntensity=cn.lerp(this.rainIntensity,r,t*.4),this.weather==="STORM"&&!n&&(this.thunderTimer-=t,this.thunderTimer<=0&&(this.lightningFlash=1,this.thunderTimer=12+Math.random()*14,i&&i.playThunder())),this.lightningFlash>0&&(this.lightningFlash=Math.max(0,this.lightningFlash-t*2.8)),this.skyDome.position.copy(e),this.stars.position.copy(e),n){this.scene.background.setHex(461325),this.scene.fog.color.setHex(527376),this.scene.fog.density=.032,this.sunLight.intensity=.08,this.hemiLight.color.setHex(4877181),this.hemiLight.groundColor.setHex(2040358),this.hemiLight.intensity=.32,this.ambientLight.intensity=.18,this.sunDisc.visible=!1,this.moonDisc.visible=!1,this.starMat.opacity=0,this.rainMat.opacity=0,this.rainLines.visible=!1,this.gameRenderer.updateViewModelLight(new pt(5399666),new pt(2104344),.42,new pt(16758118));return}this.sunDisc.visible=!0,this.moonDisc.visible=!0;const a=(this.timeOfDay-6)/12*Math.PI,o=Math.sin(a),l=Math.cos(a),h=new L(l*.78,o,-.45).normalize();this.sunDisc.position.copy(e).addScaledVector(h,155),this.moonDisc.position.copy(e).addScaledVector(h,-155);const c=cn.clamp((o+.18)/.55,0,1),d=cn.clamp(1-Math.abs(o-.05)/.28,0,1),f=new pt(659741),p=new pt(11951675),g=new pt(8168122),_=new pt(3819346);this.tmpSky.copy(f).lerp(g,c),this.tmpSky.lerp(p,d*.62),(this.weather==="OVERCAST"||this.rainIntensity>.05)&&this.tmpSky.lerp(_,.52*(this.weather==="OVERCAST"?.6:1)),this.lightningFlash>0&&this.tmpSky.lerp(new pt(14477567),this.lightningFlash*.65),this.skyMat.color.copy(this.tmpSky),this.scene.background.copy(this.tmpSky),this.tmpFog.copy(this.tmpSky).lerp(new pt(3820866),c*.14),this.scene.fog.color.copy(this.tmpFog);const m=.0085+(1-c)*.011+this.rainIntensity*.011;this.scene.fog.density=m*this.gameRenderer.preset.fogScale;const u=o>-.05?h:h.clone().negate();if(this.sunLight.position.set(e.x+u.x*52,e.y+Math.max(12,u.y*52),e.z+u.z*52),this.sunLight.target.position.set(e.x,e.y,e.z),o>-.05){this.tmpSun.setHex(16774104).lerp(new pt(16749650),d*.68);const x=1-this.rainIntensity*.52-(this.weather==="OVERCAST"?.22:0);this.sunLight.intensity=(.48+c*2.25)*x+this.lightningFlash*2.2}else this.tmpSun.setHex(8956630),this.sunLight.intensity=.34+this.lightningFlash*2.5;if(this.sunLight.color.copy(this.tmpSun),this.hemiLight.color.copy(this.tmpSky).lerp(new pt(16777215),c*.32),this.tmpGround.setHex(2240547).lerp(new pt(6123588),c),this.hemiLight.groundColor.copy(this.tmpGround),this.hemiLight.intensity=.34+c*.96,this.ambientLight.intensity=.16+c*.22,this.starMat.opacity=Math.max(0,(1-c*1.5)*(1-this.rainIntensity)),this.gameRenderer.updateViewModelLight(this.hemiLight.color,this.tmpGround,.32+c*.75,this.tmpSun),this.rainLines.visible=this.rainIntensity>.03,this.rainLines.visible){this.rainMat.opacity=this.rainIntensity*.48,this.rainLines.position.set(e.x,e.y,e.z);const x=this.rainPositions,b=21*t;for(let v=0;v<Ar;v++){const R=v*6;if(x[R+1]-=b,x[R+4]-=b,x[R+1]<-4){const T=(Math.random()-.5)*32,A=13+Math.random()*6,C=(Math.random()-.5)*32;x[R]=T,x[R+1]=A,x[R+2]=C,x[R+3]=T-.08,x[R+4]=A-.9,x[R+5]=C}}this.rainGeo.attributes.position.needsUpdate=!0}}}class Mm{constructor(t,e){this.scene=t,this.oceanNormal=e.get("waterNormal",16,16),this.pondNormal=e.get("waterNormal",3,3);const n=new Fn(520,520,1,1);n.rotateX(-Math.PI/2);const i=new mt({color:1461343,roughness:.24,metalness:.28,normalMap:this.oceanNormal,normalScale:new kt(.35,.35),transparent:!0,opacity:.88});this.ocean=new Y(n,i),this.ocean.position.y=0,this.ocean.receiveShadow=!0,this.scene.add(this.ocean);const r=new qs(se.radius,28);r.rotateX(-Math.PI/2);const a=new mt({color:1924968,roughness:.18,metalness:.22,normalMap:this.pondNormal,normalScale:new kt(.28,.28),transparent:!0,opacity:.82});this.pond=new Y(r,a),this.pond.position.set(se.x,se.waterY,se.z),this.pond.receiveShadow=!0,this.scene.add(this.pond),this.time=0}update(t){this.time+=t,this.oceanNormal.offset.x=this.time*.025%1,this.oceanNormal.offset.y=this.time*.015%1,this.pondNormal.offset.x=this.time*.03%1,this.pondNormal.offset.y=-(this.time*.02)%1,this.ocean.position.y=Math.sin(this.time*.9)*.08}}class ym{constructor(t,e,n,i=[]){this.scene=t,this.terrain=e,this.colliders=[],this.suitcases=[],this.smashedIds=new Set(i),this.manifestFound=!1;const r=e.getHeightAt(Vt.x,Vt.z);this.group=new Zt,this.group.position.set(Vt.x,r,Vt.z),this.scene.add(this.group),this.metalMat=new mt({map:n.get("airplaneMetal"),roughness:.45,metalness:.55,side:tn}),this.darkMetal=new mt({color:2764339,roughness:.65,metalness:.6}),this.seatMat=new mt({color:2377323,roughness:.85,metalness:.05}),this.suitcaseMat=new mt({map:n.get("suitcase"),roughness:.6,metalness:.15}),this._buildFuselage(r),this._buildSuitcases(n),this.smokeOrigin=new L(Vt.x+6.4,r+1.25,Vt.z-2.4),this.smokeTimer=0,this.manifestPos=new L(Vt.x+1.1,r+.9,Vt.z+2.5),this.manifestMesh=new Y(new St(.32,.04,.44),new mt({color:15130312,roughness:.9})),this.manifestMesh.position.copy(this.manifestPos),this.manifestMesh.rotation.y=.5,this.scene.add(this.manifestMesh)}_buildFuselage(t){const e=new Y(new Ft(2.15,2.05,13.5,20,1,!0,0,Math.PI*1.62),this.metalMat);e.rotation.x=Math.PI/2,e.rotation.z=Math.PI*.19,e.position.set(0,1.55,0),e.castShadow=!0,e.receiveShadow=!0,this.group.add(e);const n=new Zt;n.position.set(-1.5,1.35,-8.5),n.rotation.y=.35,n.rotation.z=-.18;const i=new Y(new Le(1.9,3.8,16),this.metalMat);i.rotation.x=-Math.PI/2,i.castShadow=!0,n.add(i);const r=new Y(new St(2.1,.55,1.2),new mt({color:1582384,roughness:.15,metalness:.8}));r.position.set(0,.65,.65),n.add(r),this.group.add(n);const a=new Y(new St(3.2,.2,13.2),this.darkMetal);a.position.set(0,.45,0),a.receiveShadow=!0,this.group.add(a);for(let f=-4.8;f<=4.8;f+=1.6)for(const p of[-1.05,1.05]){const g=new Y(new St(.65,.42,.55),this.seatMat);g.position.set(p,.78,f);const _=new Y(new St(.62,.82,.14),this.seatMat);_.position.set(p,1.22,f-.22),this.group.add(g,_)}const o=new Y(new St(9.5,.28,2.7),this.metalMat);o.position.set(7.2,.45,-1.6),o.rotation.set(.08,-.35,-.09),o.castShadow=!0,o.receiveShadow=!0,this.group.add(o);const l=new Y(new Ft(.68,.72,2.4,14),this.darkMetal);l.rotation.x=Math.PI/2,l.position.set(6.4,.65,-2.4),l.rotation.z=-.32,l.castShadow=!0,this.group.add(l);const h=new Zt;h.position.set(-7.5,1.5,7.6),h.rotation.set(.18,.55,.25);const c=new Y(new St(.32,3.8,2.9),this.metalMat);c.castShadow=!0;const d=new Y(new St(.35,.72,2.92),new mt({color:10561056,roughness:.48}));d.position.set(0,.55,0),h.add(c,d),this.group.add(h);for(let f=-5.5;f<=5.5;f+=2.2)this.colliders.push({x:Vt.x-1.9,z:Vt.z+f,r:.65}),this.colliders.push({x:Vt.x+1.9,z:Vt.z+f,r:.65});this.colliders.push({x:Vt.x-1.5,z:Vt.z-8.5,r:1.8}),this.colliders.push({x:Vt.x+6.4,z:Vt.z-2.4,r:1.1})}_buildSuitcases(){const t=[[3.5,5.2],[5.1,3.8],[2.4,7.8],[-3.8,4.9],[-5.2,2.1],[6.2,7.4],[8.5,2.8],[-4.5,-2.5],[4.6,-5.8],[7.8,-5.2],[-6.8,-5.1],[.8,9.6],[-2.5,10.4],[4.1,11.1]],e=[7241359,10181197,5012593,8420452,10370879,5729169];t.forEach(([n,i],r)=>{const a=`sc_${r}`,o=Vt.x+n,l=Vt.z+i,h=this.terrain.getHeightAt(o,l),c=new Zt;c.position.set(o,h+.17,l),c.rotation.y=r*1.13;const d=this.suitcaseMat.clone();d.color.setHex(e[r%e.length]);const f=new Y(new St(.76,.24,.54),d);f.castShadow=!0,f.receiveShadow=!0,c.add(f);const p=new Y(new St(.76,.1,.54),d);p.position.set(0,.16,0),p.castShadow=!0,c.add(p);const g=new Y(new St(.22,.04,.06),this.darkMetal);g.position.set(0,.12,.28),c.add(g);const _=this.smashedIds.has(a);_&&(p.rotation.x=-2.1,p.position.set(0,.22,-.36)),this.scene.add(c),this.suitcases.push({id:a,x:o,y:h+.25,z:l,group:c,lid:p,smashed:_})})}smashSuitcase(t,e,n){if(!t||t.smashed)return null;t.smashed=!0,this.smashedIds.add(t.id),t.lid.rotation.x=-2.1,t.lid.position.set(0,.22,-.36),e&&e.burstSuitcase(new L(t.x,t.y+.2,t.z)),n&&n.playSuitcaseSmash();const i=[[{id:"cloth",qty:2},{id:"soda",qty:1}],[{id:"cloth",qty:3},{id:"snack",qty:1}],[{id:"meds",qty:1},{id:"cloth",qty:1}],[{id:"booze",qty:1},{id:"cloth",qty:2}],[{id:"rope",qty:1},{id:"soda",qty:1}],[{id:"flare",qty:1},{id:"snack",qty:2}]];return i[Math.floor(Math.random()*i.length)]}getNearbySuitcase(t,e=2.6){let n=null,i=e;for(const r of this.suitcases){if(r.smashed)continue;const a=Math.hypot(t.x-r.x,t.z-r.z);a<i&&(i=a,n=r)}return n}update(t,e,n){n||(this.smokeTimer-=t,this.smokeTimer<=0&&e&&(e.burstSmoke(this.smokeOrigin,!0),this.smokeTimer=.22))}}function Sm(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}class bm{constructor(t,e,n,i=420,r={}){this.scene=t,this.terrain=e,this.textures=n,this.rnd=Sm(424242),this.choppedTreeIds=new Set(r.choppedTrees||[]),this.collectedCaveItems=new Set(r.cavePickups||[]),this.trees=[],this.fallingTrees=[],this.droppedLogs=[],this.bushes=[],this.boulders=[],this.groundItems=[],this.herbs=[],this.cavePickups=[],this.caveColliders=[],this.treeSpatial=new Map,this.dummy=new de,this.barkMat=new mt({map:n.get("bark"),color:13679781,bumpMap:n.get("barkBump"),bumpScale:.08,roughness:.9}),this.birchMat=new mt({map:n.get("birchBark"),roughness:.85}),this.pineLeafMat=new mt({map:n.get("pineNeedles"),color:11983782,roughness:.86}),this.birchLeafMat=new mt({map:n.get("leaf"),color:13953708,roughness:.84}),this.logSideMat=new mt({map:n.get("bark"),roughness:.9}),this.logEndMat=new mt({map:n.get("logEnd"),roughness:.82}),this.rockMat=new mt({map:n.get("rock"),bumpMap:n.get("rockBump"),bumpScale:.14,roughness:.92}),this._buildForest(),this._buildBushesAndHerbs(),this._buildBouldersAndPickups(),this._buildGrass(i),this._buildCaveEntrance(),this._buildCaveInterior()}_gridKey(t,e){return`${Math.floor(t/10)},${Math.floor(e/10)}`}_addTreeToGrid(t){const e=this._gridKey(t.x,t.z);this.treeSpatial.has(e)||this.treeSpatial.set(e,[]),this.treeSpatial.get(e).push(t)}_isValidForestPos(t,e,n=15.5){const i=this.terrain.getHeightAt(t,e);return!(i<2.25||i>13.5||this.terrain.getNormalYAt(t,e)<.86||Math.hypot(t-Vt.x,e-Vt.z)<n||Math.hypot(t-se.x,e-se.z)<se.radius+2.5||Math.hypot(t-$e.x,e-$e.z)<9.5||Math.hypot(t-$e.x,e-($e.z+5))<8.5)}_buildForest(){const n=[],i=[];let r=0;for(;(n.length<250||i.length<85)&&r<5500;){r++;const l=this.rnd()*Math.PI*2,h=12+Math.sqrt(this.rnd())*62,c=Math.cos(l)*h,d=Math.sin(l)*h;if(!this._isValidForestPos(c,d,13.8))continue;const f=this._gridKey(c,d),p=this.treeSpatial.get(f);let g=!1;if(p){for(const T of p)if(Math.hypot(c-T.x,d-T.z)<3.4){g=!0;break}}if(g)continue;const _=this.terrain.getHeightAt(c,d),m=.85+this.rnd()*.55,u=this.rnd()*Math.PI*2,x=n.length<250&&(i.length>=85||this.rnd()<.74),b=`tr_${this.trees.length}`,v=this.choppedTreeIds.has(b),R={id:b,type:x?"pine":"birch",instIdx:x?n.length:i.length,x:c,y:_,z:d,scale:m,rotY:u,radius:.42*m,hp:x?5:4,maxHp:x?5:4,chopped:v,activeMesh:null,stumpMesh:null};x?n.push(R):i.push(R),this.trees.push(R),this._addTreeToGrid(R),v&&this._spawnStump(R)}const a=n.length;this.pineTrunkGeo=new Ft(.24,.44,7.6,7),this.pineTrunkGeo.translate(0,3.8,0),this.pineCone1Geo=new Le(2.85,5.2,8),this.pineCone1Geo.translate(0,6.2,0),this.pineCone2Geo=new Le(2.25,4.6,8),this.pineCone2Geo.translate(0,8.9,0),this.pineCone3Geo=new Le(1.5,4.1,7),this.pineCone3Geo.translate(0,11.4,0),this.pineTrunkMesh=new rn(this.pineTrunkGeo,this.barkMat,a),this.pineCone1Mesh=new rn(this.pineCone1Geo,this.pineLeafMat,a),this.pineCone2Mesh=new rn(this.pineCone2Geo,this.pineLeafMat,a),this.pineCone3Mesh=new rn(this.pineCone3Geo,this.pineLeafMat,a);for(const l of[this.pineTrunkMesh,this.pineCone1Mesh,this.pineCone2Mesh,this.pineCone3Mesh])l.castShadow=!0,l.receiveShadow=!0,this.scene.add(l);n.forEach((l,h)=>{this.dummy.position.set(l.x,l.y-.1,l.z),this.dummy.rotation.set(0,l.rotY,0);const c=l.chopped?0:l.scale;this.dummy.scale.set(c,c,c),this.dummy.updateMatrix(),this.pineTrunkMesh.setMatrixAt(h,this.dummy.matrix),this.pineCone1Mesh.setMatrixAt(h,this.dummy.matrix),this.pineCone2Mesh.setMatrixAt(h,this.dummy.matrix),this.pineCone3Mesh.setMatrixAt(h,this.dummy.matrix)});const o=i.length;this.birchTrunkGeo=new Ft(.18,.3,6.8,7),this.birchTrunkGeo.translate(0,3.4,0),this.birchCrownGeo=new Ye(2.35,1),this.birchCrownGeo.scale(1,1.35,1),this.birchCrownGeo.translate(0,7.6,0),this.birchTrunkMesh=new rn(this.birchTrunkGeo,this.birchMat,o),this.birchCrownMesh=new rn(this.birchCrownGeo,this.birchLeafMat,o);for(const l of[this.birchTrunkMesh,this.birchCrownMesh])l.castShadow=!0,l.receiveShadow=!0,this.scene.add(l);i.forEach((l,h)=>{this.dummy.position.set(l.x,l.y-.1,l.z),this.dummy.rotation.set(0,l.rotY,0);const c=l.chopped?0:l.scale;this.dummy.scale.set(c,c,c),this.dummy.updateMatrix(),this.birchTrunkMesh.setMatrixAt(h,this.dummy.matrix),this.birchCrownMesh.setMatrixAt(h,this.dummy.matrix)}),this.pineTrunkMesh.instanceMatrix.needsUpdate=!0,this.pineCone1Mesh.instanceMatrix.needsUpdate=!0,this.pineCone2Mesh.instanceMatrix.needsUpdate=!0,this.pineCone3Mesh.instanceMatrix.needsUpdate=!0,this.birchTrunkMesh.instanceMatrix.needsUpdate=!0,this.birchCrownMesh.instanceMatrix.needsUpdate=!0}_hideTreeInstance(t){this.dummy.position.set(0,-100,0),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),t.type==="pine"?(this.pineTrunkMesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.pineCone1Mesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.pineCone2Mesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.pineCone3Mesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.pineTrunkMesh.instanceMatrix.needsUpdate=!0,this.pineCone1Mesh.instanceMatrix.needsUpdate=!0,this.pineCone2Mesh.instanceMatrix.needsUpdate=!0,this.pineCone3Mesh.instanceMatrix.needsUpdate=!0):(this.birchTrunkMesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.birchCrownMesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.birchTrunkMesh.instanceMatrix.needsUpdate=!0,this.birchCrownMesh.instanceMatrix.needsUpdate=!0)}_spawnActiveTree(t){if(t.activeMesh)return;this._hideTreeInstance(t);const e=new Zt;if(e.position.set(t.x,t.y-.1,t.z),e.rotation.y=t.rotY,e.scale.setScalar(t.scale),t.type==="pine"){const i=new Y(this.pineTrunkGeo,this.barkMat);i.castShadow=!0,e.add(i);for(const r of[this.pineCone1Geo,this.pineCone2Geo,this.pineCone3Geo]){const a=new Y(r,this.pineLeafMat);a.castShadow=!0,e.add(a)}}else{const i=new Y(this.birchTrunkGeo,this.birchMat);i.castShadow=!0,e.add(i);const r=new Y(this.birchCrownGeo,this.birchLeafMat);r.castShadow=!0,e.add(r)}const n=new Y(new St(.45,.34,.55),this.logEndMat);n.position.set(.28,1.15,0),e.add(n),t.notchMesh=n,this.scene.add(e),t.activeMesh=e}_spawnStump(t){const e=new Y(new Ft(.32*t.scale,.45*t.scale,.65,8),[this.logSideMat,this.logEndMat,this.logSideMat]);e.position.set(t.x,t.y+.25,t.z),e.castShadow=!0,e.receiveShadow=!0,this.scene.add(e),t.stumpMesh=e}spawnDroppedLog(t,e,n=Math.random()*Math.PI){const i=this.terrain.getHeightAt(t,e),r=new Ft(.19,.2,2.35,8);r.rotateZ(Math.PI/2);const a=new Y(r,[this.logSideMat,this.logEndMat,this.logEndMat]);a.position.set(t,i+.22,e),a.rotation.y=n,a.castShadow=!0,a.receiveShadow=!0,this.scene.add(a),this.droppedLogs.push({id:`log_${Date.now()}_${Math.random()}`,mesh:a,x:t,y:i+.22,z:e})}hitTree(t,e,n,i,r){if(!t||t.chopped)return!1;this._spawnActiveTree(t),t.hp-=e;const a=Math.max(.1,1-t.hp/t.maxHp);if(t.notchMesh&&t.notchMesh.scale.set(.8+a*1.1,.7+a*.65,1),i&&i.burstWood(new L(t.x,t.y+1.2,t.z)),r&&r.playChop(),t.hp<=0){t.chopped=!0,this.choppedTreeIds.add(t.id),this._spawnStump(t);const o=t.x-n.x,l=t.z-n.z,h=Math.atan2(o,l);return this.fallingTrees.push({tree:t,angle:0,vel:.4,dirX:Math.sin(h),dirZ:Math.cos(h),axis:new L(Math.cos(h),0,-Math.sin(h)).normalize(),fallen:!1}),r&&r.playTreeFall(),!0}return!1}_buildBushesAndHerbs(){const t=new Ye(.9,0),e=new mt({map:this.textures.get("leaf"),color:10406270,roughness:.88}),n=90;this.bushInst=new rn(t,e,n),this.bushInst.receiveShadow=!0;let i=0,r=0;for(;i<n&&r<2500;){r++;const l=this.rnd()*Math.PI*2,h=10+Math.sqrt(this.rnd())*58,c=Math.cos(l)*h,d=Math.sin(l)*h;if(!this._isValidForestPos(c,d,9.5))continue;const f=this.terrain.getHeightAt(c,d),p=.65+this.rnd()*.55,g=this.rnd()<.28;if(this.dummy.position.set(c,f+.35*p,d),this.dummy.rotation.set(0,this.rnd()*Math.PI,0),this.dummy.scale.set(p*1.15,p*.8,p*1.15),this.dummy.updateMatrix(),this.bushInst.setMatrixAt(i,this.dummy.matrix),this.bushes.push({idx:i,x:c,y:f,z:d,hasBerries:g,cooldown:0}),g){const _=new Y(new Ie(.08,6,6),new ke({color:6043294}));_.position.set(c+.35,f+.55,d+.2),this.scene.add(_)}i++}this.bushInst.count=i,this.bushInst.instanceMatrix.needsUpdate=!0,this.scene.add(this.bushInst);const a=new mt({color:3903316,roughness:.7}),o=new mt({color:15107106,roughness:.65});for(let l=0;l<30;l++){const h=this.rnd()*Math.PI*2,c=11+this.rnd()*44,d=Math.cos(h)*c,f=Math.sin(h)*c;if(!this._isValidForestPos(d,f,9))continue;const p=this.terrain.getHeightAt(d,f),g=l%2===0,_=new Y(g?new Le(.28,.55,6):new Ye(.22,0),g?a:o);_.position.set(d,p+.22,f),this.scene.add(_),this.groundItems.push({id:`herb_${l}`,itemId:g?"aloe":"marigold",qty:1,x:d,y:p+.22,z:f,mesh:_,collected:!1})}}_buildBouldersAndPickups(){const t=new Ye(1.4,1),e=55;this.boulderInst=new rn(t,this.rockMat,e),this.boulderInst.castShadow=!0,this.boulderInst.receiveShadow=!0;let n=0,i=0;for(;n<e&&i<2e3;){i++;const l=this.rnd()*Math.PI*2,h=14+Math.sqrt(this.rnd())*58,c=Math.cos(l)*h,d=Math.sin(l)*h;if(!this._isValidForestPos(c,d,12))continue;const f=this.terrain.getHeightAt(c,d),p=.65+this.rnd()*1.1;this.dummy.position.set(c,f+p*.45,d),this.dummy.rotation.set(this.rnd(),this.rnd()*3,this.rnd()),this.dummy.scale.set(p*1.2,p*.75,p),this.dummy.updateMatrix(),this.boulderInst.setMatrixAt(n,this.dummy.matrix),this.boulders.push({x:c,z:d,r:p*1.25}),n++}this.boulderInst.count=n,this.boulderInst.instanceMatrix.needsUpdate=!0,this.scene.add(this.boulderInst);const r=new Ft(.035,.045,.95,5);r.rotateZ(Math.PI/2);const a=new mt({color:6046252,roughness:.95});for(let l=0;l<55;l++){const h=this.rnd()*Math.PI*2,c=6+this.rnd()*52,d=Math.cos(h)*c,f=Math.sin(h)*c,p=this.terrain.getHeightAt(d,f);if(p<2.1)continue;const g=new Y(r,a);g.position.set(d,p+.05,f),g.rotation.y=this.rnd()*Math.PI,this.scene.add(g),this.groundItems.push({id:`stk_${l}`,itemId:"stick",qty:1,x:d,y:p+.05,z:f,mesh:g,collected:!1})}const o=new Ye(.18,0);for(let l=0;l<42;l++){const h=this.rnd()*Math.PI*2,c=7+this.rnd()*52,d=Math.cos(h)*c,f=Math.sin(h)*c,p=this.terrain.getHeightAt(d,f);if(p<1.6)continue;const g=new Y(o,this.rockMat);g.position.set(d,p+.1,f),g.rotation.set(this.rnd(),this.rnd(),this.rnd()),this.scene.add(g),this.groundItems.push({id:`stn_${l}`,itemId:"stone",qty:1,x:d,y:p+.1,z:f,mesh:g,collected:!1})}}_buildGrass(t){const e=new Le(.28,.72,4);e.translate(0,.36,0);const n=new mt({color:4154158,roughness:.96,flatShading:!0});this.grassInst=new rn(e,n,t);let i=0,r=0;for(;i<t&&r<t*4;){r++;const a=this.rnd()*Math.PI*2,o=5+Math.sqrt(this.rnd())*58,l=Math.cos(a)*o,h=Math.sin(a)*o,c=this.terrain.getHeightAt(l,h);if(c<2.6||c>12.2||this.terrain.isInPond(l,h))continue;const d=.55+this.rnd()*.75;this.dummy.position.set(l,c-.04,h),this.dummy.rotation.set((this.rnd()-.5)*.2,this.rnd()*Math.PI,(this.rnd()-.5)*.2),this.dummy.scale.set(d,d,d),this.dummy.updateMatrix(),this.grassInst.setMatrixAt(i,this.dummy.matrix),i++}this.grassInst.count=i,this.grassInst.instanceMatrix.needsUpdate=!0,this.scene.add(this.grassInst)}_buildCaveEntrance(){const t=$e.x,e=$e.z,n=this.terrain.getHeightAt(t,e+3),i=new Zt;i.position.set(t,n,e);const r=new Ye(3.2,1),a=new Y(r,this.rockMat);a.position.set(-3.4,1.8,.2),a.scale.set(1.2,1.4,1.1),a.castShadow=!0;const o=new Y(r,this.rockMat);o.position.set(3.4,1.8,.2),o.scale.set(1.2,1.4,1.1),o.castShadow=!0;const l=new Y(r,this.rockMat);l.position.set(0,4.4,-.4),l.scale.set(1.9,.95,1.2),l.castShadow=!0;const h=new Y(new Fn(4.2,4.4),new ke({color:328966}));h.position.set(0,1.9,.15);const c=new mt({color:4928803,roughness:.9}),d=new mt({color:14275006,roughness:.72});for(const p of[-2.4,2.4]){const g=new Y(new Ft(.06,.08,2.7,6),c);g.position.set(p,1.25,2.8),g.rotation.z=p<0?-.14:.14;const _=new Y(new Ie(.24,8,8),d);_.position.set(p+(p<0?.18:-.18),2.55,2.8),i.add(g,_)}const f=new Ei(14245676,1.6,12);f.position.set(0,2.2,2.1),i.add(a,o,l,h,f),this.scene.add(i),this.caveEntranceWorld=new L(t,n+1,e+1.8)}_buildCaveInterior(){const t=ve.x,e=ve.z,n=new mt({map:this.textures.get("caveWall"),bumpMap:this.textures.get("rockBump"),bumpScale:.25,roughness:.95,side:Se}),i=new mt({map:this.textures.get("caveWall"),roughness:.92}),r=new Y(new Ft(18,22,13,18),n);r.position.set(t,5.5,e-14),this.scene.add(r);const a=new Y(new Ft(6.5,7.5,26,12),n);a.rotation.x=Math.PI/2,a.position.set(t,2.5,e+2),this.scene.add(a);const o=new Y(new Fn(54,62),new mt({map:this.textures.get("caveWall"),roughness:.94}));o.rotation.x=-Math.PI/2,o.position.set(t,0,e-10),this.scene.add(o);const l=new Le(.65,3.8,7);for(let _=0;_<20;_++){const m=_/20*Math.PI*2,u=7+_%3*4.2,x=t+Math.cos(m)*u,b=e-14+Math.sin(m)*u,v=new Y(l,i);_%2===0?(v.position.set(x,10.6,b),v.rotation.x=Math.PI):(v.position.set(x,1.4,b),this.caveColliders.push({x,z:b,r:.8})),this.scene.add(v)}const h=new ke({color:4117724}),c=[[t-4,e+4],[t+4,e-4],[t-9,e-15],[t+8,e-18],[t,e-25]];for(const[_,m]of c){const u=new Y(new Ie(.35,8,6),h);u.scale.set(1.2,.55,1.2),u.position.set(_,.55,m);const x=new Ei(3126722,1.6,13);x.position.set(_,1.2,m),this.scene.add(u,x)}const d=new Y(new qs(4.2,16),new mt({color:1064002,roughness:.15,metalness:.3}));d.rotation.x=-Math.PI/2,d.position.set(t-5,.06,e-13),this.scene.add(d);const f=new Y(new Ft(.06,.06,10,6),new mt({color:10191449,roughness:.9}));f.position.set(t,4.8,e+12.2),this.scene.add(f);const p=new Ei(14280959,1.8,12);p.position.set(t,6.2,e+11.5),this.scene.add(p),this.caveExitWorld=new L(t,1.2,e+11.5);const g=(_,m,u,x,b,v,R)=>{if(this.collectedCaveItems.has(_))return;let T;if(R==="axe"){T=new Zt;const A=new Y(new St(.08,.95,.08),new mt({color:6044704})),C=new Y(new St(.38,.24,.06),new mt({color:10265773,metalness:.85,roughness:.25}));C.position.set(.14,.38,0),T.add(A,C),T.rotation.z=.5,T.position.set(x,.65,b)}else R==="katana"?(T=new Y(new St(.06,1.35,.1),new mt({color:14279404,metalness:.95,roughness:.15})),T.rotation.z=-.3,T.position.set(x,.8,b)):(T=new Y(new St(.75,.48,.62),new mt({color:v,roughness:.78})),T.position.set(x,.26,b));this.scene.add(T),this.cavePickups.push({id:_,itemId:m,label:u,x,y:.6,z:b,mesh:T,collected:!1})};g("cave_modern_axe","modern_axe","Modern Balta",t+7.5,e-16.5,11184810,"axe"),g("cave_katana","katana","Katana",t-8.5,e-20.5,14542317,"katana"),g("cave_crate_1","meds","İlaç Sandığı (+2 İlaç, +2 Kumaş)",t+2.5,e-10.5,7030571,"crate"),g("cave_crate_2","flare","Malzeme Sandığı (+2 Fişek, +2 İçki)",t-1.5,e-23,5194808,"crate")}getNearbyTrees(t,e,n=3.5){const i=[],r=Math.floor(t/10),a=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){const h=this.treeSpatial.get(`${r+o},${a+l}`);if(h)for(const c of h)Math.hypot(c.x-t,c.z-e)<=n&&i.push(c)}return i}resolveWorldCollisions(t,e=.45){if(t.x>250){const i=ve.x,r=ve.z;if(t.z>r-5)t.x=Math.max(i-5.2,Math.min(i+5.2,t.x)),t.z=Math.min(r+12.6,t.z);else{const o=t.x-i,l=t.z-(r-14),h=Math.hypot(o,l);h>16.4&&(t.x=i+o/h*16.4,t.z=r-14+l/h*16.4)}for(const o of this.caveColliders){const l=t.x-o.x,h=t.z-o.z,c=Math.hypot(l,h);c<o.r+e&&c>.001&&(t.x=o.x+l/c*(o.r+e),t.z=o.z+h/c*(o.r+e))}return}const n=this.getNearbyTrees(t.x,t.z,2.5);for(const i of n){if(i.chopped)continue;const r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a),l=i.radius+e;o<l&&o>.001&&(t.x=i.x+r/o*l,t.z=i.z+a/o*l)}for(const i of this.boulders){const r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a),l=i.r+e;o<l&&o>.001&&(t.x=i.x+r/o*l,t.z=i.z+a/o*l)}}update(t,e){for(let n=this.fallingTrees.length-1;n>=0;n--){const i=this.fallingTrees[n];if(!i.fallen&&(i.vel+=3.2*t,i.angle+=i.vel*t,i.tree.activeMesh&&i.tree.activeMesh.setRotationFromAxisAngle(i.axis,Math.min(Math.PI/2,i.angle)),i.angle>=Math.PI/2-.04)){i.fallen=!0;const r=i.tree;r.activeMesh&&(this.scene.remove(r.activeMesh),r.activeMesh=null);const a=r.type==="pine"?4:3;for(let o=1;o<=a;o++){const l=o*1.9+.5;this.spawnDroppedLog(r.x+i.dirX*l+(Math.random()-.5)*.6,r.z+i.dirZ*l+(Math.random()-.5)*.6,Math.atan2(i.dirX,i.dirZ)+Math.PI/2+(Math.random()-.5)*.4)}e&&e(r),this.fallingTrees.splice(n,1)}}for(const n of this.bushes)n.cooldown>0&&(n.cooldown-=t)}}const Ps=260;class wm{constructor(t){this.scene=t,this.geom=new St(1,1,1),this.mat=new ke({color:16777215,transparent:!0,opacity:.9}),this.mesh=new rn(this.geom,this.mat,Ps),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Ac),this.particles=[],this.dummy=new de,this.colorTmp=new pt;for(let e=0;e<Ps;e++)this.particles.push({active:!1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,size:.1,grow:0,life:0,maxLife:1,gravity:9.8,r:1,g:1,b:1}),this.dummy.position.set(0,-999,0),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(e,this.dummy.matrix),this.mesh.setColorAt(e,this.colorTmp.setHex(16777215));this.cursor=0,this.scene.add(this.mesh)}emit(t,e,n,i,r={}){const{speed:a=3.2,upSpeed:o=2.4,size:l=.09,grow:h=0,life:c=.65,gravity:d=9.8,color:f=13211228,spread:p=.35}=r,g=new pt(f);for(let _=0;_<i;_++){const m=this.particles[this.cursor];this.cursor=(this.cursor+1)%Ps,m.active=!0,m.x=t+(Math.random()-.5)*p,m.y=e+(Math.random()-.5)*p,m.z=n+(Math.random()-.5)*p;const u=Math.random()*Math.PI*2,x=a*(.4+Math.random()*.8);m.vx=Math.cos(u)*x,m.vz=Math.sin(u)*x,m.vy=o*(.5+Math.random()*.9),m.size=l*(.7+Math.random()*.6),m.grow=h,m.maxLife=c*(.75+Math.random()*.5),m.life=m.maxLife,m.gravity=d;const b=.82+Math.random()*.36;m.r=Math.min(1,g.r*b),m.g=Math.min(1,g.g*b),m.b=Math.min(1,g.b*b)}}burstWood(t){this.emit(t.x,t.y,t.z,10,{speed:2.8,upSpeed:2.6,size:.075,life:.55,gravity:11,color:12158285,spread:.25})}burstBlood(t){this.emit(t.x,t.y,t.z,9,{speed:2.5,upSpeed:2.1,size:.07,life:.48,gravity:12,color:10361884,spread:.25})}burstSuitcase(t){this.emit(t.x,t.y,t.z,12,{speed:3.4,upSpeed:3.1,size:.08,life:.7,gravity:10,color:13682357,spread:.4})}burstSmoke(t,e=!0){this.emit(t.x,t.y,t.z,1,{speed:.6,upSpeed:1.85,size:.42,grow:.65,life:3.6,gravity:-.25,color:e?2500134:7302246,spread:.45})}burstFlame(t,e=1){this.emit(t.x,t.y,t.z,1,{speed:.35*e,upSpeed:1.4*e,size:.14*e,grow:-.1,life:.45,gravity:-.9,color:Math.random()>.35?16743199:16765002,spread:.26*e})}update(t){let e=!1,n=!1;for(let i=0;i<Ps;i++){const r=this.particles[i];if(!r.active)continue;if(e=!0,r.life-=t,r.life<=0){r.active=!1,this.dummy.scale.set(0,0,0),this.dummy.position.set(0,-999,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix);continue}r.vy-=r.gravity*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.size=Math.max(.01,r.size+r.grow*t);const a=r.life/r.maxLife,o=r.size*(r.grow>0?1:Math.max(.15,a));this.dummy.position.set(r.x,r.y,r.z),this.dummy.rotation.set(r.life*4,r.life*3,0),this.dummy.scale.set(o,o,o),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix),this.colorTmp.setRGB(r.r,r.g,r.b),this.mesh.setColorAt(i,this.colorTmp),n=!0}e&&(this.mesh.instanceMatrix.needsUpdate=!0),n&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}}const Re={plane_axe:{name:"Uçak Baltası",cat:"weapon",damage:22,chopPower:1,range:2.9,stamina:10,cooldown:.48,desc:"Uçaktan kurtarılan kırmızı balta. Ağaç kesmek ve savunma için ideal."},stone_axe:{name:"Taş Balta",cat:"weapon",damage:26,chopPower:1.25,range:2.9,stamina:12,cooldown:.54,desc:"Güçlü el yapımı taş balta."},modern_axe:{name:"Modern Balta",cat:"weapon",damage:38,chopPower:1.8,range:3.1,stamina:12,cooldown:.52,desc:"Mağarada bulunan ağır profesyonel balta."},katana:{name:"Katana",cat:"weapon",damage:34,chopPower:.6,range:3.3,stamina:8,cooldown:.3,desc:"Çok hızlı ve keskin çelik kılıç."},spear:{name:"Mızrak",cat:"weapon",damage:28,chopPower:.4,range:3.6,stamina:9,cooldown:.42,desc:"Uzak menzilli sivri av mızrağı."},skull_club:{name:"Kafatası Sopası",cat:"weapon",damage:42,chopPower:.6,range:2.8,stamina:14,cooldown:.62,desc:"Yamyam kafatasından yapılan ağır sopa."},torch:{name:"Meşale",cat:"weapon",damage:18,chopPower:.25,range:2.8,stamina:9,cooldown:.48,ignites:!0,desc:"Yanan meşale: karanlığı aydınlatır ve düşmanları yakar."},bow:{name:"Yay",cat:"weapon",damage:46,chopPower:0,range:36,stamina:10,cooldown:.55,ranged:"arrow",desc:"Avlanmak ve sessiz saldırı için yay. Ok gerektirir."},molotov:{name:"Molotof",cat:"weapon",damage:65,chopPower:0,range:16,stamina:8,cooldown:.7,ranged:"molotov",consumableWeapon:!0,desc:"Fırlatıldığında patlayıp alanı ateşe verir."},arrow:{name:"Ok",cat:"ammo",max:30,desc:"Yay için tüylü ahşap ok."},flare:{name:"İşaret Fişeği",cat:"utility",max:10,desc:"Karanlıkta güçlü kırmızı ışık saçar."},stick:{name:"Dal",cat:"res",max:20,desc:"Ateş, silah ve barınak yapımı için temel dal."},stone:{name:"Taş",cat:"res",max:15,desc:"Taş balta ve taş ocak yapımı için."},leaf:{name:"Yaprak",cat:"res",max:40,desc:"Barınak çatısı ve ateş yakmak için."},cloth:{name:"Kumaş",cat:"res",max:25,desc:"Meşale, yay, ip ve molotof için."},rope:{name:"İp",cat:"res",max:10,desc:"Sağlam bağlantı ipi."},bone:{name:"Kemik",cat:"res",max:20,desc:"Kemik zırh ve totem için."},skull:{name:"Kafatası",cat:"res",max:8,desc:"Kafatası sopası ve korkutucu totem için."},feather:{name:"Tüy",cat:"res",max:30,desc:"Ok üretimi için kuş tüyü."},lizard_skin:{name:"Kertenkele Derisi",cat:"res",max:10,desc:"Gizlilik zırhı yapımında kullanılır."},soda:{name:"Gazoz",cat:"food",max:8,hunger:6,thirst:45,energy:35,desc:"Susuzluğu giderir ve enerji verir."},snack:{name:"Atıştırmalık",cat:"food",max:10,hunger:32,energy:18,desc:"Uçak paketli enerji çubuğu."},meds:{name:"İlaç",cat:"food",max:6,health:45,desc:"Canı hızla yeniler."},booze:{name:"İçki",cat:"res",max:6,energy:-10,hunger:5,thirst:10,desc:"Molotof yapımı için yüksek alkol."},raw_meat:{name:"Çiğ Et",cat:"food",max:8,hunger:12,health:-8,desc:"Yemeden önce ateşte pişirilmesi önerilir."},cooked_meat:{name:"Pişmiş Et",cat:"food",max:8,hunger:52,energy:28,health:14,desc:"Ateşte pişmiş besleyici et."},berries:{name:"Yaban Mersini",cat:"food",max:20,hunger:10,thirst:14,desc:"Orman çalılarından taze meyve."},aloe:{name:"Aloe Vera",cat:"res",max:10,desc:"Şifa karışımı için şifalı bitki."},marigold:{name:"Kadife Çiçeği",cat:"res",max:10,desc:"Şifa karışımı için turuncu bitki."},health_mix:{name:"Şifa Karışımı",cat:"food",max:6,health:65,energy:20,desc:"Bitkisel güçlü ilk yardım karışımı."}},Zo=[{id:"r_spear",name:"Mızrak",req:{stick:2},out:{id:"spear",qty:1},equip:!0},{id:"r_stone_axe",name:"Taş Balta",req:{stick:1,stone:1,rope:1},out:{id:"stone_axe",qty:1},equip:!0},{id:"r_skull_club",name:"Kafatası Sopası",req:{stick:1,skull:1},out:{id:"skull_club",qty:1},equip:!0},{id:"r_torch",name:"Meşale",req:{stick:1,cloth:1},out:{id:"torch",qty:1},equip:!0},{id:"r_molotov",name:"Molotof",req:{booze:1,cloth:1},out:{id:"molotov",qty:1},equip:!0},{id:"r_bow",name:"Yay",req:{stick:1,cloth:1,rope:1},out:{id:"bow",qty:1},equip:!0},{id:"r_arrows",name:"5× Ok",req:{stick:1,feather:5},out:{id:"arrow",qty:5}},{id:"r_health_mix",name:"Şifa Karışımı",req:{aloe:1,marigold:1},out:{id:"health_mix",qty:1}},{id:"r_bone_armor",name:"Kemik Zırh (+25)",req:{bone:4,cloth:2},armorGain:25},{id:"r_stealth_armor",name:"Gizlilik Zırhı (+15)",req:{lizard_skin:1},armorGain:15,stealthBonus:!0},{id:"r_rope",name:"İp",req:{cloth:5},out:{id:"rope",qty:1}}];class Em{constructor(){this.items={plane_axe:1,soda:2,snack:2,cloth:2,meds:1,stick:2},this.hotbar=["plane_axe",null,null,null],this.activeSlot=0}getCount(t){return this.items[t]||0}add(t,e=1){const n=Re[t];if(!n)return!1;const i=n.max||(n.cat==="weapon"?1:99),r=this.getCount(t);if(n.cat==="weapon"&&!n.consumableWeapon){if(this.items[t]=1,!this.hotbar.includes(t)){const a=this.hotbar.findIndex(o=>o===null);a!==-1&&(this.hotbar[a]=t)}return!0}if(this.items[t]=Math.min(i,r+e),n.consumableWeapon&&!this.hotbar.includes(t)){const a=this.hotbar.findIndex(o=>o===null);a!==-1&&(this.hotbar[a]=t)}return!0}remove(t,e=1){const n=this.getCount(t);if(n<e)return!1;const i=n-e;if(i<=0){delete this.items[t];const r=this.hotbar.indexOf(t);r!==-1&&Re[t]?.consumableWeapon&&(this.hotbar[r]=null,this.activeSlot===r&&(this.activeSlot=0))}else this.items[t]=i;return!0}getEquippedId(){return this.hotbar[this.activeSlot]||"plane_axe"}getEquippedDef(){const t=this.getEquippedId();return Re[t]||Re.plane_axe}assignToHotbar(t,e=null){if(!this.getCount(t)||Re[t]?.cat!=="weapon")return!1;const n=this.hotbar.indexOf(t);if(n!==-1)return this.activeSlot=n,!0;const i=e!==null?e:Math.max(0,this.hotbar.findIndex(r=>r===null));return this.hotbar[i]=t,this.activeSlot=i,!0}canCraft(t){return Object.entries(t.req).every(([e,n])=>this.getCount(e)>=n)}craft(t,e){if(!this.canCraft(t))return{ok:!1,msg:"Yeterli malzeme yok"};for(const[n,i]of Object.entries(t.req))this.remove(n,i);return t.out&&(this.add(t.out.id,t.out.qty),t.equip&&this.assignToHotbar(t.out.id)),t.armorGain&&e&&(e.armor=Math.min(100,e.armor+t.armorGain)),t.stealthBonus&&e&&(e.stealthArmor=Math.min(.65,(e.stealthArmor||.35)+.15)),{ok:!0,msg:`${t.name} üretildi!`}}consume(t,e){const n=Re[t];return!n||n.cat!=="food"||this.getCount(t)<=0?null:(this.remove(t,1),n.health&&(e.health=Math.max(0,Math.min(100,e.health+n.health))),n.hunger&&(e.hunger=Math.max(0,Math.min(100,e.hunger+n.hunger))),n.thirst&&(e.thirst=Math.max(0,Math.min(100,e.thirst+n.thirst))),n.energy&&(e.energy=Math.max(25,Math.min(100,e.energy+n.energy)),e.stamina=Math.min(e.energy,e.stamina+Math.max(0,n.energy))),n.name)}serialize(){return{items:{...this.items},hotbar:[...this.hotbar],activeSlot:this.activeSlot}}deserialize(t){t&&(t.items&&(this.items={...t.items}),Array.isArray(t.hotbar)&&(this.hotbar=[...t.hotbar]),typeof t.activeSlot=="number"&&(this.activeSlot=t.activeSlot),this.items.plane_axe||(this.items.plane_axe=1),this.hotbar[0]||(this.hotbar[0]="plane_axe"))}}const Ls="orman_hayatta_kalma_save_v1",Jo="orman_hayatta_kalma_settings_v1";function Wn(){return typeof window<"u"&&window.AndroidBridge&&typeof window.AndroidBridge.saveGame=="function"}class pe{static isNative(){return Wn()&&window.AndroidBridge.isAndroidNative?.()===!0}static vibrate(t=30,e=140){try{Wn()&&typeof window.AndroidBridge.vibrate=="function"?window.AndroidBridge.vibrate(t,e):navigator.vibrate&&navigator.vibrate(t)}catch{}}static exitApp(){Wn()&&typeof window.AndroidBridge.exitApp=="function"&&window.AndroidBridge.exitApp()}static save(t){const e=JSON.stringify(t);try{return Wn()?!!window.AndroidBridge.saveGame(e):(localStorage.setItem(Ls,e),!0)}catch{return!1}}static load(){try{const t=Wn()?window.AndroidBridge.loadGame():localStorage.getItem(Ls);return t?JSON.parse(t):null}catch{return null}}static hasSave(){try{return Wn()?!!window.AndroidBridge.hasSave():!!localStorage.getItem(Ls)}catch{return!1}}static deleteSave(){try{return Wn()?!!window.AndroidBridge.deleteSave():(localStorage.removeItem(Ls),!0)}catch{return!1}}static loadSettings(){const t={quality:"medium",sensitivity:1,invertY:!1,volume:.7,touchMode:"auto",showFps:!1};try{const e=localStorage.getItem(Jo);return e?{...t,...JSON.parse(e)}:t}catch{return t}}static saveSettings(t){try{localStorage.setItem(Jo,JSON.stringify(t))}catch{}}}class Tm{constructor(t,e){this.camera=t,this.terrain=e;const n=Vt.x+2.4,i=Vt.z+12.2;this.pos=new L(n,e.getHeightAt(n,i),i),this.velY=0,this.yaw=-.18,this.pitch=-.04,this.grounded=!0,this.crouching=!1,this.isMoving=!1,this.isSprinting=!1,this.isCave=!1,this.eyeHeightStand=1.72,this.eyeHeightCrouch=1.02,this.currentEyeHeight=this.eyeHeightStand,this.headBobTimer=0,this.stepTimer=0,this.shakeAmount=0,this.damageFlash=0,this.health=100,this.armor=0,this.stamina=100,this.energy=100,this.hunger=95,this.thirst=92,this.cold=12,this.sanity=100,this.stealthArmor=0,this.carriedLogs=0,this.isLighterOn=!1,this.flareTimer=0,this.draggedToCaveOnce=!1,this.isDead=!1}addShake(t){this.shakeAmount=Math.min(.45,Math.max(this.shakeAmount,t))}applyDamage(t,e=!1){if(this.isDead)return 0;let n=t;if(e&&(n*=.22),this.armor>0){const i=Math.min(this.armor,n*.65);this.armor-=i,n-=i}return this.health=Math.max(0,this.health-n),this.damageFlash=Math.min(1,this.damageFlash+(e?.22:.72)),this.sanity=Math.max(0,this.sanity-n*.25),this.addShake(e?.12:.28),this.health<=0&&(this.isDead=!0),n}jump(){return this.grounded&&this.stamina>=12?(this.velY=6.2,this.grounded=!1,this.stamina=Math.max(0,this.stamina-10),!0):!1}getForwardVector(t=new L){return t.set(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),t.normalize()}getHorizontalForward(t=new L){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize(),t}update(t,e,n,i){if(this.isDead)return;this.yaw-=e.lookDeltaX,this.pitch=cn.clamp(this.pitch-e.lookDeltaY,-1.32,1.32);const r=this.carriedLogs>0?.84:1,a=e.sprint&&e.moveY<-.15&&!this.crouching&&this.stamina>6&&this.carriedLogs<2;this.isSprinting=a;let o=this.crouching?2.35:a?7.35:4.45;o*=r,this.cold>82&&(o*=.84);const l=-Math.sin(this.yaw),h=-Math.cos(this.yaw),c=Math.cos(this.yaw),d=-Math.sin(this.yaw),f=(c*e.moveX+l*-e.moveY)*o,p=(d*e.moveX+h*-e.moveY)*o;this.isMoving=Math.hypot(e.moveX,e.moveY)>.08;const g=this.pos.x+f*t,_=this.pos.z+p*t;if(this.isCave?(this.pos.x=g,this.pos.z=_):this.terrain.getHeightAt(g,_)>-.65&&Math.hypot(g,_)<82&&(this.pos.x=g,this.pos.z=_),n.forest.resolveWorldCollisions(this.pos,.45),!this.isCave){for(const T of n.crashSite.colliders){const A=this.pos.x-T.x,C=this.pos.z-T.z,w=Math.hypot(A,C);w<T.r+.4&&w>.001&&(this.pos.x=T.x+A/w*(T.r+.4),this.pos.z=T.z+C/w*(T.r+.4))}n.buildings.resolveCollisions(this.pos,.45)}const m=this.isCave?this.terrain.getCaveHeightAt(this.pos.x,this.pos.z):this.terrain.getHeightAt(this.pos.x,this.pos.z);!this.grounded||this.velY>0?(this.velY-=17.5*t,this.pos.y+=this.velY*t,this.pos.y<=m&&(this.pos.y=m,this.velY=0,this.grounded=!0)):this.pos.y=m;const u=this.crouching?this.eyeHeightCrouch:this.eyeHeightStand;this.currentEyeHeight=cn.lerp(this.currentEyeHeight,u,t*10);let x=0,b=0;if(this.isMoving&&this.grounded){const T=this.isSprinting?11.5:this.crouching?5.2:8.2,A=this.isSprinting?.075:this.crouching?.025:.045;this.headBobTimer+=t*T,x=Math.sin(this.headBobTimer)*A,b=Math.cos(this.headBobTimer*.5)*A*.55,this.stepTimer-=t,this.stepTimer<=0&&(i&&i.playFootstep(this.terrain.getSurfaceType(this.pos.x,this.pos.z)),this.stepTimer=this.isSprinting?.3:this.crouching?.58:.44)}else this.stepTimer=.08;this.shakeAmount>0&&(this.shakeAmount=Math.max(0,this.shakeAmount-t*1.4)),this.damageFlash>0&&(this.damageFlash=Math.max(0,this.damageFlash-t*1.6)),this.flareTimer>0&&(this.flareTimer=Math.max(0,this.flareTimer-t));const v=(Math.random()-.5)*this.shakeAmount*.14,R=(Math.random()-.5)*this.shakeAmount*.14;this.camera.position.set(this.pos.x+c*b+v,this.pos.y+this.currentEyeHeight+x+R,this.pos.z+d*b),this.camera.rotation.order="YXZ",this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch+R*.25,this._updateVitals(t,n)}_updateVitals(t,e){if(this.isSprinting&&this.isMoving)this.stamina=Math.max(0,this.stamina-14*t),this.energy=Math.max(25,this.energy-.28*t);else{const o=this.cold>80?10:20;this.stamina=Math.min(this.energy,this.stamina+o*t)}this.hunger=Math.max(0,this.hunger-.11*t),this.thirst=Math.max(0,this.thirst-.14*t),this.energy=Math.max(25,this.energy-.04*t);const n=e.buildings.isNearLitFire(this.pos,6.2),i=e.buildings.isInsideShelter(this.pos),r=e.sky.rainIntensity>.35&&!this.isCave&&!i,a=e.sky.isNight&&!this.isCave;if(n||i)this.cold=Math.max(0,this.cold-16*t),this.sanity=Math.min(100,this.sanity+1.2*t);else if(r||a||this.isCave){const o=(r?1.8:0)+(a?1.1:0)+(this.isCave?.65:0);this.cold=Math.min(100,this.cold+o*t)}else this.cold=Math.max(10,this.cold-1.4*t);this.isCave&&(this.sanity=Math.max(0,this.sanity-.32*t)),(this.hunger<=0||this.thirst<=0||this.cold>=96)&&(this.health=Math.max(0,this.health-1.8*t),this.health<=0&&(this.isDead=!0))}getStealthFactor(){let t=this.crouching?.45:this.isSprinting?1.35:.9;return t*=1-(this.stealthArmor||0),t}serialize(){return{x:this.pos.x,y:this.pos.y,z:this.pos.z,yaw:this.yaw,pitch:this.pitch,isCave:this.isCave,health:this.health,armor:this.armor,stamina:this.stamina,energy:this.energy,hunger:this.hunger,thirst:this.thirst,cold:this.cold,sanity:this.sanity,stealthArmor:this.stealthArmor,carriedLogs:this.carriedLogs,isLighterOn:this.isLighterOn,draggedToCaveOnce:this.draggedToCaveOnce}}deserialize(t){t&&(this.pos.set(t.x??this.pos.x,t.y??this.pos.y,t.z??this.pos.z),this.yaw=t.yaw??this.yaw,this.pitch=t.pitch??this.pitch,this.isCave=!!t.isCave,this.health=t.health??100,this.armor=t.armor??0,this.stamina=t.stamina??100,this.energy=t.energy??100,this.hunger=t.hunger??95,this.thirst=t.thirst??92,this.cold=t.cold??12,this.sanity=t.sanity??100,this.stealthArmor=t.stealthArmor??0,this.carriedLogs=t.carriedLogs??0,this.isLighterOn=!!t.isLighterOn,this.draggedToCaveOnce=!!t.draggedToCaveOnce,this.isDead=!1)}}class Am{constructor(t,e,n){this.vmScene=t,this.worldScene=e,this.textures=n,this.root=new Zt,this.vmScene.add(this.root),this.rightPivot=new Zt,this.rightPivot.position.set(.38,-.34,-.58),this.root.add(this.rightPivot),this.leftPivot=new Zt,this.leftPivot.position.set(-.36,-.36,-.52),this.root.add(this.leftPivot),this.logCarryGroup=new Zt,this.logCarryGroup.position.set(-.34,-.22,-.62),this.root.add(this.logCarryGroup),this.skinMat=new mt({color:12753020,roughness:.78}),this.woodMat=new mt({color:7030312,roughness:.85}),this.metalMat=new mt({color:12239562,roughness:.28,metalness:.88}),this.redAxeMat=new mt({color:11873058,roughness:.42,metalness:.35}),this.stoneMat=new mt({color:7238253,roughness:.9}),this.clothMat=new mt({color:14668989,roughness:.92}),this.flameMat=new ke({color:16754237});const i=new Y(new St(.11,.11,.44),this.skinMat);i.position.set(.05,-.05,.18),this.rightPivot.add(i),this.weaponMeshes={},this.activeWeaponId=null,this._buildWeapons(),this._buildLighterAndLogs(),this.handLight=new Ei(16751424,0,14,1.5),this.worldScene.add(this.handLight),this.swingTime=0,this.swingDur=.42,this.swinging=!1,this.swingHitFired=!1,this.blockMix=0,this.swayTimer=0,this.projectiles=[],this.firePools=[],this.equip("plane_axe")}_buildWeapons(){const t=(Z,H)=>{H.visible=!1,this.rightPivot.add(H),this.weaponMeshes[Z]=H},e=new Zt,n=new Y(new Ft(.022,.026,.68,8),this.woodMat);n.position.set(0,.22,0);const i=new Y(new St(.04,.16,.26),this.redAxeMat);i.position.set(0,.48,-.08);const r=new Y(new St(.018,.17,.07),this.metalMat);r.position.set(0,.48,-.22),e.add(n,i,r),t("plane_axe",e);const a=new Zt,o=new Y(new Ft(.024,.028,.66,7),this.woodMat);o.position.set(0,.2,0);const l=new Y(new Ye(.11,0),this.stoneMat);l.scale.set(.45,.85,1.35),l.position.set(0,.46,-.09);const h=new Y(new St(.075,.09,.09),this.clothMat);h.position.set(0,.46,0),a.add(o,l,h),t("stone_axe",a);const c=new Zt,d=new Y(new Ft(.022,.026,.74,8),new mt({color:3885138}));d.position.set(0,.24,0);const f=new Y(new St(.045,.18,.28),this.metalMat);f.position.set(0,.54,-.09),c.add(d,f),t("modern_axe",c);const p=new Zt,g=new Y(new Ft(.018,.02,.26,8),new mt({color:1973790}));g.position.set(0,.04,0);const _=new Y(new Ft(.055,.055,.015,10),new mt({color:12558408,metalness:.75}));_.position.set(0,.17,0);const m=new Y(new St(.012,.78,.036),this.metalMat);m.position.set(0,.56,-.01),p.add(g,_,m),t("katana",p);const u=new Zt,x=new Y(new Ft(.016,.02,1.35,7),this.woodMat);x.rotation.x=Math.PI*.42,x.position.set(0,.18,-.35);const b=new Y(new Le(.028,.18,6),this.stoneMat);b.rotation.x=-Math.PI*.08,b.position.set(0,.34,-1),u.add(x,b),t("spear",u);const v=new Zt,R=new Y(new Ft(.024,.03,.65,7),this.woodMat);R.position.set(0,.2,0);const T=new Y(new Ie(.11,8,8),new mt({color:14274488,roughness:.7}));T.position.set(0,.52,-.02),v.add(R,T),t("skull_club",v);const A=new Zt,C=new Y(new Ft(.022,.025,.58,7),this.woodMat);C.position.set(0,.18,0);const w=new Y(new Ie(.055,7,7),this.clothMat);w.position.set(0,.48,0),this.torchFlame=new Y(new Le(.06,.19,6),this.flameMat),this.torchFlame.position.set(0,.6,0),A.add(C,w,this.torchFlame),t("torch",A);const y=new Zt,P=new Y(new Ca(.32,.018,6,16,Math.PI),this.woodMat);P.rotation.z=-Math.PI/2,P.position.set(0,.18,-.15);const z=new Y(new Ft(.004,.004,.64,4),this.clothMat);z.position.set(0,.18,-.15),y.add(P,z),t("bow",y);const k=new Zt,W=new Y(new Ft(.032,.052,.24,10),new mt({color:3892787,transparent:!0,opacity:.8,roughness:.15}));W.position.set(0,.14,0);const $=new Y(new St(.025,.09,.025),this.clothMat);$.position.set(0,.29,0);const V=new Y(new Le(.032,.09,5),this.flameMat);V.position.set(0,.37,0),k.add(W,$,V),t("molotov",k)}_buildLighterAndLogs(){const t=new Y(new St(.1,.1,.4),this.skinMat);t.position.set(-.04,-.05,.16),this.leftPivot.add(t);const e=new Y(new St(.055,.085,.025),this.metalMat);e.position.set(0,.05,-.04),this.lighterLid=new Y(new St(.055,.036,.025),this.metalMat),this.lighterLid.position.set(0,.105,-.04),this.lighterFlame=new Y(new Le(.024,.075,6),this.flameMat),this.lighterFlame.position.set(0,.145,-.04),this.leftPivot.add(e,this.lighterLid,this.lighterFlame);const n=new mt({map:this.textures.get("bark"),roughness:.9}),i=new mt({map:this.textures.get("logEnd"),roughness:.8}),r=new Ft(.095,.1,1.35,8);r.rotateX(Math.PI/2),this.carriedLog1=new Y(r,[n,i,i]),this.carriedLog1.position.set(-.05,0,-.15),this.carriedLog2=new Y(r,[n,i,i]),this.carriedLog2.position.set(.12,.08,-.15),this.logCarryGroup.add(this.carriedLog1,this.carriedLog2)}equip(t){if(this.activeWeaponId!==t){this.activeWeaponId=t;for(const[e,n]of Object.entries(this.weaponMeshes))n.visible=e===t;this.weaponMeshes[t]||(this.weaponMeshes.plane_axe.visible=!0,this.activeWeaponId="plane_axe")}}triggerSwing(t=.42){return this.swinging?!1:(this.swinging=!0,this.swingHitFired=!1,this.swingTime=0,this.swingDur=Math.max(.24,t*.88),!0)}spawnArrow(t,e){const n=new Y(new Ft(.015,.015,.85,5),this.woodMat);n.quaternion.setFromUnitVectors(new L(0,1,0),e),n.position.copy(t),this.worldScene.add(n),this.projectiles.push({type:"arrow",mesh:n,pos:t.clone(),vel:e.clone().multiplyScalar(28),life:4})}spawnMolotov(t,e){const n=new Y(new Ie(.14,8,8),this.flameMat);n.position.copy(t),this.worldScene.add(n),this.projectiles.push({type:"molotov",mesh:n,pos:t.clone(),vel:e.clone().multiplyScalar(14).add(new L(0,3.6,0)),life:3})}update(t,e,n,i){const r=e.isMoving?e.isSprinting?10.5:7:1.8,a=e.isMoving?e.isSprinting?.025:.014:.004;this.swayTimer+=t*r;const o=Math.cos(this.swayTimer*.5)*a,l=Math.abs(Math.sin(this.swayTimer))*a*.7;this.blockMix=cn.lerp(this.blockMix,n&&!this.swinging?1:0,t*12);let h=0,c=0,d=0,f=0,p=0;if(this.swinging){this.swingTime+=t;const u=this.swingTime/this.swingDur;if(u<.28){const x=u/.28;h=.55*x,d=-.35*x,f=.1*x}else if(u<.58){const x=(u-.28)/.3;h=.55-1.55*x,d=-.35+1.05*x,p=-.22*x,f=.1-.26*x,u>=.44&&!this.swingHitFired&&(this.swingHitFired=!0,i&&i())}else if(u<1){const x=1-(u-.58)/.42;h=-1*x,d=.7*x,p=-.22*x,f=-.16*x}else this.swinging=!1}this.rightPivot.position.set(.42+o+p-this.blockMix*.28,-.44-l+this.blockMix*.2,-.66+f+this.blockMix*.08),this.rightPivot.rotation.set(h-.14-this.blockMix*.3,c+.34+this.blockMix*.65,d+.16+this.blockMix*.85);const g=e.isLighterOn&&e.carriedLogs===0;if(this.leftPivot.visible=g,this.logCarryGroup.visible=e.carriedLogs>0,this.carriedLog1.visible=e.carriedLogs>=1,this.carriedLog2.visible=e.carriedLogs>=2,g){this.leftPivot.position.set(-.34-o*.6,-.32-l*.6,-.5),this.lighterLid.rotation.z=.95,this.lighterLid.position.set(-.04,.12,-.04);const u=.85+Math.sin(performance.now()*.025)*.18+Math.random()*.08;this.lighterFlame.scale.set(u,u,u)}if(this.activeWeaponId==="torch"&&this.torchFlame){const u=.88+Math.random()*.28;this.torchFlame.scale.set(u,u,u)}const _=this.activeWeaponId==="torch",m=e.flareTimer>0;if(m||_||e.isLighterOn){const u=e.getHorizontalForward();if(this.handLight.position.set(e.pos.x+u.x*.65,e.pos.y+e.currentEyeHeight-.15,e.pos.z+u.z*.65),m)this.handLight.color.setHex(16726831),this.handLight.intensity=3.2+Math.random()*.6,this.handLight.distance=22;else if(_)this.handLight.color.setHex(16747563),this.handLight.intensity=2.6+Math.random()*.45,this.handLight.distance=17;else{this.handLight.color.setHex(16754253);const x=e.isCave?1.75:1;this.handLight.intensity=(2.2+Math.random()*.3)*x,this.handLight.distance=e.isCave?22:14}}else this.handLight.intensity=0}updateProjectiles(t,e,n,i,r,a){for(let o=this.projectiles.length-1;o>=0;o--){const l=this.projectiles[o];l.life-=t,l.vel.y-=(l.type==="arrow"?9.2:12.5)*t,l.pos.addScaledVector(l.vel,t),l.mesh.position.copy(l.pos),l.type==="arrow"&&l.mesh.quaternion.setFromUnitVectors(new L(0,1,0),l.vel.clone().normalize());let h=!1;for(const d of n.enemies)if(!d.dead&&Math.hypot(l.pos.x-d.x,l.pos.z-d.z)<.85&&Math.abs(l.pos.y-(d.y+1.05))<1.1){h=!0,l.type==="arrow"?n.damageEnemy(d,46,!1,r,a):this._explodeMolotov(l.pos,n,r,a);break}!h&&l.type==="arrow"&&i&&(h=i.hitNear(l.pos,40,r,a));const c=l.pos.x>250?e.getCaveHeightAt(l.pos.x,l.pos.z):e.getHeightAt(l.pos.x,l.pos.z);(h||l.pos.y<=c+.1||l.life<=0)&&(l.type==="molotov"&&!h&&this._explodeMolotov(l.pos,n,r,a),this.worldScene.remove(l.mesh),this.projectiles.splice(o,1))}for(let o=this.firePools.length-1;o>=0;o--){const l=this.firePools[o];l.life-=t,Math.random()<.5&&r.burstFlame(l.pos,1.5);for(const h of n.enemies)!h.dead&&Math.hypot(h.x-l.pos.x,h.z-l.pos.z)<3.4&&(h.burnTimer=Math.max(h.burnTimer,5.5));l.life<=0&&(this.worldScene.remove(l.light),this.firePools.splice(o,1))}}_explodeMolotov(t,e,n,i){i&&i.playMolotovExplode(),n.emit(t.x,t.y+.3,t.z,26,{speed:4.5,upSpeed:4.2,size:.25,life:.75,gravity:4,color:16738842,spread:.6});for(const a of e.enemies)!a.dead&&Math.hypot(a.x-t.x,a.z-t.z)<4.5&&e.damageEnemy(a,55,!0,n,i);const r=new Ei(16739098,3.8,16);r.position.set(t.x,t.y+1,t.z),this.worldScene.add(r),this.firePools.push({pos:t.clone(),light:r,life:7.5})}}const Bl=[{id:"basic_fire",name:"Basit Ateş",cat:"Ateş",req:{stick:2,leaf:5},desc:"Sıcaklık, ışık sağlar ve çiğ et pişirir."},{id:"fire_pit",name:"Taş Ocak",cat:"Ateş",req:{stick:3,stone:6,leaf:5},desc:"Uzun süre yanan büyük kamp ateşi."},{id:"leaf_shelter",name:"Yaprak Barınak",cat:"Barınak",req:{stick:6,leaf:15},desc:"Hızlı barınak: Kaydet ve sabaha kadar uyu."},{id:"log_cabin",name:"Ahşap Kulübe",cat:"Barınak",req:{log:12,stick:6},desc:"Kalıcı korunaklı ev: Kaydet, uyu, yağmurdan korun."},{id:"defensive_wall",name:"Savunma Duvarı",cat:"Savunma",req:{log:4},desc:"Yamyamları durduran sivri kazık duvar."},{id:"drying_rack",name:"Kurutma Askısı",cat:"Yiyecek",req:{stick:5},desc:"Çiğ eti kurutarak bozulmayan yemeğe çevirir."},{id:"standing_torch",name:"Ayaklı Meşale",cat:"Ateş",req:{stick:2,cloth:1,stone:2},desc:"Kamp çevresini gece boyu aydınlatır."},{id:"skull_effigy",name:"Kafatası Totemi",cat:"Savunma",req:{stick:3,skull:1,bone:2},desc:"Yakıldığında yamyamları korkutup uzaklaştırır."},{id:"water_collector",name:"Yağmur Toplayıcı",cat:"Yiyecek",req:{stick:4,cloth:2},desc:"Yağmurda ve zamanla temiz içme suyu biriktirir."}],Ln=Object.fromEntries(Bl.map(s=>[s.id,s]));class Cm{constructor(t,e,n,i=[]){this.scene=t,this.terrain=e,this.textures=n,this.structures=[],this.placingType=null,this.ghostMesh=null,this.ghostRotY=0,this.ghostValid=!1,this.ghostPos=new L,this.woodMat=new mt({map:n.get("bark"),roughness:.9}),this.plankMat=new mt({map:n.get("woodPlank"),roughness:.85}),this.stoneMat=new mt({map:n.get("rock"),roughness:.92}),this.leafMat=new mt({map:n.get("leaf"),roughness:.9,side:tn}),this.boneMat=new mt({color:14275006,roughness:.72}),this.clothMat=new mt({color:14273973,roughness:.9}),this.ghostOkMat=new ke({color:6478325,wireframe:!0,transparent:!0,opacity:.72}),this.ghostBadMat=new ke({color:15878203,wireframe:!0,transparent:!0,opacity:.72});for(const r of i)this._createStructureInstance(r)}startPlacement(t){if(!Ln[t])return;this.cancelPlacement(),this.placingType=t,this.ghostRotY=0;const e=this._buildMeshForType(t,!0);e.traverse(n=>{n.isMesh&&(n.material=this.ghostOkMat)}),this.ghostMesh=e,this.scene.add(e)}rotatePlacement(){this.ghostRotY+=Math.PI/8}cancelPlacement(){this.placingType=null,this.ghostMesh&&(this.scene.remove(this.ghostMesh),this.ghostMesh=null)}confirmPlacement(t){if(!this.placingType||!this.ghostValid)return!1;const e={id:`b_${Date.now()}_${Math.floor(Math.random()*999)}`,type:this.placingType,x:this.ghostPos.x,y:this.ghostPos.y,z:this.ghostPos.z,rotY:this.ghostRotY,added:{},built:!1,lit:!1,fuel:0,meatCooking:0,meatTimer:0,meatCooked:0,water:0};return this._createStructureInstance(e),this.cancelPlacement(),t&&t.playBuildPlace(),!0}_createStructureInstance(t){const e={...t,added:{...t.added||{}}},n=this._buildMeshForType(e.type,!1);if(n.position.set(e.x,e.y,e.z),n.rotation.y=e.rotY,this.scene.add(n),e.group=n,["basic_fire","fire_pit","standing_torch","skull_effigy"].includes(e.type)){const i=new Ei(16747054,e.lit?3.4:0,e.type==="fire_pit"?21:15,1.4);i.position.set(0,e.type==="standing_torch"?2.1:e.type==="skull_effigy"?2:.7,0),n.add(i),e.light=i}this._applyStructureVisualState(e),this.structures.push(e)}_applyStructureVisualState(t){const e=Ln[t.type]?.req||{};let n=0,i=0;for(const[a,o]of Object.entries(e))n+=o,i+=Math.min(o,t.added[a]||0);const r=n>0?i/n:1;t.built=r>=1,t.group.traverse(a=>{a.isMesh&&(t.built?a.material=a.userData.solidMat||a.material:(a.userData.bpMat||(a.userData.bpMat=new ke({color:r>.05?16107618:15267071,wireframe:!0,transparent:!0,opacity:.45+r*.4})),a.material=a.userData.bpMat))})}_mk(t,e,n=0,i=0,r=0,a=0,o=0,l=0){const h=new Y(t,e);return h.position.set(n,i,r),h.rotation.set(a,o,l),h.castShadow=!0,h.receiveShadow=!0,h.userData.solidMat=e,h}_buildMeshForType(t){const e=new Zt;if(t==="basic_fire"){for(let n=0;n<6;n++){const i=n/6*Math.PI*2;e.add(this._mk(new Ft(.04,.05,.85,5),this.woodMat,Math.cos(i)*.25,.14,Math.sin(i)*.25,Math.PI/2-.35,i,0))}e.add(this._mk(new Ye(.32,0),this.leafMat,0,.08,0))}else if(t==="fire_pit"){for(let n=0;n<8;n++){const i=n/8*Math.PI*2;e.add(this._mk(new Ye(.24,0),this.stoneMat,Math.cos(i)*.68,.15,Math.sin(i)*.68))}for(let n=0;n<5;n++){const i=n/5*Math.PI*2;e.add(this._mk(new Ft(.05,.06,.95,6),this.woodMat,Math.cos(i)*.2,.22,Math.sin(i)*.2,.65,i,0))}}else if(t==="leaf_shelter")e.add(this._mk(new St(2.3,.16,2.5),this.leafMat,0,.9,0,-.52,0,0)),e.add(this._mk(new Ft(.06,.07,1.8,5),this.woodMat,-1.05,.85,-.95)),e.add(this._mk(new Ft(.06,.07,1.8,5),this.woodMat,1.05,.85,-.95));else if(t==="log_cabin")e.add(this._mk(new St(4.4,.22,4.2),this.plankMat,0,.11,0)),e.add(this._mk(new St(4.4,2.35,.28),this.woodMat,0,1.25,-1.96)),e.add(this._mk(new St(.28,2.35,4.2),this.woodMat,-2.06,1.25,0)),e.add(this._mk(new St(.28,2.35,4.2),this.woodMat,2.06,1.25,0)),e.add(this._mk(new St(1.4,2.35,.28),this.woodMat,-1.5,1.25,1.96)),e.add(this._mk(new St(1.4,2.35,.28),this.woodMat,1.5,1.25,1.96)),e.add(this._mk(new St(5.1,.22,2.8),this.plankMat,0,3,-1.05,.42,0,0)),e.add(this._mk(new St(5.1,.22,2.8),this.plankMat,0,3,1.05,-.42,0,0));else if(t==="defensive_wall")for(let n=-3;n<=3;n++){const i=this._mk(new Ft(.16,.19,2.6,7),this.woodMat,n*.34,1.25,0),r=this._mk(new Le(.16,.45,7),this.plankMat,n*.34,2.75,0);e.add(i,r)}else if(t==="drying_rack")e.add(this._mk(new Ft(.05,.06,1.9,5),this.woodMat,-.85,.95,0)),e.add(this._mk(new Ft(.05,.06,1.9,5),this.woodMat,.85,.95,0)),e.add(this._mk(new Ft(.04,.04,1.9,5),this.woodMat,0,1.75,0,0,0,Math.PI/2));else if(t==="standing_torch")e.add(this._mk(new Ft(.06,.08,2.1,6),this.woodMat,0,1.05,0)),e.add(this._mk(new Ye(.24,0),this.stoneMat,0,.12,0)),e.add(this._mk(new Ie(.12,7,7),this.clothMat,0,2.08,0));else if(t==="skull_effigy")e.add(this._mk(new Ft(.06,.08,2.2,6),this.woodMat,0,1.1,0)),e.add(this._mk(new Ft(.04,.05,1.2,5),this.woodMat,0,1.4,0,0,0,.85)),e.add(this._mk(new Ft(.04,.05,1.2,5),this.woodMat,0,1.4,0,0,0,-.85)),e.add(this._mk(new Ie(.24,8,8),this.boneMat,0,2.25,0));else if(t==="water_collector"){for(const[n,i]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.add(this._mk(new Ft(.04,.05,1.05,5),this.woodMat,n,.52,i));e.add(this._mk(new St(1.15,.08,1.15),this.clothMat,0,1.05,0))}return e}getMissingInfo(t){const e=Ln[t.type]?.req||{},n=[];for(const[i,r]of Object.entries(e)){const a=t.added[i]||0;a<r&&n.push({key:i,cur:a,need:r})}return n}addMaterialToStructure(t,e,n,i){const r=this.getMissingInfo(t);if(!r.length)return{ok:!1,msg:"Zaten tamamlandı"};for(const l of r){if(l.key==="log"&&e.carriedLogs>0)return e.carriedLogs-=1,t.added.log=(t.added.log||0)+1,this._applyStructureVisualState(t),i&&i[t.built?"playBuildComplete":"playBuildPlace"](),{ok:!0,built:t.built,msg:t.built?`${Ln[t.type].name} tamamlandı!`:`Kütük eklendi (${t.added.log}/${l.need})`};if(l.key!=="log"&&n.getCount(l.key)>0)return n.remove(l.key,1),t.added[l.key]=(t.added[l.key]||0)+1,this._applyStructureVisualState(t),i&&i[t.built?"playBuildComplete":"playBuildPlace"](),{ok:!0,built:t.built,msg:t.built?`${Ln[t.type].name} tamamlandı!`:`Malzeme eklendi (${t.added[l.key]}/${l.need})`}}const a={log:"Kütük",stick:"Dal",stone:"Taş",leaf:"Yaprak",cloth:"Kumaş",bone:"Kemik",skull:"Kafatası"};return{ok:!1,msg:`Eksik: ${r.map(l=>`${a[l.key]||l.key} ${l.cur}/${l.need}`).join(", ")}`}}getNearestStructure(t,e=3.2){let n=null,i=e;for(const r of this.structures){const a=Math.hypot(t.x-r.x,t.z-r.z);a<i&&(i=a,n=r)}return n}isNearLitFire(t,e=6.2){for(const n of this.structures)if(!(!n.built||!n.lit)&&["basic_fire","fire_pit","standing_torch"].includes(n.type)&&Math.hypot(t.x-n.x,t.z-n.z)<e)return!0;return!1}isNearLitEffigy(t,e=13.5){for(const n of this.structures)if(n.built&&n.lit&&n.type==="skull_effigy"&&Math.hypot(t.x-n.x,t.z-n.z)<e)return!0;return!1}isInsideShelter(t){for(const e of this.structures)if(e.built&&(e.type==="log_cabin"&&Math.hypot(t.x-e.x,t.z-e.z)<2.3||e.type==="leaf_shelter"&&Math.hypot(t.x-e.x,t.z-e.z)<1.8))return!0;return!1}resolveCollisions(t,e=.45){for(const n of this.structures)if(n.built&&n.type==="defensive_wall"){const i=t.x-n.x,r=t.z-n.z,a=Math.cos(-n.rotY),o=Math.sin(-n.rotY),l=i*a-r*o,h=i*o+r*a;if(Math.abs(l)<1.25&&Math.abs(h)<.35+e){const c=h>=0?.35+e:-(.35+e),d=Math.cos(n.rotY),f=Math.sin(n.rotY);t.x=n.x+l*d-c*f,t.z=n.z+l*f+c*d}}}update(t,e,n,i){if(this.placingType&&this.ghostMesh){const r=e.getHorizontalForward(),a=e.pos.x+r.x*3.8,o=e.pos.z+r.z*3.8,l=this.terrain.getHeightAt(a,o);this.ghostPos.set(a,l,o),this.ghostMesh.position.copy(this.ghostPos),this.ghostMesh.rotation.y=this.ghostRotY;const h=!e.isCave&&l>1.35&&!this.terrain.isInPond(a,o)&&this.terrain.getNormalYAt(a,o)>.84;this.ghostValid=h;const c=h?this.ghostOkMat:this.ghostBadMat;this.ghostMesh.traverse(d=>{d.isMesh&&(d.material=c)})}for(const r of this.structures)if(r.built){if(r.lit){if(r.fuel-=t,r.fuel<=0&&(r.lit=!1,r.fuel=0),r.light){const a=r.type==="fire_pit"?3.8:2.9;r.light.intensity=a+Math.sin(performance.now()*.017)*.55+Math.random()*.3}if(Math.random()<.32&&n){const a=r.type==="standing_torch"?2.15:r.type==="skull_effigy"?2.1:.45;n.burstFlame(new L(r.x,r.y+a,r.z),r.type==="fire_pit"?1.2:.9)}r.meatCooking>0&&(r.meatTimer-=t,r.meatTimer<=0&&(r.meatCooked+=r.meatCooking,r.meatCooking=0))}else r.light&&(r.light.intensity=0);r.type==="drying_rack"&&r.meatCooking>0&&(r.meatTimer-=t,r.meatTimer<=0&&(r.meatCooked+=r.meatCooking,r.meatCooking=0)),r.type==="water_collector"&&(r.water=Math.min(100,(r.water||0)+(.8+i*12)*t))}}serialize(){return this.structures.map(t=>({id:t.id,type:t.type,x:t.x,y:t.y,z:t.z,rotY:t.rotY,added:{...t.added},built:t.built,lit:t.lit,fuel:t.fuel,meatCooking:t.meatCooking,meatTimer:t.meatTimer,meatCooked:t.meatCooked,water:t.water}))}}class Rm{constructor(t,e,n){this.scene=t,this.terrain=e,this.enemies=[],this.spawnTimer=115,this.lootDrops=[],this.skinMat=new mt({map:n.get("cannibalSkin"),roughness:.72}),this.paleMat=new mt({color:12038568,roughness:.65}),this.eyeMat=new ke({color:15132380}),this.clubMat=new mt({color:5059617,roughness:.88}),this.boneMat=new mt({color:14274488,roughness:.75}),this._spawnEnemy("brute",ve.x+1.5,ve.z-16.5,!0),this._spawnEnemy("scout",ve.x-4,ve.z-8.5,!0)}_buildCannibalMesh(t){const e=new Zt,n=t==="brute",i=n?this.paleMat:this.skinMat,r=n?1.28:1,a=new Y(new St(.46,.72,.28),i);a.position.set(0,1.15,0),a.castShadow=!0,e.add(a);const o=new Y(new Ie(.19,8,8),i);o.position.set(0,1.68,.04),o.castShadow=!0;const l=new Y(new Ie(.025,5,5),this.eyeMat);l.position.set(-.07,1.71,.2);const h=l.clone();h.position.x=.07,e.add(o,l,h);const c=new Y(new St(.16,.78,.16),i);c.position.set(-.14,.4,0);const d=c.clone();d.position.x=.14;const f=new Zt;f.position.set(-.31,1.44,0);const p=new Y(new St(.13,.68,.13),i);p.position.set(0,-.32,0),f.add(p);const g=new Zt;g.position.set(.31,1.44,0);const _=new Y(new St(.13,.68,.13),i);if(_.position.set(0,-.32,0),g.add(_),t!=="scout"){const m=new Y(new Ft(.03,.055,.72,6),this.clubMat);m.position.set(0,-.62,.2),m.rotation.x=Math.PI*.42,g.add(m)}if(n){const m=new Y(new St(.12,.56,.12),i);m.position.set(-.28,1.15,.18),m.rotation.x=-.7,e.add(m)}return e.add(c,d,f,g),e.scale.setScalar(r),{group:e,legL:c,legR:d,armL:f,armR:g}}_spawnEnemy(t,e,n,i=!1){const r=i?this.terrain.getCaveHeightAt(e,n):this.terrain.getHeightAt(e,n),a=this._buildCannibalMesh(t);a.group.position.set(e,r,n),this.scene.add(a.group),this.enemies.push({id:`can_${Date.now()}_${Math.random()}`,kind:t,isCave:i,x:e,y:r,z:n,yaw:0,hp:t==="brute"?140:t==="warrior"?78:52,maxHp:t==="brute"?140:t==="warrior"?78:52,state:"patrol",stateTimer:3+Math.random()*4,attackCooldown:1,windupTimer:0,burnTimer:0,burnTick:0,dead:!1,looted:!1,deathTimer:0,walkPhase:Math.random()*6,targetX:e,targetZ:n,...a})}spawnNearPlayer(t,e=!1){if(this.enemies.filter(c=>!c.isCave&&!c.dead).length>=6)return;const i=Math.random()*Math.PI*2,r=e?18+Math.random()*10:24+Math.random()*10,a=Math.max(-68,Math.min(68,t.pos.x+Math.cos(i)*r)),o=Math.max(-62,Math.min(58,t.pos.z+Math.sin(i)*r));if(this.terrain.getHeightAt(a,o)<2)return;const h=e&&Math.random()<.65||Math.random()<.45?"warrior":"scout";this._spawnEnemy(h,a,o,!1)}damageEnemy(t,e,n=!1,i,r){!t||t.dead||(t.hp-=e,n&&(t.burnTimer=5.5),i&&i.burstBlood(new L(t.x,t.y+1.15,t.z)),r&&r.playHitFlesh(),t.hp<=0?(t.dead=!0,t.state="dead",t.group.rotation.x=-Math.PI/2,t.group.position.y=t.y+.16,t.deathTimer=60,r&&r.playCannibalScream(.24)):t.hp<t.maxHp*.28&&t.kind==="scout"?(t.state="retreat",t.stateTimer=6):(t.state="chase",t.stateTimer=12))}lootDeadEnemy(t){return!t||!t.dead||t.looted?null:(t.looted=!0,t.deathTimer=1.5,[{id:"bone",qty:t.kind==="brute"?4:2},{id:"skull",qty:1}])}getNearbyCorpse(t,e=2.6){for(const n of this.enemies)if(n.dead&&!n.looted&&Math.hypot(t.x-n.x,t.z-n.z)<e)return n;return null}update(t,e,n,i,r,a,o){if(!e.isCave&&(this.spawnTimer-=t,this.spawnTimer<=0)){const h=n.isNight;this.spawnNearPlayer(e,h);const c=Math.max(.55,1-(n.day-1)*.12);this.spawnTimer=(h?32:58)*c+Math.random()*20}const l=e.getStealthFactor();for(let h=this.enemies.length-1;h>=0;h--){const c=this.enemies[h];if(c.dead){c.deathTimer-=t,c.deathTimer<=0&&(this.scene.remove(c.group),this.enemies.splice(h,1));continue}if(c.isCave!==e.isCave||c.burnTimer>0&&(c.burnTimer-=t,c.burnTick-=t,Math.random()<.45&&r&&r.burstFlame(new L(c.x,c.y+1,c.z),.9),c.burnTick<=0&&(c.burnTick=.65,this.damageEnemy(c,10,!1,r,null),c.dead)))continue;const d=e.pos.x-c.x,f=e.pos.z-c.z,p=Math.hypot(d,f),g=(n.isNight?24:19)*l;!c.isCave&&i.isNearLitEffigy(new L(c.x,c.y,c.z))&&c.kind!=="brute"&&(c.state="retreat",c.stateTimer=4),c.stateTimer-=t,c.attackCooldown>0&&(c.attackCooldown-=t);let m=0,u=0,x=0;if(c.state==="patrol")if(p<g)c.state=c.kind==="scout"&&!n.isNight&&Math.random()<.55?"stalk":"chase",c.stateTimer=5+Math.random()*4,a&&a.playCannibalScream(.22);else{(c.stateTimer<=0||Math.hypot(c.targetX-c.x,c.targetZ-c.z)<2)&&(c.targetX=c.x+(Math.random()-.5)*18,c.targetZ=c.z+(Math.random()-.5)*18,c.stateTimer=4+Math.random()*4);const b=c.targetX-c.x,v=c.targetZ-c.z,R=Math.hypot(b,v)||1;u=b/R,x=v/R,m=2.1}else if(c.state==="stalk")p<10?(c.state="chase",c.stateTimer=9):c.stateTimer<=0&&(c.state=Math.random()<.55?"chase":"retreat",c.stateTimer=6),c.yaw=Math.atan2(d,f);else if(c.state==="retreat")u=-d/(p||1),x=-f/(p||1),m=4.5,(p>34||c.stateTimer<=0)&&(c.state="patrol",c.stateTimer=5);else if(c.state==="windup"){if(c.yaw=Math.atan2(d,f),c.windupTimer-=t,c.armR.rotation.x=-2.2,c.windupTimer<=0){if(p<(c.kind==="brute"?2.9:2.3)){const b=c.kind==="brute"?22:c.kind==="warrior"?14:9;o&&o(b,c)}c.armR.rotation.x=.6,c.attackCooldown=c.kind==="brute"?1.55:1.15,c.state="chase"}}else if(c.state==="chase")if(p>38&&!c.isCave)c.state="patrol";else if(p<(c.kind==="brute"?2.4:1.95)&&c.attackCooldown<=0)c.state="windup",c.windupTimer=.48;else{const b=d/(p||1),v=f/(p||1),R=p<5?.35:0;u=b-v*R,x=v+b*R,m=c.burnTimer>0?4.8:c.kind==="brute"?3.55:4.25}if(m>.01){const b=Math.hypot(u,x)||1,v=c.x+u/b*m*t,R=c.z+x/b*m*t,T=c.isCave?this.terrain.getCaveHeightAt(v,R):this.terrain.getHeightAt(v,R);(c.isCave||T>1.2)&&(c.x=v,c.z=R,c.y=T),c.yaw=Math.atan2(u,x),c.walkPhase+=t*m*2.2,c.legL.rotation.x=Math.sin(c.walkPhase)*.55,c.legR.rotation.x=-Math.sin(c.walkPhase)*.55,c.armL.rotation.x=-Math.sin(c.walkPhase)*.45,c.state!=="windup"&&(c.armR.rotation.x=Math.sin(c.walkPhase)*.45)}c.isCave||i.resolveCollisions(c,.55),c.group.position.set(c.x,c.y,c.z),c.group.rotation.y=c.yaw}}}class Pm{constructor(t,e){this.scene=t,this.terrain=e,this.animals=[];const n=new mt({color:8148276,roughness:.88}),i=new mt({color:11707797,roughness:.92}),r=new mt({color:3894844,roughness:.72}),a=new mt({color:3093563,roughness:.8}),o=(l,h)=>{for(let c=0;c<h;c++){const d=Math.random()*Math.PI*2,f=14+Math.random()*44,p=Math.cos(d)*f,g=Math.sin(d)*f,_=e.getHeightAt(p,g);if(_<2.2)continue;const m=new Zt;let u=15,x="raw_meat",b=1;if(l==="deer"){u=35,b=2;const v=new Y(new St(.46,.48,1.05),n);v.position.set(0,.86,0),v.castShadow=!0;const R=new Y(new St(.22,.5,.22),n);R.position.set(0,1.25,.42);const T=new Y(new St(.22,.22,.34),n);T.position.set(0,1.48,.55);for(const[A,C]of[[-.16,-.35],[.16,-.35],[-.16,.35],[.16,.35]]){const w=new Y(new St(.1,.65,.1),n);w.position.set(A,.34,C),m.add(w)}m.add(v,R,T)}else if(l==="rabbit"){u=12;const v=new Y(new St(.26,.24,.38),i);v.position.set(0,.14,0);const R=new Y(new St(.05,.18,.05),i);R.position.set(-.06,.32,.12);const T=R.clone();T.position.x=.06,m.add(v,R,T)}else if(l==="lizard"){u=14,x="lizard_skin";const v=new Y(new St(.22,.1,.62),r);v.position.set(0,.08,0),m.add(v)}else{u=10,x="feather",b=5;const v=new Y(new Le(.12,.34,6),a);v.rotation.x=Math.PI/2,v.position.set(0,.18,0);const R=new Y(new St(.62,.03,.18),a);R.position.set(0,.22,0),m.add(v,R)}m.position.set(p,_,g),t.add(m),this.animals.push({kind:l,x:p,y:_,z:g,yaw:Math.random()*Math.PI*2,hp:u,dropId:x,dropQty:b,dead:!1,looted:!1,fleeTimer:0,wanderTimer:2+Math.random()*4,targetX:p,targetZ:g,mesh:m})}};o("deer",4),o("rabbit",6),o("lizard",6),o("bird",6)}hitNear(t,e,n,i){for(const r of this.animals)if(!r.dead&&Math.hypot(t.x-r.x,t.z-r.z)<1.15&&Math.abs(t.y-(r.y+.6))<1.3)return r.hp-=e,n&&n.burstBlood(new L(r.x,r.y+.4,r.z)),i&&i.playHitFlesh(),r.hp<=0?(r.dead=!0,r.mesh.rotation.z=Math.PI/2,r.mesh.position.y=r.y+.12):r.fleeTimer=5,!0;return!1}getNearbyCorpse(t,e=2.4){for(const n of this.animals)if(n.dead&&!n.looted&&Math.hypot(t.x-n.x,t.z-n.z)<e)return n;return null}loot(t){return!t||!t.dead||t.looted?null:(t.looted=!0,t.mesh.visible=!1,{id:t.dropId,qty:t.dropQty})}update(t,e){if(e.isCave)return;const n=e.getStealthFactor();for(const i of this.animals){if(i.dead)continue;const r=i.x-e.pos.x,a=i.z-e.pos.z,o=Math.hypot(r,a),l=(i.kind==="deer"?14:8)*n;o<l&&(i.fleeTimer=3.5);let h=1.4,c=0,d=0;if(i.fleeTimer>0)i.fleeTimer-=t,c=r/(o||1),d=a/(o||1),h=i.kind==="deer"?6.2:i.kind==="rabbit"?4.4:3.2;else{i.wanderTimer-=t,i.wanderTimer<=0&&(i.targetX=i.x+(Math.random()-.5)*16,i.targetZ=i.z+(Math.random()-.5)*16,i.wanderTimer=3+Math.random()*5);const p=i.targetX-i.x,g=i.targetZ-i.z,_=Math.hypot(p,g)||1;_>1.5&&(c=p/_,d=g/_)}if(Math.hypot(c,d)>.05){const p=i.x+c*h*t,g=i.z+d*h*t,_=this.terrain.getHeightAt(p,g);_>1.6&&Math.hypot(p,g)<72?(i.x=p,i.z=g,i.y=_,i.yaw=Math.atan2(c,d)):i.wanderTimer=0}const f=i.kind==="bird"?1.4+Math.sin(performance.now()*.004+i.x)*.45:0;i.mesh.position.set(i.x,i.y+f,i.z),i.mesh.rotation.y=i.yaw}}}function Qo(s){const t=e=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;switch(s){case"plane_axe":return t('<path d="M5 19L15 9"/><path d="M12 6l6 6-3 3-4-4-2-3 3-2z" fill="#c9362b" stroke="#f0d4cf"/>');case"stone_axe":return t('<path d="M5 19L15 9"/><path d="M12 5l6 5-3 4-4-3 1-6z" fill="#7c807b"/>');case"modern_axe":return t('<path d="M5 19L15 9"/><path d="M11 5l8 5-3 5-5-4V5z" fill="#b4bcc4"/>');case"katana":return t('<path d="M4 20l4-4"/><path d="M7 15l11-11"/><path d="M6 13l5 5"/>');case"spear":return t('<path d="M4 20L17 7"/><path d="M16 4l4 0 0 4-3-1-1-3z" fill="#8b9089"/>');case"skull_club":return t('<path d="M5 19l9-9"/><circle cx="16.5" cy="7.5" r="3.5" fill="#dcd3be"/>');case"torch":return t('<path d="M7 20l7-11"/><path d="M14 9c1-4 5-4 4 0 2 1 1 5-3 4-2-1-2-3-1-4z" fill="#e87e28" stroke="#ffd266"/>');case"bow":return t('<path d="M7 4c8 2 10 14 0 16"/><path d="M7 4v16"/><path d="M5 12h12"/>');case"molotov":return t('<path d="M9 11h6v9a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-9z" fill="#3a6b35"/><path d="M10 11V7h4v4"/><path d="M12 3c1.5 1.5 1.5 3.5 0 4-1.5-.5-1.5-2.5 0-4z" fill="#ff9436" stroke="#ffd86e"/>');case"arrow":return t('<path d="M5 19L19 5"/><path d="M14 5h5v5"/><path d="M4 16l4 4"/>');case"flare":return t('<rect x="9" y="8" width="6" height="12" rx="1" fill="#c9362b"/><path d="M12 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#ff6b52"/>');case"stick":return t('<path d="M5 19L19 5"/><path d="M12 12l4 1"/>');case"stone":return t('<path d="M6 15l3-7 7-1 3 7-4 5H9z" fill="#777b76"/>');case"leaf":return t('<path d="M5 19c0-9 6-14 14-14 0 8-5 14-14 14z" fill="#467a34"/><path d="M5 19l9-9"/>');case"cloth":return t('<path d="M5 6h14v12l-3-2-3 2-3-2-5 2z" fill="#d4cab4"/>');case"rope":return t('<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.5"/><path d="M17 15l3 4"/>');case"bone":return t('<path d="M7 17L17 7"/><circle cx="6" cy="16" r="1.8" fill="#dfd6c3"/><circle cx="8" cy="18" r="1.8" fill="#dfd6c3"/><circle cx="16" cy="6" r="1.8" fill="#dfd6c3"/><circle cx="18" cy="8" r="1.8" fill="#dfd6c3"/>');case"skull":return t('<path d="M7 10a5 5 0 1 1 10 0c0 2-1 3-2 4v3H9v-3c-1-1-2-2-2-4z" fill="#dfd6c3"/><circle cx="10" cy="11" r="1" fill="#222"/><circle cx="14" cy="11" r="1" fill="#222"/>');case"feather":return t('<path d="M19 5c-7 0-12 5-13 13l-1 1 1-1c8-1 13-6 13-13z" fill="#c9c6bd"/>');case"lizard_skin":return t('<path d="M6 5h12l-2 14H8z" fill="#447c45"/>');case"soda":return t('<rect x="8" y="4" width="8" height="16" rx="2" fill="#b8342a"/><path d="M8 9h8"/>');case"snack":return t('<rect x="5" y="7" width="14" height="10" rx="2" fill="#b87c2b"/><path d="M9 7v10M15 7v10"/>');case"meds":return t('<rect x="5" y="6" width="14" height="12" rx="2" fill="#e6e2d8"/><path d="M12 9v6M9 12h6" stroke="#c9362b" stroke-width="2.4"/>');case"booze":return t('<path d="M9 4h6v4l3 4v8H6v-8l3-4z" fill="#635334"/>');case"raw_meat":return t('<ellipse cx="12" cy="12" rx="7" ry="5" fill="#b53b32"/><circle cx="10" cy="12" r="2" fill="#e8ddd0"/>');case"cooked_meat":return t('<ellipse cx="12" cy="12" rx="7" ry="5" fill="#7c4223"/><circle cx="10" cy="12" r="1.8" fill="#dfd3c0"/>');case"berries":return t('<circle cx="9" cy="14" r="3" fill="#5d389c"/><circle cx="14" cy="14" r="3" fill="#4f2f85"/><circle cx="12" cy="9" r="3" fill="#6b44b0"/>');case"aloe":return t('<path d="M12 4l-3 15M12 4l3 15M12 10l-6 9M12 10l6 9" stroke="#459c5b"/>');case"marigold":return t('<circle cx="12" cy="10" r="4" fill="#eb8a23"/><path d="M12 14v6" stroke="#45853b"/>');case"health_mix":return t('<path d="M10 4h4v4l4 8a3 3 0 0 1-3 4H9a3 3 0 0 1-3-4l4-8z" fill="#d94136"/>');default:return t('<circle cx="12" cy="12" r="6"/>')}}function Lm(s){const t=e=>`<svg viewBox="0 0 40 40" width="38" height="38" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;switch(s){case"basic_fire":return t('<path d="M8 31l24-8M8 23l24 8"/><path d="M20 7c4 6 6 9 4 14-1 3-7 3-8 0-2-5 0-8 4-14z" fill="rgba(224,123,57,0.35)"/>');case"fire_pit":return t('<ellipse cx="20" cy="27" rx="13" ry="6"/><path d="M20 8c5 7 5 11 0 16-5-5-5-9 0-16z" fill="rgba(224,123,57,0.4)"/>');case"leaf_shelter":return t('<path d="M6 31L20 11l14 20H6z"/><path d="M14 22l6-3 6 3"/>');case"log_cabin":return t('<path d="M5 18L20 7l15 11"/><path d="M8 17v15h24V17"/><path d="M17 32v-9h6v9"/>');case"defensive_wall":return t('<path d="M7 33V13l3-5 3 5v20M17 33V13l3-5 3 5v20M27 33V13l3-5 3 5v20"/>');case"drying_rack":return t('<path d="M9 32V11M31 32V11M6 14h28"/><path d="M15 14v8M20 14v10M25 14v7"/>');case"standing_torch":return t('<path d="M20 34V16"/><path d="M15 34h10"/><path d="M20 6c3 4 4 7 0 10-4-3-3-6 0-10z" fill="rgba(224,123,57,0.45)"/>');case"skull_effigy":return t('<path d="M20 34V13M13 20l14-6M13 14l14 6"/><circle cx="20" cy="9" r="4"/>');case"water_collector":return t('<path d="M10 15h20v6l-10 4-10-4v-6z"/><path d="M10 15v18M30 15v18M20 10c2 2 2 4 0 4s-2-2 0-4z"/>');default:return t('<rect x="8" y="8" width="24" height="24"/>')}}class Im{constructor(t){this.cb=t,this.bookTab="Barınak",this.toastTimer=null,this.titleScreen=document.getElementById("title-screen"),this.hud=document.getElementById("hud"),this.btnContinue=document.getElementById("btn-continue"),this.btnExitTitle=document.getElementById("btn-exit-title"),this.btnExitPause=document.getElementById("btn-exit-pause"),this.dlgBook=document.getElementById("dialog-book"),this.dlgInv=document.getElementById("dialog-inventory"),this.dlgMap=document.getElementById("dialog-map"),this.dlgPause=document.getElementById("dialog-pause"),this.dlgSettings=document.getElementById("dialog-settings"),this.dlgDeath=document.getElementById("dialog-death"),this.allDialogs=[this.dlgBook,this.dlgInv,this.dlgMap,this.dlgPause,this.dlgSettings,this.dlgDeath],this.elDayTime=document.getElementById("hud-daytime"),this.elFps=document.getElementById("hud-fps"),this.elCompass=document.getElementById("compass-dir"),this.elObjective=document.getElementById("hud-objective"),this.elStealthEye=document.getElementById("stealth-eye"),this.elHotbar=document.getElementById("hud-hotbar"),this.elPromptWrap=document.getElementById("interact-prompt"),this.elPromptText=document.getElementById("interact-text"),this.elBtnInteract=document.getElementById("btn-interact"),this.elBtnDropLog=document.getElementById("btn-drop-log"),this.elBpBar=document.getElementById("blueprint-bar"),this.elTouchRight=document.getElementById("touch-right-controls"),this.elJoyZone=document.getElementById("joystick-zone"),this.elToast=document.getElementById("hud-toast"),this.elVignetteDmg=document.getElementById("vignette-damage"),this.elVignetteCold=document.getElementById("vignette-cold"),this.elCaveFade=document.getElementById("cave-fade"),this.elHealthBar=document.getElementById("bar-health"),this.elArmorBar=document.getElementById("bar-armor"),this.elStaminaBar=document.getElementById("bar-stamina"),this.elEnergyBar=document.getElementById("bar-energy"),this.elHungerFill=document.getElementById("vital-hunger"),this.elThirstFill=document.getElementById("vital-thirst"),this.elColdFill=document.getElementById("vital-cold"),this.elSanityFill=document.getElementById("vital-sanity"),this.elLogCount=document.getElementById("log-count"),this._bindEvents(),this._syncNativeExitButtons(),this.refreshContinueButton()}_syncNativeExitButtons(){const t=pe.isNative();this.btnExitTitle&&(this.btnExitTitle.hidden=!t),this.btnExitPause&&(this.btnExitPause.hidden=!t)}refreshContinueButton(){this.btnContinue&&(this.btnContinue.hidden=!pe.hasSave())}isAnyDialogOpen(){return this.allDialogs.some(t=>t&&t.open)}closeAllDialogs(){for(const t of this.allDialogs)t&&t.open&&t.close()}setTitleVisible(t){this.titleScreen.hidden=!t,this.hud.hidden=t}applyTouchVisibility(t){const e=window.matchMedia("(pointer: coarse)").matches||pe.isNative(),n=t==="always"||t==="auto"&&e;this.elTouchRight.classList.toggle("touch-hidden",!n),this.elJoyZone.classList.toggle("touch-hidden",!n)}showToast(t,e=2500){this.elToast&&(this.elToast.textContent=t,this.elToast.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.elToast.classList.remove("show"),e))}fadeCaveTransition(t){this.elCaveFade.classList.add("active"),setTimeout(()=>{t(),setTimeout(()=>this.elCaveFade.classList.remove("active"),180)},360)}_bindEvents(){document.getElementById("btn-new-game").addEventListener("click",()=>this.cb.onNewGame()),this.btnContinue.addEventListener("click",()=>this.cb.onContinueGame()),document.getElementById("btn-settings-title").addEventListener("click",()=>this.cb.onOpenSettings()),this.btnExitTitle.addEventListener("click",()=>pe.exitApp());const t=(f,p)=>{const g=document.getElementById(f);g&&(g.addEventListener("pointerdown",_=>_.stopPropagation()),g.addEventListener("click",_=>{_.stopPropagation(),p()}))};t("btn-open-book",()=>this.cb.onToggleBook()),t("btn-open-inv",()=>this.cb.onToggleInventory()),t("btn-open-map",()=>this.cb.onToggleMap()),t("btn-open-pause",()=>this.cb.onTogglePause()),t("btn-interact",()=>this.cb.onInteract()),t("btn-drop-log",()=>this.cb.onDropLog()),t("btn-jump",()=>this.cb.onJump()),t("btn-crouch",()=>this.cb.onCrouch()),t("btn-lighter",()=>this.cb.onLighter()),t("btn-sprint",()=>this.cb.onToggleSprint()),t("btn-bp-rotate",()=>this.cb.onBpRotate()),t("btn-bp-confirm",()=>this.cb.onBpConfirm()),t("btn-bp-cancel",()=>this.cb.onBpCancel());const e=document.getElementById("btn-attack");e.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.cb.onAttackDown()});const n=f=>{f.stopPropagation(),this.cb.onAttackUp()};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",n);const i=document.getElementById("btn-block");i.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),this.cb.onBlockChange(!0)});const r=f=>{f.stopPropagation(),this.cb.onBlockChange(!1)};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("pointerleave",r),document.getElementById("btn-resume").addEventListener("click",()=>{this.dlgPause.close(),this.cb.onResume()}),document.getElementById("btn-quick-save").addEventListener("click",()=>{this.cb.onQuickSave()}),document.getElementById("btn-pause-settings").addEventListener("click",()=>{this.cb.onOpenSettings()}),document.getElementById("btn-return-title").addEventListener("click",()=>{this.closeAllDialogs(),this.cb.onReturnTitle()}),this.btnExitPause.addEventListener("click",()=>pe.exitApp());for(const f of this.allDialogs)f.addEventListener("close",()=>{f.returnValue="",!this.isAnyDialogOpen()&&this.titleScreen.hidden&&this.cb.onDialogClosed()});document.querySelectorAll(".book-tab").forEach(f=>{f.addEventListener("click",()=>{this.bookTab=f.dataset.tab,document.querySelectorAll(".book-tab").forEach(p=>p.classList.toggle("active",p===f)),this.renderBookPage()})});const a=document.getElementById("set-quality"),o=document.getElementById("set-sens"),l=document.getElementById("set-invert"),h=document.getElementById("set-volume"),c=document.getElementById("set-touch"),d=document.getElementById("set-fps");document.getElementById("btn-save-settings").addEventListener("click",()=>{this.cb.onSettingsChange({quality:a.value,sensitivity:parseFloat(o.value),invertY:l.checked,volume:parseFloat(h.value),touchMode:c.value,showFps:d.checked}),this.dlgSettings.close()}),document.getElementById("btn-wake-cave").addEventListener("click",()=>{this.dlgDeath.close(),this.cb.onWakeInCave()}),document.getElementById("btn-reload-save").addEventListener("click",()=>{this.dlgDeath.close(),this.cb.onContinueGame()}),document.getElementById("btn-death-title").addEventListener("click",()=>{this.dlgDeath.close(),this.cb.onReturnTitle()})}openBook(){this.renderBookPage(),this.dlgBook.open||this.dlgBook.showModal()}renderBookPage(){const t=document.getElementById("book-grid"),e=Bl.filter(i=>i.cat===this.bookTab),n={log:"Kütük",stick:"Dal",stone:"Taş",leaf:"Yaprak",cloth:"Kumaş",bone:"Kemik",skull:"Kafatası"};t.innerHTML=e.map(i=>{const r=Object.entries(i.req).map(([a,o])=>`${o} ${n[a]||a}`).join(" • ");return`
        <button type="button" class="bp-card" data-bp="${i.id}">
          <span class="bp-icon">${Lm(i.id)}</span>
          <span class="bp-info">
            <strong>${i.name}</strong>
            <small>${r}</small>
            <em>${i.desc}</em>
          </span>
        </button>
      `}).join(""),t.querySelectorAll(".bp-card").forEach(i=>{i.addEventListener("click",()=>{this.dlgBook.close(),this.cb.onSelectBlueprint(i.dataset.bp)})})}openInventory(t,e){this.renderInventory(t,e),this.dlgInv.open||this.dlgInv.showModal()}renderInventory(t,e){const n=document.getElementById("inv-grid"),i=Object.entries(t.items).filter(([,a])=>a>0);n.innerHTML=i.map(([a,o])=>{const l=Re[a];if(!l)return"";const h=t.getEquippedId()===a,c=l.cat==="food"?"Kullan":l.cat==="weapon"?h?"Elde":"Kuşan":a==="flare"?"Yak":"";return`
        <button type="button" class="inv-slot ${h?"equipped":""}" data-item="${a}" title="${l.desc}">
          <span class="inv-ico">${Qo(a)}</span>
          <span class="inv-name">${l.name}</span>
          <span class="inv-qty">×${o}</span>
          ${c?`<span class="inv-tag">${c}</span>`:""}
        </button>
      `}).join(""),n.querySelectorAll(".inv-slot").forEach(a=>{a.addEventListener("click",()=>{this.cb.onInventoryItemClick(a.dataset.item),this.renderInventory(t,e)})});const r=document.getElementById("craft-list");r.innerHTML=Zo.map(a=>{const o=t.canCraft(a),l=Object.entries(a.req).map(([h,c])=>`${Re[h]?.name||h} ${t.getCount(h)}/${c}`).join(", ");return`
        <div class="craft-row ${o?"ready":""}">
          <div>
            <strong>${a.name}</strong>
            <small>${l}</small>
          </div>
          <button type="button" class="btn-craft" data-recipe="${a.id}" ${o?"":"disabled"}>Üret</button>
        </div>
      `}).join(""),r.querySelectorAll(".btn-craft").forEach(a=>{a.addEventListener("click",()=>{const o=Zo.find(l=>l.id===a.dataset.recipe);o&&this.cb.onCraft(o),this.renderInventory(t,e)})}),document.getElementById("inv-armor-readout").textContent=`Zırh: ${Math.round(e.armor)}% • Kütük: ${e.carriedLogs}/2`}openMap(t,e){this.dlgMap.open||this.dlgMap.showModal();const n=document.getElementById("map-canvas"),i=n.getContext("2d"),r=n.width,a=n.height;i.clearRect(0,0,r,a),i.fillStyle="#536f7d",i.fillRect(0,0,r,a);const o=(g,_)=>[r/2+g/(Gs*.92)*r,a/2+_/(Gs*.92)*a];i.fillStyle="#c9b88e",i.beginPath(),i.ellipse(r/2,a/2-4,r*.41,a*.39,0,0,Math.PI*2),i.fill(),i.fillStyle="#6f8756",i.beginPath(),i.ellipse(r/2,a/2-8,r*.35,a*.32,0,0,Math.PI*2),i.fill();const[l,h]=o(se.x,se.z);i.fillStyle="#2d7a8a",i.beginPath(),i.arc(l,h,18,0,Math.PI*2),i.fill(),i.fillStyle="#1b1a14",i.font="bold 11px sans-serif",i.fillText("Gölet",l-14,h+30);const[c,d]=o(Vt.x,Vt.z);i.fillStyle="#b52b22",i.fillRect(c-8,d-3,16,6),i.fillStyle="#1b1a14",i.fillText("Uçak Enkazı",c-30,d+18);const[f,p]=o($e.x,$e.z);i.fillStyle="#1c1816",i.beginPath(),i.arc(f,p,7,0,Math.PI*2),i.fill(),i.fillText("Mağara",f-18,p-12);for(const g of e.structures){if(!g.built)continue;const[_,m]=o(g.x,g.z);i.fillStyle=g.type.includes("fire")||g.type==="standing_torch"?"#eb7f23":"#f5e2aa",i.strokeStyle="#241b12",i.lineWidth=1.5,i.beginPath(),i.arc(_,m,5,0,Math.PI*2),i.fill(),i.stroke()}if(t.isCave)i.fillStyle="#f2efe6",i.font="bold 14px sans-serif",i.fillText("Yeraltı Mağarası İçindesin",r/2-86,a/2);else{const[g,_]=o(t.pos.x,t.pos.z);i.save(),i.translate(g,_),i.rotate(-t.yaw),i.fillStyle="#ffffff",i.strokeStyle="#111",i.lineWidth=2,i.beginPath(),i.moveTo(0,-10),i.lineTo(6,7),i.lineTo(-6,7),i.closePath(),i.fill(),i.stroke(),i.restore()}}openPause(){this.dlgPause.open||this.dlgPause.showModal()}openSettings(t){t&&(document.getElementById("set-quality").value=t.quality,document.getElementById("set-sens").value=t.sensitivity,document.getElementById("set-invert").checked=t.invertY,document.getElementById("set-volume").value=t.volume,document.getElementById("set-touch").value=t.touchMode,document.getElementById("set-fps").checked=t.showFps),this.dlgSettings.open||this.dlgSettings.showModal()}openDeath(t){const e=document.getElementById("death-title"),n=document.getElementById("death-desc"),i=document.getElementById("btn-wake-cave"),r=document.getElementById("btn-reload-save");t?(e.textContent="Bayıldın...",n.textContent="Yamyamlar seni bilinçsiz halde karanlık mağaraya sürükledi.",i.hidden=!1):(e.textContent="Hayatta Kalamadın",n.textContent="Ormanın karanlığı seni yuttu. Tekrar dene veya son kaydını yükle.",i.hidden=!0),r.hidden=!pe.hasSave(),this.dlgDeath.open||this.dlgDeath.showModal()}renderHotbar(t){this.elHotbar.innerHTML=t.hotbar.map((e,n)=>{const i=n===t.activeSlot,r=e?Qo(e):`<span class="hb-num">${n+1}</span>`;return`<button type="button" class="hb-slot ${i?"active":""}" data-slot="${n}" aria-label="Slot ${n+1}">${r}</button>`}).join(""),this.elHotbar.querySelectorAll(".hb-slot").forEach(e=>{e.addEventListener("pointerdown",n=>n.stopPropagation()),e.addEventListener("click",n=>{n.stopPropagation(),this.cb.onHotbarSelect(Number(e.dataset.slot))})})}updateHud({player:t,sky:e,inventory:n,prompt:i,fps:r,showFps:a,objective:o}){this.elDayTime.textContent=`Gün ${e.day} • ${e.getFormattedTime()}${t.isCave?" • Mağara":e.rainIntensity>.35?" • Yağmur":""}`,this.elFps.hidden=!a,a&&(this.elFps.textContent=`${r} FPS`);const l=(-t.yaw*180/Math.PI%360+360)%360,h=["K","KD","D","GD","G","GB","B","KB"];this.elCompass.textContent=h[Math.round(l/45)%8],o&&(this.elObjective.textContent=o),this.elStealthEye.classList.toggle("hidden-low",t.crouching),this.elHealthBar.style.width=`${Math.round(t.health)}%`,this.elArmorBar.style.width=`${Math.round(t.armor)}%`,this.elStaminaBar.style.width=`${Math.round(t.stamina)}%`,this.elEnergyBar.style.width=`${Math.round(t.energy)}%`,this.elHungerFill.style.setProperty("--val",`${Math.round(t.hunger)}%`),this.elThirstFill.style.setProperty("--val",`${Math.round(t.thirst)}%`),this.elColdFill.style.setProperty("--val",`${Math.round(t.cold)}%`),this.elSanityFill.style.setProperty("--val",`${Math.round(t.sanity)}%`),this.elLogCount.textContent=t.carriedLogs>0?`${t.carriedLogs}/2`:"",this.elBtnDropLog.hidden=t.carriedLogs===0,this.elVignetteDmg.style.opacity=String(Math.max(t.damageFlash,t.health<30?.25+Math.sin(performance.now()*.008)*.14:0)),this.elVignetteCold.style.opacity=String(t.cold>55?(t.cold-55)/45*.65:0),i?(this.elPromptWrap.hidden=!1,this.elPromptText.textContent=i,this.elBtnInteract.classList.add("ready")):(this.elPromptWrap.hidden=!0,this.elBtnInteract.classList.remove("ready"))}}class Dm{constructor(){this.canvas=document.getElementById("game-canvas"),this.settings=pe.loadSettings(),this.renderer=new fm(this.canvas,this.settings.quality),this.textures=new pm,this.audio=new mm,this.audio.setVolume(this.settings.volume),this.mode="title",this.titleOrbitAngle=.45,this.lastTime=performance.now(),this.fpsAccum=0,this.fpsFrames=0,this.currentFps=60,this.activeInteract=null,this.objectiveText="Uçak enkazındaki bavulları kır, ağaç kes ve ateş yak.",this.appBackgroundPaused=!1,this.input=new gm({lookSensitivity:this.settings.sensitivity,invertY:this.settings.invertY,onAction:(t,e)=>this._handleAction(t,e)}),this.ui=new Im({onNewGame:()=>this.startNewGame(),onContinueGame:()=>this.continueSavedGame(),onReturnTitle:()=>this.returnToTitle(),onResume:()=>this._resumePlay(),onQuickSave:()=>this.saveCurrentGame("Oyun kaydedildi!"),onDialogClosed:()=>this._resumePlay(),onToggleBook:()=>this._toggleDialog("book"),onToggleInventory:()=>this._toggleDialog("inventory"),onToggleMap:()=>this._toggleDialog("map"),onTogglePause:()=>this._toggleDialog("pause"),onInteract:()=>this.performInteract(),onDropLog:()=>this.dropCarriedLog(),onJump:()=>{this.mode==="playing"&&this.player.jump()},onCrouch:()=>{this.mode==="playing"&&(this.player.crouching=!this.player.crouching)},onLighter:()=>this.toggleLighter(),onToggleSprint:()=>{this.input.sprintToggle=!this.input.sprintToggle,this.ui.showToast(this.input.sprintToggle?"Sürekli koşu açık":"Koşu normal",1200)},onAttackDown:()=>{this.audio.unlock(),this.input.attackHeld=!0,this.performAttack()},onAttackUp:()=>{this.input.attackHeld=!1},onBlockChange:t=>{this.input.blockHeld=t},onHotbarSelect:t=>this._selectHotbar(t),onSelectBlueprint:t=>this._startBlueprint(t),onBpRotate:()=>{this.buildings&&this.buildings.rotatePlacement()},onBpConfirm:()=>this._confirmBlueprint(),onBpCancel:()=>this._cancelBlueprint(),onInventoryItemClick:t=>this._useInventoryItem(t),onCraft:t=>this._craftRecipe(t),onSettingsChange:t=>this._applySettings(t),onOpenSettings:()=>this.ui.openSettings(this.settings),onWakeInCave:()=>this._wakeUpInCave()}),this.input.attachTouchZones(document.getElementById("joystick-zone"),document.getElementById("look-zone"),document.getElementById("floating-joystick"),document.getElementById("joystick-thumb")),this.ui.applyTouchVisibility(this.settings.touchMode),this._bindAndroidHooks(),this._initWorld(null),this._exposeDebugHooks(),document.getElementById("look-zone").addEventListener("dblclick",()=>{if(this.mode==="playing"&&!this.input.isTouchActive&&this.canvas.requestPointerLock)try{this.canvas.requestPointerLock()}catch{}}),requestAnimationFrame(t=>this._loop(t))}_bindAndroidHooks(){window.onAndroidBack=()=>{if(this.ui.isAnyDialogOpen()){this.ui.closeAllDialogs(),this.mode==="paused"&&this._resumePlay();return}if(this.buildings&&this.buildings.placingType){this._cancelBlueprint();return}this.mode==="playing"&&this._toggleDialog("pause")},window.onAndroidLifecycle=t=>{t==="pause"?(this.appBackgroundPaused=!0,this.audio.setPaused(!0),this.mode==="playing"&&this.saveCurrentGame()):t==="resume"&&(this.appBackgroundPaused=!1,this.audio.setPaused(!1),this.lastTime=performance.now())}}_disposeWorld(){for(;this.renderer.scene.children.length>0;)this.renderer.scene.remove(this.renderer.scene.children[0]);for(;this.renderer.viewModelScene.children.length>0;)this.renderer.viewModelScene.remove(this.renderer.viewModelScene.children[0]);this.renderer.viewModelScene.add(this.renderer.vmAmbient),this.renderer.viewModelScene.add(this.renderer.vmDir)}_initWorld(t){this._disposeWorld(),this.terrain=new vm(this.renderer.scene,this.textures),this.sky=new xm(this.renderer.scene,this.renderer),this.water=new Mm(this.renderer.scene,this.textures),this.particles=new wm(this.renderer.scene),this.crashSite=new ym(this.renderer.scene,this.terrain,this.textures,t?.smashedSuitcases||[]),this.forest=new bm(this.renderer.scene,this.terrain,this.textures,this.renderer.preset.grassCount,{choppedTrees:t?.choppedTrees||[],cavePickups:t?.cavePickups||[]}),this.buildings=new Cm(this.renderer.scene,this.terrain,this.textures,t?.buildings||[]),this.cannibals=new Rm(this.renderer.scene,this.terrain,this.textures),this.wildlife=new Pm(this.renderer.scene,this.terrain),this.inventory=new Em,this.player=new Tm(this.renderer.camera,this.terrain),this.viewModel=new Am(this.renderer.viewModelScene,this.renderer.scene,this.textures),t&&(this.inventory.deserialize(t.inventory),this.player.deserialize(t.player),this.sky.day=t.day??1,this.sky.timeOfDay=t.timeOfDay??8.5,this.sky.weather=t.weather??"CLEAR",this.crashSite.manifestFound=!!t.manifestFound),this.viewModel.equip(this.inventory.getEquippedId()),this.ui.renderHotbar(this.inventory),this._updateObjective()}startNewGame(){this.audio.unlock(),this.audio.playUiClick(),this._initWorld(null),this.mode="playing",this.input.setPaused(!1),this.ui.closeAllDialogs(),this.ui.setTitleVisible(!1),this.ui.showToast("Uçak enkazından kurtuldun! Bavulları kır ve ateş yak.",3800)}continueSavedGame(){this.audio.unlock();const t=pe.load();if(!t){this.startNewGame();return}this._initWorld(t),this.mode="playing",this.input.setPaused(!1),this.ui.closeAllDialogs(),this.ui.setTitleVisible(!1),this.ui.showToast(`Gün ${this.sky.day} - ${this.sky.getFormattedTime()} yüklendi.`,2800)}returnToTitle(){this.mode="title",this.input.setPaused(!0),this.ui.closeAllDialogs(),this.ui.refreshContinueButton(),this.ui.setTitleVisible(!0),document.pointerLockElement&&document.exitPointerLock()}saveCurrentGame(t=null){const e={version:1,day:this.sky.day,timeOfDay:this.sky.timeOfDay,weather:this.sky.weather,player:this.player.serialize(),inventory:this.inventory.serialize(),smashedSuitcases:Array.from(this.crashSite.smashedIds),choppedTrees:Array.from(this.forest.choppedTreeIds),cavePickups:Array.from(this.forest.collectedCaveItems),manifestFound:this.crashSite.manifestFound,buildings:this.buildings.serialize()},n=pe.save(e);this.ui.refreshContinueButton(),t&&this.ui.showToast(n?t:"Kayıt başarısız",2200)}_resumePlay(){this.mode==="title"||this.mode==="dead"||(this.mode="playing",this.input.setPaused(!1),this.lastTime=performance.now())}_toggleDialog(t){if(this.mode==="title"||this.mode==="dead")return;this.audio.unlock();const n={book:this.ui.dlgBook,inventory:this.ui.dlgInv,map:this.ui.dlgMap,pause:this.ui.dlgPause}[t];if(n&&n.open){n.close(),this._resumePlay();return}this.ui.closeAllDialogs(),this.mode="paused",this.input.setPaused(!0),document.pointerLockElement&&document.exitPointerLock(),t==="book"?(this.audio.playBookPage(),this.ui.openBook()):t==="inventory"?this.ui.openInventory(this.inventory,this.player):t==="map"?this.ui.openMap(this.player,this.buildings):t==="pause"&&this.ui.openPause()}_handleAction(t,e){t==="pause"?this.ui.isAnyDialogOpen()?(this.ui.closeAllDialogs(),this._resumePlay()):this.buildings?.placingType?this._cancelBlueprint():this._toggleDialog("pause"):t==="book"?this._toggleDialog("book"):t==="inventory"?this._toggleDialog("inventory"):t==="map"?this._toggleDialog("map"):t==="jump"?this.player.jump():t==="crouch"?this.player.crouching=!this.player.crouching:t==="lighter"?this.toggleLighter():t==="interact"?this.performInteract():t==="dropLog"?this.dropCarriedLog():t==="bpRotate"?this.buildings.rotatePlacement():t==="bpConfirm"?this._confirmBlueprint():t==="hotbar"?this._selectHotbar(e):t==="attack"&&this.performAttack()}_selectHotbar(t){if(t<0||t>3)return;const e=this.inventory.hotbar[t];e&&(this.inventory.activeSlot=t,this.viewModel.equip(e),this.ui.renderHotbar(this.inventory),this.audio.playUiClick())}toggleLighter(){this.audio.unlock(),this.player.isLighterOn=!this.player.isLighterOn,this.audio.playLighterFlick(),pe.vibrate(18,90)}dropCarriedLog(){if(this.player.carriedLogs<=0)return;this.player.carriedLogs-=1;const t=this.player.getHorizontalForward();this.forest.spawnDroppedLog(this.player.pos.x+t.x*1.4,this.player.pos.z+t.z*1.4),this.ui.showToast("Kütük bırakıldı",1200)}_startBlueprint(t){if(this.player.isCave){this.ui.showToast("Mağara içinde inşa yapılamaz!",2200);return}this.buildings.startPlacement(t),this.ui.elBpBar.hidden=!1,this._resumePlay(),this.ui.showToast(`${Ln[t].name}: Döndür ve Yerleştir`,2200)}_confirmBlueprint(){this.buildings.confirmPlacement(this.audio)?(this.ui.elBpBar.hidden=!0,pe.vibrate(35,160),this.ui.showToast("Taslak yerleştirildi! Malzeme ekleyerek tamamla.",2600)):this.ui.showToast("Buraya inşa edilemez (su veya dik yamaç)",2e3)}_cancelBlueprint(){this.buildings.cancelPlacement(),this.ui.elBpBar.hidden=!0}_useInventoryItem(t){const e=Re[t];if(e)if(e.cat==="food"){const n=this.inventory.consume(t,this.player);n&&(this.audio[t==="soda"?"playDrink":"playEat"](),this.ui.showToast(`${n} kullanıldı`,1600))}else e.cat==="weapon"?(this.inventory.assignToHotbar(t),this.viewModel.equip(t),this.ui.renderHotbar(this.inventory),this.ui.showToast(`${e.name} kuşanıldı`,1500)):t==="flare"&&this.inventory.remove("flare",1)&&(this.player.flareTimer=45,this.audio.playLighterFlick(),this.ui.showToast("İşaret fişeği yakıldı (45 sn)",2e3))}_craftRecipe(t){const e=this.inventory.craft(t,this.player);this.ui.showToast(e.msg,2200),e.ok&&(this.audio.playCraft(),pe.vibrate(40,170),this.viewModel.equip(this.inventory.getEquippedId()),this.ui.renderHotbar(this.inventory))}_applySettings(t){this.settings={...this.settings,...t},pe.saveSettings(this.settings),this.renderer.setQuality(this.settings.quality),this.input.lookSensitivity=this.settings.sensitivity,this.input.invertY=this.settings.invertY,this.audio.setVolume(this.settings.volume),this.ui.applyTouchVisibility(this.settings.touchMode),this.ui.showToast("Ayarlar kaydedildi",1500)}performAttack(){if(this.mode!=="playing")return;if(this.buildings.placingType){this._confirmBlueprint();return}const t=this.inventory.getEquippedDef();if(this.inventory.getEquippedId(),this.player.stamina<(t.stamina||8)*.4)return;if(t.ranged==="arrow"){if(this.inventory.remove("arrow",1)){const n=this.player.getForwardVector(),i=this.renderer.camera.position.clone().addScaledVector(n,.7);this.viewModel.spawnArrow(i,n),this.audio.playBowShoot(),this.viewModel.triggerSwing(t.cooldown),this.player.stamina=Math.max(0,this.player.stamina-8)}else this.ui.showToast("Ok kalmadı! Çantada 1 Dal + 5 Tüy ile üret.",2e3);return}if(t.ranged==="molotov"){if(this.inventory.remove("molotov",1)){const n=this.player.getForwardVector(),i=this.renderer.camera.position.clone().addScaledVector(n,.7);this.viewModel.spawnMolotov(i,n),this.audio.playSwing(),this.viewModel.triggerSwing(.45),this.viewModel.equip(this.inventory.getEquippedId()),this.ui.renderHotbar(this.inventory)}return}this.viewModel.triggerSwing(t.cooldown||.48)&&(this.audio.playSwing(),this.player.stamina=Math.max(0,this.player.stamina-(t.stamina||8)))}_onSwingImpact(){const t=this.inventory.getEquippedDef(),e=this.player.getHorizontalForward(),n=this.player.pos.x+e.x*1.9,i=this.player.pos.z+e.z*1.9,r=new L(n,this.player.pos.y+1.15,i);for(const a of this.cannibals.enemies)if(!(a.dead||a.isCave!==this.player.isCave)&&Math.hypot(a.x-n,a.z-i)<(t.range||2.8)*.78){this.cannibals.damageEnemy(a,t.damage||22,!!t.ignites,this.particles,this.audio),this.player.addShake(.16),pe.vibrate(45,200);return}if(!this.player.isCave&&this.wildlife.hitNear(r,t.damage||22,this.particles,this.audio)){pe.vibrate(30,150);return}if(!this.player.isCave){const a=this.crashSite.getNearbySuitcase({x:n,z:i},2.2);if(a){const o=this.crashSite.smashSuitcase(a,this.particles,this.audio);o&&(o.forEach(l=>this.inventory.add(l.id,l.qty)),this.ui.showToast(`Bavul: ${o.map(l=>`+${l.qty} ${Re[l.id].name}`).join(", ")}`,2400),pe.vibrate(40,180),this._updateObjective());return}}if(!this.player.isCave&&(t.chopPower||0)>0){const o=this.forest.getNearbyTrees(n,i,2.2).find(l=>!l.chopped);if(o){const l=this.forest.hitTree(o,t.chopPower,this.player.pos,this.particles,this.audio);this.player.addShake(l?.34:.14),pe.vibrate(l?90:35,l?230:160),l&&this.ui.showToast("Ağaç devrildi! Kütükleri topla.",2200);return}}if(!this.player.isCave){for(const a of this.forest.bushes)if(!(a.cooldown>0)&&Math.hypot(a.x-n,a.z-i)<1.8){a.cooldown=35,this.inventory.add("leaf",2),this.inventory.add("stick",1),a.hasBerries&&this.inventory.add("berries",2),this.particles.emit(a.x,a.y+.5,a.z,8,{color:3894829,speed:2.2,upSpeed:2,size:.08}),this.audio.playChop(),this.ui.showToast(a.hasBerries?"+2 Yaprak, +1 Dal, +2 Yaban Mersini":"+2 Yaprak, +1 Dal",1800);return}}}_computeBestInteract(){const t=this.player.pos;if(this.player.isCave){if(Math.hypot(t.x-this.forest.caveExitWorld.x,t.z-this.forest.caveExitWorld.z)<2.8)return{label:"Yüzeye Çık",run:()=>this._enterSurface()};for(const o of this.forest.cavePickups)if(!o.collected&&Math.hypot(t.x-o.x,t.z-o.z)<2.5)return{label:`Al: ${o.label}`,run:()=>{o.collected=!0,this.forest.collectedCaveItems.add(o.id),o.mesh.visible=!1,o.id==="cave_crate_1"?(this.inventory.add("meds",2),this.inventory.add("cloth",2)):o.id==="cave_crate_2"?(this.inventory.add("flare",2),this.inventory.add("booze",2)):(this.inventory.add(o.itemId,1),this.inventory.assignToHotbar(o.itemId),this.viewModel.equip(o.itemId),this.ui.renderHotbar(this.inventory)),this.audio.playCraft(),this.ui.showToast(`${o.label} alındı!`,2400)}};const a=this.cannibals.getNearbyCorpse(t,2.5);return a?this._makeCannibalLootInteract(a):null}if(Math.hypot(t.x-this.forest.caveEntranceWorld.x,t.z-this.forest.caveEntranceWorld.z)<3)return{label:"Mağaraya Gir",run:()=>this._enterCave()};if(!this.crashSite.manifestFound&&Math.hypot(t.x-this.crashSite.manifestPos.x,t.z-this.crashSite.manifestPos.z)<2.4)return{label:"Yolcu Listesini Oku",run:()=>{this.crashSite.manifestFound=!0,this.crashSite.manifestMesh.visible=!1,this.ui.showToast("Yolcu Listesi: Kuzey mağarasında gizemli izler var!",4e3),this._updateObjective()}};const e=this.buildings.getNearestStructure(t,3.1);if(e){if(!e.built){const a=this.buildings.getMissingInfo(e),o={log:"Kütük",stick:"Dal",stone:"Taş",leaf:"Yaprak",cloth:"Kumaş",bone:"Kemik",skull:"Kafatası"};return{label:`İnşa Et: ${a.map(h=>`${o[h.key]||h.key} ${h.cur}/${h.need}`).join(" ")}`,run:()=>{const h=this.buildings.addMaterialToStructure(e,this.player,this.inventory,this.audio);this.ui.showToast(h.msg,2e3),this._updateObjective()}}}if(["basic_fire","fire_pit","standing_torch","skull_effigy"].includes(e.type)){if(!e.lit)return{label:`${Ln[e.type].name} Yak`,run:()=>{e.lit=!0,e.fuel=e.type==="fire_pit"?720:e.type==="basic_fire"?300:480,this.audio.playLighterFlick(),this.ui.showToast(`${Ln[e.type].name} yakıldı!`,1800)}};if(e.meatCooked>0)return{label:`Pişmiş Et Al (×${e.meatCooked})`,run:()=>{this.inventory.add("cooked_meat",e.meatCooked),e.meatCooked=0,this.ui.showToast("Pişmiş et çantaya eklendi!",1800)}};if(["basic_fire","fire_pit"].includes(e.type)&&this.inventory.getCount("raw_meat")>0&&e.meatCooking<3)return{label:"Çiğ Et Pişir",run:()=>{this.inventory.remove("raw_meat",1)&&(e.meatCooking+=1,e.meatTimer=8,this.audio.playCookSizzle(),this.ui.showToast("Et pişiyor (8 sn)...",1800))}}}if(e.type==="drying_rack"){if(e.meatCooked>0)return{label:`Kuru Et Al (×${e.meatCooked})`,run:()=>{this.inventory.add("cooked_meat",e.meatCooked),e.meatCooked=0,this.ui.showToast("Kuru et alındı!",1800)}};if(this.inventory.getCount("raw_meat")>0)return{label:"Et As (Kurut)",run:()=>{this.inventory.remove("raw_meat",1)&&(e.meatCooking+=1,e.meatTimer=14,this.ui.showToast("Et askıya asıldı",1600))}}}if(e.type==="water_collector"&&e.water>=20)return{label:"Temiz Su İç",run:()=>{e.water=Math.max(0,e.water-40),this.player.thirst=Math.min(100,this.player.thirst+50),this.audio.playDrink(),this.ui.showToast("Temiz yağmur suyu içildi",1600)}};if(e.type==="leaf_shelter"||e.type==="log_cabin")return{label:"Kaydet & Uyu (Sabaha)",run:()=>{this.sky.advanceToMorning(),this.player.energy=100,this.player.stamina=100,this.player.sanity=Math.min(100,this.player.sanity+25),this.saveCurrentGame(`Gün ${this.sky.day} sabahı uyandın • Kaydedildi!`)}}}if(this.player.carriedLogs<2)for(let a=0;a<this.forest.droppedLogs.length;a++){const o=this.forest.droppedLogs[a];if(Math.hypot(t.x-o.x,t.z-o.z)<2.6)return{label:`Kütük Al (${this.player.carriedLogs+1}/2)`,run:()=>{this.player.carriedLogs+=1,this.renderer.scene.remove(o.mesh),this.forest.droppedLogs.splice(a,1),this.audio.playBuildPlace()}}}const n=this.cannibals.getNearbyCorpse(t,2.5);if(n)return this._makeCannibalLootInteract(n);const i=this.wildlife.getNearbyCorpse(t,2.5);if(i)return{label:"Avı Topla",run:()=>{const a=this.wildlife.loot(i);a&&(this.inventory.add(a.id,a.qty),this.ui.showToast(`+${a.qty} ${Re[a.id].name}`,1800))}};const r=this.crashSite.getNearbySuitcase(t,2.4);if(r)return{label:"Bavulu Kır",run:()=>{const a=this.crashSite.smashSuitcase(r,this.particles,this.audio);a&&(a.forEach(o=>this.inventory.add(o.id,o.qty)),this.ui.showToast(`Bavul: ${a.map(o=>`+${o.qty} ${Re[o.id].name}`).join(", ")}`,2400))}};for(const a of this.forest.groundItems)if(!a.collected&&Math.hypot(t.x-a.x,t.z-a.z)<2.2)return{label:`Al: ${Re[a.itemId]?.name||a.itemId}`,run:()=>{a.collected=!0,a.mesh.visible=!1,this.inventory.add(a.itemId,a.qty),this.audio.playUiClick(),this.ui.showToast(`+${a.qty} ${Re[a.itemId]?.name}`,1200)}};return Math.hypot(t.x-se.x,t.z-se.z)<se.radius+1.8?{label:"Göletten Su İç",run:()=>{this.player.thirst=Math.min(100,this.player.thirst+38),this.audio.playDrink(),this.ui.showToast("Su içildi (+38 Susuzluk)",1600)}}:null}_makeCannibalLootInteract(t){return{label:"Yamyam Eşyasını Al",run:()=>{const e=this.cannibals.lootDeadEnemy(t);e&&(e.forEach(n=>this.inventory.add(n.id,n.qty)),this.ui.showToast(e.map(n=>`+${n.qty} ${Re[n.id].name}`).join(", "),2e3))}}}performInteract(){this.mode==="playing"&&this.activeInteract&&(this.activeInteract.run(),this.activeInteract=this._computeBestInteract())}_enterCave(){this.ui.fadeCaveTransition(()=>{this.player.isCave=!0,this.player.pos.set(ve.x,this.terrain.getCaveHeightAt(ve.x,ve.z+10),ve.z+10),this.player.yaw=0,this.player.isLighterOn=!0,this.ui.showToast("Karanlık Mağara • Çakmağın yakıldı. Modern Balta ve Katana burada!",3500),this._updateObjective()})}_enterSurface(){this.ui.fadeCaveTransition(()=>{this.player.isCave=!1;const t=$e.x,e=$e.z+5.2;this.player.pos.set(t,this.terrain.getHeightAt(t,e),e),this.player.yaw=Math.PI,this.ui.showToast("Yüzeye çıktın!",2e3),this._updateObjective()})}_wakeUpInCave(){this.player.draggedToCaveOnce=!0,this.player.isDead=!1,this.player.health=38,this.player.hunger=Math.max(40,this.player.hunger),this.player.thirst=Math.max(40,this.player.thirst),this.player.isCave=!0,this.player.pos.set(ve.x,0,ve.z+8.5),this.player.isLighterOn=!0,this.mode="playing",this.input.setPaused(!1),this.ui.showToast("Mağarada uyandın! Çıkış halatını veya Modern Baltayı bul.",3800)}_updateObjective(){this.player.isCave?this.objectiveText="Mağarayı keşfet: Modern Balta & Katana bul, halattan çık.":this.crashSite.smashedIds.size<2?this.objectiveText="Uçak enkazındaki bavulları kır (vur veya Etkileşim).":this.buildings.structures.some(t=>t.built&&t.type.includes("fire"))?this.buildings.structures.some(t=>t.built&&(t.type==="leaf_shelter"||t.type==="log_cabin"))?this.objectiveText="Kuzey sırtındaki Mağarayı bul ve hayatta kal.":this.objectiveText="Ağaç keserek Barınak veya Ahşap Kulübe inşa et.":this.objectiveText="Rehberden Basit Ateş kur, dal ve yaprak toplayıp yak."}_exposeDebugHooks(){window.__ormanDebug={getState:()=>({mode:this.mode,player:{...this.player.pos,yaw:this.player.yaw,isCave:this.player.isCave,health:this.player.health},day:this.sky.day,timeOfDay:this.sky.timeOfDay,trees:this.forest.trees.length,chopped:this.forest.choppedTreeIds.size,suitcases:this.crashSite.suitcases.length,smashed:this.crashSite.smashedIds.size,cannibals:this.cannibals.enemies.length,inventory:this.inventory.items}),setTime:t=>{this.sky.timeOfDay=t},setLighter:t=>{this.player.isLighterOn=!!t},spawnCannibalFront:()=>{const t=this.player.getHorizontalForward(),e=this.player.pos.x+t.x*7.5,n=this.player.pos.z+t.z*7.5;this.cannibals._spawnEnemy("warrior",e,n,this.player.isCave)},placeBlueprintFront:(t="basic_fire")=>{this._startBlueprint(t)},enterCaveInstant:()=>{this.player.isCave=!0,this.player.pos.set(ve.x,0,ve.z-5.5),this.player.yaw=0,this.player.isLighterOn=!0},setPose:(t,e,n,i=-.05)=>{this.player.isCave=!1,this.player.pos.set(t,this.terrain.getHeightAt(t,e),e),this.player.yaw=n,this.player.pitch=i},openBook:()=>this._toggleDialog("book"),openInventory:()=>this._toggleDialog("inventory"),openMap:()=>this._toggleDialog("map"),chopTreeDemo:()=>{const t=this.forest.trees.find(e=>!e.chopped&&Math.hypot(e.x-this.player.pos.x,e.z-this.player.pos.z)<25);t&&(this.player.pos.set(t.x-1.8,this.terrain.getHeightAt(t.x-1.8,t.z),t.z),this.player.yaw=-Math.PI/2,this.forest.hitTree(t,2,this.player.pos,this.particles,this.audio))},giveLogs:(t=2)=>{this.player.carriedLogs=Math.min(2,t)},buildCampfireDemo:()=>{const t=this.player.getHorizontalForward(),e=this.player.pos.x+t.x*4.5,n=this.player.pos.z+t.z*4.5;this.buildings._createStructureInstance({id:"demo_fire",type:"fire_pit",x:e,y:this.terrain.getHeightAt(e,n),z:n,rotY:0,added:{stick:3,stone:6,leaf:5},built:!0,lit:!0,fuel:500,meatCooking:0,meatTimer:0,meatCooked:0})}}}_loop(t){if(requestAnimationFrame(n=>this._loop(n)),this.appBackgroundPaused)return;const e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));if(this.lastTime=t,this.fpsAccum+=e,this.fpsFrames+=1,this.fpsAccum>=.5&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.mode==="title"){this.titleOrbitAngle+=e*.14;const n=Vt.x+Math.sin(this.titleOrbitAngle)*19.5,i=Vt.z+Math.cos(this.titleOrbitAngle)*19.5,r=this.terrain.getHeightAt(n,i)+6.5;this.renderer.camera.position.set(n,r,i),this.renderer.camera.lookAt(Vt.x,this.terrain.getHeightAt(Vt.x,Vt.z)+1.4,Vt.z),this.sky.update(e*.2,this.renderer.camera.position,!1,null),this.water.update(e),this.crashSite.update(e,this.particles,!1),this.particles.update(e),this.renderer.render(!1);return}if(this.mode==="playing"){const n=this.input.sampleMovement(),i={forest:this.forest,crashSite:this.crashSite,buildings:this.buildings,sky:this.sky};this.player.update(e,n,i,this.audio),this.input.attackHeld&&!this.viewModel.swinging&&this.performAttack(),this.viewModel.update(e,this.player,this.input.blockHeld,()=>this._onSwingImpact()),this.viewModel.updateProjectiles(e,this.terrain,this.cannibals,this.wildlife,this.particles,this.audio),this.sky.update(e,this.player.pos,this.player.isCave,this.audio),this.water.update(e),this.crashSite.update(e,this.particles,this.player.isCave),this.forest.update(e,r=>{this.player.addShake(.32),pe.vibrate(70,210)}),this.buildings.update(e,this.player,this.particles,this.sky.rainIntensity),this.wildlife.update(e,this.player),this.cannibals.update(e,this.player,this.sky,this.buildings,this.particles,this.audio,r=>{const a=this.player.applyDamage(r,this.input.blockHeld);return this.input.blockHeld?(this.audio.playBlock(),pe.vibrate(30,120)):(this.audio.playPlayerHurt(),pe.vibrate(110,240)),this.player.isDead&&(this.mode="dead",this.input.setPaused(!0),this.ui.openDeath(!this.player.isCave&&!this.player.draggedToCaveOnce)),a}),this.particles.update(e),this.audio.updateAmbience(e,{isCave:this.player.isCave,isNight:this.sky.isNight,rainIntensity:this.sky.rainIntensity}),this.activeInteract=this._computeBestInteract(),this.ui.updateHud({player:this.player,sky:this.sky,inventory:this.inventory,prompt:this.activeInteract?this.activeInteract.label:null,fps:this.currentFps,showFps:this.settings.showFps,objective:this.objectiveText})}this.renderer.render(!0)}}window.addEventListener("DOMContentLoaded",()=>{new Dm});
