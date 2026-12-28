(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xo="170",Oh=0,il=1,zh=2,Fc=1,Bc=2,Gn=3,An=0,Ie=1,Re=2,Yn=0,Wi=1,Ea=2,sl=3,rl=4,Hh=5,Mi=100,Gh=101,Vh=102,Wh=103,Xh=104,qh=200,Yh=201,Kh=202,$h=203,Aa=204,Ca=205,jh=206,Zh=207,Jh=208,Qh=209,tu=210,eu=211,nu=212,iu=213,su=214,Ra=0,Pa=1,La=2,Ki=3,Ia=4,Da=5,Na=6,Ua=7,Oc=0,ru=1,au=2,li=0,zc=1,Hc=2,Gc=3,yo=4,ou=5,Vc=6,Wc=7,al="attached",lu="detached",Xc=300,$i=301,ji=302,ka=303,Fa=304,Dr=306,Ke=1e3,on=1001,Cr=1002,We=1003,qc=1004,Ms=1005,Pe=1006,Mr=1007,Tn=1008,jn=1009,Yc=1010,Kc=1011,Ps=1012,Mo=1013,Si=1014,$e=1015,Qe=1016,bo=1017,So=1018,Zi=1020,$c=35902,jc=1021,Zc=1022,ln=1023,Jc=1024,Qc=1025,Xi=1026,Ji=1027,wo=1028,To=1029,th=1030,Eo=1031,Ao=1033,br=33776,Sr=33777,wr=33778,Tr=33779,Ba=35840,Oa=35841,za=35842,Ha=35843,Ga=36196,Va=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Ka=37811,$a=37812,ja=37813,Za=37814,Ja=37815,Qa=37816,to=37817,eo=37818,no=37819,io=37820,so=37821,Er=36492,ro=36494,ao=36495,eh=36283,oo=36284,lo=36285,co=36286,Ls=2300,Is=2301,Or=2302,ol=2400,ll=2401,cl=2402,cu=2500,hu=0,nh=1,ho=2,uu=3200,du=3201,ih=0,fu=1,Wn="",xe="srgb",Be="srgb-linear",Nr="linear",ne="srgb",Ai=7680,hl=519,pu=512,mu=513,gu=514,sh=515,_u=516,vu=517,xu=518,yu=519,uo=35044,Mu=35048,ul="300 es",qn=2e3,Rr=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dl=1234567;const ws=Math.PI/180,Qi=180/Math.PI;function xn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[r&255]+Ne[r>>8&255]+Ne[r>>16&255]+Ne[r>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function ye(r,t,e){return Math.max(t,Math.min(e,r))}function Co(r,t){return(r%t+t)%t}function bu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Su(r,t,e){return r!==t?(e-r)/(t-r):0}function Ts(r,t,e){return(1-e)*r+e*t}function wu(r,t,e,n){return Ts(r,t,1-Math.exp(-e*n))}function Tu(r,t=1){return t-Math.abs(Co(r,t*2)-t)}function Eu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Au(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Cu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Ru(r,t){return r+Math.random()*(t-r)}function Pu(r){return r*(.5-Math.random())}function Lu(r){r!==void 0&&(dl=r);let t=dl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Iu(r){return r*ws}function Du(r){return r*Qi}function Nu(r){return(r&r-1)===0&&r!==0}function Uu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ku(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Fu(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),d=a((t-n)/2),f=s((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ie(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const vn={DEG2RAD:ws,RAD2DEG:Qi,generateUUID:xn,clamp:ye,euclideanModulo:Co,mapLinear:bu,inverseLerp:Su,lerp:Ts,damp:wu,pingpong:Tu,smoothstep:Eu,smootherstep:Au,randInt:Cu,randFloat:Ru,randFloatSpread:Pu,seededRandom:Lu,degToRad:Iu,radToDeg:Du,isPowerOfTwo:Nu,ceilPowerOfTwo:Uu,floorPowerOfTwo:ku,setQuaternionFromProperEuler:Fu,normalize:ie,denormalize:gn};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,s,a,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],x=i[1],M=i[4],v=i[7],C=i[2],E=i[5],A=i[8];return s[0]=a*_+o*x+l*C,s[3]=a*m+o*M+l*E,s[6]=a*p+o*v+l*A,s[1]=c*_+h*x+u*C,s[4]=c*m+h*M+u*E,s[7]=c*p+h*v+u*A,s[2]=d*_+f*x+g*C,s[5]=d*m+f*M+g*E,s[8]=d*p+f*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zr.makeScale(t,e)),this}rotate(t){return this.premultiply(zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new Ft;function rh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ds(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Bu(){const r=Ds("canvas");return r.style.display="block",r}const fl={};function bs(r){r in fl||(fl[r]=!0,console.warn(r))}function Ou(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function zu(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hu(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Vt={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wn?Nr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const pl=[.64,.33,.3,.6,.15,.06],ml=[.2126,.7152,.0722],gl=[.3127,.329],_l=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Vt.define({[Be]:{primaries:pl,whitePoint:gl,transfer:Nr,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:ml,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:pl,whitePoint:gl,transfer:ne,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:ml,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}});let Ci;class Gu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=Ds("canvas")),Ci.width=t.width,Ci.height=t.height;const n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ds("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Kn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vu=0;class ah{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Hr(i[a].image)):s.push(Hr(i[a]))}else s=Hr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Hr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Gu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wu=0;class we extends as{constructor(t=we.DEFAULT_IMAGE,e=we.DEFAULT_MAPPING,n=on,i=on,s=Pe,a=Tn,o=ln,l=jn,c=we.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=xn(),this.name="",this.source=new ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ke:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case Cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ke:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case Cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=Xc;we.DEFAULT_ANISOTROPY=1;class Jt{constructor(t=0,e=0,n=0,i=1){Jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,C=(p+1)/2,E=(h+d)/4,A=(u+_)/4,T=(g+m)/4;return M>v&&M>C?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=E/n,s=A/n):v>C?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=T/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=A/s,i=T/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xu extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new we(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ah(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends Xu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class oh extends we{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qu extends we{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),E=Math.atan2(C,p*x);m=Math.sin(m*E)/C,o=Math.sin(o*E)/C}const v=o*x;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gr.copy(this).projectOnVector(t),this.sub(Gr)}reflect(t){return this.sub(Gr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gr=new P,xl=new Mn;class Rn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),Gs.subVectors(this.max,ds),Ri.subVectors(t.a,ds),Pi.subVectors(t.b,ds),Li.subVectors(t.c,ds),Qn.subVectors(Pi,Ri),ti.subVectors(Li,Pi),ui.subVectors(Ri,Li);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-ui.z,ui.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,ui.z,0,-ui.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-ui.y,ui.x,0];return!Vr(e,Ri,Pi,Li,Gs)||(e=[1,0,0,0,1,0,0,0,1],!Vr(e,Ri,Pi,Li,Gs))?!1:(Vs.crossVectors(Qn,ti),e=[Vs.x,Vs.y,Vs.z],Vr(e,Ri,Pi,Li,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new P,new P,new P,new P,new P,new P,new P,new P],dn=new P,Hs=new Rn,Ri=new P,Pi=new P,Li=new P,Qn=new P,ti=new P,ui=new P,ds=new P,Gs=new P,Vs=new P,di=new P;function Vr(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){di.fromArray(r,s);const o=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yu=new Rn,fs=new P,Wr=new P;class Pn{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Yu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Wr)),this.expandByPoint(fs.copy(t.center).sub(Wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new P,Xr=new P,Ws=new P,ei=new P,qr=new P,Xs=new P,Yr=new P;class Ur{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xr.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(Xr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ws),o=ei.dot(this.direction),l=-ei.dot(Ws),c=ei.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xr).addScaledVector(Ws,d),f}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);const n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,i,s){qr.subVectors(e,t),Xs.subVectors(n,t),Yr.crossVectors(qr,Xs);let a=this.direction.dot(Yr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,t);const l=o*this.direction.dot(Xs.crossVectors(ei,Xs));if(l<0)return null;const c=o*this.direction.dot(qr.cross(ei));if(c<0||l+c>a)return null;const h=-o*ei.dot(Yr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt{constructor(t,e,n,i,s,a,o,l,c,h,u,d,f,g,_,m){Lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,s,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),s=1/Ii.setFromMatrixColumn(t,1).length(),a=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ku,t,$u)}lookAt(t,e,n){const i=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),ni.crossVectors(n,Ze),ni.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),ni.crossVectors(n,Ze)),ni.normalize(),qs.crossVectors(Ze,ni),i[0]=ni.x,i[4]=qs.x,i[8]=Ze.x,i[1]=ni.y,i[5]=qs.y,i[9]=Ze.y,i[2]=ni.z,i[6]=qs.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],C=n[15],E=i[0],A=i[4],T=i[8],b=i[12],y=i[1],L=i[5],k=i[9],U=i[13],B=i[2],V=i[6],O=i[10],Z=i[14],W=i[3],st=i[7],ot=i[11],St=i[15];return s[0]=a*E+o*y+l*B+c*W,s[4]=a*A+o*L+l*V+c*st,s[8]=a*T+o*k+l*O+c*ot,s[12]=a*b+o*U+l*Z+c*St,s[1]=h*E+u*y+d*B+f*W,s[5]=h*A+u*L+d*V+f*st,s[9]=h*T+u*k+d*O+f*ot,s[13]=h*b+u*U+d*Z+f*St,s[2]=g*E+_*y+m*B+p*W,s[6]=g*A+_*L+m*V+p*st,s[10]=g*T+_*k+m*O+p*ot,s[14]=g*b+_*U+m*Z+p*St,s[3]=x*E+M*y+v*B+C*W,s[7]=x*A+M*L+v*V+C*st,s[11]=x*T+M*k+v*O+C*ot,s[15]=x*b+M*U+v*Z+C*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+_*(+e*l*f-e*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,M=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,v=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,C=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,E=e*x+n*M+i*v+s*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=x*A,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(o*m*s-_*l*s+_*i*c-n*m*c-o*i*p+n*l*p)*A,t[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*A,t[4]=M*A,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(g*l*s-a*m*s-g*i*c+e*m*c+a*i*p-e*l*p)*A,t[7]=(a*d*s-h*l*s+h*i*c-e*d*c-a*i*f+e*l*f)*A,t[8]=v*A,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*A,t[10]=(a*_*s-g*o*s+g*n*c-e*_*c-a*n*p+e*o*p)*A,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=C*A,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*A,t[14]=(g*o*i-a*_*i-g*n*l+e*_*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,_=a*h,m=a*u,p=o*u,x=l*c,M=l*h,v=l*u,C=n.x,E=n.y,A=n.z;return i[0]=(1-(_+p))*C,i[1]=(f+v)*C,i[2]=(g-M)*C,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+p))*E,i[6]=(m+x)*E,i[7]=0,i[8]=(g+M)*A,i[9]=(m-x)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ii.set(i[0],i[1],i[2]).length();const a=Ii.set(i[4],i[5],i[6]).length(),o=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);const c=1/s,h=1/a,u=1/o;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=qn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(o===qn)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Rr)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=qn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-s),d=(e+t)*c,f=(n+i)*h;let g,_;if(o===qn)g=(a+s)*u,_=-2*u;else if(o===Rr)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new P,fn=new Lt,Ku=new P(0,0,0),$u=new P(1,1,1),ni=new P,qs=new P,Ze=new P,yl=new Lt,Ml=new Mn;class tn{constructor(t=0,e=0,n=0,i=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class lh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ju=0;const bl=new P,Di=new Mn,Bn=new Lt,Ys=new P,ps=new P,Zu=new P,Ju=new Mn,Sl=new P(1,0,0),wl=new P(0,1,0),Tl=new P(0,0,1),El={type:"added"},Qu={type:"removed"},Ni={type:"childadded",child:null},Kr={type:"childremoved",child:null};class ce extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ce.DEFAULT_UP.clone();const t=new P,e=new tn,n=new Mn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Ft}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(Sl,t)}rotateY(t){return this.rotateOnAxis(wl,t)}rotateZ(t){return this.rotateOnAxis(Tl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sl,t)}translateY(t){return this.translateOnAxis(wl,t)}translateZ(t){return this.translateOnAxis(Tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(ps,Ys,this.up):Bn.lookAt(Ys,ps,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(Bn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(El),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qu),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(El),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ce.DEFAULT_UP=new P(0,1,0);ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new P,On=new P,$r=new P,zn=new P,Ui=new P,ki=new P,Al=new P,jr=new P,Zr=new P,Jr=new P,Qr=new Jt,ta=new Jt,ea=new Jt;class _n{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){pn.subVectors(i,e),On.subVectors(n,e),$r.subVectors(t,e);const a=pn.dot(pn),o=pn.dot(On),l=pn.dot($r),c=On.dot(On),h=On.dot($r),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Qr.setScalar(0),ta.setScalar(0),ea.setScalar(0),Qr.fromBufferAttribute(t,e),ta.fromBufferAttribute(t,n),ea.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Qr,s.x),a.addScaledVector(ta,s.y),a.addScaledVector(ea,s.z),a}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),On.subVectors(t,e),pn.cross(On).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),pn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Ui.subVectors(i,n),ki.subVectors(s,n),jr.subVectors(t,n);const l=Ui.dot(jr),c=ki.dot(jr);if(l<=0&&c<=0)return e.copy(n);Zr.subVectors(t,i);const h=Ui.dot(Zr),u=ki.dot(Zr);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ui,a);Jr.subVectors(t,s);const f=Ui.dot(Jr),g=ki.dot(Jr);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ki,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Al.subVectors(s,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Al,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Ui,a).addScaledVector(ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function na(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Q{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Vt.workingColorSpace){if(t=Co(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=na(a,s,t+1/3),this.g=na(a,s,t),this.b=na(a,s,t-1/3)}return Vt.toWorkingColorSpace(this,i),this}setStyle(t,e=xe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){const n=ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Vt.fromWorkingColorSpace(Ue.copy(this),t),Math.round(ye(Ue.r*255,0,255))*65536+Math.round(ye(Ue.g*255,0,255))*256+Math.round(ye(Ue.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,i=Ue.g,s=Ue.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=xe){Vt.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,i=Ue.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Ks);const n=Ts(ii.h,Ks.h,e),i=Ts(ii.s,Ks.s,e),s=Ts(ii.l,Ks.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Q;Q.NAMES=ch;let td=0;class En extends as{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=xn(),this.name="",this.blending=Wi,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Se extends En{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xn=ed();function ed(){const r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function nd(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=ye(r,-65504,65504),Xn.floatView[0]=r;const t=Xn.uint32View[0],e=t>>23&511;return Xn.baseTable[e]+((t&8388607)>>Xn.shiftTable[e])}function id(r){const t=r>>10;return Xn.uint32View[0]=Xn.mantissaTable[Xn.offsetTable[t]+(r&1023)]+Xn.exponentTable[t],Xn.floatView[0]}const $s={toHalfFloat:nd,fromHalfFloat:id},_e=new P,js=new nt;class pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uo,this.updateRanges=[],this.gpuType=$e,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uo&&(t.usage=this.usage),t}}class hh extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class uh extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let sd=0;const sn=new Lt,ia=new ce,Fi=new P,Je=new Rn,ms=new Rn,Ae=new P;class be extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?uh:hh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return ia.lookAt(t),ia.updateMatrix(),this.applyMatrix4(ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Je.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Je.min,ms.min),Je.expandByPoint(Ae),Ae.addVectors(Je.max,ms.max),Je.expandByPoint(Ae)):(Je.expandByPoint(ms.min),Je.expandByPoint(ms.max))}Je.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ae.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(Fi.fromBufferAttribute(t,c),Ae.add(Fi)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new P,l[T]=new P;const c=new P,h=new P,u=new P,d=new nt,f=new nt,g=new nt,_=new P,m=new P;function p(T,b,y){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[T].add(_),o[b].add(_),o[y].add(_),l[T].add(m),l[b].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,b=x.length;T<b;++T){const y=x[T],L=y.start,k=y.count;for(let U=L,B=L+k;U<B;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new P,v=new P,C=new P,E=new P;function A(T){C.fromBufferAttribute(i,T),E.copy(C);const b=o[T];M.copy(b),M.sub(C.multiplyScalar(C.dot(b))).normalize(),v.crossVectors(E,b);const L=v.dot(l[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,L)}for(let T=0,b=x.length;T<b;++T){const y=x[T],L=y.start,k=y.count;for(let U=L,B=L+k;U<B;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cl=new Lt,fi=new Ur,Zs=new Pn,Rl=new P,Js=new P,Qs=new P,tr=new P,sa=new P,er=new P,Pl=new P,nr=new P;class X extends ce{constructor(t=new be,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){er.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(sa.fromBufferAttribute(u,t),a?er.addScaledVector(sa,h):er.addScaledVector(sa.sub(e),h))}e.add(er)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),fi.copy(t.ray).recast(t.near),!(Zs.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Zs,Rl)===null||fi.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(Cl.copy(s).invert(),fi.copy(t.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,C=M;v<C;v+=3){const E=o.getX(v),A=o.getX(v+1),T=o.getX(v+2);i=ir(this,p,t,n,c,h,u,E,A,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);i=ir(this,a,t,n,c,h,u,x,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,C=M;v<C;v+=3){const E=v,A=v+1,T=v+2;i=ir(this,p,t,n,c,h,u,E,A,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,M=m+1,v=m+2;i=ir(this,a,t,n,c,h,u,x,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function rd(r,t,e,n,i,s,a,o){let l;if(t.side===Ie?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===An,o),l===null)return null;nr.copy(o),nr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(nr);return c<e.near||c>e.far?null:{distance:c,point:nr.clone(),object:r}}function ir(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Js),r.getVertexPosition(l,Qs),r.getVertexPosition(c,tr);const h=rd(r,t,e,n,Js,Qs,tr,Pl);if(h){const u=new P;_n.getBarycoord(Pl,Js,Qs,tr,u),i&&(h.uv=_n.getInterpolatedAttribute(i,o,l,c,u,new nt)),s&&(h.uv1=_n.getInterpolatedAttribute(s,o,l,c,u,new nt)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};_n.getNormal(Js,Qs,tr,d.normal),h.face=d,h.barycoord=u}return h}class Dt extends be{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(_,m,p,x,M,v,C,E,A,T,b){const y=v/A,L=C/T,k=v/2,U=C/2,B=E/2,V=A+1,O=T+1;let Z=0,W=0;const st=new P;for(let ot=0;ot<O;ot++){const St=ot*L-U;for(let Ct=0;Ct<V;Ct++){const zt=Ct*y-k;st[_]=zt*x,st[m]=St*M,st[p]=B,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=E>0?1:-1,h.push(st.x,st.y,st.z),u.push(Ct/A),u.push(1-ot/T),Z+=1}}for(let ot=0;ot<T;ot++)for(let St=0;St<A;St++){const Ct=d+St+V*ot,zt=d+St+V*(ot+1),Y=d+(St+1)+V*(ot+1),it=d+(St+1)+V*ot;l.push(Ct,zt,it),l.push(zt,Y,it),W+=6}o.addGroup(f,W,b),f+=W,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(r){const t={};for(let e=0;e<r.length;e++){const n=ts(r[e]);for(const i in n)t[i]=n[i]}return t}function ad(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function dh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}const Ns={clone:ts,merge:Ge};var od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends En{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class fh extends ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new P,Ll=new nt,Il=new nt;class ke extends fh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Ll,Il),e.subVectors(Il,Ll)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ws*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,Oi=1;class cd extends ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ke(Bi,Oi,t,e);i.layers=this.layers,this.add(i);const s=new ke(Bi,Oi,t,e);s.layers=this.layers,this.add(s);const a=new ke(Bi,Oi,t,e);a.layers=this.layers,this.add(a);const o=new ke(Bi,Oi,t,e);o.layers=this.layers,this.add(o);const l=new ke(Bi,Oi,t,e);l.layers=this.layers,this.add(l);const c=new ke(Bi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ph extends we{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hd extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ph(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dt(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:Yn});s.uniforms.tEquirect.value=e;const a=new X(i,s),o=e.minFilter;return e.minFilter===Tn&&(e.minFilter=Pe),new cd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const ra=new P,ud=new P,dd=new Ft;class xi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ra.subVectors(n,e).cross(ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ra),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dd.getNormalMatrix(t),i=this.coplanarPoint(ra).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Pn,sr=new P;class Ro{constructor(t=new xi,e=new xi,n=new xi,i=new xi,s=new xi,a=new xi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],x=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,m-f,v-p).normalize(),n[1].setComponents(l+s,d+c,m+f,v+p).normalize(),n[2].setComponents(l+a,d+h,m+g,v+x).normalize(),n[3].setComponents(l-a,d-h,m-g,v-x).normalize(),n[4].setComponents(l-o,d-u,m-_,v-M).normalize(),e===qn)n[5].setComponents(l+o,d+u,m+_,v+M).normalize();else if(e===Rr)n[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(sr.x=i.normal.x>0?t.max.x:t.min.x,sr.y=i.normal.y>0?t.max.y:t.min.y,sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mh(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function fd(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}class Cn extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*d-a;for(let M=0;M<c;M++){const v=M*u-s;g.push(v,-x,0),_.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const M=x+c*p,v=x+c*(p+1),C=x+1+c*(p+1),E=x+1+c*p;f.push(M,v,E),f.push(v,C,E)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.widthSegments,t.heightSegments)}}var pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,md=`#ifdef USE_ALPHAHASH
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
#endif`,gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bd=`#ifdef USE_BATCHING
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
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Cd=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ef=`#ifdef USE_GRADIENTMAP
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
}`,nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,af=`uniform bool receiveShadow;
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
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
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
#endif`,ff=`struct PhysicalMaterial {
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
}`,pf=`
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_f=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wf=`#if defined( USE_POINTS_UV )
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
#endif`,Tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Af=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`#ifdef USE_MORPHTARGETS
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
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ff=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qf=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mp=`uniform sampler2D t2D;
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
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
}`,Mp=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,Sp=`#define DISTANCE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Pp=`#define LAMBERT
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
}`,Lp=`#define LAMBERT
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
}`,Ip=`#define MATCAP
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
}`,Dp=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Up=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Fp=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,Hp=`#define TOON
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
}`,Gp=`uniform float size;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:pd,alphahash_pars_fragment:md,alphamap_fragment:gd,alphamap_pars_fragment:_d,alphatest_fragment:vd,alphatest_pars_fragment:xd,aomap_fragment:yd,aomap_pars_fragment:Md,batching_pars_vertex:bd,batching_vertex:Sd,begin_vertex:wd,beginnormal_vertex:Td,bsdfs:Ed,iridescence_fragment:Ad,bumpmap_pars_fragment:Cd,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Pd,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Id,color_fragment:Dd,color_pars_fragment:Nd,color_pars_vertex:Ud,color_vertex:kd,common:Fd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:Od,displacementmap_pars_vertex:zd,displacementmap_vertex:Hd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Vd,colorspace_fragment:Wd,colorspace_pars_fragment:Xd,envmap_fragment:qd,envmap_common_pars_fragment:Yd,envmap_pars_fragment:Kd,envmap_pars_vertex:$d,envmap_physical_pars_fragment:of,envmap_vertex:jd,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:Qd,fog_pars_fragment:tf,gradientmap_pars_fragment:ef,lightmap_pars_fragment:nf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:rf,lights_pars_begin:af,lights_toon_fragment:lf,lights_toon_pars_fragment:cf,lights_phong_fragment:hf,lights_phong_pars_fragment:uf,lights_physical_fragment:df,lights_physical_pars_fragment:ff,lights_fragment_begin:pf,lights_fragment_maps:mf,lights_fragment_end:gf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:yf,map_fragment:Mf,map_pars_fragment:bf,map_particle_fragment:Sf,map_particle_pars_fragment:wf,metalnessmap_fragment:Tf,metalnessmap_pars_fragment:Ef,morphinstance_vertex:Af,morphcolor_vertex:Cf,morphnormal_vertex:Rf,morphtarget_pars_vertex:Pf,morphtarget_vertex:Lf,normal_fragment_begin:If,normal_fragment_maps:Df,normal_pars_fragment:Nf,normal_pars_vertex:Uf,normal_vertex:kf,normalmap_pars_fragment:Ff,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:zf,iridescence_pars_fragment:Hf,opaque_fragment:Gf,packing:Vf,premultiplied_alpha_fragment:Wf,project_vertex:Xf,dithering_fragment:qf,dithering_pars_fragment:Yf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:Zf,shadowmap_vertex:Jf,shadowmask_pars_fragment:Qf,skinbase_vertex:tp,skinning_pars_vertex:ep,skinning_vertex:np,skinnormal_vertex:ip,specularmap_fragment:sp,specularmap_pars_fragment:rp,tonemapping_fragment:ap,tonemapping_pars_fragment:op,transmission_fragment:lp,transmission_pars_fragment:cp,uv_pars_fragment:hp,uv_pars_vertex:up,uv_vertex:dp,worldpos_vertex:fp,background_vert:pp,background_frag:mp,backgroundCube_vert:gp,backgroundCube_frag:_p,cube_vert:vp,cube_frag:xp,depth_vert:yp,depth_frag:Mp,distanceRGBA_vert:bp,distanceRGBA_frag:Sp,equirect_vert:wp,equirect_frag:Tp,linedashed_vert:Ep,linedashed_frag:Ap,meshbasic_vert:Cp,meshbasic_frag:Rp,meshlambert_vert:Pp,meshlambert_frag:Lp,meshmatcap_vert:Ip,meshmatcap_frag:Dp,meshnormal_vert:Np,meshnormal_frag:Up,meshphong_vert:kp,meshphong_frag:Fp,meshphysical_vert:Bp,meshphysical_frag:Op,meshtoon_vert:zp,meshtoon_frag:Hp,points_vert:Gp,points_frag:Vp,shadow_vert:Wp,shadow_frag:Xp,sprite_vert:qp,sprite_frag:Yp},at={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},wn={basic:{uniforms:Ge([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ge([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Q(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ge([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ge([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ge([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Q(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ge([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ge([at.points,at.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ge([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ge([at.common,at.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ge([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ge([at.sprite,at.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Ge([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Ge([at.lights,at.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};wn.physical={uniforms:Ge([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const rr={r:0,b:0,g:0},mi=new tn,Kp=new Lt;function $p(r,t,e,n,i,s,a){const o=new Q(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=g(x);v===null?p(o,l):v&&v.isColor&&(p(v,1),M=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(x,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===Dr)?(h===void 0&&(h=new X(new Dt(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:ts(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),mi.copy(M.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(mi)),h.material.toneMapped=Vt.getTransfer(v.colorSpace)!==ne,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new X(new Cn(2,2),new Le({name:"BackgroundMaterial",uniforms:ts(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(v.colorSpace)!==ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(rr,dh(r)),n.buffers.color.setClear(rr.r,rr.g,rr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:m}}function jp(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(y,L,k,U,B){let V=!1;const O=u(U,k,L);s!==O&&(s=O,c(s.object)),V=f(y,U,k,B),V&&g(y,U,k,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(y,L,k,U),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,L,k){const U=k.wireframe===!0;let B=n[y.id];B===void 0&&(B={},n[y.id]=B);let V=B[L.id];V===void 0&&(V={},B[L.id]=V);let O=V[U];return O===void 0&&(O=d(l()),V[U]=O),O}function d(y){const L=[],k=[],U=[];for(let B=0;B<e;B++)L[B]=0,k[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,L,k,U){const B=s.attributes,V=L.attributes;let O=0;const Z=k.getAttributes();for(const W in Z)if(Z[W].location>=0){const ot=B[W];let St=V[W];if(St===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),ot===void 0||ot.attribute!==St||St&&ot.data!==St.data)return!0;O++}return s.attributesNum!==O||s.index!==U}function g(y,L,k,U){const B={},V=L.attributes;let O=0;const Z=k.getAttributes();for(const W in Z)if(Z[W].location>=0){let ot=V[W];ot===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));const St={};St.attribute=ot,ot&&ot.data&&(St.data=ot.data),B[W]=St,O++}s.attributes=B,s.attributesNum=O,s.index=U}function _(){const y=s.newAttributes;for(let L=0,k=y.length;L<k;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const k=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;k[y]=1,U[y]===0&&(r.enableVertexAttribArray(y),U[y]=1),B[y]!==L&&(r.vertexAttribDivisor(y,L),B[y]=L)}function x(){const y=s.newAttributes,L=s.enabledAttributes;for(let k=0,U=L.length;k<U;k++)L[k]!==y[k]&&(r.disableVertexAttribArray(k),L[k]=0)}function M(y,L,k,U,B,V,O){O===!0?r.vertexAttribIPointer(y,L,k,B,V):r.vertexAttribPointer(y,L,k,U,B,V)}function v(y,L,k,U){_();const B=U.attributes,V=k.getAttributes(),O=L.defaultAttributeValues;for(const Z in V){const W=V[Z];if(W.location>=0){let st=B[Z];if(st===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const ot=st.normalized,St=st.itemSize,Ct=t.get(st);if(Ct===void 0)continue;const zt=Ct.buffer,Y=Ct.type,it=Ct.bytesPerElement,yt=Y===r.INT||Y===r.UNSIGNED_INT||st.gpuType===Mo;if(st.isInterleavedBufferAttribute){const ct=st.data,Rt=ct.stride,Nt=st.offset;if(ct.isInstancedInterleavedBuffer){for(let Ht=0;Ht<W.locationSize;Ht++)p(W.location+Ht,ct.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ht=0;Ht<W.locationSize;Ht++)m(W.location+Ht);r.bindBuffer(r.ARRAY_BUFFER,zt);for(let Ht=0;Ht<W.locationSize;Ht++)M(W.location+Ht,St/W.locationSize,Y,ot,Rt*it,(Nt+St/W.locationSize*Ht)*it,yt)}else{if(st.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct,st.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ct=0;ct<W.locationSize;ct++)m(W.location+ct);r.bindBuffer(r.ARRAY_BUFFER,zt);for(let ct=0;ct<W.locationSize;ct++)M(W.location+ct,St/W.locationSize,Y,ot,St*it,St/W.locationSize*ct*it,yt)}}else if(O!==void 0){const ot=O[Z];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(W.location,ot);break;case 3:r.vertexAttrib3fv(W.location,ot);break;case 4:r.vertexAttrib4fv(W.location,ot);break;default:r.vertexAttrib1fv(W.location,ot)}}}}x()}function C(){T();for(const y in n){const L=n[y];for(const k in L){const U=L[k];for(const B in U)h(U[B].object),delete U[B];delete L[k]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const k in L){const U=L[k];for(const B in U)h(U[B].object),delete U[B];delete L[k]}delete n[y.id]}function A(y){for(const L in n){const k=n[L];if(k[y.id]===void 0)continue;const U=k[y.id];for(const B in U)h(U[B].object),delete U[B];delete k[y.id]}}function T(){b(),a=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Zp(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jp(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==ln&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const T=A===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==jn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$e&&!T)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function Qp(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new xi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const x=s?0:n,M=x*4;let v=p.clippingState||null;l.value=v,v=h(g,d,M,f);for(let C=0;C!==M;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function tm(r){let t=new WeakMap;function e(a,o){return o===ka?a.mapping=$i:o===Fa&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ka||o===Fa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new hd(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class kr extends fh{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Vi=4,Dl=[.125,.215,.35,.446,.526,.582],bi=20,aa=new kr,Nl=new Q;let oa=null,la=0,ca=0,ha=!1;const yi=(1+Math.sqrt(5))/2,zi=1/yi,Ul=[new P(-yi,zi,0),new P(yi,zi,0),new P(-zi,0,yi),new P(zi,0,yi),new P(0,yi,-zi),new P(0,yi,zi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class fo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){oa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oa,la,ca),this._renderer.xr.enabled=ha,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:Qe,format:ln,colorSpace:Be,depthBuffer:!1},i=kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=em(s)),this._blurMaterial=nm(s,t,e)}return i}_compileMaterial(t){const e=new X(this._lodPlanes[0],t);this._renderer.compile(e,aa)}_sceneToCubeUV(t,e,n,i){const o=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Nl),h.toneMapping=li,h.autoClear=!1;const f=new Se({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),g=new X(new Dt,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Nl),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;ar(i,x*M,p>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===$i||t.mapping===ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fl());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new X(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,aa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ul[(i-s-1)%Ul.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new X(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):bi;m>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const p=[];let x=0;for(let A=0;A<bi;++A){const T=A/_,b=Math.exp(-T*T/2);p.push(b),A===0?x+=b:A<m&&(x+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[i],C=3*v*(i>M-Vi?i-M+Vi:0),E=4*(this._cubeSize-v);ar(e,C,E,3*v,2*v),l.setRenderTarget(e),l.render(u,aa)}}function em(r){const t=[],e=[],n=[];let i=r;const s=r-Vi+1+Dl.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Vi?l=Dl[a-r+Vi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,T=E>2?0:-1,b=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];x.set(b,_*g*E),M.set(d,m*g*E);const y=[E,E,E,E,E,E];v.set(y,p*g*E)}const C=new be;C.setAttribute("position",new pe(x,_)),C.setAttribute("uv",new pe(M,m)),C.setAttribute("faceIndex",new pe(v,p)),t.push(C),i>Vi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kl(r,t,e){const n=new yn(r,t,e);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function nm(r,t,e){const n=new Float32Array(bi),i=new P(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Po(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Fl(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Po(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Bl(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Po(){return`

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
	`}function im(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ka||l===Fa,h=l===$i||l===ji;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new fo(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new fo(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function sm(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&bs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function rm(r,t,e,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],r.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],r.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let M=0,v=x.length;M<v;M+=3){const C=x[M+0],E=x[M+1],A=x[M+2];d.push(C,E,E,A,A,C)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const C=M+0,E=M+1,A=M+2;d.push(C,E,E,A,A,C)}}else return;const m=new(rh(d)?uh:hh)(d,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function am(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function om(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lm(r,t,e){const n=new WeakMap,i=new Jt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let y=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let C=o.attributes.position.count*v,E=1;C>t.maxTextureSize&&(E=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*E*4*u),T=new oh(A,C,E,u);T.type=$e,T.needsUpdate=!0;const b=v*4;for(let L=0;L<u;L++){const k=p[L],U=x[L],B=M[L],V=C*E*4*L;for(let O=0;O<k.count;O++){const Z=O*b;g===!0&&(i.fromBufferAttribute(k,O),A[V+Z+0]=i.x,A[V+Z+1]=i.y,A[V+Z+2]=i.z,A[V+Z+3]=0),_===!0&&(i.fromBufferAttribute(U,O),A[V+Z+4]=i.x,A[V+Z+5]=i.y,A[V+Z+6]=i.z,A[V+Z+7]=0),m===!0&&(i.fromBufferAttribute(B,O),A[V+Z+8]=i.x,A[V+Z+9]=i.y,A[V+Z+10]=i.z,A[V+Z+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new nt(C,E)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function cm(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class gh extends we{constructor(t,e,n,i,s,a,o,l,c,h=Xi){if(h!==Xi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=Si),n===void 0&&h===Ji&&(n=Zi),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const _h=new we,Ol=new gh(1,1),vh=new oh,xh=new qu,yh=new ph,zl=[],Hl=[],Gl=new Float32Array(16),Vl=new Float32Array(9),Wl=new Float32Array(4);function os(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=zl[i];if(s===void 0&&(s=new Float32Array(i),zl[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Te(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ee(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Fr(r,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function hm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function um(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2fv(this.addr,t),Ee(e,t)}}function dm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;r.uniform3fv(this.addr,t),Ee(e,t)}}function fm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4fv(this.addr,t),Ee(e,t)}}function pm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;Wl.set(n),r.uniformMatrix2fv(this.addr,!1,Wl),Ee(e,n)}}function mm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;Vl.set(n),r.uniformMatrix3fv(this.addr,!1,Vl),Ee(e,n)}}function gm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;Gl.set(n),r.uniformMatrix4fv(this.addr,!1,Gl),Ee(e,n)}}function _m(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function vm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2iv(this.addr,t),Ee(e,t)}}function xm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3iv(this.addr,t),Ee(e,t)}}function ym(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4iv(this.addr,t),Ee(e,t)}}function Mm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function bm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2uiv(this.addr,t),Ee(e,t)}}function Sm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3uiv(this.addr,t),Ee(e,t)}}function wm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4uiv(this.addr,t),Ee(e,t)}}function Tm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Ol.compareFunction=sh,s=Ol):s=_h,e.setTexture2D(t||s,i)}function Em(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xh,i)}function Am(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||yh,i)}function Cm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||vh,i)}function Rm(r){switch(r){case 5126:return hm;case 35664:return um;case 35665:return dm;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return vm;case 35668:case 35672:return xm;case 35669:case 35673:return ym;case 5125:return Mm;case 36294:return bm;case 36295:return Sm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Cm}}function Pm(r,t){r.uniform1fv(this.addr,t)}function Lm(r,t){const e=os(t,this.size,2);r.uniform2fv(this.addr,e)}function Im(r,t){const e=os(t,this.size,3);r.uniform3fv(this.addr,e)}function Dm(r,t){const e=os(t,this.size,4);r.uniform4fv(this.addr,e)}function Nm(r,t){const e=os(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Um(r,t){const e=os(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function km(r,t){const e=os(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Fm(r,t){r.uniform1iv(this.addr,t)}function Bm(r,t){r.uniform2iv(this.addr,t)}function Om(r,t){r.uniform3iv(this.addr,t)}function zm(r,t){r.uniform4iv(this.addr,t)}function Hm(r,t){r.uniform1uiv(this.addr,t)}function Gm(r,t){r.uniform2uiv(this.addr,t)}function Vm(r,t){r.uniform3uiv(this.addr,t)}function Wm(r,t){r.uniform4uiv(this.addr,t)}function Xm(r,t,e){const n=this.cache,i=t.length,s=Fr(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||_h,s[a])}function qm(r,t,e){const n=this.cache,i=t.length,s=Fr(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||xh,s[a])}function Ym(r,t,e){const n=this.cache,i=t.length,s=Fr(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||yh,s[a])}function Km(r,t,e){const n=this.cache,i=t.length,s=Fr(e,i);Te(n,s)||(r.uniform1iv(this.addr,s),Ee(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||vh,s[a])}function $m(r){switch(r){case 5126:return Pm;case 35664:return Lm;case 35665:return Im;case 35666:return Dm;case 35674:return Nm;case 35675:return Um;case 35676:return km;case 5124:case 35670:return Fm;case 35667:case 35671:return Bm;case 35668:case 35672:return Om;case 35669:case 35673:return zm;case 5125:return Hm;case 36294:return Gm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Km}}class jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}}class Zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}}class Jm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const ua=/(\w+)(\])?(\[|\.)?/g;function Xl(r,t){r.seq.push(t),r.map[t.id]=t}function Qm(r,t,e){const n=r.name,i=n.length;for(ua.lastIndex=0;;){const s=ua.exec(n),a=ua.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Xl(e,c===void 0?new jm(o,r,t):new Zm(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Jm(o),Xl(e,u)),e=u}}}class Ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Qm(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function ql(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const t0=37297;let e0=0;function n0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Yl=new Ft;function i0(r){Vt._getMatrix(Yl,Vt.workingColorSpace,r);const t=`mat3( ${Yl.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(r)){case Nr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Kl(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+n0(r.getShaderSource(t),a)}else return i}function s0(r,t){const e=i0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r0(r,t){let e;switch(t){case zc:e="Linear";break;case Hc:e="Reinhard";break;case Gc:e="Cineon";break;case yo:e="ACESFilmic";break;case Vc:e="AgX";break;case Wc:e="Neutral";break;case ou:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new P;function a0(){Vt.getLuminanceCoefficients(or);const r=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function l0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ss(r){return r!==""}function $l(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(r){return r.replace(h0,d0)}const u0=new Map;function d0(r,t){let e=Ot[t];if(e===void 0){const n=u0.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return po(e)}const f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zl(r){return r.replace(f0,p0)}function p0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Jl(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Fc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function g0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case $i:case ji:t="ENVMAP_TYPE_CUBE";break;case Dr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function v0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case ru:t="ENVMAP_BLENDING_MIX";break;case au:t="ENVMAP_BLENDING_ADD";break}return t}function x0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y0(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=m0(e),c=g0(e),h=_0(e),u=v0(e),d=x0(e),f=o0(e),g=l0(s),_=i.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),p.length>0&&(p+=`
`)):(m=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),p=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Ot.tonemapping_pars_fragment:"",e.toneMapping!==li?r0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,s0("linearToOutputTexel",e.outputColorSpace),a0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),a=po(a),a=$l(a,e),a=jl(a,e),o=po(o),o=$l(o,e),o=jl(o,e),a=Zl(a),o=Zl(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+a,v=x+p+o,C=ql(i,i.VERTEX_SHADER,M),E=ql(i,i.FRAGMENT_SHADER,v);i.attachShader(_,C),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(L){if(r.debug.checkShaderErrors){const k=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(C).trim(),B=i.getShaderInfoLog(E).trim();let V=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,C,E);else{const Z=Kl(i,C,"vertex"),W=Kl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+Z+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(U===""||B==="")&&(O=!1);O&&(L.diagnostics={runnable:V,programLog:k,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:p}})}i.deleteShader(C),i.deleteShader(E),T=new Ar(i,_),b=c0(i,_)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,t0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=E,this}let M0=0;class b0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new S0(t),e.set(t,n)),n}}class S0{constructor(t){this.id=M0++,this.code=t,this.usedTimes=0}}function w0(r,t,e,n,i,s,a){const o=new lh,l=new b0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,L,k,U){const B=k.fog,V=U.geometry,O=b.isMeshStandardMaterial?k.environment:null,Z=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),W=Z&&Z.mapping===Dr?Z.image.height:null,st=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,St=ot!==void 0?ot.length:0;let Ct=0;V.morphAttributes.position!==void 0&&(Ct=1),V.morphAttributes.normal!==void 0&&(Ct=2),V.morphAttributes.color!==void 0&&(Ct=3);let zt,Y,it,yt;if(st){const ee=wn[st];zt=ee.vertexShader,Y=ee.fragmentShader}else zt=b.vertexShader,Y=b.fragmentShader,l.update(b),it=l.getVertexShaderID(b),yt=l.getFragmentShaderID(b);const ct=r.getRenderTarget(),Rt=r.state.buffers.depth.getReversed(),Nt=U.isInstancedMesh===!0,Ht=U.isBatchedMesh===!0,fe=!!b.map,$t=!!b.matcap,ge=!!Z,F=!!b.aoMap,en=!!b.lightMap,Wt=!!b.bumpMap,Xt=!!b.normalMap,Et=!!b.displacementMap,he=!!b.emissiveMap,Tt=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,z=b.clearcoat>0,$=b.dispersion>0,J=b.iridescence>0,K=b.sheen>0,Mt=b.transmission>0,ht=S&&!!b.anisotropyMap,pt=z&&!!b.clearcoatMap,jt=z&&!!b.clearcoatNormalMap,tt=z&&!!b.clearcoatRoughnessMap,mt=J&&!!b.iridescenceMap,At=J&&!!b.iridescenceThicknessMap,Pt=K&&!!b.sheenColorMap,gt=K&&!!b.sheenRoughnessMap,qt=!!b.specularMap,Bt=!!b.specularColorMap,ae=!!b.specularIntensityMap,I=Mt&&!!b.transmissionMap,lt=Mt&&!!b.thicknessMap,q=!!b.gradientMap,j=!!b.alphaMap,ft=b.alphaTest>0,ut=!!b.alphaHash,Ut=!!b.extensions;let me=li;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(me=r.toneMapping);const De={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:zt,fragmentShader:Y,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&U._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&U.instanceColor!==null,instancingMorph:Nt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Be,alphaToCoverage:!!b.alphaToCoverage,map:fe,matcap:$t,envMap:ge,envMapMode:ge&&Z.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:en,bumpMap:Wt,normalMap:Xt,displacementMap:d&&Et,emissiveMap:he,normalMapObjectSpace:Xt&&b.normalMapType===fu,normalMapTangentSpace:Xt&&b.normalMapType===ih,metalnessMap:Tt,roughnessMap:R,anisotropy:S,anisotropyMap:ht,clearcoat:z,clearcoatMap:pt,clearcoatNormalMap:jt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:J,iridescenceMap:mt,iridescenceThicknessMap:At,sheen:K,sheenColorMap:Pt,sheenRoughnessMap:gt,specularMap:qt,specularColorMap:Bt,specularIntensityMap:ae,transmission:Mt,transmissionMap:I,thicknessMap:lt,gradientMap:q,opaque:b.transparent===!1&&b.blending===Wi&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:ft,alphaHash:ut,combine:b.combine,mapUv:fe&&_(b.map.channel),aoMapUv:F&&_(b.aoMap.channel),lightMapUv:en&&_(b.lightMap.channel),bumpMapUv:Wt&&_(b.bumpMap.channel),normalMapUv:Xt&&_(b.normalMap.channel),displacementMapUv:Et&&_(b.displacementMap.channel),emissiveMapUv:he&&_(b.emissiveMap.channel),metalnessMapUv:Tt&&_(b.metalnessMap.channel),roughnessMapUv:R&&_(b.roughnessMap.channel),anisotropyMapUv:ht&&_(b.anisotropyMap.channel),clearcoatMapUv:pt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:At&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(b.sheenRoughnessMap.channel),specularMapUv:qt&&_(b.specularMap.channel),specularColorMapUv:Bt&&_(b.specularColorMap.channel),specularIntensityMapUv:ae&&_(b.specularIntensityMap.channel),transmissionMapUv:I&&_(b.transmissionMap.channel),thicknessMapUv:lt&&_(b.thicknessMap.channel),alphaMapUv:j&&_(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Xt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(fe||j),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ct,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:me,decodeVideoTexture:fe&&b.map.isVideoTexture===!0&&Vt.getTransfer(b.map.colorSpace)===ne,decodeVideoTextureEmissive:he&&b.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(b.emissiveMap.colorSpace)===ne,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Re,flipSided:b.side===Ie,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)y.push(L),y.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(x(y,b),M(y,b),y.push(r.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function x(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const y=g[b.type];let L;if(y){const k=wn[y];L=Ns.clone(k.uniforms)}else L=b.uniforms;return L}function C(b,y){let L;for(let k=0,U=h.length;k<U;k++){const B=h[k];if(B.cacheKey===y){L=B,++L.usedTimes;break}}return L===void 0&&(L=new y0(r,y,b,s),h.push(L)),L}function E(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:T}}function T0(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function E0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ql(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function tc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||E0),n.length>1&&n.sort(d||Ql),i.length>1&&i.sort(d||Ql)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function A0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new tc,r.set(n,[a])):i>=s.length?(a=new tc,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function C0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Q};break;case"SpotLight":e={position:new P,direction:new P,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":e={color:new Q,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function R0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let P0=0;function L0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function I0(r){const t=new C0,e=R0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,s=new Lt,a=new Lt;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,M=0,v=0,C=0,E=0,A=0;c.sort(L0);for(let b=0,y=c.length;b<y;b++){const L=c[b],k=L.color,U=L.intensity,B=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*U,u+=k.g*U,d+=k.b*U;else if(L.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(L.sh.coefficients[O],U);A++}else if(L.isDirectionalLight){const O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,W=e.get(L);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=O,f++}else if(L.isSpotLight){const O=t.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(k).multiplyScalar(U),O.distance=B,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[_]=O;const Z=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,Z.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[_]=Z.matrix,L.castShadow){const W=e.get(L);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=V,v++}_++}else if(L.isRectAreaLight){const O=t.get(L);O.color.copy(k).multiplyScalar(U),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=O,m++}else if(L.isPointLight){const O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){const Z=L.shadow,W=e.get(L);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=O,g++}else if(L.isHemisphereLight){const O=t.get(L);O.skyColor.copy(L.color).multiplyScalar(U),O.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==x||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==C||T.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=x,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=C,T.numLightProbes=A,n.version=P0++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function ec(r){const t=new I0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function D0(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new ec(r),t.set(i,[o])):s>=a.length?(o=new ec(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class N0 extends En{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class U0 extends En{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F0=`uniform sampler2D shadow_pass;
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
}`;function B0(r,t,e){let n=new Ro;const i=new nt,s=new nt,a=new Jt,o=new N0({depthPacking:du}),l=new U0,c={},h=e.maxTextureSize,u={[An]:Ie,[Ie]:An,[Re]:Re},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:k0,fragmentShader:F0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new X(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let p=this.type;this.render=function(E,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=r.getRenderTarget(),y=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Yn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const U=p!==Gn&&this.type===Gn,B=p===Gn&&this.type!==Gn;for(let V=0,O=E.length;V<O;V++){const Z=E[V],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const st=W.getFrameExtents();if(i.multiply(st),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,W.mapSize.y=s.y)),W.map===null||U===!0||B===!0){const St=this.type!==Gn?{minFilter:We,magFilter:We}:{};W.map!==null&&W.map.dispose(),W.map=new yn(i.x,i.y,St),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const ot=W.getViewportCount();for(let St=0;St<ot;St++){const Ct=W.getViewport(St);a.set(s.x*Ct.x,s.y*Ct.y,s.x*Ct.z,s.y*Ct.w),k.viewport(a),W.updateMatrices(Z,St),n=W.getFrustum(),v(A,T,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Gn&&x(W,T),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,y,L)};function x(E,A){const T=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new yn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,T,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,T,f,_,null)}function M(E,A,T,b){let y=null;const L=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)y=L;else if(y=T.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=y.uuid,U=A.uuid;let B=c[k];B===void 0&&(B={},c[k]=B);let V=B[U];V===void 0&&(V=y.clone(),B[U]=V,A.addEventListener("dispose",C)),y=V}if(y.visible=A.visible,y.wireframe=A.wireframe,b===Gn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=r.properties.get(y);k.light=T}return y}function v(E,A,T,b,y){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Gn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const U=t.update(E),B=E.material;if(Array.isArray(B)){const V=U.groups;for(let O=0,Z=V.length;O<Z;O++){const W=V[O],st=B[W.materialIndex];if(st&&st.visible){const ot=M(E,st,b,y);E.onBeforeShadow(r,E,A,T,U,ot,W),r.renderBufferDirect(T,null,U,ot,E,W),E.onAfterShadow(r,E,A,T,U,ot,W)}}}else if(B.visible){const V=M(E,B,b,y);E.onBeforeShadow(r,E,A,T,U,V,null),r.renderBufferDirect(T,null,U,V,E,null),E.onAfterShadow(r,E,A,T,U,V,null)}}const k=E.children;for(let U=0,B=k.length;U<B;U++)v(k[U],A,T,b,y)}function C(E){E.target.removeEventListener("dispose",C);for(const T in c){const b=c[T],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const O0={[Ra]:Pa,[La]:Na,[Ia]:Ua,[Ki]:Da,[Pa]:Ra,[Na]:La,[Ua]:Ia,[Da]:Ki};function z0(r,t){function e(){let I=!1;const lt=new Jt;let q=null;const j=new Jt(0,0,0,0);return{setMask:function(ft){q!==ft&&!I&&(r.colorMask(ft,ft,ft,ft),q=ft)},setLocked:function(ft){I=ft},setClear:function(ft,ut,Ut,me,De){De===!0&&(ft*=me,ut*=me,Ut*=me),lt.set(ft,ut,Ut,me),j.equals(lt)===!1&&(r.clearColor(ft,ut,Ut,me),j.copy(lt))},reset:function(){I=!1,q=null,j.set(-1,0,0,0)}}}function n(){let I=!1,lt=!1,q=null,j=null,ft=null;return{setReversed:function(ut){if(lt!==ut){const Ut=t.get("EXT_clip_control");lt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const me=ft;ft=null,this.setClear(me)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?ct(r.DEPTH_TEST):Rt(r.DEPTH_TEST)},setMask:function(ut){q!==ut&&!I&&(r.depthMask(ut),q=ut)},setFunc:function(ut){if(lt&&(ut=O0[ut]),j!==ut){switch(ut){case Ra:r.depthFunc(r.NEVER);break;case Pa:r.depthFunc(r.ALWAYS);break;case La:r.depthFunc(r.LESS);break;case Ki:r.depthFunc(r.LEQUAL);break;case Ia:r.depthFunc(r.EQUAL);break;case Da:r.depthFunc(r.GEQUAL);break;case Na:r.depthFunc(r.GREATER);break;case Ua:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}j=ut}},setLocked:function(ut){I=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),r.clearDepth(ut),ft=ut)},reset:function(){I=!1,q=null,j=null,ft=null,lt=!1}}}function i(){let I=!1,lt=null,q=null,j=null,ft=null,ut=null,Ut=null,me=null,De=null;return{setTest:function(ee){I||(ee?ct(r.STENCIL_TEST):Rt(r.STENCIL_TEST))},setMask:function(ee){lt!==ee&&!I&&(r.stencilMask(ee),lt=ee)},setFunc:function(ee,hn,Nn){(q!==ee||j!==hn||ft!==Nn)&&(r.stencilFunc(ee,hn,Nn),q=ee,j=hn,ft=Nn)},setOp:function(ee,hn,Nn){(ut!==ee||Ut!==hn||me!==Nn)&&(r.stencilOp(ee,hn,Nn),ut=ee,Ut=hn,me=Nn)},setLocked:function(ee){I=ee},setClear:function(ee){De!==ee&&(r.clearStencil(ee),De=ee)},reset:function(){I=!1,lt=null,q=null,j=null,ft=null,ut=null,Ut=null,me=null,De=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,C=null,E=null,A=new Q(0,0,0),T=0,b=!1,y=null,L=null,k=null,U=null,B=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Z=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Z>=2);let st=null,ot={};const St=r.getParameter(r.SCISSOR_BOX),Ct=r.getParameter(r.VIEWPORT),zt=new Jt().fromArray(St),Y=new Jt().fromArray(Ct);function it(I,lt,q,j){const ft=new Uint8Array(4),ut=r.createTexture();r.bindTexture(I,ut),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ut=0;Ut<q;Ut++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(lt,0,r.RGBA,1,1,j,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(lt+Ut,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return ut}const yt={};yt[r.TEXTURE_2D]=it(r.TEXTURE_2D,r.TEXTURE_2D,1),yt[r.TEXTURE_CUBE_MAP]=it(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[r.TEXTURE_2D_ARRAY]=it(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),yt[r.TEXTURE_3D]=it(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(r.DEPTH_TEST),a.setFunc(Ki),Wt(!1),Xt(il),ct(r.CULL_FACE),F(Yn);function ct(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function Rt(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function Nt(I,lt){return u[I]!==lt?(r.bindFramebuffer(I,lt),u[I]=lt,I===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=lt),I===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ht(I,lt){let q=f,j=!1;if(I){q=d.get(lt),q===void 0&&(q=[],d.set(lt,q));const ft=I.textures;if(q.length!==ft.length||q[0]!==r.COLOR_ATTACHMENT0){for(let ut=0,Ut=ft.length;ut<Ut;ut++)q[ut]=r.COLOR_ATTACHMENT0+ut;q.length=ft.length,j=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,j=!0);j&&r.drawBuffers(q)}function fe(I){return g!==I?(r.useProgram(I),g=I,!0):!1}const $t={[Mi]:r.FUNC_ADD,[Gh]:r.FUNC_SUBTRACT,[Vh]:r.FUNC_REVERSE_SUBTRACT};$t[Wh]=r.MIN,$t[Xh]=r.MAX;const ge={[qh]:r.ZERO,[Yh]:r.ONE,[Kh]:r.SRC_COLOR,[Aa]:r.SRC_ALPHA,[tu]:r.SRC_ALPHA_SATURATE,[Jh]:r.DST_COLOR,[jh]:r.DST_ALPHA,[$h]:r.ONE_MINUS_SRC_COLOR,[Ca]:r.ONE_MINUS_SRC_ALPHA,[Qh]:r.ONE_MINUS_DST_COLOR,[Zh]:r.ONE_MINUS_DST_ALPHA,[eu]:r.CONSTANT_COLOR,[nu]:r.ONE_MINUS_CONSTANT_COLOR,[iu]:r.CONSTANT_ALPHA,[su]:r.ONE_MINUS_CONSTANT_ALPHA};function F(I,lt,q,j,ft,ut,Ut,me,De,ee){if(I===Yn){_===!0&&(Rt(r.BLEND),_=!1);return}if(_===!1&&(ct(r.BLEND),_=!0),I!==Hh){if(I!==m||ee!==b){if((p!==Mi||v!==Mi)&&(r.blendEquation(r.FUNC_ADD),p=Mi,v=Mi),ee)switch(I){case Wi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ea:r.blendFunc(r.ONE,r.ONE);break;case sl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case rl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Wi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ea:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case sl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case rl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,M=null,C=null,E=null,A.set(0,0,0),T=0,m=I,b=ee}return}ft=ft||lt,ut=ut||q,Ut=Ut||j,(lt!==p||ft!==v)&&(r.blendEquationSeparate($t[lt],$t[ft]),p=lt,v=ft),(q!==x||j!==M||ut!==C||Ut!==E)&&(r.blendFuncSeparate(ge[q],ge[j],ge[ut],ge[Ut]),x=q,M=j,C=ut,E=Ut),(me.equals(A)===!1||De!==T)&&(r.blendColor(me.r,me.g,me.b,De),A.copy(me),T=De),m=I,b=!1}function en(I,lt){I.side===Re?Rt(r.CULL_FACE):ct(r.CULL_FACE);let q=I.side===Ie;lt&&(q=!q),Wt(q),I.blending===Wi&&I.transparent===!1?F(Yn):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const j=I.stencilWrite;o.setTest(j),j&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),he(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(I){y!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),y=I)}function Xt(I){I!==Oh?(ct(r.CULL_FACE),I!==L&&(I===il?r.cullFace(r.BACK):I===zh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Rt(r.CULL_FACE),L=I}function Et(I){I!==k&&(O&&r.lineWidth(I),k=I)}function he(I,lt,q){I?(ct(r.POLYGON_OFFSET_FILL),(U!==lt||B!==q)&&(r.polygonOffset(lt,q),U=lt,B=q)):Rt(r.POLYGON_OFFSET_FILL)}function Tt(I){I?ct(r.SCISSOR_TEST):Rt(r.SCISSOR_TEST)}function R(I){I===void 0&&(I=r.TEXTURE0+V-1),st!==I&&(r.activeTexture(I),st=I)}function S(I,lt,q){q===void 0&&(st===null?q=r.TEXTURE0+V-1:q=st);let j=ot[q];j===void 0&&(j={type:void 0,texture:void 0},ot[q]=j),(j.type!==I||j.texture!==lt)&&(st!==q&&(r.activeTexture(q),st=q),r.bindTexture(I,lt||yt[I]),j.type=I,j.texture=lt)}function z(){const I=ot[st];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{r.compressedTexImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{r.texSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function jt(){try{r.texStorage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{r.texStorage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{r.texImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{r.texImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(I){zt.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),zt.copy(I))}function gt(I){Y.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function qt(I,lt){let q=c.get(lt);q===void 0&&(q=new WeakMap,c.set(lt,q));let j=q.get(I);j===void 0&&(j=r.getUniformBlockIndex(lt,I.name),q.set(I,j))}function Bt(I,lt){const j=c.get(lt).get(I);l.get(lt)!==j&&(r.uniformBlockBinding(lt,j,I.__bindingPointIndex),l.set(lt,j))}function ae(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},st=null,ot={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,C=null,E=null,A=new Q(0,0,0),T=0,b=!1,y=null,L=null,k=null,U=null,B=null,zt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ct,disable:Rt,bindFramebuffer:Nt,drawBuffers:Ht,useProgram:fe,setBlending:F,setMaterial:en,setFlipSided:Wt,setCullFace:Xt,setLineWidth:Et,setPolygonOffset:he,setScissorTest:Tt,activeTexture:R,bindTexture:S,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:mt,texImage3D:At,updateUBOMapping:qt,uniformBlockBinding:Bt,texStorage2D:jt,texStorage3D:tt,texSubImage2D:K,texSubImage3D:Mt,compressedTexSubImage2D:ht,compressedTexSubImage3D:pt,scissor:Pt,viewport:gt,reset:ae}}function nc(r,t,e,n){const i=H0(n);switch(e){case jc:return r*t;case Jc:return r*t;case Qc:return r*t*2;case wo:return r*t/i.components*i.byteLength;case To:return r*t/i.components*i.byteLength;case th:return r*t*2/i.components*i.byteLength;case Eo:return r*t*2/i.components*i.byteLength;case Zc:return r*t*3/i.components*i.byteLength;case ln:return r*t*4/i.components*i.byteLength;case Ao:return r*t*4/i.components*i.byteLength;case br:case Sr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Oa:case Ha:return Math.max(r,16)*Math.max(t,8)/4;case Ba:case za:return Math.max(r,8)*Math.max(t,8)/2;case Ga:case Va:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Za:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case to:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case eo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case no:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case io:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case so:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Er:case ro:case ao:return Math.ceil(r/4)*Math.ceil(t/4)*16;case eh:case oo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case lo:case co:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H0(r){switch(r){case jn:case Yc:return{byteLength:1,components:1};case Ps:case Kc:case Qe:return{byteLength:2,components:1};case bo:case So:return{byteLength:2,components:4};case Si:case Mo:case $e:return{byteLength:4,components:1};case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function G0(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):Ds("canvas")}function _(R,S,z){let $=1;const J=Tt(R);if((J.width>z||J.height>z)&&($=z/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor($*J.width),Mt=Math.floor($*J.height);u===void 0&&(u=g(K,Mt));const ht=S?g(K,Mt):u;return ht.width=K,ht.height=Mt,ht.getContext("2d").drawImage(R,0,0,K,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+K+"x"+Mt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(R,S,z,$,J=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=S;if(S===r.RED&&(z===r.FLOAT&&(K=r.R32F),z===r.HALF_FLOAT&&(K=r.R16F),z===r.UNSIGNED_BYTE&&(K=r.R8)),S===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(K=r.R8UI),z===r.UNSIGNED_SHORT&&(K=r.R16UI),z===r.UNSIGNED_INT&&(K=r.R32UI),z===r.BYTE&&(K=r.R8I),z===r.SHORT&&(K=r.R16I),z===r.INT&&(K=r.R32I)),S===r.RG&&(z===r.FLOAT&&(K=r.RG32F),z===r.HALF_FLOAT&&(K=r.RG16F),z===r.UNSIGNED_BYTE&&(K=r.RG8)),S===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(K=r.RG8UI),z===r.UNSIGNED_SHORT&&(K=r.RG16UI),z===r.UNSIGNED_INT&&(K=r.RG32UI),z===r.BYTE&&(K=r.RG8I),z===r.SHORT&&(K=r.RG16I),z===r.INT&&(K=r.RG32I)),S===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(K=r.RGB8UI),z===r.UNSIGNED_SHORT&&(K=r.RGB16UI),z===r.UNSIGNED_INT&&(K=r.RGB32UI),z===r.BYTE&&(K=r.RGB8I),z===r.SHORT&&(K=r.RGB16I),z===r.INT&&(K=r.RGB32I)),S===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),z===r.UNSIGNED_INT&&(K=r.RGBA32UI),z===r.BYTE&&(K=r.RGBA8I),z===r.SHORT&&(K=r.RGBA16I),z===r.INT&&(K=r.RGBA32I)),S===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),S===r.RGBA){const Mt=J?Nr:Vt.getTransfer($);z===r.FLOAT&&(K=r.RGBA32F),z===r.HALF_FLOAT&&(K=r.RGBA16F),z===r.UNSIGNED_BYTE&&(K=Mt===ne?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(R,S){let z;return R?S===null||S===Si||S===Zi?z=r.DEPTH24_STENCIL8:S===$e?z=r.DEPTH32F_STENCIL8:S===Ps&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Si||S===Zi?z=r.DEPTH_COMPONENT24:S===$e?z=r.DEPTH_COMPONENT32F:S===Ps&&(z=r.DEPTH_COMPONENT16),z}function C(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==We&&R.minFilter!==Pe?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function E(R){const S=R.target;S.removeEventListener("dispose",E),T(S),S.isVideoTexture&&h.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),y(S)}function T(R){const S=n.get(R);if(S.__webglInit===void 0)return;const z=R.source,$=d.get(z);if($){const J=$[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(R),Object.keys($).length===0&&d.delete(z)}n.remove(R)}function b(R){const S=n.get(R);r.deleteTexture(S.__webglTexture);const z=R.source,$=d.get(z);delete $[S.__cacheKey],a.memory.textures--}function y(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let J=0;J<S.__webglFramebuffer[$].length;J++)r.deleteFramebuffer(S.__webglFramebuffer[$][J]);else r.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)r.deleteFramebuffer(S.__webglFramebuffer[$]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=R.textures;for(let $=0,J=z.length;$<J;$++){const K=n.get(z[$]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(z[$])}n.remove(R)}let L=0;function k(){L=0}function U(){const R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function B(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function V(R,S){const z=n.get(R);if(R.isVideoTexture&&Et(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,R,S);return}}e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+S)}function O(R,S){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+S)}function Z(R,S){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,S);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+S)}function W(R,S){const z=n.get(R);if(R.version>0&&z.__version!==R.version){it(z,R,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+S)}const st={[Ke]:r.REPEAT,[on]:r.CLAMP_TO_EDGE,[Cr]:r.MIRRORED_REPEAT},ot={[We]:r.NEAREST,[qc]:r.NEAREST_MIPMAP_NEAREST,[Ms]:r.NEAREST_MIPMAP_LINEAR,[Pe]:r.LINEAR,[Mr]:r.LINEAR_MIPMAP_NEAREST,[Tn]:r.LINEAR_MIPMAP_LINEAR},St={[pu]:r.NEVER,[yu]:r.ALWAYS,[mu]:r.LESS,[sh]:r.LEQUAL,[gu]:r.EQUAL,[xu]:r.GEQUAL,[_u]:r.GREATER,[vu]:r.NOTEQUAL};function Ct(R,S){if(S.type===$e&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Pe||S.magFilter===Mr||S.magFilter===Ms||S.magFilter===Tn||S.minFilter===Pe||S.minFilter===Mr||S.minFilter===Ms||S.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,st[S.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,st[S.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,st[S.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,ot[S.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,St[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===We||S.minFilter!==Ms&&S.minFilter!==Tn||S.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function zt(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E));const $=S.source;let J=d.get($);J===void 0&&(J={},d.set($,J));const K=B(S);if(K!==R.__cacheKey){J[K]===void 0&&(J[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[K].usedTimes++;const Mt=J[R.__cacheKey];Mt!==void 0&&(J[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&b(S)),R.__cacheKey=K,R.__webglTexture=J[K].texture}return z}function Y(R,S,z){let $=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=r.TEXTURE_3D);const J=zt(R,S),K=S.source;e.bindTexture($,R.__webglTexture,r.TEXTURE0+z);const Mt=n.get(K);if(K.version!==Mt.__version||J===!0){e.activeTexture(r.TEXTURE0+z);const ht=Vt.getPrimaries(Vt.workingColorSpace),pt=S.colorSpace===Wn?null:Vt.getPrimaries(S.colorSpace),jt=S.colorSpace===Wn||ht===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let tt=_(S.image,!1,i.maxTextureSize);tt=he(S,tt);const mt=s.convert(S.format,S.colorSpace),At=s.convert(S.type);let Pt=M(S.internalFormat,mt,At,S.colorSpace,S.isVideoTexture);Ct($,S);let gt;const qt=S.mipmaps,Bt=S.isVideoTexture!==!0,ae=Mt.__version===void 0||J===!0,I=K.dataReady,lt=C(S,tt);if(S.isDepthTexture)Pt=v(S.format===Ji,S.type),ae&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,Pt,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,Pt,tt.width,tt.height,0,mt,At,null));else if(S.isDataTexture)if(qt.length>0){Bt&&ae&&e.texStorage2D(r.TEXTURE_2D,lt,Pt,qt[0].width,qt[0].height);for(let q=0,j=qt.length;q<j;q++)gt=qt[q],Bt?I&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,At,gt.data):e.texImage2D(r.TEXTURE_2D,q,Pt,gt.width,gt.height,0,mt,At,gt.data);S.generateMipmaps=!1}else Bt?(ae&&e.texStorage2D(r.TEXTURE_2D,lt,Pt,tt.width,tt.height),I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,tt.width,tt.height,mt,At,tt.data)):e.texImage2D(r.TEXTURE_2D,0,Pt,tt.width,tt.height,0,mt,At,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Pt,qt[0].width,qt[0].height,tt.depth);for(let q=0,j=qt.length;q<j;q++)if(gt=qt[q],S.format!==ln)if(mt!==null)if(Bt){if(I)if(S.layerUpdates.size>0){const ft=nc(gt.width,gt.height,S.format,S.type);for(const ut of S.layerUpdates){const Ut=gt.data.subarray(ut*ft/gt.data.BYTES_PER_ELEMENT,(ut+1)*ft/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,ut,gt.width,gt.height,1,mt,Ut)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,tt.depth,mt,gt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,Pt,gt.width,gt.height,tt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?I&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,tt.depth,mt,At,gt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,Pt,gt.width,gt.height,tt.depth,0,mt,At,gt.data)}else{Bt&&ae&&e.texStorage2D(r.TEXTURE_2D,lt,Pt,qt[0].width,qt[0].height);for(let q=0,j=qt.length;q<j;q++)gt=qt[q],S.format!==ln?mt!==null?Bt?I&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(r.TEXTURE_2D,q,Pt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?I&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,At,gt.data):e.texImage2D(r.TEXTURE_2D,q,Pt,gt.width,gt.height,0,mt,At,gt.data)}else if(S.isDataArrayTexture)if(Bt){if(ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,lt,Pt,tt.width,tt.height,tt.depth),I)if(S.layerUpdates.size>0){const q=nc(tt.width,tt.height,S.format,S.type);for(const j of S.layerUpdates){const ft=tt.data.subarray(j*q/tt.data.BYTES_PER_ELEMENT,(j+1)*q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,tt.width,tt.height,1,mt,At,ft)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,At,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,tt.width,tt.height,tt.depth,0,mt,At,tt.data);else if(S.isData3DTexture)Bt?(ae&&e.texStorage3D(r.TEXTURE_3D,lt,Pt,tt.width,tt.height,tt.depth),I&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,At,tt.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,tt.width,tt.height,tt.depth,0,mt,At,tt.data);else if(S.isFramebufferTexture){if(ae)if(Bt)e.texStorage2D(r.TEXTURE_2D,lt,Pt,tt.width,tt.height);else{let q=tt.width,j=tt.height;for(let ft=0;ft<lt;ft++)e.texImage2D(r.TEXTURE_2D,ft,Pt,q,j,0,mt,At,null),q>>=1,j>>=1}}else if(qt.length>0){if(Bt&&ae){const q=Tt(qt[0]);e.texStorage2D(r.TEXTURE_2D,lt,Pt,q.width,q.height)}for(let q=0,j=qt.length;q<j;q++)gt=qt[q],Bt?I&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,mt,At,gt):e.texImage2D(r.TEXTURE_2D,q,Pt,mt,At,gt);S.generateMipmaps=!1}else if(Bt){if(ae){const q=Tt(tt);e.texStorage2D(r.TEXTURE_2D,lt,Pt,q.width,q.height)}I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,mt,At,tt)}else e.texImage2D(r.TEXTURE_2D,0,Pt,mt,At,tt);m(S)&&p($),Mt.__version=K.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function it(R,S,z){if(S.image.length!==6)return;const $=zt(R,S),J=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+z);const K=n.get(J);if(J.version!==K.__version||$===!0){e.activeTexture(r.TEXTURE0+z);const Mt=Vt.getPrimaries(Vt.workingColorSpace),ht=S.colorSpace===Wn?null:Vt.getPrimaries(S.colorSpace),pt=S.colorSpace===Wn||Mt===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const jt=S.isCompressedTexture||S.image[0].isCompressedTexture,tt=S.image[0]&&S.image[0].isDataTexture,mt=[];for(let j=0;j<6;j++)!jt&&!tt?mt[j]=_(S.image[j],!0,i.maxCubemapSize):mt[j]=tt?S.image[j].image:S.image[j],mt[j]=he(S,mt[j]);const At=mt[0],Pt=s.convert(S.format,S.colorSpace),gt=s.convert(S.type),qt=M(S.internalFormat,Pt,gt,S.colorSpace),Bt=S.isVideoTexture!==!0,ae=K.__version===void 0||$===!0,I=J.dataReady;let lt=C(S,At);Ct(r.TEXTURE_CUBE_MAP,S);let q;if(jt){Bt&&ae&&e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,qt,At.width,At.height);for(let j=0;j<6;j++){q=mt[j].mipmaps;for(let ft=0;ft<q.length;ft++){const ut=q[ft];S.format!==ln?Pt!==null?Bt?I&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ut.width,ut.height,Pt,ut.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,qt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,ut.width,ut.height,Pt,gt,ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,qt,ut.width,ut.height,0,Pt,gt,ut.data)}}}else{if(q=S.mipmaps,Bt&&ae){q.length>0&&lt++;const j=Tt(mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,qt,j.width,j.height)}for(let j=0;j<6;j++)if(tt){Bt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mt[j].width,mt[j].height,Pt,gt,mt[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,mt[j].width,mt[j].height,0,Pt,gt,mt[j].data);for(let ft=0;ft<q.length;ft++){const Ut=q[ft].image[j].image;Bt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Ut.width,Ut.height,Pt,gt,Ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,qt,Ut.width,Ut.height,0,Pt,gt,Ut.data)}}else{Bt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Pt,gt,mt[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,Pt,gt,mt[j]);for(let ft=0;ft<q.length;ft++){const ut=q[ft];Bt?I&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Pt,gt,ut.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,qt,Pt,gt,ut.image[j])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),K.__version=J.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function yt(R,S,z,$,J,K){const Mt=s.convert(z.format,z.colorSpace),ht=s.convert(z.type),pt=M(z.internalFormat,Mt,ht,z.colorSpace),jt=n.get(S),tt=n.get(z);if(tt.__renderTarget=S,!jt.__hasExternalTextures){const mt=Math.max(1,S.width>>K),At=Math.max(1,S.height>>K);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,K,pt,mt,At,S.depth,0,Mt,ht,null):e.texImage2D(J,K,pt,mt,At,0,Mt,ht,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),Xt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,J,tt.__webglTexture,0,Wt(S)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,J,tt.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(R,S,z){if(r.bindRenderbuffer(r.RENDERBUFFER,R),S.depthBuffer){const $=S.depthTexture,J=$&&$.isDepthTexture?$.type:null,K=v(S.stencilBuffer,J),Mt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=Wt(S);Xt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht,K,S.width,S.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,K,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,K,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,R)}else{const $=S.textures;for(let J=0;J<$.length;J++){const K=$[J],Mt=s.convert(K.format,K.colorSpace),ht=s.convert(K.type),pt=M(K.internalFormat,Mt,ht,K.colorSpace),jt=Wt(S);z&&Xt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,jt,pt,S.width,S.height):Xt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,jt,pt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,pt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Rt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const J=$.__webglTexture,K=Wt(S);if(S.depthTexture.format===Xi)Xt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(S.depthTexture.format===Ji)Xt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Nt(R){const S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=$}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Rt(S.__webglFramebuffer,R)}else if(z){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=r.createRenderbuffer(),ct(S.__webglDepthbuffer[$],R,!1);else{const J=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ct(S.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,J)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ht(R,S,z){const $=n.get(R);S!==void 0&&yt($.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Nt(R)}function fe(R){const S=R.texture,z=n.get(R),$=n.get(S);R.addEventListener("dispose",A);const J=R.textures,K=R.isWebGLCubeRenderTarget===!0,Mt=J.length>1;if(Mt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=S.version,a.memory.textures++),K){z.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ht]=[];for(let pt=0;pt<S.mipmaps.length;pt++)z.__webglFramebuffer[ht][pt]=r.createFramebuffer()}else z.__webglFramebuffer[ht]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)z.__webglFramebuffer[ht]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(Mt)for(let ht=0,pt=J.length;ht<pt;ht++){const jt=n.get(J[ht]);jt.__webglTexture===void 0&&(jt.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&Xt(R)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ht=0;ht<J.length;ht++){const pt=J[ht];z.__webglColorRenderbuffer[ht]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[ht]);const jt=s.convert(pt.format,pt.colorSpace),tt=s.convert(pt.type),mt=M(pt.internalFormat,jt,tt,pt.colorSpace,R.isXRRenderTarget===!0),At=Wt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,At,mt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,z.__webglColorRenderbuffer[ht])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Ct(r.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)yt(z.__webglFramebuffer[ht][pt],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,pt);else yt(z.__webglFramebuffer[ht],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ht=0,pt=J.length;ht<pt;ht++){const jt=J[ht],tt=n.get(jt);e.bindTexture(r.TEXTURE_2D,tt.__webglTexture),Ct(r.TEXTURE_2D,jt),yt(z.__webglFramebuffer,R,jt,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,0),m(jt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ht=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ht,$.__webglTexture),Ct(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)yt(z.__webglFramebuffer[pt],R,S,r.COLOR_ATTACHMENT0,ht,pt);else yt(z.__webglFramebuffer,R,S,r.COLOR_ATTACHMENT0,ht,0);m(S)&&p(ht),e.unbindTexture()}R.depthBuffer&&Nt(R)}function $t(R){const S=R.textures;for(let z=0,$=S.length;z<$;z++){const J=S[z];if(m(J)){const K=x(R),Mt=n.get(J).__webglTexture;e.bindTexture(K,Mt),p(K),e.unbindTexture()}}}const ge=[],F=[];function en(R){if(R.samples>0){if(Xt(R)===!1){const S=R.textures,z=R.width,$=R.height;let J=r.COLOR_BUFFER_BIT;const K=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=n.get(R),ht=S.length>1;if(ht)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),ht){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const jt=n.get(S[pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,jt,0)}r.blitFramebuffer(0,0,z,$,0,0,z,$,J,r.NEAREST),l===!0&&(ge.length=0,F.length=0,ge.push(r.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ge.push(K),F.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ht)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);const jt=n.get(S[pt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,jt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Wt(R){return Math.min(i.maxSamples,R.samples)}function Xt(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Et(R){const S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function he(R,S){const z=R.colorSpace,$=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Be&&z!==Wn&&(Vt.getTransfer(z)===ne?($!==ln||J!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=Ht,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Xt}function V0(r,t){function e(n,i=Wn){let s;const a=Vt.getTransfer(i);if(n===jn)return r.UNSIGNED_BYTE;if(n===bo)return r.UNSIGNED_SHORT_4_4_4_4;if(n===So)return r.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return r.BYTE;if(n===Kc)return r.SHORT;if(n===Ps)return r.UNSIGNED_SHORT;if(n===Mo)return r.INT;if(n===Si)return r.UNSIGNED_INT;if(n===$e)return r.FLOAT;if(n===Qe)return r.HALF_FLOAT;if(n===jc)return r.ALPHA;if(n===Zc)return r.RGB;if(n===ln)return r.RGBA;if(n===Jc)return r.LUMINANCE;if(n===Qc)return r.LUMINANCE_ALPHA;if(n===Xi)return r.DEPTH_COMPONENT;if(n===Ji)return r.DEPTH_STENCIL;if(n===wo)return r.RED;if(n===To)return r.RED_INTEGER;if(n===th)return r.RG;if(n===Eo)return r.RG_INTEGER;if(n===Ao)return r.RGBA_INTEGER;if(n===br||n===Sr||n===wr||n===Tr)if(a===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===br)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===br)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===Oa||n===za||n===Ha)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Va||n===Wa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ga||n===Va)return a===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Ka||n===$a||n===ja||n===Za||n===Ja||n===Qa||n===to||n===eo||n===no||n===io||n===so)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xa)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===to)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===no)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===io)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===so)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===ro||n===ao)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Er)return a===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ro)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ao)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===oo||n===lo||n===co)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Er)return s.COMPRESSED_RED_RGTC1_EXT;if(n===oo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===co)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class W0 extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Kt extends ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const X0={type:"move"};class da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y0=`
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

}`;class K0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new we,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:q0,fragmentShader:Y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new X(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $0 extends as{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new K0,m=e.getContextAttributes();let p=null,x=null;const M=[],v=[],C=new nt;let E=null;const A=new ke;A.viewport=new Jt;const T=new ke;T.viewport=new Jt;const b=[A,T],y=new W0;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=M[Y];return it===void 0&&(it=new da,M[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=M[Y];return it===void 0&&(it=new da,M[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=M[Y];return it===void 0&&(it=new da,M[Y]=it),it.getHandSpace()};function U(Y){const it=v.indexOf(Y.inputSource);if(it===-1)return;const yt=M[it];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<M.length;Y++){const it=v[Y];it!==null&&(v[Y]=null,M[Y].disconnect(it))}L=null,k=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,x=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",B),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new yn(f.framebufferWidth,f.framebufferHeight,{format:ln,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,yt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Ji:Xi,yt=m.stencil?Zi:Si);const Rt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Rt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new yn(d.textureWidth,d.textureHeight,{format:ln,type:jn,depthTexture:new gh(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(Y){for(let it=0;it<Y.removed.length;it++){const yt=Y.removed[it],ct=v.indexOf(yt);ct>=0&&(v[ct]=null,M[ct].disconnect(yt))}for(let it=0;it<Y.added.length;it++){const yt=Y.added[it];let ct=v.indexOf(yt);if(ct===-1){for(let Nt=0;Nt<M.length;Nt++)if(Nt>=v.length){v.push(yt),ct=Nt;break}else if(v[Nt]===null){v[Nt]=yt,ct=Nt;break}if(ct===-1)break}const Rt=M[ct];Rt&&Rt.connect(yt)}}const O=new P,Z=new P;function W(Y,it,yt){O.setFromMatrixPosition(it.matrixWorld),Z.setFromMatrixPosition(yt.matrixWorld);const ct=O.distanceTo(Z),Rt=it.projectionMatrix.elements,Nt=yt.projectionMatrix.elements,Ht=Rt[14]/(Rt[10]-1),fe=Rt[14]/(Rt[10]+1),$t=(Rt[9]+1)/Rt[5],ge=(Rt[9]-1)/Rt[5],F=(Rt[8]-1)/Rt[0],en=(Nt[8]+1)/Nt[0],Wt=Ht*F,Xt=Ht*en,Et=ct/(-F+en),he=Et*-F;if(it.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(he),Y.translateZ(Et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Rt[10]===-1)Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Tt=Ht+Et,R=fe+Et,S=Wt-he,z=Xt+(ct-he),$=$t*fe/R*Tt,J=ge*fe/R*Tt;Y.projectionMatrix.makePerspective(S,z,$,J,Tt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let it=Y.near,yt=Y.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),y.near=T.near=A.near=it,y.far=T.far=A.far=yt,(L!==y.near||k!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,k=y.far),A.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,y.layers.mask=A.layers.mask|T.layers.mask;const ct=Y.parent,Rt=y.cameras;st(y,ct);for(let Nt=0;Nt<Rt.length;Nt++)st(Rt[Nt],ct);Rt.length===2?W(y,A,T):y.projectionMatrix.copy(A.projectionMatrix),ot(Y,y,ct)};function ot(Y,it,yt){yt===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let St=null;function Ct(Y,it){if(h=it.getViewerPose(c||a),g=it,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let Nt=0;Nt<yt.length;Nt++){const Ht=yt[Nt];let fe=null;if(f!==null)fe=f.getViewport(Ht);else{const ge=u.getViewSubImage(d,Ht);fe=ge.viewport,Nt===0&&(t.setRenderTargetTextures(x,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(x))}let $t=b[Nt];$t===void 0&&($t=new ke,$t.layers.enable(Nt),$t.viewport=new Jt,b[Nt]=$t),$t.matrix.fromArray(Ht.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Ht.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(fe.x,fe.y,fe.width,fe.height),Nt===0&&(y.matrix.copy($t.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push($t)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Nt=u.getDepthInformation(yt[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(t,Nt,i.renderState)}}for(let yt=0;yt<M.length;yt++){const ct=v[yt],Rt=M[yt];ct!==null&&Rt!==void 0&&Rt.update(ct,it,c||a)}St&&St(Y,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const zt=new mh;zt.setAnimationLoop(Ct),this.setAnimationLoop=function(Y){St=Y},this.dispose=function(){}}}const gi=new tn,j0=new Lt;function Z0(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ie&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ie&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(j0.makeRotationFromEuler(gi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ie&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function J0(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=i[x.id];v===void 0&&(g(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",m));const C=M.program;n.updateUBOMapping(x,C);const E=t.render.frame;s[x.id]!==E&&(d(x),s[x.id]=E)}function h(x){const M=u();x.__bindingPointIndex=M;const v=r.createBuffer(),C=x.__size,E=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,C,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=i[x.id],v=x.uniforms,C=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let E=0,A=v.length;E<A;E++){const T=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,y=T.length;b<y;b++){const L=T[b];if(f(L,E,b,C)===!0){const k=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let B=0;for(let V=0;V<U.length;V++){const O=U[V],Z=_(O);typeof O=="number"||typeof O=="boolean"?(L.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,k+B,L.__data)):O.isMatrix3?(L.__data[0]=O.elements[0],L.__data[1]=O.elements[1],L.__data[2]=O.elements[2],L.__data[3]=0,L.__data[4]=O.elements[3],L.__data[5]=O.elements[4],L.__data[6]=O.elements[5],L.__data[7]=0,L.__data[8]=O.elements[6],L.__data[9]=O.elements[7],L.__data[10]=O.elements[8],L.__data[11]=0):(O.toArray(L.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,M,v,C){const E=x.value,A=M+"_"+v;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{const T=C[A];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return C[A]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(x){const M=x.uniforms;let v=0;const C=16;for(let A=0,T=M.length;A<T;A++){const b=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,L=b.length;y<L;y++){const k=b[y],U=Array.isArray(k.value)?k.value:[k.value];for(let B=0,V=U.length;B<V;B++){const O=U[B],Z=_(O),W=v%C,st=W%Z.boundary,ot=W+st;v+=st,ot!==0&&C-ot<Z.storage&&(v+=C-ot),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=Z.storage}}}const E=v%C;return E>0&&(v+=C-E),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Q0{constructor(t={}){const{canvas:e=Bu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=li,this.toneMappingExposure=1;const v=this;let C=!1,E=0,A=0,T=null,b=-1,y=null;const L=new Jt,k=new Jt;let U=null;const B=new Q(0);let V=0,O=e.width,Z=e.height,W=1,st=null,ot=null;const St=new Jt(0,0,O,Z),Ct=new Jt(0,0,O,Z);let zt=!1;const Y=new Ro;let it=!1,yt=!1;const ct=new Lt,Rt=new Lt,Nt=new P,Ht=new Jt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function ge(){return T===null?W:1}let F=n;function en(w,D){return e.getContext(w,D)}try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xo}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){const D="webgl2";if(F=en(D,w),F===null)throw en(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Wt,Xt,Et,he,Tt,R,S,z,$,J,K,Mt,ht,pt,jt,tt,mt,At,Pt,gt,qt,Bt,ae,I;function lt(){Wt=new sm(F),Wt.init(),Bt=new V0(F,Wt),Xt=new Jp(F,Wt,t,Bt),Et=new z0(F,Wt),Xt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),he=new om(F),Tt=new T0,R=new G0(F,Wt,Et,Tt,Xt,Bt,he),S=new tm(v),z=new im(v),$=new fd(F),ae=new jp(F,$),J=new rm(F,$,he,ae),K=new cm(F,J,$,he),Pt=new lm(F,Xt,R),tt=new Qp(Tt),Mt=new w0(v,S,z,Wt,Xt,ae,tt),ht=new Z0(v,Tt),pt=new A0,jt=new D0(Wt),At=new $p(v,S,z,Et,K,f,l),mt=new B0(v,K,Xt),I=new J0(F,he,Xt,Et),gt=new Zp(F,Wt,he),qt=new am(F,Wt,he),he.programs=Mt.programs,v.capabilities=Xt,v.extensions=Wt,v.properties=Tt,v.renderLists=pt,v.shadowMap=mt,v.state=Et,v.info=he}lt();const q=new $0(v,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Wt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Wt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(O,Z,!1))},this.getSize=function(w){return w.set(O,Z)},this.setSize=function(w,D,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,Z=D,e.width=Math.floor(w*W),e.height=Math.floor(D*W),H===!0&&(e.style.width=w+"px",e.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(O*W,Z*W).floor()},this.setDrawingBufferSize=function(w,D,H){O=w,Z=D,W=H,e.width=Math.floor(w*H),e.height=Math.floor(D*H),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(St)},this.setViewport=function(w,D,H,G){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,D,H,G),Et.viewport(L.copy(St).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Ct)},this.setScissor=function(w,D,H,G){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,D,H,G),Et.scissor(k.copy(Ct).multiplyScalar(W).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(w){Et.setScissorTest(zt=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(w=!0,D=!0,H=!0){let G=0;if(w){let N=!1;if(T!==null){const et=T.texture.format;N=et===Ao||et===Eo||et===To}if(N){const et=T.texture.type,dt=et===jn||et===Si||et===Ps||et===Zi||et===bo||et===So,_t=At.getClearColor(),vt=At.getClearAlpha(),It=_t.r,kt=_t.g,xt=_t.b;dt?(g[0]=It,g[1]=kt,g[2]=xt,g[3]=vt,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=It,_[1]=kt,_[2]=xt,_[3]=vt,F.clearBufferiv(F.COLOR,0,_))}else G|=F.COLOR_BUFFER_BIT}D&&(G|=F.DEPTH_BUFFER_BIT),H&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),pt.dispose(),jt.dispose(),Tt.dispose(),S.dispose(),z.dispose(),K.dispose(),ae.dispose(),I.dispose(),Mt.dispose(),q.dispose(),q.removeEventListener("sessionstart",$o),q.removeEventListener("sessionend",jo),hi.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=he.autoReset,D=mt.enabled,H=mt.autoUpdate,G=mt.needsUpdate,N=mt.type;lt(),he.autoReset=w,mt.enabled=D,mt.autoUpdate=H,mt.needsUpdate=G,mt.type=N}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ut(w){const D=w.target;D.removeEventListener("dispose",Ut),me(D)}function me(w){De(w),Tt.remove(w)}function De(w){const D=Tt.get(w).programs;D!==void 0&&(D.forEach(function(H){Mt.releaseProgram(H)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,H,G,N,et){D===null&&(D=fe);const dt=N.isMesh&&N.matrixWorld.determinant()<0,_t=kh(w,D,H,G,N);Et.setMaterial(G,dt);let vt=H.index,It=1;if(G.wireframe===!0){if(vt=J.getWireframeAttribute(H),vt===void 0)return;It=2}const kt=H.drawRange,xt=H.attributes.position;let Zt=kt.start*It,oe=(kt.start+kt.count)*It;et!==null&&(Zt=Math.max(Zt,et.start*It),oe=Math.min(oe,(et.start+et.count)*It)),vt!==null?(Zt=Math.max(Zt,0),oe=Math.min(oe,vt.count)):xt!=null&&(Zt=Math.max(Zt,0),oe=Math.min(oe,xt.count));const ue=oe-Zt;if(ue<0||ue===1/0)return;ae.setup(N,G,_t,H,vt);let Xe,Qt=gt;if(vt!==null&&(Xe=$.get(vt),Qt=qt,Qt.setIndex(Xe)),N.isMesh)G.wireframe===!0?(Et.setLineWidth(G.wireframeLinewidth*ge()),Qt.setMode(F.LINES)):Qt.setMode(F.TRIANGLES);else if(N.isLine){let bt=G.linewidth;bt===void 0&&(bt=1),Et.setLineWidth(bt*ge()),N.isLineSegments?Qt.setMode(F.LINES):N.isLineLoop?Qt.setMode(F.LINE_LOOP):Qt.setMode(F.LINE_STRIP)}else N.isPoints?Qt.setMode(F.POINTS):N.isSprite&&Qt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const bt=N._multiDrawStarts,Un=N._multiDrawCounts,te=N._multiDrawCount,un=vt?$.get(vt).bytesPerElement:1,Ei=Tt.get(G).currentProgram.getUniforms();for(let je=0;je<te;je++)Ei.setValue(F,"_gl_DrawID",je),Qt.render(bt[je]/un,Un[je])}else if(N.isInstancedMesh)Qt.renderInstances(Zt,ue,N.count);else if(H.isInstancedBufferGeometry){const bt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Un=Math.min(H.instanceCount,bt);Qt.renderInstances(Zt,ue,Un)}else Qt.render(Zt,ue)};function ee(w,D,H){w.transparent===!0&&w.side===Re&&w.forceSinglePass===!1?(w.side=Ie,w.needsUpdate=!0,zs(w,D,H),w.side=An,w.needsUpdate=!0,zs(w,D,H),w.side=Re):zs(w,D,H)}this.compile=function(w,D,H=null){H===null&&(H=w),p=jt.get(H),p.init(D),M.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==H&&w.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const G=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const et=N.material;if(et)if(Array.isArray(et))for(let dt=0;dt<et.length;dt++){const _t=et[dt];ee(_t,H,N),G.add(_t)}else ee(et,H,N),G.add(et)}),M.pop(),p=null,G},this.compileAsync=function(w,D,H=null){const G=this.compile(w,D,H);return new Promise(N=>{function et(){if(G.forEach(function(dt){Tt.get(dt).currentProgram.isReady()&&G.delete(dt)}),G.size===0){N(w);return}setTimeout(et,10)}Wt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let hn=null;function Nn(w){hn&&hn(w)}function $o(){hi.stop()}function jo(){hi.start()}const hi=new mh;hi.setAnimationLoop(Nn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(w){hn=w,q.setAnimationLoop(w),w===null?hi.stop():hi.start()},q.addEventListener("sessionstart",$o),q.addEventListener("sessionend",jo),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(D),D=q.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,D,T),p=jt.get(w,M.length),p.init(D),M.push(p),Rt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(Rt),yt=this.localClippingEnabled,it=tt.init(this.clippingPlanes,yt),m=pt.get(w,x.length),m.init(),x.push(m),q.enabled===!0&&q.isPresenting===!0){const et=v.xr.getDepthSensingMesh();et!==null&&Br(et,D,-1/0,v.sortObjects)}Br(w,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(st,ot),$t=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,$t&&At.addToRenderList(m,w),this.info.render.frame++,it===!0&&tt.beginShadows();const H=p.state.shadowsArray;mt.render(H,w,D),it===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,N=m.transmissive;if(p.setupLights(),D.isArrayCamera){const et=D.cameras;if(N.length>0)for(let dt=0,_t=et.length;dt<_t;dt++){const vt=et[dt];Jo(G,N,w,vt)}$t&&At.render(w);for(let dt=0,_t=et.length;dt<_t;dt++){const vt=et[dt];Zo(m,w,vt,vt.viewport)}}else N.length>0&&Jo(G,N,w,D),$t&&At.render(w),Zo(m,w,D);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(v,w,D),ae.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],it===!0&&tt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Br(w,D,H,G){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){G&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);const dt=K.update(w),_t=w.material;_t.visible&&m.push(w,dt,_t,H,Ht.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const dt=K.update(w),_t=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ht.copy(dt.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(_t)){const vt=dt.groups;for(let It=0,kt=vt.length;It<kt;It++){const xt=vt[It],Zt=_t[xt.materialIndex];Zt&&Zt.visible&&m.push(w,dt,Zt,H,Ht.z,xt)}}else _t.visible&&m.push(w,dt,_t,H,Ht.z,null)}}const et=w.children;for(let dt=0,_t=et.length;dt<_t;dt++)Br(et[dt],D,H,G)}function Zo(w,D,H,G){const N=w.opaque,et=w.transmissive,dt=w.transparent;p.setupLightsView(H),it===!0&&tt.setGlobalState(v.clippingPlanes,H),G&&Et.viewport(L.copy(G)),N.length>0&&Os(N,D,H),et.length>0&&Os(et,D,H),dt.length>0&&Os(dt,D,H),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Jo(w,D,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new yn(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Qe:jn,minFilter:Tn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));const et=p.state.transmissionRenderTarget[G.id],dt=G.viewport||L;et.setSize(dt.z,dt.w);const _t=v.getRenderTarget();v.setRenderTarget(et),v.getClearColor(B),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),$t&&At.render(H);const vt=v.toneMapping;v.toneMapping=li;const It=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),it===!0&&tt.setGlobalState(v.clippingPlanes,G),Os(w,H,G),R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let xt=0,Zt=D.length;xt<Zt;xt++){const oe=D[xt],ue=oe.object,Xe=oe.geometry,Qt=oe.material,bt=oe.group;if(Qt.side===Re&&ue.layers.test(G.layers)){const Un=Qt.side;Qt.side=Ie,Qt.needsUpdate=!0,Qo(ue,H,G,Xe,Qt,bt),Qt.side=Un,Qt.needsUpdate=!0,kt=!0}}kt===!0&&(R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et))}v.setRenderTarget(_t),v.setClearColor(B,V),It!==void 0&&(G.viewport=It),v.toneMapping=vt}function Os(w,D,H){const G=D.isScene===!0?D.overrideMaterial:null;for(let N=0,et=w.length;N<et;N++){const dt=w[N],_t=dt.object,vt=dt.geometry,It=G===null?dt.material:G,kt=dt.group;_t.layers.test(H.layers)&&Qo(_t,D,H,vt,It,kt)}}function Qo(w,D,H,G,N,et){w.onBeforeRender(v,D,H,G,N,et),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(v,D,H,G,w,et),N.transparent===!0&&N.side===Re&&N.forceSinglePass===!1?(N.side=Ie,N.needsUpdate=!0,v.renderBufferDirect(H,D,G,N,w,et),N.side=An,N.needsUpdate=!0,v.renderBufferDirect(H,D,G,N,w,et),N.side=Re):v.renderBufferDirect(H,D,G,N,w,et),w.onAfterRender(v,D,H,G,N,et)}function zs(w,D,H){D.isScene!==!0&&(D=fe);const G=Tt.get(w),N=p.state.lights,et=p.state.shadowsArray,dt=N.state.version,_t=Mt.getParameters(w,N.state,et,D,H),vt=Mt.getProgramCacheKey(_t);let It=G.programs;G.environment=w.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",Ut),It=new Map,G.programs=It);let kt=It.get(vt);if(kt!==void 0){if(G.currentProgram===kt&&G.lightsStateVersion===dt)return el(w,_t),kt}else _t.uniforms=Mt.getUniforms(w),w.onBeforeCompile(_t,v),kt=Mt.acquireProgram(_t,vt),It.set(vt,kt),G.uniforms=_t.uniforms;const xt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(xt.clippingPlanes=tt.uniform),el(w,_t),G.needsLights=Bh(w),G.lightsStateVersion=dt,G.needsLights&&(xt.ambientLightColor.value=N.state.ambient,xt.lightProbe.value=N.state.probe,xt.directionalLights.value=N.state.directional,xt.directionalLightShadows.value=N.state.directionalShadow,xt.spotLights.value=N.state.spot,xt.spotLightShadows.value=N.state.spotShadow,xt.rectAreaLights.value=N.state.rectArea,xt.ltc_1.value=N.state.rectAreaLTC1,xt.ltc_2.value=N.state.rectAreaLTC2,xt.pointLights.value=N.state.point,xt.pointLightShadows.value=N.state.pointShadow,xt.hemisphereLights.value=N.state.hemi,xt.directionalShadowMap.value=N.state.directionalShadowMap,xt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,xt.spotShadowMap.value=N.state.spotShadowMap,xt.spotLightMatrix.value=N.state.spotLightMatrix,xt.spotLightMap.value=N.state.spotLightMap,xt.pointShadowMap.value=N.state.pointShadowMap,xt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=kt,G.uniformsList=null,kt}function tl(w){if(w.uniformsList===null){const D=w.currentProgram.getUniforms();w.uniformsList=Ar.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function el(w,D){const H=Tt.get(w);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function kh(w,D,H,G,N){D.isScene!==!0&&(D=fe),R.resetTextureUnits();const et=D.fog,dt=G.isMeshStandardMaterial?D.environment:null,_t=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Be,vt=(G.isMeshStandardMaterial?z:S).get(G.envMap||dt),It=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),xt=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,oe=!!H.morphAttributes.color;let ue=li;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ue=v.toneMapping);const Xe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qt=Xe!==void 0?Xe.length:0,bt=Tt.get(G),Un=p.state.lights;if(it===!0&&(yt===!0||w!==y)){const nn=w===y&&G.id===b;tt.setState(G,w,nn)}let te=!1;G.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Un.state.version||bt.outputColorSpace!==_t||N.isBatchedMesh&&bt.batching===!1||!N.isBatchedMesh&&bt.batching===!0||N.isBatchedMesh&&bt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&bt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&bt.instancing===!1||!N.isInstancedMesh&&bt.instancing===!0||N.isSkinnedMesh&&bt.skinning===!1||!N.isSkinnedMesh&&bt.skinning===!0||N.isInstancedMesh&&bt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&bt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&bt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&bt.instancingMorph===!1&&N.morphTexture!==null||bt.envMap!==vt||G.fog===!0&&bt.fog!==et||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==tt.numPlanes||bt.numIntersection!==tt.numIntersection)||bt.vertexAlphas!==It||bt.vertexTangents!==kt||bt.morphTargets!==xt||bt.morphNormals!==Zt||bt.morphColors!==oe||bt.toneMapping!==ue||bt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,bt.__version=G.version);let un=bt.currentProgram;te===!0&&(un=zs(G,D,N));let Ei=!1,je=!1,hs=!1;const de=un.getUniforms(),bn=bt.uniforms;if(Et.useProgram(un.program)&&(Ei=!0,je=!0,hs=!0),G.id!==b&&(b=G.id,je=!0),Ei||y!==w){Et.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),zu(ct),Hu(ct),de.setValue(F,"projectionMatrix",ct)):de.setValue(F,"projectionMatrix",w.projectionMatrix),de.setValue(F,"viewMatrix",w.matrixWorldInverse);const Zn=de.map.cameraPosition;Zn!==void 0&&Zn.setValue(F,Nt.setFromMatrixPosition(w.matrixWorld)),Xt.logarithmicDepthBuffer&&de.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,je=!0,hs=!0)}if(N.isSkinnedMesh){de.setOptional(F,N,"bindMatrix"),de.setOptional(F,N,"bindMatrixInverse");const nn=N.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),de.setValue(F,"boneTexture",nn.boneTexture,R))}N.isBatchedMesh&&(de.setOptional(F,N,"batchingTexture"),de.setValue(F,"batchingTexture",N._matricesTexture,R),de.setOptional(F,N,"batchingIdTexture"),de.setValue(F,"batchingIdTexture",N._indirectTexture,R),de.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&de.setValue(F,"batchingColorTexture",N._colorsTexture,R));const us=H.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&Pt.update(N,H,un),(je||bt.receiveShadow!==N.receiveShadow)&&(bt.receiveShadow=N.receiveShadow,de.setValue(F,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(bn.envMap.value=vt,bn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null&&(bn.envMapIntensity.value=D.environmentIntensity),je&&(de.setValue(F,"toneMappingExposure",v.toneMappingExposure),bt.needsLights&&Fh(bn,hs),et&&G.fog===!0&&ht.refreshFogUniforms(bn,et),ht.refreshMaterialUniforms(bn,G,W,Z,p.state.transmissionRenderTarget[w.id]),Ar.upload(F,tl(bt),bn,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ar.upload(F,tl(bt),bn,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(F,"center",N.center),de.setValue(F,"modelViewMatrix",N.modelViewMatrix),de.setValue(F,"normalMatrix",N.normalMatrix),de.setValue(F,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const nn=G.uniformsGroups;for(let Zn=0,Jn=nn.length;Zn<Jn;Zn++){const nl=nn[Zn];I.update(nl,un),I.bind(nl,un)}}return un}function Fh(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Bh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,D,H){Tt.get(w.texture).__webglTexture=D,Tt.get(w.depthTexture).__webglTexture=H;const G=Tt.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){const H=Tt.get(w);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,H=0){T=w,E=D,A=H;let G=!0,N=null,et=!1,dt=!1;if(w){const vt=Tt.get(w);if(vt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(F.FRAMEBUFFER,null),G=!1;else if(vt.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(vt.__hasExternalTextures)R.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const xt=w.depthTexture;if(vt.__boundDepthTexture!==xt){if(xt!==null&&Tt.has(xt)&&(w.width!==xt.image.width||w.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(dt=!0);const kt=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[D])?N=kt[D][H]:N=kt[D],et=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?N=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[H]:N=kt,L.copy(w.viewport),k.copy(w.scissor),U=w.scissorTest}else L.copy(St).multiplyScalar(W).floor(),k.copy(Ct).multiplyScalar(W).floor(),U=zt;if(Et.bindFramebuffer(F.FRAMEBUFFER,N)&&G&&Et.drawBuffers(w,N),Et.viewport(L),Et.scissor(k),Et.setScissorTest(U),et){const vt=Tt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,H)}else if(dt){const vt=Tt.get(w.texture),It=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,H||0,It)}b=-1},this.readRenderTargetPixels=function(w,D,H,G,N,et,dt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){Et.bindFramebuffer(F.FRAMEBUFFER,_t);try{const vt=w.texture,It=vt.format,kt=vt.type;if(!Xt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-G&&H>=0&&H<=w.height-N&&F.readPixels(D,H,G,N,Bt.convert(It),Bt.convert(kt),et)}finally{const vt=T!==null?Tt.get(T).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,D,H,G,N,et,dt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){const vt=w.texture,It=vt.format,kt=vt.type;if(!Xt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-G&&H>=0&&H<=w.height-N){Et.bindFramebuffer(F.FRAMEBUFFER,_t);const xt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,xt),F.bufferData(F.PIXEL_PACK_BUFFER,et.byteLength,F.STREAM_READ),F.readPixels(D,H,G,N,Bt.convert(It),Bt.convert(kt),0);const Zt=T!==null?Tt.get(T).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,Zt);const oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ou(F,oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,xt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,et),F.deleteBuffer(xt),F.deleteSync(oe),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,H=0){w.isTexture!==!0&&(bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);const G=Math.pow(2,-H),N=Math.floor(w.image.width*G),et=Math.floor(w.image.height*G),dt=D!==null?D.x:0,_t=D!==null?D.y:0;R.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,dt,_t,N,et),Et.unbindTexture()},this.copyTextureToTexture=function(w,D,H=null,G=null,N=0){w.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],D=arguments[2],N=arguments[3]||0,H=null);let et,dt,_t,vt,It,kt,xt,Zt,oe;const ue=w.isCompressedTexture?w.mipmaps[N]:w.image;H!==null?(et=H.max.x-H.min.x,dt=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,vt=H.min.x,It=H.min.y,kt=H.isBox3?H.min.z:0):(et=ue.width,dt=ue.height,_t=ue.depth||1,vt=0,It=0,kt=0),G!==null?(xt=G.x,Zt=G.y,oe=G.z):(xt=0,Zt=0,oe=0);const Xe=Bt.convert(D.format),Qt=Bt.convert(D.type);let bt;D.isData3DTexture?(R.setTexture3D(D,0),bt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(R.setTexture2DArray(D,0),bt=F.TEXTURE_2D_ARRAY):(R.setTexture2D(D,0),bt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);const Un=F.getParameter(F.UNPACK_ROW_LENGTH),te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),un=F.getParameter(F.UNPACK_SKIP_PIXELS),Ei=F.getParameter(F.UNPACK_SKIP_ROWS),je=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ue.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ue.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vt),F.pixelStorei(F.UNPACK_SKIP_ROWS,It),F.pixelStorei(F.UNPACK_SKIP_IMAGES,kt);const hs=w.isDataArrayTexture||w.isData3DTexture,de=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const bn=Tt.get(w),us=Tt.get(D),nn=Tt.get(bn.__renderTarget),Zn=Tt.get(us.__renderTarget);Et.bindFramebuffer(F.READ_FRAMEBUFFER,nn.__webglFramebuffer),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Jn=0;Jn<_t;Jn++)hs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,N,kt+Jn),w.isDepthTexture?(de&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(D).__webglTexture,N,oe+Jn),F.blitFramebuffer(vt,It,et,dt,xt,Zt,et,dt,F.DEPTH_BUFFER_BIT,F.NEAREST)):de?F.copyTexSubImage3D(bt,N,xt,Zt,oe+Jn,vt,It,et,dt):F.copyTexSubImage2D(bt,N,xt,Zt,oe+Jn,vt,It,et,dt);Et.bindFramebuffer(F.READ_FRAMEBUFFER,null),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else de?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(bt,N,xt,Zt,oe,et,dt,_t,Xe,Qt,ue.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(bt,N,xt,Zt,oe,et,dt,_t,Xe,ue.data):F.texSubImage3D(bt,N,xt,Zt,oe,et,dt,_t,Xe,Qt,ue):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,xt,Zt,et,dt,Xe,Qt,ue.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,xt,Zt,ue.width,ue.height,Xe,ue.data):F.texSubImage2D(F.TEXTURE_2D,N,xt,Zt,et,dt,Xe,Qt,ue);F.pixelStorei(F.UNPACK_ROW_LENGTH,Un),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,un),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ei),F.pixelStorei(F.UNPACK_SKIP_IMAGES,je),N===0&&D.generateMipmaps&&F.generateMipmap(bt),Et.unbindTexture()},this.copyTextureToTexture3D=function(w,D,H=null,G=null,N=0){return w.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,w=arguments[2],D=arguments[3],N=arguments[4]||0),bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,H,G,N)},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Et.unbindTexture()},this.resetState=function(){E=0,A=0,T=null,Et.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}}class Lo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Q(t),this.density=e}clone(){return new Lo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ic extends ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uo,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new P;class Io{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Io(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const sc=new P,rc=new Jt,ac=new Jt,eg=new P,oc=new Lt,lr=new P,fa=new Pn,lc=new Lt,pa=new Ur;class ng extends X{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=al,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lr),this.boundingBox.expandByPoint(lr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lr),this.boundingSphere.expandByPoint(lr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),t.ray.intersectsSphere(fa)!==!1&&(lc.copy(i).invert(),pa.copy(t.ray).applyMatrix4(lc),!(this.boundingBox!==null&&pa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,pa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;rc.fromBufferAttribute(i.attributes.skinIndex,t),ac.fromBufferAttribute(i.attributes.skinWeight,t),sc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=ac.getComponent(s);if(a!==0){const o=rc.getComponent(s);oc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(eg.copy(sc).applyMatrix4(oc),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Mh extends ce{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Do extends we{constructor(t=null,e=1,n=1,i,s,a,o,l,c=We,h=We,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cc=new Lt,ig=new Lt;class No{constructor(t=[],e=[]){this.uuid=xn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Lt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:ig;cc.multiplyMatrices(o,e[s]),cc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new No(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Do(e,t,t,ln,$e);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Mh),this.bones.push(a),this.boneInverses.push(new Lt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class mo extends pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hi=new Lt,hc=new Lt,cr=[],uc=new Rn,sg=new Lt,gs=new X,_s=new Pn;class Sn extends X{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),uc.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),_s.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Hi),hc.multiplyMatrices(n,Hi),gs.matrixWorld=hc,gs.raycast(t,cr);for(let a=0,o=cr.length;a<o;a++){const l=cr[a];l.instanceId=s,l.object=this,e.push(l)}cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Do(new Float32Array(i*this.count),i,this.count,wo,$e));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Uo extends En{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Pr=new P,Lr=new P,dc=new Lt,vs=new Ur,hr=new Pn,ma=new P,fc=new P;class ko extends ce{constructor(t=new be,e=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Pr.fromBufferAttribute(e,i-1),Lr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Pr.distanceTo(Lr);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(i),hr.radius+=s,t.ray.intersectsSphere(hr)===!1)return;dc.copy(i).invert(),vs.copy(t.ray).applyMatrix4(dc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),x=h.getX(_+1),M=ur(this,t,vs,l,p,x);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=ur(this,t,vs,l,_,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=ur(this,t,vs,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=ur(this,t,vs,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ur(r,t,e,n,i,s){const a=r.geometry.attributes.position;if(Pr.fromBufferAttribute(a,i),Lr.fromBufferAttribute(a,s),e.distanceSqToSegment(Pr,Lr,ma,fc)>n)return;ma.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(ma);if(!(l<t.near||l>t.far))return{distance:l,point:fc.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const pc=new P,mc=new P;class bh extends ko{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)pc.fromBufferAttribute(e,i),mc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pc.distanceTo(mc);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rg extends ko{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Fo extends En{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gc=new Lt,go=new Ur,dr=new Pn,fr=new P;class Sh extends ce{constructor(t=new be,e=new Fo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(i),dr.radius+=s,t.ray.intersectsSphere(dr)===!1)return;gc.copy(i).invert(),go.copy(t.ray).applyMatrix4(gc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);fr.fromBufferAttribute(u,m),_c(fr,m,l,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)fr.fromBufferAttribute(u,g),_c(fr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function _c(r,t,e,n,i,s,a){const o=go.distanceSqToPoint(r);if(o<e){const l=new P;go.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ag extends we{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new nt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],s=[],a=[],o=new P,l=new Lt;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ye(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(ye(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bo extends Ln{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class og extends Bo{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Oo(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const pr=new P,ga=new Oo,_a=new Oo,va=new Oo;class lg extends Ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(pr.subVectors(i[0],i[1]).add(i[0]),c=pr);const u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(pr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=pr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ga.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),_a.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),va.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ga.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),_a.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),va.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ga.calc(l),_a.calc(l),va.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vc(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function cg(r,t){const e=1-r;return e*e*t}function hg(r,t){return 2*(1-r)*r*t}function ug(r,t){return r*r*t}function Es(r,t,e,n){return cg(r,t)+hg(r,e)+ug(r,n)}function dg(r,t){const e=1-r;return e*e*e*t}function fg(r,t){const e=1-r;return 3*e*e*r*t}function pg(r,t){return 3*(1-r)*r*r*t}function mg(r,t){return r*r*r*t}function As(r,t,e,n,i){return dg(r,t)+fg(r,e)+pg(r,n)+mg(r,i)}class wh extends Ln{constructor(t=new nt,e=new nt,n=new nt,i=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new nt){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(As(t,i.x,s.x,a.x,o.x),As(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gg extends Ln{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(As(t,i.x,s.x,a.x,o.x),As(t,i.y,s.y,a.y,o.y),As(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Th extends Ln{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _g extends Ln{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends Ln{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Es(t,i.x,s.x,a.x),Es(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vg extends Ln{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Es(t,i.x,s.x,a.x),Es(t,i.y,s.y,a.y),Es(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ah extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(vc(o,l.x,c.x,h.x,u.x),vc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new nt().fromArray(i))}return this}}var xc=Object.freeze({__proto__:null,ArcCurve:og,CatmullRomCurve3:lg,CubicBezierCurve:wh,CubicBezierCurve3:gg,EllipseCurve:Bo,LineCurve:Th,LineCurve3:_g,QuadraticBezierCurve:Eh,QuadraticBezierCurve3:vg,SplineCurve:Ah});class xg extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new xc[i.type]().fromJSON(i))}return this}}class yg extends xg{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Th(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Eh(this.currentPoint.clone(),new nt(t,e),new nt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const o=new wh(this.currentPoint.clone(),new nt(t,e),new nt(n,i),new nt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ah(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){const c=new Bo(t,e,n,i,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zo extends be{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ye(i,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new nt,f=new P,g=new P,_=new P;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){const M=n+x*h*i,v=Math.sin(M),C=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*C,a.push(u.x,u.y,u.z),d.x=x/e,d.y=E/(t.length-1),o.push(d.x,d.y);const A=l[3*E+0]*v,T=l[3*E+1],b=l[3*E+0]*C;c.push(A,T,b)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,C=v,E=v+t.length,A=v+t.length+1,T=v+1;s.push(C,E,T),s.push(A,T,E)}this.setIndex(s),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.points,t.segments,t.phiStart,t.phiLength)}}class Fe extends zo{constructor(t=1,e=1,n=4,i=8){const s=new yg;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Fe(t.radius,t.length,t.capSegments,t.radialSegments)}}class Us extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new P,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wt extends be{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function x(){const v=new P,C=new P;let E=0;const A=(e-t)/n;for(let T=0;T<=s;T++){const b=[],y=T/s,L=y*(e-t)+t;for(let k=0;k<=i;k++){const U=k/i,B=U*l+o,V=Math.sin(B),O=Math.cos(B);C.x=L*V,C.y=-y*n+m,C.z=L*O,u.push(C.x,C.y,C.z),v.set(V,A,O).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-y),b.push(g++)}_.push(b)}for(let T=0;T<i;T++)for(let b=0;b<s;b++){const y=_[b][T],L=_[b+1][T],k=_[b+1][T+1],U=_[b][T+1];(t>0||b!==0)&&(h.push(y,L,U),E+=3),(e>0||b!==s-1)&&(h.push(L,k,U),E+=3)}c.addGroup(p,E,0),p+=E}function M(v){const C=g,E=new nt,A=new P;let T=0;const b=v===!0?t:e,y=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=i;k++){const B=k/i*l+o,V=Math.cos(B),O=Math.sin(B);A.x=b*O,A.y=m*y,A.z=b*V,u.push(A.x,A.y,A.z),d.push(0,y,0),E.x=V*.5+.5,E.y=O*.5*y+.5,f.push(E.x,E.y),g++}for(let k=0;k<i;k++){const U=C+k,B=L+k;v===!0?h.push(B,B+1,U):h.push(B+1,B,U),T+=3}c.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cn extends wt{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new cn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ho extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(s.slice(),3)),this.setAttribute("uv",new re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new P,v=new P,C=new P;for(let E=0;E<e.length;E+=3)f(e[E+0],M),f(e[E+1],v),f(e[E+2],C),l(M,v,C,x)}function l(x,M,v,C){const E=C+1,A=[];for(let T=0;T<=E;T++){A[T]=[];const b=x.clone().lerp(v,T/E),y=M.clone().lerp(v,T/E),L=E-T;for(let k=0;k<=L;k++)k===0&&T===E?A[T][k]=b:A[T][k]=b.clone().lerp(y,k/L)}for(let T=0;T<E;T++)for(let b=0;b<2*(E-T)-1;b++){const y=Math.floor(b/2);b%2===0?(d(A[T][y+1]),d(A[T+1][y]),d(A[T][y])):(d(A[T][y+1]),d(A[T+1][y+1]),d(A[T+1][y]))}}function c(x){const M=new P;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){const x=new P;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=m(x)/2/Math.PI+.5,C=p(x)/Math.PI+.5;a.push(v,1-C)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const M=a[x+0],v=a[x+2],C=a[x+4],E=Math.max(M,v,C),A=Math.min(M,v,C);E>.9&&A<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),C<.2&&(a[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const x=new P,M=new P,v=new P,C=new P,E=new nt,A=new nt,T=new nt;for(let b=0,y=0;b<s.length;b+=9,y+=6){x.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),E.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),T.set(a[y+4],a[y+5]),C.copy(x).add(M).add(v).divideScalar(3);const L=m(C);_(E,y+0,x,L),_(A,y+2,M,L),_(T,y+4,v,L)}}function _(x,M,v,C){C<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.vertices,t.indices,t.radius,t.details)}}class ci extends Ho{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ci(t.radius,t.detail)}}class Me extends be{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const E=C/e;u.x=-t*Math.cos(i+E*s)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(i+E*s)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+v,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],v=h[p][x],C=h[p+1][x],E=h[p+1][x+1];(p!==0||a>0)&&f.push(M,v,E),(p!==n-1||l<Math.PI)&&f.push(v,C,E)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ks extends be{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,x=(i+1)*f+g;a.push(_,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mg extends Le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class rt extends En{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class In extends rt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function mr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function bg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Sg(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function yc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let l=0;l!==t;++l)i[a++]=r[o+l]}return i}function Ch(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push.apply(e,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class Fs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class wg extends Fs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ll:s=t,o=2*e-n;break;case cl:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ll:a=t,l=2*n-e;break;case cl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let C=0;C!==o;++C)s[C]=p*a[h+C]+x*a[c+C]+M*a[l+C]+v*a[u+C];return s}}class Tg extends Fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}}class Eg extends Fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Dn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Eg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wg(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ls:e=this.InterpolantFactoryMethodDiscrete;break;case Is:e=this.InterpolantFactoryMethodLinear;break;case Or:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return Or}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&bg(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Or,s=t.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Is;class ls extends Dn{constructor(t,e,n){super(t,e,n)}}ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ls;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Rh extends Dn{}Rh.prototype.ValueTypeName="color";class es extends Dn{}es.prototype.ValueTypeName="number";class Ag extends Fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(s,0,a,c-o,a,c,l);return s}}class ns extends Dn{InterpolantFactoryMethodLinear(t){return new Ag(this.times,this.values,this.getValueSize(),t)}}ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;class cs extends Dn{constructor(t,e,n){super(t,e,n)}}cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ls;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;class is extends Dn{}is.prototype.ValueTypeName="vector";class Cg{constructor(t="",e=-1,n=[],i=cu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=xn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Pg(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,a=n.length;s!==a;++s)e.push(Dn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=Sg(l);l=yc(l,1,h),c=yc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new es(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];Ch(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],s=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){const M=d[g];m.push(M.time),p.push(M.morphTarget===_?1:0)}i.push(new es(".morphTargetInfluence["+_+"]",m,p))}l=f.length*a}else{const f=".bones["+e[u].name+"]";n(is,f+".position",d,"pos",i),n(ns,f+".quaternion",d,"rot",i),n(is,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Rg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return is;case"color":return Rh;case"quaternion":return ns;case"bool":case"boolean":return ls;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Pg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Rg(r.type);if(r.times===void 0){const e=[],n=[];Ch(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const oi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Lg{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Ig=new Lg;class wi{constructor(t){this.manager=t!==void 0?t:Ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}wi.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hn={};class Dg extends Error{constructor(t,e){super(t),this.response=e}}class Go extends wi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=oi.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Hn[t]!==void 0){Hn[t].push({onLoad:e,onProgress:n,onError:i});return}Hn[t]=[],Hn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Hn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){x();function x(){u.read().then(({done:M,value:v})=>{if(M)p.close();else{_+=v.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let E=0,A=h.length;E<A;E++){const T=h[E];T.onProgress&&T.onProgress(C)}p.enqueue(v),x()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Dg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{oi.add(t,c);const h=Hn[t];delete Hn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Hn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Hn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Ng extends wi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=oi.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const o=Ds("img");function l(){h(),oi.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}}class Ug extends wi{constructor(t){super(t)}load(t,e,n,i){const s=this,a=new Do,o=new Go(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(t,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:on,a.wrapT=c.wrapT!==void 0?c.wrapT:on,a.magFilter=c.magFilter!==void 0?c.magFilter:Pe,a.minFilter=c.minFilter!==void 0?c.minFilter:Pe,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=Tn),c.mipmapCount===1&&(a.minFilter=Pe),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,i),a}}class Ph extends wi{constructor(t){super(t)}load(t,e,n,i){const s=new we,a=new Ng(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Bs extends ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Lh extends Bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xa=new Lt,Mc=new P,bc=new P;class Vo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mc),bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bc),e.updateMatrixWorld(),xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class kg extends Vo{constructor(){super(new ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Qi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Fg extends Bs{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.target=new ce,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new kg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Sc=new Lt,xs=new P,ya=new P;class Bg extends Vo{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(xs),ya.copy(n.position),ya.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ya),n.updateMatrixWorld(),i.makeTranslation(-xs.x,-xs.y,-xs.z),Sc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc)}}class $n extends Bs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Og extends Vo{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wo extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.target=new ce,this.shadow=new Og}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zg extends Bs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Cs{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Hg extends wi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=oi.get(t);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return oi.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),oi.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});oi.add(t,l),s.manager.itemStart(t)}}class Gg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=wc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function wc(){return performance.now()}const Xo="\\[\\]\\.:\\/",Vg=new RegExp("["+Xo+"]","g"),qo="[^"+Xo+"]",Wg="[^"+Xo.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",qo),qg=/(WCOD+)?/.source.replace("WCOD",Wg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qo),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qo),$g=new RegExp("^"+Xg+qg+Yg+Kg+"$"),jg=["material","materials","bones","map"];class Zg{constructor(t,e,n){const i=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class se{constructor(t,e,n){this.path=e,this.parsedPath=n||se.parseTrackName(e),this.node=se.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new se.Composite(t,e,n):new se(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(t){const e=$g.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);jg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=se.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[i];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}se.Composite=Zg;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xo);const Ih={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ti{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Jg=new kr(-1,1,1,-1,0,1);class Qg extends be{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const t_=new Qg;class Yo{constructor(t){this._mesh=new X(t_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class e_ extends Ti{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ns.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Yo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Tc extends Ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class n_ extends Ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class i_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new e_(Ih),this.copyPass.material.blending=Yn,this.clock=new Gg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Tc!==void 0&&(a instanceof Tc?n=!0:a instanceof n_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class s_ extends Ti{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const r_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ss extends Ti{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(s,a,{type:Qe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new yn(s,a,{type:Qe});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new yn(s,a,{type:Qe});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=r_;this.highPassUniforms=Ns.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new nt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ih;this.copyUniforms=Ns.clone(h.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ea,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new Se,this.fsQuad=new Yo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new nt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ss.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ss.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ss.BlurDirectionX=new nt(1,0);ss.BlurDirectionY=new nt(0,1);const a_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class o_ extends Ti{constructor(){super();const t=a_;this.uniforms=Ns.clone(t.uniforms),this.material=new Mg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Yo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Vt.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class l_ extends Ti{constructor(t,e){super(),this.vmScene=t,this.vmCamera=e,this.needsSwap=!1,this.enabled=!0}render(t,e,n){t.setRenderTarget(this.renderToScreen?null:n),t.clearDepth(),t.render(this.vmScene,this.vmCamera)}}const Gi={low:{pixelRatioCap:1,shadowMapSize:512,shadowsEnabled:!1,postProcess:!1,grassCount:240,fernCount:90,far:170,fogScale:1.2},medium:{pixelRatioCap:1.35,shadowMapSize:1024,shadowsEnabled:!0,postProcess:!0,grassCount:460,fernCount:190,far:215,fogScale:1},high:{pixelRatioCap:1.75,shadowMapSize:2048,shadowsEnabled:!0,postProcess:!0,grassCount:680,fernCount:280,far:260,fogScale:.86}};class c_{constructor(t,e="medium"){this.canvas=t,this.quality=Gi[e]?e:"medium",this.renderer=new Q0({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=xe,this.renderer.toneMapping=yo,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=Gi[this.quality].shadowsEnabled,this.renderer.shadowMap.type=Bc,this.renderer.autoClear=!1,this.scene=new ic,this.scene.background=new Q(8168122),this.scene.fog=new Lo(8956346,.0068),this.camera=new ke(70,window.innerWidth/Math.max(1,window.innerHeight),.15,Gi[this.quality].far),this.viewModelScene=new ic,this.viewModelCamera=new ke(62,window.innerWidth/Math.max(1,window.innerHeight),.03,10),this.vmAmbient=new Lh(14215413,5524028,1.05),this.viewModelScene.add(this.vmAmbient),this.vmDir=new Wo(16774365,1.4),this.vmDir.position.set(1.8,3,2.2),this.viewModelScene.add(this.vmDir),this.composer=new i_(this.renderer),this.renderPass=new s_(this.scene,this.camera),this.vmPass=new l_(this.viewModelScene,this.viewModelCamera),this.bloomPass=new ss(new nt(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight)),.24,.45,.9),this.outputPass=new o_,this.composer.addPass(this.renderPass),this.composer.addPass(this.vmPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),this.resize(),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize)}get preset(){return Gi[this.quality]}setEnvironment(t){t&&(this.scene.environment=t,this.scene.environmentIntensity=.78,this.viewModelScene.environment=t,this.viewModelScene.environmentIntensity=.92)}setEnvironmentIntensity(t){this.scene.environmentIntensity=t,this.viewModelScene.environmentIntensity=Math.max(.18,t*1.15)}setQuality(t){if(!Gi[t])return;this.quality=t;const e=Gi[t];this.renderer.shadowMap.enabled=e.shadowsEnabled,this.camera.far=e.far,this.camera.updateProjectionMatrix(),this.resize()}resize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),n=Math.min(window.devicePixelRatio||1,this.preset.pixelRatioCap);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.bloomPass.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.viewModelCamera.aspect=t/e,this.viewModelCamera.updateProjectionMatrix()}updateViewModelLight(t,e,n,i){this.vmAmbient.color.copy(t),this.vmAmbient.groundColor.copy(e),this.vmAmbient.intensity=Math.max(.22,n*.95),this.vmDir.color.copy(i),this.vmDir.intensity=Math.max(.12,n*1.25)}render(t=!0){this.vmPass.enabled=t,this.preset.postProcess?this.composer.render():(this.renderer.clear(!0,!0,!0),this.renderer.render(this.scene,this.camera),t&&(this.renderer.clearDepth(),this.renderer.render(this.viewModelScene,this.viewModelCamera)))}dispose(){window.removeEventListener("resize",this._onResize),this.composer.dispose(),this.renderer.dispose()}}function qe(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ze(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,e}function He(r,t=1,e=1,n=!0){const i=new ag(r);return i.wrapS=Ke,i.wrapT=Ke,i.repeat.set(t,e),n&&(i.colorSpace=xe),i.needsUpdate=!0,i}class h_{constructor(){this.cache=new Map}get(t,e=1,n=1){const i=`${t}:${e}:${n}`;if(this.cache.has(i))return this.cache.get(i);let s;if(this.cache.has(`__base_${t}`)?s=this.cache.get(`__base_${t}`):(s=this._buildBase(t),this.cache.set(`__base_${t}`,s)),e===1&&n===1)return s;const a=s.clone();return a.wrapS=Ke,a.wrapT=Ke,a.repeat.set(e,n),a.needsUpdate=!0,this.cache.set(i,a),a}_buildBase(t){switch(t){case"bark":return this._bark();case"barkBump":return this._barkBump();case"birchBark":return this._birchBark();case"pineNeedles":return this._pineNeedles();case"terrainDetail":return this._terrainDetail();case"rock":return this._rock();case"rockBump":return this._rockBump();case"caveWall":return this._caveWall();case"airplaneMetal":return this._airplaneMetal();case"suitcase":return this._suitcase();case"woodPlank":return this._woodPlank();case"logEnd":return this._logEnd();case"cannibalSkin":return this._cannibalSkin();case"leaf":return this._leaf();case"waterNormal":return this._waterNormal();default:return this._terrainDetail()}}_bark(){const t=ze(256,256),e=t.getContext("2d"),n=qe(101);e.fillStyle="#3b291d",e.fillRect(0,0,256,256);for(let i=0;i<160;i++){const s=n()*256,a=2+n()*8,o=Math.floor(38+n()*44);e.fillStyle=`rgb(${o+18}, ${o}, ${Math.floor(o*.62)})`,e.fillRect(s,0,a,256)}for(let i=0;i<240;i++){const s=n()*256,a=n()*256,o=14+n()*46;e.fillStyle=n()>.35?"rgba(20,12,8,0.55)":"rgba(92,70,48,0.28)",e.fillRect(s,a,1+n()*3,o)}return He(t,1,2,!0)}_barkBump(){const t=ze(128,128),e=t.getContext("2d"),n=qe(102);e.fillStyle="#808080",e.fillRect(0,0,128,128);for(let i=0;i<120;i++){const s=n()*128,a=Math.floor(60+n()*140);e.fillStyle=`rgb(${a},${a},${a})`,e.fillRect(s,0,1+n()*4,128)}return He(t,1,2,!1)}_birchBark(){const t=ze(256,256),e=t.getContext("2d"),n=qe(103);e.fillStyle="#d4d0c5",e.fillRect(0,0,256,256);for(let i=0;i<110;i++){const s=n()*256,a=n()*256,o=10+n()*34,l=2+n()*6;e.fillStyle=n()>.25?"rgba(42,38,34,0.8)":"rgba(96,86,74,0.45)",e.fillRect(s,a,o,l)}return He(t,1,2,!0)}_pineNeedles(){const t=ze(256,256),e=t.getContext("2d"),n=qe(104);e.fillStyle="#335935",e.fillRect(0,0,256,256);for(let i=0;i<900;i++){const s=n()*256,a=n()*256,o=n()*Math.PI*2,l=8+n()*16,c=Math.floor(78+n()*64);e.strokeStyle=`rgb(${Math.floor(c*.56)}, ${c}, ${Math.floor(c*.48)})`,e.lineWidth=2.2,e.beginPath(),e.moveTo(s,a),e.lineTo(s+Math.cos(o)*l,a+Math.sin(o)*l),e.stroke()}return He(t,2,2,!0)}_terrainDetail(){const t=ze(256,256),e=t.getContext("2d"),n=qe(105);e.fillStyle="#d8d8d2",e.fillRect(0,0,256,256);for(let i=0;i<1600;i++){const s=n()*256,a=n()*256,o=1+n()*4.5,l=Math.floor(175+n()*75);e.fillStyle=`rgba(${l},${l},${l-8},0.35)`,e.beginPath(),e.arc(s,a,o,0,Math.PI*2),e.fill()}for(let i=0;i<320;i++){const s=n()*256,a=n()*256;e.strokeStyle=n()>.5?"rgba(92,82,66,0.28)":"rgba(255,250,235,0.22)",e.lineWidth=1,e.beginPath(),e.moveTo(s,a),e.lineTo(s+(n()-.5)*9,a+(n()-.5)*9),e.stroke()}return He(t,26,26,!0)}_rock(){const t=ze(256,256),e=t.getContext("2d"),n=qe(106);e.fillStyle="#5c5f5a",e.fillRect(0,0,256,256);for(let i=0;i<420;i++){const s=n()*256,a=n()*256,o=4+n()*18,l=Math.floor(65+n()*75),c=n()>.84?14:0;e.fillStyle=`rgba(${l-c/2}, ${l+c}, ${l-4}, 0.25)`,e.beginPath(),e.arc(s,a,o,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(24,26,24,0.45)",e.lineWidth=1.5;for(let i=0;i<28;i++){let s=n()*256,a=n()*256;e.beginPath(),e.moveTo(s,a);for(let o=0;o<4;o++)s+=(n()-.5)*32,a+=(n()-.5)*32,e.lineTo(s,a);e.stroke()}return He(t,2,2,!0)}_rockBump(){const t=ze(128,128),e=t.getContext("2d"),n=qe(107);e.fillStyle="#808080",e.fillRect(0,0,128,128);for(let i=0;i<260;i++){const s=Math.floor(40+n()*170);e.fillStyle=`rgba(${s},${s},${s},0.35)`,e.beginPath(),e.arc(n()*128,n()*128,2+n()*12,0,Math.PI*2),e.fill()}return He(t,2,2,!1)}_caveWall(){const t=ze(256,256),e=t.getContext("2d"),n=qe(108);e.fillStyle="#242322",e.fillRect(0,0,256,256);for(let i=0;i<480;i++){const s=Math.floor(22+n()*44);e.fillStyle=`rgba(${s+4},${s+2},${s},0.32)`,e.beginPath(),e.arc(n()*256,n()*256,4+n()*22,0,Math.PI*2),e.fill()}for(let i=0;i<45;i++){e.strokeStyle="rgba(10,10,10,0.65)",e.lineWidth=2,e.beginPath();const s=n()*256,a=n()*256;e.moveTo(s,a),e.lineTo(s+(n()-.5)*44,a+(n()-.5)*44),e.stroke()}return He(t,3,2,!0)}_airplaneMetal(){const t=ze(256,256),e=t.getContext("2d"),n=qe(109);e.fillStyle="#cfd3d4",e.fillRect(0,0,256,256);const i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"rgba(60,64,66,0.18)"),i.addColorStop(.55,"rgba(220,224,225,0.0)"),i.addColorStop(1,"rgba(58,48,38,0.48)"),e.fillStyle=i,e.fillRect(0,0,256,256),e.fillStyle="#9e2822",e.fillRect(0,128,256,22),e.fillStyle="#1f2b38",e.fillRect(0,152,256,6),e.strokeStyle="rgba(70,74,78,0.45)",e.lineWidth=1.5;for(let s=0;s<256;s+=64)e.beginPath(),e.moveTo(s,0),e.lineTo(s,256),e.stroke();for(let s=0;s<256;s+=64)e.beginPath(),e.moveTo(0,s),e.lineTo(256,s),e.stroke();for(let s=0;s<65;s++){e.strokeStyle=`rgba(38,34,30,${.12+n()*.25})`,e.beginPath();const a=n()*256,o=n()*256;e.moveTo(a,o),e.lineTo(a+(n()-.5)*40,o+(n()-.5)*8),e.stroke()}return He(t,2,1,!0)}_suitcase(){const t=ze(128,128),e=t.getContext("2d"),n=qe(110);e.fillStyle="#b4b9be",e.fillRect(0,0,128,128);for(let i=0;i<128;i+=8)e.fillStyle=i%16===0?"rgba(255,255,255,0.18)":"rgba(0,0,0,0.16)",e.fillRect(0,i,128,3);for(let i=0;i<120;i++)e.fillStyle=`rgba(0,0,0,${n()*.12})`,e.fillRect(n()*128,n()*128,4,2);return He(t,1,1,!0)}_woodPlank(){const t=ze(256,128),e=t.getContext("2d"),n=qe(111);e.fillStyle="#6c4b30",e.fillRect(0,0,256,128);for(let i=0;i<120;i++){const s=n()*128,a=1+n()*3.5,o=Math.floor(n()*34-16);e.fillStyle=`rgb(${108+o}, ${75+o}, ${48+Math.floor(o*.7)})`,e.fillRect(0,s,256,a)}for(let i=32;i<128;i+=32)e.fillStyle="rgba(24,14,8,0.5)",e.fillRect(0,i,256,2);return He(t,1,1,!0)}_logEnd(){const t=ze(128,128),e=t.getContext("2d");e.fillStyle="#9e7448",e.fillRect(0,0,128,128);const n=64,i=64;for(let s=60;s>4;s-=5)e.strokeStyle=s%10===0?"#74502d":"#b78c5d",e.lineWidth=2.5,e.beginPath(),e.arc(n,i,s,0,Math.PI*2),e.stroke();return e.strokeStyle="#382518",e.lineWidth=6,e.beginPath(),e.arc(n,i,61,0,Math.PI*2),e.stroke(),He(t,1,1,!0)}_cannibalSkin(){const t=ze(128,128),e=t.getContext("2d"),n=qe(112);e.fillStyle="#a99e90",e.fillRect(0,0,128,128);for(let i=0;i<200;i++)e.fillStyle=n()>.5?"rgba(65,58,50,0.2)":"rgba(205,195,180,0.18)",e.beginPath(),e.arc(n()*128,n()*128,3+n()*10,0,Math.PI*2),e.fill();return e.fillStyle="rgba(138,24,20,0.75)",e.fillRect(0,26,128,10),e.fillRect(0,52,128,7),e.fillStyle="rgba(232,226,214,0.68)",e.fillRect(0,39,128,6),e.fillRect(0,68,128,5),He(t,1,1,!0)}_leaf(){const t=ze(128,128),e=t.getContext("2d"),n=qe(113);e.fillStyle="#2d4b26",e.fillRect(0,0,128,128);for(let i=0;i<160;i++){const s=n()*128,a=n()*128;e.save(),e.translate(s,a),e.rotate(n()*Math.PI*2);const o=Math.floor(55+n()*52);e.fillStyle=`rgb(${Math.floor(o*.56)}, ${o}, ${Math.floor(o*.36)})`,e.beginPath(),e.ellipse(0,0,12,5,0,0,Math.PI*2),e.fill(),e.restore()}return He(t,2,2,!0)}_waterNormal(){const t=ze(128,128),e=t.getContext("2d"),n=qe(114);e.fillStyle="#8080ff",e.fillRect(0,0,128,128);for(let i=0;i<180;i++){const s=n()*128,a=n()*128,o=10+n()*24,l=Math.floor(110+n()*45);e.fillStyle=`rgba(${l},${l+8},255,0.28)`,e.fillRect(s,a,o,2+n()*4)}return He(t,8,8,!1)}}function rs(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new be;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Ec(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const g=Ec(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ec(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new pe(a,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function Ac(r,t){if(t===hu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===ho||t===nh){let e=r.getIndex();if(e===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===ho)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class u_ extends wi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new g_(e)}),this.register(function(e){return new __(e)}),this.register(function(e){return new E_(e)}),this.register(function(e){return new A_(e)}),this.register(function(e){return new C_(e)}),this.register(function(e){return new x_(e)}),this.register(function(e){return new y_(e)}),this.register(function(e){return new M_(e)}),this.register(function(e){return new b_(e)}),this.register(function(e){return new m_(e)}),this.register(function(e){return new S_(e)}),this.register(function(e){return new v_(e)}),this.register(function(e){return new T_(e)}),this.register(function(e){return new w_(e)}),this.register(function(e){return new f_(e)}),this.register(function(e){return new R_(e)}),this.register(function(e){return new P_(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Cs.extractUrlBase(t);a=Cs.resolveURL(c,this.path)}else a=Cs.extractUrlBase(t);this.manager.itemStart(t);const o=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Go(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Dh){try{a[Gt.KHR_BINARY_GLTF]=new L_(t)}catch(u){i&&i(u);return}s=JSON.parse(a[Gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new W_(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Gt.KHR_MATERIALS_UNLIT:a[u]=new p_;break;case Gt.KHR_DRACO_MESH_COMPRESSION:a[u]=new I_(s,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:a[u]=new D_;break;case Gt.KHR_MESH_QUANTIZATION:a[u]=new N_;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function d_(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class f_{constructor(t){this.parser=t,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new Q(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Be);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $n(h),c.distance=u;break;case"spot":c=new Fg(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Vn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}}class p_{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Se}extendParams(t,e,n){const i=[];t.color=new Q(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Be),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,xe))}return Promise.all(i)}}class m_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class g_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new nt(o,o)}return Promise.all(s)}}class __{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class v_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class x_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Q(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],Be)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,xe)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class y_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class M_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new Q().setRGB(o[0],o[1],o[2],Be),Promise.all(s)}}class b_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class S_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new Q().setRGB(o[0],o[1],o[2],Be),a.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,xe)),Promise.all(s)}}class w_{constructor(t){this.parser=t,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}}class T_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class E_{constructor(t){this.parser=t,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class A_{constructor(t){this.parser=t,this.name=Gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class C_{constructor(t){this.parser=t,this.name=Gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class R_{constructor(t){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class P_{constructor(t){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==rn.TRIANGLES&&c.mode!==rn.TRIANGLE_STRIP&&c.mode!==rn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Lt,m=new P,p=new Mn,x=new P(1,1,1),M=new Sn(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&x.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,_.compose(m,p,x));for(const v in l)if(v==="_COLOR_0"){const C=l[v];M.instanceColor=new mo(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);ce.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Dh="glTF",ys=12,Cc={JSON:1313821514,BIN:5130562};class L_{constructor(t){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,ys),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Dh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ys,s=new DataView(t,ys);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===Cc.JSON){const c=new Uint8Array(t,ys+a,o);this.content=n.decode(c)}else if(l===Cc.BIN){const c=ys+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class I_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=_o[h]||h.toLowerCase();o[u]=a[h]}for(const h in t.attributes){const u=_o[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Yi[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},o,c,Be,d)})})}}class D_{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class N_{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}}class Nh extends Fs{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,_=g-c,m=-2*f+3*d,p=f-d,x=1-m,M=p-d+u;for(let v=0;v!==o;v++){const C=a[_+v+o],E=a[_+v+l]*h,A=a[g+v+o],T=a[g+v]*h;s[v]=x*C+M*E+m*A+p*T}return s}}const U_=new Mn;class k_ extends Nh{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return U_.fromArray(s).normalize().toArray(s),s}}const rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Yi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rc={9728:We,9729:Pe,9984:qc,9985:Mr,9986:Ms,9987:Tn},Pc={33071:on,33648:Cr,10497:Ke},Ma={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_o={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},F_={CUBICSPLINE:void 0,LINEAR:Is,STEP:Ls},ba={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function B_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:An})),r.DefaultMaterial}function _i(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Vn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function O_(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function z_(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function H_(r){let t;const e=r.extensions&&r.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Sa(e.attributes):t=r.indices+":"+Sa(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Sa(r.targets[n]);return t}function Sa(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function vo(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const V_=new Lt;class W_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new d_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Ph(this.options.manager):this.textureLoader=new Hg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Go(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return _i(s,o,i),Vn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Cs.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=Ma[i.type],o=Yi[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new pe(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Ma[i.type],c=Yi[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=e.cache.get(x);M||(_=new c(o,p*f,i.count*f/h),M=new tg(_,f/h),e.cache.add(x,M)),m=new Io(M,l,d%f/h,g)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),m=new pe(_,l,g);if(i.sparse!==void 0){const p=Ma.SCALAR,x=Yi[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,C=new x(a[1],M,i.sparse.count*p),E=new c(a[2],v,i.sparse.count*l);o!==null&&(m=new pe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,T=C.length;A<T;A++){const b=C[A];if(m.setX(b,E[A*l]),l>=2&&m.setY(b,E[A*l+1]),l>=3&&m.setZ(b,E[A*l+2]),l>=4&&m.setW(b,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Rc[d.magFilter]||Pe,h.minFilter=Rc[d.minFilter]||Tn,h.wrapS=Pc[d.wrapS]||Ke,h.wrapT=Pc[d.wrapT]||Ke,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==We&&h.minFilter!==Pe,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const a=i.images[t],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(_){const m=new we(_);m.needsUpdate=!0,d(m)}),e.load(Cs.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Vn(u,a),u.userData.mimeType=a.mimeType||G_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Gt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Fo,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Uo,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return rt}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},l=s.extensions||{},c=[];if(l[Gt.KHR_MATERIALS_UNLIT]){const u=i[Gt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,e))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new Q(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Be),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,xe)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=Re);const h=s.alphaMode||ba.OPAQUE;if(h===ba.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ba.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Se&&(c.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new nt(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Se&&(c.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Se){const u=s.emissiveFactor;o.emissive=new Q().setRGB(u[0],u[1],u[2],Be)}return s.emissiveTexture!==void 0&&a!==Se&&c.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,xe)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),Vn(u,s),e.associations.set(u,{materials:t}),s.extensions&&_i(i,u,s),u})}createUniqueName(t){const e=se.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return Lc(l,o,e)})}const a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o],h=H_(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Lc(new be,c,e),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?B_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=a[f];let p;const x=c[f];if(m.mode===rn.TRIANGLES||m.mode===rn.TRIANGLE_STRIP||m.mode===rn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new ng(_,x):new X(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===rn.TRIANGLE_STRIP?p.geometry=Ac(p.geometry,nh):m.mode===rn.TRIANGLE_FAN&&(p.geometry=Ac(p.geometry,ho));else if(m.mode===rn.LINES)p=new bh(_,x);else if(m.mode===rn.LINE_STRIP)p=new ko(_,x);else if(m.mode===rn.LINE_LOOP)p=new rg(_,x);else if(m.mode===rn.POINTS)p=new Sh(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&z_(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Vn(p,s),m.extensions&&_i(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&_i(i,u[0],s),u[0];const d=new Kt;s.extensions&&_i(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new ke(vn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new kr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Vn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new Lt;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new No(o,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let x=0,M=d.length;x<M;x++){const v=d[x],C=f[x],E=g[x],A=_[x],T=m[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const b=n._createAnimationTracks(v,C,E,A,T);if(b)for(let y=0;y<b.length;y++)p.push(b[y])}return new Cg(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,V_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Mh:c.length>1?h=new Kt:c.length===1?h=c[0]:h=new ce,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Vn(h,s),s.extensions&&_i(n,h,s),s.matrix!==void 0){const u=new Lt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Kt;n.name&&(s.name=i.createUniqueName(n.name)),Vn(s,n),n.extensions&&_i(e,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof En||d instanceof we)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,l=[];ri[s.path]===ri.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(ri[s.path]){case ri.weights:c=es;break;case ri.rotation:c=ns;break;case ri.position:case ri.scale:c=is;break;default:switch(n.itemSize){case 1:c=es;break;case 2:case 3:default:c=is;break}break}const h=i.interpolation!==void 0?F_[i.interpolation]:Is,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+ri[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=vo(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ns?k_:Nh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function X_(r,t,e){const n=t.attributes,i=new Rn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){const h=vo(Yi[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new P,l=new P;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=vo(Yi[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Pn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Lc(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=_o[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return Vt.workingColorSpace!==Be&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Vt.workingColorSpace}" not supported.`),Vn(r,t),X_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?O_(r,t.targets,e):r})}class q_ extends Ug{constructor(t){super(t),this.type=Qe}parse(t){const a=function(T,b){switch(T){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},u=function(T,b,y){b=b||1024;let k=T.pos,U=-1,B=0,V="",O=String.fromCharCode.apply(null,new Uint16Array(T.subarray(k,k+128)));for(;0>(U=O.indexOf(`
`))&&B<b&&k<T.byteLength;)V+=O,B+=O.length,k+=128,O+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(k,k+128)));return-1<U?(T.pos+=B+U+1,V+O.slice(0,U)):!1},d=function(T){const b=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,B={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let V,O;for((T.pos>=T.byteLength||!(V=u(T)))&&a(1,"no header found"),(O=V.match(b))||a(3,"bad initial token"),B.valid|=1,B.programtype=O[1],B.string+=V+`
`;V=u(T),V!==!1;){if(B.string+=V+`
`,V.charAt(0)==="#"){B.comments+=V+`
`;continue}if((O=V.match(y))&&(B.gamma=parseFloat(O[1])),(O=V.match(L))&&(B.exposure=parseFloat(O[1])),(O=V.match(k))&&(B.valid|=2,B.format=O[1]),(O=V.match(U))&&(B.valid|=4,B.height=parseInt(O[1],10),B.width=parseInt(O[2],10)),B.valid&2&&B.valid&4)break}return B.valid&2||a(3,"missing format specifier"),B.valid&4||a(3,"missing image size specifier"),B},f=function(T,b,y){const L=b;if(L<8||L>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);L!==(T[2]<<8|T[3])&&a(3,"wrong scanline width");const k=new Uint8Array(4*b*y);k.length||a(4,"unable to allocate buffer space");let U=0,B=0;const V=4*L,O=new Uint8Array(4),Z=new Uint8Array(V);let W=y;for(;W>0&&B<T.byteLength;){B+4>T.byteLength&&a(1),O[0]=T[B++],O[1]=T[B++],O[2]=T[B++],O[3]=T[B++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=L)&&a(3,"bad rgbe scanline format");let st=0,ot;for(;st<V&&B<T.byteLength;){ot=T[B++];const Ct=ot>128;if(Ct&&(ot-=128),(ot===0||st+ot>V)&&a(3,"bad scanline data"),Ct){const zt=T[B++];for(let Y=0;Y<ot;Y++)Z[st++]=zt}else Z.set(T.subarray(B,B+ot),st),st+=ot,B+=ot}const St=L;for(let Ct=0;Ct<St;Ct++){let zt=0;k[U]=Z[Ct+zt],zt+=L,k[U+1]=Z[Ct+zt],zt+=L,k[U+2]=Z[Ct+zt],zt+=L,k[U+3]=Z[Ct+zt],U+=4}W--}return k},g=function(T,b,y,L){const k=T[b+3],U=Math.pow(2,k-128)/255;y[L+0]=T[b+0]*U,y[L+1]=T[b+1]*U,y[L+2]=T[b+2]*U,y[L+3]=1},_=function(T,b,y,L){const k=T[b+3],U=Math.pow(2,k-128)/255;y[L+0]=$s.toHalfFloat(Math.min(T[b+0]*U,65504)),y[L+1]=$s.toHalfFloat(Math.min(T[b+1]*U,65504)),y[L+2]=$s.toHalfFloat(Math.min(T[b+2]*U,65504)),y[L+3]=$s.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;const p=d(m),x=p.width,M=p.height,v=f(m.subarray(m.pos),x,M);let C,E,A;switch(this.type){case $e:A=v.length/4;const T=new Float32Array(A*4);for(let y=0;y<A;y++)g(v,y*4,T,y*4);C=T,E=$e;break;case Qe:A=v.length/4;const b=new Uint16Array(A*4);for(let y=0;y<A;y++)_(v,y*4,b,y*4);C=b,E=Qe;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:x,height:M,data:C,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(t){return this.type=t,this}load(t,e,n,i){function s(a,o){switch(a.type){case $e:case Qe:a.colorSpace=Be,a.minFilter=Pe,a.magFilter=Pe,a.generateMipmaps=!1,a.flipY=!0;break}e&&e(a,o)}return super.load(t,s,n,i)}}class Y_{constructor(t){this.renderer=t,this.tex={},this.envMap=null,this.models={},this.maxAniso=Math.min(4,t.capabilities.getMaxAnisotropy()||1)}async loadAll(t=()=>{}){const e=new Ph,n=new u_,i=new q_,s=[["forest_diff","./assets/pbr/forest_diff.webp",!0,!0],["forest_nor","./assets/pbr/forest_nor.webp",!1,!0],["forest_rough","./assets/pbr/forest_rough.webp",!1,!0],["grass_diff","./assets/pbr/grass_diff.webp",!0,!0],["grass_nor","./assets/pbr/grass_nor.webp",!1,!0],["grass_rough","./assets/pbr/grass_rough.webp",!1,!0],["sand_diff","./assets/pbr/sand_diff.webp",!0,!0],["sand_nor","./assets/pbr/sand_nor.webp",!1,!0],["sand_rough","./assets/pbr/sand_rough.webp",!1,!0],["rock_diff","./assets/pbr/rock_diff.webp",!0,!0],["rock_nor","./assets/pbr/rock_nor.webp",!1,!0],["rock_rough","./assets/pbr/rock_rough.webp",!1,!0],["bark_diff","./assets/pbr/bark_diff.webp",!0,!0],["bark_nor","./assets/pbr/bark_nor.webp",!1,!0],["bark_rough","./assets/pbr/bark_rough.webp",!1,!0],["planks_diff","./assets/pbr/planks_diff.webp",!0,!0],["planks_nor","./assets/pbr/planks_nor.webp",!1,!0],["planks_rough","./assets/pbr/planks_rough.webp",!1,!0],["metal_diff","./assets/pbr/metal_diff.webp",!0,!0],["metal_nor","./assets/pbr/metal_nor.webp",!1,!0],["metal_rough","./assets/pbr/metal_rough.webp",!1,!0],["pine_bough","./assets/foliage/pine_bough.png",!0,!1],["pine_bough_nor","./assets/foliage/pine_bough_nor.webp",!1,!1],["birch_branch","./assets/foliage/birch_branch.png",!0,!1],["birch_branch_nor","./assets/foliage/birch_branch_nor.webp",!1,!1],["grass_tuft","./assets/foliage/grass_tuft.png",!0,!1]],a=[["hatchet","./assets/models/hatchet/hatchet.gltf"],["fern","./assets/models/fern_02/fern_02.gltf"],["stump","./assets/models/tree_stump_01/tree_stump_01.gltf"]],o=s.length+a.length+1;let l=0;const c=f=>{l+=1,t(Math.min(100,Math.round(l/o*100)),f)},h=i.loadAsync("./assets/hdri/epping_forest_1k.hdr").then(f=>{const g=new fo(this.renderer);g.compileEquirectangularShader();const _=g.fromEquirectangular(f);this.envMap=_.texture,f.dispose(),g.dispose(),c("Orman ışığı hazırlanıyor...")}).catch(f=>{console.warn("HDRI load fallback:",f),c("Işık yedeği yüklendi")}),u=s.map(([f,g,_,m])=>e.loadAsync(g).then(p=>{p.wrapS=m?Ke:on,p.wrapT=m?Ke:on,p.colorSpace=_?xe:Wn,p.anisotropy=this.maxAniso,p.needsUpdate=!0,this.tex[f]=p,c("PBR dokular yükleniyor...")}).catch(p=>{console.warn(`Texture failed ${f}:`,p),c("Doku atlandı")})),d=a.map(([f,g])=>n.loadAsync(g).then(_=>{this.models[f]=_.scene,c("3D modeller yükleniyor...")}).catch(_=>{console.warn(`Model failed ${f}:`,_),c("Model atlandı")}));return await Promise.all([h,...u,...d]),t(100,"Hazır!"),this}cloneTex(t,e=1,n=1){const i=this.tex[t];if(!i)return null;if(e===1&&n===1)return i;const s=i.clone();return s.wrapS=Ke,s.wrapT=Ke,s.repeat.set(e,n),s.colorSpace=i.colorSpace,s.anisotropy=this.maxAniso,s.needsUpdate=!0,s}}class K_{constructor(){this.ctx=null,this.masterGain=null,this.volume=.7,this.enabled=!1,this.paused=!1,this.windGain=null,this.rainGain=null,this.caveGain=null,this.noiseBuffer=null,this.ambientTimer=0}unlock(){if(this.enabled&&this.ctx){this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.volume,this.masterGain.connect(this.ctx.destination),this.noiseBuffer=this._createPinkNoiseBuffer(3),this._startAmbientBeds(),this.enabled=!0}catch{this.enabled=!1}}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.05)}setPaused(t){this.paused=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.enabled&&this.ctx.resume().catch(()=>{}))}_createPinkNoiseBuffer(t){const e=this.ctx.sampleRate,n=Math.floor(e*t),i=this.ctx.createBuffer(1,n,e),s=i.getChannelData(0);let a=0,o=0,l=0,c=0,h=0,u=0,d=0;for(let f=0;f<n;f++){const g=Math.random()*2-1;a=.99886*a+g*.0555179,o=.99332*o+g*.0750759,l=.969*l+g*.153852,c=.8665*c+g*.3104856,h=.55*h+g*.5329522,u=-.7616*u-g*.016898,s[f]=(a+o+l+c+h+u+d+g*.5362)*.08,d=g*.115926}return i}_startAmbientBeds(){const t=(i,s,a,o)=>{const l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type=s,c.frequency.value=i,c.Q.value=a;const h=this.ctx.createGain();return h.gain.value=o,l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(),h};this.windGain=t(320,"bandpass",.8,.14),this.rainGain=t(1800,"highpass",.5,0);const e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.value=46;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=110,this.caveGain=this.ctx.createGain(),this.caveGain.gain.value=0,e.connect(n),n.connect(this.caveGain),this.caveGain.connect(this.masterGain),e.start()}updateAmbience(t,{isCave:e,isNight:n,rainIntensity:i}){if(!this.enabled||!this.ctx||this.paused)return;const s=this.ctx.currentTime;this.windGain.gain.setTargetAtTime(e?.02:.14+i*.18+(n?.04:0),s,.4),this.rainGain.gain.setTargetAtTime(e?0:i*.25,s,.35),this.caveGain.gain.setTargetAtTime(e?.16:0,s,.45),this.ambientTimer-=t,this.ambientTimer<=0&&(e?(this._playWaterDrip(),this.ambientTimer=3.5+Math.random()*5):!n&&i<.4?(this._playBirdChirp(),this.ambientTimer=4+Math.random()*7):n?(Math.random()<.22?this.playCannibalScream(.16):this._playCricketChirp(),this.ambientTimer=3+Math.random()*6):this.ambientTimer=5)}_playBirdChirp(){if(!this.enabled)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine";const i=1800+Math.random()*1400;e.frequency.setValueAtTime(i,t),e.frequency.exponentialRampToValueAtTime(i*1.4,t+.08),e.frequency.exponentialRampToValueAtTime(i*.9,t+.16),n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.035,t+.03),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.22)}_playCricketChirp(){if(!this.enabled)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.value=3900+Math.random()*300;const s=t+e*.09;i.gain.setValueAtTime(.001,s),i.gain.linearRampToValueAtTime(.02,s+.02),i.gain.exponentialRampToValueAtTime(.001,s+.06),n.connect(i),i.connect(this.masterGain),n.start(s),n.stop(s+.07)}}_playWaterDrip(){if(!this.enabled)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(900+Math.random()*500,t),e.frequency.exponentialRampToValueAtTime(2200,t+.07),n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.08,t+.01),n.gain.exponentialRampToValueAtTime(.001,t+.14),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.15)}_playNoiseBurst(t,e,n,i="bandpass",s=1.2){if(!this.enabled||!this.noiseBuffer)return;const a=this.ctx.currentTime,o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type=i,l.frequency.value=t,l.Q.value=s;const c=this.ctx.createGain();c.gain.setValueAtTime(n,a),c.gain.exponentialRampToValueAtTime(.001,a+e),o.connect(l),l.connect(c),c.connect(this.masterGain),o.start(a,Math.random()*1.5,e)}_playTone(t,e,n,i="sine",s=.18){if(!this.enabled)return;const a=this.ctx.currentTime,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=i,o.frequency.setValueAtTime(t,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,e),a+n),l.gain.setValueAtTime(s,a),l.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(l),l.connect(this.masterGain),o.start(a),o.stop(a+n+.02)}playChop(){this._playTone(155,58,.11,"triangle",.34),this._playNoiseBurst(620,.09,.28,"bandpass",1.4)}playTreeFall(){this._playTone(95,32,.85,"sawtooth",.14),setTimeout(()=>{this._playTone(72,26,.45,"triangle",.42),this._playNoiseBurst(180,.55,.42,"lowpass",1)},650)}playSwing(){this._playNoiseBurst(420,.14,.18,"bandpass",1.8)}playHitFlesh(){this._playTone(190,52,.14,"sawtooth",.24),this._playNoiseBurst(900,.12,.26,"bandpass",1.1)}playBlock(){this._playTone(540,260,.12,"square",.16),this._playNoiseBurst(1400,.08,.18,"highpass",1)}playFootstep(t="grass"){const e=t==="sand"?950:t==="rock"?420:t==="water"?1300:280;this._playNoiseBurst(e+Math.random()*120,.08,t==="water"?.18:.09,"bandpass",1.2)}playLighterFlick(){this._playTone(1950,980,.04,"square",.12),setTimeout(()=>this._playNoiseBurst(2600,.11,.16,"bandpass",1.5),40)}playSuitcaseSmash(){this._playTone(220,75,.16,"square",.2),this._playNoiseBurst(1100,.22,.3,"bandpass",.9)}playBuildPlace(){this._playTone(300,140,.14,"triangle",.24),this._playNoiseBurst(500,.12,.2,"bandpass",1)}playBuildComplete(){this._playTone(320,480,.18,"triangle",.22),setTimeout(()=>this._playTone(480,640,.24,"triangle",.22),110)}playCraft(){this._playTone(420,560,.14,"triangle",.18),setTimeout(()=>this._playNoiseBurst(800,.12,.16,"bandpass",1.4),70)}playEat(){this._playNoiseBurst(750,.14,.18,"bandpass",1.6),setTimeout(()=>this._playNoiseBurst(680,.12,.16,"bandpass",1.6),140)}playDrink(){this._playTone(340,580,.14,"sine",.14),setTimeout(()=>this._playTone(360,520,.12,"sine",.12),140)}playCookSizzle(){this._playNoiseBurst(3200,.45,.14,"highpass",.8)}playCannibalScream(t=.28){if(!this.enabled)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createOscillator(),s=this.ctx.createGain(),a=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(520+Math.random()*140,e),n.frequency.exponentialRampToValueAtTime(920,e+.18),n.frequency.exponentialRampToValueAtTime(240,e+.65),i.frequency.value=18,s.gain.value=45,i.connect(s),s.connect(n.frequency);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=950,o.Q.value=1.6,a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(t,e+.06),a.gain.exponentialRampToValueAtTime(.001,e+.72),n.connect(o),o.connect(a),a.connect(this.masterGain),n.start(e),i.start(e),n.stop(e+.74),i.stop(e+.74)}playPlayerHurt(){this._playTone(130,42,.22,"sawtooth",.34),this._playNoiseBurst(360,.18,.24,"lowpass",1)}playThunder(){this._playNoiseBurst(120,1.5,.42,"lowpass",.6),this._playTone(68,28,1.2,"triangle",.28)}playMolotovExplode(){this._playNoiseBurst(260,.9,.48,"lowpass",.7),this._playTone(120,34,.45,"sawtooth",.32)}playBowShoot(){this._playTone(260,95,.16,"triangle",.24),this._playNoiseBurst(1900,.14,.16,"bandpass",2)}playUiClick(){this._playTone(580,420,.05,"sine",.1)}playBookPage(){this._playNoiseBurst(1700,.11,.14,"bandpass",1.4)}}class $_{constructor(t={}){this.lookSensitivity=t.lookSensitivity??1,this.invertY=t.invertY??!1,this.onAction=t.onAction||(()=>{}),this.moveX=0,this.moveY=0,this.sprint=!1,this.sprintToggle=!1,this.crouch=!1,this.lookDeltaX=0,this.lookDeltaY=0,this.attackHeld=!1,this.blockHeld=!1,this.keys=new Set,this.movePointerId=null,this.moveOriginX=0,this.moveOriginY=0,this.moveMaxRadius=48,this.lookPointerId=null,this.lookLastX=0,this.lookLastY=0,this.joystickEl=null,this.joystickThumbEl=null,this.isTouchActive=!1,this.pointerLocked=!1,this.paused=!0,this._bindEvents()}setPaused(t){this.paused=t,t&&this.resetMovement()}resetMovement(){this.moveX=0,this.moveY=0,this.lookDeltaX=0,this.lookDeltaY=0,this.attackHeld=!1,this.blockHeld=!1,this.movePointerId=null,this.lookPointerId=null,this.keys.clear(),this.joystickEl&&this.joystickEl.classList.remove("active"),this.joystickThumbEl&&(this.joystickThumbEl.style.transform="translate(0px, 0px)")}attachTouchZones(t,e,n,i){if(this.joystickEl=n,this.joystickThumbEl=i,t){t.addEventListener("pointerdown",a=>{if(!this.paused&&(a.preventDefault(),a.stopPropagation(),this.isTouchActive=!0,this.movePointerId===null)){this.movePointerId=a.pointerId;try{t.setPointerCapture(a.pointerId)}catch{}this.moveOriginX=a.clientX,this.moveOriginY=a.clientY,this.joystickEl&&(this.joystickEl.style.left=`${a.clientX}px`,this.joystickEl.style.top=`${a.clientY}px`,this.joystickEl.classList.add("active")),this.joystickThumbEl&&(this.joystickThumbEl.style.transform="translate(0px, 0px)")}}),t.addEventListener("pointermove",a=>{if(a.pointerId!==this.movePointerId)return;a.preventDefault();const o=a.clientX-this.moveOriginX,l=a.clientY-this.moveOriginY,c=Math.hypot(o,l),h=Math.min(c,this.moveMaxRadius),u=Math.atan2(l,o),d=c>6?Math.cos(u)*h/this.moveMaxRadius:0,f=c>6?Math.sin(u)*h/this.moveMaxRadius:0;this.moveX=d,this.moveY=f,this.sprint=this.sprintToggle||c>this.moveMaxRadius*.88&&f<-.35,this.joystickThumbEl&&(this.joystickThumbEl.style.transform=`translate(${d*this.moveMaxRadius*.72}px, ${f*this.moveMaxRadius*.72}px)`)});const s=a=>{a.pointerId===this.movePointerId&&(this.movePointerId=null,this.moveX=0,this.moveY=0,this.sprint=this.sprintToggle,this.joystickEl&&this.joystickEl.classList.remove("active"),this.joystickThumbEl&&(this.joystickThumbEl.style.transform="translate(0px, 0px)"))};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}if(e){e.addEventListener("pointerdown",a=>{if(!this.paused&&(a.preventDefault(),a.pointerType==="touch"&&(this.isTouchActive=!0),this.lookPointerId===null)){this.lookPointerId=a.pointerId;try{e.setPointerCapture(a.pointerId)}catch{}this.lookLastX=a.clientX,this.lookLastY=a.clientY}}),e.addEventListener("pointermove",a=>{if(a.pointerId!==this.lookPointerId)return;a.preventDefault();const o=a.clientX-this.lookLastX,l=a.clientY-this.lookLastY;this.lookLastX=a.clientX,this.lookLastY=a.clientY;const c=.0052*this.lookSensitivity;this.lookDeltaX+=o*c,this.lookDeltaY+=l*c*(this.invertY?-1:1)});const s=a=>{a.pointerId===this.lookPointerId&&(this.lookPointerId=null)};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}}_bindEvents(){window.addEventListener("keydown",t=>{if(!(t.repeat&&["KeyB","KeyI","Tab","KeyM","KeyE","KeyL","KeyC","Escape","KeyG","KeyR","Space"].includes(t.code))){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(t.code)&&(this.paused||t.preventDefault()),this.keys.add(t.code),t.code==="Escape"){this.onAction("pause");return}if(t.code==="KeyB"){this.onAction("book");return}if(t.code==="KeyI"||t.code==="Tab"){t.preventDefault(),this.onAction("inventory");return}if(t.code==="KeyM"){this.onAction("map");return}this.paused||(t.code==="Space"?this.onAction("jump"):t.code==="KeyC"||t.code==="ControlLeft"?this.onAction("crouch"):t.code==="KeyL"?this.onAction("lighter"):t.code==="KeyE"?this.onAction("interact"):t.code==="KeyG"?this.onAction("dropLog"):t.code==="KeyR"?this.onAction("bpRotate"):t.code==="Enter"?this.onAction("bpConfirm"):t.code==="Digit1"?this.onAction("hotbar",0):t.code==="Digit2"?this.onAction("hotbar",1):t.code==="Digit3"?this.onAction("hotbar",2):t.code==="Digit4"?this.onAction("hotbar",3):t.code==="KeyF"&&this.onAction("attack"))}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=!!document.pointerLockElement}),window.addEventListener("mousemove",t=>{if(this.paused||!this.pointerLocked)return;const e=.0024*this.lookSensitivity;this.lookDeltaX+=t.movementX*e,this.lookDeltaY+=t.movementY*e*(this.invertY?-1:1)}),window.addEventListener("mousedown",t=>{this.paused||!this.pointerLocked||(t.button===0?(this.attackHeld=!0,this.onAction("attack")):t.button===2&&(this.blockHeld=!0))}),window.addEventListener("mouseup",t=>{t.button===0&&(this.attackHeld=!1),t.button===2&&(this.blockHeld=!1)}),window.addEventListener("contextmenu",t=>{this.paused||t.preventDefault()})}sampleMovement(){let t=this.moveX,e=this.moveY,n=!1;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1,n=!0),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1,n=!0),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1,n=!0),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1,n=!0);const i=Math.hypot(t,e);i>1&&(t/=i,e/=i);const s=n?this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.sprintToggle:this.sprint,a=this.lookDeltaX,o=this.lookDeltaY;return this.lookDeltaX=0,this.lookDeltaY=0,{moveX:t,moveY:e,sprint:s,lookDeltaX:a,lookDeltaY:o}}}function gr(r,t){const e=Math.sin(r*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function j_(r,t){const e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,a=i*i*(3-2*i),o=s*s*(3-2*s),l=gr(e,n),c=gr(e+1,n),h=gr(e,n+1),u=gr(e+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}function _r(r,t,e=4){let n=0,i=.5,s=1;for(let a=0;a<e;a++)n+=j_(r*s,t*s)*i,s*=2.02,i*=.5;return n}function Ye(r,t,e){const n=Math.max(0,Math.min(1,(e-r)/(t-r)));return n*n*(3-2*n)}const Ir=180,wa=144,Ic=Ir/2,le={x:-32,z:22,radius:11.5,waterY:2.6},Yt={x:-4,z:-6},an={x:18,z:-50},Ce={x:300,z:0};class Z_{constructor(t,e,n=null){this.scene=t,this.size=Ir,this.segments=wa,this.heights=new Float32Array((wa+1)*(wa+1)),this._generateMesh(e,n)}_computeRawHeight(t,e){const n=t/74,i=e/68,s=Math.sqrt(n*n+i*i),a=(_r(t*.025+11.3,e*.025-4.7,3)-.5)*.28,o=1-Ye(.68,1.04,s+a),l=_r(t*.022+3.1,e*.022+7.4,4)*7.2,c=(_r(t*.08,e*.08,2)-.5)*.85;let h=-2.2+o*(4.6+l+c);const u=Ye(34,62,e);h=vn.lerp(h,Math.max(-1.6,h*.35+.4),u*.78);const d=Math.hypot((t-12)*.75,e+55),f=(1-Ye(6,28,d))*11.5;h+=f*o;const g=Math.hypot(t-an.x,e-(an.z+5)),_=1-Ye(4.5,11,g);h=vn.lerp(h,7.6,_*.85);const m=Math.hypot(t-Yt.x,e-Yt.z),p=1-Ye(8.5,22,m);h=vn.lerp(h,4.6,p*.92);const x=Math.hypot(t-le.x,e-le.z);if(x<le.radius+7){const M=1-Ye(le.radius-4.5,le.radius+6.5,x);h=vn.lerp(h,1.55,M*.96)}return h}_generateMesh(t,e){const n=new Cn(this.size,this.size,this.segments,this.segments);n.rotateX(-Math.PI/2);const i=n.attributes.position;for(let _=0;_<=this.segments;_++)for(let m=0;m<=this.segments;m++){const p=_*(this.segments+1)+m,x=i.getX(p),M=i.getZ(p),v=this._computeRawHeight(x,M);i.setY(p,v),this.heights[p]=v}n.computeVertexNormals();const s=n.attributes.normal,a=new Float32Array(i.count*3),o=new Float32Array(i.count*4),l=new Q(9864558),c=new Q(15921382),h=new Q(12767142),u=new Q(9074014),d=new Q;for(let _=0;_<i.count;_++){const m=i.getX(_),p=i.getY(_),x=i.getZ(_),v=1-s.getY(_),C=Math.hypot(m-le.x,x-le.z),E=Math.hypot(m-Yt.x,x-Yt.z),A=_r(m*.085+4.2,x*.085-1.9,2);let T=0,b=0,y=0,L=0;if(p<2.2?(y=1-Ye(1.3,2.2,p),T=1-y):(b=Ye(.28,.72,A),T=1-b),C<le.radius+4&&p<3.5){const U=1-Ye(le.radius-1,le.radius+3.8,C);b=Math.max(b,U*.9)}if(E<12){const U=(1-Ye(3,12,E))*(.55+A*.45);b=Math.max(b,U*.85)}(v>.14||p>10.2)&&(L=Math.max(Ye(.14,.3,v),Ye(10.2,14,p)*.88));const k=T+b+y+L+1e-5;o[_*4]=T/k,o[_*4+1]=b/k,o[_*4+2]=y/k,o[_*4+3]=L/k,d.copy(c),p<.8?d.lerp(l,1-Ye(-.2,.8,p)):T>.3&&d.lerp(h,T*.38),E<10&&d.lerp(u,(1-Ye(2.5,10,E))*.45),a[_*3]=d.r,a[_*3+1]=d.g,a[_*3+2]=d.b}n.setAttribute("color",new pe(a,3)),n.setAttribute("splatWeights",new pe(o,4));const f=e?.tex?.grass_diff&&e?.tex?.forest_diff&&e?.tex?.sand_diff&&e?.tex?.rock_diff;let g;if(f){const _=e.tex.grass_diff,m=e.tex.forest_diff,p=e.tex.sand_diff,x=e.tex.rock_diff,M=e.tex.grass_nor,v=e.tex.forest_nor,C=e.tex.sand_nor,E=e.tex.rock_nor;g=new rt({vertexColors:!0,map:_,normalMap:M,normalScale:new nt(1.25,1.25),roughness:.9,metalness:.02}),g.onBeforeCompile=A=>{A.uniforms.uForestDiff={value:m},A.uniforms.uSandDiff={value:p},A.uniforms.uRockDiff={value:x},A.uniforms.uForestNor={value:v},A.uniforms.uSandNor={value:C},A.uniforms.uRockNor={value:E},A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
            attribute vec4 splatWeights;
            varying vec4 vSplat;
            varying vec2 vWorldUv;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
            vSplat = splatWeights;
            vWorldUv = position.xz * 0.20;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
            uniform sampler2D uForestDiff;
            uniform sampler2D uSandDiff;
            uniform sampler2D uRockDiff;
            uniform sampler2D uForestNor;
            uniform sampler2D uSandNor;
            uniform sampler2D uRockNor;
            varying vec4 vSplat;
            varying vec2 vWorldUv;`).replace("#include <map_fragment>",`#ifdef USE_MAP
              vec2 uvM = vWorldUv * 0.24;
              vec3 cGrass = mix(texture2D(map, vWorldUv).rgb, texture2D(map, uvM).rgb, 0.28);
              vec3 cForest = mix(texture2D(uForestDiff, vWorldUv * 0.95).rgb, texture2D(uForestDiff, uvM * 1.1).rgb, 0.25);
              vec3 cSand = mix(texture2D(uSandDiff, vWorldUv * 1.15).rgb, texture2D(uSandDiff, uvM).rgb, 0.22);
              vec3 cRock = mix(texture2D(uRockDiff, vWorldUv * 0.72).rgb, texture2D(uRockDiff, uvM * 0.85).rgb, 0.30);
              vec4 w = vSplat;
              vec3 blendCol = cGrass * w.x + cForest * w.y + cSand * w.z + cRock * w.w;
              diffuseColor *= vec4(blendCol, 1.0);
            #endif`).replace("#include <normal_fragment_maps>",`#ifdef USE_NORMALMAP_TANGENTSPACE
              vec3 nGrass = texture2D(normalMap, vWorldUv).xyz * 2.0 - 1.0;
              vec3 nForest = texture2D(uForestNor, vWorldUv * 0.95).xyz * 2.0 - 1.0;
              vec3 nSand = texture2D(uSandNor, vWorldUv * 1.15).xyz * 2.0 - 1.0;
              vec3 nRock = texture2D(uRockNor, vWorldUv * 0.72).xyz * 2.0 - 1.0;
              vec4 wn = vSplat;
              vec3 mapN = normalize(nGrass * wn.x + nForest * wn.y + nSand * wn.z + nRock * wn.w);
              mapN.xy *= normalScale;
              normal = normalize(tbn * mapN);
            #endif`)},g.customProgramCacheKey=()=>"orman_terrain_splat_v2"}else g=new rt({vertexColors:!0,map:t.get("terrainDetail"),roughness:.94,metalness:.02});this.mesh=new X(n,g),this.mesh.receiveShadow=!0,this.scene.add(this.mesh)}getHeightAt(t,e){if(t>250)return this.getCaveHeightAt(t,e);const n=(t+Ic)/this.size*this.segments,i=(e+Ic)/this.size*this.segments,s=Math.max(0,Math.min(this.segments-1,Math.floor(n))),a=Math.max(0,Math.min(this.segments-1,Math.floor(i))),o=Math.max(0,Math.min(1,n-s)),l=Math.max(0,Math.min(1,i-a)),c=this.segments+1,h=this.heights[a*c+s],u=this.heights[a*c+s+1],d=this.heights[(a+1)*c+s],f=this.heights[(a+1)*c+s+1],g=h+(u-h)*o,_=d+(f-d)*o;return g+(_-g)*l}getCaveHeightAt(t,e){const n=t-Ce.x,i=e-Ce.z;return Math.sin(n*.25)*.14+Math.cos(i*.22)*.14}getNormalYAt(t,e){const i=this.getHeightAt(t-.7,e),s=this.getHeightAt(t+.7,e),a=this.getHeightAt(t,e-.7),o=this.getHeightAt(t,e+.7);return new P(i-s,2*.7,a-o).normalize().y}isInPond(t,e){return Math.hypot(t-le.x,e-le.z)<le.radius-1.2}getSurfaceType(t,e){if(t>250)return"rock";const n=this.getHeightAt(t,e);return this.isInPond(t,e)&&n<le.waterY-.1||n<.25?"water":n<1.85?"sand":this.getNormalYAt(t,e)<.85||n>11.2?"rock":"grass"}}const Ta=560;class J_{constructor(t,e){this.scene=t,this.gameRenderer=e,this.day=1,this.timeOfDay=8.8,this.hoursPerSecond=24/540,this.weather="CLEAR",this.weatherTimer=140,this.rainIntensity=0,this.thunderTimer=18,this.lightningFlash=0,this.elapsed=0,this.sunLight=new Wo(16773590,2.3),this.sunLight.castShadow=!0;const n=e.preset.shadowMapSize;this.sunLight.shadow.mapSize.set(n,n),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=120,this.sunLight.shadow.camera.left=-38,this.sunLight.shadow.camera.right=38,this.sunLight.shadow.camera.top=38,this.sunLight.shadow.camera.bottom=-38,this.sunLight.shadow.bias=-45e-5,this.sunLight.shadow.normalBias=.038,t.add(this.sunLight),t.add(this.sunLight.target),this.hemiLight=new Lh(12441583,3885102,.85),t.add(this.hemiLight),this.ambientLight=new zg(2635332,.14),t.add(this.ambientLight),this.skyUniforms={uSunDir:{value:new P(.5,.5,-.5).normalize()},uZenithColor:{value:new Q(2776980)},uHorizonColor:{value:new Q(11454166)},uSunColor:{value:new Q(16773320)},uCloudColor:{value:new Q(15922424)},uTime:{value:0},uCloudCover:{value:.42},uDayFactor:{value:1}};const i=new Me(205,32,18);this.skyMat=new Le({uniforms:this.skyUniforms,side:Ie,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uSunDir;
        uniform vec3 uZenithColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunColor;
        uniform vec3 uCloudColor;
        uniform float uTime;
        uniform float uCloudCover;
        uniform float uDayFactor;
        varying vec3 vDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.05;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 d = normalize(vDir);
          float elev = max(0.0, d.y);
          float grad = pow(elev, 0.58);
          vec3 sky = mix(uHorizonColor, uZenithColor, grad);

          // Mie forward sun scattering halo & bright solar disc
          float sunDot = max(0.0, dot(d, normalize(uSunDir)));
          float halo = pow(sunDot, 10.0) * 0.42 * (0.25 + 0.75 * uDayFactor);
          float disc = smoothstep(0.9982, 0.9994, sunDot) * 2.2 * uDayFactor;
          sky += uSunColor * (halo + disc);

          // Moon subtle glow opposite sun
          float moonDot = max(0.0, dot(d, -normalize(uSunDir)));
          float moonDisc = smoothstep(0.9987, 0.9993, moonDot) * (1.0 - uDayFactor) * 1.1;
          sky += vec3(0.75, 0.84, 1.0) * (moonDisc + pow(moonDot, 40.0) * 0.2 * (1.0 - uDayFactor));

          // Layered drifting volumetric-feel clouds
          if (d.y > 0.02) {
            vec2 cuv = d.xz / (d.y + 0.22) * 1.8 + vec2(uTime * 0.012, uTime * 0.005);
            float cl = fbm(cuv);
            float cl2 = fbm(cuv * 2.1 - vec2(uTime * 0.009, 0.0));
            float density = smoothstep(1.0 - uCloudCover - 0.14, 1.0 - uCloudCover + 0.26, cl * 0.72 + cl2 * 0.34);
            float horizonFade = smoothstep(0.02, 0.22, d.y);
            float sunLit = 0.65 + 0.45 * pow(sunDot, 4.0);
            vec3 cCol = uCloudColor * sunLit;
            sky = mix(sky, cCol, density * horizonFade * 0.82);
          }

          // Subtle ground haze below horizon
          if (d.y < 0.0) {
            sky = mix(uHorizonColor, uHorizonColor * 0.55, clamp(-d.y * 5.0, 0.0, 1.0));
          }

          gl_FragColor = vec4(sky, 1.0);
        }
      `}),this.skyDome=new X(i,this.skyMat),t.add(this.skyDome),this.sunDir=new P(.5,.5,-.5).normalize(),this.currentHorizonColor=new Q(11454166),this.currentZenithColor=new Q(2776980),this.currentSunColor=new Q(16773320);const s=new Float32Array(420*3);for(let o=0;o<420;o++){const l=Math.random()*Math.PI*2,c=Math.acos(.12+Math.random()*.88),h=190;s[o*3]=h*Math.sin(c)*Math.cos(l),s[o*3+1]=h*Math.cos(c),s[o*3+2]=h*Math.sin(c)*Math.sin(l)}const a=new be;a.setAttribute("position",new pe(s,3)),this.starMat=new Fo({color:15397631,size:1.5,transparent:!0,opacity:0,fog:!1}),this.stars=new Sh(a,this.starMat),t.add(this.stars),this.rainGeo=new be,this.rainPositions=new Float32Array(Ta*6);for(let o=0;o<Ta;o++){const l=(Math.random()-.5)*34,c=Math.random()*19,h=(Math.random()-.5)*34;this.rainPositions[o*6]=l,this.rainPositions[o*6+1]=c,this.rainPositions[o*6+2]=h,this.rainPositions[o*6+3]=l,this.rainPositions[o*6+4]=c-.95,this.rainPositions[o*6+5]=h}this.rainGeo.setAttribute("position",new pe(this.rainPositions,3)),this.rainMat=new Uo({color:12506342,transparent:!0,opacity:0}),this.rainLines=new bh(this.rainGeo,this.rainMat),this.rainLines.frustumCulled=!1,t.add(this.rainLines),this.tmpGround=new Q}get isNight(){return this.timeOfDay<5.7||this.timeOfDay>=19.7}getFormattedTime(){const t=Math.floor(this.timeOfDay)%24,e=Math.floor((this.timeOfDay-Math.floor(this.timeOfDay))*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}advanceToMorning(){this.timeOfDay>=7&&(this.day+=1),this.timeOfDay=7,this.weather=Math.random()<.72?"CLEAR":"OVERCAST",this.weatherTimer=130}update(t,e,n,i){if(this.elapsed+=t,this.timeOfDay+=t*this.hoursPerSecond,this.timeOfDay>=24&&(this.timeOfDay-=24,this.day+=1),this.weatherTimer-=t,this.weatherTimer<=0){const C=Math.random();this.weather==="CLEAR"?(this.weather=C<.55?"OVERCAST":"RAIN",this.weatherTimer=90+Math.random()*60):this.weather==="OVERCAST"?(this.weather=C<.45?"RAIN":C<.7?"STORM":"CLEAR",this.weatherTimer=85+Math.random()*55):(this.weather=C<.65?"CLEAR":"OVERCAST",this.weatherTimer=120+Math.random()*80)}const s=this.weather==="STORM"?1:this.weather==="RAIN"?.68:0;if(this.rainIntensity=vn.lerp(this.rainIntensity,s,t*.4),this.weather==="STORM"&&!n&&(this.thunderTimer-=t,this.thunderTimer<=0&&(this.lightningFlash=1,this.thunderTimer=12+Math.random()*14,i&&i.playThunder())),this.lightningFlash>0&&(this.lightningFlash=Math.max(0,this.lightningFlash-t*2.8)),this.skyDome.position.copy(e),this.stars.position.copy(e),n){this.scene.background.setHex(395532),this.scene.fog.color.setHex(395532),this.scene.fog.density=.032,this.sunLight.intensity=.06,this.hemiLight.color.setHex(4548473),this.hemiLight.groundColor.setHex(1777186),this.hemiLight.intensity=.34,this.ambientLight.intensity=.16,this.gameRenderer.setEnvironmentIntensity(.08),this.skyDome.visible=!1,this.starMat.opacity=0,this.rainMat.opacity=0,this.rainLines.visible=!1,this.gameRenderer.updateViewModelLight(new Q(5927040),new Q(2235672),.48,new Q(16758118));return}this.skyDome.visible=!0;const a=(this.timeOfDay-6)/12*Math.PI,o=Math.sin(a),l=Math.cos(a);this.sunDir.set(l*.78,o,-.45).normalize();const c=vn.clamp((o+.16)/.55,0,1),h=vn.clamp(1-Math.abs(o-.06)/.28,0,1),u=new Q(330260),d=new Q(989737),f=new Q(2909857),g=new Q(11191508),_=new Q(14252876),m=new Q(3819088);this.currentZenithColor.copy(u).lerp(f,c),this.currentHorizonColor.copy(d).lerp(g,c),this.currentHorizonColor.lerp(_,h*.68),this.currentSunColor.setHex(16773580).lerp(new Q(16749128),h*.72);const p=new Q(2042682).lerp(new Q(16185076),c).lerp(new Q(16757893),h*.58);if(this.weather==="OVERCAST"||this.rainIntensity>.05){const C=.58*(this.weather==="OVERCAST"?.55:1);this.currentZenithColor.lerp(m,C),this.currentHorizonColor.lerp(m,C*.85),p.lerp(new Q(4937055),C)}this.lightningFlash>0&&(this.currentZenithColor.lerp(new Q(14477567),this.lightningFlash*.6),this.currentHorizonColor.lerp(new Q(14477567),this.lightningFlash*.6)),this.skyUniforms.uSunDir.value.copy(this.sunDir),this.skyUniforms.uZenithColor.value.copy(this.currentZenithColor),this.skyUniforms.uHorizonColor.value.copy(this.currentHorizonColor),this.skyUniforms.uSunColor.value.copy(this.currentSunColor),this.skyUniforms.uCloudColor.value.copy(p),this.skyUniforms.uTime.value=this.elapsed,this.skyUniforms.uCloudCover.value=this.weather==="STORM"?.78:this.weather==="RAIN"?.68:this.weather==="OVERCAST"?.6:.42,this.skyUniforms.uDayFactor.value=c,this.scene.background.copy(this.currentHorizonColor),this.scene.fog.color.copy(this.currentHorizonColor).lerp(new Q(6125166),c*.14);const x=.0068+(1-c)*.011+this.rainIntensity*.011;this.scene.fog.density=x*this.gameRenderer.preset.fogScale;const M=1-this.rainIntensity*.42-(this.weather==="OVERCAST"?.18:0);this.gameRenderer.setEnvironmentIntensity((.08+c*.76)*M);const v=o>-.05?this.sunDir:this.sunDir.clone().negate();if(this.sunLight.position.set(e.x+v.x*58,e.y+Math.max(14,v.y*58),e.z+v.z*58),this.sunLight.target.position.set(e.x,e.y,e.z),o>-.05){const C=1-this.rainIntensity*.55-(this.weather==="OVERCAST"?.24:0);this.sunLight.intensity=(.48+c*2.35)*C+this.lightningFlash*2.2}else this.sunLight.intensity=.34+this.lightningFlash*2.5;if(this.sunLight.color.copy(o>-.05?this.currentSunColor:new Q(8956630)),this.hemiLight.color.copy(this.currentZenithColor).lerp(this.currentHorizonColor,.55),this.tmpGround.setHex(1581336).lerp(new Q(4938807),c),this.hemiLight.groundColor.copy(this.tmpGround),this.hemiLight.intensity=.25+c*.65,this.ambientLight.intensity=.1+c*.12,this.starMat.opacity=Math.max(0,(1-c*1.45)*(1-this.rainIntensity)),this.gameRenderer.updateViewModelLight(this.hemiLight.color,this.tmpGround,.34+c*.72,this.sunLight.color),this.rainLines.visible=this.rainIntensity>.03,this.rainLines.visible){this.rainMat.opacity=this.rainIntensity*.5,this.rainLines.position.set(e.x,e.y,e.z);const C=this.rainPositions,E=22*t;for(let A=0;A<Ta;A++){const T=A*6;if(C[T+1]-=E,C[T+4]-=E,C[T+1]<-4){const b=(Math.random()-.5)*34,y=13+Math.random()*6,L=(Math.random()-.5)*34;C[T]=b,C[T+1]=y,C[T+2]=L,C[T+3]=b-.09,C[T+4]=y-.95,C[T+5]=L}}this.rainGeo.attributes.position.needsUpdate=!0}}}function Dc(r,t,e){return new Le({transparent:!0,uniforms:{uTime:{value:0},uSunDir:{value:new P(.5,.5,-.5).normalize()},uSunColor:{value:new Q(16773324)},uSkyColor:{value:new Q(9221068)},uDeepColor:{value:new Q(r)},uShallowColor:{value:new Q(t)},uFogColor:{value:new Q(8956346)},uFogDensity:{value:.0068},uWaveScale:{value:e?.14:.35},uWaveAmp:{value:e?.12:.025}},vertexShader:`
      uniform float uTime;
      uniform float uWaveAmp;
      varying vec3 vWorldPos;
      varying float vFogDepth;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float w = sin(wp.x * 0.25 + uTime * 1.15) * cos(wp.z * 0.22 + uTime * 0.9) * uWaveAmp;
        wp.y += w;
        vWorldPos = wp.xyz;
        vec4 mv = viewMatrix * wp;
        vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uWaveScale;
      varying vec3 vWorldPos;
      varying float vFogDepth;

      float waveH(vec2 p) {
        float t = uTime;
        float h = 0.0;
        h += sin(p.x * 1.3 + t * 1.4) * cos(p.y * 1.1 - t * 1.0) * 0.45;
        h += sin(p.x * 2.9 - p.y * 2.2 + t * 2.1) * 0.25;
        h += cos(p.x * 4.7 + p.y * 3.8 - t * 2.8) * 0.14;
        return h;
      }

      void main() {
        vec2 p = vWorldPos.xz * uWaveScale;
        float e = 0.08;
        float hC = waveH(p);
        float hX = waveH(p + vec2(e, 0.0));
        float hZ = waveH(p + vec2(0.0, e));
        vec3 N = normalize(vec3((hC - hX) * 2.2, 1.0, (hC - hZ) * 2.2));
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);

        // Schlick Fresnel reflection
        float fresnel = 0.06 + 0.94 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
        vec3 baseWater = mix(uDeepColor, uShallowColor, clamp(hC * 0.45 + 0.35, 0.0, 1.0));
        vec3 col = mix(baseWater, uSkyColor, fresnel * 0.78);

        // Crisp sun specular sparkle
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 180.0);
        float specBroad = pow(max(dot(N, H), 0.0), 22.0) * 0.18;
        col += uSunColor * (spec * 2.1 + specBroad);

        // Subtle crest foam shimmer
        float foam = smoothstep(0.62, 0.84, hC);
        col = mix(col, vec3(0.84, 0.90, 0.92), foam * 0.22);

        // Distance exponential fog matching world sky
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, 0.84 + fresnel * 0.14);
      }
    `})}class Q_{constructor(t){this.scene=t;const e=new Cn(520,520,48,48);e.rotateX(-Math.PI/2),this.oceanMat=Dc(799815,1728370,!0),this.ocean=new X(e,this.oceanMat),this.ocean.position.y=.05,t.add(this.ocean);const n=new Us(le.radius,36);n.rotateX(-Math.PI/2),this.pondMat=Dc(1064002,2058094,!1),this.pond=new X(n,this.pondMat),this.pond.position.set(le.x,le.waterY,le.z),t.add(this.pond),this.time=0}update(t,e=null){this.time+=t;for(const n of[this.oceanMat,this.pondMat])n.uniforms.uTime.value=this.time,e&&(n.uniforms.uSunDir.value.copy(e.sunDir),n.uniforms.uSunColor.value.copy(e.currentSunColor),n.uniforms.uSkyColor.value.copy(e.currentHorizonColor).lerp(e.currentZenithColor,.4),n.uniforms.uFogColor.value.copy(this.scene.fog.color),n.uniforms.uFogDensity.value=this.scene.fog.density)}}class tv{constructor(t,e,n,i=[],s=null){this.scene=t,this.terrain=e,this.colliders=[],this.suitcases=[],this.smashedIds=new Set(i),this.manifestFound=!1;const a=e.getHeightAt(Yt.x,Yt.z);this.group=new Kt,this.group.position.set(Yt.x,a,Yt.z),this.scene.add(this.group),s?.tex?.metal_diff?this.metalMat=new rt({map:s.tex.metal_diff,normalMap:s.tex.metal_nor,roughnessMap:s.tex.metal_rough,normalScale:new nt(.85,.85),roughness:.42,metalness:.68,side:Re}):this.metalMat=new rt({map:n.get("airplaneMetal"),roughness:.45,metalness:.55,side:Re}),this.darkMetal=new rt({color:2501167,roughness:.55,metalness:.72}),this.seatMat=new rt({color:2311273,roughness:.88,metalness:.04}),this.suitcaseMat=new rt({map:n.get("suitcase"),roughness:.52,metalness:.22}),this._buildFuselage(),this._buildSuitcases(),this.smokeOrigin=new P(Yt.x+6.4,a+1.25,Yt.z-2.4),this.smokeTimer=0,this.manifestPos=new P(Yt.x+1.1,a+.9,Yt.z+2.5),this.manifestMesh=new X(new Dt(.32,.04,.44),new rt({color:15130312,roughness:.85})),this.manifestMesh.position.copy(this.manifestPos),this.manifestMesh.rotation.y=.5,this.scene.add(this.manifestMesh)}_buildFuselage(){const t=new X(new wt(2.15,2.05,13.5,28,1,!0,0,Math.PI*1.62),this.metalMat);t.rotation.x=Math.PI/2,t.rotation.z=Math.PI*.19,t.position.set(0,1.55,0),t.castShadow=!0,t.receiveShadow=!0,this.group.add(t);const e=new rt({color:5001816,roughness:.35,metalness:.82});for(const m of[-4.2,-1.4,1.4]){const p=new X(new ks(2.02,.055,6,22,Math.PI*1.15),e);p.position.set(0,1.55,m),p.rotation.z=-Math.PI*.075,this.group.add(p)}const n=new X(new Dt(.45,.16,.08),new Se({color:new Q(2.2,.25,.2)}));n.position.set(0,3.2,3.2),this.group.add(n),this.exitLight=new $n(16722978,1.5,8),this.exitLight.position.set(0,2.85,3.2),this.group.add(this.exitLight);for(const m of[-1.25,1.25]){const p=new X(new Dt(.48,.32,8.8),this.metalMat);p.position.set(m,2.65,-1.2),this.group.add(p)}const i=new Kt;i.position.set(-1.5,1.35,-8.5),i.rotation.y=.35,i.rotation.z=-.18;const s=new X(new cn(1.9,3.9,24),this.metalMat);s.rotation.x=-Math.PI/2,s.castShadow=!0,i.add(s);const a=new X(new Dt(2.15,.58,1.25),new rt({color:1452086,roughness:.08,metalness:.92}));a.position.set(0,.65,.65),i.add(a),this.group.add(i);const o=new X(new Dt(3.2,.2,13.2),this.darkMetal);o.position.set(0,.45,0),o.receiveShadow=!0,this.group.add(o);const l=new rt({color:13223098,roughness:.9});for(let m=-4.8;m<=4.8;m+=1.6)for(const p of[-1.05,1.05]){const x=new X(new Dt(.68,.4,.58),this.seatMat);x.position.set(p,.78,m);const M=new X(new Dt(.64,.82,.14),this.seatMat);M.position.set(p,1.22,m-.22);const v=new X(new Dt(.46,.22,.16),l);v.position.set(p,1.5,m-.22),this.group.add(x,M,v)}const c=new X(new Dt(9.6,.26,2.7),this.metalMat);c.position.set(7.2,.45,-1.6),c.rotation.set(.08,-.35,-.09),c.castShadow=!0,c.receiveShadow=!0,this.group.add(c);const h=new Kt;h.position.set(6.4,.65,-2.4),h.rotation.z=-.32;const u=new X(new wt(.68,.74,2.5,20),this.darkMetal);u.rotation.x=Math.PI/2,u.castShadow=!0;const d=new X(new Us(.55,16),new Se({color:new Q(2.4,.75,.18)}));d.position.set(0,0,1.26),h.add(u,d),this.engineLight=new $n(16739106,2.6,9),this.engineLight.position.set(0,.2,1.5),h.add(this.engineLight),this.group.add(h);const f=new Kt;f.position.set(-7.5,1.5,7.6),f.rotation.set(.18,.55,.25);const g=new X(new Dt(.32,3.8,2.9),this.metalMat);g.castShadow=!0;const _=new X(new Dt(.35,.72,2.92),new rt({color:10561056,roughness:.45,metalness:.35}));_.position.set(0,.55,0),f.add(g,_),this.group.add(f);for(let m=-5.5;m<=5.5;m+=2.2)this.colliders.push({x:Yt.x-1.9,z:Yt.z+m,r:.65}),this.colliders.push({x:Yt.x+1.9,z:Yt.z+m,r:.65});this.colliders.push({x:Yt.x-1.5,z:Yt.z-8.5,r:1.8}),this.colliders.push({x:Yt.x+6.4,z:Yt.z-2.4,r:1.1})}_buildSuitcases(){const t=[[3.5,5.2],[5.1,3.8],[2.4,7.8],[-3.8,4.9],[-5.2,2.1],[6.2,7.4],[8.5,2.8],[-4.5,-2.5],[4.6,-5.8],[7.8,-5.2],[-6.8,-5.1],[.8,9.6],[-2.5,10.4],[4.1,11.1]],e=[7241359,10181197,5012593,8420452,10370879,5729169],n=new rt({color:12765390,metalness:.9,roughness:.25});t.forEach(([i,s],a)=>{const o=`sc_${a}`,l=Yt.x+i,c=Yt.z+s,h=this.terrain.getHeightAt(l,c),u=new Kt;u.position.set(l,h+.17,c),u.rotation.y=a*1.13;const d=this.suitcaseMat.clone();d.color.setHex(e[a%e.length]);const f=new X(new Dt(.76,.24,.54),d);f.castShadow=!0,f.receiveShadow=!0,u.add(f);const g=new X(new Dt(.76,.1,.54),d);g.position.set(0,.16,0),g.castShadow=!0,u.add(g);const _=new X(new Dt(.22,.04,.06),this.darkMetal);_.position.set(0,.12,.28);const m=new X(new Dt(.06,.06,.04),n);m.position.set(-.22,.12,.28);const p=m.clone();p.position.x=.22,u.add(_,m,p);const x=this.smashedIds.has(o);x&&(g.rotation.x=-2.1,g.position.set(0,.22,-.36)),this.scene.add(u),this.suitcases.push({id:o,x:l,y:h+.25,z:c,group:u,lid:g,smashed:x})})}smashSuitcase(t,e,n){if(!t||t.smashed)return null;t.smashed=!0,this.smashedIds.add(t.id),t.lid.rotation.x=-2.1,t.lid.position.set(0,.22,-.36),e&&e.burstSuitcase(new P(t.x,t.y+.2,t.z)),n&&n.playSuitcaseSmash();const i=[[{id:"cloth",qty:2},{id:"soda",qty:1}],[{id:"cloth",qty:3},{id:"snack",qty:1}],[{id:"meds",qty:1},{id:"cloth",qty:1}],[{id:"booze",qty:1},{id:"cloth",qty:2}],[{id:"rope",qty:1},{id:"soda",qty:1}],[{id:"flare",qty:1},{id:"snack",qty:2}]];return i[Math.floor(Math.random()*i.length)]}getNearbySuitcase(t,e=2.6){let n=null,i=e;for(const s of this.suitcases){if(s.smashed)continue;const a=Math.hypot(t.x-s.x,t.z-s.z);a<i&&(i=a,n=s)}return n}update(t,e,n){n||(this.smokeTimer-=t,this.smokeTimer<=0&&e&&(e.burstSmoke(this.smokeOrigin,!0),Math.random()<.45&&e.burstFlame(this.smokeOrigin,.65),this.smokeTimer=.22),this.exitLight&&(this.exitLight.intensity=1.2+Math.sin(performance.now()*.008)*.45),this.engineLight&&(this.engineLight.intensity=2.1+Math.random()*.9))}}function Ko(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function mn(r){const t=r.index?r.toNonIndexed():r.clone();if(t.attributes.normal||t.computeVertexNormals(),!t.attributes.uv){const e=t.attributes.position.count;t.setAttribute("uv",new pe(new Float32Array(e*2),2))}return t}function Rs(r,t,e=.28,n=.42,i=1){const s=new Cn(r,t,2,3);s.rotateX(-Math.PI/2),s.translate(0,0,t*.5);const a=s.attributes.position,o=new Float32Array(a.count*3);for(let l=0;l<a.count;l++){const c=a.getX(l),h=a.getZ(l),u=Math.max(0,Math.min(1,h/t)),d=-u*u*e*t+Math.abs(c)*.08;a.setY(l,d);const f=n+(i-n)*Math.sqrt(u);o[l*3]=f,o[l*3+1]=f,o[l*3+2]=f}return s.setAttribute("color",new pe(o,3)),s.computeVertexNormals(),s}function ev(){const r=Ko(9001),t=[],e=[],n=new wt(.09,.44,12.2,8,5);n.translate(0,6.1,0);const i=n.attributes.position;for(let c=0;c<i.count;c++){const u=i.getY(c)/12.2;i.setX(c,i.getX(c)+Math.sin(u*2.2)*.14),i.setZ(c,i.getZ(c)+Math.cos(u*1.9)*.1)}n.computeVertexNormals(),t.push(mn(n));for(let c=0;c<4;c++){const h=c/4*Math.PI*2+.35,u=new wt(.08,.22,1.5,5);u.translate(0,.55,0),u.rotateZ(.42),u.rotateY(h),t.push(mn(u))}const s=[{y:2.6,r:.12,count:5,len:2.55,cw:2.6,ch:3.1,droop:.22},{y:4.1,r:.11,count:5,len:2.35,cw:2.5,ch:2.95,droop:.2},{y:5.5,r:.1,count:5,len:2.15,cw:2.35,ch:2.75,droop:.18},{y:6.9,r:.09,count:4,len:1.9,cw:2.15,ch:2.5,droop:.16},{y:8.3,r:.08,count:4,len:1.58,cw:1.85,ch:2.15,droop:.14},{y:9.6,r:.06,count:4,len:1.25,cw:1.55,ch:1.8,droop:.12},{y:10.9,r:.05,count:3,len:.85,cw:1.15,ch:1.35,droop:.08}],a=new Lt,o=new Mn,l=new tn;for(const c of s)for(let h=0;h<c.count;h++){const u=h/c.count*Math.PI*2+c.y*.72+(r()-.5)*.28,d=Math.sin(c.y/12.2*2.2)*.14,f=Math.cos(c.y/12.2*1.9)*.1,g=new wt(.025,.075,c.len,5);g.translate(0,c.len*.5,0),g.rotateX(Math.PI*.5+.18),g.rotateY(u),g.translate(d,c.y,f),t.push(mn(g));const _=Rs(c.cw,c.ch,c.droop,.44,1);l.set(.18+(r()-.5)*.16,u,(r()-.5)*.24,"YXZ"),o.setFromEuler(l),a.compose(new P(d,c.y+.06,f),o,new P(1,1,1)),_.applyMatrix4(a),e.push(mn(_));const m=Rs(c.cw*.72,c.ch*.88,c.droop*.7,.46,.98);l.set(-.22,u,Math.PI*.36*(h%2===0?1:-1),"YXZ"),o.setFromEuler(l),a.compose(new P(d,c.y+.02,f),o,new P(1,1,1)),m.applyMatrix4(a),e.push(mn(m))}for(let c=0;c<3;c++){const h=Rs(1.1,1.5,.05,.6,1);l.set(-1.18,c/3*Math.PI*2,0,"YXZ"),o.setFromEuler(l),a.compose(new P(.08,11.4,-.04),o,new P(1,1,1)),h.applyMatrix4(a),e.push(mn(h))}return{trunkGeo:rs(t,!1),foliageGeo:rs(e,!1)}}function nv(){const r=Ko(9002),t=[],e=[],n=new wt(.08,.28,9.5,8,5);n.translate(0,4.75,0);const i=n.attributes.position;for(let l=0;l<i.count;l++){const c=i.getY(l)/9.5;i.setX(l,i.getX(l)+Math.sin(c*3.1)*.22),i.setZ(l,i.getZ(l)+Math.cos(c*2.5)*.14)}n.computeVertexNormals(),t.push(mn(n));const s=new Lt,a=new Mn,o=new tn;for(let l=0;l<6;l++){const c=4.6+l*.72,h=l*1.18+r()*.4,u=2+r()*1.1,d=Math.sin(c/9.5*3.1)*.22,f=Math.cos(c/9.5*2.5)*.14,g=new wt(.025,.065,u,5);g.translate(0,u*.5,0),g.rotateX(.68),g.rotateY(h),g.translate(d,c,f),t.push(mn(g));for(let _=0;_<3;_++){const m=Rs(2.35,2.35,.14,.55,1);o.set(-.35+(r()-.5)*.6,h+(_-1)*.9,(r()-.5)*.8,"YXZ"),a.setFromEuler(o);const p=u*(.45+_*.22);s.compose(new P(d+Math.sin(h)*p*.62,c+.55+_*.45,f+Math.cos(h)*p*.62),a,new P(1,1,1)),m.applyMatrix4(s),e.push(mn(m))}}return{trunkGeo:rs(t,!1),foliageGeo:rs(e,!1)}}function iv(){const r=[];for(let t=0;t<3;t++){const e=new Cn(.88,.68,1,2);e.translate(0,.32,0),e.rotateY(t/3*Math.PI);const n=e.attributes.position,i=new Float32Array(n.count*3);for(let s=0;s<n.count;s++){const o=.52+.48*Math.max(0,n.getY(s)/.68);i[s*3]=o*.9,i[s*3+1]=o,i[s*3+2]=o*.84}e.setAttribute("color",new pe(i,3)),e.computeVertexNormals(),r.push(mn(e))}return rs(r,!1)}function vr(r,t=.12,e=1.4,n="wind"){const i={uWindTime:{value:0}};return r.userData.windUniforms=i,r.onBeforeCompile=s=>{s.uniforms.uWindTime=i.uWindTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uWindTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hMask = clamp((transformed.y - 0.15) * 0.18, 0.0, 1.0);
        float ph = position.x * 0.7 + position.z * 0.6;
        #ifdef USE_INSTANCING
          ph += instanceMatrix[3].x * 0.25 + instanceMatrix[3].z * 0.21;
        #endif
        transformed.x += sin(uWindTime * ${e.toFixed(2)} + ph) * ${t.toFixed(3)} * hMask;
        transformed.z += cos(uWindTime * ${(e*.85).toFixed(2)} + ph * 1.1) * ${(t*.6).toFixed(3)} * hMask;`)},r.customProgramCacheKey=()=>n,i}class sv{constructor(t,e,n,i=460,s={},a=null,o=190){this.scene=t,this.terrain=e,this.textures=n,this.assets=a,this.rnd=Ko(424242),this.choppedTreeIds=new Set(s.choppedTrees||[]),this.collectedCaveItems=new Set(s.cavePickups||[]),this.trees=[],this.fallingTrees=[],this.droppedLogs=[],this.bushes=[],this.boulders=[],this.groundItems=[],this.cavePickups=[],this.caveColliders=[],this.windUniforms=[],this.treeSpatial=new Map,this.dummy=new ce,a?.tex?.bark_diff?this.barkMat=new rt({map:a.cloneTex("bark_diff",1,3),normalMap:a.cloneTex("bark_nor",1,3),roughnessMap:a.cloneTex("bark_rough",1,3),normalScale:new nt(1.25,1.25),roughness:.92,metalness:.02}):this.barkMat=new rt({map:n.get("bark"),bumpMap:n.get("barkBump"),bumpScale:.08,roughness:.9}),this.birchMat=new rt({map:n.get("birchBark"),bumpMap:n.get("barkBump"),bumpScale:.05,roughness:.84}),this.pineLeafMat=new rt({map:a?.tex?.pine_bough||n.get("pineNeedles"),normalMap:a?.tex?.pine_bough_nor||null,normalScale:new nt(.85,.85),color:8099440,vertexColors:!!a?.tex?.pine_bough,alphaTest:.42,side:Re,roughness:.86,metalness:0}),a?.tex?.pine_bough&&this.windUniforms.push(vr(this.pineLeafMat,.14,1.3,"pine_wind_v2")),this.birchLeafMat=new rt({map:a?.tex?.birch_branch||n.get("leaf"),normalMap:a?.tex?.birch_branch_nor||null,normalScale:new nt(.75,.75),color:10269572,vertexColors:!!a?.tex?.birch_branch,alphaTest:.42,side:Re,roughness:.84,metalness:0}),a?.tex?.birch_branch&&this.windUniforms.push(vr(this.birchLeafMat,.18,1.55,"birch_wind_v2")),this.logSideMat=this.barkMat,this.logEndMat=new rt({map:n.get("logEnd"),roughness:.84}),a?.tex?.rock_diff?this.rockMat=new rt({map:a.tex.rock_diff,normalMap:a.tex.rock_nor,roughnessMap:a.tex.rock_rough,normalScale:new nt(1.3,1.3),roughness:.88,metalness:.04}):this.rockMat=new rt({map:n.get("rock"),bumpMap:n.get("rockBump"),bumpScale:.14,roughness:.92}),this._buildForest(),this._buildBushesAndHerbs(),this._buildBouldersAndPickups(),this._buildFernsAndGrass(o,i),this._buildCaveEntrance(),this._buildCaveInterior()}_gridKey(t,e){return`${Math.floor(t/10)},${Math.floor(e/10)}`}_addTreeToGrid(t){const e=this._gridKey(t.x,t.z);this.treeSpatial.has(e)||this.treeSpatial.set(e,[]),this.treeSpatial.get(e).push(t)}_isValidForestPos(t,e,n=15){const i=this.terrain.getHeightAt(t,e);return!(i<2.25||i>13.5||this.terrain.getNormalYAt(t,e)<.86||Math.hypot(t-Yt.x,e-Yt.z)<n||Math.hypot(t-le.x,e-le.z)<le.radius+2.5||Math.hypot(t-an.x,e-an.z)<9.5||Math.hypot(t-an.x,e-(an.z+5))<8.5)}_buildForest(){const n=[],i=[];let s=0;for(;(n.length<220||i.length<75)&&s<5500;){s++;const l=this.rnd()*Math.PI*2,c=12+Math.sqrt(this.rnd())*62,h=Math.cos(l)*c,u=Math.sin(l)*c;if(!this._isValidForestPos(h,u,13.8))continue;const d=this._gridKey(h,u),f=this.treeSpatial.get(d);let g=!1;if(f){for(const E of f)if(Math.hypot(h-E.x,u-E.z)<3.6){g=!0;break}}if(g)continue;const _=this.terrain.getHeightAt(h,u),m=.85+this.rnd()*.55,p=this.rnd()*Math.PI*2,x=n.length<220&&(i.length>=75||this.rnd()<.74),M=`tr_${this.trees.length}`,v=this.choppedTreeIds.has(M),C={id:M,type:x?"pine":"birch",instIdx:x?n.length:i.length,x:h,y:_,z:u,scale:m,rotY:p,radius:.42*m,hp:x?5:4,maxHp:x?5:4,chopped:v,activeMesh:null,stumpMesh:null};x?n.push(C):i.push(C),this.trees.push(C),this._addTreeToGrid(C),v&&this._spawnStump(C)}const a=ev();this.pineTrunkGeo=a.trunkGeo,this.pineFoliageGeo=a.foliageGeo,this.pineTrunkMesh=new Sn(this.pineTrunkGeo,this.barkMat,n.length),this.pineFoliageMesh=new Sn(this.pineFoliageGeo,this.pineLeafMat,n.length);for(const l of[this.pineTrunkMesh,this.pineFoliageMesh])l.castShadow=!0,l.receiveShadow=!0,this.scene.add(l);n.forEach((l,c)=>{this.dummy.position.set(l.x,l.y-.14,l.z),this.dummy.rotation.set(0,l.rotY,0);const h=l.chopped?0:l.scale;this.dummy.scale.set(h,h,h),this.dummy.updateMatrix(),this.pineTrunkMesh.setMatrixAt(c,this.dummy.matrix),this.pineFoliageMesh.setMatrixAt(c,this.dummy.matrix)}),this.pineTrunkMesh.instanceMatrix.needsUpdate=!0,this.pineFoliageMesh.instanceMatrix.needsUpdate=!0;const o=nv();this.birchTrunkGeo=o.trunkGeo,this.birchFoliageGeo=o.foliageGeo,this.birchTrunkMesh=new Sn(this.birchTrunkGeo,this.birchMat,i.length),this.birchFoliageMesh=new Sn(this.birchFoliageGeo,this.birchLeafMat,i.length);for(const l of[this.birchTrunkMesh,this.birchFoliageMesh])l.castShadow=!0,l.receiveShadow=!0,this.scene.add(l);i.forEach((l,c)=>{this.dummy.position.set(l.x,l.y-.12,l.z),this.dummy.rotation.set(0,l.rotY,0);const h=l.chopped?0:l.scale;this.dummy.scale.set(h,h,h),this.dummy.updateMatrix(),this.birchTrunkMesh.setMatrixAt(c,this.dummy.matrix),this.birchFoliageMesh.setMatrixAt(c,this.dummy.matrix)}),this.birchTrunkMesh.instanceMatrix.needsUpdate=!0,this.birchFoliageMesh.instanceMatrix.needsUpdate=!0}_hideTreeInstance(t){this.dummy.position.set(0,-100,0),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),t.type==="pine"?(this.pineTrunkMesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.pineFoliageMesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.pineTrunkMesh.instanceMatrix.needsUpdate=!0,this.pineFoliageMesh.instanceMatrix.needsUpdate=!0):(this.birchTrunkMesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.birchFoliageMesh.setMatrixAt(t.instIdx,this.dummy.matrix),this.birchTrunkMesh.instanceMatrix.needsUpdate=!0,this.birchFoliageMesh.instanceMatrix.needsUpdate=!0)}_spawnActiveTree(t){if(t.activeMesh)return;this._hideTreeInstance(t);const e=new Kt;e.position.set(t.x,t.y-.14,t.z),e.rotation.y=t.rotY,e.scale.setScalar(t.scale);const n=new X(t.type==="pine"?this.pineTrunkGeo:this.birchTrunkGeo,t.type==="pine"?this.barkMat:this.birchMat);n.castShadow=!0;const i=new X(t.type==="pine"?this.pineFoliageGeo:this.birchFoliageGeo,t.type==="pine"?this.pineLeafMat:this.birchLeafMat);i.castShadow=!0,e.add(n,i);const s=new X(new Dt(.45,.34,.55),this.logEndMat);s.position.set(.28,1.15,0),e.add(s),t.notchMesh=s,this.scene.add(e),t.activeMesh=e}_spawnStump(t){if(this.assets?.models?.stump){const n=this.assets.models.stump.clone();n.position.set(t.x,t.y-.05,t.z),n.rotation.y=t.rotY,n.scale.setScalar(t.scale*1.15),n.traverse(i=>{i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0)}),this.scene.add(n),t.stumpMesh=n;return}const e=new X(new wt(.32*t.scale,.45*t.scale,.65,10),[this.logSideMat,this.logEndMat,this.logSideMat]);e.position.set(t.x,t.y+.25,t.z),e.castShadow=!0,e.receiveShadow=!0,this.scene.add(e),t.stumpMesh=e}spawnDroppedLog(t,e,n=Math.random()*Math.PI){const i=this.terrain.getHeightAt(t,e),s=new wt(.19,.2,2.35,10);s.rotateZ(Math.PI/2);const a=new X(s,[this.logSideMat,this.logEndMat,this.logEndMat]);a.position.set(t,i+.22,e),a.rotation.y=n,a.castShadow=!0,a.receiveShadow=!0,this.scene.add(a),this.droppedLogs.push({id:`log_${Date.now()}_${Math.random()}`,mesh:a,x:t,y:i+.22,z:e})}hitTree(t,e,n,i,s){if(!t||t.chopped)return!1;this._spawnActiveTree(t),t.hp-=e;const a=Math.max(.1,1-t.hp/t.maxHp);if(t.notchMesh&&t.notchMesh.scale.set(.8+a*1.1,.7+a*.65,1),i&&i.burstWood(new P(t.x,t.y+1.2,t.z)),s&&s.playChop(),t.hp<=0){t.chopped=!0,this.choppedTreeIds.add(t.id),this._spawnStump(t);const o=t.x-n.x,l=t.z-n.z,c=Math.atan2(o,l);return this.fallingTrees.push({tree:t,angle:0,vel:.4,dirX:Math.sin(c),dirZ:Math.cos(c),axis:new P(Math.cos(c),0,-Math.sin(c)).normalize(),fallen:!1}),s&&s.playTreeFall(),!0}return!1}_buildBushesAndHerbs(){const t=Rs(1.35,1.35,.22,.48,1),e=[],n=new Lt,i=new Mn,s=new tn;for(let d=0;d<6;d++){const f=t.clone();s.set(-.55-d%2*.35,d/6*Math.PI*2,0,"YXZ"),i.setFromEuler(s),n.compose(new P(0,.1,0),i,new P(1,1,1)),f.applyMatrix4(n),e.push(mn(f))}const a=rs(e,!1),o=90;this.bushInst=new Sn(a,this.birchLeafMat,o),this.bushInst.receiveShadow=!0;let l=0,c=0;for(;l<o&&c<2500;){c++;const d=this.rnd()*Math.PI*2,f=10+Math.sqrt(this.rnd())*58,g=Math.cos(d)*f,_=Math.sin(d)*f;if(!this._isValidForestPos(g,_,9.5))continue;const m=this.terrain.getHeightAt(g,_),p=.65+this.rnd()*.52,x=this.rnd()<.28;if(this.dummy.position.set(g,m-.04,_),this.dummy.rotation.set(0,this.rnd()*Math.PI,0),this.dummy.scale.set(p,p*.85,p),this.dummy.updateMatrix(),this.bushInst.setMatrixAt(l,this.dummy.matrix),this.bushes.push({idx:l,x:g,y:m,z:_,hasBerries:x,cooldown:0}),x){const M=new X(new Me(.07,7,7),new rt({color:6043294,roughness:.35}));M.position.set(g+.32,m+.52,_+.18),this.scene.add(M)}l++}this.bushInst.count=l,this.bushInst.instanceMatrix.needsUpdate=!0,this.scene.add(this.bushInst);const h=new rt({color:3903316,roughness:.65}),u=new rt({color:15107106,roughness:.6,emissive:3348480});for(let d=0;d<30;d++){const f=this.rnd()*Math.PI*2,g=11+this.rnd()*44,_=Math.cos(f)*g,m=Math.sin(f)*g;if(!this._isValidForestPos(_,m,9))continue;const p=this.terrain.getHeightAt(_,m),x=d%2===0,M=new Kt;if(x)for(let v=0;v<5;v++){const C=new X(new cn(.08,.52,5),h);C.position.set(0,.2,0),C.rotation.set(.45,v/5*Math.PI*2,0),M.add(C)}else{const v=new X(new wt(.02,.025,.38,5),h);v.position.y=.19;const C=new X(new Me(.14,8,8),u);C.position.y=.4,M.add(v,C)}M.position.set(_,p,m),this.scene.add(M),this.groundItems.push({id:`herb_${d}`,itemId:x?"aloe":"marigold",qty:1,x:_,y:p+.22,z:m,mesh:M,collected:!1})}}_buildBouldersAndPickups(){const t=new ci(1.4,2),e=t.attributes.position;for(let l=0;l<e.count;l++){const c=e.getX(l),h=e.getY(l),u=e.getZ(l),d=Math.sin(c*1.9+.5)*Math.cos(h*2.1-.3)*.2+Math.sin(u*2.5)*.14;e.setXYZ(l,c*(1+d),h*(.72+d*.6),u*(1+d))}t.computeVertexNormals();const n=55;this.boulderInst=new Sn(t,this.rockMat,n),this.boulderInst.castShadow=!0,this.boulderInst.receiveShadow=!0;let i=0,s=0;for(;i<n&&s<2e3;){s++;const l=this.rnd()*Math.PI*2,c=14+Math.sqrt(this.rnd())*58,h=Math.cos(l)*c,u=Math.sin(l)*c;if(!this._isValidForestPos(h,u,12))continue;const d=this.terrain.getHeightAt(h,u),f=.65+this.rnd()*1.1;this.dummy.position.set(h,d+f*.35,u),this.dummy.rotation.set(this.rnd(),this.rnd()*3,this.rnd()),this.dummy.scale.set(f*1.18,f*.8,f),this.dummy.updateMatrix(),this.boulderInst.setMatrixAt(i,this.dummy.matrix),this.boulders.push({x:h,z:u,r:f*1.25}),i++}this.boulderInst.count=i,this.boulderInst.instanceMatrix.needsUpdate=!0,this.scene.add(this.boulderInst);const a=new wt(.032,.044,.98,6);a.rotateZ(Math.PI/2);for(let l=0;l<55;l++){const c=this.rnd()*Math.PI*2,h=6+this.rnd()*52,u=Math.cos(c)*h,d=Math.sin(c)*h,f=this.terrain.getHeightAt(u,d);if(f<2.1)continue;const g=new X(a,this.barkMat);g.position.set(u,f+.05,d),g.rotation.y=this.rnd()*Math.PI,this.scene.add(g),this.groundItems.push({id:`stk_${l}`,itemId:"stick",qty:1,x:u,y:f+.05,z:d,mesh:g,collected:!1})}const o=new ci(.18,1);for(let l=0;l<42;l++){const c=this.rnd()*Math.PI*2,h=7+this.rnd()*52,u=Math.cos(c)*h,d=Math.sin(c)*h,f=this.terrain.getHeightAt(u,d);if(f<1.6)continue;const g=new X(o,this.rockMat);g.position.set(u,f+.1,d),g.rotation.set(this.rnd(),this.rnd(),this.rnd()),this.scene.add(g),this.groundItems.push({id:`stn_${l}`,itemId:"stone",qty:1,x:u,y:f+.1,z:d,mesh:g,collected:!1})}}_buildFernsAndGrass(t,e){if(this.assets?.models?.fern){let o=null;if(this.assets.models.fern.traverse(l=>{l.isMesh&&!o&&(o=l)}),o){const l=o.material.clone();l.side=Re,l.alphaTest=.4,this.windUniforms.push(vr(l,.08,1.7,"fern_wind_v2")),this.fernInst=new Sn(o.geometry,l,t);let c=0,h=0;for(;c<t&&h<t*5;){h++;const u=this.rnd()*Math.PI*2,d=7+Math.sqrt(this.rnd())*58,f=Math.cos(u)*d,g=Math.sin(u)*d,_=this.terrain.getHeightAt(f,g);if(_<2.6||_>12.2||this.terrain.isInPond(f,g))continue;const m=.85+this.rnd()*.75;this.dummy.position.set(f,_-.03,g),this.dummy.rotation.set(0,this.rnd()*Math.PI*2,0),this.dummy.scale.setScalar(m),this.dummy.updateMatrix(),this.fernInst.setMatrixAt(c++,this.dummy.matrix)}this.fernInst.count=c,this.fernInst.instanceMatrix.needsUpdate=!0,this.scene.add(this.fernInst)}}const n=iv(),i=new rt({map:this.assets?.tex?.grass_tuft||null,color:this.assets?.tex?.grass_tuft?13621688:4944948,vertexColors:!0,alphaTest:.4,side:Re,roughness:.85,metalness:.01});this.windUniforms.push(vr(i,.11,2,"grass_wind_v2")),this.grassInst=new Sn(n,i,e);let s=0,a=0;for(;s<e&&a<e*4;){a++;const o=this.rnd()*Math.PI*2,l=5+Math.sqrt(this.rnd())*58,c=Math.cos(o)*l,h=Math.sin(o)*l,u=this.terrain.getHeightAt(c,h);if(u<2.6||u>12.2||this.terrain.isInPond(c,h))continue;const d=.65+this.rnd()*.72;this.dummy.position.set(c,u-.06,h),this.dummy.rotation.set(0,this.rnd()*Math.PI,0),this.dummy.scale.set(d,d*(.8+this.rnd()*.4),d),this.dummy.updateMatrix(),this.grassInst.setMatrixAt(s++,this.dummy.matrix)}this.grassInst.count=s,this.grassInst.instanceMatrix.needsUpdate=!0,this.scene.add(this.grassInst)}_buildCaveEntrance(){const t=an.x,e=an.z,n=this.terrain.getHeightAt(t,e+3),i=new Kt;i.position.set(t,n,e);const s=new ci(3.2,2),a=new X(s,this.rockMat);a.position.set(-3.4,1.8,.2),a.scale.set(1.2,1.4,1.1),a.castShadow=!0;const o=new X(s,this.rockMat);o.position.set(3.4,1.8,.2),o.scale.set(1.2,1.4,1.1),o.castShadow=!0;const l=new X(s,this.rockMat);l.position.set(0,4.4,-.4),l.scale.set(1.9,.95,1.2),l.castShadow=!0;const c=new X(new Cn(4.2,4.4),new Se({color:328966}));c.position.set(0,1.9,.15);const h=new rt({color:14275006,roughness:.72});for(const d of[-2.4,2.4]){const f=new X(new wt(.06,.08,2.7,7),this.barkMat);f.position.set(d,1.25,2.8),f.rotation.z=d<0?-.14:.14;const g=new X(new Me(.24,10,10),h);g.position.set(d+(d<0?.18:-.18),2.55,2.8),i.add(f,g)}const u=new $n(14245676,2.4,14);u.position.set(0,2.2,2.1),i.add(a,o,l,c,u),this.scene.add(i),this.caveEntranceWorld=new P(t,n+1,e+1.8)}_buildCaveInterior(){const t=Ce.x,e=Ce.z,n=this.assets?.tex?.rock_diff?new rt({map:this.assets.cloneTex("rock_diff",4,2),normalMap:this.assets.cloneTex("rock_nor",4,2),roughnessMap:this.assets.cloneTex("rock_rough",4,2),color:6448747,roughness:.48,metalness:.15,side:Ie}):new rt({map:this.textures.get("caveWall"),roughness:.7,side:Ie}),i=n.clone();i.side=An;const s=new wt(18,22,13,28,8),a=s.attributes.position;for(let M=0;M<a.count;M++){const v=a.getX(M),C=a.getY(M),E=a.getZ(M),A=Math.sin(v*.55+C*.8)*Math.cos(E*.48)*1.15;a.setX(M,v+A*.7),a.setZ(M,E+A*.7)}s.computeVertexNormals();const o=new X(s,n);o.position.set(t,5.5,e-14),this.scene.add(o);const l=new wt(6.5,7.5,26,20,6),c=new X(l,n);c.rotation.x=Math.PI/2,c.position.set(t,2.5,e+2),this.scene.add(c);const h=new X(new Cn(54,62),i);h.rotation.x=-Math.PI/2,h.position.set(t,0,e-10),this.scene.add(h);const u=new cn(.65,3.8,9);for(let M=0;M<20;M++){const v=M/20*Math.PI*2,C=7+M%3*4.2,E=t+Math.cos(v)*C,A=e-14+Math.sin(v)*C,T=new X(u,i);M%2===0?(T.position.set(E,10.6,A),T.rotation.x=Math.PI):(T.position.set(E,1.4,A),this.caveColliders.push({x:E,z:A,r:.8})),this.scene.add(T)}const d=new Se({color:new Q(.32,1.85,2.05)}),f=new rt({color:2513762,roughness:.6}),g=[[t-3.6,e+3.5],[t+3.8,e-4],[t-8.5,e-14.5],[t+8,e-17.5],[t,e-24.5]];for(const[M,v]of g){for(let E=0;E<3;E++){const A=(E-1)*.42,T=.4+E*.14,b=new X(new wt(.04,.06,T,6),f);b.position.set(M+A,T*.5,v+E%2*.25);const y=new X(new Me(.22+E*.05,10,8),d);y.scale.set(1.25,.48,1.25),y.position.set(M+A,T,v+E%2*.25),this.scene.add(b,y)}const C=new $n(2939114,3,15);C.position.set(M,1.4,v),this.scene.add(C)}const _=new X(new Us(4.4,24),new rt({color:865853,roughness:.08,metalness:.72}));_.rotation.x=-Math.PI/2,_.position.set(t-5,.06,e-13),this.scene.add(_);const m=new X(new wt(.06,.06,10,8),new rt({color:10191449,roughness:.9}));m.position.set(t,4.8,e+12.2),this.scene.add(m);const p=new $n(14280959,2.2,14);p.position.set(t,6.2,e+11.5),this.scene.add(p),this.caveExitWorld=new P(t,1.2,e+11.5);const x=(M,v,C,E,A,T,b)=>{if(this.collectedCaveItems.has(M))return;let y;if(b==="axe"){y=new Kt;const L=new X(new Dt(.08,.95,.08),this.barkMat),k=new X(new Dt(.38,.24,.06),new rt({color:11844804,metalness:.9,roughness:.2}));k.position.set(.14,.38,0),y.add(L,k),y.rotation.z=.5,y.position.set(E,.65,A)}else b==="katana"?(y=new X(new Dt(.05,1.35,.09),new rt({color:14279404,metalness:.96,roughness:.12})),y.rotation.z=-.3,y.position.set(E,.8,A)):(y=new X(new Dt(.75,.48,.62),new rt({map:this.assets?.tex?.planks_diff||null,color:T,roughness:.78})),y.position.set(E,.26,A));this.scene.add(y),this.cavePickups.push({id:M,itemId:v,label:C,x:E,y:.6,z:A,mesh:y,collected:!1})};x("cave_modern_axe","modern_axe","Modern Balta",t+7.5,e-16.5,11184810,"axe"),x("cave_katana","katana","Katana",t-8.5,e-20.5,14542317,"katana"),x("cave_crate_1","meds","İlaç Sandığı (+2 İlaç, +2 Kumaş)",t+2.5,e-10.5,9135947,"crate"),x("cave_crate_2","flare","Malzeme Sandığı (+2 Fişek, +2 İçki)",t-1.5,e-23,7300184,"crate")}getNearbyTrees(t,e,n=3.5){const i=[],s=Math.floor(t/10),a=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){const c=this.treeSpatial.get(`${s+o},${a+l}`);if(c)for(const h of c)Math.hypot(h.x-t,h.z-e)<=n&&i.push(h)}return i}resolveWorldCollisions(t,e=.45){if(t.x>250){const i=Ce.x,s=Ce.z;if(t.z>s-5)t.x=Math.max(i-5.2,Math.min(i+5.2,t.x)),t.z=Math.min(s+12.6,t.z);else{const o=t.x-i,l=t.z-(s-14),c=Math.hypot(o,l);c>16.4&&(t.x=i+o/c*16.4,t.z=s-14+l/c*16.4)}for(const o of this.caveColliders){const l=t.x-o.x,c=t.z-o.z,h=Math.hypot(l,c);h<o.r+e&&h>.001&&(t.x=o.x+l/h*(o.r+e),t.z=o.z+c/h*(o.r+e))}return}const n=this.getNearbyTrees(t.x,t.z,2.5);for(const i of n){if(i.chopped)continue;const s=t.x-i.x,a=t.z-i.z,o=Math.hypot(s,a),l=i.radius+e;o<l&&o>.001&&(t.x=i.x+s/o*l,t.z=i.z+a/o*l)}for(const i of this.boulders){const s=t.x-i.x,a=t.z-i.z,o=Math.hypot(s,a),l=i.r+e;o<l&&o>.001&&(t.x=i.x+s/o*l,t.z=i.z+a/o*l)}}update(t,e){const n=performance.now()*.001;for(const i of this.windUniforms)i.uWindTime.value=n;for(let i=this.fallingTrees.length-1;i>=0;i--){const s=this.fallingTrees[i];if(!s.fallen&&(s.vel+=3.2*t,s.angle+=s.vel*t,s.tree.activeMesh&&s.tree.activeMesh.setRotationFromAxisAngle(s.axis,Math.min(Math.PI/2,s.angle)),s.angle>=Math.PI/2-.04)){s.fallen=!0;const a=s.tree;a.activeMesh&&(this.scene.remove(a.activeMesh),a.activeMesh=null);const o=a.type==="pine"?4:3;for(let l=1;l<=o;l++){const c=l*1.9+.5;this.spawnDroppedLog(a.x+s.dirX*c+(Math.random()-.5)*.6,a.z+s.dirZ*c+(Math.random()-.5)*.6,Math.atan2(s.dirX,s.dirZ)+Math.PI/2+(Math.random()-.5)*.4)}e&&e(a),this.fallingTrees.splice(i,1)}}for(const i of this.bushes)i.cooldown>0&&(i.cooldown-=t)}}const xr=260;class rv{constructor(t){this.scene=t,this.geom=new Dt(1,1,1),this.mat=new Se({color:16777215,transparent:!0,opacity:.9}),this.mesh=new Sn(this.geom,this.mat,xr),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Mu),this.particles=[],this.dummy=new ce,this.colorTmp=new Q;for(let e=0;e<xr;e++)this.particles.push({active:!1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,size:.1,grow:0,life:0,maxLife:1,gravity:9.8,r:1,g:1,b:1}),this.dummy.position.set(0,-999,0),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(e,this.dummy.matrix),this.mesh.setColorAt(e,this.colorTmp.setHex(16777215));this.cursor=0,this.scene.add(this.mesh)}emit(t,e,n,i,s={}){const{speed:a=3.2,upSpeed:o=2.4,size:l=.09,grow:c=0,life:h=.65,gravity:u=9.8,color:d=13211228,spread:f=.35}=s,g=new Q(d);for(let _=0;_<i;_++){const m=this.particles[this.cursor];this.cursor=(this.cursor+1)%xr,m.active=!0,m.x=t+(Math.random()-.5)*f,m.y=e+(Math.random()-.5)*f,m.z=n+(Math.random()-.5)*f;const p=Math.random()*Math.PI*2,x=a*(.4+Math.random()*.8);m.vx=Math.cos(p)*x,m.vz=Math.sin(p)*x,m.vy=o*(.5+Math.random()*.9),m.size=l*(.7+Math.random()*.6),m.grow=c,m.maxLife=h*(.75+Math.random()*.5),m.life=m.maxLife,m.gravity=u;const M=.82+Math.random()*.36;m.r=Math.min(1,g.r*M),m.g=Math.min(1,g.g*M),m.b=Math.min(1,g.b*M)}}burstWood(t){this.emit(t.x,t.y,t.z,10,{speed:2.8,upSpeed:2.6,size:.075,life:.55,gravity:11,color:12158285,spread:.25})}burstBlood(t){this.emit(t.x,t.y,t.z,9,{speed:2.5,upSpeed:2.1,size:.07,life:.48,gravity:12,color:10361884,spread:.25})}burstSuitcase(t){this.emit(t.x,t.y,t.z,12,{speed:3.4,upSpeed:3.1,size:.08,life:.7,gravity:10,color:13682357,spread:.4})}burstSmoke(t,e=!0){this.emit(t.x,t.y,t.z,1,{speed:.6,upSpeed:1.85,size:.42,grow:.65,life:3.6,gravity:-.25,color:e?2500134:7302246,spread:.45})}burstFlame(t,e=1){this.emit(t.x,t.y,t.z,1,{speed:.35*e,upSpeed:1.4*e,size:.14*e,grow:-.1,life:.45,gravity:-.9,color:Math.random()>.35?16743199:16765002,spread:.26*e})}update(t){let e=!1,n=!1;for(let i=0;i<xr;i++){const s=this.particles[i];if(!s.active)continue;if(e=!0,s.life-=t,s.life<=0){s.active=!1,this.dummy.scale.set(0,0,0),this.dummy.position.set(0,-999,0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix);continue}s.vy-=s.gravity*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.size=Math.max(.01,s.size+s.grow*t);const a=s.life/s.maxLife,o=s.size*(s.grow>0?1:Math.max(.15,a));this.dummy.position.set(s.x,s.y,s.z),this.dummy.rotation.set(s.life*4,s.life*3,0),this.dummy.scale.set(o,o,o),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix),this.colorTmp.setRGB(s.r,s.g,s.b),this.mesh.setColorAt(i,this.colorTmp),n=!0}e&&(this.mesh.instanceMatrix.needsUpdate=!0),n&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}}const Ve={plane_axe:{name:"Uçak Baltası",cat:"weapon",damage:22,chopPower:1,range:2.9,stamina:10,cooldown:.48,desc:"Uçaktan kurtarılan kırmızı balta. Ağaç kesmek ve savunma için ideal."},stone_axe:{name:"Taş Balta",cat:"weapon",damage:26,chopPower:1.25,range:2.9,stamina:12,cooldown:.54,desc:"Güçlü el yapımı taş balta."},modern_axe:{name:"Modern Balta",cat:"weapon",damage:38,chopPower:1.8,range:3.1,stamina:12,cooldown:.52,desc:"Mağarada bulunan ağır profesyonel balta."},katana:{name:"Katana",cat:"weapon",damage:34,chopPower:.6,range:3.3,stamina:8,cooldown:.3,desc:"Çok hızlı ve keskin çelik kılıç."},spear:{name:"Mızrak",cat:"weapon",damage:28,chopPower:.4,range:3.6,stamina:9,cooldown:.42,desc:"Uzak menzilli sivri av mızrağı."},skull_club:{name:"Kafatası Sopası",cat:"weapon",damage:42,chopPower:.6,range:2.8,stamina:14,cooldown:.62,desc:"Yamyam kafatasından yapılan ağır sopa."},torch:{name:"Meşale",cat:"weapon",damage:18,chopPower:.25,range:2.8,stamina:9,cooldown:.48,ignites:!0,desc:"Yanan meşale: karanlığı aydınlatır ve düşmanları yakar."},bow:{name:"Yay",cat:"weapon",damage:46,chopPower:0,range:36,stamina:10,cooldown:.55,ranged:"arrow",desc:"Avlanmak ve sessiz saldırı için yay. Ok gerektirir."},molotov:{name:"Molotof",cat:"weapon",damage:65,chopPower:0,range:16,stamina:8,cooldown:.7,ranged:"molotov",consumableWeapon:!0,desc:"Fırlatıldığında patlayıp alanı ateşe verir."},arrow:{name:"Ok",cat:"ammo",max:30,desc:"Yay için tüylü ahşap ok."},flare:{name:"İşaret Fişeği",cat:"utility",max:10,desc:"Karanlıkta güçlü kırmızı ışık saçar."},stick:{name:"Dal",cat:"res",max:20,desc:"Ateş, silah ve barınak yapımı için temel dal."},stone:{name:"Taş",cat:"res",max:15,desc:"Taş balta ve taş ocak yapımı için."},leaf:{name:"Yaprak",cat:"res",max:40,desc:"Barınak çatısı ve ateş yakmak için."},cloth:{name:"Kumaş",cat:"res",max:25,desc:"Meşale, yay, ip ve molotof için."},rope:{name:"İp",cat:"res",max:10,desc:"Sağlam bağlantı ipi."},bone:{name:"Kemik",cat:"res",max:20,desc:"Kemik zırh ve totem için."},skull:{name:"Kafatası",cat:"res",max:8,desc:"Kafatası sopası ve korkutucu totem için."},feather:{name:"Tüy",cat:"res",max:30,desc:"Ok üretimi için kuş tüyü."},lizard_skin:{name:"Kertenkele Derisi",cat:"res",max:10,desc:"Gizlilik zırhı yapımında kullanılır."},soda:{name:"Gazoz",cat:"food",max:8,hunger:6,thirst:45,energy:35,desc:"Susuzluğu giderir ve enerji verir."},snack:{name:"Atıştırmalık",cat:"food",max:10,hunger:32,energy:18,desc:"Uçak paketli enerji çubuğu."},meds:{name:"İlaç",cat:"food",max:6,health:45,desc:"Canı hızla yeniler."},booze:{name:"İçki",cat:"res",max:6,energy:-10,hunger:5,thirst:10,desc:"Molotof yapımı için yüksek alkol."},raw_meat:{name:"Çiğ Et",cat:"food",max:8,hunger:12,health:-8,desc:"Yemeden önce ateşte pişirilmesi önerilir."},cooked_meat:{name:"Pişmiş Et",cat:"food",max:8,hunger:52,energy:28,health:14,desc:"Ateşte pişmiş besleyici et."},berries:{name:"Yaban Mersini",cat:"food",max:20,hunger:10,thirst:14,desc:"Orman çalılarından taze meyve."},aloe:{name:"Aloe Vera",cat:"res",max:10,desc:"Şifa karışımı için şifalı bitki."},marigold:{name:"Kadife Çiçeği",cat:"res",max:10,desc:"Şifa karışımı için turuncu bitki."},health_mix:{name:"Şifa Karışımı",cat:"food",max:6,health:65,energy:20,desc:"Bitkisel güçlü ilk yardım karışımı."}},Nc=[{id:"r_spear",name:"Mızrak",req:{stick:2},out:{id:"spear",qty:1},equip:!0},{id:"r_stone_axe",name:"Taş Balta",req:{stick:1,stone:1,rope:1},out:{id:"stone_axe",qty:1},equip:!0},{id:"r_skull_club",name:"Kafatası Sopası",req:{stick:1,skull:1},out:{id:"skull_club",qty:1},equip:!0},{id:"r_torch",name:"Meşale",req:{stick:1,cloth:1},out:{id:"torch",qty:1},equip:!0},{id:"r_molotov",name:"Molotof",req:{booze:1,cloth:1},out:{id:"molotov",qty:1},equip:!0},{id:"r_bow",name:"Yay",req:{stick:1,cloth:1,rope:1},out:{id:"bow",qty:1},equip:!0},{id:"r_arrows",name:"5× Ok",req:{stick:1,feather:5},out:{id:"arrow",qty:5}},{id:"r_health_mix",name:"Şifa Karışımı",req:{aloe:1,marigold:1},out:{id:"health_mix",qty:1}},{id:"r_bone_armor",name:"Kemik Zırh (+25)",req:{bone:4,cloth:2},armorGain:25},{id:"r_stealth_armor",name:"Gizlilik Zırhı (+15)",req:{lizard_skin:1},armorGain:15,stealthBonus:!0},{id:"r_rope",name:"İp",req:{cloth:5},out:{id:"rope",qty:1}}];class av{constructor(){this.items={plane_axe:1,soda:2,snack:2,cloth:2,meds:1,stick:2},this.hotbar=["plane_axe",null,null,null],this.activeSlot=0}getCount(t){return this.items[t]||0}add(t,e=1){const n=Ve[t];if(!n)return!1;const i=n.max||(n.cat==="weapon"?1:99),s=this.getCount(t);if(n.cat==="weapon"&&!n.consumableWeapon){if(this.items[t]=1,!this.hotbar.includes(t)){const a=this.hotbar.findIndex(o=>o===null);a!==-1&&(this.hotbar[a]=t)}return!0}if(this.items[t]=Math.min(i,s+e),n.consumableWeapon&&!this.hotbar.includes(t)){const a=this.hotbar.findIndex(o=>o===null);a!==-1&&(this.hotbar[a]=t)}return!0}remove(t,e=1){const n=this.getCount(t);if(n<e)return!1;const i=n-e;if(i<=0){delete this.items[t];const s=this.hotbar.indexOf(t);s!==-1&&Ve[t]?.consumableWeapon&&(this.hotbar[s]=null,this.activeSlot===s&&(this.activeSlot=0))}else this.items[t]=i;return!0}getEquippedId(){return this.hotbar[this.activeSlot]||"plane_axe"}getEquippedDef(){const t=this.getEquippedId();return Ve[t]||Ve.plane_axe}assignToHotbar(t,e=null){if(!this.getCount(t)||Ve[t]?.cat!=="weapon")return!1;const n=this.hotbar.indexOf(t);if(n!==-1)return this.activeSlot=n,!0;const i=e!==null?e:Math.max(0,this.hotbar.findIndex(s=>s===null));return this.hotbar[i]=t,this.activeSlot=i,!0}canCraft(t){return Object.entries(t.req).every(([e,n])=>this.getCount(e)>=n)}craft(t,e){if(!this.canCraft(t))return{ok:!1,msg:"Yeterli malzeme yok"};for(const[n,i]of Object.entries(t.req))this.remove(n,i);return t.out&&(this.add(t.out.id,t.out.qty),t.equip&&this.assignToHotbar(t.out.id)),t.armorGain&&e&&(e.armor=Math.min(100,e.armor+t.armorGain)),t.stealthBonus&&e&&(e.stealthArmor=Math.min(.65,(e.stealthArmor||.35)+.15)),{ok:!0,msg:`${t.name} üretildi!`}}consume(t,e){const n=Ve[t];return!n||n.cat!=="food"||this.getCount(t)<=0?null:(this.remove(t,1),n.health&&(e.health=Math.max(0,Math.min(100,e.health+n.health))),n.hunger&&(e.hunger=Math.max(0,Math.min(100,e.hunger+n.hunger))),n.thirst&&(e.thirst=Math.max(0,Math.min(100,e.thirst+n.thirst))),n.energy&&(e.energy=Math.max(25,Math.min(100,e.energy+n.energy)),e.stamina=Math.min(e.energy,e.stamina+Math.max(0,n.energy))),n.name)}serialize(){return{items:{...this.items},hotbar:[...this.hotbar],activeSlot:this.activeSlot}}deserialize(t){t&&(t.items&&(this.items={...t.items}),Array.isArray(t.hotbar)&&(this.hotbar=[...t.hotbar]),typeof t.activeSlot=="number"&&(this.activeSlot=t.activeSlot),this.items.plane_axe||(this.items.plane_axe=1),this.hotbar[0]||(this.hotbar[0]="plane_axe"))}}const yr="orman_hayatta_kalma_save_v1",Uc="orman_hayatta_kalma_settings_v1";function vi(){return typeof window<"u"&&window.AndroidBridge&&typeof window.AndroidBridge.saveGame=="function"}class ve{static isNative(){return vi()&&window.AndroidBridge.isAndroidNative?.()===!0}static vibrate(t=30,e=140){try{vi()&&typeof window.AndroidBridge.vibrate=="function"?window.AndroidBridge.vibrate(t,e):navigator.vibrate&&navigator.vibrate(t)}catch{}}static exitApp(){vi()&&typeof window.AndroidBridge.exitApp=="function"&&window.AndroidBridge.exitApp()}static save(t){const e=JSON.stringify(t);try{return vi()?!!window.AndroidBridge.saveGame(e):(localStorage.setItem(yr,e),!0)}catch{return!1}}static load(){try{const t=vi()?window.AndroidBridge.loadGame():localStorage.getItem(yr);return t?JSON.parse(t):null}catch{return null}}static hasSave(){try{return vi()?!!window.AndroidBridge.hasSave():!!localStorage.getItem(yr)}catch{return!1}}static deleteSave(){try{return vi()?!!window.AndroidBridge.deleteSave():(localStorage.removeItem(yr),!0)}catch{return!1}}static loadSettings(){const t={quality:"medium",sensitivity:1,invertY:!1,volume:.7,touchMode:"auto",showFps:!1};try{const e=localStorage.getItem(Uc);return e?{...t,...JSON.parse(e)}:t}catch{return t}}static saveSettings(t){try{localStorage.setItem(Uc,JSON.stringify(t))}catch{}}}class ov{constructor(t,e){this.camera=t,this.terrain=e;const n=Yt.x+2.4,i=Yt.z+12.2;this.pos=new P(n,e.getHeightAt(n,i),i),this.velY=0,this.yaw=-.18,this.pitch=-.04,this.grounded=!0,this.crouching=!1,this.isMoving=!1,this.isSprinting=!1,this.isCave=!1,this.eyeHeightStand=1.72,this.eyeHeightCrouch=1.02,this.currentEyeHeight=this.eyeHeightStand,this.headBobTimer=0,this.stepTimer=0,this.shakeAmount=0,this.damageFlash=0,this.health=100,this.armor=0,this.stamina=100,this.energy=100,this.hunger=95,this.thirst=92,this.cold=12,this.sanity=100,this.stealthArmor=0,this.carriedLogs=0,this.isLighterOn=!1,this.flareTimer=0,this.draggedToCaveOnce=!1,this.isDead=!1}addShake(t){this.shakeAmount=Math.min(.45,Math.max(this.shakeAmount,t))}applyDamage(t,e=!1){if(this.isDead)return 0;let n=t;if(e&&(n*=.22),this.armor>0){const i=Math.min(this.armor,n*.65);this.armor-=i,n-=i}return this.health=Math.max(0,this.health-n),this.damageFlash=Math.min(1,this.damageFlash+(e?.22:.72)),this.sanity=Math.max(0,this.sanity-n*.25),this.addShake(e?.12:.28),this.health<=0&&(this.isDead=!0),n}jump(){return this.grounded&&this.stamina>=12?(this.velY=6.2,this.grounded=!1,this.stamina=Math.max(0,this.stamina-10),!0):!1}getForwardVector(t=new P){return t.set(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),t.normalize()}getHorizontalForward(t=new P){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize(),t}update(t,e,n,i){if(this.isDead)return;this.yaw-=e.lookDeltaX,this.pitch=vn.clamp(this.pitch-e.lookDeltaY,-1.32,1.32);const s=this.carriedLogs>0?.84:1,a=e.sprint&&e.moveY<-.15&&!this.crouching&&this.stamina>6&&this.carriedLogs<2;this.isSprinting=a;let o=this.crouching?2.35:a?7.35:4.45;o*=s,this.cold>82&&(o*=.84);const l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),h=Math.cos(this.yaw),u=-Math.sin(this.yaw),d=(h*e.moveX+l*-e.moveY)*o,f=(u*e.moveX+c*-e.moveY)*o;this.isMoving=Math.hypot(e.moveX,e.moveY)>.08;const g=this.pos.x+d*t,_=this.pos.z+f*t;if(this.isCave?(this.pos.x=g,this.pos.z=_):this.terrain.getHeightAt(g,_)>-.65&&Math.hypot(g,_)<82&&(this.pos.x=g,this.pos.z=_),n.forest.resolveWorldCollisions(this.pos,.45),!this.isCave){for(const E of n.crashSite.colliders){const A=this.pos.x-E.x,T=this.pos.z-E.z,b=Math.hypot(A,T);b<E.r+.4&&b>.001&&(this.pos.x=E.x+A/b*(E.r+.4),this.pos.z=E.z+T/b*(E.r+.4))}n.buildings.resolveCollisions(this.pos,.45)}const m=this.isCave?this.terrain.getCaveHeightAt(this.pos.x,this.pos.z):this.terrain.getHeightAt(this.pos.x,this.pos.z);!this.grounded||this.velY>0?(this.velY-=17.5*t,this.pos.y+=this.velY*t,this.pos.y<=m&&(this.pos.y=m,this.velY=0,this.grounded=!0)):this.pos.y=m;const p=this.crouching?this.eyeHeightCrouch:this.eyeHeightStand;this.currentEyeHeight=vn.lerp(this.currentEyeHeight,p,t*10);let x=0,M=0;if(this.isMoving&&this.grounded){const E=this.isSprinting?11.5:this.crouching?5.2:8.2,A=this.isSprinting?.075:this.crouching?.025:.045;this.headBobTimer+=t*E,x=Math.sin(this.headBobTimer)*A,M=Math.cos(this.headBobTimer*.5)*A*.55,this.stepTimer-=t,this.stepTimer<=0&&(i&&i.playFootstep(this.terrain.getSurfaceType(this.pos.x,this.pos.z)),this.stepTimer=this.isSprinting?.3:this.crouching?.58:.44)}else this.stepTimer=.08;this.shakeAmount>0&&(this.shakeAmount=Math.max(0,this.shakeAmount-t*1.4)),this.damageFlash>0&&(this.damageFlash=Math.max(0,this.damageFlash-t*1.6)),this.flareTimer>0&&(this.flareTimer=Math.max(0,this.flareTimer-t));const v=(Math.random()-.5)*this.shakeAmount*.14,C=(Math.random()-.5)*this.shakeAmount*.14;this.camera.position.set(this.pos.x+h*M+v,this.pos.y+this.currentEyeHeight+x+C,this.pos.z+u*M),this.camera.up.set(0,1,0),this.camera.rotation.order="YXZ",this.camera.rotation.set(this.pitch+C*.25,this.yaw,0,"YXZ"),this._updateVitals(t,n)}_updateVitals(t,e){if(this.isSprinting&&this.isMoving)this.stamina=Math.max(0,this.stamina-14*t),this.energy=Math.max(25,this.energy-.28*t);else{const o=this.cold>80?10:20;this.stamina=Math.min(this.energy,this.stamina+o*t)}this.hunger=Math.max(0,this.hunger-.11*t),this.thirst=Math.max(0,this.thirst-.14*t),this.energy=Math.max(25,this.energy-.04*t);const n=e.buildings.isNearLitFire(this.pos,6.2),i=e.buildings.isInsideShelter(this.pos),s=e.sky.rainIntensity>.35&&!this.isCave&&!i,a=e.sky.isNight&&!this.isCave;if(n||i)this.cold=Math.max(0,this.cold-16*t),this.sanity=Math.min(100,this.sanity+1.2*t);else if(s||a||this.isCave){const o=(s?1.8:0)+(a?1.1:0)+(this.isCave?.65:0);this.cold=Math.min(100,this.cold+o*t)}else this.cold=Math.max(10,this.cold-1.4*t);this.isCave&&(this.sanity=Math.max(0,this.sanity-.32*t)),(this.hunger<=0||this.thirst<=0||this.cold>=96)&&(this.health=Math.max(0,this.health-1.8*t),this.health<=0&&(this.isDead=!0))}getStealthFactor(){let t=this.crouching?.45:this.isSprinting?1.35:.9;return t*=1-(this.stealthArmor||0),t}serialize(){return{x:this.pos.x,y:this.pos.y,z:this.pos.z,yaw:this.yaw,pitch:this.pitch,isCave:this.isCave,health:this.health,armor:this.armor,stamina:this.stamina,energy:this.energy,hunger:this.hunger,thirst:this.thirst,cold:this.cold,sanity:this.sanity,stealthArmor:this.stealthArmor,carriedLogs:this.carriedLogs,isLighterOn:this.isLighterOn,draggedToCaveOnce:this.draggedToCaveOnce}}deserialize(t){t&&(this.pos.set(t.x??this.pos.x,t.y??this.pos.y,t.z??this.pos.z),this.yaw=t.yaw??this.yaw,this.pitch=t.pitch??this.pitch,this.isCave=!!t.isCave,this.health=t.health??100,this.armor=t.armor??0,this.stamina=t.stamina??100,this.energy=t.energy??100,this.hunger=t.hunger??95,this.thirst=t.thirst??92,this.cold=t.cold??12,this.sanity=t.sanity??100,this.stealthArmor=t.stealthArmor??0,this.carriedLogs=t.carriedLogs??0,this.isLighterOn=!!t.isLighterOn,this.draggedToCaveOnce=!!t.draggedToCaveOnce,this.isDead=!1)}}class lv{constructor(t,e,n,i=null){this.vmScene=t,this.worldScene=e,this.textures=n,this.assets=i,this.root=new Kt,this.vmScene.add(this.root),this.rightPivot=new Kt,this.rightPivot.position.set(.42,-.44,-.66),this.root.add(this.rightPivot),this.leftPivot=new Kt,this.leftPivot.position.set(-.34,-.34,-.52),this.root.add(this.leftPivot),this.logCarryGroup=new Kt,this.logCarryGroup.position.set(-.34,-.22,-.62),this.root.add(this.logCarryGroup),this.skinMat=new rt({color:12753020,roughness:.72,metalness:.02}),this.jacketMat=new rt({color:3225645,roughness:.9}),this.woodMat=i?.tex?.bark_diff?new rt({map:i.tex.bark_diff,normalMap:i.tex.bark_nor,roughness:.86}):new rt({color:7030312,roughness:.85}),this.metalMat=new rt({color:13029336,roughness:.22,metalness:.92}),this.redAxeMat=new rt({color:11873058,roughness:.36,metalness:.42}),this.stoneMat=i?.tex?.rock_diff?new rt({map:i.tex.rock_diff,normalMap:i.tex.rock_nor,roughness:.88}):new rt({color:7238253,roughness:.9}),this.clothMat=new rt({color:14668989,roughness:.92}),this.flameMat=new Se({color:new Q(2.4,1.35,.32)});const s=new X(new Fe(.052,.28,6,12),this.skinMat);s.rotation.x=Math.PI*.42,s.position.set(.04,-.06,.14);const a=new X(new wt(.066,.072,.14,12),this.jacketMat);a.rotation.x=Math.PI*.42,a.position.set(.05,-.1,.3),this.rightPivot.add(s,a),this.weaponMeshes={},this.activeWeaponId=null,this._buildWeapons(),this._buildLighterAndLogs(),this.handLight=new $n(16751424,0,16,1.4),this.worldScene.add(this.handLight),this.swingTime=0,this.swingDur=.42,this.swinging=!1,this.swingHitFired=!1,this.blockMix=0,this.swayTimer=0,this.projectiles=[],this.firePools=[],this.equip("plane_axe")}_buildWeapons(){const t=(B,V)=>{V.visible=!1,this.rightPivot.add(V),this.weaponMeshes[B]=V},e=new Kt;if(this.assets?.models?.hatchet){const B=this.assets.models.hatchet.clone(),V=new Rn().setFromObject(B),O=new P;V.getSize(O);const W=.62/(Math.max(O.x,O.y,O.z)||1);B.scale.setScalar(W);const st=new P;V.getCenter(st),B.position.set(-st.x*W,-V.min.y*W-.04,-st.z*W),B.rotation.y=Math.PI*.52,e.add(B)}else{const B=new X(new wt(.022,.026,.68,10),this.woodMat);B.position.set(0,.22,0);const V=new X(new Dt(.04,.16,.26),this.redAxeMat);V.position.set(0,.48,-.08);const O=new X(new Dt(.018,.17,.07),this.metalMat);O.position.set(0,.48,-.22),e.add(B,V,O)}t("plane_axe",e);const n=new Kt,i=new X(new wt(.024,.028,.66,9),this.woodMat);i.position.set(0,.2,0);const s=new X(new ci(.11,1),this.stoneMat);s.scale.set(.42,.85,1.38),s.position.set(0,.46,-.09);const a=new X(new wt(.045,.045,.12,8),this.clothMat);a.position.set(0,.46,0),n.add(i,s,a),t("stone_axe",n);const o=new Kt,l=new X(new wt(.022,.026,.74,10),new rt({color:3885138,roughness:.55}));l.position.set(0,.24,0);const c=new X(new Dt(.042,.18,.28),this.metalMat);c.position.set(0,.54,-.09),o.add(l,c),t("modern_axe",o);const h=new Kt,u=new X(new wt(.018,.02,.26,10),new rt({color:1973790,roughness:.75}));u.position.set(0,.04,0);const d=new X(new wt(.055,.055,.015,12),new rt({color:13215820,metalness:.88,roughness:.25}));d.position.set(0,.17,0);const f=new X(new Dt(.01,.82,.036),this.metalMat);f.position.set(0,.58,-.01),h.add(u,d,f),t("katana",h);const g=new Kt,_=new X(new wt(.016,.02,1.35,8),this.woodMat);_.rotation.x=Math.PI*.42,_.position.set(0,.18,-.35);const m=new X(new cn(.028,.2,7),this.stoneMat);m.rotation.x=-Math.PI*.08,m.position.set(0,.34,-1),g.add(_,m),t("spear",g);const p=new Kt,x=new X(new wt(.024,.03,.65,9),this.woodMat);x.position.set(0,.2,0);const M=new X(new Me(.11,12,10),new rt({color:14274488,roughness:.65}));M.position.set(0,.52,-.02),p.add(x,M),t("skull_club",p);const v=new Kt,C=new X(new wt(.022,.025,.58,9),this.woodMat);C.position.set(0,.18,0);const E=new X(new Me(.055,9,9),this.clothMat);E.position.set(0,.48,0),this.torchFlame=new X(new cn(.06,.2,8),this.flameMat),this.torchFlame.position.set(0,.6,0),v.add(C,E,this.torchFlame),t("torch",v);const A=new Kt,T=new X(new ks(.32,.018,8,20,Math.PI),this.woodMat);T.rotation.z=-Math.PI/2,T.position.set(0,.18,-.15);const b=new X(new wt(.004,.004,.64,5),this.clothMat);b.position.set(0,.18,-.15),A.add(T,b),t("bow",A);const y=new Kt,L=new X(new wt(.032,.052,.24,12),new rt({color:3892787,transparent:!0,opacity:.82,roughness:.12,metalness:.15}));L.position.set(0,.14,0);const k=new X(new Dt(.025,.09,.025),this.clothMat);k.position.set(0,.29,0);const U=new X(new cn(.032,.09,7),this.flameMat);U.position.set(0,.37,0),y.add(L,k,U),t("molotov",y)}_buildLighterAndLogs(){const t=new X(new Fe(.048,.26,6,12),this.skinMat);t.rotation.x=Math.PI*.44,t.position.set(-.04,-.06,.14);const e=new X(new wt(.062,.068,.14,12),this.jacketMat);e.rotation.x=Math.PI*.44,e.position.set(-.05,-.1,.28),this.leftPivot.add(t,e);const n=new X(new Dt(.058,.088,.026),this.metalMat);n.position.set(0,.05,-.04);const i=new X(new wt(.012,.014,.032,8),new rt({color:13215820,metalness:.9,roughness:.28}));i.position.set(0,.1,-.04),this.lighterLid=new X(new Dt(.058,.038,.026),this.metalMat),this.lighterLid.position.set(0,.105,-.04),this.lighterFlame=new X(new cn(.024,.08,8),this.flameMat),this.lighterFlame.position.set(0,.15,-.04),this.leftPivot.add(n,i,this.lighterLid,this.lighterFlame);const s=this.woodMat,a=new rt({map:this.textures.get("logEnd"),roughness:.82}),o=new wt(.095,.1,1.35,10);o.rotateX(Math.PI/2),this.carriedLog1=new X(o,[s,a,a]),this.carriedLog1.position.set(-.05,0,-.15),this.carriedLog2=new X(o,[s,a,a]),this.carriedLog2.position.set(.12,.08,-.15),this.logCarryGroup.add(this.carriedLog1,this.carriedLog2)}equip(t){if(this.activeWeaponId!==t){this.activeWeaponId=t;for(const[e,n]of Object.entries(this.weaponMeshes))n.visible=e===t;this.weaponMeshes[t]||(this.weaponMeshes.plane_axe.visible=!0,this.activeWeaponId="plane_axe")}}triggerSwing(t=.42){return this.swinging?!1:(this.swinging=!0,this.swingHitFired=!1,this.swingTime=0,this.swingDur=Math.max(.24,t*.88),!0)}spawnArrow(t,e){const n=new X(new wt(.015,.015,.85,6),this.woodMat);n.quaternion.setFromUnitVectors(new P(0,1,0),e),n.position.copy(t),this.worldScene.add(n),this.projectiles.push({type:"arrow",mesh:n,pos:t.clone(),vel:e.clone().multiplyScalar(28),life:4})}spawnMolotov(t,e){const n=new X(new Me(.14,10,10),this.flameMat);n.position.copy(t),this.worldScene.add(n),this.projectiles.push({type:"molotov",mesh:n,pos:t.clone(),vel:e.clone().multiplyScalar(14).add(new P(0,3.6,0)),life:3})}update(t,e,n,i){const s=e.isMoving?e.isSprinting?10.5:7:1.8,a=e.isMoving?e.isSprinting?.025:.014:.004;this.swayTimer+=t*s;const o=Math.cos(this.swayTimer*.5)*a,l=Math.abs(Math.sin(this.swayTimer))*a*.7;this.blockMix=vn.lerp(this.blockMix,n&&!this.swinging?1:0,t*12);let c=0,h=0,u=0,d=0,f=0;if(this.swinging){this.swingTime+=t;const p=this.swingTime/this.swingDur;if(p<.28){const x=p/.28;c=.55*x,u=-.35*x,d=.1*x}else if(p<.58){const x=(p-.28)/.3;c=.55-1.55*x,u=-.35+1.05*x,f=-.22*x,d=.1-.26*x,p>=.44&&!this.swingHitFired&&(this.swingHitFired=!0,i&&i())}else if(p<1){const x=1-(p-.58)/.42;c=-1*x,u=.7*x,f=-.22*x,d=-.16*x}else this.swinging=!1}this.rightPivot.position.set(.42+o+f-this.blockMix*.28,-.44-l+this.blockMix*.2,-.66+d+this.blockMix*.08),this.rightPivot.rotation.set(c-.14-this.blockMix*.3,h+.34+this.blockMix*.65,u+.16+this.blockMix*.85);const g=e.isLighterOn&&e.carriedLogs===0;if(this.leftPivot.visible=g,this.logCarryGroup.visible=e.carriedLogs>0,this.carriedLog1.visible=e.carriedLogs>=1,this.carriedLog2.visible=e.carriedLogs>=2,g){this.leftPivot.position.set(-.34-o*.6,-.32-l*.6,-.5),this.lighterLid.rotation.z=.95,this.lighterLid.position.set(-.04,.12,-.04);const p=.85+Math.sin(performance.now()*.025)*.18+Math.random()*.08;this.lighterFlame.scale.set(p,p,p)}if(this.activeWeaponId==="torch"&&this.torchFlame){const p=.88+Math.random()*.28;this.torchFlame.scale.set(p,p,p)}const _=this.activeWeaponId==="torch",m=e.flareTimer>0;if(m||_||e.isLighterOn){const p=e.getHorizontalForward();if(this.handLight.position.set(e.pos.x+p.x*.65,e.pos.y+e.currentEyeHeight-.15,e.pos.z+p.z*.65),m)this.handLight.color.setHex(16726831),this.handLight.intensity=3.4+Math.random()*.6,this.handLight.distance=24;else if(_)this.handLight.color.setHex(16747563),this.handLight.intensity=3+Math.random()*.45,this.handLight.distance=19;else{this.handLight.color.setHex(16754253);const x=e.isCave?1.85:1;this.handLight.intensity=(2.4+Math.random()*.3)*x,this.handLight.distance=e.isCave?24:15}}else this.handLight.intensity=0}updateProjectiles(t,e,n,i,s,a){for(let o=this.projectiles.length-1;o>=0;o--){const l=this.projectiles[o];l.life-=t,l.vel.y-=(l.type==="arrow"?9.2:12.5)*t,l.pos.addScaledVector(l.vel,t),l.mesh.position.copy(l.pos),l.type==="arrow"&&l.mesh.quaternion.setFromUnitVectors(new P(0,1,0),l.vel.clone().normalize());let c=!1;for(const u of n.enemies)if(!u.dead&&Math.hypot(l.pos.x-u.x,l.pos.z-u.z)<.85&&Math.abs(l.pos.y-(u.y+1.05))<1.1){c=!0,l.type==="arrow"?n.damageEnemy(u,46,!1,s,a):this._explodeMolotov(l.pos,n,s,a);break}!c&&l.type==="arrow"&&i&&(c=i.hitNear(l.pos,40,s,a));const h=l.pos.x>250?e.getCaveHeightAt(l.pos.x,l.pos.z):e.getHeightAt(l.pos.x,l.pos.z);(c||l.pos.y<=h+.1||l.life<=0)&&(l.type==="molotov"&&!c&&this._explodeMolotov(l.pos,n,s,a),this.worldScene.remove(l.mesh),this.projectiles.splice(o,1))}for(let o=this.firePools.length-1;o>=0;o--){const l=this.firePools[o];l.life-=t,Math.random()<.5&&s.burstFlame(l.pos,1.5);for(const c of n.enemies)!c.dead&&Math.hypot(c.x-l.pos.x,c.z-l.pos.z)<3.4&&(c.burnTimer=Math.max(c.burnTimer,5.5));l.life<=0&&(this.worldScene.remove(l.light),this.firePools.splice(o,1))}}_explodeMolotov(t,e,n,i){i&&i.playMolotovExplode(),n.emit(t.x,t.y+.3,t.z,26,{speed:4.5,upSpeed:4.2,size:.25,life:.75,gravity:4,color:16738842,spread:.6});for(const a of e.enemies)!a.dead&&Math.hypot(a.x-t.x,a.z-t.z)<4.5&&e.damageEnemy(a,55,!0,n,i);const s=new $n(16739098,4.2,18);s.position.set(t.x,t.y+1,t.z),this.worldScene.add(s),this.firePools.push({pos:t.clone(),light:s,life:7.5})}}const Uh=[{id:"basic_fire",name:"Basit Ateş",cat:"Ateş",req:{stick:2,leaf:5},desc:"Sıcaklık, ışık sağlar ve çiğ et pişirir."},{id:"fire_pit",name:"Taş Ocak",cat:"Ateş",req:{stick:3,stone:6,leaf:5},desc:"Uzun süre yanan büyük kamp ateşi."},{id:"leaf_shelter",name:"Yaprak Barınak",cat:"Barınak",req:{stick:6,leaf:15},desc:"Hızlı barınak: Kaydet ve sabaha kadar uyu."},{id:"log_cabin",name:"Ahşap Kulübe",cat:"Barınak",req:{log:12,stick:6},desc:"Kalıcı korunaklı ev: Kaydet, uyu, yağmurdan korun."},{id:"defensive_wall",name:"Savunma Duvarı",cat:"Savunma",req:{log:4},desc:"Yamyamları durduran sivri kazık duvar."},{id:"drying_rack",name:"Kurutma Askısı",cat:"Yiyecek",req:{stick:5},desc:"Çiğ eti kurutarak bozulmayan yemeğe çevirir."},{id:"standing_torch",name:"Ayaklı Meşale",cat:"Ateş",req:{stick:2,cloth:1,stone:2},desc:"Kamp çevresini gece boyu aydınlatır."},{id:"skull_effigy",name:"Kafatası Totemi",cat:"Savunma",req:{stick:3,skull:1,bone:2},desc:"Yakıldığında yamyamları korkutup uzaklaştırır."},{id:"water_collector",name:"Yağmur Toplayıcı",cat:"Yiyecek",req:{stick:4,cloth:2},desc:"Yağmurda ve zamanla temiz içme suyu biriktirir."}],ai=Object.fromEntries(Uh.map(r=>[r.id,r]));class cv{constructor(t,e,n,i=[],s=null){this.scene=t,this.terrain=e,this.textures=n,this.structures=[],this.placingType=null,this.ghostMesh=null,this.ghostRotY=0,this.ghostValid=!1,this.ghostPos=new P,this.woodMat=s?.tex?.bark_diff?new rt({map:s.tex.bark_diff,normalMap:s.tex.bark_nor,roughnessMap:s.tex.bark_rough,roughness:.9}):new rt({map:n.get("bark"),roughness:.9}),this.plankMat=s?.tex?.planks_diff?new rt({map:s.tex.planks_diff,normalMap:s.tex.planks_nor,roughnessMap:s.tex.planks_rough,roughness:.85}):new rt({map:n.get("woodPlank"),roughness:.85}),this.stoneMat=s?.tex?.rock_diff?new rt({map:s.tex.rock_diff,normalMap:s.tex.rock_nor,roughnessMap:s.tex.rock_rough,roughness:.9}):new rt({map:n.get("rock"),roughness:.92}),this.leafMat=s?.tex?.pine_bough?new rt({map:s.tex.pine_bough,alphaTest:.35,roughness:.85,side:Re}):new rt({map:n.get("leaf"),roughness:.9,side:Re}),this.boneMat=new rt({color:14275006,roughness:.68}),this.clothMat=new rt({color:14273973,roughness:.9}),this.emberMat=new Se({color:new Q(2.6,.92,.18)}),this.ghostOkMat=new Se({color:6478325,wireframe:!0,transparent:!0,opacity:.72}),this.ghostBadMat=new Se({color:15878203,wireframe:!0,transparent:!0,opacity:.72});for(const a of i)this._createStructureInstance(a)}startPlacement(t){if(!ai[t])return;this.cancelPlacement(),this.placingType=t,this.ghostRotY=0;const e=this._buildMeshForType(t);e.traverse(n=>{n.isMesh&&(n.material=this.ghostOkMat)}),this.ghostMesh=e,this.scene.add(e)}rotatePlacement(){this.ghostRotY+=Math.PI/8}cancelPlacement(){this.placingType=null,this.ghostMesh&&(this.scene.remove(this.ghostMesh),this.ghostMesh=null)}confirmPlacement(t){if(!this.placingType||!this.ghostValid)return!1;const e={id:`b_${Date.now()}_${Math.floor(Math.random()*999)}`,type:this.placingType,x:this.ghostPos.x,y:this.ghostPos.y,z:this.ghostPos.z,rotY:this.ghostRotY,added:{},built:!1,lit:!1,fuel:0,meatCooking:0,meatTimer:0,meatCooked:0,water:0};return this._createStructureInstance(e),this.cancelPlacement(),t&&t.playBuildPlace(),!0}_createStructureInstance(t){const e={...t,added:{...t.added||{}}},n=this._buildMeshForType(e.type);if(n.position.set(e.x,e.y,e.z),n.rotation.y=e.rotY,this.scene.add(n),e.group=n,["basic_fire","fire_pit","standing_torch","skull_effigy"].includes(e.type)){const i=e.type==="standing_torch"?2.1:e.type==="skull_effigy"?2:.7,s=new $n(16747054,e.lit?4:0,e.type==="fire_pit"?24:16,1.35);s.position.set(0,i,0),n.add(s),e.light=s;const a=new X(new Me(e.type==="fire_pit"?.34:.2,8,6),this.emberMat);a.scale.set(1.2,.45,1.2),a.position.set(0,e.type==="standing_torch"?2.15:e.type==="skull_effigy"?2.1:.14,0),a.visible=!!e.lit,n.add(a),e.emberMesh=a}this._applyStructureVisualState(e),this.structures.push(e)}_applyStructureVisualState(t){const e=ai[t.type]?.req||{};let n=0,i=0;for(const[a,o]of Object.entries(e))n+=o,i+=Math.min(o,t.added[a]||0);const s=n>0?i/n:1;t.built=s>=1,t.group.traverse(a=>{!a.isMesh||a===t.emberMesh||(t.built?a.material=a.userData.solidMat||a.material:(a.userData.bpMat||(a.userData.bpMat=new Se({color:s>.05?16107618:15267071,wireframe:!0,transparent:!0,opacity:.45+s*.4})),a.material=a.userData.bpMat))})}_mk(t,e,n=0,i=0,s=0,a=0,o=0,l=0){const c=new X(t,e);return c.position.set(n,i,s),c.rotation.set(a,o,l),c.castShadow=!0,c.receiveShadow=!0,c.userData.solidMat=e,c}_buildMeshForType(t){const e=new Kt;if(t==="basic_fire")for(let n=0;n<6;n++){const i=n/6*Math.PI*2;e.add(this._mk(new wt(.04,.05,.85,7),this.woodMat,Math.cos(i)*.25,.14,Math.sin(i)*.25,Math.PI/2-.35,i,0))}else if(t==="fire_pit"){for(let n=0;n<8;n++){const i=n/8*Math.PI*2;e.add(this._mk(new ci(.24,1),this.stoneMat,Math.cos(i)*.68,.15,Math.sin(i)*.68))}for(let n=0;n<5;n++){const i=n/5*Math.PI*2;e.add(this._mk(new wt(.05,.06,.95,7),this.woodMat,Math.cos(i)*.2,.22,Math.sin(i)*.2,.65,i,0))}}else if(t==="leaf_shelter")e.add(this._mk(new Dt(2.3,.16,2.5),this.leafMat,0,.9,0,-.52,0,0)),e.add(this._mk(new wt(.06,.07,1.8,7),this.woodMat,-1.05,.85,-.95)),e.add(this._mk(new wt(.06,.07,1.8,7),this.woodMat,1.05,.85,-.95));else if(t==="log_cabin")e.add(this._mk(new Dt(4.4,.22,4.2),this.plankMat,0,.11,0)),e.add(this._mk(new Dt(4.4,2.35,.28),this.woodMat,0,1.25,-1.96)),e.add(this._mk(new Dt(.28,2.35,4.2),this.woodMat,-2.06,1.25,0)),e.add(this._mk(new Dt(.28,2.35,4.2),this.woodMat,2.06,1.25,0)),e.add(this._mk(new Dt(1.4,2.35,.28),this.woodMat,-1.5,1.25,1.96)),e.add(this._mk(new Dt(1.4,2.35,.28),this.woodMat,1.5,1.25,1.96)),e.add(this._mk(new Dt(5.1,.22,2.8),this.plankMat,0,3,-1.05,.42,0,0)),e.add(this._mk(new Dt(5.1,.22,2.8),this.plankMat,0,3,1.05,-.42,0,0));else if(t==="defensive_wall")for(let n=-3;n<=3;n++)e.add(this._mk(new wt(.16,.19,2.6,8),this.woodMat,n*.34,1.25,0)),e.add(this._mk(new cn(.16,.45,8),this.plankMat,n*.34,2.75,0));else if(t==="drying_rack")e.add(this._mk(new wt(.05,.06,1.9,7),this.woodMat,-.85,.95,0)),e.add(this._mk(new wt(.05,.06,1.9,7),this.woodMat,.85,.95,0)),e.add(this._mk(new wt(.04,.04,1.9,7),this.woodMat,0,1.75,0,0,0,Math.PI/2));else if(t==="standing_torch")e.add(this._mk(new wt(.06,.08,2.1,8),this.woodMat,0,1.05,0)),e.add(this._mk(new ci(.24,1),this.stoneMat,0,.12,0)),e.add(this._mk(new Me(.12,9,9),this.clothMat,0,2.08,0));else if(t==="skull_effigy")e.add(this._mk(new wt(.06,.08,2.2,8),this.woodMat,0,1.1,0)),e.add(this._mk(new wt(.04,.05,1.2,6),this.woodMat,0,1.4,0,0,0,.85)),e.add(this._mk(new wt(.04,.05,1.2,6),this.woodMat,0,1.4,0,0,0,-.85)),e.add(this._mk(new Me(.24,10,10),this.boneMat,0,2.25,0));else if(t==="water_collector"){for(const[n,i]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.add(this._mk(new wt(.04,.05,1.05,6),this.woodMat,n,.52,i));e.add(this._mk(new Dt(1.15,.08,1.15),this.clothMat,0,1.05,0))}return e}getMissingInfo(t){const e=ai[t.type]?.req||{},n=[];for(const[i,s]of Object.entries(e)){const a=t.added[i]||0;a<s&&n.push({key:i,cur:a,need:s})}return n}addMaterialToStructure(t,e,n,i){const s=this.getMissingInfo(t);if(!s.length)return{ok:!1,msg:"Zaten tamamlandı"};for(const o of s){if(o.key==="log"&&e.carriedLogs>0)return e.carriedLogs-=1,t.added.log=(t.added.log||0)+1,this._applyStructureVisualState(t),i&&i[t.built?"playBuildComplete":"playBuildPlace"](),{ok:!0,built:t.built,msg:t.built?`${ai[t.type].name} tamamlandı!`:`Kütük eklendi (${t.added.log}/${o.need})`};if(o.key!=="log"&&n.getCount(o.key)>0)return n.remove(o.key,1),t.added[o.key]=(t.added[o.key]||0)+1,this._applyStructureVisualState(t),i&&i[t.built?"playBuildComplete":"playBuildPlace"](),{ok:!0,built:t.built,msg:t.built?`${ai[t.type].name} tamamlandı!`:`Malzeme eklendi (${t.added[o.key]}/${o.need})`}}const a={log:"Kütük",stick:"Dal",stone:"Taş",leaf:"Yaprak",cloth:"Kumaş",bone:"Kemik",skull:"Kafatası"};return{ok:!1,msg:`Eksik: ${s.map(o=>`${a[o.key]||o.key} ${o.cur}/${o.need}`).join(", ")}`}}getNearestStructure(t,e=3.2){let n=null,i=e;for(const s of this.structures){const a=Math.hypot(t.x-s.x,t.z-s.z);a<i&&(i=a,n=s)}return n}isNearLitFire(t,e=6.2){return this.structures.some(n=>n.built&&n.lit&&["basic_fire","fire_pit","standing_torch"].includes(n.type)&&Math.hypot(t.x-n.x,t.z-n.z)<e)}isNearLitEffigy(t,e=13.5){return this.structures.some(n=>n.built&&n.lit&&n.type==="skull_effigy"&&Math.hypot(t.x-n.x,t.z-n.z)<e)}isInsideShelter(t){return this.structures.some(e=>e.built&&(e.type==="log_cabin"&&Math.hypot(t.x-e.x,t.z-e.z)<2.3||e.type==="leaf_shelter"&&Math.hypot(t.x-e.x,t.z-e.z)<1.8))}resolveCollisions(t,e=.45){for(const n of this.structures){if(!n.built||n.type!=="defensive_wall")continue;const i=t.x-n.x,s=t.z-n.z,a=Math.cos(-n.rotY),o=Math.sin(-n.rotY),l=i*a-s*o,c=i*o+s*a;if(Math.abs(l)<1.25&&Math.abs(c)<.35+e){const h=c>=0?.35+e:-(.35+e),u=Math.cos(n.rotY),d=Math.sin(n.rotY);t.x=n.x+l*u-h*d,t.z=n.z+l*d+h*u}}}update(t,e,n,i){if(this.placingType&&this.ghostMesh){const s=e.getHorizontalForward(),a=e.pos.x+s.x*3.8,o=e.pos.z+s.z*3.8,l=this.terrain.getHeightAt(a,o);this.ghostPos.set(a,l,o),this.ghostMesh.position.copy(this.ghostPos),this.ghostMesh.rotation.y=this.ghostRotY;const c=!e.isCave&&l>1.35&&!this.terrain.isInPond(a,o)&&this.terrain.getNormalYAt(a,o)>.84;this.ghostValid=c;const h=c?this.ghostOkMat:this.ghostBadMat;this.ghostMesh.traverse(u=>{u.isMesh&&(u.material=h)})}for(const s of this.structures)if(s.built){if(s.emberMesh&&(s.emberMesh.visible=!!s.lit),s.lit){if(s.fuel-=t,s.fuel<=0&&(s.lit=!1,s.fuel=0),s.light){const a=s.type==="fire_pit"?4.4:3.2;s.light.intensity=a+Math.sin(performance.now()*.017)*.55+Math.random()*.3}if(Math.random()<.35&&n){const a=s.type==="standing_torch"?2.15:s.type==="skull_effigy"?2.1:.45;n.burstFlame(new P(s.x,s.y+a,s.z),s.type==="fire_pit"?1.25:.9)}s.meatCooking>0&&(s.meatTimer-=t,s.meatTimer<=0&&(s.meatCooked+=s.meatCooking,s.meatCooking=0))}else s.light&&(s.light.intensity=0);s.type==="drying_rack"&&s.meatCooking>0&&(s.meatTimer-=t,s.meatTimer<=0&&(s.meatCooked+=s.meatCooking,s.meatCooking=0)),s.type==="water_collector"&&(s.water=Math.min(100,(s.water||0)+(.8+i*12)*t))}}serialize(){return this.structures.map(t=>({id:t.id,type:t.type,x:t.x,y:t.y,z:t.z,rotY:t.rotY,added:{...t.added},built:t.built,lit:t.lit,fuel:t.fuel,meatCooking:t.meatCooking,meatTimer:t.meatTimer,meatCooked:t.meatCooked,water:t.water}))}}class hv{constructor(t,e,n){this.scene=t,this.terrain=e,this.enemies=[],this.spawnTimer=115,this.skinMat=new rt({map:n.get("cannibalSkin"),roughness:.62,metalness:.04}),this.paleMat=new rt({color:12367274,roughness:.56,metalness:.06}),this.socketMat=new rt({color:1446416,roughness:.9}),this.eyeMat=new Se({color:new Q(1.6,1.55,1.35)}),this.hairMat=new rt({color:1775380,roughness:.95}),this.clothMat=new rt({color:3877922,roughness:.94}),this.clubMat=new rt({color:5059617,roughness:.88}),this.boneMat=new rt({color:14274488,roughness:.68}),this._spawnEnemy("brute",Ce.x+1.5,Ce.z-16.5,!0),this._spawnEnemy("scout",Ce.x-4,Ce.z-8.5,!0)}_buildCannibalMesh(t){const e=new Kt,n=t==="brute",i=n?this.paleMat:this.skinMat,s=n?1.32:1.02,a=new X(new Fe(.21,.34,6,12),i);a.scale.set(1.12,1,.72),a.position.set(0,1.24,0),a.castShadow=!0;const o=new X(new Fe(.15,.22,5,10),i);o.scale.set(1,1,.78),o.position.set(0,.94,0);const l=new X(new wt(.18,.22,.28,10),this.clothMat);l.position.set(0,.82,0);const c=new X(new ks(.15,.025,6,12),this.boneMat);c.rotation.x=Math.PI/2+.15,c.position.set(0,1.5,.02);const h=new X(new wt(.065,.08,.16,8),i);h.position.set(0,1.54,.01);const u=new X(new Me(.17,14,12),i);u.scale.set(.9,1.08,.98),u.position.set(0,1.72,.04),u.castShadow=!0;const d=new X(new Me(.18,10,8,0,Math.PI*2,0,Math.PI*.58),this.hairMat);d.position.set(0,1.75,0);for(const M of[-.058,.058]){const v=new X(new Me(.036,7,7),this.socketMat);v.position.set(M,1.73,.185);const C=new X(new Me(.015,6,6),this.eyeMat);C.position.set(M,1.73,.212),e.add(v,C)}const f=new X(new Fe(.082,.56,6,10),i);f.position.set(-.13,.42,0),f.castShadow=!0;const g=f.clone();g.position.x=.13;const _=new Kt;_.position.set(-.29,1.44,0);const m=new X(new Fe(.06,.54,6,10),i);m.position.set(0,-.29,0),m.castShadow=!0,_.add(m);const p=new Kt;p.position.set(.29,1.44,0);const x=new X(new Fe(.06,.54,6,10),i);if(x.position.set(0,-.29,0),x.castShadow=!0,p.add(x),t!=="scout"){const M=new X(new wt(.025,.055,.78,8),this.clubMat);M.position.set(0,-.58,.24),M.rotation.x=Math.PI*.42,p.add(M)}if(n){const M=new X(new Fe(.058,.48,6,10),i);M.position.set(-.28,1.15,.18),M.rotation.x=-.78,e.add(M),a.rotation.x=.18,u.position.z=.1}return e.add(a,o,l,c,h,u,d,f,g,_,p),e.scale.setScalar(s),{group:e,legL:f,legR:g,armL:_,armR:p}}_spawnEnemy(t,e,n,i=!1){const s=i?this.terrain.getCaveHeightAt(e,n):this.terrain.getHeightAt(e,n),a=this._buildCannibalMesh(t);a.group.position.set(e,s,n),this.scene.add(a.group),this.enemies.push({id:`can_${Date.now()}_${Math.random()}`,kind:t,isCave:i,x:e,y:s,z:n,yaw:0,hp:t==="brute"?140:t==="warrior"?78:52,maxHp:t==="brute"?140:t==="warrior"?78:52,state:"patrol",stateTimer:3+Math.random()*4,attackCooldown:1,windupTimer:0,burnTimer:0,burnTick:0,dead:!1,looted:!1,deathTimer:0,walkPhase:Math.random()*6,targetX:e,targetZ:n,...a})}spawnNearPlayer(t,e=!1){if(this.enemies.filter(h=>!h.isCave&&!h.dead).length>=6)return;const i=Math.random()*Math.PI*2,s=e?18+Math.random()*10:24+Math.random()*10,a=Math.max(-68,Math.min(68,t.pos.x+Math.cos(i)*s)),o=Math.max(-62,Math.min(58,t.pos.z+Math.sin(i)*s));if(this.terrain.getHeightAt(a,o)<2)return;const c=e&&Math.random()<.65||Math.random()<.45?"warrior":"scout";this._spawnEnemy(c,a,o,!1)}damageEnemy(t,e,n=!1,i,s){!t||t.dead||(t.hp-=e,n&&(t.burnTimer=5.5),i&&i.burstBlood(new P(t.x,t.y+1.15,t.z)),s&&s.playHitFlesh(),t.hp<=0?(t.dead=!0,t.state="dead",t.group.rotation.x=-Math.PI/2,t.group.position.y=t.y+.16,t.deathTimer=60,s&&s.playCannibalScream(.24)):t.hp<t.maxHp*.28&&t.kind==="scout"?(t.state="retreat",t.stateTimer=6):(t.state="chase",t.stateTimer=12))}lootDeadEnemy(t){return!t||!t.dead||t.looted?null:(t.looted=!0,t.deathTimer=1.5,[{id:"bone",qty:t.kind==="brute"?4:2},{id:"skull",qty:1}])}getNearbyCorpse(t,e=2.6){for(const n of this.enemies)if(n.dead&&!n.looted&&Math.hypot(t.x-n.x,t.z-n.z)<e)return n;return null}update(t,e,n,i,s,a,o){if(!e.isCave&&(this.spawnTimer-=t,this.spawnTimer<=0)){const c=n.isNight;this.spawnNearPlayer(e,c);const h=Math.max(.55,1-(n.day-1)*.12);this.spawnTimer=(c?32:58)*h+Math.random()*20}const l=e.getStealthFactor();for(let c=this.enemies.length-1;c>=0;c--){const h=this.enemies[c];if(h.dead){h.deathTimer-=t,h.deathTimer<=0&&(this.scene.remove(h.group),this.enemies.splice(c,1));continue}if(h.isCave!==e.isCave||h.burnTimer>0&&(h.burnTimer-=t,h.burnTick-=t,Math.random()<.45&&s&&s.burstFlame(new P(h.x,h.y+1,h.z),.9),h.burnTick<=0&&(h.burnTick=.65,this.damageEnemy(h,10,!1,s,null),h.dead)))continue;const u=e.pos.x-h.x,d=e.pos.z-h.z,f=Math.hypot(u,d),g=(n.isNight?24:19)*l;!h.isCave&&i.isNearLitEffigy(new P(h.x,h.y,h.z))&&h.kind!=="brute"&&(h.state="retreat",h.stateTimer=4),h.stateTimer-=t,h.attackCooldown>0&&(h.attackCooldown-=t);let m=0,p=0,x=0;if(h.state==="patrol")if(f<g)h.state=h.kind==="scout"&&!n.isNight&&Math.random()<.55?"stalk":"chase",h.stateTimer=5+Math.random()*4,a&&a.playCannibalScream(.22);else{(h.stateTimer<=0||Math.hypot(h.targetX-h.x,h.targetZ-h.z)<2)&&(h.targetX=h.x+(Math.random()-.5)*18,h.targetZ=h.z+(Math.random()-.5)*18,h.stateTimer=4+Math.random()*4);const M=h.targetX-h.x,v=h.targetZ-h.z,C=Math.hypot(M,v)||1;p=M/C,x=v/C,m=2.1}else if(h.state==="stalk")f<10?(h.state="chase",h.stateTimer=9):h.stateTimer<=0&&(h.state=Math.random()<.55?"chase":"retreat",h.stateTimer=6),h.yaw=Math.atan2(u,d);else if(h.state==="retreat")p=-u/(f||1),x=-d/(f||1),m=4.5,(f>34||h.stateTimer<=0)&&(h.state="patrol",h.stateTimer=5);else if(h.state==="windup"){if(h.yaw=Math.atan2(u,d),h.windupTimer-=t,h.armR.rotation.x=-2.2,h.windupTimer<=0){if(f<(h.kind==="brute"?2.9:2.3)){const M=h.kind==="brute"?22:h.kind==="warrior"?14:9;o&&o(M,h)}h.armR.rotation.x=.6,h.attackCooldown=h.kind==="brute"?1.55:1.15,h.state="chase"}}else if(h.state==="chase")if(f>38&&!h.isCave)h.state="patrol";else if(f<(h.kind==="brute"?2.4:1.95)&&h.attackCooldown<=0)h.state="windup",h.windupTimer=.48;else{const M=u/(f||1),v=d/(f||1),C=f<5?.35:0;p=M-v*C,x=v+M*C,m=h.burnTimer>0?4.8:h.kind==="brute"?3.55:4.25}if(m>.01){const M=Math.hypot(p,x)||1,v=h.x+p/M*m*t,C=h.z+x/M*m*t,E=h.isCave?this.terrain.getCaveHeightAt(v,C):this.terrain.getHeightAt(v,C);(h.isCave||E>1.2)&&(h.x=v,h.z=C,h.y=E),h.yaw=Math.atan2(p,x),h.walkPhase+=t*m*2.2,h.legL.rotation.x=Math.sin(h.walkPhase)*.55,h.legR.rotation.x=-Math.sin(h.walkPhase)*.55,h.armL.rotation.x=-Math.sin(h.walkPhase)*.45,h.state!=="windup"&&(h.armR.rotation.x=Math.sin(h.walkPhase)*.45)}h.isCave||i.resolveCollisions(h,.55),h.group.position.set(h.x,h.y,h.z),h.group.rotation.y=h.yaw}}}class uv{constructor(t,e){this.scene=t,this.terrain=e,this.animals=[];const n=new rt({color:8148276,roughness:.88}),i=new rt({color:13285788,roughness:.92}),s=new rt({color:6047538,roughness:.8}),a=new rt({color:11707797,roughness:.92}),o=new rt({color:3894844,roughness:.62}),l=new rt({color:2501427,roughness:.78}),c=(h,u)=>{for(let d=0;d<u;d++){const f=Math.random()*Math.PI*2,g=14+Math.random()*44,_=Math.cos(f)*g,m=Math.sin(f)*g,p=e.getHeightAt(_,m);if(p<2.2)continue;const x=new Kt;let M=15,v="raw_meat",C=1,E=null,A=null;if(h==="deer"){M=35,C=2;const T=new X(new Fe(.24,.72,6,12),n);T.rotation.x=Math.PI/2,T.position.set(0,.88,0),T.castShadow=!0;const b=new X(new Me(.11,7,7),i);b.position.set(0,.94,-.56);const y=new X(new Fe(.11,.36,5,10),n);y.position.set(0,1.24,.42),y.rotation.x=-.45;const L=new X(new Fe(.1,.2,5,10),n);L.rotation.x=Math.PI/2,L.position.set(0,1.48,.56);for(const k of[-.08,.08]){const U=new X(new wt(.014,.02,.38,5),s);U.position.set(k,1.68,.5),U.rotation.z=k<0?.38:-.38,x.add(U)}for(const[k,U]of[[-.15,-.36],[.15,-.36],[-.15,.34],[.15,.34]]){const B=new X(new Fe(.045,.62,5,8),n);B.position.set(k,.36,U),B.castShadow=!0,x.add(B)}x.add(T,b,y,L)}else if(h==="rabbit"){M=12;const T=new X(new Me(.16,10,8),a);T.scale.set(.95,.85,1.3),T.position.set(0,.14,0);const b=new X(new Me(.1,9,8),a);b.position.set(0,.24,.16);for(const y of[-.048,.048]){const L=new X(new Fe(.022,.14,4,6),a);L.position.set(y,.38,.12),L.rotation.x=-.25,x.add(L)}x.add(T,b)}else if(h==="lizard"){M=14,v="lizard_skin";const T=new X(new Fe(.06,.38,4,8),o);T.rotation.x=Math.PI/2,T.position.set(0,.07,0);const b=new X(new cn(.045,.32,6),o);b.rotation.x=-Math.PI/2,b.position.set(0,.06,-.35),x.add(T,b)}else{M=10,v="feather",C=5;const T=new X(new cn(.09,.32,8),l);T.rotation.x=Math.PI/2,T.position.set(0,.18,0),E=new X(new Dt(.36,.02,.15),l),E.position.set(-.18,.2,0),A=E.clone(),A.position.x=.18,x.add(T,E,A)}x.position.set(_,p,m),t.add(x),this.animals.push({kind:h,x:_,y:p,z:m,yaw:Math.random()*Math.PI*2,hp:M,dropId:v,dropQty:C,dead:!1,looted:!1,fleeTimer:0,wanderTimer:2+Math.random()*4,targetX:_,targetZ:m,mesh:x,wingL:E,wingR:A})}};c("deer",4),c("rabbit",6),c("lizard",6),c("bird",6)}hitNear(t,e,n,i){for(const s of this.animals)if(!s.dead&&Math.hypot(t.x-s.x,t.z-s.z)<1.15&&Math.abs(t.y-(s.y+.6))<1.3)return s.hp-=e,n&&n.burstBlood(new P(s.x,s.y+.4,s.z)),i&&i.playHitFlesh(),s.hp<=0?(s.dead=!0,s.mesh.rotation.z=Math.PI/2,s.mesh.position.y=s.y+.12):s.fleeTimer=5,!0;return!1}getNearbyCorpse(t,e=2.4){for(const n of this.animals)if(n.dead&&!n.looted&&Math.hypot(t.x-n.x,t.z-n.z)<e)return n;return null}loot(t){return!t||!t.dead||t.looted?null:(t.looted=!0,t.mesh.visible=!1,{id:t.dropId,qty:t.dropQty})}update(t,e){if(e.isCave)return;const n=e.getStealthFactor(),i=performance.now()*.008;for(const s of this.animals){if(s.dead)continue;const a=s.x-e.pos.x,o=s.z-e.pos.z,l=Math.hypot(a,o),c=(s.kind==="deer"?14:8)*n;l<c&&(s.fleeTimer=3.5);let h=1.4,u=0,d=0;if(s.fleeTimer>0)s.fleeTimer-=t,u=a/(l||1),d=o/(l||1),h=s.kind==="deer"?6.2:s.kind==="rabbit"?4.4:3.2;else{s.wanderTimer-=t,s.wanderTimer<=0&&(s.targetX=s.x+(Math.random()-.5)*16,s.targetZ=s.z+(Math.random()-.5)*16,s.wanderTimer=3+Math.random()*5);const g=s.targetX-s.x,_=s.targetZ-s.z,m=Math.hypot(g,_)||1;m>1.5&&(u=g/m,d=_/m)}if(Math.hypot(u,d)>.05){const g=s.x+u*h*t,_=s.z+d*h*t,m=this.terrain.getHeightAt(g,_);m>1.6&&Math.hypot(g,_)<72?(s.x=g,s.z=_,s.y=m,s.yaw=Math.atan2(u,d)):s.wanderTimer=0}if(s.kind==="bird"&&s.wingL&&s.wingR){const g=Math.sin(i*1.4+s.x)*.6;s.wingL.rotation.z=g,s.wingR.rotation.z=-g}const f=s.kind==="bird"?1.7+Math.sin(i*.5+s.x)*.45:0;s.mesh.position.set(s.x,s.y+f,s.z),s.mesh.rotation.y=s.yaw}}}function kc(r){const t=e=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;switch(r){case"plane_axe":return t('<path d="M5 19L15 9"/><path d="M12 6l6 6-3 3-4-4-2-3 3-2z" fill="#c9362b" stroke="#f0d4cf"/>');case"stone_axe":return t('<path d="M5 19L15 9"/><path d="M12 5l6 5-3 4-4-3 1-6z" fill="#7c807b"/>');case"modern_axe":return t('<path d="M5 19L15 9"/><path d="M11 5l8 5-3 5-5-4V5z" fill="#b4bcc4"/>');case"katana":return t('<path d="M4 20l4-4"/><path d="M7 15l11-11"/><path d="M6 13l5 5"/>');case"spear":return t('<path d="M4 20L17 7"/><path d="M16 4l4 0 0 4-3-1-1-3z" fill="#8b9089"/>');case"skull_club":return t('<path d="M5 19l9-9"/><circle cx="16.5" cy="7.5" r="3.5" fill="#dcd3be"/>');case"torch":return t('<path d="M7 20l7-11"/><path d="M14 9c1-4 5-4 4 0 2 1 1 5-3 4-2-1-2-3-1-4z" fill="#e87e28" stroke="#ffd266"/>');case"bow":return t('<path d="M7 4c8 2 10 14 0 16"/><path d="M7 4v16"/><path d="M5 12h12"/>');case"molotov":return t('<path d="M9 11h6v9a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-9z" fill="#3a6b35"/><path d="M10 11V7h4v4"/><path d="M12 3c1.5 1.5 1.5 3.5 0 4-1.5-.5-1.5-2.5 0-4z" fill="#ff9436" stroke="#ffd86e"/>');case"arrow":return t('<path d="M5 19L19 5"/><path d="M14 5h5v5"/><path d="M4 16l4 4"/>');case"flare":return t('<rect x="9" y="8" width="6" height="12" rx="1" fill="#c9362b"/><path d="M12 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#ff6b52"/>');case"stick":return t('<path d="M5 19L19 5"/><path d="M12 12l4 1"/>');case"stone":return t('<path d="M6 15l3-7 7-1 3 7-4 5H9z" fill="#777b76"/>');case"leaf":return t('<path d="M5 19c0-9 6-14 14-14 0 8-5 14-14 14z" fill="#467a34"/><path d="M5 19l9-9"/>');case"cloth":return t('<path d="M5 6h14v12l-3-2-3 2-3-2-5 2z" fill="#d4cab4"/>');case"rope":return t('<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.5"/><path d="M17 15l3 4"/>');case"bone":return t('<path d="M7 17L17 7"/><circle cx="6" cy="16" r="1.8" fill="#dfd6c3"/><circle cx="8" cy="18" r="1.8" fill="#dfd6c3"/><circle cx="16" cy="6" r="1.8" fill="#dfd6c3"/><circle cx="18" cy="8" r="1.8" fill="#dfd6c3"/>');case"skull":return t('<path d="M7 10a5 5 0 1 1 10 0c0 2-1 3-2 4v3H9v-3c-1-1-2-2-2-4z" fill="#dfd6c3"/><circle cx="10" cy="11" r="1" fill="#222"/><circle cx="14" cy="11" r="1" fill="#222"/>');case"feather":return t('<path d="M19 5c-7 0-12 5-13 13l-1 1 1-1c8-1 13-6 13-13z" fill="#c9c6bd"/>');case"lizard_skin":return t('<path d="M6 5h12l-2 14H8z" fill="#447c45"/>');case"soda":return t('<rect x="8" y="4" width="8" height="16" rx="2" fill="#b8342a"/><path d="M8 9h8"/>');case"snack":return t('<rect x="5" y="7" width="14" height="10" rx="2" fill="#b87c2b"/><path d="M9 7v10M15 7v10"/>');case"meds":return t('<rect x="5" y="6" width="14" height="12" rx="2" fill="#e6e2d8"/><path d="M12 9v6M9 12h6" stroke="#c9362b" stroke-width="2.4"/>');case"booze":return t('<path d="M9 4h6v4l3 4v8H6v-8l3-4z" fill="#635334"/>');case"raw_meat":return t('<ellipse cx="12" cy="12" rx="7" ry="5" fill="#b53b32"/><circle cx="10" cy="12" r="2" fill="#e8ddd0"/>');case"cooked_meat":return t('<ellipse cx="12" cy="12" rx="7" ry="5" fill="#7c4223"/><circle cx="10" cy="12" r="1.8" fill="#dfd3c0"/>');case"berries":return t('<circle cx="9" cy="14" r="3" fill="#5d389c"/><circle cx="14" cy="14" r="3" fill="#4f2f85"/><circle cx="12" cy="9" r="3" fill="#6b44b0"/>');case"aloe":return t('<path d="M12 4l-3 15M12 4l3 15M12 10l-6 9M12 10l6 9" stroke="#459c5b"/>');case"marigold":return t('<circle cx="12" cy="10" r="4" fill="#eb8a23"/><path d="M12 14v6" stroke="#45853b"/>');case"health_mix":return t('<path d="M10 4h4v4l4 8a3 3 0 0 1-3 4H9a3 3 0 0 1-3-4l4-8z" fill="#d94136"/>');default:return t('<circle cx="12" cy="12" r="6"/>')}}function dv(r){const t=e=>`<svg viewBox="0 0 40 40" width="38" height="38" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;switch(r){case"basic_fire":return t('<path d="M8 31l24-8M8 23l24 8"/><path d="M20 7c4 6 6 9 4 14-1 3-7 3-8 0-2-5 0-8 4-14z" fill="rgba(224,123,57,0.35)"/>');case"fire_pit":return t('<ellipse cx="20" cy="27" rx="13" ry="6"/><path d="M20 8c5 7 5 11 0 16-5-5-5-9 0-16z" fill="rgba(224,123,57,0.4)"/>');case"leaf_shelter":return t('<path d="M6 31L20 11l14 20H6z"/><path d="M14 22l6-3 6 3"/>');case"log_cabin":return t('<path d="M5 18L20 7l15 11"/><path d="M8 17v15h24V17"/><path d="M17 32v-9h6v9"/>');case"defensive_wall":return t('<path d="M7 33V13l3-5 3 5v20M17 33V13l3-5 3 5v20M27 33V13l3-5 3 5v20"/>');case"drying_rack":return t('<path d="M9 32V11M31 32V11M6 14h28"/><path d="M15 14v8M20 14v10M25 14v7"/>');case"standing_torch":return t('<path d="M20 34V16"/><path d="M15 34h10"/><path d="M20 6c3 4 4 7 0 10-4-3-3-6 0-10z" fill="rgba(224,123,57,0.45)"/>');case"skull_effigy":return t('<path d="M20 34V13M13 20l14-6M13 14l14 6"/><circle cx="20" cy="9" r="4"/>');case"water_collector":return t('<path d="M10 15h20v6l-10 4-10-4v-6z"/><path d="M10 15v18M30 15v18M20 10c2 2 2 4 0 4s-2-2 0-4z"/>');default:return t('<rect x="8" y="8" width="24" height="24"/>')}}class fv{constructor(t){this.cb=t,this.bookTab="Barınak",this.toastTimer=null,this.titleScreen=document.getElementById("title-screen"),this.hud=document.getElementById("hud"),this.btnContinue=document.getElementById("btn-continue"),this.btnExitTitle=document.getElementById("btn-exit-title"),this.btnExitPause=document.getElementById("btn-exit-pause"),this.dlgBook=document.getElementById("dialog-book"),this.dlgInv=document.getElementById("dialog-inventory"),this.dlgMap=document.getElementById("dialog-map"),this.dlgPause=document.getElementById("dialog-pause"),this.dlgSettings=document.getElementById("dialog-settings"),this.dlgDeath=document.getElementById("dialog-death"),this.allDialogs=[this.dlgBook,this.dlgInv,this.dlgMap,this.dlgPause,this.dlgSettings,this.dlgDeath],this.elDayTime=document.getElementById("hud-daytime"),this.elFps=document.getElementById("hud-fps"),this.elCompass=document.getElementById("compass-dir"),this.elObjective=document.getElementById("hud-objective"),this.elStealthEye=document.getElementById("stealth-eye"),this.elHotbar=document.getElementById("hud-hotbar"),this.elPromptWrap=document.getElementById("interact-prompt"),this.elPromptText=document.getElementById("interact-text"),this.elBtnInteract=document.getElementById("btn-interact"),this.elBtnDropLog=document.getElementById("btn-drop-log"),this.elBpBar=document.getElementById("blueprint-bar"),this.elTouchRight=document.getElementById("touch-right-controls"),this.elJoyZone=document.getElementById("joystick-zone"),this.elToast=document.getElementById("hud-toast"),this.elVignetteDmg=document.getElementById("vignette-damage"),this.elVignetteCold=document.getElementById("vignette-cold"),this.elCaveFade=document.getElementById("cave-fade"),this.elHealthBar=document.getElementById("bar-health"),this.elArmorBar=document.getElementById("bar-armor"),this.elStaminaBar=document.getElementById("bar-stamina"),this.elEnergyBar=document.getElementById("bar-energy"),this.elHungerFill=document.getElementById("vital-hunger"),this.elThirstFill=document.getElementById("vital-thirst"),this.elColdFill=document.getElementById("vital-cold"),this.elSanityFill=document.getElementById("vital-sanity"),this.elLogCount=document.getElementById("log-count"),this._bindEvents(),this._syncNativeExitButtons(),this.refreshContinueButton()}_syncNativeExitButtons(){const t=ve.isNative();this.btnExitTitle&&(this.btnExitTitle.hidden=!t),this.btnExitPause&&(this.btnExitPause.hidden=!t)}refreshContinueButton(){this.btnContinue&&(this.btnContinue.hidden=!ve.hasSave())}isAnyDialogOpen(){return this.allDialogs.some(t=>t&&t.open)}closeAllDialogs(){for(const t of this.allDialogs)t&&t.open&&t.close()}setTitleVisible(t){this.titleScreen.hidden=!t,this.hud.hidden=t}applyTouchVisibility(t){const e=window.matchMedia("(pointer: coarse)").matches||ve.isNative(),n=t==="always"||t==="auto"&&e;this.elTouchRight.classList.toggle("touch-hidden",!n),this.elJoyZone.classList.toggle("touch-hidden",!n)}showToast(t,e=2500){this.elToast&&(this.elToast.textContent=t,this.elToast.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.elToast.classList.remove("show"),e))}fadeCaveTransition(t){this.elCaveFade.classList.add("active"),setTimeout(()=>{t(),setTimeout(()=>this.elCaveFade.classList.remove("active"),180)},360)}_bindEvents(){document.getElementById("btn-new-game").addEventListener("click",()=>this.cb.onNewGame()),this.btnContinue.addEventListener("click",()=>this.cb.onContinueGame()),document.getElementById("btn-settings-title").addEventListener("click",()=>this.cb.onOpenSettings()),this.btnExitTitle.addEventListener("click",()=>ve.exitApp());const t=(d,f)=>{const g=document.getElementById(d);g&&(g.addEventListener("pointerdown",_=>_.stopPropagation()),g.addEventListener("click",_=>{_.stopPropagation(),f()}))};t("btn-open-book",()=>this.cb.onToggleBook()),t("btn-open-inv",()=>this.cb.onToggleInventory()),t("btn-open-map",()=>this.cb.onToggleMap()),t("btn-open-pause",()=>this.cb.onTogglePause()),t("btn-interact",()=>this.cb.onInteract()),t("btn-drop-log",()=>this.cb.onDropLog()),t("btn-jump",()=>this.cb.onJump()),t("btn-crouch",()=>this.cb.onCrouch()),t("btn-lighter",()=>this.cb.onLighter()),t("btn-sprint",()=>this.cb.onToggleSprint()),t("btn-bp-rotate",()=>this.cb.onBpRotate()),t("btn-bp-confirm",()=>this.cb.onBpConfirm()),t("btn-bp-cancel",()=>this.cb.onBpCancel());const e=document.getElementById("btn-attack");e.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),this.cb.onAttackDown()});const n=d=>{d.stopPropagation(),this.cb.onAttackUp()};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",n);const i=document.getElementById("btn-block");i.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),this.cb.onBlockChange(!0)});const s=d=>{d.stopPropagation(),this.cb.onBlockChange(!1)};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s),i.addEventListener("pointerleave",s),document.getElementById("btn-resume").addEventListener("click",()=>{this.dlgPause.close(),this.cb.onResume()}),document.getElementById("btn-quick-save").addEventListener("click",()=>{this.cb.onQuickSave()}),document.getElementById("btn-pause-settings").addEventListener("click",()=>{this.cb.onOpenSettings()}),document.getElementById("btn-return-title").addEventListener("click",()=>{this.closeAllDialogs(),this.cb.onReturnTitle()}),this.btnExitPause.addEventListener("click",()=>ve.exitApp());for(const d of this.allDialogs)d.addEventListener("close",()=>{d.returnValue="",!this.isAnyDialogOpen()&&this.titleScreen.hidden&&this.cb.onDialogClosed()});document.querySelectorAll(".book-tab").forEach(d=>{d.addEventListener("click",()=>{this.bookTab=d.dataset.tab,document.querySelectorAll(".book-tab").forEach(f=>f.classList.toggle("active",f===d)),this.renderBookPage()})});const a=document.getElementById("set-quality"),o=document.getElementById("set-sens"),l=document.getElementById("set-invert"),c=document.getElementById("set-volume"),h=document.getElementById("set-touch"),u=document.getElementById("set-fps");document.getElementById("btn-save-settings").addEventListener("click",()=>{this.cb.onSettingsChange({quality:a.value,sensitivity:parseFloat(o.value),invertY:l.checked,volume:parseFloat(c.value),touchMode:h.value,showFps:u.checked}),this.dlgSettings.close()}),document.getElementById("btn-wake-cave").addEventListener("click",()=>{this.dlgDeath.close(),this.cb.onWakeInCave()}),document.getElementById("btn-reload-save").addEventListener("click",()=>{this.dlgDeath.close(),this.cb.onContinueGame()}),document.getElementById("btn-death-title").addEventListener("click",()=>{this.dlgDeath.close(),this.cb.onReturnTitle()})}openBook(){this.renderBookPage(),this.dlgBook.open||this.dlgBook.showModal()}renderBookPage(){const t=document.getElementById("book-grid"),e=Uh.filter(i=>i.cat===this.bookTab),n={log:"Kütük",stick:"Dal",stone:"Taş",leaf:"Yaprak",cloth:"Kumaş",bone:"Kemik",skull:"Kafatası"};t.innerHTML=e.map(i=>{const s=Object.entries(i.req).map(([a,o])=>`${o} ${n[a]||a}`).join(" • ");return`
        <button type="button" class="bp-card" data-bp="${i.id}">
          <span class="bp-icon">${dv(i.id)}</span>
          <span class="bp-info">
            <strong>${i.name}</strong>
            <small>${s}</small>
            <em>${i.desc}</em>
          </span>
        </button>
      `}).join(""),t.querySelectorAll(".bp-card").forEach(i=>{i.addEventListener("click",()=>{this.dlgBook.close(),this.cb.onSelectBlueprint(i.dataset.bp)})})}openInventory(t,e){this.renderInventory(t,e),this.dlgInv.open||this.dlgInv.showModal()}renderInventory(t,e){const n=document.getElementById("inv-grid"),i=Object.entries(t.items).filter(([,a])=>a>0);n.innerHTML=i.map(([a,o])=>{const l=Ve[a];if(!l)return"";const c=t.getEquippedId()===a,h=l.cat==="food"?"Kullan":l.cat==="weapon"?c?"Elde":"Kuşan":a==="flare"?"Yak":"";return`
        <button type="button" class="inv-slot ${c?"equipped":""}" data-item="${a}" title="${l.desc}">
          <span class="inv-ico">${kc(a)}</span>
          <span class="inv-name">${l.name}</span>
          <span class="inv-qty">×${o}</span>
          ${h?`<span class="inv-tag">${h}</span>`:""}
        </button>
      `}).join(""),n.querySelectorAll(".inv-slot").forEach(a=>{a.addEventListener("click",()=>{this.cb.onInventoryItemClick(a.dataset.item),this.renderInventory(t,e)})});const s=document.getElementById("craft-list");s.innerHTML=Nc.map(a=>{const o=t.canCraft(a),l=Object.entries(a.req).map(([c,h])=>`${Ve[c]?.name||c} ${t.getCount(c)}/${h}`).join(", ");return`
        <div class="craft-row ${o?"ready":""}">
          <div>
            <strong>${a.name}</strong>
            <small>${l}</small>
          </div>
          <button type="button" class="btn-craft" data-recipe="${a.id}" ${o?"":"disabled"}>Üret</button>
        </div>
      `}).join(""),s.querySelectorAll(".btn-craft").forEach(a=>{a.addEventListener("click",()=>{const o=Nc.find(l=>l.id===a.dataset.recipe);o&&this.cb.onCraft(o),this.renderInventory(t,e)})}),document.getElementById("inv-armor-readout").textContent=`Zırh: ${Math.round(e.armor)}% • Kütük: ${e.carriedLogs}/2`}openMap(t,e){this.dlgMap.open||this.dlgMap.showModal();const n=document.getElementById("map-canvas"),i=n.getContext("2d"),s=n.width,a=n.height;i.clearRect(0,0,s,a),i.fillStyle="#536f7d",i.fillRect(0,0,s,a);const o=(g,_)=>[s/2+g/(Ir*.92)*s,a/2+_/(Ir*.92)*a];i.fillStyle="#c9b88e",i.beginPath(),i.ellipse(s/2,a/2-4,s*.41,a*.39,0,0,Math.PI*2),i.fill(),i.fillStyle="#6f8756",i.beginPath(),i.ellipse(s/2,a/2-8,s*.35,a*.32,0,0,Math.PI*2),i.fill();const[l,c]=o(le.x,le.z);i.fillStyle="#2d7a8a",i.beginPath(),i.arc(l,c,18,0,Math.PI*2),i.fill(),i.fillStyle="#1b1a14",i.font="bold 11px sans-serif",i.fillText("Gölet",l-14,c+30);const[h,u]=o(Yt.x,Yt.z);i.fillStyle="#b52b22",i.fillRect(h-8,u-3,16,6),i.fillStyle="#1b1a14",i.fillText("Uçak Enkazı",h-30,u+18);const[d,f]=o(an.x,an.z);i.fillStyle="#1c1816",i.beginPath(),i.arc(d,f,7,0,Math.PI*2),i.fill(),i.fillText("Mağara",d-18,f-12);for(const g of e.structures){if(!g.built)continue;const[_,m]=o(g.x,g.z);i.fillStyle=g.type.includes("fire")||g.type==="standing_torch"?"#eb7f23":"#f5e2aa",i.strokeStyle="#241b12",i.lineWidth=1.5,i.beginPath(),i.arc(_,m,5,0,Math.PI*2),i.fill(),i.stroke()}if(t.isCave)i.fillStyle="#f2efe6",i.font="bold 14px sans-serif",i.fillText("Yeraltı Mağarası İçindesin",s/2-86,a/2);else{const[g,_]=o(t.pos.x,t.pos.z);i.save(),i.translate(g,_),i.rotate(-t.yaw),i.fillStyle="#ffffff",i.strokeStyle="#111",i.lineWidth=2,i.beginPath(),i.moveTo(0,-10),i.lineTo(6,7),i.lineTo(-6,7),i.closePath(),i.fill(),i.stroke(),i.restore()}}openPause(){this.dlgPause.open||this.dlgPause.showModal()}openSettings(t){t&&(document.getElementById("set-quality").value=t.quality,document.getElementById("set-sens").value=t.sensitivity,document.getElementById("set-invert").checked=t.invertY,document.getElementById("set-volume").value=t.volume,document.getElementById("set-touch").value=t.touchMode,document.getElementById("set-fps").checked=t.showFps),this.dlgSettings.open||this.dlgSettings.showModal()}openDeath(t){const e=document.getElementById("death-title"),n=document.getElementById("death-desc"),i=document.getElementById("btn-wake-cave"),s=document.getElementById("btn-reload-save");t?(e.textContent="Bayıldın...",n.textContent="Yamyamlar seni bilinçsiz halde karanlık mağaraya sürükledi.",i.hidden=!1):(e.textContent="Hayatta Kalamadın",n.textContent="Ormanın karanlığı seni yuttu. Tekrar dene veya son kaydını yükle.",i.hidden=!0),s.hidden=!ve.hasSave(),this.dlgDeath.open||this.dlgDeath.showModal()}renderHotbar(t){this.elHotbar.innerHTML=t.hotbar.map((e,n)=>{const i=n===t.activeSlot,s=e?kc(e):`<span class="hb-num">${n+1}</span>`;return`<button type="button" class="hb-slot ${i?"active":""}" data-slot="${n}" aria-label="Slot ${n+1}">${s}</button>`}).join(""),this.elHotbar.querySelectorAll(".hb-slot").forEach(e=>{e.addEventListener("pointerdown",n=>n.stopPropagation()),e.addEventListener("click",n=>{n.stopPropagation(),this.cb.onHotbarSelect(Number(e.dataset.slot))})})}updateHud({player:t,sky:e,inventory:n,prompt:i,fps:s,showFps:a,objective:o}){this.elDayTime.textContent=`Gün ${e.day} • ${e.getFormattedTime()}${t.isCave?" • Mağara":e.rainIntensity>.35?" • Yağmur":""}`,this.elFps.hidden=!a,a&&(this.elFps.textContent=`${s} FPS`);const l=(-t.yaw*180/Math.PI%360+360)%360,c=["K","KD","D","GD","G","GB","B","KB"];this.elCompass.textContent=c[Math.round(l/45)%8],o&&(this.elObjective.textContent=o),this.elStealthEye.classList.toggle("hidden-low",t.crouching),this.elHealthBar.style.width=`${Math.round(t.health)}%`,this.elArmorBar.style.width=`${Math.round(t.armor)}%`,this.elStaminaBar.style.width=`${Math.round(t.stamina)}%`,this.elEnergyBar.style.width=`${Math.round(t.energy)}%`,this.elHungerFill.style.setProperty("--val",`${Math.round(t.hunger)}%`),this.elThirstFill.style.setProperty("--val",`${Math.round(t.thirst)}%`),this.elColdFill.style.setProperty("--val",`${Math.round(t.cold)}%`),this.elSanityFill.style.setProperty("--val",`${Math.round(t.sanity)}%`),this.elLogCount.textContent=t.carriedLogs>0?`${t.carriedLogs}/2`:"",this.elBtnDropLog.hidden=t.carriedLogs===0,this.elVignetteDmg.style.opacity=String(Math.max(t.damageFlash,t.health<30?.25+Math.sin(performance.now()*.008)*.14:0)),this.elVignetteCold.style.opacity=String(t.cold>55?(t.cold-55)/45*.65:0),i?(this.elPromptWrap.hidden=!1,this.elPromptText.textContent=i,this.elBtnInteract.classList.add("ready")):(this.elPromptWrap.hidden=!0,this.elBtnInteract.classList.remove("ready"))}}class pv{constructor(){this.canvas=document.getElementById("game-canvas"),this.settings=ve.loadSettings(),this.renderer=new c_(this.canvas,this.settings.quality),this.textures=new h_,this.assets=new Y_(this.renderer.renderer),this.audio=new K_,this.audio.setVolume(this.settings.volume),this.mode="title",this.titleOrbitAngle=.45,this.lastTime=performance.now(),this.fpsAccum=0,this.fpsFrames=0,this.currentFps=60,this.activeInteract=null,this.objectiveText="Uçak enkazındaki bavulları kır, ağaç kes ve ateş yak.",this.appBackgroundPaused=!1,this.ready=!1,this.input=new $_({lookSensitivity:this.settings.sensitivity,invertY:this.settings.invertY,onAction:(t,e)=>this._handleAction(t,e)}),this.ui=new fv({onNewGame:()=>this.startNewGame(),onContinueGame:()=>this.continueSavedGame(),onReturnTitle:()=>this.returnToTitle(),onResume:()=>this._resumePlay(),onQuickSave:()=>this.saveCurrentGame("Oyun kaydedildi!"),onDialogClosed:()=>this._resumePlay(),onToggleBook:()=>this._toggleDialog("book"),onToggleInventory:()=>this._toggleDialog("inventory"),onToggleMap:()=>this._toggleDialog("map"),onTogglePause:()=>this._toggleDialog("pause"),onInteract:()=>this.performInteract(),onDropLog:()=>this.dropCarriedLog(),onJump:()=>{this.mode==="playing"&&this.player.jump()},onCrouch:()=>{this.mode==="playing"&&(this.player.crouching=!this.player.crouching)},onLighter:()=>this.toggleLighter(),onToggleSprint:()=>{this.input.sprintToggle=!this.input.sprintToggle,this.ui.showToast(this.input.sprintToggle?"Sürekli koşu açık":"Koşu normal",1200)},onAttackDown:()=>{this.audio.unlock(),this.input.attackHeld=!0,this.performAttack()},onAttackUp:()=>{this.input.attackHeld=!1},onBlockChange:t=>{this.input.blockHeld=t},onHotbarSelect:t=>this._selectHotbar(t),onSelectBlueprint:t=>this._startBlueprint(t),onBpRotate:()=>{this.buildings&&this.buildings.rotatePlacement()},onBpConfirm:()=>this._confirmBlueprint(),onBpCancel:()=>this._cancelBlueprint(),onInventoryItemClick:t=>this._useInventoryItem(t),onCraft:t=>this._craftRecipe(t),onSettingsChange:t=>this._applySettings(t),onOpenSettings:()=>this.ui.openSettings(this.settings),onWakeInCave:()=>this._wakeUpInCave()}),this.input.attachTouchZones(document.getElementById("joystick-zone"),document.getElementById("look-zone"),document.getElementById("floating-joystick"),document.getElementById("joystick-thumb")),this.ui.applyTouchVisibility(this.settings.touchMode),this._bindAndroidHooks(),this._exposeDebugHooks(),document.getElementById("look-zone").addEventListener("dblclick",()=>{if(this.mode==="playing"&&!this.input.isTouchActive&&this.canvas.requestPointerLock)try{this.canvas.requestPointerLock()}catch{}}),this._boot()}async _boot(){const t=document.getElementById("loading-overlay"),e=document.getElementById("load-bar"),n=document.getElementById("load-status");await this.assets.loadAll((i,s)=>{e&&(e.style.width=`${i}%`),n&&(n.textContent=s)}),this.assets.envMap&&this.renderer.setEnvironment(this.assets.envMap),this._initWorld(null),this.ready=!0,this.ui.setTitleVisible(!0),t&&(t.classList.add("done"),setTimeout(()=>t.remove(),500)),this.lastTime=performance.now(),requestAnimationFrame(i=>this._loop(i))}_bindAndroidHooks(){window.onAndroidBack=()=>{if(this.ui.isAnyDialogOpen()){this.ui.closeAllDialogs(),this.mode==="paused"&&this._resumePlay();return}if(this.buildings&&this.buildings.placingType){this._cancelBlueprint();return}this.mode==="playing"&&this._toggleDialog("pause")},window.onAndroidLifecycle=t=>{t==="pause"?(this.appBackgroundPaused=!0,this.audio.setPaused(!0),this.mode==="playing"&&this.saveCurrentGame()):t==="resume"&&(this.appBackgroundPaused=!1,this.audio.setPaused(!1),this.lastTime=performance.now())}}_disposeWorld(){for(;this.renderer.scene.children.length>0;)this.renderer.scene.remove(this.renderer.scene.children[0]);for(;this.renderer.viewModelScene.children.length>0;)this.renderer.viewModelScene.remove(this.renderer.viewModelScene.children[0]);this.renderer.viewModelScene.add(this.renderer.vmAmbient),this.renderer.viewModelScene.add(this.renderer.vmDir)}_initWorld(t){this._disposeWorld(),this.terrain=new Z_(this.renderer.scene,this.textures,this.assets),this.sky=new J_(this.renderer.scene,this.renderer),this.water=new Q_(this.renderer.scene),this.particles=new rv(this.renderer.scene),this.crashSite=new tv(this.renderer.scene,this.terrain,this.textures,t?.smashedSuitcases||[],this.assets),this.forest=new sv(this.renderer.scene,this.terrain,this.textures,this.renderer.preset.grassCount,{choppedTrees:t?.choppedTrees||[],cavePickups:t?.cavePickups||[]},this.assets,this.renderer.preset.fernCount||190),this.buildings=new cv(this.renderer.scene,this.terrain,this.textures,t?.buildings||[],this.assets),this.cannibals=new hv(this.renderer.scene,this.terrain,this.textures),this.wildlife=new uv(this.renderer.scene,this.terrain),this.inventory=new av,this.player=new ov(this.renderer.camera,this.terrain),this.viewModel=new lv(this.renderer.viewModelScene,this.renderer.scene,this.textures,this.assets),t&&(this.inventory.deserialize(t.inventory),this.player.deserialize(t.player),this.sky.day=t.day??1,this.sky.timeOfDay=t.timeOfDay??8.5,this.sky.weather=t.weather??"CLEAR",this.crashSite.manifestFound=!!t.manifestFound),this.viewModel.equip(this.inventory.getEquippedId()),this.ui.renderHotbar(this.inventory),this._updateObjective()}startNewGame(){this.audio.unlock(),this.audio.playUiClick(),this._initWorld(null),this.player.isCave=!!this.player.isCave,this.renderer.camera.up.set(0,1,0),this.renderer.camera.rotation.set(this.player.pitch,this.player.yaw,0,"YXZ"),this.mode="playing",this.input.setPaused(!1),this.ui.closeAllDialogs(),this.ui.setTitleVisible(!1),this.ui.showToast("Uçak enkazından kurtuldun! Bavulları kır ve ateş yak.",3800)}continueSavedGame(){this.audio.unlock();const t=ve.load();if(!t){this.startNewGame();return}this._initWorld(t),this.renderer.camera.up.set(0,1,0),this.renderer.camera.rotation.set(this.player.pitch,this.player.yaw,0,"YXZ"),this.mode="playing",this.input.setPaused(!1),this.ui.closeAllDialogs(),this.ui.setTitleVisible(!1),this.ui.showToast(`Gün ${this.sky.day} - ${this.sky.getFormattedTime()} yüklendi.`,2800)}returnToTitle(){this.mode="title",this.input.setPaused(!0),this.ui.closeAllDialogs(),this.ui.refreshContinueButton(),this.ui.setTitleVisible(!0),document.pointerLockElement&&document.exitPointerLock()}saveCurrentGame(t=null){const e={version:1,day:this.sky.day,timeOfDay:this.sky.timeOfDay,weather:this.sky.weather,player:this.player.serialize(),inventory:this.inventory.serialize(),smashedSuitcases:Array.from(this.crashSite.smashedIds),choppedTrees:Array.from(this.forest.choppedTreeIds),cavePickups:Array.from(this.forest.collectedCaveItems),manifestFound:this.crashSite.manifestFound,buildings:this.buildings.serialize()},n=ve.save(e);this.ui.refreshContinueButton(),t&&this.ui.showToast(n?t:"Kayıt başarısız",2200)}_resumePlay(){this.mode==="title"||this.mode==="dead"||(this.mode="playing",this.input.setPaused(!1),this.lastTime=performance.now())}_toggleDialog(t){if(this.mode==="title"||this.mode==="dead")return;this.audio.unlock();const n={book:this.ui.dlgBook,inventory:this.ui.dlgInv,map:this.ui.dlgMap,pause:this.ui.dlgPause}[t];if(n&&n.open){n.close(),this._resumePlay();return}this.ui.closeAllDialogs(),this.mode="paused",this.input.setPaused(!0),document.pointerLockElement&&document.exitPointerLock(),t==="book"?(this.audio.playBookPage(),this.ui.openBook()):t==="inventory"?this.ui.openInventory(this.inventory,this.player):t==="map"?this.ui.openMap(this.player,this.buildings):t==="pause"&&this.ui.openPause()}_handleAction(t,e){t==="pause"?this.ui.isAnyDialogOpen()?(this.ui.closeAllDialogs(),this._resumePlay()):this.buildings?.placingType?this._cancelBlueprint():this._toggleDialog("pause"):t==="book"?this._toggleDialog("book"):t==="inventory"?this._toggleDialog("inventory"):t==="map"?this._toggleDialog("map"):t==="jump"?this.player.jump():t==="crouch"?this.player.crouching=!this.player.crouching:t==="lighter"?this.toggleLighter():t==="interact"?this.performInteract():t==="dropLog"?this.dropCarriedLog():t==="bpRotate"?this.buildings.rotatePlacement():t==="bpConfirm"?this._confirmBlueprint():t==="hotbar"?this._selectHotbar(e):t==="attack"&&this.performAttack()}_selectHotbar(t){if(t<0||t>3)return;const e=this.inventory.hotbar[t];e&&(this.inventory.activeSlot=t,this.viewModel.equip(e),this.ui.renderHotbar(this.inventory),this.audio.playUiClick())}toggleLighter(){this.audio.unlock(),this.player.isLighterOn=!this.player.isLighterOn,this.audio.playLighterFlick(),ve.vibrate(18,90)}dropCarriedLog(){if(this.player.carriedLogs<=0)return;this.player.carriedLogs-=1;const t=this.player.getHorizontalForward();this.forest.spawnDroppedLog(this.player.pos.x+t.x*1.4,this.player.pos.z+t.z*1.4),this.ui.showToast("Kütük bırakıldı",1200)}_startBlueprint(t){if(this.player.isCave){this.ui.showToast("Mağara içinde inşa yapılamaz!",2200);return}this.buildings.startPlacement(t),this.ui.elBpBar.hidden=!1,this._resumePlay(),this.ui.showToast(`${ai[t].name}: Döndür ve Yerleştir`,2200)}_confirmBlueprint(){this.buildings.confirmPlacement(this.audio)?(this.ui.elBpBar.hidden=!0,ve.vibrate(35,160),this.ui.showToast("Taslak yerleştirildi! Malzeme ekleyerek tamamla.",2600)):this.ui.showToast("Buraya inşa edilemez (su veya dik yamaç)",2e3)}_cancelBlueprint(){this.buildings.cancelPlacement(),this.ui.elBpBar.hidden=!0}_useInventoryItem(t){const e=Ve[t];if(e)if(e.cat==="food"){const n=this.inventory.consume(t,this.player);n&&(this.audio[t==="soda"?"playDrink":"playEat"](),this.ui.showToast(`${n} kullanıldı`,1600))}else e.cat==="weapon"?(this.inventory.assignToHotbar(t),this.viewModel.equip(t),this.ui.renderHotbar(this.inventory),this.ui.showToast(`${e.name} kuşanıldı`,1500)):t==="flare"&&this.inventory.remove("flare",1)&&(this.player.flareTimer=45,this.audio.playLighterFlick(),this.ui.showToast("İşaret fişeği yakıldı (45 sn)",2e3))}_craftRecipe(t){const e=this.inventory.craft(t,this.player);this.ui.showToast(e.msg,2200),e.ok&&(this.audio.playCraft(),ve.vibrate(40,170),this.viewModel.equip(this.inventory.getEquippedId()),this.ui.renderHotbar(this.inventory))}_applySettings(t){this.settings={...this.settings,...t},ve.saveSettings(this.settings),this.renderer.setQuality(this.settings.quality),this.input.lookSensitivity=this.settings.sensitivity,this.input.invertY=this.settings.invertY,this.audio.setVolume(this.settings.volume),this.ui.applyTouchVisibility(this.settings.touchMode),this.ui.showToast("Ayarlar kaydedildi",1500)}performAttack(){if(this.mode!=="playing")return;if(this.buildings.placingType){this._confirmBlueprint();return}const t=this.inventory.getEquippedDef();if(this.inventory.getEquippedId(),this.player.stamina<(t.stamina||8)*.4)return;if(t.ranged==="arrow"){if(this.inventory.remove("arrow",1)){const n=this.player.getForwardVector(),i=this.renderer.camera.position.clone().addScaledVector(n,.7);this.viewModel.spawnArrow(i,n),this.audio.playBowShoot(),this.viewModel.triggerSwing(t.cooldown),this.player.stamina=Math.max(0,this.player.stamina-8)}else this.ui.showToast("Ok kalmadı! Çantada 1 Dal + 5 Tüy ile üret.",2e3);return}if(t.ranged==="molotov"){if(this.inventory.remove("molotov",1)){const n=this.player.getForwardVector(),i=this.renderer.camera.position.clone().addScaledVector(n,.7);this.viewModel.spawnMolotov(i,n),this.audio.playSwing(),this.viewModel.triggerSwing(.45),this.viewModel.equip(this.inventory.getEquippedId()),this.ui.renderHotbar(this.inventory)}return}this.viewModel.triggerSwing(t.cooldown||.48)&&(this.audio.playSwing(),this.player.stamina=Math.max(0,this.player.stamina-(t.stamina||8)))}_onSwingImpact(){const t=this.inventory.getEquippedDef(),e=this.player.getHorizontalForward(),n=this.player.pos.x+e.x*1.9,i=this.player.pos.z+e.z*1.9,s=new P(n,this.player.pos.y+1.15,i);for(const a of this.cannibals.enemies)if(!(a.dead||a.isCave!==this.player.isCave)&&Math.hypot(a.x-n,a.z-i)<(t.range||2.8)*.78){this.cannibals.damageEnemy(a,t.damage||22,!!t.ignites,this.particles,this.audio),this.player.addShake(.16),ve.vibrate(45,200);return}if(!this.player.isCave&&this.wildlife.hitNear(s,t.damage||22,this.particles,this.audio)){ve.vibrate(30,150);return}if(!this.player.isCave){const a=this.crashSite.getNearbySuitcase({x:n,z:i},2.2);if(a){const o=this.crashSite.smashSuitcase(a,this.particles,this.audio);o&&(o.forEach(l=>this.inventory.add(l.id,l.qty)),this.ui.showToast(`Bavul: ${o.map(l=>`+${l.qty} ${Ve[l.id].name}`).join(", ")}`,2400),ve.vibrate(40,180),this._updateObjective());return}}if(!this.player.isCave&&(t.chopPower||0)>0){const o=this.forest.getNearbyTrees(n,i,2.2).find(l=>!l.chopped);if(o){const l=this.forest.hitTree(o,t.chopPower,this.player.pos,this.particles,this.audio);this.player.addShake(l?.34:.14),ve.vibrate(l?90:35,l?230:160),l&&this.ui.showToast("Ağaç devrildi! Kütükleri topla.",2200);return}}if(!this.player.isCave){for(const a of this.forest.bushes)if(!(a.cooldown>0)&&Math.hypot(a.x-n,a.z-i)<1.8){a.cooldown=35,this.inventory.add("leaf",2),this.inventory.add("stick",1),a.hasBerries&&this.inventory.add("berries",2),this.particles.emit(a.x,a.y+.5,a.z,8,{color:3894829,speed:2.2,upSpeed:2,size:.08}),this.audio.playChop(),this.ui.showToast(a.hasBerries?"+2 Yaprak, +1 Dal, +2 Yaban Mersini":"+2 Yaprak, +1 Dal",1800);return}}}_computeBestInteract(){const t=this.player.pos;if(this.player.isCave){if(Math.hypot(t.x-this.forest.caveExitWorld.x,t.z-this.forest.caveExitWorld.z)<2.8)return{label:"Yüzeye Çık",run:()=>this._enterSurface()};for(const o of this.forest.cavePickups)if(!o.collected&&Math.hypot(t.x-o.x,t.z-o.z)<2.5)return{label:`Al: ${o.label}`,run:()=>{o.collected=!0,this.forest.collectedCaveItems.add(o.id),o.mesh.visible=!1,o.id==="cave_crate_1"?(this.inventory.add("meds",2),this.inventory.add("cloth",2)):o.id==="cave_crate_2"?(this.inventory.add("flare",2),this.inventory.add("booze",2)):(this.inventory.add(o.itemId,1),this.inventory.assignToHotbar(o.itemId),this.viewModel.equip(o.itemId),this.ui.renderHotbar(this.inventory)),this.audio.playCraft(),this.ui.showToast(`${o.label} alındı!`,2400)}};const a=this.cannibals.getNearbyCorpse(t,2.5);return a?this._makeCannibalLootInteract(a):null}if(Math.hypot(t.x-this.forest.caveEntranceWorld.x,t.z-this.forest.caveEntranceWorld.z)<3)return{label:"Mağaraya Gir",run:()=>this._enterCave()};if(!this.crashSite.manifestFound&&Math.hypot(t.x-this.crashSite.manifestPos.x,t.z-this.crashSite.manifestPos.z)<2.4)return{label:"Yolcu Listesini Oku",run:()=>{this.crashSite.manifestFound=!0,this.crashSite.manifestMesh.visible=!1,this.ui.showToast("Yolcu Listesi: Kuzey mağarasında gizemli izler var!",4e3),this._updateObjective()}};const e=this.buildings.getNearestStructure(t,3.1);if(e){if(!e.built){const a=this.buildings.getMissingInfo(e),o={log:"Kütük",stick:"Dal",stone:"Taş",leaf:"Yaprak",cloth:"Kumaş",bone:"Kemik",skull:"Kafatası"};return{label:`İnşa Et: ${a.map(c=>`${o[c.key]||c.key} ${c.cur}/${c.need}`).join(" ")}`,run:()=>{const c=this.buildings.addMaterialToStructure(e,this.player,this.inventory,this.audio);this.ui.showToast(c.msg,2e3),this._updateObjective()}}}if(["basic_fire","fire_pit","standing_torch","skull_effigy"].includes(e.type)){if(!e.lit)return{label:`${ai[e.type].name} Yak`,run:()=>{e.lit=!0,e.fuel=e.type==="fire_pit"?720:e.type==="basic_fire"?300:480,this.audio.playLighterFlick(),this.ui.showToast(`${ai[e.type].name} yakıldı!`,1800)}};if(e.meatCooked>0)return{label:`Pişmiş Et Al (×${e.meatCooked})`,run:()=>{this.inventory.add("cooked_meat",e.meatCooked),e.meatCooked=0,this.ui.showToast("Pişmiş et çantaya eklendi!",1800)}};if(["basic_fire","fire_pit"].includes(e.type)&&this.inventory.getCount("raw_meat")>0&&e.meatCooking<3)return{label:"Çiğ Et Pişir",run:()=>{this.inventory.remove("raw_meat",1)&&(e.meatCooking+=1,e.meatTimer=8,this.audio.playCookSizzle(),this.ui.showToast("Et pişiyor (8 sn)...",1800))}}}if(e.type==="drying_rack"){if(e.meatCooked>0)return{label:`Kuru Et Al (×${e.meatCooked})`,run:()=>{this.inventory.add("cooked_meat",e.meatCooked),e.meatCooked=0,this.ui.showToast("Kuru et alındı!",1800)}};if(this.inventory.getCount("raw_meat")>0)return{label:"Et As (Kurut)",run:()=>{this.inventory.remove("raw_meat",1)&&(e.meatCooking+=1,e.meatTimer=14,this.ui.showToast("Et askıya asıldı",1600))}}}if(e.type==="water_collector"&&e.water>=20)return{label:"Temiz Su İç",run:()=>{e.water=Math.max(0,e.water-40),this.player.thirst=Math.min(100,this.player.thirst+50),this.audio.playDrink(),this.ui.showToast("Temiz yağmur suyu içildi",1600)}};if(e.type==="leaf_shelter"||e.type==="log_cabin")return{label:"Kaydet & Uyu (Sabaha)",run:()=>{this.sky.advanceToMorning(),this.player.energy=100,this.player.stamina=100,this.player.sanity=Math.min(100,this.player.sanity+25),this.saveCurrentGame(`Gün ${this.sky.day} sabahı uyandın • Kaydedildi!`)}}}if(this.player.carriedLogs<2)for(let a=0;a<this.forest.droppedLogs.length;a++){const o=this.forest.droppedLogs[a];if(Math.hypot(t.x-o.x,t.z-o.z)<2.6)return{label:`Kütük Al (${this.player.carriedLogs+1}/2)`,run:()=>{this.player.carriedLogs+=1,this.renderer.scene.remove(o.mesh),this.forest.droppedLogs.splice(a,1),this.audio.playBuildPlace()}}}const n=this.cannibals.getNearbyCorpse(t,2.5);if(n)return this._makeCannibalLootInteract(n);const i=this.wildlife.getNearbyCorpse(t,2.5);if(i)return{label:"Avı Topla",run:()=>{const a=this.wildlife.loot(i);a&&(this.inventory.add(a.id,a.qty),this.ui.showToast(`+${a.qty} ${Ve[a.id].name}`,1800))}};const s=this.crashSite.getNearbySuitcase(t,2.4);if(s)return{label:"Bavulu Kır",run:()=>{const a=this.crashSite.smashSuitcase(s,this.particles,this.audio);a&&(a.forEach(o=>this.inventory.add(o.id,o.qty)),this.ui.showToast(`Bavul: ${a.map(o=>`+${o.qty} ${Ve[o.id].name}`).join(", ")}`,2400))}};for(const a of this.forest.groundItems)if(!a.collected&&Math.hypot(t.x-a.x,t.z-a.z)<2.2)return{label:`Al: ${Ve[a.itemId]?.name||a.itemId}`,run:()=>{a.collected=!0,a.mesh.visible=!1,this.inventory.add(a.itemId,a.qty),this.audio.playUiClick(),this.ui.showToast(`+${a.qty} ${Ve[a.itemId]?.name}`,1200)}};return Math.hypot(t.x-le.x,t.z-le.z)<le.radius+1.8?{label:"Göletten Su İç",run:()=>{this.player.thirst=Math.min(100,this.player.thirst+38),this.audio.playDrink(),this.ui.showToast("Su içildi (+38 Susuzluk)",1600)}}:null}_makeCannibalLootInteract(t){return{label:"Yamyam Eşyasını Al",run:()=>{const e=this.cannibals.lootDeadEnemy(t);e&&(e.forEach(n=>this.inventory.add(n.id,n.qty)),this.ui.showToast(e.map(n=>`+${n.qty} ${Ve[n.id].name}`).join(", "),2e3))}}}performInteract(){this.mode==="playing"&&this.activeInteract&&(this.activeInteract.run(),this.activeInteract=this._computeBestInteract())}_enterCave(){this.ui.fadeCaveTransition(()=>{this.player.isCave=!0,this.player.pos.set(Ce.x,this.terrain.getCaveHeightAt(Ce.x,Ce.z+10),Ce.z+10),this.player.yaw=0,this.player.isLighterOn=!0,this.ui.showToast("Karanlık Mağara • Çakmağın yakıldı. Modern Balta ve Katana burada!",3500),this._updateObjective()})}_enterSurface(){this.ui.fadeCaveTransition(()=>{this.player.isCave=!1;const t=an.x,e=an.z+5.2;this.player.pos.set(t,this.terrain.getHeightAt(t,e),e),this.player.yaw=Math.PI,this.ui.showToast("Yüzeye çıktın!",2e3),this._updateObjective()})}_wakeUpInCave(){this.player.draggedToCaveOnce=!0,this.player.isDead=!1,this.player.health=38,this.player.hunger=Math.max(40,this.player.hunger),this.player.thirst=Math.max(40,this.player.thirst),this.player.isCave=!0,this.player.pos.set(Ce.x,0,Ce.z+8.5),this.player.isLighterOn=!0,this.mode="playing",this.input.setPaused(!1),this.ui.showToast("Mağarada uyandın! Çıkış halatını veya Modern Baltayı bul.",3800)}_updateObjective(){this.player.isCave?this.objectiveText="Mağarayı keşfet: Modern Balta & Katana bul, halattan çık.":this.crashSite.smashedIds.size<2?this.objectiveText="Uçak enkazındaki bavulları kır (vur veya Etkileşim).":this.buildings.structures.some(t=>t.built&&t.type.includes("fire"))?this.buildings.structures.some(t=>t.built&&(t.type==="leaf_shelter"||t.type==="log_cabin"))?this.objectiveText="Kuzey sırtındaki Mağarayı bul ve hayatta kal.":this.objectiveText="Ağaç keserek Barınak veya Ahşap Kulübe inşa et.":this.objectiveText="Rehberden Basit Ateş kur, dal ve yaprak toplayıp yak."}_exposeDebugHooks(){window.__ormanDebug={getState:()=>({ready:this.ready,cameraRoll:this.renderer.camera.rotation.z,mode:this.mode,player:{...this.player?.pos,yaw:this.player?.yaw,isCave:this.player?.isCave,health:this.player?.health},day:this.sky?.day,timeOfDay:this.sky?.timeOfDay,trees:this.forest?.trees?.length,chopped:this.forest?.choppedTreeIds?.size,suitcases:this.crashSite?.suitcases?.length,smashed:this.crashSite?.smashedIds?.size,cannibals:this.cannibals?.enemies?.length,inventory:this.inventory?.items}),setTitleOrbitAngle:t=>{this.titleOrbitAngle=t},setTime:t=>{this.sky.timeOfDay=t},setLighter:t=>{this.player.isLighterOn=!!t},spawnCannibalFront:()=>{const t=this.player.getHorizontalForward(),e=this.player.pos.x+t.x*7.5,n=this.player.pos.z+t.z*7.5;this.cannibals._spawnEnemy("warrior",e,n,this.player.isCave)},placeBlueprintFront:(t="basic_fire")=>{this._startBlueprint(t)},enterCaveInstant:()=>{this.player.isCave=!0,this.player.pos.set(Ce.x,0,Ce.z-5.5),this.player.yaw=0,this.player.isLighterOn=!0},setPose:(t,e,n,i=-.05)=>{this.player.isCave=!1,this.player.pos.set(t,this.terrain.getHeightAt(t,e),e),this.player.yaw=n,this.player.pitch=i},openBook:()=>this._toggleDialog("book"),openInventory:()=>this._toggleDialog("inventory"),openMap:()=>this._toggleDialog("map"),chopTreeDemo:()=>{const t=this.forest.trees.find(e=>!e.chopped&&Math.hypot(e.x-this.player.pos.x,e.z-this.player.pos.z)<25);t&&(this.player.pos.set(t.x-1.8,this.terrain.getHeightAt(t.x-1.8,t.z),t.z),this.player.yaw=-Math.PI/2,this.forest.hitTree(t,2,this.player.pos,this.particles,this.audio))},giveLogs:(t=2)=>{this.player.carriedLogs=Math.min(2,t)},buildCampfireDemo:()=>{const t=this.player.getHorizontalForward(),e=this.player.pos.x+t.x*4.5,n=this.player.pos.z+t.z*4.5;this.buildings._createStructureInstance({id:"demo_fire",type:"fire_pit",x:e,y:this.terrain.getHeightAt(e,n),z:n,rotY:0,added:{stick:3,stone:6,leaf:5},built:!0,lit:!0,fuel:500,meatCooking:0,meatTimer:0,meatCooked:0})}}}_loop(t){if(requestAnimationFrame(n=>this._loop(n)),this.appBackgroundPaused)return;const e=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));if(this.lastTime=t,this.fpsAccum+=e,this.fpsFrames+=1,this.fpsAccum>=.5&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0),this.mode==="title"){this.titleOrbitAngle+=e*.14;const n=Yt.x+Math.sin(this.titleOrbitAngle)*19.5,i=Yt.z+Math.cos(this.titleOrbitAngle)*19.5,s=this.terrain.getHeightAt(n,i)+6.5;this.renderer.camera.position.set(n,s,i),this.renderer.camera.up.set(0,1,0),this.renderer.camera.lookAt(Yt.x,this.terrain.getHeightAt(Yt.x,Yt.z)+1.4,Yt.z),this.sky.update(e*.2,this.renderer.camera.position,!1,null),this.water.update(e,this.sky),this.forest.update(e,null),this.crashSite.update(e,this.particles,!1),this.particles.update(e),this.renderer.render(!1);return}if(this.mode==="playing"){const n=this.input.sampleMovement(),i={forest:this.forest,crashSite:this.crashSite,buildings:this.buildings,sky:this.sky};this.player.update(e,n,i,this.audio),this.input.attackHeld&&!this.viewModel.swinging&&this.performAttack(),this.viewModel.update(e,this.player,this.input.blockHeld,()=>this._onSwingImpact()),this.viewModel.updateProjectiles(e,this.terrain,this.cannibals,this.wildlife,this.particles,this.audio),this.sky.update(e,this.player.pos,this.player.isCave,this.audio),this.water.update(e,this.sky),this.crashSite.update(e,this.particles,this.player.isCave),this.forest.update(e,s=>{this.player.addShake(.32),ve.vibrate(70,210)}),this.buildings.update(e,this.player,this.particles,this.sky.rainIntensity),this.wildlife.update(e,this.player),this.cannibals.update(e,this.player,this.sky,this.buildings,this.particles,this.audio,s=>{const a=this.player.applyDamage(s,this.input.blockHeld);return this.input.blockHeld?(this.audio.playBlock(),ve.vibrate(30,120)):(this.audio.playPlayerHurt(),ve.vibrate(110,240)),this.player.isDead&&(this.mode="dead",this.input.setPaused(!0),this.ui.openDeath(!this.player.isCave&&!this.player.draggedToCaveOnce)),a}),this.particles.update(e),this.audio.updateAmbience(e,{isCave:this.player.isCave,isNight:this.sky.isNight,rainIntensity:this.sky.rainIntensity}),this.activeInteract=this._computeBestInteract(),this.ui.updateHud({player:this.player,sky:this.sky,inventory:this.inventory,prompt:this.activeInteract?this.activeInteract.label:null,fps:this.currentFps,showFps:this.settings.showFps,objective:this.objectiveText})}this.renderer.render(!0)}}window.addEventListener("DOMContentLoaded",()=>{new pv});
