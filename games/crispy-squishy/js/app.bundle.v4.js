(()=>{var cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var nf=2;var ld=0,ec=1,Zn=2;var Qr=100,k1=101,H1=102;var V1=200,G1=201,W1=202,X1=203,Bh=204,kh=205,j1=206,q1=207,Y1=208,Z1=209,K1=210,J1=211,$1=212,Q1=213,eg=214,tg=0,ng=1,ig=2,rg=3,sg=4,ag=5,og=6,lg=7;var rf=4;var sf=300,Qs=301,ea=302,Hh=303,Vh=304,tc=306,ii=1e3,Za=1001,Ka=1002,_i=1003,cg=1004;var Jo=1005;var ni=1006,sh=1007;var Ys=1008;var Cr=1009,af=1010,of=1011,Ja=1012,cd=1013,ns=1014,Pi=1015,go=1016,hd=1017,ud=1018,ta=1020,lf=35902,cf=1021,hf=1022,Ii=1023,uf=1024,df=1025,$a=1026,na=1027,dd=1028,pd=1029,pf=1030,fd=1031;var md=1033,wl=33776,Al=33777,Rl=33778,Cl=33779,Gh=35840,Wh=35841,Xh=35842,jh=35843,qh=36196,Yh=37492,Zh=37496,Kh=37808,Jh=37809,$h=37810,Qh=37811,eu=37812,tu=37813,nu=37814,iu=37815,ru=37816,su=37817,au=37818,ou=37819,lu=37820,cu=37821,Pl=36492,hu=36494,uu=36495,ff=36283,du=36284,pu=36285,fu=36286;var Il=2300,mu=2301,ah=2302,Yp=2400,Zp=2401,Kp=2402;var js="",ut="srgb",ha="srgb-linear",nc="linear",gt="srgb";var Ls=7680;var hg=512,ug=513,dg=514,pg=515,fg=516,mg=517,gg=518,xg=519,Jp=35044,rn=35048;var $p="300 es",ia=2e3,Ll=2001,tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qp=1234567,Ks=Math.PI/180,Qa=180/Math.PI;function us(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(yn[255&n]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[255&e]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[63&t|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[255&i]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function gu(n,e){return(n%e+e)%e}function Xa(n,e,t){return(1-t)*n+t*e}function qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var ic={DEG2RAD:Ks,RAD2DEG:Qa,generateUUID:us,clamp:Yt,euclideanModulo:gu,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Xa,damp:function(n,e,t,i){return Xa(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(gu(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Qp=n);let e=Qp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*Ks},radToDeg:function(n){return n*Qa},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),f=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*f,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*f,o*c);break;case"ZYZ":n.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Tn,denormalize:qs},he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],x=r[0],m=r[3],y=r[6],v=r[1],g=r[4],_=r[7],R=r[2],M=r[5],w=r[8];return s[0]=a*x+o*v+l*R,s[3]=a*m+o*g+l*M,s[6]=a*y+o*_+l*w,s[1]=c*x+h*v+u*R,s[4]=c*m+h*g+u*M,s[7]=c*y+h*_+u*w,s[2]=d*x+p*v+f*R,s[5]=d*m+p*g+f*M,s[8]=d*y+p*_+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+i*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=u*x,e[1]=(r*c-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oh.makeScale(e,t)),this}rotate(e){return this.premultiply(oh.makeRotation(-e)),this}translate(e,t){return this.premultiply(oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oh=new We;function mf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vg(){let n=Dl("canvas");return n.style.display="block",n}var e0={};function Wa(n){n in e0||(e0[n]=!0,console.warn(n))}var ot={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===gt&&(n.r=er(n.r),n.g=er(n.g),n.b=er(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===gt&&(n.r=Js(n.r),n.g=Js(n.g),n.b=Js(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===js?nc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function er(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Js(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var t0=[.64,.33,.3,.6,.15,.06],n0=[.2126,.7152,.0722],i0=[.3127,.329],r0=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s0=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ds;ot.define({[ha]:{primaries:t0,whitePoint:i0,transfer:nc,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n0,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t0,whitePoint:i0,transfer:gt,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n0,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}});var xu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ds===void 0&&(Ds=Dl("canvas")),Ds.width=e.width,Ds.height=e.height;let i=Ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*er(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*er(t[i]/255)):t[i]=er(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yg=0,Ul=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(lh(r[a].image)):s.push(lh(r[a]))}else s=lh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _g=0,Nn=class n extends tr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=us(),this.name="",this.source=new Ul(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case Za:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case Za:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null,Nn.DEFAULT_MAPPING=sf,Nn.DEFAULT_ANISOTROPY=1;var xt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],y=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,_=(p+1)/2,R=(y+1)/2,M=(h+d)/4,w=(u+x)/4,A=(f+m)/4;return g>_&&g>R?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=M/i,s=w/i):_>R?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=M/r,s=A/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=w/s,r=A/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vu=class extends tr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Nn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ul(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nr=class extends vu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Nl=class extends Nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_i,this.minFilter=_i,this.wrapR=Za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yu=class extends Nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_i,this.minFilter=_i,this.wrapR=Za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],p=s[a+1],f=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=x);if(u!==x||l!==d||c!==p||h!==f){let m=1-o,y=l*d+c*p+h*f+u*x,v=y>=0?1:-1,g=1-y*y;if(g>Number.EPSILON){let R=Math.sqrt(g),M=Math.atan2(R,y*v);m=Math.sin(m*M)/R,o=Math.sin(o*M)/R}let _=o*v;if(l=l*m+d*_,c=c*m+p*_,h=h*m+f*_,u=u*m+x*_,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(a0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(a0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new U,a0=new Rt,bi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(s,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),Qo.subVectors(this.max,Oa),Us.subVectors(e.a,Oa),Ns.subVectors(e.b,Oa),Os.subVectors(e.c,Oa),Mr.subVectors(Ns,Us),br.subVectors(Os,Ns),jr.subVectors(Us,Os);let t=[0,-Mr.z,Mr.y,0,-br.z,br.y,0,-jr.z,jr.y,Mr.z,0,-Mr.x,br.z,0,-br.x,jr.z,0,-jr.x,-Mr.y,Mr.x,0,-br.y,br.x,0,-jr.y,jr.x,0];return!!hh(t,Us,Ns,Os,Qo)&&(t=[1,0,0,0,1,0,0,0,1],!!hh(t,Us,Ns,Os,Qo)&&(el.crossVectors(Mr,br),t=[el.x,el.y,el.z],hh(t,Us,Ns,Os,Qo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(xi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zi=[new U,new U,new U,new U,new U,new U,new U,new U],xi=new U,$o=new bi,Us=new U,Ns=new U,Os=new U,Mr=new U,br=new U,jr=new U,Oa=new U,Qo=new U,el=new U,qr=new U;function hh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){qr.fromArray(n,s);let o=r.x*Math.abs(qr.x)+r.y*Math.abs(qr.y)+r.z*Math.abs(qr.z),l=e.dot(qr),c=t.dot(qr),h=i.dot(qr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mg=new bi,za=new U,uh=new U,pn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Mg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(za,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(uh)),this.expandByPoint(za.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ki=new U,dh=new U,tl=new U,Sr=new U,ph=new U,nl=new U,fh=new U,ir=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){dh.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(dh);let s=.5*e.distanceTo(t),a=-this.direction.dot(tl),o=Sr.dot(this.direction),l=-Sr.dot(tl),c=Sr.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(dh).addScaledVector(tl,d),p}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,r,s){ph.subVectors(t,e),nl.subVectors(i,e),fh.crossVectors(ph,nl);let a,o=this.direction.dot(fh);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Sr.subVectors(this.origin,e);let l=a*this.direction.dot(nl.crossVectors(Sr,nl));if(l<0)return null;let c=a*this.direction.dot(ph.cross(Sr));if(c<0||l+c>o)return null;let h=-a*Sr.dot(fh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(e,t,i,r,s,a,o,l,c,h,u,d,p,f,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,d,p,f,x,m)}set(e,t,i,r,s,a,o,l,c,h,u,d,p,f,x,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=u,y[14]=d,y[3]=p,y[7]=f,y[11]=x,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/zs.setFromMatrixColumn(e,0).length(),s=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;t[0]=d+x*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bg,e,Sg)}lookAt(e,t,i){let r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Er.crossVectors(i,Xn),Er.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Er.crossVectors(i,Xn)),Er.normalize(),il.crossVectors(Xn,Er),r[0]=Er.x,r[4]=il.x,r[8]=Xn.x,r[1]=Er.y,r[5]=il.y,r[9]=Xn.y,r[2]=Er.z,r[6]=il.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],x=i[6],m=i[10],y=i[14],v=i[3],g=i[7],_=i[11],R=i[15],M=r[0],w=r[4],A=r[8],b=r[12],C=r[1],P=r[5],I=r[9],N=r[13],z=r[2],H=r[6],j=r[10],K=r[14],Y=r[3],ue=r[7],pe=r[11],q=r[15];return s[0]=a*M+o*C+l*z+c*Y,s[4]=a*w+o*P+l*H+c*ue,s[8]=a*A+o*I+l*j+c*pe,s[12]=a*b+o*N+l*K+c*q,s[1]=h*M+u*C+d*z+p*Y,s[5]=h*w+u*P+d*H+p*ue,s[9]=h*A+u*I+d*j+p*pe,s[13]=h*b+u*N+d*K+p*q,s[2]=f*M+x*C+m*z+y*Y,s[6]=f*w+x*P+m*H+y*ue,s[10]=f*A+x*I+m*j+y*pe,s[14]=f*b+x*N+m*K+y*q,s[3]=v*M+g*C+_*z+R*Y,s[7]=v*w+g*P+_*H+R*ue,s[11]=v*A+g*I+_*j+R*pe,s[15]=v*b+g*N+_*K+R*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+i*a*p+s*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],x=e[13],m=e[14],y=e[15],v=u*m*c-x*d*c+x*l*p-o*m*p-u*l*y+o*d*y,g=f*d*c-h*m*c-f*l*p+a*m*p+h*l*y-a*d*y,_=h*x*c-f*u*c+f*o*p-a*x*p-h*o*y+a*u*y,R=f*u*l-h*x*l-f*o*d+a*x*d+h*o*m-a*u*m,M=t*v+i*g+r*_+s*R;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=v*w,e[1]=(x*d*s-u*m*s-x*r*p+i*m*p+u*r*y-i*d*y)*w,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*y+i*l*y)*w,e[3]=(u*l*s-o*d*s-u*r*c+i*d*c+o*r*p-i*l*p)*w,e[4]=g*w,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*y+t*d*y)*w,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*y-t*l*y)*w,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*w,e[8]=_*w,e[9]=(f*u*s-h*x*s-f*i*p+t*x*p+h*i*y-t*u*y)*w,e[10]=(a*x*s-f*o*s+f*i*c-t*x*c-a*i*y+t*o*y)*w,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*p-t*o*p)*w,e[12]=R*w,e[13]=(h*x*r-f*u*r+f*i*d-t*x*d-h*i*m+t*u*m)*w,e[14]=(f*o*r-a*x*r-f*i*l+t*x*l+a*i*m-t*o*m)*w,e[15]=(a*u*r-h*o*r+h*i*l-t*u*l-a*i*d+t*o*d)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,x=a*h,m=a*u,y=o*u,v=l*c,g=l*h,_=l*u,R=i.x,M=i.y,w=i.z;return r[0]=(1-(x+y))*R,r[1]=(p+_)*R,r[2]=(f-g)*R,r[3]=0,r[4]=(p-_)*M,r[5]=(1-(d+y))*M,r[6]=(m+v)*M,r[7]=0,r[8]=(f+g)*w,r[9]=(m-v)*w,r[10]=(1-(d+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=zs.set(r[0],r[1],r[2]).length(),a=zs.set(r[4],r[5],r[6]).length(),o=zs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],vi.copy(this);let l=1/s,c=1/a,h=1/o;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=c,vi.elements[5]*=c,vi.elements[6]*=c,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,f;if(o===ia)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Ll)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(a-s),d=(t+e)*c,p=(i+r)*h,f,x;if(o===ia)f=(a+s)*u,x=-2*u;else{if(o!==Ll)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,x=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zs=new U,vi=new ze,bg=new U(0,0,0),Sg=new U(1,1,1),Er=new U,il=new U,Xn=new U,o0=new ze,l0=new Rt,Li=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return o0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Eg=0,c0=new U,Fs=new Rt,Ji=new ze,rl=new U,Fa=new U,Tg=new U,wg=new Rt,h0=new U(1,0,0),u0=new U(0,1,0),d0=new U(0,0,1),p0={type:"added"},Ag={type:"removed"},Bs={type:"childadded",child:null},mh={type:"childremoved",child:null},en=class n extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Li,i=new Rt,r=new U(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new We}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(h0,e)}rotateY(e){return this.rotateOnAxis(u0,e)}rotateZ(e){return this.rotateOnAxis(d0,e)}translateOnAxis(e,t){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(h0,e)}translateY(e){return this.translateOnAxis(u0,e)}translateZ(e){return this.translateOnAxis(d0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?rl.copy(e):rl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Fa,rl,this.up):Ji.lookAt(rl,Fa,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Fs.setFromRotationMatrix(Ji),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(p0),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),mh.child=e,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(p0),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,Tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,wg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};en.DEFAULT_UP=new U(0,1,0),en.DEFAULT_MATRIX_AUTO_UPDATE=!0,en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new U,$i=new U,gh=new U,Qi=new U,ks=new U,Hs=new U,f0=new U,xh=new U,vh=new U,yh=new U,_h=new xt,Mh=new xt,bh=new xt,Ar=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),yi.subVectors(e,t),r.cross(yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){yi.subVectors(r,t),$i.subVectors(i,t),gh.subVectors(e,t);let a=yi.dot(yi),o=yi.dot($i),l=yi.dot(gh),c=$i.dot($i),h=$i.dot(gh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)!==null&&Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return _h.setScalar(0),Mh.setScalar(0),bh.setScalar(0),_h.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,i),bh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_h,s.x),a.addScaledVector(Mh,s.y),a.addScaledVector(bh,s.z),a}static isFrontFacing(e,t,i,r){return yi.subVectors(i,t),$i.subVectors(e,t),yi.cross($i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),.5*yi.cross($i).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ks.subVectors(r,i),Hs.subVectors(s,i),xh.subVectors(e,i);let l=ks.dot(xh),c=Hs.dot(xh);if(l<=0&&c<=0)return t.copy(i);vh.subVectors(e,r);let h=ks.dot(vh),u=Hs.dot(vh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(ks,a);yh.subVectors(e,s);let p=ks.dot(yh),f=Hs.dot(yh);if(f>=0&&p<=f)return t.copy(s);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Hs,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return f0.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(f0,o);let y=1/(m+x+d);return a=x*y,o=d*y,t.copy(i).addScaledVector(ks,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=gu(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Sh(a,s,e+1/3),this.g=Sh(a,s,e),this.b=Sh(a,s,e-1/3)}return ot.toWorkingColorSpace(this,r),this}setStyle(e,t=ut){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let i=gf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return ot.fromWorkingColorSpace(_n.copy(this),e),65536*Math.round(Yt(255*_n.r,0,255))+256*Math.round(Yt(255*_n.g,0,255))+Math.round(Yt(255*_n.b,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(_n.copy(this),t);let i=_n.r,r=_n.g,s=_n.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ut){ot.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,r=_n.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(sl);let i=Xa(Tr.h,sl.h,t),r=Xa(Tr.s,sl.s,t),s=Xa(Tr.l,sl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Me;Me.NAMES=gf;var Rg=0,is=class extends tr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=us(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=kh,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bh&&(i.blendSrc=this.blendSrc),this.blendDst!==kh&&(i.blendDst=this.blendDst),this.blendEquation!==Qr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends is{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},j_=Cg();function Cg(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var qt=new U,al=new he,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jp,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXY(t,al.x,al.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),i=Tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),i=Tn(i,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),i=Tn(i,this.array),r=Tn(r,this.array),s=Tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jp&&(e.usage=this.usage),e}};var Ol=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zl=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Fe=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pg=0,ti=new ze,Eh=new en,Vs=new U,jn=new bi,Ba=new bi,dn=new U,dt=class n extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?zl:Ol)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new U,1/0);if(e){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(jn.min,Ba.min),jn.expandByPoint(dn),dn.addVectors(jn.max,Ba.max),jn.expandByPoint(dn)):(jn.expandByPoint(Ba.min),jn.expandByPoint(Ba.max))}jn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)dn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(dn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(e,c),dn.add(Vs)),r=Math.max(r,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new U,l[A]=new U;let c=new U,h=new U,u=new U,d=new he,p=new he,f=new he,x=new U,m=new U;function y(A,b,C){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,C),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,b),f.fromBufferAttribute(s,C),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let P=1/(p.x*f.y-f.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(P),o[A].add(x),o[b].add(x),o[C].add(x),l[A].add(m),l[b].add(m),l[C].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,b=v.length;A<b;++A){let C=v[A],P=C.start;for(let I=P,N=P+C.count;I<N;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let g=new U,_=new U,R=new U,M=new U;function w(A){R.fromBufferAttribute(r,A),M.copy(R);let b=o[A];g.copy(b),g.sub(R.multiplyScalar(R.dot(b))).normalize(),_.crossVectors(M,b);let C=_.dot(l[A])<0?-1:1;a.setXYZW(A,g.x,g.y,g.z,C)}for(let A=0,b=v.length;A<b;++A){let C=v[A],P=C.start;for(let I=P,N=P+C.count;I<N;I+=3)w(e.getX(I+0)),w(e.getX(I+1)),w(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let y=0;y<h;y++)d[f++]=c[p++]}return new it(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},m0=new ze,Yr=new ir,ol=new pn,g0=new U,ll=new U,cl=new U,hl=new U,Th=new U,ul=new U,x0=new U,dl=new U,Ne=class extends en{constructor(e=new dt,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ul.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Th.fromBufferAttribute(u,e),a?ul.addScaledVector(Th,h):ul.addScaledVector(Th.sub(t),h))}t.add(ul)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),Yr.copy(e.ray).recast(e.near),ol.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(ol,g0)===null||Yr.origin.distanceToSquared(g0)>(e.far-e.near)**2))return;m0.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(m0),i.boundingBox!==null&&Yr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Yr)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],y=a[m.materialIndex];for(let v=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));v<g;v+=3)r=pl(this,y,e,i,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);f<x;f+=3)r=pl(this,a,e,i,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],y=a[m.materialIndex];for(let v=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));v<g;v+=3)r=pl(this,y,e,i,c,h,u,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);f<x;f+=3)r=pl(this,a,e,i,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function pl(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,ll),n.getVertexPosition(l,cl),n.getVertexPosition(c,hl);let h=(function(u,d,p,f,x,m,y,v){let g;if(g=d.side===1?f.intersectTriangle(y,m,x,!0,v):f.intersectTriangle(x,m,y,d.side===0,v),g===null)return null;dl.copy(v),dl.applyMatrix4(u.matrixWorld);let _=p.ray.origin.distanceTo(dl);return _<p.near||_>p.far?null:{distance:_,point:dl.clone(),object:u}})(n,e,t,i,ll,cl,hl,x0);if(h){let u=new U;Ar.getBarycoord(x0,ll,cl,hl,u),r&&(h.uv=Ar.getInterpolatedAttribute(r,o,l,c,u,new he)),s&&(h.uv1=Ar.getInterpolatedAttribute(s,o,l,c,u,new he)),a&&(h.normal=Ar.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Ar.getNormal(ll,cl,hl,d.normal),h.face=d,h.barycoord=u}return h}var Di=class n extends dt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(x,m,y,v,g,_,R,M,w,A,b){let C=_/w,P=R/A,I=_/2,N=R/2,z=M/2,H=w+1,j=A+1,K=0,Y=0,ue=new U;for(let pe=0;pe<j;pe++){let q=pe*P-N;for(let J=0;J<H;J++){let ae=J*C-I;ue[x]=ae*v,ue[m]=q*g,ue[y]=z,c.push(ue.x,ue.y,ue.z),ue[x]=0,ue[m]=0,ue[y]=M>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(J/w),u.push(1-pe/A),K+=1}}for(let pe=0;pe<A;pe++)for(let q=0;q<w;q++){let J=d+q+H*pe,ae=d+q+H*(pe+1),ee=d+(q+1)+H*(pe+1),G=d+(q+1)+H*pe;l.push(J,ae,G),l.push(ae,ee,G),Y+=6}o.addGroup(p,Y,b),p+=Y,d+=K}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ra(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=ra(n[t]);for(let r in i)e[r]=i[r]}return e}function xf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Ig={clone:ra,merge:wn},Ui=class extends is{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},to=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=ia}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wr=new U,v0=new he,y0=new he,An=class extends to{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Qa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ks*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Qa*Math.atan(Math.tan(.5*Ks*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,v0,y0),t.subVectors(y0,v0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ks*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,_u=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new An(Gs,1,e,t);r.layers=this.layers,this.add(r);let s=new An(Gs,1,e,t);s.layers=this.layers,this.add(s);let a=new An(Gs,1,e,t);a.layers=this.layers,this.add(a);let o=new An(Gs,1,e,t);o.layers=this.layers,this.add(o);let l=new An(Gs,1,e,t);l.layers=this.layers,this.add(l);let c=new An(Gs,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ia)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ll)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Fl=class extends Nn{constructor(e,t,i,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Qs,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mu=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Di(5,5,5),s=new Ui({name:"CubemapFromEquirect",uniforms:ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ne(r,s),o=t.minFilter;return t.minFilter===Ys&&(t.minFilter=ni),new _u(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},wh=new U,Lg=new U,Dg=new We,Rn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=wh.subVectors(i,t).cross(Lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Dg.getNormalMatrix(e),r=this.coplanarPoint(wh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new pn,fl=new U,sa=class{constructor(e=new Rn,t=new Rn,i=new Rn,r=new Rn,s=new Rn,a=new Rn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],x=r[10],m=r[11],y=r[12],v=r[13],g=r[14],_=r[15];if(i[0].setComponents(l-s,d-c,m-p,_-y).normalize(),i[1].setComponents(l+s,d+c,m+p,_+y).normalize(),i[2].setComponents(l+a,d+h,m+f,_+v).normalize(),i[3].setComponents(l-a,d-h,m-f,_-v).normalize(),i[4].setComponents(l-o,d-u,m-x,_-g).normalize(),t===ia)i[5].setComponents(l+o,d+u,m+x,_+g).normalize();else{if(t!==Ll)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,x,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){return Zr.center.set(0,0,0),Zr.radius=.7071067811865476,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(fl.x=r.normal.x>0?e.max.x:e.min.x,fl.y=r.normal.y>0?e.max.y:e.min.y,fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vf(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ug(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(a,h),n.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,s),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var qn=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],x=[],m=[];for(let y=0;y<h;y++){let v=y*d-a;for(let g=0;g<c;g++){let _=g*u-s;f.push(_,-v,0),x.push(0,0,1),m.push(g/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let v=0;v<o;v++){let g=v+c*y,_=v+c*(y+1),R=v+1+c*(y+1),M=v+1+c*y;p.push(g,_,M),p.push(_,R,M)}this.setIndex(p),this.setAttribute("position",new Fe(f,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},je={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},xe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ci={basic:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Me(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:wn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:wn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Me(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:wn([xe.points,xe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:wn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:wn([xe.common,xe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:wn([xe.sprite,xe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:wn([xe.common,xe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:wn([xe.lights,xe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ci.physical={uniforms:wn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ml={r:0,b:0,g:0},Kr=new Li,Ng=new ze;function Og(n,e,t,i,r,s,a){let o=new Me(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let y=m.isScene===!0?m.background:null;return y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y}function x(m,y){m.getRGB(ml,xf(n)),i.buffers.color.setClear(ml.r,ml.g,ml.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),h=y,x(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,x(o,h)},render:function(m){let y=!1,v=f(m);v===null?x(o,h):v&&v.isColor&&(x(v,1),y=!0);let g=n.xr.getEnvironmentBlendMode();g==="additive"?i.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,y){let v=f(y);v&&(v.isCubeTexture||v.mapping===tc)?(c===void 0&&(c=new Ne(new Di(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:ra(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,_,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Kr.copy(y.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Kr)),c.material.toneMapped=ot.getTransfer(v.colorSpace)!==gt,u===v&&d===v.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ne(new qn(2,2),new Ui({name:"BackgroundMaterial",uniforms:ra(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function zg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(y){return n.bindVertexArray(y)}function l(y){return n.deleteVertexArray(y)}function c(y){let v=[],g=[],_=[];for(let R=0;R<t;R++)v[R]=0,g[R]=0,_[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:g,attributeDivisors:_,object:y,attributes:{},index:null}}function h(){let y=s.newAttributes;for(let v=0,g=y.length;v<g;v++)y[v]=0}function u(y){d(y,0)}function d(y,v){let g=s.newAttributes,_=s.enabledAttributes,R=s.attributeDivisors;g[y]=1,_[y]===0&&(n.enableVertexAttribArray(y),_[y]=1),R[y]!==v&&(n.vertexAttribDivisor(y,v),R[y]=v)}function p(){let y=s.newAttributes,v=s.enabledAttributes;for(let g=0,_=v.length;g<_;g++)v[g]!==y[g]&&(n.disableVertexAttribArray(g),v[g]=0)}function f(y,v,g,_,R,M,w){w===!0?n.vertexAttribIPointer(y,v,g,R,M):n.vertexAttribPointer(y,v,g,_,R,M)}function x(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(y,v,g,_,R){let M=!1,w=(function(A,b,C){let P=C.wireframe===!0,I=i[A.id];I===void 0&&(I={},i[A.id]=I);let N=I[b.id];N===void 0&&(N={},I[b.id]=N);let z=N[P];return z===void 0&&(z=c(n.createVertexArray()),N[P]=z),z})(_,g,v);s!==w&&(s=w,o(s.object)),M=(function(A,b,C,P){let I=s.attributes,N=b.attributes,z=0,H=C.getAttributes();for(let j in H)if(H[j].location>=0){let K=I[j],Y=N[j];if(Y===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),K===void 0||K.attribute!==Y||Y&&K.data!==Y.data)return!0;z++}return s.attributesNum!==z||s.index!==P})(y,_,g,R),M&&(function(A,b,C,P){let I={},N=b.attributes,z=0,H=C.getAttributes();for(let j in H)if(H[j].location>=0){let K=N[j];K===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(K=A.instanceColor));let Y={};Y.attribute=K,K&&K.data&&(Y.data=K.data),I[j]=Y,z++}s.attributes=I,s.attributesNum=z,s.index=P})(y,_,g,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(A,b,C,P){h();let I=P.attributes,N=C.getAttributes(),z=b.defaultAttributeValues;for(let H in N){let j=N[H];if(j.location>=0){let K=I[H];if(K===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(K=A.instanceColor)),K!==void 0){let Y=K.normalized,ue=K.itemSize,pe=e.get(K);if(pe===void 0)continue;let q=pe.buffer,J=pe.type,ae=pe.bytesPerElement,ee=J===n.INT||J===n.UNSIGNED_INT||K.gpuType===cd;if(K.isInterleavedBufferAttribute){let G=K.data,S=G.stride,T=K.offset;if(G.isInstancedInterleavedBuffer){for(let D=0;D<j.locationSize;D++)d(j.location+D,G.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let D=0;D<j.locationSize;D++)u(j.location+D);n.bindBuffer(n.ARRAY_BUFFER,q);for(let D=0;D<j.locationSize;D++)f(j.location+D,ue/j.locationSize,J,Y,S*ae,(T+ue/j.locationSize*D)*ae,ee)}else{if(K.isInstancedBufferAttribute){for(let G=0;G<j.locationSize;G++)d(j.location+G,K.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let G=0;G<j.locationSize;G++)u(j.location+G);n.bindBuffer(n.ARRAY_BUFFER,q);for(let G=0;G<j.locationSize;G++)f(j.location+G,ue/j.locationSize,J,Y,ue*ae,ue/j.locationSize*G*ae,ee)}}else if(z!==void 0){let Y=z[H];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(j.location,Y);break;case 3:n.vertexAttrib3fv(j.location,Y);break;case 4:n.vertexAttrib4fv(j.location,Y);break;default:n.vertexAttrib1fv(j.location,Y)}}}}p()})(y,v,g,_),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))},reset:x,resetDefaultState:m,dispose:function(){x();for(let y in i){let v=i[y];for(let g in v){let _=v[g];for(let R in _)l(_[R].object),delete _[R];delete v[g]}delete i[y]}},releaseStatesOfGeometry:function(y){if(i[y.id]===void 0)return;let v=i[y.id];for(let g in v){let _=v[g];for(let R in _)l(_[R].object),delete _[R];delete v[g]}delete i[y.id]},releaseStatesOfProgram:function(y){for(let v in i){let g=i[v];if(g[y.id]===void 0)continue;let _=g[y.id];for(let R in _)l(_[R].object),delete _[R];delete g[y.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Fg(n,e,t){let i;function r(s,a,o){o!==0&&(n.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){n.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function Bg(n,e,t,i){let r;function s(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===Ii||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Cr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Pi&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function kg(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Rn,o=new We,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,x=null;if(f!==0){if(x=l.value,p!==!0||x===null){let m=d+4*f,y=u.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,g=d;v!==f;++v,g+=4)a.copy(h[v]).applyMatrix4(y,o),a.normal.toArray(x,g),x[g+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,x=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||s&&!x)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=s?0:i,v=4*y,g=m.clippingState||null;l.value=g,g=c(p,u,v,d);for(let _=0;_!==v;++_)g[_]=t[_];m.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}}}function Hg(n){let e=new WeakMap;function t(r,s){return s===Hh?r.mapping=Qs:s===Vh&&(r.mapping=ea),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Hh||s===Vh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Mu(a.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Bl=class extends to{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_0=[.125,.215,.35,.446,.526,.582],ka=20,Ah=new Bl,M0=new Me,Rh=null,Ch=0,Ph=0,Ih=!1,$r=(1+Math.sqrt(5))/2,Ws=1/$r,b0=[new U(-$r,Ws,0),new U($r,Ws,0),new U(-Ws,0,$r),new U(Ws,0,$r),new U(0,$r,-Ws),new U(0,$r,Ws),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],aa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rh,Ch,Ph),this._renderer.xr.enabled=Ih,e.scissorTest=!1,gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===ea?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:go,format:Ii,colorSpace:ha,depthBuffer:!1},r=S0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=S0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+_0.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=_0[d-a+4-1]:d===0&&(f=0),c.push(f);let x=1/(p-2),m=-x,y=1+x,v=[m,m,y,m,y,y,m,m,y,y,m,y],g=6,_=6,R=3,M=2,w=1,A=new Float32Array(R*_*g),b=new Float32Array(M*_*g),C=new Float32Array(w*_*g);for(let I=0;I<g;I++){let N=I%3*2/3-1,z=I>2?0:-1,H=[N,z,0,N+2/3,z,0,N+2/3,z+1,0,N,z,0,N+2/3,z+1,0,N,z+1,0];A.set(H,R*_*I),b.set(v,M*_*I);let j=[I,I,I,I,I,I];C.set(j,w*_*I)}let P=new dt;P.setAttribute("position",new it(A,R)),P.setAttribute("uv",new it(b,M)),P.setAttribute("faceIndex",new it(C,w)),o.push(P),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ka),h=new U(0,1,0);return new Ui({name:"SphericalGaussianBlur",defines:{n:ka,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:gd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,Ah)}_sceneToCubeUV(e,t,i,r){let s=new An(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(M0),l.toneMapping=0,l.autoClear=!1;let u=new ri({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ne(new Di,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(M0),p=!0);for(let x=0;x<6;x++){let m=x%3;m===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):m===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let y=this._cubeSize;gl(r,m*y,x>2?y:0,y,y),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Qs||e.mapping===ea;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=T0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=E0());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;gl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Ah)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=b0[(r-s-1)%b0.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ne(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,x=isFinite(s)?1+Math.floor(3*f):ka;x>ka&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let m=[],y=0;for(let _=0;_<ka;++_){let R=_/f,M=Math.exp(-R*R/2);m.push(M),_===0?y+=M:_<x&&(y+=2*M)}for(let _=0;_<m.length;_++)m[_]=m[_]/y;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let g=this._sizeLods[r];gl(t,3*g*(r>v-4?r-v+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,Ah)}};function S0(n,e,t){let i=new nr(n,e,t);return i.texture.mapping=tc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function E0(){return new Ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function T0(){return new Ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function gd(){return`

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
	`}function Vg(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Hh||s===Vh,o=s===Qs||s===ea;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new aa(n)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new aa(n)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Gg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Wa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Wg(n,e,t,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let x=h.array;d=h.version;for(let m=0,y=x.length;m<y;m+=3){let v=x[m+0],g=x[m+1],_=x[m+2];c.push(v,g,g,_,_,v)}}else{if(u===void 0)return;{let x=u.array;d=u.version;for(let m=0,y=x.length/3-1;m<y;m+=3){let v=m+0,g=m+1,_=m+2;c.push(v,g,g,_,_,v)}}}let p=new(mf(c)?zl:Ol)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Xg(n,e,t){let i,r,s;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function jg(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function qg(n,e,t){let i=new WeakMap,r=new xt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let A=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),f===!0&&(v=3);let g=a.attributes.position.count*v,_=1;g>e.maxTextureSize&&(_=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let R=new Float32Array(g*_*4*h),M=new Nl(R,g,_,h);M.type=Pi,M.needsUpdate=!0;let w=4*v;for(let b=0;b<h;b++){let C=x[b],P=m[b],I=y[b],N=g*_*4*b;for(let z=0;z<C.count;z++){let H=z*w;d===!0&&(r.fromBufferAttribute(C,z),R[N+H+0]=r.x,R[N+H+1]=r.y,R[N+H+2]=r.z,R[N+H+3]=0),p===!0&&(r.fromBufferAttribute(P,z),R[N+H+4]=r.x,R[N+H+5]=r.y,R[N+H+6]=r.z,R[N+H+7]=0),f===!0&&(r.fromBufferAttribute(I,z),R[N+H+8]=r.x,R[N+H+9]=r.y,R[N+H+10]=r.z,R[N+H+11]=I.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new he(g,_)},i.set(a,u),a.addEventListener("dispose",A)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function Yg(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var kl=class extends Nn{constructor(e,t,i,r,s,a,o,l,c,h=1026){if(h!==$a&&h!==na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$a&&(i=ns),i===void 0&&h===na&&(i=ta),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_i,this.minFilter=l!==void 0?l:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yf=new Nn,w0=new kl(1,1),_f=new Nl,Mf=new yu,bf=new Fl,A0=[],R0=[],C0=new Float32Array(16),P0=new Float32Array(9),I0=new Float32Array(4);function ua(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=A0[r];if(s===void 0&&(s=new Float32Array(r),A0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rc(n,e){let t=R0[e];t===void 0&&(t=new Int32Array(e),R0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Zg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Kg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function Jg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function $g(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Qg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;I0.set(i),n.uniformMatrix2fv(this.addr,!1,I0),nn(t,i)}}function ex(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;P0.set(i),n.uniformMatrix3fv(this.addr,!1,P0),nn(t,i)}}function tx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;C0.set(i),n.uniformMatrix4fv(this.addr,!1,C0),nn(t,i)}}function nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ix(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function ax(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ox(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function hx(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(w0.compareFunction=515,s=w0):s=yf,t.setTexture2D(e||s,r)}function ux(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Mf,r)}function dx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||bf,r)}function px(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_f,r)}function fx(n,e){n.uniform1fv(this.addr,e)}function mx(n,e){let t=ua(e,this.size,2);n.uniform2fv(this.addr,t)}function gx(n,e){let t=ua(e,this.size,3);n.uniform3fv(this.addr,t)}function xx(n,e){let t=ua(e,this.size,4);n.uniform4fv(this.addr,t)}function vx(n,e){let t=ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yx(n,e){let t=ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _x(n,e){let t=ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Mx(n,e){n.uniform1iv(this.addr,e)}function bx(n,e){n.uniform2iv(this.addr,e)}function Sx(n,e){n.uniform3iv(this.addr,e)}function Ex(n,e){n.uniform4iv(this.addr,e)}function Tx(n,e){n.uniform1uiv(this.addr,e)}function wx(n,e){n.uniform2uiv(this.addr,e)}function Ax(n,e){n.uniform3uiv(this.addr,e)}function Rx(n,e){n.uniform4uiv(this.addr,e)}function Cx(n,e,t){let i=this.cache,r=e.length,s=rc(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yf,s[a])}function Px(n,e,t){let i=this.cache,r=e.length,s=rc(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Mf,s[a])}function Ix(n,e,t){let i=this.cache,r=e.length,s=rc(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bf,s[a])}function Lx(n,e,t){let i=this.cache,r=e.length,s=rc(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||_f,s[a])}var bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Zg;case 35664:return Kg;case 35665:return Jg;case 35666:return $g;case 35674:return Qg;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return rx;case 35669:case 35673:return sx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}})(t.type)}},Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return fx;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return yx;case 35676:return _x;case 5124:case 35670:return Mx;case 35667:case 35671:return bx;case 35668:case 35672:return Sx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return wx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}})(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function L0(n,e){n.seq.push(e),n.map[e.id]=e}function Dx(n,e,t){let i=n.name,r=i.length;for(Lh.lastIndex=0;;){let s=Lh.exec(i),a=Lh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){L0(t,c===void 0?new bu(o,n,e):new Su(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Eu(o),L0(t,h)),t=h}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);Dx(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function D0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ux=0,U0=new We;function N0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return r}function Nx(n,e){let t=(function(i){ot._getMatrix(U0,ot.workingColorSpace,i);let r=`mat3( ${U0.elements.map((s=>s.toFixed(4)))} )`;switch(ot.getTransfer(i)){case nc:return[r,"LinearTransferOETF"];case gt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ox(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new U;function zx(){return ot.getLuminanceCoefficients(xl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${xl.x.toFixed(4)}, ${xl.y.toFixed(4)}, ${xl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ha(n){return n!==""}function O0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function z0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(Fx,kx)}var Bx=new Map;function kx(n,e){let t=je[e];if(t===void 0){let i=Bx.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Tu(t)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F0(n){return n.replace(Hx,Vx)}function Vx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function B0(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gx(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(P){let I="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===1?I="SHADOWMAP_TYPE_PCF":P.shadowMapType===2?I="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===3&&(I="SHADOWMAP_TYPE_VSM"),I})(t),c=(function(P){let I="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case Qs:case ea:I="ENVMAP_TYPE_CUBE";break;case tc:I="ENVMAP_TYPE_CUBE_UV"}return I})(t),h=(function(P){let I="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===ea&&(I="ENVMAP_MODE_REFRACTION"),I})(t),u=(function(P){let I="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case 0:I="ENVMAP_BLENDING_MULTIPLY";break;case 1:I="ENVMAP_BLENDING_MIX";break;case 2:I="ENVMAP_BLENDING_ADD"}return I})(t),d=(function(P){let I=P.envMapCubeUVHeight;if(I===null)return null;let N=Math.log2(I)-2,z=1/I;return{texelWidth:1/(3*Math.max(Math.pow(2,N),112)),texelHeight:z,maxMip:N}})(t),p=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",P.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)})(t),f=(function(P){let I=[];for(let N in P){let z=P[N];z!==!1&&I.push("#define "+N+" "+z)}return I.join(`
`)})(s),x=r.createProgram(),m,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ha).join(`
`),m.length>0&&(m+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ha).join(`
`),y.length>0&&(y+=`
`)):(m=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),y=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?je.tonemapping_pars_fragment:"",t.toneMapping!==0?Ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Nx("linearToOutputTexel",t.outputColorSpace),zx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Tu(a),a=O0(a,t),a=z0(a,t),o=Tu(o),o=O0(o,t),o=z0(o,t),a=F0(a),o=F0(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",t.glslVersion===$p?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let g=v+m+a,_=v+y+o,R=D0(r,r.VERTEX_SHADER,g),M=D0(r,r.FRAGMENT_SHADER,_);function w(P){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(x).trim(),N=r.getShaderInfoLog(R).trim(),z=r.getShaderInfoLog(M).trim(),H=!0,j=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,R,M);else{let K=N0(r,R,"vertex"),Y=N0(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+K+`
`+Y)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):N!==""&&z!==""||(j=!1);j&&(P.diagnostics={runnable:H,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:y}})}r.deleteShader(R),r.deleteShader(M),A=new $s(r,x),b=(function(I,N){let z={},H=I.getProgramParameter(N,I.ACTIVE_ATTRIBUTES);for(let j=0;j<H;j++){let K=I.getActiveAttrib(N,j),Y=K.name,ue=1;K.type===I.FLOAT_MAT2&&(ue=2),K.type===I.FLOAT_MAT3&&(ue=3),K.type===I.FLOAT_MAT4&&(ue=4),z[Y]={type:K.type,location:I.getAttribLocation(N,Y),locationSize:ue}}return z})(r,x)}let A,b;r.attachShader(x,R),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x),this.getUniforms=function(){return A===void 0&&w(this),A},this.getAttributes=function(){return b===void 0&&w(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(x,37297)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ux++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=M,this}var Wx=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Au(e),t.set(e,i)),i}},Au=class{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}};function Xx(n,e,t,i,r,s,a){let o=new eo,l=new wu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,y,v,g,_){let R=g.fog,M=_.geometry,w=m.isMeshStandardMaterial?g.environment:null,A=(m.isMeshStandardMaterial?t:e).get(m.envMap||w),b=A&&A.mapping===tc?A.image.height:null,C=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let P=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,I=P!==void 0?P.length:0,N,z,H,j,K=0;if(M.morphAttributes.position!==void 0&&(K=1),M.morphAttributes.normal!==void 0&&(K=2),M.morphAttributes.color!==void 0&&(K=3),C){let Wn=Ci[C];N=Wn.vertexShader,z=Wn.fragmentShader}else N=m.vertexShader,z=m.fragmentShader,l.update(m),H=l.getVertexShaderID(m),j=l.getFragmentShaderID(m);let Y=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),pe=_.isInstancedMesh===!0,q=_.isBatchedMesh===!0,J=!!m.map,ae=!!m.matcap,ee=!!A,G=!!m.aoMap,S=!!m.lightMap,T=!!m.bumpMap,D=!!m.normalMap,O=!!m.displacementMap,L=!!m.emissiveMap,k=!!m.metalnessMap,E=!!m.roughnessMap,B=m.anisotropy>0,W=m.clearcoat>0,Q=m.dispersion>0,X=m.iridescence>0,ne=m.sheen>0,re=m.transmission>0,ie=B&&!!m.anisotropyMap,de=W&&!!m.clearcoatMap,le=W&&!!m.clearcoatNormalMap,ge=W&&!!m.clearcoatRoughnessMap,Pe=X&&!!m.iridescenceMap,He=X&&!!m.iridescenceThicknessMap,Be=ne&&!!m.sheenColorMap,_e=ne&&!!m.sheenRoughnessMap,Je=!!m.specularMap,at=!!m.specularColorMap,ht=!!m.specularIntensityMap,Se=re&&!!m.transmissionMap,Ue=re&&!!m.thicknessMap,$e=!!m.gradientMap,mn=!!m.alphaMap,pi=m.alphaTest>0,Jt=!!m.alphaHash,Mt=!!m.extensions,un=0;m.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(un=n.toneMapping));let Z={shaderID:C,shaderType:m.type,shaderName:m.name,vertexShader:N,fragmentShader:z,defines:m.defines,customVertexShaderID:H,customFragmentShaderID:j,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:q,batchingColor:q&&_._colorsTexture!==null,instancing:pe,instancingColor:pe&&_.instanceColor!==null,instancingMorph:pe&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ha,alphaToCoverage:!!m.alphaToCoverage,map:J,matcap:ae,envMap:ee,envMapMode:ee&&A.mapping,envMapCubeUVHeight:b,aoMap:G,lightMap:S,bumpMap:T,normalMap:D,displacementMap:d&&O,emissiveMap:L,normalMapObjectSpace:D&&m.normalMapType===1,normalMapTangentSpace:D&&m.normalMapType===0,metalnessMap:k,roughnessMap:E,anisotropy:B,anisotropyMap:ie,clearcoat:W,clearcoatMap:de,clearcoatNormalMap:le,clearcoatRoughnessMap:ge,dispersion:Q,iridescence:X,iridescenceMap:Pe,iridescenceThicknessMap:He,sheen:ne,sheenColorMap:Be,sheenRoughnessMap:_e,specularMap:Je,specularColorMap:at,specularIntensityMap:ht,transmission:re,transmissionMap:Se,thicknessMap:Ue,gradientMap:$e,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:mn,alphaTest:pi,alphaHash:Jt,combine:m.combine,mapUv:J&&x(m.map.channel),aoMapUv:G&&x(m.aoMap.channel),lightMapUv:S&&x(m.lightMap.channel),bumpMapUv:T&&x(m.bumpMap.channel),normalMapUv:D&&x(m.normalMap.channel),displacementMapUv:O&&x(m.displacementMap.channel),emissiveMapUv:L&&x(m.emissiveMap.channel),metalnessMapUv:k&&x(m.metalnessMap.channel),roughnessMapUv:E&&x(m.roughnessMap.channel),anisotropyMapUv:ie&&x(m.anisotropyMap.channel),clearcoatMapUv:de&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&x(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(m.sheenRoughnessMap.channel),specularMapUv:Je&&x(m.specularMap.channel),specularColorMapUv:at&&x(m.specularColorMap.channel),specularIntensityMapUv:ht&&x(m.specularIntensityMap.channel),transmissionMapUv:Se&&x(m.transmissionMap.channel),thicknessMapUv:Ue&&x(m.thicknessMap.channel),alphaMapUv:mn&&x(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(D||B),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!M.attributes.uv&&(J||mn),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ue,skinning:_.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:un,decodeVideoTexture:J&&m.map.isVideoTexture===!0&&ot.getTransfer(m.map.colorSpace)===gt,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&ot.getTransfer(m.emissiveMap.colorSpace)===gt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Mt&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&m.extensions.multiDraw===!0||q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Z.vertexUv1s=c.has(1),Z.vertexUv2s=c.has(2),Z.vertexUv3s=c.has(3),c.clear(),Z},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)y.push(v),y.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,g){v.push(g.precision),v.push(g.outputColorSpace),v.push(g.envMapMode),v.push(g.envMapCubeUVHeight),v.push(g.mapUv),v.push(g.alphaMapUv),v.push(g.lightMapUv),v.push(g.aoMapUv),v.push(g.bumpMapUv),v.push(g.normalMapUv),v.push(g.displacementMapUv),v.push(g.emissiveMapUv),v.push(g.metalnessMapUv),v.push(g.roughnessMapUv),v.push(g.anisotropyMapUv),v.push(g.clearcoatMapUv),v.push(g.clearcoatNormalMapUv),v.push(g.clearcoatRoughnessMapUv),v.push(g.iridescenceMapUv),v.push(g.iridescenceThicknessMapUv),v.push(g.sheenColorMapUv),v.push(g.sheenRoughnessMapUv),v.push(g.specularMapUv),v.push(g.specularColorMapUv),v.push(g.specularIntensityMapUv),v.push(g.transmissionMapUv),v.push(g.thicknessMapUv),v.push(g.combine),v.push(g.fogExp2),v.push(g.sizeAttenuation),v.push(g.morphTargetsCount),v.push(g.morphAttributeCount),v.push(g.numDirLights),v.push(g.numPointLights),v.push(g.numSpotLights),v.push(g.numSpotLightMaps),v.push(g.numHemiLights),v.push(g.numRectAreaLights),v.push(g.numDirLightShadows),v.push(g.numPointLightShadows),v.push(g.numSpotLightShadows),v.push(g.numSpotLightShadowsWithMaps),v.push(g.numLightProbes),v.push(g.shadowMapType),v.push(g.toneMapping),v.push(g.numClippingPlanes),v.push(g.numClipIntersection),v.push(g.depthPacking)})(y,m),(function(v,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),v.push(o.mask)})(y,m),y.push(n.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=f[m.type],v;if(y){let g=Ci[y];v=Ig.clone(g.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,y){let v;for(let g=0,_=h.length;g<_;g++){let R=h[g];if(R.cacheKey===y){v=R,++v.usedTimes;break}}return v===void 0&&(v=new Gx(n,y,m,s),h.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function jx(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function k0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function H0(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},n[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||qx),i.length>1&&i.sort(o||k0),r.length>1&&r.sort(o||k0)}}}function Yx(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new H0,n.set(e,[r])):t>=i.length?(r=new H0,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Me};break;case"SpotLight":t={position:new U,direction:new U,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new U,halfWidth:new U,halfHeight:new U}}return n[e.id]=t,t}}}var Kx=0;function Jx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $x(n){let e=new Zx,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new U);let r=new U,s=new ze,a=new ze;return{setup:function(o){let l=0,c=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,d=0,p=0,f=0,x=0,m=0,y=0,v=0,g=0,_=0,R=0;o.sort(Jx);for(let w=0,A=o.length;w<A;w++){let b=o[w],C=b.color,P=b.intensity,I=b.distance,N=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)l+=C.r*P,c+=C.g*P,h+=C.b*P;else if(b.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(b.sh.coefficients[z],P);R++}else if(b.isDirectionalLight){let z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let H=b.shadow,j=t.get(b);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.directionalShadow[u]=j,i.directionalShadowMap[u]=N,i.directionalShadowMatrix[u]=b.shadow.matrix,m++}i.directional[u]=z,u++}else if(b.isSpotLight){let z=e.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(C).multiplyScalar(P),z.distance=I,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,i.spot[p]=z;let H=b.shadow;if(b.map&&(i.spotLightMap[g]=b.map,g++,H.updateMatrices(b),b.castShadow&&_++),i.spotLightMatrix[p]=H.matrix,b.castShadow){let j=t.get(b);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=N,v++}p++}else if(b.isRectAreaLight){let z=e.get(b);z.color.copy(C).multiplyScalar(P),z.halfWidth.set(.5*b.width,0,0),z.halfHeight.set(0,.5*b.height,0),i.rectArea[f]=z,f++}else if(b.isPointLight){let z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){let H=b.shadow,j=t.get(b);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=N,i.pointShadowMatrix[d]=b.shadow.matrix,y++}i.point[d]=z,d++}else if(b.isHemisphereLight){let z=e.get(b);z.skyColor.copy(b.color).multiplyScalar(P),z.groundColor.copy(b.groundColor).multiplyScalar(P),i.hemi[x]=z,x++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===x&&M.numDirectionalShadows===m&&M.numPointShadows===y&&M.numSpotShadows===v&&M.numSpotMaps===g&&M.numLightProbes===R||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=x,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+g-_,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=R,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=x,M.numDirectionalShadows=m,M.numPointShadows=y,M.numSpotShadows=v,M.numSpotMaps=g,M.numLightProbes=R,i.version=Kx++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let x=0,m=o.length;x<m;x++){let y=o[x];if(y.isDirectionalLight){let v=i.directional[c];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),c++}else if(y.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),u++}else if(y.isRectAreaLight){let v=i.rectArea[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),a.identity(),s.copy(y.matrixWorld),s.premultiply(f),a.extractRotation(s),v.halfWidth.set(.5*y.width,0,0),v.halfHeight.set(0,.5*y.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(y.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),h++}else if(y.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(f),p++}}},state:i}}function V0(n){let e=new $x(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function Qx(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new V0(n),e.set(t,[s])):i>=r.length?(s=new V0(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}var Ru=class extends is{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cu=class extends is{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ev(n,e,t){let i=new sa,r=new he,s=new he,a=new xt,o=new Ru({depthPacking:3201}),l=new Cu,c={},h=t.maxTextureSize,u={[ld]:1,[ec]:0,[Zn]:2},d=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new dt;f.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;function v(M,w){let A=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new nr(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(w,null,A,d,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(w,null,A,p,x,null)}function g(M,w,A,b){let C=null,P=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)C=P;else if(C=A.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let I=C.uuid,N=w.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let H=z[N];H===void 0&&(H=C.clone(),z[N]=H,w.addEventListener("dispose",R)),C=H}return C.visible=w.visible,C.wireframe=w.wireframe,C.side=b===3?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:u[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,A.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(n.properties.get(C).light=A),C}function _(M,w,A,b,C){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let I=e.update(M),N=M.material;if(Array.isArray(N)){let z=I.groups;for(let H=0,j=z.length;H<j;H++){let K=z[H],Y=N[K.materialIndex];if(Y&&Y.visible){let ue=g(M,Y,b,C);M.onBeforeShadow(n,M,w,A,I,ue,K),n.renderBufferDirect(A,null,I,ue,M,K),M.onAfterShadow(n,M,w,A,I,ue,K)}}}else if(N.visible){let z=g(M,N,b,C);M.onBeforeShadow(n,M,w,A,I,z,null),n.renderBufferDirect(A,null,I,z,M,null),M.onAfterShadow(n,M,w,A,I,z,null)}}let P=M.children;for(let I=0,N=P.length;I<N;I++)_(P[I],w,A,b,C)}function R(M){M.target.removeEventListener("dispose",R);for(let w in c){let A=c[w],b=M.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}this.render=function(M,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(0),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=y!==3&&this.type===3,z=y===3&&this.type!==3;for(let H=0,j=M.length;H<j;H++){let K=M[H],Y=K.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ue=Y.getFrameExtents();if(r.multiply(ue),s.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ue.x),r.x=s.x*ue.x,Y.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ue.y),r.y=s.y*ue.y,Y.mapSize.y=s.y)),Y.map===null||N===!0||z===!0){let q=this.type!==3?{minFilter:_i,magFilter:_i}:{};Y.map!==null&&Y.map.dispose(),Y.map=new nr(r.x,r.y,q),Y.map.texture.name=K.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let pe=Y.getViewportCount();for(let q=0;q<pe;q++){let J=Y.getViewport(q);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),I.viewport(a),Y.updateMatrices(K,q),i=Y.getFrustum(),_(w,A,Y.camera,K,this.type)}Y.isPointLightShadow!==!0&&this.type===3&&v(Y,A),Y.needsUpdate=!1}y=this.type,m.needsUpdate=!1,n.setRenderTarget(b,C,P)}}var tv={[tg]:1,[ig]:6,[sg]:7,[rg]:5,[ng]:0,[og]:2,[lg]:4,[ag]:3};function nv(n,e){let t=new function(){let E=!1,B=new xt,W=null,Q=new xt(0,0,0,0);return{setMask:function(X){W===X||E||(n.colorMask(X,X,X,X),W=X)},setLocked:function(X){E=X},setClear:function(X,ne,re,ie,de){de===!0&&(X*=ie,ne*=ie,re*=ie),B.set(X,ne,re,ie),Q.equals(B)===!1&&(n.clearColor(X,ne,re,ie),Q.copy(B))},reset:function(){E=!1,W=null,Q.set(-1,0,0,0)}}},i=new function(){let E=!1,B=!1,W=null,Q=null,X=null;return{setReversed:function(ne){if(B!==ne){let re=e.get("EXT_clip_control");B?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let ie=X;X=null,this.setClear(ie)}B=ne},getReversed:function(){return B},setTest:function(ne){ne?ee(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(ne){W===ne||E||(n.depthMask(ne),W=ne)},setFunc:function(ne){if(B&&(ne=tv[ne]),Q!==ne){switch(ne){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}Q=ne}},setLocked:function(ne){E=ne},setClear:function(ne){X!==ne&&(B&&(ne=1-ne),n.clearDepth(ne),X=ne)},reset:function(){E=!1,W=null,Q=null,X=null,B=!1}}},r=new function(){let E=!1,B=null,W=null,Q=null,X=null,ne=null,re=null,ie=null,de=null;return{setTest:function(le){E||(le?ee(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(le){B===le||E||(n.stencilMask(le),B=le)},setFunc:function(le,ge,Pe){W===le&&Q===ge&&X===Pe||(n.stencilFunc(le,ge,Pe),W=le,Q=ge,X=Pe)},setOp:function(le,ge,Pe){ne===le&&re===ge&&ie===Pe||(n.stencilOp(le,ge,Pe),ne=le,re=ge,ie=Pe)},setLocked:function(le){E=le},setClear:function(le){de!==le&&(n.clearStencil(le),de=le)},reset:function(){E=!1,B=null,W=null,Q=null,X=null,ne=null,re=null,ie=null,de=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,x=null,m=null,y=null,v=null,g=null,_=new Me(0,0,0),R=0,M=!1,w=null,A=null,b=null,C=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,z=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=z>=2);let j=null,K={},Y=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),pe=new xt().fromArray(Y),q=new xt().fromArray(ue);function J(E,B,W,Q){let X=new Uint8Array(4),ne=n.createTexture();n.bindTexture(E,ne),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<W;re++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,X):n.texImage2D(B+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,X);return ne}let ae={};function ee(E){o[E]!==!0&&(n.enable(E),o[E]=!0)}function G(E){o[E]!==!1&&(n.disable(E),o[E]=!1)}ae[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ee(n.DEPTH_TEST),i.setFunc(3),O(!1),L(1),ee(n.CULL_FACE),D(0);let S={[Qr]:n.FUNC_ADD,[k1]:n.FUNC_SUBTRACT,[H1]:n.FUNC_REVERSE_SUBTRACT};S[103]=n.MIN,S[104]=n.MAX;let T={[V1]:n.ZERO,[G1]:n.ONE,[W1]:n.SRC_COLOR,[Bh]:n.SRC_ALPHA,[K1]:n.SRC_ALPHA_SATURATE,[Y1]:n.DST_COLOR,[j1]:n.DST_ALPHA,[X1]:n.ONE_MINUS_SRC_COLOR,[kh]:n.ONE_MINUS_SRC_ALPHA,[Z1]:n.ONE_MINUS_DST_COLOR,[q1]:n.ONE_MINUS_DST_ALPHA,[J1]:n.CONSTANT_COLOR,[$1]:n.ONE_MINUS_CONSTANT_COLOR,[Q1]:n.CONSTANT_ALPHA,[eg]:n.ONE_MINUS_CONSTANT_ALPHA};function D(E,B,W,Q,X,ne,re,ie,de,le){if(E!==0){if(d===!1&&(ee(n.BLEND),d=!0),E===5)X=X||B,ne=ne||W,re=re||Q,B===f&&X===y||(n.blendEquationSeparate(S[B],S[X]),f=B,y=X),W===x&&Q===m&&ne===v&&re===g||(n.blendFuncSeparate(T[W],T[Q],T[ne],T[re]),x=W,m=Q,v=ne,g=re),ie.equals(_)!==!1&&de===R||(n.blendColor(ie.r,ie.g,ie.b,de),_.copy(ie),R=de),p=E,M=!1;else if(E!==p||le!==M){if(f===Qr&&y===Qr||(n.blendEquation(n.FUNC_ADD),f=Qr,y=Qr),le)switch(E){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}x=null,m=null,v=null,g=null,_.set(0,0,0),R=0,p=E,M=le}}else d===!0&&(G(n.BLEND),d=!1)}function O(E){w!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),w=E)}function L(E){E!==0?(ee(n.CULL_FACE),E!==A&&(E===1?n.cullFace(n.BACK):E===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),A=E}function k(E,B,W){E?(ee(n.POLYGON_OFFSET_FILL),C===B&&P===W||(n.polygonOffset(B,W),C=B,P=W)):G(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ee,disable:G,bindFramebuffer:function(E,B){return l[E]!==B&&(n.bindFramebuffer(E,B),l[E]=B,E===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=B),E===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=B),!0)},drawBuffers:function(E,B){let W=h,Q=!1;if(E){W=c.get(B),W===void 0&&(W=[],c.set(B,W));let X=E.textures;if(W.length!==X.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,re=X.length;ne<re;ne++)W[ne]=n.COLOR_ATTACHMENT0+ne;W.length=X.length,Q=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Q=!0);Q&&n.drawBuffers(W)},useProgram:function(E){return u!==E&&(n.useProgram(E),u=E,!0)},setBlending:D,setMaterial:function(E,B){E.side===2?G(n.CULL_FACE):ee(n.CULL_FACE);let W=E.side===1;B&&(W=!W),O(W),E.blending===1&&E.transparent===!1?D(0):D(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),i.setFunc(E.depthFunc),i.setTest(E.depthTest),i.setMask(E.depthWrite),t.setMask(E.colorWrite);let Q=E.stencilWrite;r.setTest(Q),Q&&(r.setMask(E.stencilWriteMask),r.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),r.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),k(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:O,setCullFace:L,setLineWidth:function(E){E!==b&&(N&&n.lineWidth(E),b=E)},setPolygonOffset:k,setScissorTest:function(E){E?ee(n.SCISSOR_TEST):G(n.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=n.TEXTURE0+I-1),j!==E&&(n.activeTexture(E),j=E)},bindTexture:function(E,B,W){W===void 0&&(W=j===null?n.TEXTURE0+I-1:j);let Q=K[W];Q===void 0&&(Q={type:void 0,texture:void 0},K[W]=Q),Q.type===E&&Q.texture===B||(j!==W&&(n.activeTexture(W),j=W),n.bindTexture(E,B||ae[E]),Q.type=E,Q.texture=B)},unbindTexture:function(){let E=K[j];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,B){let W=a.get(B);W===void 0&&(W=new WeakMap,a.set(B,W));let Q=W.get(E);Q===void 0&&(Q=n.getUniformBlockIndex(B,E.name),W.set(E,Q))},uniformBlockBinding:function(E,B){let W=a.get(B).get(E);s.get(B)!==W&&(n.uniformBlockBinding(B,W,E.__bindingPointIndex),s.set(B,W))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){pe.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),pe.copy(E))},viewport:function(E){q.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),q.copy(E))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},j=null,K={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,x=null,m=null,y=null,v=null,g=null,_=new Me(0,0,0),R=0,M=!1,w=null,A=null,b=null,C=null,P=null,pe.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function G0(n,e,t,i){let r=(function(s){switch(s){case Cr:case af:return{byteLength:1,components:1};case Ja:case of:case go:return{byteLength:2,components:1};case hd:case ud:return{byteLength:2,components:4};case ns:case cd:case Pi:return{byteLength:4,components:1};case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case cf:case uf:return n*e;case df:return n*e*2;case dd:case pd:return n*e/r.components*r.byteLength;case pf:case fd:return n*e*2/r.components*r.byteLength;case hf:return n*e*3/r.components*r.byteLength;case Ii:case md:return n*e*4/r.components*r.byteLength;case wl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wh:case jh:return Math.max(n,16)*Math.max(e,8)/4;case Gh:case Xh:return Math.max(n,8)*Math.max(e,8)/2;case qh:case Yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zh:case Kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $h:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pl:case hu:case uu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ff:case du:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pu:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iv(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,T){return p?new OffscreenCanvas(S,T):Dl("canvas")}function x(S,T,D){let O=1,L=G(S);if((L.width>D||L.height>D)&&(O=D/Math.max(L.width,L.height)),O<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let k=Math.floor(O*L.width),E=Math.floor(O*L.height);u===void 0&&(u=f(k,E));let B=T?f(k,E):u;return B.width=k,B.height=E,B.getContext("2d").drawImage(S,0,0,k,E),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+k+"x"+E+")."),B}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),S}return S}function m(S){return S.generateMipmaps}function y(S){n.generateMipmap(S)}function v(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(S,T,D,O,L=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let k=T;if(T===n.RED&&(D===n.FLOAT&&(k=n.R32F),D===n.HALF_FLOAT&&(k=n.R16F),D===n.UNSIGNED_BYTE&&(k=n.R8)),T===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(k=n.R8UI),D===n.UNSIGNED_SHORT&&(k=n.R16UI),D===n.UNSIGNED_INT&&(k=n.R32UI),D===n.BYTE&&(k=n.R8I),D===n.SHORT&&(k=n.R16I),D===n.INT&&(k=n.R32I)),T===n.RG&&(D===n.FLOAT&&(k=n.RG32F),D===n.HALF_FLOAT&&(k=n.RG16F),D===n.UNSIGNED_BYTE&&(k=n.RG8)),T===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(k=n.RG8UI),D===n.UNSIGNED_SHORT&&(k=n.RG16UI),D===n.UNSIGNED_INT&&(k=n.RG32UI),D===n.BYTE&&(k=n.RG8I),D===n.SHORT&&(k=n.RG16I),D===n.INT&&(k=n.RG32I)),T===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(k=n.RGB8UI),D===n.UNSIGNED_SHORT&&(k=n.RGB16UI),D===n.UNSIGNED_INT&&(k=n.RGB32UI),D===n.BYTE&&(k=n.RGB8I),D===n.SHORT&&(k=n.RGB16I),D===n.INT&&(k=n.RGB32I)),T===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),D===n.UNSIGNED_INT&&(k=n.RGBA32UI),D===n.BYTE&&(k=n.RGBA8I),D===n.SHORT&&(k=n.RGBA16I),D===n.INT&&(k=n.RGBA32I)),T===n.RGB&&D===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),T===n.RGBA){let E=L?nc:ot.getTransfer(O);D===n.FLOAT&&(k=n.RGBA32F),D===n.HALF_FLOAT&&(k=n.RGBA16F),D===n.UNSIGNED_BYTE&&(k=E===gt?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return k!==n.R16F&&k!==n.R32F&&k!==n.RG16F&&k!==n.RG32F&&k!==n.RGBA16F&&k!==n.RGBA32F||e.get("EXT_color_buffer_float"),k}function _(S,T){let D;return S?T===null||T===ns||T===ta?D=n.DEPTH24_STENCIL8:T===Pi?D=n.DEPTH32F_STENCIL8:T===Ja&&(D=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ns||T===ta?D=n.DEPTH_COMPONENT24:T===Pi?D=n.DEPTH_COMPONENT32F:T===Ja&&(D=n.DEPTH_COMPONENT16),D}function R(S,T){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==_i&&S.minFilter!==ni?Math.log2(Math.max(T.width,T.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?T.mipmaps.length:1}function M(S){let T=S.target;T.removeEventListener("dispose",M),(function(D){let O=i.get(D);if(O.__webglInit===void 0)return;let L=D.source,k=d.get(L);if(k){let E=k[O.__cacheKey];E.usedTimes--,E.usedTimes===0&&A(D),Object.keys(k).length===0&&d.delete(L)}i.remove(D)})(T),T.isVideoTexture&&h.delete(T)}function w(S){let T=S.target;T.removeEventListener("dispose",w),(function(D){let O=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(O.__webglFramebuffer[k]))for(let E=0;E<O.__webglFramebuffer[k].length;E++)n.deleteFramebuffer(O.__webglFramebuffer[k][E]);else n.deleteFramebuffer(O.__webglFramebuffer[k]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[k])}else{if(Array.isArray(O.__webglFramebuffer))for(let k=0;k<O.__webglFramebuffer.length;k++)n.deleteFramebuffer(O.__webglFramebuffer[k]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let k=0;k<O.__webglColorRenderbuffer.length;k++)O.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[k]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let L=D.textures;for(let k=0,E=L.length;k<E;k++){let B=i.get(L[k]);B.__webglTexture&&(n.deleteTexture(B.__webglTexture),a.memory.textures--),i.remove(L[k])}i.remove(D)})(T)}function A(S){let T=i.get(S);n.deleteTexture(T.__webglTexture);let D=S.source;delete d.get(D)[T.__cacheKey],a.memory.textures--}let b=0;function C(S,T){let D=i.get(S);if(S.isVideoTexture&&(function(O){let L=a.render.frame;h.get(O)!==L&&(h.set(O,L),O.update())})(S),S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){let O=S.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(O.complete!==!1)return void j(D,S,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+T)}let P={[ii]:n.REPEAT,[Za]:n.CLAMP_TO_EDGE,[Ka]:n.MIRRORED_REPEAT},I={[_i]:n.NEAREST,[cg]:n.NEAREST_MIPMAP_NEAREST,[Jo]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[sh]:n.LINEAR_MIPMAP_NEAREST,[Ys]:n.LINEAR_MIPMAP_LINEAR},N={[hg]:n.NEVER,[xg]:n.ALWAYS,[ug]:n.LESS,[pg]:n.LEQUAL,[dg]:n.EQUAL,[gg]:n.GEQUAL,[fg]:n.GREATER,[mg]:n.NOTEQUAL};function z(S,T){if(T.type!==Pi||e.has("OES_texture_float_linear")!==!1||T.magFilter!==ni&&T.magFilter!==sh&&T.magFilter!==Jo&&T.magFilter!==Ys&&T.minFilter!==ni&&T.minFilter!==sh&&T.minFilter!==Jo&&T.minFilter!==Ys||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,P[T.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,P[T.wrapT]),S!==n.TEXTURE_3D&&S!==n.TEXTURE_2D_ARRAY||n.texParameteri(S,n.TEXTURE_WRAP_R,P[T.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,I[T.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,I[T.minFilter]),T.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,N[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_i||T.minFilter!==Jo&&T.minFilter!==Ys||T.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function H(S,T){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,T.addEventListener("dispose",M));let O=T.source,L=d.get(O);L===void 0&&(L={},d.set(O,L));let k=(function(E){let B=[];return B.push(E.wrapS),B.push(E.wrapT),B.push(E.wrapR||0),B.push(E.magFilter),B.push(E.minFilter),B.push(E.anisotropy),B.push(E.internalFormat),B.push(E.format),B.push(E.type),B.push(E.generateMipmaps),B.push(E.premultiplyAlpha),B.push(E.flipY),B.push(E.unpackAlignment),B.push(E.colorSpace),B.join()})(T);if(k!==S.__cacheKey){L[k]===void 0&&(L[k]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,D=!0),L[k].usedTimes++;let E=L[S.__cacheKey];E!==void 0&&(L[S.__cacheKey].usedTimes--,E.usedTimes===0&&A(T)),S.__cacheKey=k,S.__webglTexture=L[k].texture}return D}function j(S,T,D){let O=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(O=n.TEXTURE_3D);let L=H(S,T),k=T.source;t.bindTexture(O,S.__webglTexture,n.TEXTURE0+D);let E=i.get(k);if(k.version!==E.__version||L===!0){t.activeTexture(n.TEXTURE0+D);let B=ot.getPrimaries(ot.workingColorSpace),W=T.colorSpace===js?null:ot.getPrimaries(T.colorSpace),Q=T.colorSpace===js||B===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let X=x(T.image,!1,r.maxTextureSize);X=ee(T,X);let ne=s.convert(T.format,T.colorSpace),re=s.convert(T.type),ie,de=g(T.internalFormat,ne,re,T.colorSpace,T.isVideoTexture);z(O,T);let le=T.mipmaps,ge=T.isVideoTexture!==!0,Pe=E.__version===void 0||L===!0,He=k.dataReady,Be=R(T,X);if(T.isDepthTexture)de=_(T.format===na,T.type),Pe&&(ge?t.texStorage2D(n.TEXTURE_2D,1,de,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,de,X.width,X.height,0,ne,re,null));else if(T.isDataTexture)if(le.length>0){ge&&Pe&&t.texStorage2D(n.TEXTURE_2D,Be,de,le[0].width,le[0].height);for(let _e=0,Je=le.length;_e<Je;_e++)ie=le[_e],ge?He&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ie.width,ie.height,ne,re,ie.data):t.texImage2D(n.TEXTURE_2D,_e,de,ie.width,ie.height,0,ne,re,ie.data);T.generateMipmaps=!1}else ge?(Pe&&t.texStorage2D(n.TEXTURE_2D,Be,de,X.width,X.height),He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,X.width,X.height,ne,re,X.data)):t.texImage2D(n.TEXTURE_2D,0,de,X.width,X.height,0,ne,re,X.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,de,le[0].width,le[0].height,X.depth);for(let _e=0,Je=le.length;_e<Je;_e++)if(ie=le[_e],T.format!==Ii)if(ne!==null)if(ge){if(He)if(T.layerUpdates.size>0){let at=G0(ie.width,ie.height,T.format,T.type);for(let ht of T.layerUpdates){let Se=ie.data.subarray(ht*at/ie.data.BYTES_PER_ELEMENT,(ht+1)*at/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,ht,ie.width,ie.height,1,ne,Se)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ie.width,ie.height,X.depth,ne,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,de,ie.width,ie.height,X.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?He&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ie.width,ie.height,X.depth,ne,re,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,de,ie.width,ie.height,X.depth,0,ne,re,ie.data)}else{ge&&Pe&&t.texStorage2D(n.TEXTURE_2D,Be,de,le[0].width,le[0].height);for(let _e=0,Je=le.length;_e<Je;_e++)ie=le[_e],T.format!==Ii?ne!==null?ge?He&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,ie.width,ie.height,ne,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,de,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?He&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ie.width,ie.height,ne,re,ie.data):t.texImage2D(n.TEXTURE_2D,_e,de,ie.width,ie.height,0,ne,re,ie.data)}else if(T.isDataArrayTexture)if(ge){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,de,X.width,X.height,X.depth),He)if(T.layerUpdates.size>0){let _e=G0(X.width,X.height,T.format,T.type);for(let Je of T.layerUpdates){let at=X.data.subarray(Je*_e/X.data.BYTES_PER_ELEMENT,(Je+1)*_e/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,X.width,X.height,1,ne,re,at)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ne,re,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,de,X.width,X.height,X.depth,0,ne,re,X.data);else if(T.isData3DTexture)ge?(Pe&&t.texStorage3D(n.TEXTURE_3D,Be,de,X.width,X.height,X.depth),He&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ne,re,X.data)):t.texImage3D(n.TEXTURE_3D,0,de,X.width,X.height,X.depth,0,ne,re,X.data);else if(T.isFramebufferTexture){if(Pe)if(ge)t.texStorage2D(n.TEXTURE_2D,Be,de,X.width,X.height);else{let _e=X.width,Je=X.height;for(let at=0;at<Be;at++)t.texImage2D(n.TEXTURE_2D,at,de,_e,Je,0,ne,re,null),_e>>=1,Je>>=1}}else if(le.length>0){if(ge&&Pe){let _e=G(le[0]);t.texStorage2D(n.TEXTURE_2D,Be,de,_e.width,_e.height)}for(let _e=0,Je=le.length;_e<Je;_e++)ie=le[_e],ge?He&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ne,re,ie):t.texImage2D(n.TEXTURE_2D,_e,de,ne,re,ie);T.generateMipmaps=!1}else if(ge){if(Pe){let _e=G(X);t.texStorage2D(n.TEXTURE_2D,Be,de,_e.width,_e.height)}He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,re,X)}else t.texImage2D(n.TEXTURE_2D,0,de,ne,re,X);m(T)&&y(O),E.__version=k.version,T.onUpdate&&T.onUpdate(T)}S.__version=T.version}function K(S,T,D,O,L,k){let E=s.convert(D.format,D.colorSpace),B=s.convert(D.type),W=g(D.internalFormat,E,B,D.colorSpace),Q=i.get(T),X=i.get(D);if(X.__renderTarget=T,!Q.__hasExternalTextures){let ne=Math.max(1,T.width>>k),re=Math.max(1,T.height>>k);L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?t.texImage3D(L,k,W,ne,re,T.depth,0,E,B,null):t.texImage2D(L,k,W,ne,re,0,E,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),ae(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,L,X.__webglTexture,0,J(T)):(L===n.TEXTURE_2D||L>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,L,X.__webglTexture,k),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(S,T,D){if(n.bindRenderbuffer(n.RENDERBUFFER,S),T.depthBuffer){let O=T.depthTexture,L=O&&O.isDepthTexture?O.type:null,k=_(T.stencilBuffer,L),E=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=J(T);ae(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B,k,T.width,T.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,B,k,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,k,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,E,n.RENDERBUFFER,S)}else{let O=T.textures;for(let L=0;L<O.length;L++){let k=O[L],E=s.convert(k.format,k.colorSpace),B=s.convert(k.type),W=g(k.internalFormat,E,B,k.colorSpace),Q=J(T);D&&ae(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,W,T.width,T.height):ae(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,W,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,W,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(S){let T=i.get(S),D=S.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==S.depthTexture){let O=S.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),O){let L=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,O.removeEventListener("dispose",L)};O.addEventListener("dispose",L),T.__depthDisposeCallback=L}T.__boundDepthTexture=O}if(S.depthTexture&&!T.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");(function(O,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,O),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=i.get(L.depthTexture);k.__renderTarget=L,k.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),C(L.depthTexture,0);let E=k.__webglTexture,B=J(L);if(L.depthTexture.format===$a)ae(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,E,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,E,0);else{if(L.depthTexture.format!==na)throw new Error("Unknown depthTexture format");ae(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,E,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,E,0)}})(T.__webglFramebuffer,S)}else if(D){T.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[O]),T.__webglDepthbuffer[O]===void 0)T.__webglDepthbuffer[O]=n.createRenderbuffer(),Y(T.__webglDepthbuffer[O],S,!1);else{let L=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=T.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,k)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Y(T.__webglDepthbuffer,S,!1);else{let O=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,O,n.RENDERBUFFER,L)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let pe=[],q=[];function J(S){return Math.min(r.maxSamples,S.samples)}function ae(S){let T=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ee(S,T){let D=S.colorSpace,O=S.format,L=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==ha&&D!==js&&(ot.getTransfer(D)===gt?O===Ii&&L===Cr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),T}function G(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=b;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),b+=1,S},this.resetTextureUnits=function(){b=0},this.setTexture2D=C,this.setTexture2DArray=function(S,T){let D=i.get(S);S.version>0&&D.__version!==S.version?j(D,S,T):t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+T)},this.setTexture3D=function(S,T){let D=i.get(S);S.version>0&&D.__version!==S.version?j(D,S,T):t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+T)},this.setTextureCube=function(S,T){let D=i.get(S);S.version>0&&D.__version!==S.version?(function(O,L,k){if(L.image.length!==6)return;let E=H(O,L),B=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+k);let W=i.get(B);if(B.version!==W.__version||E===!0){t.activeTexture(n.TEXTURE0+k);let Q=ot.getPrimaries(ot.workingColorSpace),X=L.colorSpace===js?null:ot.getPrimaries(L.colorSpace),ne=L.colorSpace===js||Q===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let re=L.isCompressedTexture||L.image[0].isCompressedTexture,ie=L.image[0]&&L.image[0].isDataTexture,de=[];for(let Se=0;Se<6;Se++)de[Se]=re||ie?ie?L.image[Se].image:L.image[Se]:x(L.image[Se],!0,r.maxCubemapSize),de[Se]=ee(L,de[Se]);let le=de[0],ge=s.convert(L.format,L.colorSpace),Pe=s.convert(L.type),He=g(L.internalFormat,ge,Pe,L.colorSpace),Be=L.isVideoTexture!==!0,_e=W.__version===void 0||E===!0,Je=B.dataReady,at,ht=R(L,le);if(z(n.TEXTURE_CUBE_MAP,L),re){Be&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,He,le.width,le.height);for(let Se=0;Se<6;Se++){at=de[Se].mipmaps;for(let Ue=0;Ue<at.length;Ue++){let $e=at[Ue];L.format!==Ii?ge!==null?Be?Je&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,0,0,$e.width,$e.height,ge,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,He,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,0,0,$e.width,$e.height,ge,Pe,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,He,$e.width,$e.height,0,ge,Pe,$e.data)}}}else{if(at=L.mipmaps,Be&&_e){at.length>0&&ht++;let Se=G(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,He,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(ie){Be?Je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,de[Se].width,de[Se].height,ge,Pe,de[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,He,de[Se].width,de[Se].height,0,ge,Pe,de[Se].data);for(let Ue=0;Ue<at.length;Ue++){let $e=at[Ue].image[Se].image;Be?Je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,0,0,$e.width,$e.height,ge,Pe,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,He,$e.width,$e.height,0,ge,Pe,$e.data)}}else{Be?Je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ge,Pe,de[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,He,ge,Pe,de[Se]);for(let Ue=0;Ue<at.length;Ue++){let $e=at[Ue];Be?Je&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,0,0,ge,Pe,$e.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,He,ge,Pe,$e.image[Se])}}}m(L)&&y(n.TEXTURE_CUBE_MAP),W.__version=B.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version})(D,S,T):t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+T)},this.rebindTextures=function(S,T,D){let O=i.get(S);T!==void 0&&K(O.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&ue(S)},this.setupRenderTarget=function(S){let T=S.texture,D=i.get(S),O=i.get(T);S.addEventListener("dispose",w);let L=S.textures,k=S.isWebGLCubeRenderTarget===!0,E=L.length>1;if(E||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=T.version,a.memory.textures++),k){D.__webglFramebuffer=[];for(let B=0;B<6;B++)if(T.mipmaps&&T.mipmaps.length>0){D.__webglFramebuffer[B]=[];for(let W=0;W<T.mipmaps.length;W++)D.__webglFramebuffer[B][W]=n.createFramebuffer()}else D.__webglFramebuffer[B]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){D.__webglFramebuffer=[];for(let B=0;B<T.mipmaps.length;B++)D.__webglFramebuffer[B]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(E)for(let B=0,W=L.length;B<W;B++){let Q=i.get(L[B]);Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture(),a.memory.textures++)}if(S.samples>0&&ae(S)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let B=0;B<L.length;B++){let W=L[B];D.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[B]);let Q=s.convert(W.format,W.colorSpace),X=s.convert(W.type),ne=g(W.internalFormat,Q,X,W.colorSpace,S.isXRRenderTarget===!0),re=J(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ne,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,D.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),Y(D.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),z(n.TEXTURE_CUBE_MAP,T);for(let B=0;B<6;B++)if(T.mipmaps&&T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)K(D.__webglFramebuffer[B][W],S,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,W);else K(D.__webglFramebuffer[B],S,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);m(T)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(E){for(let B=0,W=L.length;B<W;B++){let Q=L[B],X=i.get(Q);t.bindTexture(n.TEXTURE_2D,X.__webglTexture),z(n.TEXTURE_2D,Q),K(D.__webglFramebuffer,S,Q,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,0),m(Q)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(B=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,O.__webglTexture),z(B,T),T.mipmaps&&T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)K(D.__webglFramebuffer[W],S,T,n.COLOR_ATTACHMENT0,B,W);else K(D.__webglFramebuffer,S,T,n.COLOR_ATTACHMENT0,B,0);m(T)&&y(B),t.unbindTexture()}S.depthBuffer&&ue(S)},this.updateRenderTargetMipmap=function(S){let T=S.textures;for(let D=0,O=T.length;D<O;D++){let L=T[D];if(m(L)){let k=v(S),E=i.get(L).__webglTexture;t.bindTexture(k,E),y(k),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(ae(S)===!1){let T=S.textures,D=S.width,O=S.height,L=n.COLOR_BUFFER_BIT,k=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,E=i.get(S),B=T.length>1;if(B)for(let W=0;W<T.length;W++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,E.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let W=0;W<T.length;W++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(L|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(L|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,E.__webglColorRenderbuffer[W]);let Q=i.get(T[W]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,D,O,0,0,D,O,L,n.NEAREST),l===!0&&(pe.length=0,q.length=0,pe.push(n.COLOR_ATTACHMENT0+W),S.depthBuffer&&S.resolveDepthBuffer===!1&&(pe.push(k),q.push(k),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let W=0;W<T.length;W++){t.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,E.__webglColorRenderbuffer[W]);let Q=i.get(T[W]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,Q,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,E.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let T=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ae}function rv(n,e){return{convert:function(t,i=""){let r,s=ot.getTransfer(i);if(t===Cr)return n.UNSIGNED_BYTE;if(t===hd)return n.UNSIGNED_SHORT_4_4_4_4;if(t===ud)return n.UNSIGNED_SHORT_5_5_5_1;if(t===lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===af)return n.BYTE;if(t===of)return n.SHORT;if(t===Ja)return n.UNSIGNED_SHORT;if(t===cd)return n.INT;if(t===ns)return n.UNSIGNED_INT;if(t===Pi)return n.FLOAT;if(t===go)return n.HALF_FLOAT;if(t===cf)return n.ALPHA;if(t===hf)return n.RGB;if(t===Ii)return n.RGBA;if(t===uf)return n.LUMINANCE;if(t===df)return n.LUMINANCE_ALPHA;if(t===$a)return n.DEPTH_COMPONENT;if(t===na)return n.DEPTH_STENCIL;if(t===dd)return n.RED;if(t===pd)return n.RED_INTEGER;if(t===pf)return n.RG;if(t===fd)return n.RG_INTEGER;if(t===md)return n.RGBA_INTEGER;if(t===wl||t===Al||t===Rl||t===Cl)if(s===gt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Rl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Gh||t===Wh||t===Xh||t===jh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===jh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===qh||t===Yh||t===Zh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===qh||t===Yh)return s===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Zh)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Kh||t===Jh||t===$h||t===Qh||t===eu||t===tu||t===nu||t===iu||t===ru||t===su||t===au||t===ou||t===lu||t===cu){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Kh)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Jh)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===$h)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Qh)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===eu)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===tu)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===nu)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===iu)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ru)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===su)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===au)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ou)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===lu)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===cu)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Pl||t===hu||t===uu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Pl)return s===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===ff||t===du||t===pu||t===fu){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(t===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===pu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ta?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var Pu=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),y=this._getHandJoint(c,x);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Nn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ui({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends tr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=new Iu,m=t.getContextAttributes(),y=null,v=null,g=[],_=[],R=new he,M=null,w=new An;w.viewport=new xt;let A=new An;A.viewport=new xt;let b=[w,A],C=new Pu,P=null,I=null;function N(q){let J=_.indexOf(q.inputSource);if(J===-1)return;let ae=g[J];ae!==void 0&&(ae.update(q.inputSource,q.frame,c||a),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",H);for(let q=0;q<g.length;q++){let J=_[q];J!==null&&(_[q]=null,g[q].disconnect(J))}P=null,I=null,x.reset(),e.setRenderTarget(y),p=null,d=null,u=null,r=null,v=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}function H(q){for(let J=0;J<q.removed.length;J++){let ae=q.removed[J],ee=_.indexOf(ae);ee>=0&&(_[ee]=null,g[ee].disconnect(ae))}for(let J=0;J<q.added.length;J++){let ae=q.added[J],ee=_.indexOf(ae);if(ee===-1){for(let S=0;S<g.length;S++){if(S>=_.length){_.push(ae),ee=S;break}if(_[S]===null){_[S]=ae,ee=S;break}}if(ee===-1)break}let G=g[ee];G&&G.connect(ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=g[q];return J===void 0&&(J=new ja,g[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=g[q];return J===void 0&&(J=new ja,g[q]=J),J.getGripSpace()},this.getHand=function(q){let J=g[q];return J===void 0&&(J=new ja,g[q]=J),J.getHandSpace()},this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",z),r.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new nr(p.framebufferWidth,p.framebufferHeight,{format:Ii,type:Cr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,ae=null,ee=null;m.depth&&(ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=m.stencil?na:$a,ae=m.stencil?ta:ns);let G={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(G),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new nr(d.textureWidth,d.textureHeight,{format:Ii,type:Cr,depthTexture:new kl(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};let j=new U,K=new U;function Y(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let J=q.near,ae=q.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),C.near=A.near=w.near=J,C.far=A.far=w.far=ae,P===C.near&&I===C.far||(r.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,I=C.far),w.layers.mask=2|q.layers.mask,A.layers.mask=4|q.layers.mask,C.layers.mask=w.layers.mask|A.layers.mask;let ee=q.parent,G=C.cameras;Y(C,ee);for(let S=0;S<G.length;S++)Y(G[S],ee);G.length===2?(function(S,T,D){j.setFromMatrixPosition(T.matrixWorld),K.setFromMatrixPosition(D.matrixWorld);let O=j.distanceTo(K),L=T.projectionMatrix.elements,k=D.projectionMatrix.elements,E=L[14]/(L[10]-1),B=L[14]/(L[10]+1),W=(L[9]+1)/L[5],Q=(L[9]-1)/L[5],X=(L[8]-1)/L[0],ne=(k[8]+1)/k[0],re=E*X,ie=E*ne,de=O/(-X+ne),le=de*-X;if(T.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(le),S.translateZ(de),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),L[10]===-1)S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let ge=E+de,Pe=B+de,He=re-le,Be=ie+(O-le),_e=W*B/Pe*ge,Je=Q*B/Pe*ge;S.projectionMatrix.makePerspective(He,Be,_e,Je,ge,Pe),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(C,w,A):C.projectionMatrix.copy(w.projectionMatrix),(function(S,T,D){D===null?S.matrix.copy(T.matrixWorld):(S.matrix.copy(D.matrixWorld),S.matrix.invert(),S.matrix.multiply(T.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(T.projectionMatrix),S.projectionMatrixInverse.copy(T.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*Qa*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(q,C,ee)},this.getCamera=function(){return C},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)};let ue=null,pe=new vf;pe.setAnimationLoop((function(q,J){if(h=J.getViewerPose(c||a),f=J,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ee=!1;ae.length!==C.cameras.length&&(C.cameras.length=0,ee=!0);for(let S=0;S<ae.length;S++){let T=ae[S],D=null;if(p!==null)D=p.getViewport(T);else{let L=u.getViewSubImage(d,T);D=L.viewport,S===0&&(e.setRenderTargetTextures(v,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(v))}let O=b[S];O===void 0&&(O=new An,O.layers.enable(S),O.viewport=new xt,b[S]=O),O.matrix.fromArray(T.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(T.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(D.x,D.y,D.width,D.height),S===0&&(C.matrix.copy(O.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ee===!0&&C.cameras.push(O)}let G=r.enabledFeatures;if(G&&G.includes("depth-sensing")){let S=u.getDepthInformation(ae[0]);S&&S.isValid&&S.texture&&x.init(e,S,r.renderState)}}for(let ae=0;ae<g.length;ae++){let ee=_[ae],G=g[ae];ee!==null&&G!==void 0&&G.update(ee,J,c||a)}ue&&ue(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),f=null})),this.setAnimationLoop=function(q){ue=q},this.dispose=function(){}}},Jr=new Li,av=new ze;function ov(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Jr.copy(l),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),r.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Jr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,xf(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function lv(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let x=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let y=f[m];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return f[m]=x,!0}else if(y.equals(x)===!1)return y.copy(x),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let y=m.uniforms,v=0,g=16;for(let R=0,M=y.length;R<M;R++){let w=Array.isArray(y[R])?y[R]:[y[R]];for(let A=0,b=w.length;A<b;A++){let C=w[A],P=Array.isArray(C.value)?C.value:[C.value];for(let I=0,N=P.length;I<N;I++){let z=c(P[I]),H=v%g,j=H%z.boundary,K=H+j;v+=j,K!==0&&g-K<z.storage&&(v+=g-K),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=z.storage}}}let _=v%g;_>0&&(v+=g-_),m.__size=v,m.__cache={}})(u),p=(function(m){let y=(function(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let v=n.createBuffer(),g=m.__size,_=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,g,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let x=e.render.frame;s[u.id]!==x&&((function(m){let y=r[m.id],v=m.uniforms,g=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let _=0,R=v.length;_<R;_++){let M=Array.isArray(v[_])?v[_]:[v[_]];for(let w=0,A=M.length;w<A;w++){let b=M[w];if(l(b,_,w,g)===!0){let C=b.__offset,P=Array.isArray(b.value)?b.value:[b.value],I=0;for(let N=0;N<P.length;N++){let z=P[N],H=c(z);typeof z=="number"||typeof z=="boolean"?(b.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,C+I,b.__data)):z.isMatrix3?(b.__data[0]=z.elements[0],b.__data[1]=z.elements[1],b.__data[2]=z.elements[2],b.__data[3]=0,b.__data[4]=z.elements[3],b.__data[5]=z.elements[4],b.__data[6]=z.elements[5],b.__data[7]=0,b.__data[8]=z.elements[6],b.__data[9]=z.elements[7],b.__data[10]=z.elements[8],b.__data[11]=0):(z.toArray(b.__data,I),I+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),s[u.id]=x)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);a=[],r={},s={}}}}var Hl=class{constructor(e={}){let{canvas:t=vg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),x=new Int32Array(4),m=null,y=null,v=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this.toneMapping=0,this.toneMappingExposure=1;let _=this,R=!1,M=0,w=0,A=null,b=-1,C=null,P=new xt,I=new xt,N=null,z=new Me(0),H=0,j=t.width,K=t.height,Y=1,ue=null,pe=null,q=new xt(0,0,j,K),J=new xt(0,0,j,K),ae=!1,ee=new sa,G=!1,S=!1,T=new ze,D=new ze,O=new U,L=new xt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},E=!1;function B(){return A===null?Y:1}let W,Q,X,ne,re,ie,de,le,ge,Pe,He,Be,_e,Je,at,ht,Se,Ue,$e,mn,pi,Jt,Mt,un,Z=i;function Wn(F,$){return t.getContext(F,$)}try{let F={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Hr,!1),t.addEventListener("webglcontextrestored",Yi,!1),t.addEventListener("webglcontextcreationerror",Qn,!1),Z===null){let $="webgl2";if(Z=Wn($,F),Z===null)throw Wn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function Ai(){W=new Gg(Z),W.init(),Jt=new rv(Z,W),Q=new Bg(Z,W,e,Jt),X=new nv(Z,W),Q.reverseDepthBuffer&&d&&X.buffers.depth.setReversed(!0),ne=new jg(Z),re=new jx,ie=new iv(Z,W,X,re,Q,Jt,ne),de=new Hg(_),le=new Vg(_),ge=new Ug(Z),Mt=new zg(Z,ge),Pe=new Wg(Z,ge,ne,Mt),He=new Yg(Z,Pe,ge,ne),$e=new qg(Z,Q,ie),ht=new kg(re),Be=new Xx(_,de,le,W,Q,Mt,ht),_e=new ov(_,re),Je=new Yx,at=new Qx(W),Ue=new Og(_,de,le,X,He,p,l),Se=new ev(_,He,Q),un=new lv(Z,ne,Q,X),mn=new Fg(Z,W,ne),pi=new Xg(Z,W,ne),ne.programs=Be.programs,_.capabilities=Q,_.extensions=W,_.properties=re,_.renderLists=Je,_.shadowMap=Se,_.state=X,_.info=ne}Ai();let mt=new Lu(_,Z);function Hr(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Yi(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let F=ne.autoReset,$=Se.enabled,se=Se.autoUpdate,ce=Se.needsUpdate,te=Se.type;Ai(),ne.autoReset=F,Se.enabled=$,Se.autoUpdate=se,Se.needsUpdate=ce,Se.type=te}function Qn(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function vr(F){let $=F.target;$.removeEventListener("dispose",vr),(function(se){(function(ce){let te=re.get(ce).programs;te!==void 0&&(te.forEach((function(fe){Be.releaseProgram(fe)})),ce.isShaderMaterial&&Be.releaseShaderCache(ce))})(se),re.remove(se)})($)}function Vr(F,$,se){F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=1,F.needsUpdate=!0,Ko(F,$,se),F.side=0,F.needsUpdate=!0,Ko(F,$,se),F.side=2):Ko(F,$,se)}this.xr=mt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let F=W.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=W.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(F){F!==void 0&&(Y=F,this.setSize(j,K,!1))},this.getSize=function(F){return F.set(j,K)},this.setSize=function(F,$,se=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=F,K=$,t.width=Math.floor(F*Y),t.height=Math.floor($*Y),se===!0&&(t.style.width=F+"px",t.style.height=$+"px"),this.setViewport(0,0,F,$))},this.getDrawingBufferSize=function(F){return F.set(j*Y,K*Y).floor()},this.setDrawingBufferSize=function(F,$,se){j=F,K=$,Y=se,t.width=Math.floor(F*se),t.height=Math.floor($*se),this.setViewport(0,0,F,$)},this.getCurrentViewport=function(F){return F.copy(P)},this.getViewport=function(F){return F.copy(q)},this.setViewport=function(F,$,se,ce){F.isVector4?q.set(F.x,F.y,F.z,F.w):q.set(F,$,se,ce),X.viewport(P.copy(q).multiplyScalar(Y).round())},this.getScissor=function(F){return F.copy(J)},this.setScissor=function(F,$,se,ce){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,$,se,ce),X.scissor(I.copy(J).multiplyScalar(Y).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(F){X.setScissorTest(ae=F)},this.setOpaqueSort=function(F){ue=F},this.setTransparentSort=function(F){pe=F},this.getClearColor=function(F){return F.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(F=!0,$=!0,se=!0){let ce=0;if(F){let te=!1;if(A!==null){let fe=A.texture.format;te=fe===md||fe===fd||fe===pd}if(te){let fe=A.texture.type,Ee=fe===Cr||fe===ns||fe===Ja||fe===ta||fe===hd||fe===ud,Ce=Ue.getClearColor(),Le=Ue.getClearAlpha(),Ge=Ce.r,Xe=Ce.g,De=Ce.b;Ee?(f[0]=Ge,f[1]=Xe,f[2]=De,f[3]=Le,Z.clearBufferuiv(Z.COLOR,0,f)):(x[0]=Ge,x[1]=Xe,x[2]=De,x[3]=Le,Z.clearBufferiv(Z.COLOR,0,x))}else ce|=Z.COLOR_BUFFER_BIT}$&&(ce|=Z.DEPTH_BUFFER_BIT),se&&(ce|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Hr,!1),t.removeEventListener("webglcontextrestored",Yi,!1),t.removeEventListener("webglcontextcreationerror",Qn,!1),Je.dispose(),at.dispose(),re.dispose(),de.dispose(),le.dispose(),He.dispose(),Mt.dispose(),un.dispose(),Be.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Yo),mt.removeEventListener("sessionend",Fp),Gr.stop()},this.renderBufferDirect=function(F,$,se,ce,te,fe){$===null&&($=k);let Ee=te.isMesh&&te.matrixWorld.determinant()<0,Ce=(function(nt,En,gn,Ye,Ve){En.isScene!==!0&&(En=k),ie.resetTextureUnits();let fi=En.fog,Qc=Ye.isMeshStandardMaterial?En.environment:null,Ua=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ha,Is=(Ye.isMeshStandardMaterial?le:de).get(Ye.envMap||Qc),eh=Ye.vertexColors===!0&&!!gn.attributes.color&&gn.attributes.color.itemSize===4,th=!!gn.attributes.tangent&&(!!Ye.normalMap||Ye.anisotropy>0),nh=!!gn.morphAttributes.position,yr=!!gn.morphAttributes.normal,z1=!!gn.morphAttributes.color,Wp=0;Ye.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(Wp=_.toneMapping));let Xp=gn.morphAttributes.position||gn.morphAttributes.normal||gn.morphAttributes.color,F1=Xp!==void 0?Xp.length:0,tt=re.get(Ye),B1=y.state.lights;if(G===!0&&(S===!0||nt!==C)){let ei=nt===C&&Ye.id===b;ht.setState(Ye,nt,ei)}let mi=!1;Ye.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==B1.state.version||tt.outputColorSpace!==Ua||Ve.isBatchedMesh&&tt.batching===!1?mi=!0:Ve.isBatchedMesh||tt.batching!==!0?Ve.isBatchedMesh&&tt.batchingColor===!0&&Ve.colorTexture===null||Ve.isBatchedMesh&&tt.batchingColor===!1&&Ve.colorTexture!==null||Ve.isInstancedMesh&&tt.instancing===!1?mi=!0:Ve.isInstancedMesh||tt.instancing!==!0?Ve.isSkinnedMesh&&tt.skinning===!1?mi=!0:Ve.isSkinnedMesh||tt.skinning!==!0?Ve.isInstancedMesh&&tt.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&tt.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&tt.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&tt.instancingMorph===!1&&Ve.morphTexture!==null||tt.envMap!==Is||Ye.fog===!0&&tt.fog!==fi?mi=!0:tt.numClippingPlanes===void 0||tt.numClippingPlanes===ht.numPlanes&&tt.numIntersection===ht.numIntersection?(tt.vertexAlphas!==eh||tt.vertexTangents!==th||tt.morphTargets!==nh||tt.morphNormals!==yr||tt.morphColors!==z1||tt.toneMapping!==Wp||tt.morphTargetsCount!==F1)&&(mi=!0):mi=!0:mi=!0:mi=!0:mi=!0:(mi=!0,tt.__version=Ye.version);let Wr=tt.currentProgram;mi===!0&&(Wr=Ko(Ye,En,Ve));let jp=!1,Na=!1,ih=!1,Gt=Wr.getUniforms(),_r=tt.uniforms;if(X.useProgram(Wr.program)&&(jp=!0,Na=!0,ih=!0),Ye.id!==b&&(b=Ye.id,Na=!0),jp||C!==nt){X.buffers.depth.getReversed()?(T.copy(nt.projectionMatrix),(function(Xr){let It=Xr.elements;It[2]=.5*It[2]+.5*It[3],It[6]=.5*It[6]+.5*It[7],It[10]=.5*It[10]+.5*It[11],It[14]=.5*It[14]+.5*It[15]})(T),(function(Xr){let It=Xr.elements;It[11]===-1?(It[10]=-It[10]-1,It[14]=-It[14]):(It[10]=-It[10],It[14]=1-It[14])})(T),Gt.setValue(Z,"projectionMatrix",T)):Gt.setValue(Z,"projectionMatrix",nt.projectionMatrix),Gt.setValue(Z,"viewMatrix",nt.matrixWorldInverse);let ei=Gt.map.cameraPosition;ei!==void 0&&ei.setValue(Z,O.setFromMatrixPosition(nt.matrixWorld)),Q.logarithmicDepthBuffer&&Gt.setValue(Z,"logDepthBufFC",2/(Math.log(nt.far+1)/Math.LN2)),(Ye.isMeshPhongMaterial||Ye.isMeshToonMaterial||Ye.isMeshLambertMaterial||Ye.isMeshBasicMaterial||Ye.isMeshStandardMaterial||Ye.isShaderMaterial)&&Gt.setValue(Z,"isOrthographic",nt.isOrthographicCamera===!0),C!==nt&&(C=nt,Na=!0,ih=!0)}if(Ve.isSkinnedMesh){Gt.setOptional(Z,Ve,"bindMatrix"),Gt.setOptional(Z,Ve,"bindMatrixInverse");let ei=Ve.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),Gt.setValue(Z,"boneTexture",ei.boneTexture,ie))}Ve.isBatchedMesh&&(Gt.setOptional(Z,Ve,"batchingTexture"),Gt.setValue(Z,"batchingTexture",Ve._matricesTexture,ie),Gt.setOptional(Z,Ve,"batchingIdTexture"),Gt.setValue(Z,"batchingIdTexture",Ve._indirectTexture,ie),Gt.setOptional(Z,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&Gt.setValue(Z,"batchingColorTexture",Ve._colorsTexture,ie));let rh=gn.morphAttributes;rh.position===void 0&&rh.normal===void 0&&rh.color===void 0||$e.update(Ve,gn,Wr),(Na||tt.receiveShadow!==Ve.receiveShadow)&&(tt.receiveShadow=Ve.receiveShadow,Gt.setValue(Z,"receiveShadow",Ve.receiveShadow)),Ye.isMeshGouraudMaterial&&Ye.envMap!==null&&(_r.envMap.value=Is,_r.flipEnvMap.value=Is.isCubeTexture&&Is.isRenderTargetTexture===!1?-1:1),Ye.isMeshStandardMaterial&&Ye.envMap===null&&En.environment!==null&&(_r.envMapIntensity.value=En.environmentIntensity),Na&&(Gt.setValue(Z,"toneMappingExposure",_.toneMappingExposure),tt.needsLights&&(gi=ih,(Ri=_r).ambientLightColor.needsUpdate=gi,Ri.lightProbe.needsUpdate=gi,Ri.directionalLights.needsUpdate=gi,Ri.directionalLightShadows.needsUpdate=gi,Ri.pointLights.needsUpdate=gi,Ri.pointLightShadows.needsUpdate=gi,Ri.spotLights.needsUpdate=gi,Ri.spotLightShadows.needsUpdate=gi,Ri.rectAreaLights.needsUpdate=gi,Ri.hemisphereLights.needsUpdate=gi),fi&&Ye.fog===!0&&_e.refreshFogUniforms(_r,fi),_e.refreshMaterialUniforms(_r,Ye,Y,K,y.state.transmissionRenderTarget[nt.id]),$s.upload(Z,Vp(tt),_r,ie));var Ri,gi;if(Ye.isShaderMaterial&&Ye.uniformsNeedUpdate===!0&&($s.upload(Z,Vp(tt),_r,ie),Ye.uniformsNeedUpdate=!1),Ye.isSpriteMaterial&&Gt.setValue(Z,"center",Ve.center),Gt.setValue(Z,"modelViewMatrix",Ve.modelViewMatrix),Gt.setValue(Z,"normalMatrix",Ve.normalMatrix),Gt.setValue(Z,"modelMatrix",Ve.matrixWorld),Ye.isShaderMaterial||Ye.isRawShaderMaterial){let ei=Ye.uniformsGroups;for(let Xr=0,It=ei.length;Xr<It;Xr++){let qp=ei[Xr];un.update(qp,Wr),un.bind(qp,Wr)}}return Wr})(F,$,se,ce,te);X.setMaterial(ce,Ee);let Le=se.index,Ge=1;if(ce.wireframe===!0){if(Le=Pe.getWireframeAttribute(se),Le===void 0)return;Ge=2}let Xe=se.drawRange,De=se.attributes.position,et=Xe.start*Ge,Bt=(Xe.start+Xe.count)*Ge;fe!==null&&(et=Math.max(et,fe.start*Ge),Bt=Math.min(Bt,(fe.start+fe.count)*Ge)),Le!==null?(et=Math.max(et,0),Bt=Math.min(Bt,Le.count)):De!=null&&(et=Math.max(et,0),Bt=Math.min(Bt,De.count));let Et=Bt-et;if(Et<0||Et===1/0)return;let $t;Mt.setup(te,ce,Ce,se,Le);let At=mn;if(Le!==null&&($t=ge.get(Le),At=pi,At.setIndex($t)),te.isMesh)ce.wireframe===!0?(X.setLineWidth(ce.wireframeLinewidth*B()),At.setMode(Z.LINES)):At.setMode(Z.TRIANGLES);else if(te.isLine){let nt=ce.linewidth;nt===void 0&&(nt=1),X.setLineWidth(nt*B()),te.isLineSegments?At.setMode(Z.LINES):te.isLineLoop?At.setMode(Z.LINE_LOOP):At.setMode(Z.LINE_STRIP)}else te.isPoints?At.setMode(Z.POINTS):te.isSprite&&At.setMode(Z.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)At.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))At.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let nt=te._multiDrawStarts,En=te._multiDrawCounts,gn=te._multiDrawCount,Ye=Le?ge.get(Le).bytesPerElement:1,Ve=re.get(ce).currentProgram.getUniforms();for(let fi=0;fi<gn;fi++)Ve.setValue(Z,"_gl_DrawID",fi),At.render(nt[fi]/Ye,En[fi])}else if(te.isInstancedMesh)At.renderInstances(et,Et,te.count);else if(se.isInstancedBufferGeometry){let nt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,En=Math.min(se.instanceCount,nt);At.renderInstances(et,Et,En)}else At.render(et,Et)},this.compile=function(F,$,se=null){se===null&&(se=F),y=at.get(se),y.init($),g.push(y),se.traverseVisible((function(te){te.isLight&&te.layers.test($.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))})),F!==se&&F.traverseVisible((function(te){te.isLight&&te.layers.test($.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))})),y.setupLights();let ce=new Set;return F.traverse((function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let fe=te.material;if(fe)if(Array.isArray(fe))for(let Ee=0;Ee<fe.length;Ee++){let Ce=fe[Ee];Vr(Ce,se,te),ce.add(Ce)}else Vr(fe,se,te),ce.add(fe)})),g.pop(),y=null,ce},this.compileAsync=function(F,$,se=null){let ce=this.compile(F,$,se);return new Promise((te=>{function fe(){ce.forEach((function(Ee){re.get(Ee).currentProgram.isReady()&&ce.delete(Ee)})),ce.size!==0?setTimeout(fe,10):te(F)}W.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)}))};let Ps=null;function Yo(){Gr.stop()}function Fp(){Gr.start()}let Gr=new vf;function $c(F,$,se,ce){if(F.visible===!1)return;if(F.layers.test($.layers)){if(F.isGroup)se=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update($);else if(F.isLight)y.pushLight(F),F.castShadow&&y.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||ee.intersectsSprite(F)){ce&&L.setFromMatrixPosition(F.matrixWorld).applyMatrix4(D);let fe=He.update(F),Ee=F.material;Ee.visible&&m.push(F,fe,Ee,se,L.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||ee.intersectsObject(F))){let fe=He.update(F),Ee=F.material;if(ce&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),L.copy(F.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),L.copy(fe.boundingSphere.center)),L.applyMatrix4(F.matrixWorld).applyMatrix4(D)),Array.isArray(Ee)){let Ce=fe.groups;for(let Le=0,Ge=Ce.length;Le<Ge;Le++){let Xe=Ce[Le],De=Ee[Xe.materialIndex];De&&De.visible&&m.push(F,fe,De,se,L.z,Xe)}}else Ee.visible&&m.push(F,fe,Ee,se,L.z,null)}}let te=F.children;for(let fe=0,Ee=te.length;fe<Ee;fe++)$c(te[fe],$,se,ce)}function Bp(F,$,se,ce){let te=F.opaque,fe=F.transmissive,Ee=F.transparent;y.setupLightsView(se),G===!0&&ht.setGlobalState(_.clippingPlanes,se),ce&&X.viewport(P.copy(ce)),te.length>0&&Zo(te,$,se),fe.length>0&&Zo(fe,$,se),Ee.length>0&&Zo(Ee,$,se),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function kp(F,$,se,ce){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ce.id]===void 0&&(y.state.transmissionRenderTarget[ce.id]=new nr(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?go:Cr,minFilter:Ys,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let te=y.state.transmissionRenderTarget[ce.id],fe=ce.viewport||P;te.setSize(fe.z,fe.w);let Ee=_.getRenderTarget();_.setRenderTarget(te),_.getClearColor(z),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),E&&Ue.render(se);let Ce=_.toneMapping;_.toneMapping=0;let Le=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),y.setupLightsView(ce),G===!0&&ht.setGlobalState(_.clippingPlanes,ce),Zo(F,se,ce),ie.updateMultisampleRenderTarget(te),ie.updateRenderTargetMipmap(te),W.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Xe=0,De=$.length;Xe<De;Xe++){let et=$[Xe],Bt=et.object,Et=et.geometry,$t=et.material,At=et.group;if($t.side===2&&Bt.layers.test(ce.layers)){let nt=$t.side;$t.side=1,$t.needsUpdate=!0,Hp(Bt,se,ce,Et,$t,At),$t.side=nt,$t.needsUpdate=!0,Ge=!0}}Ge===!0&&(ie.updateMultisampleRenderTarget(te),ie.updateRenderTargetMipmap(te))}_.setRenderTarget(Ee),_.setClearColor(z,H),Le!==void 0&&(ce.viewport=Le),_.toneMapping=Ce}function Zo(F,$,se){let ce=$.isScene===!0?$.overrideMaterial:null;for(let te=0,fe=F.length;te<fe;te++){let Ee=F[te],Ce=Ee.object,Le=Ee.geometry,Ge=ce===null?Ee.material:ce,Xe=Ee.group;Ce.layers.test(se.layers)&&Hp(Ce,$,se,Le,Ge,Xe)}}function Hp(F,$,se,ce,te,fe){F.onBeforeRender(_,$,se,ce,te,fe),F.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),te.onBeforeRender(_,$,se,ce,F,fe),te.transparent===!0&&te.side===2&&te.forceSinglePass===!1?(te.side=1,te.needsUpdate=!0,_.renderBufferDirect(se,$,ce,te,F,fe),te.side=0,te.needsUpdate=!0,_.renderBufferDirect(se,$,ce,te,F,fe),te.side=2):_.renderBufferDirect(se,$,ce,te,F,fe),F.onAfterRender(_,$,se,ce,te,fe)}function Ko(F,$,se){$.isScene!==!0&&($=k);let ce=re.get(F),te=y.state.lights,fe=y.state.shadowsArray,Ee=te.state.version,Ce=Be.getParameters(F,te.state,fe,$,se),Le=Be.getProgramCacheKey(Ce),Ge=ce.programs;ce.environment=F.isMeshStandardMaterial?$.environment:null,ce.fog=$.fog,ce.envMap=(F.isMeshStandardMaterial?le:de).get(F.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&F.envMap===null?$.environmentRotation:F.envMapRotation,Ge===void 0&&(F.addEventListener("dispose",vr),Ge=new Map,ce.programs=Ge);let Xe=Ge.get(Le);if(Xe!==void 0){if(ce.currentProgram===Xe&&ce.lightsStateVersion===Ee)return Gp(F,Ce),Xe}else Ce.uniforms=Be.getUniforms(F),F.onBeforeCompile(Ce,_),Xe=Be.acquireProgram(Ce,Le),Ge.set(Le,Xe),ce.uniforms=Ce.uniforms;let De=ce.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(De.clippingPlanes=ht.uniform),Gp(F,Ce),ce.needsLights=(function(et){return et.isMeshLambertMaterial||et.isMeshToonMaterial||et.isMeshPhongMaterial||et.isMeshStandardMaterial||et.isShadowMaterial||et.isShaderMaterial&&et.lights===!0})(F),ce.lightsStateVersion=Ee,ce.needsLights&&(De.ambientLightColor.value=te.state.ambient,De.lightProbe.value=te.state.probe,De.directionalLights.value=te.state.directional,De.directionalLightShadows.value=te.state.directionalShadow,De.spotLights.value=te.state.spot,De.spotLightShadows.value=te.state.spotShadow,De.rectAreaLights.value=te.state.rectArea,De.ltc_1.value=te.state.rectAreaLTC1,De.ltc_2.value=te.state.rectAreaLTC2,De.pointLights.value=te.state.point,De.pointLightShadows.value=te.state.pointShadow,De.hemisphereLights.value=te.state.hemi,De.directionalShadowMap.value=te.state.directionalShadowMap,De.directionalShadowMatrix.value=te.state.directionalShadowMatrix,De.spotShadowMap.value=te.state.spotShadowMap,De.spotLightMatrix.value=te.state.spotLightMatrix,De.spotLightMap.value=te.state.spotLightMap,De.pointShadowMap.value=te.state.pointShadowMap,De.pointShadowMatrix.value=te.state.pointShadowMatrix),ce.currentProgram=Xe,ce.uniformsList=null,Xe}function Vp(F){if(F.uniformsList===null){let $=F.currentProgram.getUniforms();F.uniformsList=$s.seqWithValue($.seq,F.uniforms)}return F.uniformsList}function Gp(F,$){let se=re.get(F);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}Gr.setAnimationLoop((function(F){Ps&&Ps(F)})),typeof self<"u"&&Gr.setContext(self),this.setAnimationLoop=function(F){Ps=F,mt.setAnimationLoop(F),F===null?Gr.stop():Gr.start()},mt.addEventListener("sessionstart",Yo),mt.addEventListener("sessionend",Fp),this.render=function(F,$){if($!==void 0&&$.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera($),$=mt.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,$,A),y=at.get(F,g.length),y.init($),g.push(y),D.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ee.setFromProjectionMatrix(D),S=this.localClippingEnabled,G=ht.init(this.clippingPlanes,S),m=Je.get(F,v.length),m.init(),v.push(m),mt.enabled===!0&&mt.isPresenting===!0){let fe=_.xr.getDepthSensingMesh();fe!==null&&$c(fe,$,-1/0,_.sortObjects)}$c(F,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ue,pe),E=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,E&&Ue.addToRenderList(m,F),this.info.render.frame++,G===!0&&ht.beginShadows();let se=y.state.shadowsArray;Se.render(se,F,$),G===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,te=m.transmissive;if(y.setupLights(),$.isArrayCamera){let fe=$.cameras;if(te.length>0)for(let Ee=0,Ce=fe.length;Ee<Ce;Ee++)kp(ce,te,F,fe[Ee]);E&&Ue.render(F);for(let Ee=0,Ce=fe.length;Ee<Ce;Ee++){let Le=fe[Ee];Bp(m,F,Le,Le.viewport)}}else te.length>0&&kp(ce,te,F,$),E&&Ue.render(F),Bp(m,F,$);A!==null&&(ie.updateMultisampleRenderTarget(A),ie.updateRenderTargetMipmap(A)),F.isScene===!0&&F.onAfterRender(_,F,$),Mt.resetDefaultState(),b=-1,C=null,g.pop(),g.length>0?(y=g[g.length-1],G===!0&&ht.setGlobalState(_.clippingPlanes,y.state.camera)):y=null,v.pop(),m=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(F,$,se){re.get(F.texture).__webglTexture=$,re.get(F.depthTexture).__webglTexture=se;let ce=re.get(F);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=se===void 0,ce.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,$){let se=re.get(F);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(F,$=0,se=0){A=F,M=$,w=se;let ce=!0,te=null,fe=!1,Ee=!1;if(F){let Ce=re.get(F);if(Ce.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(Z.FRAMEBUFFER,null),ce=!1;else if(Ce.__webglFramebuffer===void 0)ie.setupRenderTarget(F);else if(Ce.__hasExternalTextures)ie.rebindTextures(F,re.get(F.texture).__webglTexture,re.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Xe=F.depthTexture;if(Ce.__boundDepthTexture!==Xe){if(Xe!==null&&re.has(Xe)&&(F.width!==Xe.image.width||F.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(F)}}let Le=F.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);let Ge=re.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(te=Array.isArray(Ge[$])?Ge[$][se]:Ge[$],fe=!0):te=F.samples>0&&ie.useMultisampledRTT(F)===!1?re.get(F).__webglMultisampledFramebuffer:Array.isArray(Ge)?Ge[se]:Ge,P.copy(F.viewport),I.copy(F.scissor),N=F.scissorTest}else P.copy(q).multiplyScalar(Y).floor(),I.copy(J).multiplyScalar(Y).floor(),N=ae;if(X.bindFramebuffer(Z.FRAMEBUFFER,te)&&ce&&X.drawBuffers(F,te),X.viewport(P),X.scissor(I),X.setScissorTest(N),fe){let Ce=re.get(F.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ce.__webglTexture,se)}else if(Ee){let Ce=re.get(F.texture),Le=$||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ce.__webglTexture,se||0,Le)}b=-1},this.readRenderTargetPixels=function(F,$,se,ce,te,fe,Ee){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=re.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ce=Ce[Ee]),Ce){X.bindFramebuffer(Z.FRAMEBUFFER,Ce);try{let Le=F.texture,Ge=Le.format,Xe=Le.type;if(!Q.textureFormatReadable(Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Xe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=F.width-ce&&se>=0&&se<=F.height-te&&Z.readPixels($,se,ce,te,Jt.convert(Ge),Jt.convert(Xe),fe)}finally{let Le=A!==null?re.get(A).__webglFramebuffer:null;X.bindFramebuffer(Z.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(F,$,se,ce,te,fe,Ee){if(!F||!F.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=re.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ce=Ce[Ee]),Ce){let Le=F.texture,Ge=Le.format,Xe=Le.type;if(!Q.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=F.width-ce&&se>=0&&se<=F.height-te){X.bindFramebuffer(Z.FRAMEBUFFER,Ce);let De=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,De),Z.bufferData(Z.PIXEL_PACK_BUFFER,fe.byteLength,Z.STREAM_READ),Z.readPixels($,se,ce,te,Jt.convert(Ge),Jt.convert(Xe),0);let et=A!==null?re.get(A).__webglFramebuffer:null;X.bindFramebuffer(Z.FRAMEBUFFER,et);let Bt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await(function(Et,$t,At){return new Promise((function(nt,En){setTimeout((function gn(){switch(Et.clientWaitSync($t,Et.SYNC_FLUSH_COMMANDS_BIT,0)){case Et.WAIT_FAILED:En();break;case Et.TIMEOUT_EXPIRED:setTimeout(gn,At);break;default:nt()}}),At)}))})(Z,Bt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,De),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,fe),Z.deleteBuffer(De),Z.deleteSync(Bt),fe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,$=null,se=0){F.isTexture!==!0&&(Wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,F=arguments[1]);let ce=Math.pow(2,-se),te=Math.floor(F.image.width*ce),fe=Math.floor(F.image.height*ce),Ee=$!==null?$.x:0,Ce=$!==null?$.y:0;ie.setTexture2D(F,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,se,0,0,Ee,Ce,te,fe),X.unbindTexture()},this.copyTextureToTexture=function(F,$,se=null,ce=null,te=0){let fe,Ee,Ce,Le,Ge,Xe,De,et,Bt;F.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,F=arguments[1],$=arguments[2],te=arguments[3]||0,se=null);let Et=F.isCompressedTexture?F.mipmaps[te]:F.image;se!==null?(fe=se.max.x-se.min.x,Ee=se.max.y-se.min.y,Ce=se.isBox3?se.max.z-se.min.z:1,Le=se.min.x,Ge=se.min.y,Xe=se.isBox3?se.min.z:0):(fe=Et.width,Ee=Et.height,Ce=Et.depth||1,Le=0,Ge=0,Xe=0),ce!==null?(De=ce.x,et=ce.y,Bt=ce.z):(De=0,et=0,Bt=0);let $t=Jt.convert($.format),At=Jt.convert($.type),nt;$.isData3DTexture?(ie.setTexture3D($,0),nt=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ie.setTexture2DArray($,0),nt=Z.TEXTURE_2D_ARRAY):(ie.setTexture2D($,0),nt=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);let En=Z.getParameter(Z.UNPACK_ROW_LENGTH),gn=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ye=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Ve=Z.getParameter(Z.UNPACK_SKIP_ROWS),fi=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Et.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Et.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Le),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ge),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Xe);let Qc=F.isDataArrayTexture||F.isData3DTexture,Ua=$.isDataArrayTexture||$.isData3DTexture;if(F.isRenderTargetTexture||F.isDepthTexture){let Is=re.get(F),eh=re.get($),th=re.get(Is.__renderTarget),nh=re.get(eh.__renderTarget);X.bindFramebuffer(Z.READ_FRAMEBUFFER,th.__webglFramebuffer),X.bindFramebuffer(Z.DRAW_FRAMEBUFFER,nh.__webglFramebuffer);for(let yr=0;yr<Ce;yr++)Qc&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,re.get(F).__webglTexture,te,Xe+yr),F.isDepthTexture?(Ua&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,re.get($).__webglTexture,te,Bt+yr),Z.blitFramebuffer(Le,Ge,fe,Ee,De,et,fe,Ee,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):Ua?Z.copyTexSubImage3D(nt,te,De,et,Bt+yr,Le,Ge,fe,Ee):Z.copyTexSubImage2D(nt,te,De,et,Bt+yr,Le,Ge,fe,Ee);X.bindFramebuffer(Z.READ_FRAMEBUFFER,null),X.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ua?F.isDataTexture||F.isData3DTexture?Z.texSubImage3D(nt,te,De,et,Bt,fe,Ee,Ce,$t,At,Et.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(nt,te,De,et,Bt,fe,Ee,Ce,$t,Et.data):Z.texSubImage3D(nt,te,De,et,Bt,fe,Ee,Ce,$t,At,Et):F.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,te,De,et,fe,Ee,$t,At,Et.data):F.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,te,De,et,Et.width,Et.height,$t,Et.data):Z.texSubImage2D(Z.TEXTURE_2D,te,De,et,fe,Ee,$t,At,Et);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,En),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,gn),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ye),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ve),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,fi),te===0&&$.generateMipmaps&&Z.generateMipmap(nt),X.unbindTexture()},this.copyTextureToTexture3D=function(F,$,se=null,ce=null,te=0){return F.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ce=arguments[1]||null,F=arguments[2],$=arguments[3],te=arguments[4]||0),Wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,$,se,ce,te)},this.initRenderTarget=function(F){re.get(F).__webglFramebuffer===void 0&&ie.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ie.setTextureCube(F,0):F.isData3DTexture?ie.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ie.setTexture2DArray(F,0):ie.setTexture2D(F,0),X.unbindTexture()},this.resetState=function(){M=0,w=0,A=null,X.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ia}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Vl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var q_=new U;var Y_=new U,Z_=new U,K_=new U,J_=new he,$_=new he,Q_=new ze,eM=new U,tM=new U,nM=new U,iM=new he,rM=new he,sM=new he;var aM=new U,oM=new U;var lM=new U,cM=new xt,hM=new xt,uM=new U,dM=new ze,pM=new U,fM=new pn,mM=new ze,gM=new ir;var Du=class extends Nn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xM=new ze,vM=new ze;var Gl=class extends it{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new ze,W0=new ze,vl=[],X0=new bi,cv=new ze,Va=new Ne,Ga=new pn,Mn=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,cv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),X0.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(X0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),Ga.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(i),e.ray.intersectsSphere(Ga)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),W0.multiplyMatrices(i,Xs),Va.matrixWorld=W0,Va.raycast(e,vl);for(let a=0,o=vl.length;a<o;a++){let l=vl[a];l.instanceId=s,l.object=this,t.push(l)}vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Du(new Float32Array(r*this.count),r,this.count,dd,Pi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Uu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},yM=new ze,_M=new Me(1,1,1),MM=new sa,bM=new bi,SM=new pn,EM=new U,TM=new U,wM=new U,AM=new Uu,RM=new Ne;var CM=new U,PM=new U,IM=new ze,LM=new ir,DM=new pn,UM=new U,NM=new U;var OM=new U,zM=new U;var FM=new ze,BM=new ir,kM=new pn,HM=new U;var vt=class extends Nn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let h=i[r];return(r+(a-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new he:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,r=[],s=[],a=[],o=new U,l=new ze;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Yt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Yt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},no=class extends si{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nu=class extends no{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xd(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}var yl=new U,Dh=new xd,Uh=new xd,Nh=new xd,Ou=class extends si{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(yl.subVectors(r[0],r[1]).add(r[0]),o=yl);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(yl.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=yl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),Dh.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,x,m),Uh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,x,m),Nh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,x,m)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Uh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Nh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(Dh.calc(h),Uh.calc(h),Nh.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function j0(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function qa(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function Ya(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}var Wl=class extends si{constructor(e=new he,t=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ya(e,r.x,s.x,a.x,o.x),Ya(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zu=class extends si{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ya(e,r.x,s.x,a.x,o.x),Ya(e,r.y,s.y,a.y,o.y),Ya(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xl=class extends si{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fu=class extends si{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends si{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(qa(e,r.x,s.x,a.x),qa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends si{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(qa(e,r.x,s.x,a.x),qa(e,r.y,s.y,a.y),qa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(j0(o,l.x,c.x,h.x,u.x),j0(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Nu,CatmullRomCurve3:Ou,CubicBezierCurve:Wl,CubicBezierCurve3:zu,EllipseCurve:no,LineCurve:Xl,LineCurve3:Fu,QuadraticBezierCurve:jl,QuadraticBezierCurve3:ql,SplineCurve:Yl}),Bu=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Zl[r.type]().fromJSON(r))}return this}},io=class extends Bu{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Xl(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new jl(this.currentPoint.clone(),new he(e,t),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new Wl(this.currentPoint.clone(),new he(e,t),new he(i,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Yl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new no(e,t,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ss=class n extends dt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Yt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new he,p=new U,f=new U,x=new U,m=0,y=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,p.x=1*y,p.y=-m,p.z=0*y,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,p.x=1*y,p.y=-m,p.z=0*y,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(f)}for(let v=0;v<=t;v++){let g=i+v*h*r,_=Math.sin(g),R=Math.cos(g);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*R,a.push(u.x,u.y,u.z),d.x=v/t,d.y=M/(e.length-1),o.push(d.x,d.y);let w=l[3*M+0]*_,A=l[3*M+1],b=l[3*M+0]*R;c.push(w,A,b)}}for(let v=0;v<t;v++)for(let g=0;g<e.length-1;g++){let _=g+v*e.length,R=_,M=_+e.length,w=_+e.length+1,A=_+1;s.push(R,M,A),s.push(w,A,M)}this.setIndex(s),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ro=class n extends ss{constructor(e=1,t=1,i=4,r=8){let s=new io;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},as=class n extends dt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new U,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ai=class n extends dt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,x=[],m=i/2,y=0;function v(g){let _=f,R=new he,M=new U,w=0,A=g===!0?e:t,b=g===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),f++;let C=f;for(let P=0;P<=r;P++){let I=P/r*l+o,N=Math.cos(I),z=Math.sin(I);M.x=A*z,M.y=m*b,M.z=A*N,u.push(M.x,M.y,M.z),d.push(0,b,0),R.x=.5*N+.5,R.y=.5*z*b+.5,p.push(R.x,R.y),f++}for(let P=0;P<r;P++){let I=_+P,N=C+P;g===!0?h.push(N,N+1,I):h.push(N+1,N,I),w+=3}c.addGroup(y,w,g===!0?1:2),y+=w}(function(){let g=new U,_=new U,R=0,M=(t-e)/i;for(let w=0;w<=s;w++){let A=[],b=w/s,C=b*(t-e)+e;for(let P=0;P<=r;P++){let I=P/r,N=I*l+o,z=Math.sin(N),H=Math.cos(N);_.x=C*z,_.y=-b*i+m,_.z=C*H,u.push(_.x,_.y,_.z),g.set(z,M,H).normalize(),d.push(g.x,g.y,g.z),p.push(I,1-b),A.push(f++)}x.push(A)}for(let w=0;w<r;w++)for(let A=0;A<s;A++){let b=x[A][w],C=x[A+1][w],P=x[A+1][w+1],I=x[A][w+1];(e>0||A!==0)&&(h.push(b,C,I),R+=3),(t>0||A!==s-1)&&(h.push(C,P,I),R+=3)}c.addGroup(y,R,0),y+=R})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class n extends ai{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},os=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(d,p,f,x){let m=x+1,y=[];for(let v=0;v<=m;v++){y[v]=[];let g=d.clone().lerp(f,v/m),_=p.clone().lerp(f,v/m),R=m-v;for(let M=0;M<=R;M++)y[v][M]=M===0&&v===m?g:g.clone().lerp(_,M/R)}for(let v=0;v<m;v++)for(let g=0;g<2*(m-v)-1;g++){let _=Math.floor(g/2);g%2==0?(l(y[v][_+1]),l(y[v+1][_]),l(y[v][_])):(l(y[v][_+1]),l(y[v+1][_+1]),l(y[v+1][_]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,x){x<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=x/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new U,f=new U,x=new U;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],x),o(p,f,x,d)})(r),(function(d){let p=new U;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(i),(function(){let d=new U;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let x=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(x,1-m)}var p;(function(){let f=new U,x=new U,m=new U,y=new U,v=new he,g=new he,_=new he;for(let R=0,M=0;R<s.length;R+=9,M+=6){f.set(s[R+0],s[R+1],s[R+2]),x.set(s[R+3],s[R+4],s[R+5]),m.set(s[R+6],s[R+7],s[R+8]),v.set(a[M+0],a[M+1]),g.set(a[M+2],a[M+3]),_.set(a[M+4],a[M+5]),y.copy(f).add(x).add(m).divideScalar(3);let w=u(y);h(v,M+0,f,w),h(g,M+2,x,w),h(_,M+4,m,w)}})(),(function(){for(let f=0;f<a.length;f+=6){let x=a[f+0],m=a[f+2],y=a[f+4],v=Math.max(x,m,y),g=Math.min(x,m,y);v>.9&&g<.1&&(x<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),y<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(s.slice(),3)),this.setAttribute("uv",new Fe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ao=class n extends os{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_l=new U,Ml=new U,Oh=new U,bl=new Ar,ku=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Ks*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:x,b:m,c:y}=bl;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),bl.getNormal(Oh),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let g=(v+1)%3,_=u[v],R=u[g],M=bl[h[v]],w=bl[h[g]],A=`${_}_${R}`,b=`${R}_${_}`;b in d&&d[b]?(Oh.dot(d[b].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(w.x,w.y,w.z)),d[b]=null):A in d||(d[A]={index0:c[v],index1:c[g],normal:Oh.clone()})}}for(let f in d)if(d[f]){let{index0:x,index1:m}=d[f];_l.fromBufferAttribute(o,x),Ml.fromBufferAttribute(o,m),p.push(_l.x,_l.y,_l.z),p.push(Ml.x,Ml.y,Ml.z)}this.setAttribute("position",new Fe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},oa=class extends io{constructor(e){super(e),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new io().fromJSON(r))}return this}},hv=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=q0(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=(function(f,x,m,y){let v=[],g,_,R,M,w;for(g=0,_=x.length;g<_;g++)R=x[g]*y,M=g<_-1?x[g+1]*y:f.length,w=q0(f,R,M,y,!1),w===w.next&&(w.steiner=!0),v.push(vv(w));for(v.sort(mv),g=0;g<v.length;g++)m=gv(v[g],m);return m})(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let f=t;f<r;f+=t)u=n[f],d=n[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return oo(s,a,t,o,l,p,0),a};function q0(n,e,t,i,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Y0(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Y0(s,n[s],n[s+1],a);return a&&sc(a,a.next)&&(co(a),a=a.next),a}function ls(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!sc(i,i.next)&&Nt(i.prev,i,i.next)!==0)i=i.next;else{if(co(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function oo(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Hu(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(x){let m,y,v,g,_,R,M,w,A=1;do{for(y=x,x=null,_=null,R=0;y;){for(R++,v=y,M=0,m=0;m<A&&(M++,v=v.nextZ,v);m++);for(w=A;M>0||w>0&&v;)M!==0&&(w===0||!v||y.z<=v.z)?(g=y,y=y.nextZ,M--):(g=v,v=v.nextZ,w--),_?_.nextZ=g:x=g,g.prevZ=_,_=g;y=v}_.nextZ=null,A*=2}while(R>1)})(f)})(n,i,r,s);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,s?dv(n,i,r,s):uv(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),co(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?oo(n=pv(ls(n),e,t),e,t,i,r,s,2):a===2&&fv(n,e,t,i,r,s):oo(ls(n),e,t,i,r,s,1);break}}function uv(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Zs(r,o,s,l,a,c,f.x,f.y)&&Nt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function dv(n,e,t,i){let r=n.prev,s=n,a=n.next;if(Nt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,y=Hu(p,f,e,t,i),v=Hu(x,m,e,t,i),g=n.prevZ,_=n.nextZ;for(;g&&g.z>=y&&_&&_.z<=v;){if(g.x>=p&&g.x<=x&&g.y>=f&&g.y<=m&&g!==r&&g!==a&&Zs(o,h,l,u,c,d,g.x,g.y)&&Nt(g.prev,g,g.next)>=0||(g=g.prevZ,_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Zs(o,h,l,u,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;g&&g.z>=y;){if(g.x>=p&&g.x<=x&&g.y>=f&&g.y<=m&&g!==r&&g!==a&&Zs(o,h,l,u,c,d,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Zs(o,h,l,u,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pv(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!sc(r,s)&&Sf(r,i,i.next,s)&&lo(r,s)&&lo(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),co(i),co(i.next),i=n=s),i=i.next}while(i!==n);return ls(i)}function fv(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yv(a,o)){let l=Ef(a,o);return a=ls(a,a.next),l=ls(l,l.next),oo(a,e,t,i,r,s,0),void oo(l,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function mv(n,e){return n.x-e.x}function gv(n,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,x=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Zs(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),lo(o,r)&&(f<x||f===x&&(o.x>a.x||o.x===a.x&&xv(a,o)))&&(a=o,x=f)),o=o.next;while(o!==u);return a})(n,e);if(!t)return e;let i=Ef(t,n);return ls(i,i.next),ls(t,t.next)}function xv(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function Hu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function vv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zs(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function yv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Sf(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(lo(n,e)&&lo(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||sc(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function sc(n,e){return n.x===e.x&&n.y===e.y}function Sf(n,e,t,i){let r=El(Nt(n,e,t)),s=El(Nt(n,e,i)),a=El(Nt(t,i,n)),o=El(Nt(t,i,e));return r!==s&&a!==o||!(r!==0||!Sl(n,t,e))||!(s!==0||!Sl(n,i,e))||!(a!==0||!Sl(t,n,i))||!(o!==0||!Sl(t,e,i))}function Sl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function El(n){return n>0?1:n<0?-1:0}function lo(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function Ef(n,e){let t=new Vu(n.i,n.x,n.y),i=new Vu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Y0(n,e,t,i){let r=new Vu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function co(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Rr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Z0(e),K0(i,e);let a=e.length;t.forEach(Z0);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,K0(i,t[l]);let o=hv(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Z0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function K0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ho=class n extends dt{constructor(e=new oa([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:_v,g,_,R,M,w,A=!1;y&&(g=y.getSpacedPoints(h),A=!0,d=!1,_=y.computeFrenetFrames(h,!1),R=new U,M=new U,w=new U),d||(m=0,p=0,f=0,x=0);let b=o.extractPoints(c),C=b.shape,P=b.holes;if(!Rr.isClockWise(C)){C=C.reverse();for(let O=0,L=P.length;O<L;O++){let k=P[O];Rr.isClockWise(k)&&(P[O]=k.reverse())}}let I=Rr.triangulateShape(C,P),N=C;for(let O=0,L=P.length;O<L;O++){let k=P[O];C=C.concat(k)}function z(O,L,k){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(L,k)}let H=C.length,j=I.length;function K(O,L,k){let E,B,W,Q=O.x-L.x,X=O.y-L.y,ne=k.x-O.x,re=k.y-O.y,ie=Q*Q+X*X,de=Q*re-X*ne;if(Math.abs(de)>Number.EPSILON){let le=Math.sqrt(ie),ge=Math.sqrt(ne*ne+re*re),Pe=L.x-X/le,He=L.y+Q/le,Be=((k.x-re/ge-Pe)*re-(k.y+ne/ge-He)*ne)/(Q*re-X*ne);E=Pe+Q*Be-O.x,B=He+X*Be-O.y;let _e=E*E+B*B;if(_e<=2)return new he(E,B);W=Math.sqrt(_e/2)}else{let le=!1;Q>Number.EPSILON?ne>Number.EPSILON&&(le=!0):Q<-Number.EPSILON?ne<-Number.EPSILON&&(le=!0):Math.sign(X)===Math.sign(re)&&(le=!0),le?(E=-X,B=Q,W=Math.sqrt(ie)):(E=Q,B=X,W=Math.sqrt(ie/2))}return new he(E/W,B/W)}let Y=[];for(let O=0,L=N.length,k=L-1,E=O+1;O<L;O++,k++,E++)k===L&&(k=0),E===L&&(E=0),Y[O]=K(N[O],N[k],N[E]);let ue=[],pe,q=Y.concat();for(let O=0,L=P.length;O<L;O++){let k=P[O];pe=[];for(let E=0,B=k.length,W=B-1,Q=E+1;E<B;E++,W++,Q++)W===B&&(W=0),Q===B&&(Q=0),pe[E]=K(k[E],k[W],k[Q]);ue.push(pe),q=q.concat(pe)}for(let O=0;O<m;O++){let L=O/m,k=p*Math.cos(L*Math.PI/2),E=f*Math.sin(L*Math.PI/2)+x;for(let B=0,W=N.length;B<W;B++){let Q=z(N[B],Y[B],E);ee(Q.x,Q.y,-k)}for(let B=0,W=P.length;B<W;B++){let Q=P[B];pe=ue[B];for(let X=0,ne=Q.length;X<ne;X++){let re=z(Q[X],pe[X],E);ee(re.x,re.y,-k)}}}let J=f+x;for(let O=0;O<H;O++){let L=d?z(C[O],q[O],J):C[O];A?(M.copy(_.normals[0]).multiplyScalar(L.x),R.copy(_.binormals[0]).multiplyScalar(L.y),w.copy(g[0]).add(M).add(R),ee(w.x,w.y,w.z)):ee(L.x,L.y,0)}for(let O=1;O<=h;O++)for(let L=0;L<H;L++){let k=d?z(C[L],q[L],J):C[L];A?(M.copy(_.normals[O]).multiplyScalar(k.x),R.copy(_.binormals[O]).multiplyScalar(k.y),w.copy(g[O]).add(M).add(R),ee(w.x,w.y,w.z)):ee(k.x,k.y,u/h*O)}for(let O=m-1;O>=0;O--){let L=O/m,k=p*Math.cos(L*Math.PI/2),E=f*Math.sin(L*Math.PI/2)+x;for(let B=0,W=N.length;B<W;B++){let Q=z(N[B],Y[B],E);ee(Q.x,Q.y,u+k)}for(let B=0,W=P.length;B<W;B++){let Q=P[B];pe=ue[B];for(let X=0,ne=Q.length;X<ne;X++){let re=z(Q[X],pe[X],E);A?ee(re.x,re.y+g[h-1].y,g[h-1].x+k):ee(re.x,re.y,u+k)}}}function ae(O,L){let k=O.length;for(;--k>=0;){let E=k,B=k-1;B<0&&(B=O.length-1);for(let W=0,Q=h+2*m;W<Q;W++){let X=H*W,ne=H*(W+1);S(L+E+X,L+B+X,L+B+ne,L+E+ne)}}}function ee(O,L,k){l.push(O),l.push(L),l.push(k)}function G(O,L,k){T(O),T(L),T(k);let E=r.length/3,B=v.generateTopUV(i,r,E-3,E-2,E-1);D(B[0]),D(B[1]),D(B[2])}function S(O,L,k,E){T(O),T(L),T(E),T(L),T(k),T(E);let B=r.length/3,W=v.generateSideWallUV(i,r,B-6,B-3,B-2,B-1);D(W[0]),D(W[1]),D(W[3]),D(W[1]),D(W[2]),D(W[3])}function T(O){r.push(l[3*O+0]),r.push(l[3*O+1]),r.push(l[3*O+2])}function D(O){s.push(O.x),s.push(O.y)}(function(){let O=r.length/3;if(d){let L=0,k=H*L;for(let E=0;E<j;E++){let B=I[E];G(B[2]+k,B[1]+k,B[0]+k)}L=h+2*m,k=H*L;for(let E=0;E<j;E++){let B=I[E];G(B[0]+k,B[1]+k,B[2]+k)}}else{for(let L=0;L<j;L++){let k=I[L];G(k[2],k[1],k[0])}for(let L=0;L<j;L++){let k=I[L];G(k[0]+H*h,k[1]+H*h,k[2]+H*h)}}i.addGroup(O,r.length/3-O,0)})(),(function(){let O=r.length/3,L=0;ae(N,L),L+=N.length;for(let k=0,E=P.length;k<E;k++){let B=P[k];ae(B,L),L+=B.length}i.addGroup(O,r.length/3-O,1)})()}this.setAttribute("position",new Fe(r,3)),this.setAttribute("uv",new Fe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Zl[r.type]().fromJSON(r)),new n(i,e.options)}},_v={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],x=e[3*s],m=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(d,1-f),new he(x,1-y)]:[new he(o,1-l),new he(h,1-u),new he(p,1-f),new he(m,1-y)]}},Gu=class n extends os{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},uo=class n extends os{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wu=class n extends dt{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new U,f=new he;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let y=s+m/i*a;p.x=u*Math.cos(y),p.y=u*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let y=0;y<i;y++){let v=y+m,g=v,_=v+i+1,R=v+i+2,M=v+1;o.push(g,_,M),o.push(_,R,M)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xu=class n extends dt{constructor(e=new oa([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Rr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=f.length;m<y;m++){let v=f[m];Rr.isClockWise(v)===!0&&(f[m]=v.reverse())}let x=Rr.triangulateShape(p,f);for(let m=0,y=f.length;m<y;m++){let v=f[m];p=p.concat(v)}for(let m=0,y=p.length;m<y;m++){let v=p[m];r.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let m=0,y=x.length;m<y;m++){let v=x[m],g=v[0]+u,_=v[1]+u,R=v[2]+u;i.push(g,_,R),l+=3}}this.setIndex(i),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(s,3)),this.setAttribute("uv",new Fe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},Yn=class n extends dt{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,p=[],f=[],x=[],m=[];for(let y=0;y<=i;y++){let v=[],g=y/i,_=0;y===0&&a===0?_=.5/t:y===i&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let M=R/t;u.x=-e*Math.cos(r+M*s)*Math.sin(a+g*o),u.y=e*Math.cos(a+g*o),u.z=e*Math.sin(r+M*s)*Math.sin(a+g*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(M+_,1-g),v.push(c++)}h.push(v)}for(let y=0;y<i;y++)for(let v=0;v<t;v++){let g=h[y][v+1],_=h[y][v],R=h[y+1][v],M=h[y+1][v+1];(y!==0||a>0)&&p.push(g,_,M),(y!==i-1||l<Math.PI)&&p.push(_,R,M)}this.setIndex(p),this.setAttribute("position",new Fe(f,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ju=class n extends os{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},la=class n extends dt{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let x=f/r*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let x=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,y=(r+1)*(p-1)+f,v=(r+1)*p+f;a.push(x,m,v),a.push(m,y,v)}this.setIndex(a),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},qu=class n extends dt{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new U,d=new U,p=new U,f=new U,x=new U,m=new U,y=new U;for(let g=0;g<=i;++g){let _=g/i*s*Math.PI*2;v(_,s,a,e,p),v(_+.01,s,a,e,f),m.subVectors(f,p),y.addVectors(f,p),x.crossVectors(m,y),y.crossVectors(x,m),x.normalize(),y.normalize();for(let R=0;R<=r;++R){let M=R/r*Math.PI*2,w=-t*Math.cos(M),A=t*Math.sin(M);u.x=p.x+(w*y.x+A*x.x),u.y=p.y+(w*y.y+A*x.y),u.z=p.z+(w*y.z+A*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(g/i),h.push(R/r)}}for(let g=1;g<=i;g++)for(let _=1;_<=r;_++){let R=(r+1)*(g-1)+(_-1),M=(r+1)*g+(_-1),w=(r+1)*g+_,A=(r+1)*(g-1)+_;o.push(R,M,A),o.push(M,w,A)}function v(g,_,R,M,w){let A=Math.cos(g),b=Math.sin(g),C=R/_*g,P=Math.cos(C);w.x=M*(2+P)*.5*A,w.y=M*(2+P)*b*.5,w.z=M*Math.sin(C)*.5}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Yu=class n extends dt{constructor(e=new ql(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new he,h=new U,u=[],d=[],p=[],f=[];function x(m){h=e.getPointAt(m/t,h);let y=a.normals[m],v=a.binormals[m];for(let g=0;g<=r;g++){let _=g/r*Math.PI*2,R=Math.sin(_),M=-Math.cos(_);l.x=M*y.x+R*v.x,l.y=M*y.y+R*v.y,l.z=M*y.z+R*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)x(m);x(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=r;y++)c.x=m/t,c.y=y/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=r;y++){let v=(r+1)*(m-1)+(y-1),g=(r+1)*m+(y-1),_=(r+1)*m+y,R=(r+1)*(m-1)+y;f.push(v,g,R),f.push(g,_,R)}})()})(),this.setIndex(f),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Zl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zu=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new U,s=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let x=0;x<3;x++){let m=o.getX(p+x),y=o.getX(p+(x+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,y),J0(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),J0(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function J0(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var VM=Object.freeze({__proto__:null,BoxGeometry:Di,CapsuleGeometry:ro,CircleGeometry:as,ConeGeometry:so,CylinderGeometry:ai,DodecahedronGeometry:ao,EdgesGeometry:ku,ExtrudeGeometry:ho,IcosahedronGeometry:Gu,LatheGeometry:ss,OctahedronGeometry:uo,PlaneGeometry:qn,PolyhedronGeometry:os,RingGeometry:Wu,ShapeGeometry:Xu,SphereGeometry:Yn,TetrahedronGeometry:ju,TorusGeometry:la,TorusKnotGeometry:qu,TubeGeometry:Yu,WireframeGeometry:Zu});var rr=class extends is{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bt=class extends rr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Tl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Mv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ca=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ku=class extends ca{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yp,endingEnd:Yp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zp:s=e,o=2*t-i;break;case Kp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zp:a=e,l=2*i-t;break;case Kp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),x=f*f,m=x*f,y=-d*m+2*d*x-d*f,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,g=(-1-p)*m+(1.5+p)*x+.5*f,_=p*m-p*x;for(let R=0;R!==o;++R)s[R]=y*a[h+R]+v*a[c+R]+g*a[l+R]+_*a[u+R];return s}},Ju=class extends ca{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},$u=class extends ca{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tl(t,this.TimeBufferType),this.values=Tl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Tl(e.times,Array),values:Tl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ku(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Il:t=this.InterpolantFactoryMethodDiscrete;break;case mu:t=this.InterpolantFactoryMethodLinear;break;case ah:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Il;case this.InterpolantFactoryMethodLinear:return mu;case this.InterpolantFactoryMethodSmooth:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Mv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ah,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Mi.prototype.TimeBufferType=Float32Array,Mi.prototype.ValueBufferType=Float32Array,Mi.prototype.DefaultInterpolation=mu;var es=class extends Mi{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="bool",es.prototype.ValueBufferType=Array,es.prototype.DefaultInterpolation=Il,es.prototype.InterpolantFactoryMethodLinear=void 0,es.prototype.InterpolantFactoryMethodSmooth=void 0;var Qu=class extends Mi{};Qu.prototype.ValueTypeName="color";var ed=class extends Mi{};ed.prototype.ValueTypeName="number";var td=class extends ca{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Rt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Kl=class extends Mi{InterpolantFactoryMethodLinear(e){return new td(this.times,this.values,this.getValueSize(),e)}};Kl.prototype.ValueTypeName="quaternion",Kl.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Mi{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="string",ts.prototype.ValueBufferType=Array,ts.prototype.DefaultInterpolation=Il,ts.prototype.InterpolantFactoryMethodLinear=void 0,ts.prototype.InterpolantFactoryMethodSmooth=void 0;var nd=class extends Mi{};nd.prototype.ValueTypeName="vector";var id=class{constructor(e,t,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},bv=new id,rd=class{constructor(e){this.manager=e!==void 0?e:bv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,s){i.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};rd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jl=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$l=class extends Jl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zh=new ze,$0=new U,Q0=new U,sd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$0.setFromMatrixPosition(e.matrixWorld),t.position.copy($0),Q0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Q0),t.updateMatrixWorld(),zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var GM=new ze,WM=new U,XM=new U;var ad=class extends sd{constructor(){super(new Bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends Jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new ad}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var jM=new ze,qM=new ze,YM=new ze;var ZM=new U,KM=new Rt,JM=new U,$M=new U;var QM=new U,e2=new Rt,t2=new U,n2=new U;var vd="\\[\\]\\.:\\/",Sv=new RegExp("["+vd+"]","g"),Fh="[^"+vd+"]",Ev="[^"+vd.replace("\\.","")+"]",Tv=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Fh)+/(WCOD+)?/.source.replace("WCOD",Ev)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh)+"$"),wv=["material","materials","bones","map"],Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sv,"")}static parseTrackName(e){let t=Tv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);wv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=class{constructor(n,e,t){let i=t||Lt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray],Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i2=new Float32Array(1);var ef=new ze,fo=class{constructor(e,t,i=0,r=1/0){this.ray=new ir(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ef),this}intersectObject(e,t=!0,i=[]){return od(e,this,i,t),i.sort(tf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)od(e[r],this,i,t);return i.sort(tf),i}};function tf(n,e){return n.distance-e.distance}function od(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)od(s[a],e,t,!0)}}var mo=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var r2=new he;var s2=new U,a2=new U;var o2=new U;var l2=new U,c2=new ze,h2=new ze;var u2=new U,d2=new Me,p2=new Me;var f2=new U,m2=new U,g2=new U;var x2=new U,v2=new to;var y2=new bi;var _2=new U;var Ql=class extends tr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Tf={type:"change"},Md={type:"start"},Af={type:"end"},ac=new ir,wf=new Rn,Av=Math.cos(70*ic.DEG2RAD),sn=new U,On=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_d=1e-6,oc=class extends Ql{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cs.ROTATE,MIDDLE:cs.DOLLY,RIGHT:cs.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Rt,this._lastTargetPosition=new U,this._quat=new Rt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mo,this._sphericalDelta=new mo,this._scale=1,this._panOffset=new U,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new U,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cv.bind(this),this._onPointerDown=Rv.bind(this),this._onPointerUp=Pv.bind(this),this._onContextMenu=zv.bind(this),this._onMouseWheel=Dv.bind(this),this._onKeyDown=Uv.bind(this),this._onTouchStart=Nv.bind(this),this._onTouchMove=Ov.bind(this),this._onMouseDown=Iv.bind(this),this._onMouseMove=Lv.bind(this),this._interceptControlDown=Fv.bind(this),this._interceptControlUp=Bv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tf),this.update(),this.state=yt.NONE}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=On:i>Math.PI&&(i-=On),r<-Math.PI?r+=On:r>Math.PI&&(r-=On),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=sn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ac.origin.copy(this.object.position),ac.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ac.direction))<Av?this.object.lookAt(this.target):(wf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ac.intersectPlane(wf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>_d||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_d||this._lastTargetPosition.distanceToSquared(this.target)>_d?(this.dispatchEvent(Tf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;sn.copy(r).sub(this.target);let s=sn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Rv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Cv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Pv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Af),this.state=yt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Iv(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=yt.DOLLY;break;case cs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=yt.ROTATE}break;case cs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Md)}function Lv(n){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Dv(n){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(n.preventDefault(),this.dispatchEvent(Md),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Af))}function Uv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Nv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=yt.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=yt.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Md)}function Ov(n){switch(this._trackPointer(n),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=yt.NONE}}function zv(n){this.enabled!==!1&&n.preventDefault()}function Fv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rf=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),bd=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var sr=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},Sd={ceramic:{id:"ceramic",label:"\u9676\u74F7\u76D8",restitution:.44,friction:.78,roughness:.24,clearcoat:.85,clearcoatRoughness:.12,metalness:.02,color:16709887},wood:{id:"wood",label:"\u80E1\u6843\u6728",restitution:.34,friction:.72,roughness:.58,clearcoat:.22,clearcoatRoughness:.45,metalness:0,color:16777215},silicone:{id:"silicone",label:"\u7845\u80F6\u57AB",restitution:.16,friction:.52,roughness:.74,clearcoat:.04,clearcoatRoughness:.7,metalness:0,color:16777215}};function Ed(n,e,t){let i=1-.12*n*n,r=n*1.48,s=e*.74*i+.14*(n*n-.35),a=t*.78*i,o=1+.025*Math.sin(n*16+t*9)*Math.cos(e*12),l=s+.46;return s=-.46+.625*l+.375*Math.sqrt(l*l+.015),[r*o,s,a*o]}function Cf(n,e,t){let i=h=>h.map(u=>Math.pow(Math.max(.01,Math.min(1,u)),2.2)),r=sr((e-.15)/.75),s=sr(Math.abs(n)/1.4),a=.05*Math.sin(n*11+t*9)*Math.cos(e*10),o=.56-.14*r-.1*s+a,l=.23-.07*r-.04*s+a*.5,c=.28-.06*r+.02*s+a*.4;return i([o,l,c])}function Pf(n){return n(256,73,(e,t,i)=>{let r=.5+.5*Math.sin(e*10+t*7)*Math.cos(i*9+e*5);return[248-10*r,184-18*r,52-14*r]})}function Td(n,e,t){let i=1;if(e>-.1){let l=(n+t)*5.2,c=(n-t)*5.2,h=Math.abs(Math.sin(l))*Math.abs(Math.sin(c)),u=sr((e+.05)/.45);i+=.055*u*Math.pow(h,.55)}let r=n*1.18*i,s=e*.72*i,a=t*1.18*i,o=s+.44;return s=-.44+.625*o+.375*Math.sqrt(o*o+.016),[r,s,a]}function If(n,e,t){let i=u=>u.map(d=>Math.pow(Math.max(.01,Math.min(1,d)),2.2)),r=(n+t)*5.2,s=(n-t)*5.2,a=1-sr(Math.min(Math.abs(Math.sin(r)),Math.abs(Math.sin(s)))*4),o=sr((e-.2)/.7),l=.96-.06*o+.04*a,c=.72-.14*o+.16*a,h=.32-.1*o+.22*a;return i([l,c,h])}function Lf(n){return n(256,79,(e,t,i)=>{let r=.5+.5*Math.sin(e*12+i*8)*Math.sin(t*10);return[255-6*r,232-12*r,168-16*r]})}function wd(n,e,t){let i=t<-.2?.18*Math.pow((-t-.2)/.8,1.5):0,r=e>0?.09*Math.exp(-(n*n)/.05)*sr((e+.1)*2)*(1-Math.abs(t)*.4):0,s=1+i-r,a=n*1.18*s,o=e*.68*s,l=t*1.14*s,c=o+.42;return o=-.42+.64*c+.36*Math.sqrt(c*c+.014),[a,o,l]}function Df(n,e,t){let i=l=>l.map(c=>Math.pow(Math.max(.01,Math.min(1,c)),2.2)),r=sr((e-.25)/.85)*.85+sr((t+.2)/1.2)*.15,s=1,a=.94-.38*r,o=.9-.32*r;return i([s,a,o])}function Uf(n){return n(256,83,(e,t,i)=>{let r=sr((t+.2)/1),s=.5+.5*Math.sin(e*9+i*9);return[255,224-46*r-8*s,214-42*r-8*s]})}var Ad={shape:"crisp",coreColor:"#ff96b2",marbleColor:"#fff0c8",coreStyle:"marble",juiceColor:"#ff9d24",waxColor:"#fffaf5",waxLayers:2,waxClear:.35,topping:"sprinkles"};function Nf(n,e,t){let r=document.createElement("canvas");r.width=r.height=512;let s=r.getContext("2d");s.fillStyle=n,s.fillRect(0,0,512,512);let a=41,o=()=>(a=a*16807%2147483647)/2147483647;if(t){for(let c=0;c<16;c++){s.strokeStyle=e,s.globalAlpha=.42+o()*.35,s.lineWidth=14+o()*28,s.lineCap="round",s.beginPath();let h=o()*512;s.moveTo(-20,h),s.bezierCurveTo(512*.33,h+(o()-.5)*180,512*.66,h+(o()-.5)*180,532,h+(o()-.5)*120),s.stroke()}s.globalAlpha=1}for(let c=0;c<4200;c++)s.fillStyle=o()<.5?"rgba(255,255,255,0.07)":"rgba(60,30,50,0.05)",s.beginPath(),s.arc(o()*512,o()*512,1+o()*2.2,0,Math.PI*2),s.fill();let l=new vt(r);return l.colorSpace=ut,l.anisotropy=8,l}var Wt=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},ds=n=>n.map(e=>Math.pow(Math.max(.01,Math.min(1,e)),2.2));function Of(n){let e=new rs;e.background=new Me(2958108);let t=new Ne(new Yn(18,24,16),new ri({color:4864816,side:ec}));e.add(t);let i=new Ne(new qn(7.2,6.2),new ri({color:new Me(3.6,3.35,3),side:Zn}));i.position.set(-5.4,6.8,3.6),i.lookAt(0,0,0),e.add(i);let r=new Ne(new as(3.4,24),new ri({color:new Me(2.4,2.02,1.62),side:Zn}));r.position.set(6.2,4.2,-2.6),r.lookAt(0,0,0),e.add(r);let s=new Ne(new qn(24,24),new ri({color:8084288,side:Zn}));s.position.set(0,-3.5,0),s.rotation.x=-Math.PI*.5,e.add(s);let a=n.fromScene(e,.04);return e.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),a.texture}var lc=null;function zf(){if(lc)return lc;let n=512,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=document.createElement("canvas");i.width=i.height=n;let r=i.getContext("2d"),s=137,a=()=>(s=s*16807%2147483647)/2147483647;t.fillStyle="#808080",t.fillRect(0,0,n,n),r.fillStyle="#626262",r.fillRect(0,0,n,n);for(let c=0;c<32;c++){let h=a()*n,u=a()*n,d=16+a()*34,p=80+a()*210,f=t.createRadialGradient(h,u,2,h,u+p*.3,d*1.4);f.addColorStop(0,"rgba(205,205,205,0.14)"),f.addColorStop(1,"rgba(128,128,128,0)"),t.fillStyle=f,t.beginPath(),t.ellipse(h,u+p*.25,d,p*.5,0,0,Math.PI*2),t.fill()}for(let c=0;c<1800;c++){let h=a()*n,u=a()*n,d=.7+a()*1.8,p=a()<.52;t.fillStyle=p?"rgba(195,195,195,0.07)":"rgba(78,78,78,0.06)",t.beginPath(),t.arc(h,u,d,0,Math.PI*2),t.fill(),r.fillStyle=p?"rgba(130,130,130,0.09)":"rgba(65,65,65,0.08)",r.beginPath(),r.arc(h,u,d*1.1,0,Math.PI*2),r.fill()}let o=new vt(e);o.wrapS=o.wrapT=ii,o.repeat.set(2,2),o.anisotropy=4;let l=new vt(i);return l.wrapS=l.wrapT=ii,l.repeat.set(2,2),l.anisotropy=4,lc={bumpMap:o,roughnessMap:l},lc}var cc=null;function Ff(){if(cc)return cc;let n=512,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=document.createElement("canvas");i.width=i.height=n;let r=i.getContext("2d"),s=521,a=()=>(s=s*16807%2147483647)/2147483647;t.fillStyle="#808080",t.fillRect(0,0,n,n),r.fillStyle="#383838",r.fillRect(0,0,n,n);for(let c=0;c<1600;c++){let h=a()*n,u=a()*n,d=60+a()*240,p=a()<.5;t.strokeStyle=p?"rgba(215,215,215,0.16)":"rgba(52,52,52,0.16)",t.lineWidth=.7+a()*1.1,t.beginPath(),t.moveTo(u,h),t.lineTo(u+d,h+(a()-.5)*1.4),t.stroke(),r.strokeStyle=p?"rgba(92,92,92,0.20)":"rgba(30,30,30,0.18)",r.lineWidth=1,r.beginPath(),r.moveTo(u,h),r.lineTo(u+d,h+(a()-.5)*1.4),r.stroke()}for(let c=0;c<420;c++){let h=a()*n,u=a()*n,d=1.2+a()*3;t.fillStyle=a()<.5?"rgba(185,185,185,0.08)":"rgba(85,85,85,0.08)",t.beginPath(),t.arc(h,u,d,0,Math.PI*2),t.fill()}let o=new vt(e);o.wrapS=o.wrapT=ii,o.repeat.set(2.5,2.5),o.anisotropy=8;let l=new vt(i);return l.wrapS=l.wrapT=ii,l.repeat.set(2.5,2.5),l.anisotropy=8,cc={bumpMap:o,roughnessMap:l},cc}var hc=null;function Bf(){if(hc)return hc;let n=512,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=document.createElement("canvas");i.width=i.height=n;let r=i.getContext("2d"),s=t.createImageData(n,n),a=r.createImageData(n,n),o=s.data,l=a.data,c=Math.PI*2;for(let d=0;d<n;d++){let p=d/n,f=p*c,x=Math.sin(f*2+.4)*.22+Math.sin(f*5-1.1)*.08;for(let m=0;m<n;m++){let v=m/n*c,g=Math.sin(v*1+f*2+.3)*.35+Math.sin(v*2-f*1+1.7)*.18+Math.cos(v*3+f*3-.8)*.07,_=(p+x*.08+g*.065)*c,R=Math.sin(_*11)*.5+.5,M=Math.sin(_*23+Math.sin(v*2)*.9)*.5+.5,w=Math.sin(_*59+Math.cos(v*4+f*2)*.7)*.5+.5,A=Math.sin(v*9+f*83)*Math.sin(v*17-f*41),b=A>.78?-.09:A<-.82?.05:0,C=R*.58+M*.27+w*.15+b,P=Math.max(0,Math.min(1,C)),I=Math.round(162+P*42),N=Math.round(122+P*38),z=Math.round(86+P*30),H=(d*n+m)*4;o[H]=I,o[H+1]=N,o[H+2]=z,o[H+3]=255;let j=Math.round(114+P*28);l[H]=j,l[H+1]=j,l[H+2]=j,l[H+3]=255}}t.putImageData(s,0,0),r.putImageData(a,0,0);let h=new vt(e);h.colorSpace=ut,h.wrapS=h.wrapT=ii,h.repeat.set(8.5,8.5),h.anisotropy=8;let u=new vt(i);return u.wrapS=u.wrapT=ii,u.repeat.set(8.5,8.5),u.anisotropy=4,hc={map:h,bumpMap:u},hc}var uc=null;function kf(){if(uc)return uc;let n=384,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d");t.fillStyle="#f5f2ec",t.fillRect(0,0,n,n);let i=(c,h,u,d,p,f)=>{t.save(),t.translate(c,h),t.rotate(p);let x=t.createRadialGradient(0,0,0,0,0,Math.max(u,d));x.addColorStop(0,`rgba(28, 20, 14, ${f})`),x.addColorStop(.55,`rgba(34, 24, 16, ${f*.72})`),x.addColorStop(1,"rgba(34, 24, 16, 0)"),t.fillStyle=x,t.scale(u/Math.max(u,d),d/Math.max(u,d)),t.beginPath(),t.arc(0,0,Math.max(u,d),0,Math.PI*2),t.fill(),t.restore()},r=(c,h,u,d,p,f,x,m)=>{let y=m,v=()=>(y=y*16807%2147483647)/2147483647;for(let g=0;g<3;g++)t.strokeStyle=`rgba(32, 22, 14, ${.14-g*.03})`,t.lineWidth=7+g*7,t.lineCap="round",t.beginPath(),t.moveTo(c,h),t.quadraticCurveTo(p,f,u,d),t.stroke();for(let g=0;g<x;g++){let _=.06+g/x*.92,R=1-_,M=R*R*c+2*R*_*p+_*_*u,w=R*R*h+2*R*_*f+_*_*d,A=2*R*(p-c)+2*_*(u-p),b=2*R*(f-h)+2*_*(d-f),C=Math.atan2(b,A),P=g%2===0?1:-1,I=14+v()*26,N=M+Math.cos(C+P*1.15)*I,z=w+Math.sin(C+P*1.15)*I,H=18+v()*20,j=9+v()*9,K=C+P*(.55+v()*.65);i(N,z,H,j,K,.36+v()*.24)}};r(-24,52,185,138,78,86,16,101),r(20,-18,165,108,108,36,13,211),r(n+24,48,225,152,310,88,15,307),r(n+18,228,210,326,304,286,15,409),r(-18,275,158,365,72,318,14,503),r(130,n+20,275,295,210,355,12,607);let s=719,a=()=>(s=s*16807%2147483647)/2147483647;for(let c=0;c<24;c++){let h=a()*n,u=a()*n;Math.hypot(h-n*.5,u-n*.5)<n*.19||i(h,u,16+a()*24,10+a()*14,a()*Math.PI,.22+a()*.18)}let o=[[n*.48,n*.47,88,.55],[n*.34,n*.36,52,.42],[n*.62,n*.56,58,.4],[n*.26,n*.62,44,.36],[n*.72,n*.34,48,.36]];for(let[c,h,u,d]of o){let p=t.createRadialGradient(c,h,0,c,h,u);p.addColorStop(0,`rgba(255, 252, 244, ${d})`),p.addColorStop(.6,`rgba(255, 248, 234, ${d*.45})`),p.addColorStop(1,"rgba(255, 248, 234, 0)"),t.fillStyle=p,t.beginPath(),t.arc(c,h,u,0,Math.PI*2),t.fill()}let l=new vt(e);return l.wrapS=l.wrapT=Ka,l.minFilter=ni,l.magFilter=ni,uc=l,uc}var dc=null;function kv(){if(dc)return dc;let n=512,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,n,n);let i=(o,l,c,h,u,d,p,f)=>{let x=t.createLinearGradient(o,l,u,d);x.addColorStop(0,"rgba(128,128,128,0)"),x.addColorStop(.32,`rgba(${128+f},${128+f},${128+f},0.58)`),x.addColorStop(.68,`rgba(${128-f},${128-f},${128-f},0.50)`),x.addColorStop(1,"rgba(128,128,128,0)"),t.strokeStyle=x,t.lineWidth=p,t.lineCap="round",t.beginPath(),t.moveTo(o,l),t.quadraticCurveTo(c,h,u,d),t.stroke()};i(52,56,118,96,194,174,14,78),i(68,48,138,76,214,130,9,58),i(48,92,92,152,148,218,10,56),i(n-52,54,n-120,98,n-192,176,15,78),i(n-72,48,n-142,78,n-216,132,9,56),i(n-48,96,n-94,154,n-150,220,10,54),i(54,n-56,118,n-100,196,n-176,14,74),i(74,n-48,144,n-82,218,n-134,9,54),i(n-54,n-54,n-116,n-98,n-194,n-174,15,76),i(n-74,n-48,n-142,n-80,n-216,n-136,9,54),i(112,132,248,162,n-118,214,18,36),i(118,n-166,260,n-144,n-108,n-116,18,34);let r=21,s=26;t.lineWidth=1.6;for(let o=r+3;o<=n-r-3;o+=4)t.strokeStyle=o%8<4?"rgba(232,232,232,0.72)":"rgba(52,52,52,0.58)",t.beginPath(),t.moveTo(o,r),t.lineTo(o,r+s),t.stroke(),t.beginPath(),t.moveTo(o,n-r-s),t.lineTo(o,n-r),t.stroke();for(let o=r+s;o<=n-r-s;o+=4)t.strokeStyle=o%8<4?"rgba(232,232,232,0.72)":"rgba(52,52,52,0.58)",t.beginPath(),t.moveTo(r,o),t.lineTo(r+s,o),t.stroke(),t.beginPath(),t.moveTo(n-r-s,o),t.lineTo(n-r,o),t.stroke();let a=new vt(e);return a.anisotropy=8,dc=a,dc}function Hf(n,e,t,i,r=!1){let s=t,a=t,o=e-t*2,l=e-t*2,c=s+o,h=a+l;n.save(),n.fillStyle=r?"rgba(255, 250, 244, 0.28)":"rgba(255, 252, 248, 0.36)",n.beginPath(),n.roundRect(s,a,o,l,8),n.rect(s+i,a+i,o-i*2,l-i*2),n.fill("evenodd");let u=8;n.lineWidth=2.4;for(let p=s+6;p<=c-6;p+=u)n.strokeStyle=r?"rgba(255, 255, 255, 0.42)":"rgba(255, 255, 255, 0.66)",n.beginPath(),n.moveTo(p,a+4),n.lineTo(p,a+i-4),n.moveTo(p,h-i+4),n.lineTo(p,h-4),n.stroke(),n.strokeStyle=r?"rgba(84, 58, 34, 0.22)":"rgba(76, 52, 32, 0.30)",n.beginPath(),n.moveTo(p+3.5,a+4),n.lineTo(p+3.5,a+i-4),n.moveTo(p+3.5,h-i+4),n.lineTo(p+3.5,h-4),n.stroke();for(let p=a+6;p<=h-6;p+=u)n.strokeStyle=r?"rgba(255, 255, 255, 0.42)":"rgba(255, 255, 255, 0.66)",n.beginPath(),n.moveTo(s+4,p),n.lineTo(s+i-4,p),n.moveTo(c-i+4,p),n.lineTo(c-4,p),n.stroke(),n.strokeStyle=r?"rgba(84, 58, 34, 0.22)":"rgba(76, 52, 32, 0.30)",n.beginPath(),n.moveTo(s+4,p+3.5),n.lineTo(s+i-4,p+3.5),n.moveTo(c-i+4,p+3.5),n.lineTo(c-4,p+3.5),n.stroke();n.strokeStyle=r?"rgba(255, 255, 255, 0.48)":"rgba(255, 255, 255, 0.76)",n.lineWidth=2.4,n.beginPath(),n.roundRect(s+i,a+i,o-i*2,l-i*2,4),n.stroke(),n.strokeStyle="rgba(74, 50, 30, 0.34)",n.lineWidth=1.5,n.beginPath(),n.roundRect(s+i+2,a+i+2,o-i*2-4,l-i*2-4,3),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.90)",n.lineWidth=3,n.beginPath(),n.roundRect(s,a,o,l,8),n.stroke(),n.strokeStyle="rgba(66, 44, 24, 0.42)",n.lineWidth=1.8,n.beginPath(),n.roundRect(s-1.5,a-1.5,o+3,l+3,9),n.stroke();let d=(p,f,x)=>{n.fillStyle="rgba(68, 46, 26, 0.36)",n.beginPath(),n.moveTo(p,f-7),n.lineTo(p+x*13,f),n.lineTo(p,f+7),n.closePath(),n.fill()};d(s,a+108,1),d(c,a+108,-1),n.restore()}function Hv(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),i=42,r=52,s=i,a=i,o=1024-i*2,l=1024-i*2;t.save(),t.shadowColor="rgba(42, 22, 8, 0.32)",t.shadowBlur=24,t.shadowOffsetX=8,t.shadowOffsetY=14,t.fillStyle="rgba(255, 252, 248, 0.06)",t.beginPath(),t.roundRect(s,a,o,l,8),t.fill(),t.restore();let c=t.createLinearGradient(s,a,s+o,a+l);c.addColorStop(0,"rgba(255, 255, 255, 0.09)"),c.addColorStop(.5,"rgba(255, 253, 250, 0.045)"),c.addColorStop(1,"rgba(255, 255, 255, 0.10)"),t.fillStyle=c,t.beginPath(),t.roundRect(s,a,o,l,8),t.fill(),Hf(t,1024,i,r,!0);let h=new vt(e);return h.colorSpace=ut,h.anisotropy=8,h}function Vv(n,e){(n.width!==1024||n.height!==1024)&&(n.width=n.height=1024);let i=n.getContext("2d");i.clearRect(0,0,1024,1024);let r=42,s=52,a=r,o=r,l=1024-r*2,c=1024-r*2,h=1024*.5,u=1024*.5;i.save(),i.beginPath(),i.roundRect(a,o,l,c,8);let d=i.createRadialGradient(h,u,1024*.12,h,u,1024*.48);if(d.addColorStop(0,"rgba(255, 255, 255, 0.004)"),d.addColorStop(.75,"rgba(255, 255, 255, 0.016)"),d.addColorStop(1,"rgba(255, 252, 248, 0.065)"),i.fillStyle=d,i.fill(),i.clip(),e){i.save(),i.globalAlpha=.74,i.textAlign="center",i.textBaseline="middle",i.font='900 42px "Songti SC", "STSong", "Noto Serif SC", "PingFang SC", serif',i.lineWidth=4,i.strokeStyle="rgba(255, 250, 242, 0.48)",i.strokeText(e.labelCn,494,788.48),i.fillStyle="#332419",i.fillText(e.labelCn,494,788.48),i.font="700 14px -apple-system, BlinkMacSystemFont, sans-serif",i.fillStyle="rgba(62, 44, 30, 0.76)",i.fillText(`\u2014\u2014  ${e.labelEn}  \u2014\u2014`,494,788.48+32);let x=512+(e.labelCn.length>=4?84:62),m=788.48-2;i.save(),i.translate(x,m),i.rotate(-.07),i.strokeStyle="#a82c24",i.lineWidth=2.6,i.fillStyle="rgba(255, 248, 240, 0.42)",i.beginPath(),i.roundRect(-14,-25,28,50,4),i.fill(),i.stroke(),i.font='800 16px "Songti SC", "STSong", serif',i.fillStyle="#a82c24",i.fillText(e.stamp[0]||"\u8106",0,-10),i.fillText(e.stamp[1]||"\u76AE",0,10),i.restore(),i.restore()}i.restore(),Hf(i,1024,r,s,!1)}function Cd(n,e,t){let i=1-.14*n-.04*n*n,r=n*1.44,s=e*.68*i,a=t*1.06*i,o=s+.42;return s=-.42+.68*o+.32*Math.sqrt(o*o+.014),[r,s,a]}function Vf(n,e,t){let r=Math.sin(n*74+t*82+e*60)*Math.cos(t*68-n*71)>.9?.055:0,s=.02*Math.sin(n*12+t*10),a=Wt((e-.1)/.85),o=.63+.06*a-r+s,l=.85+.04*a-r+s,c=.79+.04*a-r+s;return ds([o,l,c])}function Gf(n){return n(256,101,(e,t,i)=>{let r=Math.exp(-(e*e+i*i)*3)*Wt((t+.3)*1.4),s=.5+.5*Math.sin(e*6+i*6);return[253-2*s,250-16*r-2*s,242-52*r-2*s]})}function Pd(n,e,t){let i=[-.94,0,.94],r=.54,s=.25;for(let h=0;h<3;h++){let u=i[h],d=n*u,p=d*d-(u*u-r*r);if(p>0){let f=d+Math.sqrt(p);f>s&&(s=f)}}let a=n*s,o=e*s*.86,l=t*s*.96,c=o+.42;return o=-.42+.66*c+.34*Math.sqrt(c*c+.01),[a,o,l]}function Wf(n,e,t){let i=Math.exp(-Math.pow((n-.47)/.14,2)),r=Math.exp(-Math.pow((n+.47)/.14,2)),s=Math.max(i,r),a=Math.sin(n*46+e*39+t*41)>.86?.12:0,o=.98,l=.84-.16*s+a,c=.56-.22*s+a*.7;return ds([o,l,c])}function Xf(n){return n(256,107,(e,t,i)=>{let r=Math.sin(e*54+t*48)*Math.cos(i*52)>.85?1:0,s=.5+.5*Math.sin(t*7+e*5);return[204-18*s+24*r,26+10*s+32*r,34+8*s+24*r]})}function Id(n,e,t){let i=Math.atan2(t,n),r=e<.05?.02*Math.sin(i*8)*Wt((.05-e)*2.5):0,s=1+.07*(1-e*e)+r,a=n*1.26*s,o=e*.72,l=t*1.22*s,c=o+.44;return o=-.44+.64*c+.36*Math.sqrt(c*c+.014),[a,o,l]}function jf(n,e,t){let i=Math.hypot(n,t),r=Wt((e-.56)/.36)*(1-Wt((i-.3)/.62)),s=.03*Math.sin(n*58+t*52)*Math.cos(e*44),a=Math.max(0,Math.min(1,r+s*2.2*r)),o=.98*(1-a)+.28*a+s*.35,l=.97*(1-a)+.58*a+s*.35,c=.94*(1-a)+.2*a+s*.25;return ds([o,l,c])}function qf(n){return n(256,113,(e,t,i)=>{let r=.5+.5*Math.sin(e*10+i*8+Math.sin(t*9));return[96+32*r,162+26*r,76+22*r]})}function Ld(n,e,t){let r=Math.abs(n),s=Math.abs(e),a=Math.abs(t),o=Math.pow(Math.pow(r,11)+Math.pow(s,11)+Math.pow(a,11),1/11)||1,l=n/o,c=e/o,h=t/o,u=1-.2*Wt((c+.55)/1.55),d=l*1.46*u,p=c*.54,f=h*.84*u,x=p+.38;return p=-.38+.68*x+.32*Math.sqrt(x*x+.008),[d,p,f]}function Yf(n,e,t){let i=Wt((e-.55)/.35),r=Wt((Math.abs(n)/1.18+Math.abs(t)/.66)*.52),s=.025*Math.sin(n*48+t*12),a=.98-.03*(1-i)+s,o=.77+.1*i+.04*r+s*.7,l=.24+.12*i+.06*r;return ds([a,o,l])}function Zf(n){return n(256,127,(e,t,i)=>{let r=.5+.5*Math.sin(e*11+i*9+t*7);return[255,214-18*r,92-20*r]})}function Kf(n,e,t){let r=Math.abs(n),s=Math.abs(e),a=Math.abs(t),o=Math.pow(Math.pow(r,10)+Math.pow(s,10)+Math.pow(a,10),1/10)||1,l=n/o,c=e/o,h=t/o,u=l*1.42,d=h*.96,p=c*.44;if(c>.1){let x=Math.abs(Math.sin(l*Math.PI*1.5)),m=Math.abs(Math.sin(h*Math.PI*1)),y=Wt((x-.14)/.22)*Wt((m-.14)/.22);p+=.08*y*Wt((c-.1)/.5)}let f=p+.34;return p=-.34+.68*f+.32*Math.sqrt(f*f+.008),[u,p,d]}function Jf(n,e,t){let i=Math.abs(Math.sin(n*Math.PI*1.5)),r=Math.abs(Math.sin(t*Math.PI*1)),s=1-Wt(Math.min(i,r)*4.5),a=e>.35&&Math.sin(n*16+t*22+Math.sin(n*7)*2)>.9?1:0,o=.26-.07*s+.28*a,l=.16-.05*s+.42*a,c=.11-.03*s+.12*a;return ds([o,l,c])}function $f(n){return n(256,131,(e,t,i)=>{let r=.5+.5*Math.sin(e*16+i*14)*Math.cos(t*12),s=Math.sin(e*48+i*52+t*39)>.72?1:0;return[128+30*r+48*s,192+24*r+26*s,78+20*r+18*s]})}function Qf(n,e,t){let i=1+.1*n-.06*n*n,r=1+.022*Math.cos(Math.atan2(t,e)*5)*(1-n*n),s=n*1.32*r,a=e*.66*i*r,o=t*1.12*i*r,l=a+.4;return a=-.4+.66*l+.34*Math.sqrt(l*l+.014),[s,a,o]}function em(n,e,t){let i=Wt((e+.1)*1.2)*Wt((n+.4)*.9),r=Math.sin(n*64+t*58+e*50)>.88?-.05:0,s=.52+.24*i+r,a=.84+.08*i+r,o=.34+.06*i+r;return ds([s,a,o])}function tm(n){return n(256,137,(e,t,i)=>{let r=Math.exp(-(e*e+i*i)*1.8),s=Math.sin(e*54+i*48+t*42)>.91&&r>.35?1:0;return[246-12*(1-r)+6*s,106+78*(1-r)+95*s,128+64*(1-r)+52*s]})}function nm(n,e,t){let i=n*1.26,r=t*1.16,s=e*.52;if(e>0){let o=Math.exp(-(n*n/.16+(t-.18)*(t-.18)/.11)),l=[[-.58,-.26],[-.2,-.48],[.2,-.48],[.58,-.26]],c=0;for(let[h,u]of l)c=Math.max(c,Math.exp(-((n-h)*(n-h)+(t-u)*(t-u))/.042));s+=(.18*o+.15*c)*Wt(e/.45)}let a=s+.36;return s=-.36+.66*a+.34*Math.sqrt(a*a+.012),[i,s,r]}function im(n,e,t){let i=0;if(e>.08){let o=Math.exp(-(n*n/.14+(t-.18)*(t-.18)/.095)),l=[[-.58,-.26],[-.2,-.48],[.2,-.48],[.58,-.26]],c=0;for(let[h,u]of l)c=Math.max(c,Math.exp(-((n-h)*(n-h)+(t-u)*(t-u))/.036));i=Wt((Math.max(o,c)-.32)/.36)*Wt((e-.08)/.25)}let r=.98*(1-i)+.99*i,s=.96*(1-i)+.66*i,a=.94*(1-i)+.74*i;return ds([r,s,a])}function rm(n){return n(256,139,(e,t,i)=>{let r=.5+.5*Math.sin(e*9+i*9+t*6);return[255,206+24*r,220+20*r]})}function Gv(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=document.createElement("canvas");t.width=512,t.height=256;let i=t.getContext("2d"),r=e.createLinearGradient(0,0,512,256);r.addColorStop(0,"#ffe88c"),r.addColorStop(.45,"#f2ba34"),r.addColorStop(.75,"#e0a222"),r.addColorStop(1,"#c88614"),e.fillStyle=r,e.fillRect(0,0,512,256),i.fillStyle="#909090",i.fillRect(0,0,512,256);let s=337,a=()=>(s=s*16807%2147483647)/2147483647;for(let h=0;h<480;h++){let u=a()*256,d=a()*440,p=40+a()*140;e.strokeStyle=a()<.5?"rgba(255,248,200,0.16)":"rgba(130,78,10,0.12)",e.lineWidth=1,e.beginPath(),e.moveTo(d,u),e.lineTo(d+p,u),e.stroke(),i.strokeStyle=a()<.5?"rgba(200,200,200,0.18)":"rgba(80,80,80,0.18)",i.lineWidth=1,i.beginPath(),i.moveTo(d,u),i.lineTo(d+p,u),i.stroke()}e.strokeStyle="rgba(116, 62, 6, 0.85)",e.lineWidth=10,e.strokeRect(20,20,472,216),e.strokeStyle="rgba(255, 248, 206, 0.80)",e.lineWidth=4,e.strokeRect(28,28,456,200),i.strokeStyle="#383838",i.lineWidth=10,i.strokeRect(20,20,472,216),i.strokeStyle="#dcdcdc",i.lineWidth=4,i.strokeRect(28,28,456,200),e.textAlign="center",e.textBaseline="middle",i.textAlign="center",i.textBaseline="middle";let o=(h,u,d,p)=>{e.font=p,e.fillStyle="rgba(255, 248, 205, 0.82)",e.fillText(h,u+2,d+2),e.fillStyle="rgba(104, 54, 4, 0.94)",e.fillText(h,u,d),i.font=p,i.fillStyle="#e0e0e0",i.fillText(h,u+1.5,d+1.5),i.fillStyle="#282828",i.fillText(h,u,d)};o("\u8DB3\u91D1 \xB7 \u8106\u76AE\u66B4\u5BCC",256,68,'900 32px "PingFang SC","Microsoft YaHei",sans-serif'),o("AU 999.9",256,134,"900 66px Georgia, serif"),o("NET WT 1000g  \xB7  \u767C",256,198,'800 28px "PingFang SC","Microsoft YaHei",sans-serif');let l=new vt(n);l.colorSpace=ut,l.anisotropy=8;let c=new vt(t);return c.anisotropy=8,{map:l,bumpMap:c}}var Rd={boiledegg:{rx:1.24,rz:1.18,peak:1.28,p:2.3},tanghulu:{rx:1.56,rz:.78,peak:.98,p:3},mochi:{rx:1.38,rz:1.34,peak:1.26,p:2.4},goldbar:{rx:1.54,rz:.98,peak:1.06,p:3.4},sweetpotato:{rx:1.52,rz:.88,peak:.98,p:2.8},pineapplebun:{rx:1.38,rz:1.34,peak:1.24,p:2.4},peach:{rx:1.32,rz:1.28,peak:1.3,p:2.3},dubaichoc:{rx:1.52,rz:1.08,peak:.98,p:3.4},guava:{rx:1.4,rz:1.24,peak:1.2,p:2.4},catpaw:{rx:1.36,rz:1.26,peak:1.1,p:2.6}},sm=Rd.boiledegg;function Pr(n,e){let t=n/1.76,i=e/1.76,r=Math.max(Math.abs(t),Math.abs(i));if(r>=1)return .018;let s=sm,a=Math.pow(Math.pow(Math.abs(n)/s.rx,s.p)+Math.pow(Math.abs(e)/s.rz,s.p),1/s.p),o=Math.exp(-Math.pow(a,3)*1.15),l=Wt((1-r)/.22);return .018+s.peak*o*l}function am(n,e=!1){let t=new Qt;n.add(t);let i=new Qt,r=new Qt;r.position.set(0,.44,0);let s=new rr({color:14464120,roughness:.62,metalness:0}),a=new Ne(new ai(.034,.04,3.15,16),s);a.rotation.z=Math.PI*.5,a.position.set(.14,0,0),a.castShadow=!0,r.add(a);let o=new Ne(new so(.034,.2,16),s);o.rotation.z=Math.PI*.5,o.position.set(-1.52,0,0),r.add(o),i.add(r);let l=new Yn(.025,8,6);l.scale(1.6,.55,.9);let c=new rr({color:16774358,roughness:.42}),h=36,u=new Mn(l,c,h);u.frustumCulled=!1;let d=new en,p=new Int32Array(h).fill(-1),f=new Float32Array(h*3),x=!1,m=77,y=()=>(m=m*16807%2147483647)/2147483647;for(let E=0;E<h;E++)f[E*3]=y()*Math.PI,f[E*3+1]=y()*Math.PI*2,f[E*3+2]=y()*Math.PI;i.add(u),i.visible=!1,t.add(i);let v=new Qt,g=Gv(),_=new bt({map:g.map,bumpMap:g.bumpMap,bumpScale:.026,metalness:.86,roughness:.17,clearcoat:.92,clearcoatRoughness:.1,envMapIntensity:1.55,transparent:!0,opacity:1,polygonOffset:!0,polygonOffsetFactor:-2}),R=new Ne(new qn(1.94,1.02),_);R.rotation.x=-Math.PI*.5,R.position.set(0,.96,0),v.add(R),v.visible=!1,t.add(v);let M=4.36,w=kv(),A=Hv(),b=new qn(M,M,1,1);b.rotateX(-Math.PI*.5);let C=new bt({map:A,bumpMap:w,bumpScale:.016,transparent:!0,opacity:1,roughness:.1,metalness:0,clearcoat:.9,clearcoatRoughness:.06,envMapIntensity:1.25,depthWrite:!1}),P=new Ne(b,C);P.position.y=.008,P.renderOrder=1,t.add(P);let I=document.createElement("canvas");I.width=I.height=1024;let N=new vt(I);N.colorSpace=ut,N.anisotropy=8;let z=e?32:46,H=new qn(M,M,z,z);H.rotateX(-Math.PI*.5);let j=H.attributes.position,K=j.count,Y=new Float32Array(K),ue=new Float32Array(K),pe=new Float32Array(K),q=new Float32Array(K),J=new Float32Array(K),ae=new Float32Array(K);for(let E=0;E<K;E++){Y[E]=j.getX(E),ue[E]=j.getZ(E);let B=Math.max(Math.abs(Y[E]/1.76),Math.abs(ue[E]/1.76));J[E]=Wt((.98-B)/.22)}function ee(){for(let E=0;E<K;E++){let B=Y[E],W=ue[E],Q=J[E],X=Pr(B,W),ne=Math.atan2(W,B),re=Math.hypot(B,W),ie=Wt((X-.03)/.22)*Wt((1.15-X)/.55),de=(Math.sin(ne*5+re*3.1)*.016+Math.cos(ne*9-re*3.8)*.009+Math.sin(B*4.2-W*3.6)*.007)*ie*Q,le=Math.max(.018,X+de);pe[E]=le,q[E]=le,ae[E]=0,j.setY(E,le)}j.needsUpdate=!0,G.needsUpdate=!0,H.computeVertexNormals()}j.setUsage(rn);let G=new it(ae,1).setUsage(rn);H.setAttribute("crease",G),ee();let S=new bt({map:N,bumpMap:w,bumpScale:.038,transparent:!0,opacity:1,roughness:.045,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.85,reflectivity:1,side:Zn,depthWrite:!1});S.onBeforeCompile=E=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
attribute float crease;
varying float vCrease;
varying vec2 vPouchUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrease = crease;
vPouchUv = uv;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying float vCrease;
varying vec2 vPouchUv;`).replace("#include <dithering_fragment>",`{
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPosition);
          float ndv = abs(dot(N, V));
          float fresnel = pow(1.0 - ndv, 2.45);
          // \u53CC\u5F71\u68DA\u7A97\u5149\u9510\u5229\u955C\u9762\u53CD\u5149\uFF08\u968F 3D \u65CB\u8F6C\u4E0E\u6309\u538B\u8936\u76B1\u771F\u5B9E\u6D41\u52A8\u95EA\u70C1\uFF09
          vec3 L1 = normalize(vec3(-0.48, 0.76, 0.44));
          vec3 H1 = normalize(L1 + V);
          float specSharp = pow(max(0.0, abs(dot(N, H1))), 140.0);
          float specBroad = pow(max(0.0, abs(dot(N, H1))), 28.0);
          vec3 L2 = normalize(vec3(0.58, 0.48, -0.64));
          vec3 H2 = normalize(L2 + V);
          float specRim = pow(max(0.0, abs(dot(N, H2))), 76.0);
          // \u888B\u8EAB\u906E\u7F69\u8986\u76D6\u81F3\u5916\u70ED\u5C01\u5207\u8FB9\uFF08m=42/1024 -> eDist=0.918\uFF09\uFF0C\u8BA9\u56DB\u5468\u5C01\u8FB9\u5B8C\u6574\u53D7\u5149
          float eDist = max(abs(vPouchUv.x - 0.5), abs(vPouchUv.y - 0.5)) * 2.0;
          float inBag = smoothstep(0.932, 0.912, eDist);
          float onSeal = smoothstep(0.805, 0.825, eDist) * inBag;
          float glint = (specSharp * 0.92 + specBroad * 0.14 + specRim * 0.48) * (0.52 + vCrease * 1.45 + onSeal * 0.35) * inBag;
          float rimGlow = fresnel * (0.30 + vCrease * 0.42 + onSeal * 0.18) * inBag;
          // \u900F\u660E\u8584\u819C\u5927\u503E\u89D2\u65F6\u7684\u5FAE\u5F31\u6298\u5C04\u6697\u8FB9\uFF08\u51F8\u663E\u8F6F\u819C\u8D34\u5408\u8F6E\u5ED3\uFF09
          float darkEdge = smoothstep(0.42, 0.12, ndv) * 0.15 * inBag;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.28, 0.22, 0.18), darkEdge);
          gl_FragColor.rgb += vec3(1.0, 0.995, 0.985) * (glint + rimGlow * 0.82);
          gl_FragColor.a = clamp(max(gl_FragColor.a, rimGlow * 0.58 + glint * 0.85 + darkEdge * 0.52), 0.0, 0.98);
        }
        #include <dithering_fragment>`)};let T=new Ne(H,S);T.renderOrder=6,t.add(T);let D=!1,O=0;function L(E,B=1/60){let W=E&&E.length>0;if(!W&&!D)return 0;let Q=1-Math.exp(-Math.min(.1,B)*(W?22:11));W&&(O+=B*4.2);let X=W?E.length:0,ne=0;for(let le=0;le<X;le++){let ge=E[le];ne+=Math.min(1,ge.depth/Math.max(.15,ge.maxDepth))}let re=Math.min(.028,ne*.016),ie=0,de=0;for(let le=0;le<K;le++){let ge=J[le];if(ge<=1e-4){ae[le]=0;continue}let Pe=Y[le],He=ue[le],Be=pe[le],_e=Be+re*ge*Math.min(1,Be/.9),Je=0;for(let Jt=0;Jt<X;Jt++){let Mt=E[Jt],un=Math.min(1,Mt.depth/Math.max(.15,Mt.maxDepth));if(un<=.005)continue;let Z=Pe-Mt.c.x,Wn=He-Mt.c.z,Ai=Z*Z+Wn*Wn,mt=Mt.plate?Math.min(1.22,Mt.r*.65):Math.max(.38,Mt.r*2.25),Hr=1/(2*mt*mt),Yi=Math.exp(-Ai*Hr);if(Yi>.002){let Qn=Mt.plate?Math.max(.2,Mt.c.y+.06):Math.max(.14,Mt.c.y-Mt.r*.35+.07),vr=Math.min(_e,Qn),Vr=(_e-vr)*Yi*(.35+.65*un)*ge;_e-=Vr,Je+=Yi*un*.68}if(Ai<mt*mt*6){let Qn=Math.sqrt(Ai),vr=Math.exp(-Math.pow((Qn-mt*.9)/(mt*.7),2));if(vr>.02){let Vr=Math.atan2(Wn,Z),Ps=Math.sin(Vr*7+Qn*4.4+O*.35)*.58+Math.cos(Vr*11-Qn*3.2)*.42,Yo=.036*un*vr*ge*Ps;_e+=Yo,Je+=Math.abs(Ps)*vr*un*.95}}}_e=Math.max(.022,_e);let at=q[le],ht=at+(_e-at)*Q;q[le]=ht,j.setY(le,ht);let Se=ae[le],Ue=Math.min(1,Je*ge),$e=Se+(Ue-Se)*Q;ae[le]=$e;let mn=Math.abs(ht-Be)+$e*.05;mn>ie&&(ie=mn);let pi=Math.abs(ht-at)/Math.max(.004,B);pi>de&&(de=pi)}return j.needsUpdate=!0,G.needsUpdate=!0,H.computeVertexNormals(),D=W||ie>.0012,de}function k(E,B,W,Q,X,ne,re){if(!(!i.visible||!E||!B)){if(!x){let ie=[];for(let de=0;de<re;de++)E.restC[de*3+1]>.34&&ie.push(de);for(let de=0;de<h;de++)p[de]=ie.length?ie[Math.floor(de/h*ie.length)]:-1;x=!0}for(let ie=0;ie<h;ie++){let de=p[ie];if(de<0||Q[de]===2||ne[de*4]===1){d.scale.set(0,0,0),d.updateMatrix(),u.setMatrixAt(ie,d.matrix);continue}let le=E.range[de*2]*3,ge=W[le],Pe=W[le+1],He=W[le+2];d.position.set(B[le]+ge*.015,B[le+1]+Pe*.015,B[le+2]+He*.015),Q[de]===1?d.quaternion.copy(X[de]):d.rotation.set(f[ie*3],f[ie*3+1],f[ie*3+2]),d.scale.set(1,1,1),d.updateMatrix(),u.setMatrixAt(ie,d.matrix)}u.instanceMatrix.needsUpdate=!0}}return{pouch3D:T,pouchBottom:P,setToy(E){sm=Rd[E]||Rd.boiledegg,i.visible=E==="tanghulu",v.visible=E==="goldbar",R.visible=E==="goldbar",_.opacity=1,u.visible=E==="tanghulu",x=!1,r.position.set(0,.44,0),r.rotation.set(0,0,0);let B=xn.find(W=>W.id===E)||xn[0];Vv(I,B),N.needsUpdate=!0,ee(),D=!1},setSquish(E){T.scale.set(E?1.008:1,E?.96:1,E?1.008:1)},updatePouch:L,updateSesame:k,update(E,B,W,Q=.44,X=0){if(E==="goldbar"){let ne=Math.max(0,Math.min(1,1-(B-.02)/.14));_.opacity=ne,R.visible=ne>.02,R.visible&&W>.2&&(R.position.y=W+.068)}else if(E==="tanghulu"){let ne=Math.max(.065,Math.min(.46,Q*.88));r.position.y+=(ne-r.position.y)*.25,r.rotation.z+=(Math.max(-.18,Math.min(.18,X))-r.rotation.z)*.2}}}}var xn=[{id:"boiledegg",num:"01",name:"\u6D41\u5FC3\u54B8\u9E2D\u86CB",labelCn:"\u54B8\u9E2D\u86CB",labelEn:"SALTED EGG",stamp:"\u6D41\u5FC3",desc:"\u6572\u788E\u9752\u58F3 \xB7 \u6A59\u4EAE\u6D41\u5FC3"},{id:"tanghulu",num:"02",name:"\u8106\u76AE\u51B0\u7CD6\u846B\u82A6",labelCn:"\u51B0\u7CD6\u846B\u82A6",labelEn:"TANGHULU",stamp:"\u8106\u7CD6",desc:"\u73BB\u7483\u7CD6\u8863 \xB7 \u5B9E\u5FC3\u5C71\u6942"},{id:"mochi",num:"03",name:"\u7206\u6D46\u62B9\u8336\u9EBB\u85AF",labelCn:"\u62B9\u8336\u9EBB\u85AF",labelEn:"MATCHA MOCHI",stamp:"\u7206\u6D46",desc:"\u96EA\u767D\u8106\u76AE \xB7 \u62B9\u8336\u5976\u6CB9"},{id:"goldbar",num:"04",name:"\u8DB3\u91D1\u5927\u91D1\u7816",labelCn:"\u5927\u91D1\u7816",labelEn:"AU 999.9 GOLD",stamp:"\u66B4\u5BCC",desc:"24K\u8106\u91D1 \xB7 \u8F6F\u7CEF\u5976\u9EC4"},{id:"sweetpotato",num:"05",name:"\u7126\u7CD6\u70E4\u7EA2\u85AF",labelCn:"\u70E4\u7EA2\u85AF",labelEn:"ROASTED YAM",stamp:"\u8F6F\u7CEF",desc:"\u7126\u7CD6\u7D2B\u76AE \xB7 \u5B9E\u5FC3\u871C\u85AF"},{id:"pineapple",num:"06",name:"\u9165\u76AE\u83E0\u841D\u5305",labelCn:"\u83E0\u841D\u5305",labelEn:"PINEAPPLE BUN",stamp:"\u9165\u8106",desc:"\u91D1\u9EC4\u83F1\u683C \xB7 \u5976\u9EC4\u8F6F\u82AF"},{id:"peach",num:"07",name:"\u7206\u6D46\u6C34\u871C\u6843",labelCn:"\u6C34\u871C\u6843",labelEn:"JUICY PEACH",stamp:"\u7206\u6C41",desc:"\u7C89\u5AE9\u8106\u58F3 \xB7 \u871C\u6843\u7206\u6D46"},{id:"dubai_choc",num:"08",name:"\u8106\u76AE\u8FEA\u62DC\u9ED1\u5DE7",labelCn:"\u8FEA\u62DC\u9ED1\u5DE7",labelEn:"DUBAI CHOCOLATE",stamp:"\u8106\u5DE7",desc:"\u9ED1\u5DE7\u8106\u58F3 \xB7 \u5F00\u5FC3\u679C\u9165"},{id:"guava",num:"09",name:"\u7206\u6D46\u7EA2\u5FC3\u82AD\u4E50",labelCn:"\u7EA2\u5FC3\u82AD\u4E50",labelEn:"RED GUAVA",stamp:"\u7206\u6C41",desc:"\u9752\u7FE0\u679C\u76AE \xB7 \u7C89\u7EA2\u7206\u6D46"},{id:"catpaw",num:"10",name:"\u8106\u76AE\u7C89\u5AE9\u732B\u722A",labelCn:"\u7C89\u5AE9\u732B\u722A",labelEn:"PINK CAT PAW",stamp:"\u6CBB\u6108",desc:"\u5976\u767D\u8106\u58F3 \xB7 \u7C89\u8272\u8089\u57AB"}];function om({canvas:n,getAudioStream:e,onStateChange:t}){let i=null,r=[],s=null,a=0,o=!1;function l(){if(typeof MediaRecorder>"u")return"";let f=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4;codecs=avc1,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"];for(let x of f)try{if(MediaRecorder.isTypeSupported(x))return x}catch{}return""}function c(f){let x=Math.floor(f/1e3),m=String(Math.floor(x/60)).padStart(2,"0"),y=String(x%60).padStart(2,"0");return`${m}:${y}`}async function h(f,x){let m=x.includes("mp4")?"mp4":"webm",y=`crispy-squishy-asmr-${Date.now()}.${m}`,v=new File([f],y,{type:f.type||x||"video/mp4"});if(navigator.canShare&&navigator.canShare({files:[v]}))try{return await navigator.share({files:[v],title:"\u8106\u76AE\u634F\u634F ASMR"}),{shared:!0,filename:y}}catch(R){if(R&&R.name==="AbortError")return{shared:!1,cancelled:!0,filename:y}}let g=URL.createObjectURL(f),_=document.createElement("a");return _.href=g,_.download=y,document.body.appendChild(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(g),1e4),{shared:!1,filename:y}}function u(){if(o)return!1;if(typeof MediaRecorder>"u"||!n.captureStream)return t?.({active:!1,error:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u76F4\u63A5\u5F55\u5C4F\uFF0C\u53EF\u70B9\u51FB\u6807\u9898\u8FDB\u5165\u7EAF\u51C0\u753B\u9762\u540E\u7528\u7CFB\u7EDF\u5F55\u5C4F"}),!1;let f=l(),x=n.captureStream(60),m=[...x.getVideoTracks()],y=e?.();if(y)for(let g of y.getAudioTracks())m.push(g);let v=new MediaStream(m);r=[];try{i=f?new MediaRecorder(v,{mimeType:f,videoBitsPerSecond:6e6}):new MediaRecorder(v)}catch(g){return t?.({active:!1,error:"\u5F55\u5236\u521D\u59CB\u5316\u5931\u8D25\uFF1A"+(g.message||g)}),!1}return i.ondataavailable=g=>{g.data&&g.data.size>0&&r.push(g.data)},i.onstop=async()=>{clearInterval(s),o=!1,t?.({active:!1,elapsed:"00:00",saving:!0});let g=i.mimeType||f||"video/webm",_=new Blob(r,{type:g});r=[];for(let R of x.getTracks())R.stop();if(_.size>0){let R=await h(_,g);t?.({active:!1,elapsed:"00:00",saving:!1,saved:R})}else t?.({active:!1,elapsed:"00:00",saving:!1})},i.start(250),o=!0,a=Date.now(),t?.({active:!0,elapsed:"00:00"}),s=setInterval(()=>{let g=Date.now()-a;t?.({active:!0,elapsed:c(g)}),g>=6e4&&d()},250),!0}function d(){if(!(!o||!i))try{i.state!=="inactive"&&i.stop()}catch{}}function p(){o?d():u()}return{start:u,stop:d,toggle:p,get active(){return o}}}var lm="crispy_squishy_total_crushed_v1",cm="crispy_squishy_unlocked_v1",hm="crispy_squishy_welcome_follow_day",um=["pineapple","peach","dubai_choc","guava","catpaw"];function da(){return typeof window<"u"&&window.xhs&&window.xhs.miniTool?window.xhs.miniTool:null}function Dd(n){if(!n)return!1;let e=n.safeArea&&typeof n.safeArea.top=="number"?n.safeArea.top:typeof n.statusBarHeight=="number"?n.statusBarHeight:0,t=n.menuButtons||{},i=t.capsule,r=l=>l&&typeof l.width=="number"&&l.width>0&&typeof l.height=="number"&&l.height>0&&typeof l.bottom=="number",s=r(i)?[i]:[t.back,t.me,t.share].filter(r),a=e;for(let l=0;l<s.length;l++)s[l].bottom>a&&(a=s[l].bottom);if(a<=0)return!1;let o=Math.max(12,Math.ceil(a+6));return document.documentElement.style.setProperty("--xhs-safe-top",o+"px"),!0}function dm(){let n=typeof window<"u"?window.xhs:null;if(!n){document.documentElement.style.setProperty("--xhs-safe-top","12px");return}let e=n.launchOptions&&n.launchOptions.miniToolEnv&&n.launchOptions.miniToolEnv.windowInfo;Dd(e)||document.documentElement.style.setProperty("--xhs-safe-top","44px");let t=da();if(t&&typeof t.getWindowInfo=="function")try{let i=t.getWindowInfo();i&&typeof i.then=="function"?i.then(r=>{Dd(r)}).catch(()=>{}):i&&Dd(i)}catch{}}function Wv(){let n=da();if(n){if(typeof n.setKeepScreenOn=="function")try{let e=n.setKeepScreenOn({keepScreenOn:!0});e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}if(typeof n.setCloseRetentionEnabled=="function")try{let e=n.setCloseRetentionEnabled({enabled:!0});e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}}function pm({showToast:n,getStats:e,isVibeEnabled:t,onUnlocked:i}){dm(),Wv(),window.addEventListener("resize",dm);let r=0;try{r=Math.max(0,parseInt(localStorage.getItem(lm)||"0",10)||0)}catch{}let s=new Set((()=>{try{return JSON.parse(localStorage.getItem(cm)||"[]")}catch{return[]}})());function a(){try{localStorage.setItem(cm,JSON.stringify([...s]))}catch{}}function o(N){return um.includes(N)?s.has(N):!0}function l(N,z){N&&(s.add(N),a(),M(),A(),z&&n(z,2400),i&&i(N))}function c(N){for(let H of um)s.add(H);a();let z=v?v.id:null;M(),A(),N&&n(N,2600),i&&i(z)}function h(){if(!(t&&!t()))try{let N=da();if(N&&typeof N.vibrateShort=="function"){let z=N.vibrateShort({type:"light"});z&&typeof z.catch=="function"&&z.catch(()=>{})}else navigator&&navigator.vibrate&&navigator.vibrate(8)}catch{}}function u(){if(!(t&&!t()))try{let N=da();if(N&&typeof N.vibrateLong=="function"){let z=N.vibrateLong({});z&&typeof z.catch=="function"&&z.catch(()=>{})}else navigator&&navigator.vibrate&&navigator.vibrate([35,25,50])}catch{}}function d(){r++;try{localStorage.setItem(lm,String(r))}catch{}u()}let p=document.getElementById("xhsFollowModal"),f=document.getElementById("xhsFollowUnlockRow"),x=document.getElementById("xhsUnlockModal"),m=document.getElementById("xhsUnlockTitle"),y=document.getElementById("xhsUnlockDesc"),v=null,g=0,_=!1;function R(N){v=N,p&&p.classList.remove("open"),document.getElementById("catalogModal")?.classList.remove("open"),m&&(m.textContent=`\u89E3\u9501\u300C${N.name}\u300D`),y&&(y.textContent=N.desc||"2026 \u70ED\u70B9\u9650\u5B9A\u8106\u76AE\u634F\u634F"),x&&x.classList.add("open")}function M(){x&&x.classList.remove("open")}function w(N=!1){_=!!N,g=0,x&&x.classList.remove("open"),document.getElementById("catalogModal")?.classList.remove("open"),f&&(f.style.display=_?"block":"none"),p&&p.classList.add("open")}function A(){g=0,_=!1,p&&p.classList.remove("open")}function b(N=!1){let z=da();if(z&&typeof z.rewardAuthor=="function")try{let H=z.rewardAuthor();H&&typeof H.then=="function"?H.then(()=>{N?c("\u2764\uFE0F \u611F\u8C22\u8D5E\u8D4F\uFF01\u5DF2\u89E3\u9501\u5168\u90E8 5 \u6B3E\u9650\u5B9A\u8106\u76AE\u634F\u634F"):n("\u2764\uFE0F \u611F\u8C22\u8D5E\u8D4F\u652F\u6301\uFF0C\u795D\u4F60\u5929\u5929\u597D\u5FC3\u60C5\uFF01",2400)}).catch(()=>{n("\u2764\uFE0F \u8C22\u8C22\u4F60\u7684\u559C\u6B22~",1800)}):N&&c("\u2764\uFE0F \u611F\u8C22\u8D5E\u8D4F\uFF01\u5DF2\u89E3\u9501\u5168\u90E8 5 \u6B3E\u9650\u5B9A\u8106\u76AE\u634F\u634F");return}catch{n("\u2764\uFE0F \u8D5E\u8D4F\u9762\u677F\u6682\u672A\u8C03\u8D77\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5",2e3);return}n(N?"\u2764\uFE0F \u8BF7\u5728\u5C0F\u7EA2\u4E66 App \u5185\u6253\u5F00\u5373\u53EF\u8D5E\u8D4F\u89E3\u9501~":"\u2764\uFE0F \u8BF7\u5728\u5C0F\u7EA2\u4E66 App \u5C0F\u5DE5\u5177\u5185\u6253\u5F00\u5373\u53EF\u8D5E\u8D4F\u4F5C\u8005~",2200)}function C(N=null){let z=e?e():{toyName:"\u6D41\u5FC3\u54B8\u9E2D\u86CB",collected:0,totalToys:10},H=N?`\u521A\u5728\u3010\u8106\u76AE\u634F\u634F\u3011\u628A\u300C${z.toyName}\u300D\u634F\u788E\u4E86\uFF0C\u5494\u5693\u58F0\u8D85\u89E3\u538B\uFF01\u6765\u89E3\u9501\u300C${N.name}\u300D\u8BD5\u8BD5 \u2728`:`\u6211\u5728\u3010\u8106\u76AE\u634F\u634F\u3011\u634F\u788E\u4E86 ${Math.max(1,r)} \u9897\u8106\u76AE\uFF08\u5DF2\u6536\u96C6 ${z.collected}/${z.totalToys} \u6B3E\uFF0C\u521A\u634F\u5B8C\u300C${z.toyName}\u300D\uFF09\u5494\u5693\u8D85\u89E3\u538B\uFF01\u4F60\u4EEC\u6700\u7231\u634F\u54EA\u4E00\u6B3E\uFF1F\u{1F95A}\u2728`,j=da();if(j&&typeof j.interactionOpenApi=="function")try{Promise.resolve(j.interactionOpenApi({payload:{action:"post_comment",content:H},saveToAlbum:!1})).then(()=>{N?l(N.id,`\u{1F389} \u5DF2\u89E3\u9501\u300C${N.name}\u300D\uFF0C\u5FEB\u53BB\u634F\u788E\u5B83\u5427\uFF01`):n("\u{1F4AC} \u5DF2\u62C9\u8D77\u8BC4\u8BBA\u5E76\u586B\u5165\u6587\u6848\uFF0C\u53BB\u6652\u56FE\u9274\u5427\uFF01",2200)}).catch(()=>{n("\u{1F4AC} \u8BC4\u8BBA\u6846\u672A\u6253\u5F00\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21",2e3)});return}catch{}navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(H).catch(()=>{}),N?l(N.id,`\u{1F4AC} \u6587\u6848\u5DF2\u590D\u5236\uFF0C\u5DF2\u4E3A\u4F60\u89E3\u9501\u300C${N.name}\u300D\uFF01\uFF08\u5C0F\u7EA2\u4E66\u5185\u4F1A\u81EA\u52A8\u62C9\u8D77\u8BC4\u8BBA\u6846\uFF09`):n("\u{1F4AC} \u6218\u7EE9\u6587\u6848\u5DF2\u590D\u5236\uFF0C\u8BF7\u5728\u5C0F\u7EA2\u4E66\u8BC4\u8BBA\u533A\u7C98\u8D34\uFF01",2200)}function P(){p&&p.classList.contains("open")&&!g&&(g=Date.now())}function I(){if(!p||!p.classList.contains("open")||!g)return;let N=Date.now()-g;g=0,!(N<280)&&(_?c("\u{1F389} \u611F\u8C22\u5173\u6CE8\uFF01\u5DF2\u4E3A\u4F60\u89E3\u9501\u5168\u90E8 5 \u6B3E\u9650\u5B9A\u8106\u76AE\u634F\u634F"):(A(),n("\u2764\uFE0F \u611F\u8C22\u652F\u6301\uFF01\u795D\u4F60\u9897\u9897\u634F\u5F97\u8D85\u89E3\u538B~",2400)))}return window.addEventListener("blur",P),window.addEventListener("focus",I),document.addEventListener("visibilitychange",()=>{document.hidden?P():I()}),document.getElementById("btnXhsReward")?.addEventListener("click",()=>b(!1)),document.getElementById("btnXhsComment")?.addEventListener("click",()=>C(null)),document.getElementById("btnXhsFollow")?.addEventListener("click",()=>w(!1)),document.getElementById("btnXhsFollowClose")?.addEventListener("click",A),document.getElementById("btnXhsFollowUnlock")?.addEventListener("click",()=>{c("\u{1F389} \u611F\u8C22\u5173\u6CE8\uFF01\u5DF2\u89E3\u9501\u5168\u90E8 5 \u6B3E\u9650\u5B9A\u8106\u76AE\u634F\u634F")}),p?.addEventListener("click",N=>{N.target===p&&A()}),document.getElementById("btnXhsUnlockComment")?.addEventListener("click",()=>{v&&C(v)}),document.getElementById("btnXhsUnlockFollow")?.addEventListener("click",()=>{w(!0)}),document.getElementById("btnXhsUnlockReward")?.addEventListener("click",()=>{b(!0)}),document.getElementById("btnXhsUnlockClose")?.addEventListener("click",M),x?.addEventListener("click",N=>{N.target===x&&M()}),(function(){let z=new Date,H=z.getFullYear()+String(z.getMonth()+1).padStart(2,"0")+String(z.getDate()).padStart(2,"0"),j="";try{j=localStorage.getItem(hm)||""}catch{}if(j!==H){try{localStorage.setItem(hm,H)}catch{}setTimeout(()=>{(!x||!x.classList.contains("open"))&&!document.getElementById("catalogModal")?.classList.contains("open")&&w(!1)},550)}})(),{isUnlocked:o,openUnlockModal:R,openFollowModal:w,onToyCrushed:d,hapticShort:h,hapticSnap:u,triggerRewardAuthor:b,triggerCommentShare:C,get totalCrushed(){return r}}}var Wm={bouncy:{kShape:600,damp:15,vol:1,spread:.24},slow:{kShape:36,damp:250,vol:.003,spread:.21},water:{kShape:110,damp:2.5,vol:1,spread:.5}},Xv={poke:{r:.17,maxDepth:.95,floor:.08,rate:9,grip:0},pinch:{r:.18,maxDepth:1,floor:.06,rate:4.5,grip:1,spread:.66,sink:.52,hand:1.9},palm:{r:1.75,keep:.45,floor:0,rate:1.8,grip:0,plate:!0},peel:{r:.24,maxDepth:.22,floor:.06,rate:11,grip:0,peel:!0}},fm=6,jv=6,qv=150,Xm=9,ji=matchMedia("(pointer: coarse)").matches,jm=ji&&Math.min(screen.width,screen.height)>=700,Do=ji&&!jm,zt=Wm.bouncy,rp="bouncy",Te="cake",Ac="poke",ye={tempMode:"room",tempC:22,trayKind:"ceramic",asmrOn:!0,shake:0,allCrushedNotified:!1,dipAnim:0,lastPeelAt:0,diy:(()=>{try{return{...Ad,...JSON.parse(localStorage.getItem("nie-diy-v1")||"{}")}}catch{return{...Ad}}})()},Io=new U;function gr(n,e,t){return Io.set(n,e,t).project(Pt),Math.max(-.82,Math.min(.82,Io.x*.9))}function Gc(){return ye.tempC<22?Math.max(-1,(ye.tempC-22)/26):Math.min(1,(ye.tempC-22)/14)}function Wc(){let n=Gc();return{tn:n,crackMul:1+n*.34,detachMul:1+n*.42,resistFactor:.36+n*.16,ejectBoost:1-n*.35}}var mm=0;function Gn(n,e=1900){let t=document.getElementById("toast");t&&(t.textContent=n,t.classList.add("on"),clearTimeout(mm),mm=setTimeout(()=>t.classList.remove("on"),e))}function yp(n,e,t){let i=document.getElementById("snapRipple");if(!i)return;Io.set(n,e,t).project(Pt);let r=(Io.x*.5+.5)*innerWidth,s=(-Io.y*.5+.5)*innerHeight;i.style.left=r.toFixed(1)+"px",i.style.top=s.toFixed(1)+"px",i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop")}function _p(n){ye.shake=Math.min(.065,ye.shake+n)}var Un=document.getElementById("stage"),Xi=new Hl({canvas:Un,antialias:!0,alpha:!0,preserveDrawingBuffer:!1});Xi.setPixelRatio(Math.min(devicePixelRatio,jm?2.5:3));Xi.toneMapping=rf;Xi.toneMappingExposure=1.02;Xi.shadowMap.enabled=!0;Xi.localClippingEnabled=!0;Xi.shadowMap.type=nf;var ct=new rs,qm=new Me(13149310);ct.background=qm;ct.fog=new Vl(qm,14.5,42);var Yv=new aa(Xi);ct.environment=Of(Yv);ct.environmentIntensity=.85;var Pt=new An(34,1,.1,120);Pt.position.set(0,1.9,5.9);var kr=new po(16774630,2.65);kr.position.set(-3.2,4.9,3.2);kr.castShadow=!0;kr.shadow.mapSize.set(Do?1024:2048,Do?1024:2048);Object.assign(kr.shadow.camera,{left:-4.6,right:4.6,top:4.6,bottom:-4.6,near:1,far:14});kr.shadow.bias=-4e-4;kr.shadow.normalBias=.03;kr.shadow.radius=4;ct.add(kr);var Ym=new po(16770759,.98);Ym.position.set(3.6,2.6,-3.4);ct.add(Ym);var Zv=new $l(16774890,7031602,.28);ct.add(Zv);var gm=Bf(),Kv=kf(),Zm={uTreeGobo:{value:Kv},uTime:{value:0}},Km=new bt({color:16777215,map:gm.map,bumpMap:gm.bumpMap,bumpScale:.011,roughness:.76,clearcoat:.05,clearcoatRoughness:.65,envMapIntensity:.45});Km.onBeforeCompile=n=>{Object.assign(n.uniforms,Zm),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDeskWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDeskWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uTreeGobo;
uniform float uTime;
varying vec3 vDeskWorld;`).replace("#include <map_fragment>",`
      #include <map_fragment>
      // \u5927\u5C3A\u5EA6\u81EA\u7136\u6728\u8272\u5FAE\u53D8\u5316\uFF0C\u8FDB\u4E00\u6B65\u6D88\u9664\u4EFB\u4F55\u8FDC\u8DDD\u79BB\u91CD\u590D\u611F
      float macroVar = 0.96 + 0.04 * sin(vDeskWorld.x * 0.27 + 0.5) * cos(vDeskWorld.z * 0.23 - 0.8);
      diffuseColor.rgb *= macroVar;
      // \u5348\u540E\u5FAE\u98CE\u8F7B\u62C2\u7684\u6811\u53F6\u6591\u9A73\u9633\u5149\uFF08\u4E16\u754C\u7A7A\u95F4\u8FDE\u7EED\u6295\u5F71\uFF0C\u65E0\u63A5\u7F1D\uFF09
      vec2 sway = vec2(
        sin(uTime * 0.52 + vDeskWorld.z * 0.32) * 0.011 + sin(uTime * 0.88 - vDeskWorld.x * 0.22) * 0.004,
        cos(uTime * 0.44 + vDeskWorld.x * 0.28) * 0.010
      );
      vec2 gUv = vDeskWorld.xz * 0.088 + vec2(0.5, 0.5) + sway;
      float gobo = texture2D(uTreeGobo, gUv).r;
      // \u6811\u836B\u5904\u5448\u73B0\u6E29\u6DA6\u67D4\u548C\u6697\u8C03\uFF0C\u9633\u5149\u7F1D\u9699\u900F\u51FA\u91D1\u6696\u5348\u540E\u5149\u6591
      vec3 leafShade = mix(vec3(0.62, 0.56, 0.52), vec3(1.16, 1.11, 1.01), smoothstep(0.18, 0.92, gobo));
      diffuseColor.rgb *= leafShade;
    `)};var Ia=new Ne(new qn(96,96),Km);Ia.rotation.order="YXZ";Ia.rotation.x=-Math.PI*.5;Ia.rotation.y=.22;Ia.position.y=0;Ia.receiveShadow=!0;ct.add(Ia);var wi=am(ct,Do);function Mp(n,e=!1){ye.trayKind="wood";let t=document.getElementById("btnTrayLabel");t&&(t.textContent="\u6D45\u8272\u6728\u684C")}Mp("wood",!0);function Jv(n){let e=(1+Math.sqrt(5))/2,t=[-1,e,0,1,e,0,-1,-e,0,1,-e,0,0,-1,e,0,1,e,0,-1,-e,0,1,-e,e,0,-1,e,0,1,-e,0,-1,-e,0,1],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];for(let r=0;r<n;r++){let s=new Map,a=[],o=(l,c)=>{let h=l<c?l*1e6+c:c*1e6+l,u=s.get(h);return u===void 0&&(u=t.length/3,t.push((t[l*3]+t[c*3])/2,(t[l*3+1]+t[c*3+1])/2,(t[l*3+2]+t[c*3+2])/2),s.set(h,u)),u};for(let l=0;l<i.length;l+=3){let c=i[l],h=i[l+1],u=i[l+2],d=o(c,h),p=o(h,u),f=o(u,c);a.push(c,d,f,h,p,d,u,f,p,d,p,f)}i=a}for(let r=0;r<t.length;r+=3){let s=Math.hypot(t[r],t[r+1],t[r+2]);t[r]/=s,t[r+1]/=s,t[r+2]/=s}return{dirs:new Float32Array(t),tris:new Uint32Array(i)}}var $v=[[-.66,.75,0],[.66,.75,0]].map(n=>{let e=Math.hypot(...n);return n.map(t=>t/e)});function Qv(n,e,t){let i=1;for(let s of $v){let a=n-s[0],o=e-s[1],l=t-s[2];i+=.5*Math.max(0,1-Math.sqrt(a*a+o*o+l*l*1.6)/.42)}n*=i*1.07,e*=i*.84,t*=i*.98;let r=e+.5;return e=-.5+.625*r+.375*Math.sqrt(r*r+.015),[n,e,t]}var bn={R:1.08,H:.52,P:5,cherryW:.36,dollopW:.21,dollops:Array.from({length:6},(n,e)=>{let t=(e+.5)/6*Math.PI*2,i=[.7*Math.sin(t),.52,.7*Math.cos(t)],r=Math.hypot(...i);return i.map(s=>s/r)})};function Jm(n,e,t){let i=Math.hypot(n,t);return Math.pow(Math.pow(i/bn.R,bn.P)+Math.pow(Math.abs(e)/bn.H,bn.P),-1/bn.P)}function ey(n,e,t){let i=Jm(n,e,t);if(e>0){let r=Math.acos(Math.min(1,e));r<bn.cherryW&&(i+=.3*Math.sqrt(1-(r/bn.cherryW)**2));for(let s of bn.dollops){let a=Math.acos(Math.min(1,n*s[0]+e*s[1]+t*s[2]));a<bn.dollopW&&(i+=.2*Math.sqrt(1-(a/bn.dollopW)**2))}}return[n*i,e*i,t*i]}var{dirs:be,tris:Kt}=Jv(Do?4:5),me=be.length/3,ty=Kt.length/3,V=new Float32Array(me*3),Si=new Float32Array(me*3),an=new Float32Array(me*3),Ei=new Float32Array(me*3),Vi=new Float32Array(me*3),sp=null,$m=0,Sn=0,Jn=new Float32Array(me*3),st=new Float32Array(me*3),qe=new Float32Array(me*3),ft=new Float32Array(me*3),Go=new Float32Array(me);function ny(n){let e=1/0;for(let s=0;s<me;s++){let a=n(be[s*3],be[s*3+1],be[s*3+2]);V[s*3]=a[0],V[s*3+1]=a[1],V[s*3+2]=a[2],a[1]<e&&(e=a[1])}let t=0,i=0,r=0;for(let s=0;s<me;s++)V[s*3+1]-=e,t+=V[s*3],i+=V[s*3+1],r+=V[s*3+2];t/=me,i/=me,r/=me;for(let s=0;s<me;s++)st[s*3]=V[s*3]-t,st[s*3+1]=V[s*3+1]-i,st[s*3+2]=V[s*3+2]-r;Si.set(V),an.fill(0),Jn.set(st),bc=0;for(let s=0;s<ap;s++){let a=Uo[s*2]*3,o=Uo[s*2+1]*3;bc+=Math.hypot(st[a]-st[o],st[a+1]-st[o+1],st[a+2]-st[o+2])}bc/=ap,Rc=bp(),Ei.set(V),sp=n,$m=e,Sn=i;for(let s=0;s<me*3;s+=3){let a=1/(Math.hypot(qe[s],qe[s+1],qe[s+2])||1);Vi[s]=qe[s]*a,Vi[s+1]=qe[s+1]*a,Vi[s+2]=qe[s+2]*a}}var Uo=(()=>{let n=new Set,e=[],t=(i,r)=>{let s=i<r?i*1e6+r:r*1e6+i;n.has(s)||(n.add(s),e.push(i,r))};for(let i=0;i<Kt.length;i+=3)t(Kt[i],Kt[i+1]),t(Kt[i+1],Kt[i+2]),t(Kt[i+2],Kt[i]);return new Uint32Array(e)})(),ap=Uo.length/2,bc=1,Ke=[],kn=0,Rc=0;function bp(){qe.fill(0);let n=0;for(let e=0;e<ty;e++){let t=Kt[e*3]*3,i=Kt[e*3+1]*3,r=Kt[e*3+2]*3,s=V[t],a=V[t+1],o=V[t+2],l=V[i],c=V[i+1],h=V[i+2],u=V[r],d=V[r+1],p=V[r+2],f=c*p-h*d,x=h*u-l*p,m=l*d-c*u;qe[t]+=f,qe[t+1]+=x,qe[t+2]+=m,qe[i]+=d*o-p*a,qe[i+1]+=p*s-u*o,qe[i+2]+=u*a-d*s,qe[r]+=a*h-o*c,qe[r+1]+=o*l-s*h,qe[r+2]+=s*c-a*l,n+=s*f+a*x+o*m}return n}function Qm(n){let e=n*n,t=me*3;for(let b of Ke){let C=b.target.x-b.c.x,P=b.target.y-b.c.y,I=b.target.z-b.c.z,N=Math.hypot(C,P,I),z=Xm*n,H=N>z?z/N:1;b.c.x+=C*H,b.c.y+=P*H,b.c.z+=I*H}let i=0,r=0,s=0,a=(zt.gravity??jv)*n;for(let b=0;b<t;b+=3)an[b+1]-=a,Si[b]=V[b],Si[b+1]=V[b+1],Si[b+2]=V[b+2],V[b]+=an[b]*n,V[b+1]+=an[b+1]*n,V[b+2]+=an[b+2]*n,i+=V[b],r+=V[b+1],s+=V[b+2];i/=me,r/=me,s/=me,zt.fixed&&(i=0,r=Sn,s=0);let o=Math.min(1,zt.kShape*e),l=(zt.anchor??qv)*e,c=-i*l,h=-s*l;for(let b=0;b<t;b+=3)V[b]+=o*(i+st[b]-V[b])+c,V[b+1]+=o*(r+st[b+1]-V[b+1]),V[b+2]+=o*(s+st[b+2]-V[b+2])+h;let u=zt.spread/bc,p=1/(2+1/(zt.kShape*u*u*e));for(let b=0;b<ap;b++){let C=Uo[b*2]*3,P=Uo[b*2+1]*3,I=(V[C]-V[P]-st[C]+st[P])*p,N=(V[C+1]-V[P+1]-st[C+1]+st[P+1])*p,z=(V[C+2]-V[P+2]-st[C+2]+st[P+2])*p;V[C]-=I,V[C+1]-=N,V[C+2]-=z,V[P]+=I,V[P+1]+=N,V[P+2]+=z}let f=bp(),x=0;for(let b=0;b<t;b++)x+=qe[b]*qe[b];if(zt.plastic){let b=0;for(let P=0;P<t;P+=3)b+=Math.sqrt(qe[P]*qe[P]+qe[P+1]*qe[P+1]+qe[P+2]*qe[P+2]);let C=Math.max(-.004,Math.min(.004,-zt.vol*(f-Rc*_s)/(b+1e-9)));for(let P=0;P<t;P+=3){let I=C/(Math.sqrt(qe[P]*qe[P]+qe[P+1]*qe[P+1]+qe[P+2]*qe[P+2])||1);V[P]+=qe[P]*I,V[P+1]+=qe[P+1]*I,V[P+2]+=qe[P+2]*I}}else{let b=-zt.vol*(f-Rc*_s)/(x+1e-9);for(let C=0;C<t;C++)V[C]+=b*qe[C]}let m=Ke.length,y=zt.slip?1:.3;for(let b=0;b<t;b+=3){for(let P=0;P<m;P++){let I=Ke[P],N=I.c,z=I.r,H=V[b]-N.x,j=V[b+1]-N.y,K=V[b+2]-N.z,Y=H*I.ax+j*I.ay+K*I.az,ue=H-Y*I.ax,pe=j-Y*I.ay,q=K-Y*I.az,J=ue*ue+pe*pe+q*q;if(I.pinch){let G=H*I.bx+j*I.by+K*I.bz,S=H-G*I.bx,T=j-G*I.by,D=K-G*I.bz,O=z*z,L=H*H+j*j+K*K;if(G>=0?S*S+T*T+D*D>=O:L>=O)continue;let k=I.ax*I.bx+I.ay*I.by+I.az*I.bz,E=I.ax-k*I.bx,B=I.ay-k*I.by,W=I.az-k*I.bz,Q=E*E+B*B+W*W,X=S*E+T*B+D*W,ne=S*S+T*T+D*D-O,re=-1;if(Q>1e-8&&ne<0){let ie=(-X+Math.sqrt(X*X-Q*ne))/Q;G+ie*k>=0&&(re=ie)}if(re<0){let ie=Y,de=ie*ie-(L-O);re=de>0?-ie+Math.sqrt(de):0}V[b]+=re*I.ax,V[b+1]+=re*I.ay,V[b+2]+=re*I.az;continue}if(I.plate){Y<0&&(V[b]-=Y*I.ax,V[b+1]-=Y*I.ay,V[b+2]-=Y*I.az);continue}if(J>=z*z)continue;let ae=Math.sqrt(z*z-J)-Y;if(ae<=0)continue;let ee=Math.sqrt(J);if(Y>=0||ae<=z-ee||ee<1e-6)V[b]+=ae*I.ax,V[b+1]+=ae*I.ay,V[b+2]+=ae*I.az;else{let G=(z-ee)/ee;V[b]+=ue*G,V[b+1]+=pe*G,V[b+2]+=q*G}}V[b+1]<0&&(V[b+1]=0,V[b]=Si[b]+(V[b]-Si[b])*y,V[b+2]=Si[b+2]+(V[b+2]-Si[b+2])*y),V[b]>1.7?V[b]=1.7:V[b]<-1.7&&(V[b]=-1.7),V[b+2]>1.66?V[b+2]=1.66:V[b+2]<-1.66&&(V[b+2]=-1.66);let C=Math.max(.05,Pr(V[b],V[b+2])-.06);V[b+1]>C&&(V[b+1]=C)}for(let b=0;b<m;b++){let C=Ke[b];if(!C.grip)continue;let P=C.c;if(!C.held&&C.depth>C.maxDepth*.85){let I=[],N=[],z=C.r*C.r*.8;for(let H=0;H<t;H+=3){let j=V[H]-P.x,K=V[H+1]-P.y,Y=V[H+2]-P.z,ue=j*C.ax+K*C.ay+Y*C.az;if(ue<-.02||ue>C.r+.06)continue;let pe=j-ue*C.ax,q=K-ue*C.ay,J=Y-ue*C.az;pe*pe+q*q+J*J<z&&(I.push(H),N.push(j,K,Y))}C.held={idx:I,off:N}}if(C.held){let{idx:I,off:N}=C.held;for(let z=0;z<I.length;z++){let H=I[z];V[H]=Math.max(-1.7,Math.min(1.7,P.x+N[z*3])),V[H+2]=Math.max(-1.66,Math.min(1.66,P.z+N[z*3+2]));let j=Math.max(.05,Pr(V[H],V[H+2])-.06);V[H+1]=Math.max(0,Math.min(j,P.y+N[z*3+1]))}}}let v=0,g=0,_=0,R=1/n;for(let b=0;b<t;b+=3)an[b]=(V[b]-Si[b])*R,an[b+1]=(V[b+1]-Si[b+1])*R,an[b+2]=(V[b+2]-Si[b+2])*R,v+=an[b],g+=an[b+1],_+=an[b+2];v/=me,g/=me,_/=me;let M=Math.exp(-zt.damp*n),w=Math.exp(-1.5*n),A=0;for(let b=0;b<t;b+=3){let C=(an[b]-v)*M,P=(an[b+1]-g)*M,I=(an[b+2]-_)*M;an[b]=(v+C)*w,an[b+1]=(g+P)*w,an[b+2]=(_+I)*w,A+=C*C+P*P+I*I}if(kn=Math.sqrt(A/me),zt.plastic){let b=0,C=0,P=0;for(let H=0;H<t;H+=3)b+=V[H],C+=V[H+1],P+=V[H+2];b/=me,C/=me,P/=me,zt.fixed&&(b=0,C=Sn,P=0);let I=1-Math.exp(-zt.plastic*n),N=zt.yield,z=zt.cap||.6;for(let H=0;H<t;H+=3){let j=V[H]-b-st[H],K=V[H+1]-C-st[H+1],Y=V[H+2]-P-st[H+2],ue=Math.sqrt(j*j+K*K+Y*Y);if(ue>N){let ee=I*(1-N/ue);st[H]+=j*ee,st[H+1]+=K*ee,st[H+2]+=Y*ee}let pe=st[H]-Jn[H],q=st[H+1]-Jn[H+1],J=st[H+2]-Jn[H+2],ae=Math.sqrt(pe*pe+q*q+J*J);if(ae>z){let ee=z/ae;st[H]=Jn[H]+pe*ee,st[H+1]=Jn[H+1]+q*ee,st[H+2]=Jn[H+2]+J*ee}}}}var Ud=null;function iy(){if(Ud)return Ud;let n=1024,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=t.createImageData(n,n),r=i.data,s=[250,217,160],a=[255,249,240],o=[255,190,205],l=[226,60,84],c=(u,d,p)=>[u[0]+(d[0]-u[0])*p,u[1]+(d[1]-u[1])*p,u[2]+(d[2]-u[2])*p],h=(u,d,p)=>{let f=Math.min(1,Math.max(0,(p-u)/(d-u)));return f*f*(3-2*f)};for(let u=0;u<n;u++)for(let d=0;d<n;d++){let p=((d+.5)/n-.5)*2,f=(.5-(u+.5)/n)*2,x=Math.hypot(p,f)||1e-6,m=Math.min(x,1)*Math.PI,y=Math.sin(m),v=y*p/x,g=y*f/x,_=Math.cos(m),R=Jm(v,g,_),M=R*g/bn.H,w=Math.atan2(v,_),A=.5-.42*Math.pow(.5+.5*Math.cos(w*7+Math.PI),2),b=c(s,a,h(A-.03,A+.03,M));if(g>0){for(let I of bn.dollops){let N=Math.acos(Math.min(1,v*I[0]+g*I[1]+_*I[2]));b=c(b,o,1-h(bn.dollopW+.015,bn.dollopW+.05,N))}let P=Math.acos(Math.min(1,g));b=c(b,l,1-h(bn.cherryW+.015,bn.cherryW+.05,P))}let C=(u*n+d)*4;r[C]=b[0],r[C+1]=b[1],r[C+2]=b[2],r[C+3]=255}return t.putImageData(i,0,0),Ud=e}function ry(n){let t=document.createElement("canvas");t.width=t.height=2048;let i=t.getContext("2d"),r=2048*.5/Math.PI,s=(h,u,d)=>{let p=Math.hypot(h,u,d);h/=p,u/=p,d/=p;let f=Math.acos(d),x=Math.hypot(h,u)||1;return[(.5+h/x*f/Math.PI*.5)*2048,(1-(.5+u/x*f/Math.PI*.5))*2048]},a=(h,u,d,p,f)=>{let x=i.createRadialGradient(h,u,0,h,u,d);x.addColorStop(0,p),x.addColorStop(1,f),i.fillStyle=x,i.beginPath(),i.arc(h,u,d,0,7),i.fill()};i.imageSmoothingQuality="high",i.drawImage(iy(),0,0,2048,2048);for(let h of[-1,1]){let[u,d]=s(h*.5,-.19,1);if(a(u,d,(n?.2:.15)*r,`rgba(255,120,150,${n?.85:.6})`,"rgba(255,120,150,0)"),[u,d]=s(h*.27,-.06,1),n){let p=.075*r;i.strokeStyle="#4a3228",i.lineWidth=.032*r,i.lineCap=i.lineJoin="round",i.beginPath(),i.moveTo(u+h*p,d-p),i.lineTo(u-h*p*.7,d),i.lineTo(u+h*p,d+p),i.stroke()}else i.fillStyle="#4a3228",i.beginPath(),i.ellipse(u,d,.062*r,.078*r,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(u-.02*r,d-.03*r,.025*r,0,7),i.fill(),i.beginPath(),i.arc(u+.023*r,d+.027*r,.011*r,0,7),i.fill()}let[o,l]=s(0,-.18,1);if(n)i.fillStyle="#d9707e",i.beginPath(),i.ellipse(o,l+.01*r,.036*r,.046*r,0,0,7),i.fill();else{i.strokeStyle="#6b4636",i.lineWidth=.02*r,i.lineCap="round";for(let h of[-1,1])i.beginPath(),i.arc(o+h*.04*r,l-.02*r,.04*r,0,Math.PI),i.stroke()}let c=new vt(t);return c.colorSpace=ut,c.anisotropy=8,c}function sy(n){let t=document.createElement("canvas");t.width=t.height=2048;let i=t.getContext("2d"),r=2048*.5/Math.PI,s=(h,u,d)=>{let p=Math.hypot(h,u,d);h/=p,u/=p,d/=p;let f=Math.acos(d),x=Math.hypot(h,u)||1;return[(.5+h/x*f/Math.PI*.5)*2048,(1-(.5+u/x*f/Math.PI*.5))*2048]},a=(h,u,d,p,f)=>{let x=i.createRadialGradient(h,u,0,h,u,d);x.addColorStop(0,p),x.addColorStop(1,f),i.fillStyle=x,i.beginPath(),i.arc(h,u,d,0,7),i.fill()};i.fillStyle="#ffeedb",i.fillRect(0,0,2048,2048),a(2048/2,2048*.56,2048*.3,"rgba(255,250,244,.9)","rgba(255,250,244,0)");for(let h of[-1,1]){let[u,d]=s(h*.66,.75,0);if(i.save(),i.translate(u,d),i.rotate(Math.atan2(d-2048/2,u-2048/2)),i.fillStyle=i.strokeStyle="#f9a8b8",i.lineWidth=.03*r,i.lineJoin="round",i.beginPath(),i.moveTo(-.09*r,0),i.lineTo(-.27*r,.21*r),i.lineTo(-.27*r,-.21*r),i.closePath(),i.fill(),i.stroke(),i.restore(),[u,d]=s(h*.52,.1,1),a(u,d,(n?.22:.17)*r,`rgba(255,120,150,${n?.85:.6})`,"rgba(255,120,150,0)"),[u,d]=s(h*.3,.36,1),n){let p=.085*r;i.strokeStyle="#4a3228",i.lineWidth=.034*r,i.lineCap=i.lineJoin="round",i.beginPath(),i.moveTo(u+h*p,d-p),i.lineTo(u-h*p*.7,d),i.lineTo(u+h*p,d+p),i.stroke()}else i.fillStyle="#4a3228",i.beginPath(),i.ellipse(u,d,.07*r,.088*r,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(u-.022*r,d-.034*r,.028*r,0,7),i.fill(),i.beginPath(),i.arc(u+.026*r,d+.03*r,.012*r,0,7),i.fill()}let[o,l]=s(0,.2,1);if(i.fillStyle="#ee8fa2",i.strokeStyle="#ee8fa2",i.lineWidth=.016*r,i.lineJoin="round",i.beginPath(),i.moveTo(o-.042*r,l-.024*r),i.lineTo(o+.042*r,l-.024*r),i.lineTo(o,l+.028*r),i.closePath(),i.fill(),i.stroke(),n)i.fillStyle="#d9707e",i.beginPath(),i.ellipse(o,l+.115*r,.04*r,.052*r,0,0,7),i.fill();else{i.strokeStyle="#6b4636",i.lineWidth=.02*r,i.lineCap="round";for(let h of[-1,1])i.beginPath(),i.arc(o+h*.045*r,l+.045*r,.045*r,0,Math.PI),i.stroke()}let c=new vt(t);return c.colorSpace=ut,c.anisotropy=8,c}var zn=new Float32Array(me),or=new Float32Array(me),li=new Float32Array(me*3),Vt=new dt;Vt.setAttribute("colDir",new it(li,3).setUsage(rn));Vt.setAttribute("knead",new it(or,1).setUsage(rn));Vt.setAttribute("stain",new it(zn,1).setUsage(rn));Vt.setAttribute("position",new it(V,3).setUsage(rn));Vt.setAttribute("normal",new it(ft,3).setUsage(rn));Vt.setAttribute("press",new it(Go,1).setUsage(rn));Vt.setAttribute("restDir",new it(be,3));Vt.setIndex(new it(Kt,1));Vt.boundingSphere=new pn(new U(0,.8,0),4);var Wi={faceA:{value:null},faceB:{value:null},faceMix:{value:0},pressTint:{value:new U(.93,.66,.68)},stainCol:{value:new U(1,.36,.02)},holes:{value:[new xt(0,0,1,2),new xt(0,0,1,2),new xt(0,0,1,2)]}},oi=new bt({roughness:.4,clearcoat:.35,clearcoatRoughness:.4,sheen:.7,sheenColor:new Me(16767458),sheenRoughness:.5});oi.onBeforeCompile=n=>{Object.assign(n.uniforms,Wi),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 restDir;
attribute float press;
attribute float stain;
attribute float knead;
attribute vec3 colDir;
varying vec3 vColDir;
varying vec3 vRestDir;
varying float vPress;
varying float vStain;
varying float vKnead;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRestDir = restDir;
vPress = press;
vStain = stain;
vKnead = knead;
vColDir = colDir;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D faceA;
uniform sampler2D faceB;
uniform float faceMix;
uniform vec3 pressTint;
uniform vec3 stainCol;
uniform vec4 holes[3];
varying vec3 vRestDir;
varying float vPress;
varying float vStain;
varying float vKnead;
varying vec3 vColDir;`).replace("#include <map_fragment>",`
      vec3 rd = normalize(vRestDir);
      float burstFill = 0.0;                                   // \u5B9E\u5FC3\u7206\u6D46\u88C2\u53E3\uFF1A\u4E0D\u518D\u6316\u7A7A\u6210\u7A7A\u5FC3\u6D1E\uFF0C\u800C\u662F\u76F4\u63A5\u9732\u51FA\u6E7F\u6DA6\u6D41\u5FC3\u5E76\u4E0E\u5185\u82AF\u7CCA\u5230\u4E00\u8D77
      float torn = 0.0;
      for (int hi = 0; hi < 3; hi++) {
        float hd = dot(rd, holes[hi].xyz) + 0.0025 * sin(atan(rd.y - holes[hi].y, rd.x - holes[hi].x) * 7.0);
        float fill = smoothstep(holes[hi].w - 0.035, holes[hi].w + 0.025, hd);
        burstFill = max(burstFill, fill);
        torn = max(torn, smoothstep(holes[hi].w - 0.06, holes[hi].w - 0.01, hd) * (1.0 - fill));
      }
      vec3 cd = normalize(vColDir);                            // \u989C\u8272\u6309\u201C\u88AB\u6405\u8FC7\u4E4B\u540E\u7684\u65B9\u5411\u201D\u53D6\uFF0C\u82B1\u7EB9\u5C31\u662F\u8FD9\u4E48\u6765\u7684
      float th = acos(clamp(cd.z, -1.0, 1.0));
      float rl = length(cd.xy);
      vec2 fuv = vec2(0.5) + (rl > 1e-5 ? cd.xy / rl : vec2(0.0)) * th * 0.15915494;
      float kb = 9.0 * clamp(vKnead, 0.0, 1.0) * clamp(vKnead, 0.0, 1.0);                  // \u63C9\u8FC7\u7684\u5730\u65B9\u53D6\u66F4\u6A21\u7CCA\u7684\u8D34\u56FE = \u5468\u56F4\u7684\u989C\u8272\u6DF7\u5728\u4E00\u8D77\uFF1B\u63C9\u900F\u4E86\u5C31\u662F\u6574\u5757\u7684\u5E73\u5747\u8272
      diffuseColor.rgb *= mix(texture2D(faceA, fuv, kb).rgb, texture2D(faceB, fuv, kb).rgb, faceMix);
      // \u7206\u6D46\u53E3\u76F4\u63A5\u5448\u73B0\u6D53\u7A20\u6D41\u5FC3\u8272\uFF0C\u63C9\u634F\u540E\u81EA\u7136\u548C\u86CB\u767D/\u9EBB\u85AF\u6CE5\u7CCA\u5728\u4E00\u8D77
      float wetMix = max(0.85 * smoothstep(0.0, 1.0, vStain), burstFill * (0.94 - 0.18 * clamp(vKnead, 0.0, 1.0)));
      diffuseColor.rgb = mix(diffuseColor.rgb, stainCol, wetMix);
      float pr = smoothstep(0.0, 1.0, vPress);
      diffuseColor.rgb *= mix(vec3(1.0), pressTint, pr);
      diffuseColor.rgb *= 1.0 - 0.18 * torn * (1.0 - 0.65 * clamp(vKnead, 0.0, 1.0));
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, 0.10, clamp(vStain * 0.92, 0.0, 0.92));
    `)};var ay={bouncy:{roughness:.4,clearcoat:.35,clearcoatRoughness:.4},slow:{roughness:.62,clearcoat:.05,clearcoatRoughness:.6},water:{roughness:.12,clearcoat:1,clearcoatRoughness:.06}},pr=new Ne(Vt,oi);pr.castShadow=!0;pr.receiveShadow=!0;pr.frustumCulled=!1;ct.add(pr);function e1(){let n=0,e=0,t=0;for(let i=0;i<me*3;i+=3)n+=V[i],e+=V[i+1],t+=V[i+2];n/=me,e/=me,t/=me;for(let i=0,r=0;i<me*3;i+=3,r++){let s=1/(Math.hypot(qe[i],qe[i+1],qe[i+2])||1);ft[i]=qe[i]*s,ft[i+1]=qe[i+1]*s,ft[i+2]=qe[i+2]*s;let a=(n+st[i]-V[i])*ft[i]+(e+st[i+1]-V[i+1])*ft[i+1]+(t+st[i+2]-V[i+2])*ft[i+2];Go[r]=a>0?Math.min(1,a*2.2):0}Vt.attributes.press.needsUpdate=!0,Vt.attributes.position.needsUpdate=!0,Vt.attributes.normal.needsUpdate=!0}var Ft=(()=>{Un.addEventListener("pointerdown",py);let n=new oc(Pt,Un);return n.target.set(0,.25,0),n.enablePan=!1,n.enableDamping=!0,n.minDistance=3.5,n.maxDistance=13,n.maxPolarAngle=Math.PI*.472,n.minPolarAngle=.08,n.update(),n})(),Dr=new fo,xm=new he,fr=new Map,oy=new ro(1,6,16,40).translate(0,-3,0),ly=new ai(1,1,.07,72).translate(0,-.035,0),t1=new U(0,1,0),xo=new U,cy=new bt({color:16770006,transparent:!0,opacity:.42,roughness:.25,depthWrite:!1}),hy=new bt({color:16777215,transparent:!0,opacity:.22,roughness:.08,depthWrite:!1,side:Zn}),uy=0,dy=!1;function op(n){let e=Un.getBoundingClientRect();xm.set((n.clientX-e.left)/e.width*2-1,-(n.clientY-e.top)/e.height*2+1),Dr.setFromCamera(xm,Pt)}function pc(n,e,t,i,r,s){let a={touch:n,off:e,r:i.r,floor:i.floor,plate:!!i.plate,depth:0,maxDepth:r,rate:i.rate,grip:i.grip,held:null,pinch:s||null,bx:0,by:1,bz:0,cfg:i,ax:t.x,ay:t.y,az:t.z,c:new U,target:new U,mesh:new Ne(i.plate?ly:oy,i.plate?hy:cy)};a.plate?a.mesh.scale.set(i.r,1,i.r):a.mesh.scale.setScalar(i.r*.97),a.mesh.quaternion.setFromUnitVectors(t1,t),a.mesh.renderOrder=2,a.mesh.visible=dy,lp(a),a.c.copy(a.target),lp(a),ct.add(a.mesh),Ke.push(a),n.list.push(a)}function lp(n){if(n.pinch){let{sg:s,s:a,n:o}=n.pinch,l=n.touch.anchor,c=n.cfg,h=s*(c.spread-(c.spread-n.r-.035)*n.depth),u=n.r-c.sink*Math.min(1,n.depth*2.2);n.target.set(l.x+a.x*h+o.x*u,l.y+a.y*h+o.y*u,l.z+a.z*h+o.z*u),n.target.y<n.r+n.floor&&(n.target.y=n.r+n.floor),xo.set(l.x+o.x*c.hand-n.c.x,l.y+o.y*c.hand-n.c.y,l.z+o.z*c.hand-n.c.z).normalize(),n.bx=xo.x,n.by=xo.y,n.bz=xo.z,n.mesh.quaternion.setFromUnitVectors(t1,xo.negate());return}let e=n.touch,t=n.plate?0:n.r,i=n.depth-t;if(n.target.set(e.anchor.x+n.off.x+n.ax*i,e.anchor.y+n.off.y+n.ay*i,e.anchor.z+n.off.z+n.az*i),n.plate)return;let r=n.r+n.floor;n.target.y<r&&(n.target.y=r)}var G2=new fo,vm=new U;function py(n){if(n.button>0)return;op(n);let e=!!Re[Te].fluid,t=e?vy(Dr.ray):Dr.intersectObject(pr)[0];if(!t){if(Re[Te].wax&&fp(Dr.ray)){Ft.enabled=!1;try{Un.setPointerCapture(n.pointerId)}catch{}fr.set(n.pointerId,{traySweep:!0,list:[]}),Ie.wake()}return}Ft.enabled=!1;try{Un.setPointerCapture(n.pointerId)}catch{}let i=Ac;fr.size>=2&&i!=="palm"&&i!=="peel"&&(i="palm");let r=Xv[i],s=Re[Te].size;if(Re[Te].pressK&&(r={...r,rate:r.rate*Re[Te].pressK}),s){r={...r};for(let h of["r","maxDepth","floor","spread","sink","hand"])r[h]&&(r[h]*=s)}let a={t0:t.distance,anchor:t.point.clone(),home:t.point.clone(),lastPt:t.point.clone(),reach:r.grip?e?2.2:.9:99,peel:!!r.peel,list:[]};fr.set(n.pointerId,a);let o=new U;if(i==="peel"){let h=(t.normal||t.face.normal).clone().normalize();pc(a,o,h.clone().negate(),r,r.maxDepth),Re[Te].wax&&Pp(t.point,h,null)}else if(i==="poke"){let h=(t.normal||t.face.normal).clone().normalize();pc(a,o,h.negate(),r,r.maxDepth*(Re[Te].pokeK||1))}else if(i==="pinch"){let h=(t.normal||t.face.normal).clone().normalize(),u=new U().setFromMatrixColumn(Pt.matrixWorld,1);u.addScaledVector(h,-u.dot(h)),u.lengthSq()<.01&&u.setFromMatrixColumn(Pt.matrixWorld,0).addScaledVector(h,-u.dot(h)),u.normalize();for(let d of[1,-1])pc(a,o,u.clone().multiplyScalar(-d),r,r.maxDepth,{sg:d,s:u,n:h});e||(a.fixed=!0)}else{let h=e?oe:V,u=e?we.n:me,d=0,p=0;for(let g=0;g<u*3;g+=3)d+=h[g],p+=h[g+2];let f=new U(d/u,0,p/u).sub(t.point),x=f.length();f.normalize();let m=1/0;for(let g=0;g<u*3;g+=3){let _=h[g]*f.x+h[g+1]*f.y+h[g+2]*f.z;_<m&&(m=_)}let y=m-t.point.dot(f),v=(x-y)*(1-r.keep);a.fixed=!0,pc(a,f.clone().multiplyScalar(y),f,r,v)}Un.style.cursor="grabbing",uy++,navigator.vibrate?.(8);let l=Re[Te].sound,c=gr(t.point.x,t.point.y,t.point.z);e||l==="gel"?Ie.slimePress():Re[Te].wax||l==="crisp"||l==="fizz"||l==="sponge"?Ie.wake():Ie.press(c),Ie.pouchCrinkle(i==="palm"?.95:.72,c)}function fy(n){let e=fr.get(n.pointerId);if(!e)return;if(e.traySweep){op(n),fp(Dr.ray);return}if(e.fixed)return;if(op(n),vm.copy(e.anchor),Dr.ray.at(e.t0,e.anchor),e.peel&&Re[Te].wax){let i=Dr.intersectObject(pr)[0];if(i){let r=e.anchor.clone().sub(vm);Pp(i.point,(i.normal||i.face.normal).clone().normalize(),r)}else fp(Dr.ray)}let t=e.anchor.distanceTo(e.home);t>e.reach&&e.anchor.lerp(e.home,1-e.reach/t)}function n1(n){let e=fr.get(n.pointerId);if(!e)return;for(let i of e.list)ct.remove(i.mesh),Ke.splice(Ke.indexOf(i),1);if(fr.delete(n.pointerId),fr.size||(Ft.enabled=!0,Un.style.cursor="grab"),e.traySweep||e.peel)return;let t=e.anchor?gr(e.anchor.x,e.anchor.y,e.anchor.z):0;Re[Te].fluid||Re[Te].sound==="gel"||Re[Te].sound==="sponge"?Ie.slimeRelease():Re[Te].wax||Re[Te].sound==="crisp"||Re[Te].sound==="fizz"||Ie.release(t),Ie.pouchCrinkle(.45,t)}Un.addEventListener("pointermove",fy);Un.addEventListener("pointerup",n1);Un.addEventListener("pointercancel",n1);Un.addEventListener("contextmenu",n=>n.preventDefault());for(let n of document.querySelectorAll("#tools button"))n.onclick=()=>{Ac=n.dataset.tool,Hc("tool"),document.querySelectorAll("#tools button").forEach(e=>e.classList.toggle("on",e===n)),Ac==="peel"&&Re[Te].wax&&Gn("\u6CBF\u8721\u58F3\u8868\u9762\u6ED1\u52A8\uFF0C\u628A\u8106\u76AE\u6574\u7247\u6380\u4E0B\u6765")};for(let n of document.querySelectorAll("#feel button"))n.onclick=()=>{rp=n.dataset.feel,vp(),document.querySelectorAll("#feel button").forEach(e=>e.classList.toggle("on",e===n))};var Ie=(()=>{let n,e,t,i,r=!0,s=null,a=null,o=null,l=null,c=null,h=null,u=null,d=1,p=5200,f=document.getElementById("sound"),x='<svg class="ico" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9.5 9.5 0 0 1 0 13.6"/></svg>',m='<svg class="ico" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6"/><path d="M16 9l6 6"/></svg>';f.onclick=()=>{r=!r,f.innerHTML=r?x:m,!r&&e&&(e.gain.value=0),!r&&b&&(b.gain.cancelScheduledValues(0),b.gain.value=0),h&&n&&h.gain.setTargetAtTime(r?1:1e-4,n.currentTime,.02)};function y(G){let S=Math.floor(G.sampleRate*.18),T=G.createBuffer(2,S,G.sampleRate);for(let D=0;D<2;D++){let O=T.getChannelData(D);for(let L=0;L<S;L++){let k=Math.pow(1-L/S,3.2),E=L<400?.55:1;O[L]=(Math.random()*2-1)*k*E*.45}}return T}function v(){if(!n||!a||!c)return;let G=n.currentTime;a.gain.setTargetAtTime(ye.asmrOn?4:0,G,.05),c.gain.setTargetAtTime(ye.asmrOn?.2:0,G,.05)}function g(G,S=0){if(!(!n||!s))if(ye.asmrOn&&typeof n.createStereoPanner=="function"&&Math.abs(S)>.01){let T=n.createStereoPanner();T.pan.value=Math.max(-.88,Math.min(.88,S)),G.connect(T).connect(s)}else G.connect(s)}function _(){if(n)return;n=new(window.AudioContext||window.webkitAudioContext);let G=n.createBuffer(1,n.sampleRate*2,n.sampleRate),S=G.getChannelData(0);for(let D=0;D<S.length;D++)S[D]=Math.random()*2-1;i=G,s=n.createGain(),a=n.createBiquadFilter(),a.type="peaking",a.frequency.value=4300,a.Q.value=.9,a.gain.value=ye.asmrOn?4:0,o=n.createDynamicsCompressor(),o.threshold.value=-10,o.knee.value=12,o.ratio.value=4,o.attack.value=.003,o.release.value=.14,h=n.createGain(),h.gain.value=r?1:1e-4,l=n.createConvolver(),l.buffer=y(n),c=n.createGain(),c.gain.value=ye.asmrOn?.2:0,s.connect(a).connect(o),o.connect(h),o.connect(l).connect(c).connect(h),h.connect(n.destination);try{u=n.createMediaStreamDestination(),h.connect(u)}catch{u=null}let T=n.createBufferSource();T.buffer=G,T.loop=!0,t=n.createBiquadFilter(),t.type="bandpass",t.frequency.value=600,t.Q.value=1.4,e=n.createGain(),e.gain.value=0,T.connect(t).connect(e).connect(s),T.start(),P()}let R=window.NIE_SOUNDS,M={},w="wax",A=0,b=null,C=0;function P(){if(M={},b=null,N=null,z=null,!R)return;let G=n,S=M;for(let T in R.meta)R.load(T).then(D=>new Promise((O,L)=>{let k=G.decodeAudioData(D,O,L);k&&k.catch&&k.catch(()=>{})})).then(D=>{n===G&&(S[T]=D)}).catch(()=>{})}function I(G,S,T=.4,D=0,O=0,L=0,k=1,E=null,B=0){let W=M[G];if(!W||!r||!n)return!1;let Q=R.meta[G].on,X=Q[Math.random()*Q.length|0],ne=O||.85+Math.random()*.4,re=L||Math.min(X[1],T),ie=n.currentTime+D,de=S/Math.max(.06,X[2]),le=n.createBufferSource(),ge=n.createGain();le.buffer=W;try{le.playbackRate.setValueAtTime(ne,ie),k!==1&&le.playbackRate.linearRampToValueAtTime(ne*k,ie+re/ne)}catch{try{le.playbackRate.value=ne}catch{}}return ge.gain.setValueAtTime(de,ie),ge.gain.setValueAtTime(de,ie+re/ne*.7),ge.gain.linearRampToValueAtTime(1e-4,ie+re/ne),le.connect(ge),E?ge.connect(E):g(ge,B),le.start(ie,X[0],re+.02),!0}let N=null,z=null,H=0;function j(G=0){let S=n.createBiquadFilter();S.type="lowpass",S.frequency.value=p,S.Q.value=.65;let T=n.createBiquadFilter();return T.type="lowshelf",T.frequency.value=420,T.gain.value=p>6e3?3.5:7,S.connect(T),g(T,G),S}function K(G,S,T,D,O=0){if(!r||!n)return;let L=n.createOscillator(),k=n.createGain(),E=n.currentTime;L.frequency.setValueAtTime(G,E),L.frequency.exponentialRampToValueAtTime(S,E+D),k.gain.setValueAtTime(T,E),k.gain.exponentialRampToValueAtTime(.001,E+D),L.connect(k),g(k,O),L.start(E),L.stop(E+D)}let Y=null,ue=0,pe=0,q=0,J=0;function ae(G,S,T,D,O){if(!r||!n)return;Y||(Y=n.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=7e3,Y.connect(s));let L=n.createOscillator(),k=n.createGain(),E=Math.max(G,n.currentTime);L.frequency.setValueAtTime(S,E),L.frequency.exponentialRampToValueAtTime(S*(1+O),E+T),k.gain.setValueAtTime(1e-4,E),k.gain.exponentialRampToValueAtTime(D,E+.001),k.gain.exponentialRampToValueAtTime(1e-4,E+T),L.connect(k).connect(Y),L.start(E),L.stop(E+T+.01),ue++}function ee(G,S,T=0,D=1){if(!r||!n)return;let O=n.currentTime+T,L=Math.round((8+8*S)*Math.sqrt(D)),k=(.11+.07*S)*D;for(let E=0;E<L;E++){let B=E/(L-1),Q=(700+1500*(G?1-B:B))*(.8+Math.random()*.4);ae(O+B*k+Math.random()*.012,Q,.008+Math.random()*.012,(.05+.07*Math.random())*(.6+.5*S),.25+Math.random()*.5)}}return{setTempNorm(G){d=1-G*.17,p=Math.max(2600,Math.min(9200,5200-G*2600))},setAsmr(G){ye.asmrOn=G,v()},getStream(){return _(),u?u.stream:null},slimePress(){_(),n.resume(),pe=n.currentTime+.45},slimeRelease(){!r||!n||I("slime",.5,.45)||(ee(!1,.5),ae(n.currentTime+.14,900+Math.random()*200,.022,.24,1.2))},slimeMove(G,S,T){if(!r||!n||(e.gain.setTargetAtTime(0,n.currentTime,.03),T||n.currentTime<pe))return;if(M.slime){let L=Math.min(7,Math.max(0,G-.035)*22)*S;Math.random()<L&&I("slime",.22+Math.random()*.14,.3);return}let O=Math.min(45,Math.max(0,G-.035)*140)*S;O=Math.floor(O)+(Math.random()<O%1?1:0);for(let L=0;L<O;L++)ae(n.currentTime+Math.random()*S,800+Math.random()*1800,.007+Math.random()*.011,.03+Math.random()*.05,.2+Math.random()*.5)},get bubbles(){return ue},wake(){_(),n.state!=="running"&&n.resume()},get started(){return!!n},revive(){try{n&&n.close()}catch{}n=null,Y=null,e=null,t=null,pe=0,s=a=o=l=c=h=u=null,_(),n.state!=="running"&&n.resume()},crack(G,S,T=0){if(!r||!n)return;if(w==="soap"&&M.soap){let k=n.currentTime;if(k-A<.03)return;A=k,I("soap",(S?.5:.3)*(.6+Math.random()*.6),.13,0,0,0,1,null,T),q++;return}if(w==="beads"&&M.pop){let k=n.currentTime;if(k<A)return;A=k+.012+Math.random()*.022,I("pop",(S?.4:.26)*(.6+Math.random()*.7),.12,0,0,.09,1,null,T),q++;return}let D=1;if(w==="wax"&&M.crack1&&M.crack2&&(S||n.currentTime-A>.035)){A=n.currentTime;let k=Math.min(6,2+G+(S?1:0)),E=(.98+Math.random()*.16)*d,B=j(T),W=0;for(let Q=0;Q<k;Q++)I(Math.random()<.5?"crack1":"crack2",(S?.62:.42)*(1-.1*Q)*(.7+Math.random()*.5),.16,W,E-.055*Q,0,.82,B),W+=.013+Math.random()*.024;I("shatter",S?.64:.26,.3,.012,(S?.92:.8)*d,0,.85,B),D=d>1.05?.42:.3}let O=n.currentTime,L=Math.min(7,1+G+(S?2:0));for(let k=0;k<L;k++){let E=O+k*(.008+Math.random()*.026),B=.005+Math.random()*.011,W=n.createBufferSource(),Q=n.createBiquadFilter(),X=n.createGain();W.buffer=i,Q.type="highpass",Q.frequency.value=(2200+Math.random()*3800)*d,X.gain.setValueAtTime(D*(S?.36:.2)*(.6+Math.random()*.6),E),X.gain.exponentialRampToValueAtTime(.001,E+B),W.connect(Q).connect(X),g(X,T),W.start(E,Math.random()*1.8,B+.01)}q+=L},peel(G=0){if(!r||!n)return;let S=j(G);if(M.crack1&&M.crack2){let k=(1.12+Math.random()*.18)*d;I("crack1",.46,.11,0,k,0,.92,S),I("crack2",.34,.1,.024,k*.94,0,.88,S)}let T=n.currentTime,D=n.createBufferSource(),O=n.createBiquadFilter(),L=n.createGain();D.buffer=i,O.type="bandpass",O.frequency.value=4600*d,O.Q.value=1.6,L.gain.setValueAtTime(.24,T),L.gain.exponentialRampToValueAtTime(.001,T+.055),D.connect(O).connect(L),g(L,G),D.start(T,Math.random()*1.5,.06)},shardBounce(G=0,S=1.2,T="ceramic"){if(!r||!n)return;let D=n.currentTime;if(D-C<.024)return;C=D;let O=Math.min(.24,Math.max(.03,S*.075));if(T==="ceramic"){let L=(2400+Math.random()*1600)*d,k=n.createOscillator(),E=n.createOscillator(),B=n.createGain();k.type="sine",E.type="triangle",k.frequency.setValueAtTime(L,D),E.frequency.setValueAtTime(L*1.63,D),B.gain.setValueAtTime(O*.85,D),B.gain.exponentialRampToValueAtTime(8e-4,D+.048),k.connect(B),E.connect(B),g(B,G),k.start(D),E.start(D),k.stop(D+.052),E.stop(D+.052)}else if(T==="wood"){let L=680+Math.random()*420,k=n.createOscillator(),E=n.createGain();k.type="triangle",k.frequency.setValueAtTime(L,D),k.frequency.exponentialRampToValueAtTime(L*.65,D+.042),E.gain.setValueAtTime(O*.95,D),E.gain.exponentialRampToValueAtTime(8e-4,D+.045),k.connect(E),g(E,G),k.start(D),k.stop(D+.048)}else{let L=n.createBufferSource(),k=n.createBiquadFilter(),E=n.createGain();L.buffer=i,k.type="lowpass",k.frequency.value=950,E.gain.setValueAtTime(O*.6,D),E.gain.exponentialRampToValueAtTime(8e-4,D+.025),L.connect(k).connect(E),g(E,G),L.start(D,Math.random(),.03)}},chill(){if(_(),!r||!n)return;n.resume();let G=n.currentTime;[1318.5,1760,2093,2637].forEach((S,T)=>{let D=n.createOscillator(),O=n.createGain();D.type="sine",D.frequency.setValueAtTime(S,G+T*.055),O.gain.setValueAtTime(1e-4,G+T*.055),O.gain.linearRampToValueAtTime(.08,G+T*.055+.012),O.gain.exponentialRampToValueAtTime(5e-4,G+T*.055+.36),D.connect(O),g(O,(T-1.5)*.35),D.start(G+T*.055),D.stop(G+T*.055+.38)})},dip(){if(_(),!r||!n)return;n.resume();let G=n.currentTime,S=n.createBufferSource(),T=n.createBiquadFilter(),D=n.createGain();S.buffer=i,T.type="bandpass",T.Q.value=2.4,T.frequency.setValueAtTime(360,G),T.frequency.exponentialRampToValueAtTime(1400,G+.28),T.frequency.exponentialRampToValueAtTime(520,G+.65),D.gain.setValueAtTime(.001,G),D.gain.linearRampToValueAtTime(.18,G+.16),D.gain.exponentialRampToValueAtTime(.001,G+.68),S.connect(T).connect(D),g(D,0),S.start(G,0,.7)},allCrushed(){if(!r||!n)return;let G=n.currentTime;[880,1108.7,1318.5].forEach((S,T)=>{let D=n.createOscillator(),O=n.createGain();D.type="sine",D.frequency.setValueAtTime(S,G+T*.07),O.gain.setValueAtTime(.06,G+T*.07),O.gain.exponentialRampToValueAtTime(6e-4,G+T*.07+.45),D.connect(O),g(O,(T-1)*.3),D.start(G+T*.07),D.stop(G+T*.07+.48)})},get cracks(){return q},set kit(G){w=G},get samples(){return Object.keys(M)},fizzOpen(){if(!r||!n||!M.fizz)return;let G=n.currentTime;if(G-H<.2)return;H=G,z||(z=b=n.createGain(),z.connect(s)),z.gain.value=1;let S=n.createBufferSource(),T=n.createGain();S.buffer=M.fizz,S.loop=!0,T.gain.setValueAtTime(1e-4,G),T.gain.linearRampToValueAtTime(5.6,G+.04),T.gain.setTargetAtTime(0,G+.06,1.05),S.connect(T).connect(z),S.start(G,Math.random()*4),S.stop(G+5.2)},fizz(G,S,T){if(!r||!n)return;let D=Math.min(260,G*.45)*S;D=Math.floor(D)+(Math.random()<D%1?1:0);for(let L=0;L<D;L++)ae(n.currentTime+Math.random()*S,2200+Math.random()*5200,.003+Math.random()*.007,.018+Math.random()*.03,.15);let O=Math.min(26,G*.04)*S;O=Math.floor(O)+(Math.random()<O%1?1:0);for(let L=0;L<O;L++)ae(n.currentTime+Math.random()*S,500+Math.random()*900,.012+Math.random()*.02,.1+Math.random()*.1,.6)},crunch(G,S){if(!r||!n)return;let T=Math.min(120,Math.max(0,G-.02)*110)*S;T=Math.floor(T)+(Math.random()<T%1?1:0);for(let D=0;D<T;D++)this.crack(0,!1,(Math.random()-.5)*.5)},get _dbg(){return{ctx:n,wet:Y}},press(G=0){_(),n.resume(),J=n.currentTime},release(G=0){if(!n)return;let S=Math.min(1,(n.currentTime-J)/.55),T=.12+.88*S*S;I("squish",.34*T,0,0,1.05+Math.random()*.2,.1,1,null,G)||K(210,420,.12*T,.07,G)},pouchCrinkle(G=.7,S=0){if(!r||!n||!i)return;let T=n.currentTime,D=Math.max(2,Math.min(6,Math.round(2+G*4)));for(let O=0;O<D;O++){let L=T+O*(.008+Math.random()*.022),k=.006+Math.random()*.014,E=n.createBufferSource(),B=n.createBiquadFilter(),W=n.createBiquadFilter(),Q=n.createGain();E.buffer=i,B.type="bandpass",B.frequency.value=3400+Math.random()*5200,B.Q.value=3.2+Math.random()*3.8,W.type="highpass",W.frequency.value=2200;let X=(.045+Math.random()*.055)*G*(1-O*.1);Q.gain.setValueAtTime(1e-4,L),Q.gain.linearRampToValueAtTime(X,L+.0012),Q.gain.exponentialRampToValueAtTime(4e-4,L+k),E.connect(W).connect(B).connect(Q),g(Q,Math.max(-.85,Math.min(.85,S+(Math.random()-.5)*.24))),E.start(L,Math.random()*1.6,k+.012)}},pouchRustle(G,S,T=0){if(!r||!n||!i||G<.08)return;let O=Math.min(26,(G-.08)*14)*S;if(Math.random()>=O)return;let L=n.currentTime,k=.01+Math.random()*.018,E=n.createBufferSource(),B=n.createBiquadFilter(),W=n.createGain();E.buffer=i,B.type="bandpass",B.frequency.value=4100+Math.random()*4400,B.Q.value=2.6+Math.random()*3.2;let Q=Math.min(.075,.018+G*.022)*(.7+Math.random()*.5);W.gain.setValueAtTime(1e-4,L),W.gain.linearRampToValueAtTime(Q,L+.002),W.gain.exponentialRampToValueAtTime(4e-4,L+k),E.connect(B).connect(W),g(W,Math.max(-.85,Math.min(.85,T+(Math.random()-.5)*.2))),E.start(L,Math.random()*1.6,k+.01)},update(G){if(!n||!r)return;let S=n.currentTime;e.gain.setTargetAtTime(0,S,.04),t.frequency.setTargetAtTime(380+Math.min(G,3)*420,S,.05)}}})(),No=!1;document.addEventListener("visibilitychange",()=>{document.hidden&&(No=!0)});addEventListener("pagehide",()=>{No=!0});addEventListener("blur",()=>{ji&&(No=!0)});for(let n of["pointerdown","touchend","click","keydown"])addEventListener(n,()=>{No&&Ie.started?(No=!1,Ie.revive()):Ie.wake()},{capture:!0,passive:!0});for(let n of["contextmenu","selectstart","dragstart"])document.addEventListener(n,e=>e.preventDefault());Un.addEventListener("touchstart",n=>n.preventDefault(),{passive:!1});document.getElementById("toyTitle").addEventListener("click",()=>document.body.classList.add("clean"));document.getElementById("cleanExit").addEventListener("click",()=>document.body.classList.remove("clean"));function Wo(){let n=innerWidth,e=innerHeight;Xi.setSize(n,e,!1),Pt.aspect=n/e;let t=n/e;Pt.fov=t<.65?46:t<.95?40:34,Pt.updateProjectionMatrix()}addEventListener("resize",Wo);Wo();var Nd=performance.now(),di=!1,Od=new U;function cp(n){if(!di){Nd=n,requestAnimationFrame(cp);return}let e=Math.min((n-Nd)/1e3,1/30);Nd=n,Zm.uTime.value=n*.001,window.__manual||i1(e),Ft.update(),V_(n),ye.shake>5e-4?(Od.set((Math.random()-.5)*ye.shake,(Math.random()-.5)*ye.shake,(Math.random()-.5)*ye.shake*.5),Pt.position.add(Od),Xi.render(ct,Pt),Pt.position.sub(Od),ye.shake*=Math.exp(-18*e)):(ye.shake=0,Xi.render(ct,Pt)),requestAnimationFrame(cp)}function i1(n){if(n>0){let e=Wc(),t=!!Re[Te].wax;if(ye.tempMode==="chilled"&&Ke.length>0&&ye.tempC<16&&(ye.tempC=Math.min(16,ye.tempC+n*.42),Ie.setTempNorm(Gc()),Dp(),qc()),ye.dipAnim>0){ye.dipAnim=Math.max(0,ye.dipAnim-n*1.4);let a=1+Math.sin(ye.dipAnim*Math.PI)*.045;St.scale.setScalar(a)}else St.scale.x!==1&&St.scale.setScalar(1);let i=0;for(let a of Ke){let o=a.rate;t&&!a.touch.peel&&Ry(a.c,a.plate?.9:a.r+.22)?(o*=e.resistFactor,a.tension=Math.min(1,(a.tension||0)+n*2.6)):a.tension=Math.max(0,(a.tension||0)-n*4),a.depth+=(a.maxDepth-a.depth)*(1-Math.exp(-o*n)),lp(a),a.depth>i&&(i=a.depth)}if(Re[Te].fluid){Gi+=n;let a=0;for(;Gi>=we.dt&&a<3;)Ep(),Gi-=we.dt,a++;a===3&&(Gi=0),Tp()}else{let a=n/fm;for(let o=0;o<fm;o++)Qm(a);Wi.faceMix.value+=((i>.12?1:0)-Wi.faceMix.value)*(1-Math.exp(-14*n)),e1(),t?(U_(n,kn),zy(n),Cy(n),Rm(n),o1(n),Te==="tanghulu"&&Ut&&St.geometry.attributes.position&&wi.updateSesame(Ut,St.geometry.attributes.position.array,St.geometry.attributes.normal.array,hn,Ms,cn,Ae.n)):Rm(n),Re[Te].beads&&m1(),Re[Te].fizz&&x1(n),Re[Te].soap&&v1(n),Re[Te].bag&&T1(),Re[Te].yolk&&z_(n)}for(let a of Ke)a.mesh.position.copy(a.c);let r=wi.updatePouch(Ke,n);if(r>.08){let a=Ke[0],o=a?gr(a.c.x,a.c.y,a.c.z):0;Ie.pouchRustle(r,n,o)}let s=Re[Te].sound;Re[Te].fluid||s==="gel"?Ie.slimeMove(kn,n,Ke.some(a=>a.depth<a.maxDepth*.97)):s==="crisp"?(Ie.update(0),Ie.crunch(kn*5+(Ke.some(a=>a.depth<a.maxDepth*.985)?.85:0),n)):s==="sponge"?(Ie.update(0),Ie.fizz(Math.min(520,kn*2600),n),Ie.crunch(kn*.5,n)):s==="fizz"?(Ie.update(0),Ie.fizz(Qe.rate,n,Qe.gas>0)):Ie.update(t?0:kn)}}var we={n:0,MAX:2400,dt:1/120,h:.286,space:.13,rho0:4.3,k:.006,kNear:.012,spring:.12,yieldR:.12,plast:8,visc:.08,drag:1,gravity:12,rad:.055,stick:.75,trayR:2.15,top:4.4},ui=32,oe=new Float32Array(we.MAX*3),on=new Float32Array(we.MAX*3),Ct=new Float32Array(we.MAX*3),vo=new Float32Array(we.MAX),yo=new Float32Array(we.MAX),ur=new Int32Array(we.MAX*ui),zd=new Float32Array(we.MAX*ui),As=12e4,bo=new Int32Array(As),So=new Int32Array(As),Fd=new Float32Array(As),ym=new Float32Array(As),_m=new Float32Array(As),Mm=new Float32Array(As),Fi=0,Gi=0,Tt=22,Cc=-Tt*we.h/2,ar=new Int32Array(Tt*Tt*Tt+1),Bd=new Int32Array(we.MAX),hp=new Int32Array(we.MAX),my={slime:{spring:.12,yieldR:.12,plast:8,visc:.08,drag:1,gravity:12,stick:.75,body:0,coh:1,mcR:.33,mcIso:3,color:8840146,transmission:.35,atten:5231288,ior:1.35,env:1.2},cream:{spring:.07,yieldR:.1,plast:6,visc:.14,drag:1.6,gravity:9,stick:.7,body:.075,coh:.9,mcR:.33,mcIso:2.6,color:16768160,transmission:0,atten:16768160,rough:.14,coat:.94,coatRough:.05,ior:1.44,env:1.45},yolk:{spring:0,yieldR:.12,plast:12,visc:.022,drag:.18,gravity:12,stick:.14,body:.075,coh:.16,mcR:.27,mcIso:2,color:16747528,transmission:.14,atten:14241280,rough:.03,coat:1,coatRough:.02,ior:1.47,env:1.85}};function up(n){let e=my[n];Object.assign(we,{spring:e.spring,yieldR:e.yieldR,plast:e.plast,visc:e.visc,drag:e.drag,gravity:e.gravity,stick:e.stick,body:e.body,coh:e.coh}),Ln.R=e.mcR,Ln.iso=e.mcIso,ci.color.set(e.color),ci.transmission=ji?0:e.transmission,ci.attenuationColor.set(e.atten),ci.roughness=e.rough??.07,ci.clearcoat=e.coat??1,ci.clearcoatRoughness=e.coatRough??.03,ci.ior=e.ior??1.38,ci.envMapIntensity=e.env??1.25,ci.needsUpdate=!0}var Fn=20,Xo=new Int32Array(6*Fn*Fn),bm=!1;function Xc(n,e,t,i){let r=Math.abs(n),s=Math.abs(e),a=Math.abs(t),o,l,c;return r>=s&&r>=a?(o=n>0?0:1,l=e/r,c=t/r):s>=a?(o=e>0?2:3,l=n/s,c=t/s):(o=t>0?4:5,l=n/a,c=e/a),(o*i+Math.min(i-1,(c+1)*.5*i|0))*i+Math.min(i-1,(l+1)*.5*i|0)}function Sp(){if(bm)return;bm=!0;let n=new Float32Array(6*Fn*Fn).fill(-2);for(let e=0;e<6;e++)for(let t=0;t<Fn;t++)for(let i=0;i<Fn;i++){let r=(i+.5)/Fn*2-1,s=(t+.5)/Fn*2-1,a=e%2?-1:1,o,l,c;e<2?(o=a,l=r,c=s):e<4?(l=a,o=r,c=s):(c=a,o=r,l=s);let h=Math.hypot(o,l,c),u=(e*Fn+t)*Fn+i;o/=h,l/=h,c/=h;for(let d=0;d<me;d++){let p=o*be[d*3]+l*be[d*3+1]+c*be[d*3+2];p>n[u]&&(n[u]=p,Xo[u]=d)}}}var ci=new bt({color:8840146,roughness:.07,clearcoat:1,clearcoatRoughness:.03,transmission:.35,thickness:.9,ior:1.35,attenuationColor:new Me(5231288),attenuationDistance:1.4}),Ln={c:ji?.11:.085,R:.33,iso:3,MX:80,MY:64,MZ:80,MAXV:36e3*3},gy=new Float32Array(Ln.MX*Ln.MY*Ln.MZ),Sc=new Float32Array(Ln.MAXV*3),Ec=new Float32Array(Ln.MAXV*3),pa=new Float32Array(36),fa=new Float32Array(36),dr=new dt;dr.setAttribute("position",new it(Sc,3).setUsage(rn));dr.setAttribute("normal",new it(Ec,3).setUsage(rn));dr.boundingSphere=new pn(new U(0,1,0),6);var Rs=new Ne(dr,ci);Rs.castShadow=!0;Rs.receiveShadow=!0;Rs.frustumCulled=!1;Rs.visible=!1;ct.add(Rs);function xy(){let n=0,e=11,t=()=>(e=e*16807%2147483647)/2147483647-.5,i=we.space;for(let r=.07;r<.85;r+=i)for(let s=-1.3;s<=1.3;s+=i)for(let a=-1.2;a<=1.2;a+=i)(s/1.3)**2+(r/.8)**2+(a/1.2)**2>1||n>=we.MAX||(oe[n*3]=s+t()*i*.3,oe[n*3+1]=r+t()*i*.2,oe[n*3+2]=a+t()*i*.3,n++);we.n=n,on.set(oe),Ct.fill(0),ur.fill(-1),Gi=0}function dp(){let n=we.n,e=we.h,t=1/e,i=Tt*Tt;ar.fill(0);for(let a=0;a<n;a++){let o=Math.min(Tt-1,Math.max(0,(oe[a*3]-Cc)*t|0)),l=Math.min(Tt-1,Math.max(0,oe[a*3+1]*t|0)),c=Math.min(Tt-1,Math.max(0,(oe[a*3+2]-Cc)*t|0)),h=o+l*Tt+c*i;Bd[a]=h,ar[h+1]++}for(let a=0;a<Tt*i;a++)ar[a+1]+=ar[a];let r=dp.fill||(dp.fill=new Int32Array(Tt*i));r.set(ar.subarray(0,Tt*i));for(let a=0;a<n;a++)hp[r[Bd[a]]++]=a;Fi=0;let s=e*e;for(let a=0;a<n;a++){let o=Bd[a],l=o%Tt,c=(o/Tt|0)%Tt,h=o/i|0,u=oe[a*3],d=oe[a*3+1],p=oe[a*3+2];for(let f=-1;f<=1;f++){let x=h+f;if(!(x<0||x>=Tt))for(let m=-1;m<=1;m++){let y=c+m;if(!(y<0||y>=Tt))for(let v=-1;v<=1;v++){let g=l+v;if(g<0||g>=Tt)continue;let _=g+y*Tt+x*i;for(let R=ar[_],M=ar[_+1];R<M;R++){let w=hp[R];if(w<=a)continue;let A=oe[w*3]-u,b=oe[w*3+1]-d,C=oe[w*3+2]-p;A*A+b*b+C*C<s&&Fi<As&&(bo[Fi]=a,So[Fi]=w,Fi++)}}}}}}function Ep(){let n=we.n,e=n*3,t=we.dt,i=we.h,r=1/i;for(let M of Ke){let w=M.target.x-M.c.x,A=M.target.y-M.c.y,b=M.target.z-M.c.z,C=Math.hypot(w,A,b),P=Xm*t,I=C>P?P/C:1;M.c.x+=w*I,M.c.y+=A*I,M.c.z+=b*I}let s=(we.tick=(we.tick|0)+1)&1;s&&dp();let a=we.gravity*t;for(let M=1;M<e;M+=3)Ct[M]-=a;for(let M=0;M<Fi;M++){let w=bo[M]*3,A=So[M]*3,b=oe[A]-oe[w],C=oe[A+1]-oe[w+1],P=oe[A+2]-oe[w+2],I=we.visc*(1-Math.sqrt(b*b+C*C+P*P)*r),N=(Ct[A]-Ct[w])*I,z=(Ct[A+1]-Ct[w+1])*I,H=(Ct[A+2]-Ct[w+2])*I;Ct[w]+=N,Ct[w+1]+=z,Ct[w+2]+=H,Ct[A]-=N,Ct[A+1]-=z,Ct[A+2]-=H}for(let M=0;M<e;M++)on[M]=oe[M],oe[M]+=Ct[M]*t;if(s)for(let M=0;M<Fi;M++){let w=bo[M],A=So[M],b=w*ui,C=-1,P=!1;for(let I=0;I<ui;I++){let N=ur[b+I];if(N===A){P=!0;break}N<0&&C<0&&(C=I)}!P&&C>=0&&(ur[b+C]=A,zd[b+C]=i)}let o=we.spring,l=we.yieldR,c=we.plast*t;for(let M=0;M<n;M++)for(let w=0,A=M*ui;w<ui;w++){let b=ur[A+w];if(b<0)continue;let C=M*3,P=b*3,I=oe[P]-oe[C],N=oe[P+1]-oe[C+1],z=oe[P+2]-oe[C+2],H=Math.sqrt(I*I+N*N+z*z)+1e-9,j=zd[A+w],K=l*j;if(H>j+K?j+=c*(H-j-K):H<j-K&&(j-=c*(j-K-H)),j>i){ur[A+w]=-1;continue}zd[A+w]=j;let Y=o*(1-j*r)*(j-H)*.5/H;oe[C]-=I*Y,oe[C+1]-=N*Y,oe[C+2]-=z*Y,oe[P]+=I*Y,oe[P+1]+=N*Y,oe[P+2]+=z*Y}vo.fill(0,0,n),yo.fill(0,0,n);for(let M=0;M<Fi;M++){let w=bo[M],A=So[M],b=oe[A*3]-oe[w*3],C=oe[A*3+1]-oe[w*3+1],P=oe[A*3+2]-oe[w*3+2],I=Math.sqrt(b*b+C*C+P*P)+1e-9,N=1-I*r;if(N<=0){Fd[M]=0;continue}Fd[M]=N,ym[M]=b/I,_m[M]=C/I,Mm[M]=P/I;let z=N*N;vo[w]+=z,vo[A]+=z,yo[w]+=z*N,yo[A]+=z*N}let h=we.k,u=we.kNear,d=we.rho0,p=we.coh;for(let M=0;M<Fi;M++){let w=Fd[M];if(w<=0)continue;let A=bo[M],b=So[M],C=(vo[A]+vo[b]-2*d)*.5;C<0&&(C*=p);let P=(h*C*w+u*(yo[A]+yo[b])*.5*w*w)*.5,I=ym[M]*P,N=_m[M]*P,z=Mm[M]*P;oe[A*3]-=I,oe[A*3+1]-=N,oe[A*3+2]-=z,oe[b*3]+=I,oe[b*3+1]+=N,oe[b*3+2]+=z}let f=we.rad,x=1-we.stick,m=we.trayR,y=we.top,v=Ke.length;for(let M=0;M<e;M+=3){for(let A=0;A<v;A++){let b=Ke[A],C=b.c,P=oe[M]-C.x,I=oe[M+1]-C.y,N=oe[M+2]-C.z;if(b.plate){let ae=P*b.ax+I*b.ay+N*b.az-f;ae<0&&(oe[M]-=ae*b.ax,oe[M+1]-=ae*b.ay,oe[M+2]-=ae*b.az);continue}let z=b.pinch?b.bx:-b.ax,H=b.pinch?b.by:-b.ay,j=b.pinch?b.bz:-b.az,K=Math.max(0,P*z+I*H+N*j),Y=P-K*z,ue=I-K*H,pe=N-K*j,q=b.r+f,J=Y*Y+ue*ue+pe*pe;if(J<q*q&&J>1e-10){let ae=q/Math.sqrt(J)-1;oe[M]+=Y*ae,oe[M+1]+=ue*ae,oe[M+2]+=pe*ae}}if(we.body){let A=oe[M],b=oe[M+1]-Sn,C=oe[M+2],P=Math.sqrt(A*A+b*b+C*C)||1e-6,I=Xo[Xc(A/P,b/P,C/P,Fn)]*3,N=V[I+1]-Sn,z=Math.sqrt(V[I]*V[I]+N*N+V[I+2]*V[I+2])+we.body;if(P<z){let H=(P+Math.min(z-P,.012))/P;oe[M]=A*H,oe[M+1]=Sn+b*H,oe[M+2]=C*H}}oe[M]>1.6?oe[M]=1.6:oe[M]<-1.6&&(oe[M]=-1.6),oe[M+2]>1.56?oe[M+2]=1.56:oe[M+2]<-1.56&&(oe[M+2]=-1.56);let w=Math.max(f,Pr(oe[M],oe[M+2])-.16);oe[M+1]<f?(oe[M+1]=f,oe[M]=on[M]+(oe[M]-on[M])*x,oe[M+2]=on[M+2]+(oe[M+2]-on[M+2])*x):oe[M+1]>w&&(oe[M+1]=w,oe[M]=on[M]+(oe[M]-on[M])*.85,oe[M+2]=on[M+2]+(oe[M+2]-on[M+2])*.85)}for(let M of Ke){if(!M.grip)continue;let w=M.c;if(!M.heldS&&M.depth>M.maxDepth*.85){let A=[],b=[],C=M.r+.15;for(let P=0;P<e;P+=3){let I=oe[P]-w.x,N=oe[P+1]-w.y,z=oe[P+2]-w.z;I*I+N*N+z*z<C*C&&(A.push(P),b.push(I,N,z))}M.heldS={idx:A,off:b}}if(M.heldS)for(let A=0,{idx:b,off:C}=M.heldS;A<b.length;A++){let P=b[A];oe[P]=Math.max(-1.6,Math.min(1.6,w.x+C[A*3])),oe[P+2]=Math.max(-1.56,Math.min(1.56,w.z+C[A*3+2]));let I=Math.max(f,Pr(oe[P],oe[P+2])-.16);oe[P+1]=Math.max(f,Math.min(I,w.y+C[A*3+1]))}}let g=1/t,_=Math.exp(-we.drag*t),R=0;if(we.body){let M=3.6*t;for(let w=0;w<e;w++){let A=oe[w]-on[w];A>M?oe[w]=on[w]+M:A<-M&&(oe[w]=on[w]-M)}}for(let M=0;M<e;M++){let w=(oe[M]-on[M])*g*_;Ct[M]=w,R+=w*w}kn=Math.sqrt(R/n)*.8}function Tp(){if(!we.n){dr.setDrawRange(0,0);return}let n=we.n*3,e=Ln.c,t=1/e,i=Ln.R,r=i*i,s=1/r,a=Ln.iso,o=gy,l=1e9,c=1e9,h=1e9,u=-1e9,d=-1e9,p=-1e9;for(let w=0;w<n;w+=3){let A=oe[w],b=oe[w+1],C=oe[w+2];A<l&&(l=A),A>u&&(u=A),b<c&&(c=b),b>d&&(d=b),C<h&&(h=C),C>p&&(p=C)}let f=i+e;l-=f,c-=f,h-=f;let x=Math.min(Ln.MX,Math.ceil((u+f-l)*t)+1),m=Math.min(Ln.MY,Math.ceil((d+f-c)*t)+1),y=Math.min(Ln.MZ,Math.ceil((p+f-h)*t)+1),v=x*m;o.fill(0,0,v*y);let g=i*t;for(let w=0;w<n;w+=3){let A=(oe[w]-l)*t,b=(oe[w+1]-c)*t,C=(oe[w+2]-h)*t,P=Math.max(0,Math.ceil(A-g)),I=Math.min(x-1,Math.floor(A+g)),N=Math.max(0,Math.ceil(b-g)),z=Math.min(m-1,Math.floor(b+g)),H=Math.max(0,Math.ceil(C-g)),j=Math.min(y-1,Math.floor(C+g));for(let K=H;K<=j;K++){let Y=(K-C)*e,ue=Y*Y;for(let pe=N;pe<=z;pe++){let q=(pe-b)*e,J=ue+q*q;if(J>=r)continue;let ae=P+pe*x+K*v;for(let ee=P;ee<=I;ee++,ae++){let G=(ee-A)*e,S=J+G*G;if(S<r){let T=1-S*s;o[ae]+=T*T*T}}}}}let _=(w,A,b,C,P,I,N)=>{let z=A+b*x+C*v,H=P+I*x+N*v,j=o[z],K=o[H],Y=(a-j)/(K-j),ue=w*3;pa[ue]=l+(A+(P-A)*Y)*e,pa[ue+1]=c+(b+(I-b)*Y)*e,pa[ue+2]=h+(C+(N-C)*Y)*e;let pe=o[A>0?z-1:z]-o[A<x-1?z+1:z],q=o[b>0?z-x:z]-o[b<m-1?z+x:z],J=o[C>0?z-v:z]-o[C<y-1?z+v:z],ae=o[P>0?H-1:H]-o[P<x-1?H+1:H],ee=o[I>0?H-x:H]-o[I<m-1?H+x:H],G=o[N>0?H-v:H]-o[N<y-1?H+v:H],S=pe+(ae-pe)*Y,T=q+(ee-q)*Y,D=J+(G-J)*Y,O=1/(Math.sqrt(S*S+T*T+D*D)||1);fa[ue]=S*O,fa[ue+1]=T*O,fa[ue+2]=D*O},R=0,M=Ln.MAXV*3-9;for(let w=0;w<y-1;w++)for(let A=0;A<m-1;A++){let b=A*x+w*v;for(let C=0;C<x-1;C++,b++){let P=0;o[b]<a&&(P|=1),o[b+1]<a&&(P|=2),o[b+x]<a&&(P|=8),o[b+1+x]<a&&(P|=4),o[b+v]<a&&(P|=16),o[b+1+v]<a&&(P|=32),o[b+x+v]<a&&(P|=128),o[b+1+x+v]<a&&(P|=64);let I=Rf[P];if(!I)continue;let N=C+1,z=A+1,H=w+1;I&1&&_(0,C,A,w,N,A,w),I&2&&_(1,N,A,w,N,z,w),I&4&&_(2,C,z,w,N,z,w),I&8&&_(3,C,A,w,C,z,w),I&16&&_(4,C,A,H,N,A,H),I&32&&_(5,N,A,H,N,z,H),I&64&&_(6,C,z,H,N,z,H),I&128&&_(7,C,A,H,C,z,H),I&256&&_(8,C,A,w,C,A,H),I&512&&_(9,N,A,w,N,A,H),I&1024&&_(10,N,z,w,N,z,H),I&2048&&_(11,C,z,w,C,z,H);for(let j=P*16;bd[j]!==-1&&R<M;j+=3)for(let K=0;K<3;K++,R+=3){let Y=bd[j+K]*3;Sc[R]=pa[Y],Sc[R+1]=pa[Y+1],Sc[R+2]=pa[Y+2],Ec[R]=fa[Y],Ec[R+1]=fa[Y+1],Ec[R+2]=fa[Y+2]}}}for(let w of[dr.attributes.position,dr.attributes.normal])w.clearUpdateRanges(),w.addUpdateRange(0,R),w.needsUpdate=!0;dr.setDrawRange(0,R/3),we.tris=R/9}function vy(n){let e=n.origin,t=n.direction,i=.12,r=1/0;for(let l=0,c=we.n*3;l<c;l+=3){let h=oe[l]-e.x,u=oe[l+1]-e.y,d=oe[l+2]-e.z,p=h*t.x+u*t.y+d*t.z,f=h*h+u*u+d*d-p*p;if(f<i*i){let x=p-Math.sqrt(i*i-f);x>0&&x<r&&(r=x)}}if(r===1/0)return null;let s=n.at(r,new U),a=new U,o=0;for(let l=0,c=we.n*3;l<c;l+=3){let h=oe[l]-s.x,u=oe[l+1]-s.y,d=oe[l+2]-s.z;h*h+u*u+d*d<.2&&(a.x-=h,a.y-=u,a.z-=d,o++)}return a.lengthSq()<1e-4*o*o&&a.set(0,1,0),{distance:r,point:s,normal:a.normalize()}}function Pc(n,e,t){n*=1.08,e*=.88,t*=1.02;let i=e+.52;return e=-.52+.625*i+.375*Math.sqrt(i*i+.015),[n,e,t]}function Sm(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#ff8fa6",t.fillRect(0,0,512,512);let i=5,r=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<5e3;a++)t.fillStyle=r()<.5?"rgba(255,255,255,.07)":"rgba(150,40,70,.06)",t.beginPath(),t.arc(r()*512,r()*512,1+r()*2.5,0,7),t.fill();let s=new vt(e);return s.colorSpace=ut,s.anisotropy=8,s}var Ae={n:0,max:236,plates:28,crackAt:.07,shatterAt:.17},Ze=new Float32Array(Ae.max*3),cn=new Uint8Array(256*4),La=new Uint8Array(me),$n=new Uint8Array(Ae.max),Eo=new Float32Array(Ae.max),pp=new Float32Array(Ae.max),To=0,xa=0,wo=0,_s=1,Em=!1,Oo=0,r1=0,yy=0,Hn=12,zo=32,jc=new Int16Array(6*Hn*Hn*zo);function _y(n,e,t){let i=Math.abs(n),r=Math.abs(e),s=Math.abs(t),a,o,l;i>=r&&i>=s?(a=n>0?0:1,o=e/i,l=t/i):r>=s?(a=e>0?2:3,o=n/r,l=t/r):(a=t>0?4:5,o=n/s,l=e/s);let c=Math.min(Hn-1,(o+1)*.5*Hn|0),h=Math.min(Hn-1,(l+1)*.5*Hn|0);return(a*Hn+h)*Hn+c}function s1(){let n=new Float32Array(Ae.n),e=Array.from({length:Ae.n},(t,i)=>i);for(let t=0;t<6;t++)for(let i=0;i<Hn;i++)for(let r=0;r<Hn;r++){let s=(r+.5)/Hn*2-1,a=(i+.5)/Hn*2-1,o=t%2?-1:1,l,c,h;t<2?(l=o,c=s,h=a):t<4?(c=o,l=s,h=a):(h=o,l=s,c=a);let u=Math.hypot(l,c,h);l/=u,c/=u,h/=u;for(let p=0;p<Ae.n;p++)n[p]=l*Ze[p*3]+c*Ze[p*3+1]+h*Ze[p*3+2];e.sort((p,f)=>n[f]-n[p]);let d=((t*Hn+i)*Hn+r)*zo;for(let p=0;p<zo;p++)jc[d+p]=e[p]}}function wp(n,e,t){let i=-2,r=-2,s=0,a=0;for(let o=_y(n,e,t)*zo,l=o+zo;o<l;o++){let c=jc[o],h=n*Ze[c*3]+e*Ze[c*3+1]+t*Ze[c*3+2];h>i?(r=i,a=s,i=h,s=c):h>r&&(r=h,a=c)}Oo=s,r1=a,yy=Math.acos(Math.min(1,r))-Math.acos(Math.min(1,i))}function My(){if(Em)return;Em=!0;let n=3,e=()=>(n=n*16807%2147483647)/2147483647,t=()=>{let s,a,o,l;do s=e()*2-1,a=e()*2-1,o=e()*2-1,l=s*s+a*a+o*o;while(l>1||l<1e-4);return l=Math.sqrt(l),[s/l,a/l,o/l]},i=Array.from({length:5},t);for(let s=0;Ae.n<Ae.max&&s<3e4;s++){let[a,o,l]=t(),c=0;for(let p of i)c+=Math.max(0,a*p[0]+o*p[1]+l*p[2])**2;let h=.085+.2*Math.min(1,c*.7)*(.5+e()),u=Math.cos(h),d=!0;for(let p=0;p<Ae.n&&d;p++)a*Ze[p*3]+o*Ze[p*3+1]+l*Ze[p*3+2]>u&&(d=!1);d&&(Ze[Ae.n*3]=a,Ze[Ae.n*3+1]=o,Ze[Ae.n*3+2]=l,Ae.n++)}let r=Array.from({length:Ae.plates},t);for(let s=0;s<Ae.n;s++){let a=-2;for(let o=0;o<r.length;o++){let l=Ze[s*3]*r[o][0]+Ze[s*3+1]*r[o][1]+Ze[s*3+2]*r[o][2];l>a&&(a=l,$n[s]=o)}}s1();for(let s=0;s<me;s++)wp(be[s*3],be[s*3+1],be[s*3+2]),La[s]=Oo}var Kn={t:.055,sink:.03,rings:3,seg:.085},Ic=zf(),Tm=Ff(),jt=new bt({vertexColors:!0,color:16775925,roughness:.28,roughnessMap:Ic.roughnessMap,bumpMap:Ic.bumpMap,bumpScale:.018,clearcoat:.62,clearcoatRoughness:.22,sheen:.42,sheenColor:new Me(16773598),sheenRoughness:.52,iridescence:.12,iridescenceIOR:1.38,transmission:.16,thickness:.16,ior:1.44,attenuationColor:new Me(16770759),attenuationDistance:.35});ji&&(jt.transmission=0);var St=new Ne(new dt,jt);St.castShadow=!0;St.receiveShadow=!0;St.frustumCulled=!1;St.visible=!1;ct.add(St);var zr=new Ne(St.geometry,new ri({colorWrite:!1,transparent:!0}));zr.frustumCulled=!1;zr.visible=!1;zr.renderOrder=-.2;ct.add(zr);var Ut=null;function by(n){if(n.sd){Ut=n.sd,St.geometry=zr.geometry=n.shellGeo;return}let e=n.shellT||Kn.t,t=Array.from({length:Ae.n},()=>[]);for(let g=0;g<me;g++)t[La[g]].push(g);let i=(g,_,R,M,w)=>{let A=-2,b=0;for(let C of M===w?[t[M]]:[t[M],t[w]])for(let P of C){let I=g*be[P*3]+_*be[P*3+1]+R*be[P*3+2];I>A&&(A=I,b=P)}return b},r=(g,_,R,M)=>{let w=[];for(let A=0;A<g.length;A++){let b=g[A],C=g[(A+1)%g.length],P=_*b[0]+R*b[1]+M,I=_*C[0]+R*C[1]+M;if(P>=0&&w.push(b),P>=0!=I>=0){let N=P/(P-I);w.push([b[0]+(C[0]-b[0])*N,b[1]+(C[1]-b[1])*N])}}return w},s=[],a=[],o=[],l=[],c=[],h=[],u=new Int32Array(Ae.n*2),d=new Int32Array(Ae.n),p=new Int32Array(Ae.plates);for(let g=0;g<Ae.n;g++){let _=Ze[g*3],R=Ze[g*3+1],M=Ze[g*3+2],w=Math.abs(R)<.9?0:1,A=Math.abs(R)<.9?1:0,b=R*0-M*A,C=M*w-_*0,P=_*A-R*w,I=Math.hypot(b,C,P);b/=I,C/=I,P/=I;let N=R*P-M*C,z=M*b-_*P,H=_*C-R*b,j=[[-1.5,-1.5],[1.5,-1.5],[1.5,1.5],[-1.5,1.5]];for(let ee=0;ee<Ae.n&&j.length;ee++){if(ee===g)continue;let G=Ze[ee*3],S=Ze[ee*3+1],T=Ze[ee*3+2];if(_*G+R*S+M*T<.2)continue;let D=_-G,O=R-S,L=M-T;j=r(j,b*D+C*O+P*L,N*D+z*O+H*L,_*D+R*O+M*L)}let K=[];for(let ee=0;ee<j.length;ee++){let G=j[ee],S=j[(ee+1)%j.length],T=Math.max(1,Math.ceil(Math.hypot(S[0]-G[0],S[1]-G[1])/Kn.seg));for(let D=0;D<T;D++)K.push([G[0]+(S[0]-G[0])*D/T,G[1]+(S[1]-G[1])*D/T])}let Y=K.length,ue=s.length/3,pe=(ee,G,S,T)=>{let D=_+ee*b+G*N,O=R+ee*C+G*z,L=M+ee*P+G*H,k=Math.hypot(D,O,L);D/=k,O/=k,L/=k,wp(D,O,L);let E=i(D,O,L,g,Oo===g?r1:Oo),B=sp(D,O,L),W=O*0-L*1,Q=L*0-D*0,X=D*1-O*0;W*W+Q*Q+X*X<.01&&(W=0,Q=-L,X=O);let ne=Math.hypot(W,Q,X);W/=ne,Q/=ne,X/=ne;let re=O*X-L*Q,ie=L*W-D*X,de=D*Q-O*W,le=.012,ge=(mt,Hr,Yi)=>{let Qn=Math.hypot(mt,Hr,Yi);return sp(mt/Qn,Hr/Qn,Yi/Qn)},Pe=ge(D+W*le,O+Q*le,L+X*le),He=ge(D+re*le,O+ie*le,L+de*le),Be=Pe[0]-B[0],_e=Pe[1]-B[1],Je=Pe[2]-B[2],at=He[0]-B[0],ht=He[1]-B[1],Se=He[2]-B[2],Ue=_e*Se-Je*ht,$e=Je*at-Be*Se,mn=Be*ht-_e*at,pi=Math.hypot(Ue,$e,mn)||1,Jt=1;if(Ue*=Jt/pi,$e*=Jt/pi,mn*=Jt/pi,s.push(B[0]+Ue*S,B[1]-$m+$e*S,B[2]+mn*S),c.push(E),o.push(Ue,$e,mn),l.push(Math.atan2(D,L)/6.2831853+.5,Math.asin(Math.max(-1,Math.min(1,O)))/3.1415926+.5),!T){a.push(Ue,$e,mn);return}let Mt=ee*b+G*N,un=ee*C+G*z,Z=ee*P+G*H,Wn=Mt*Ue+un*$e+Z*mn;Mt-=Wn*Ue,un-=Wn*$e,Z-=Wn*mn;let Ai=Math.hypot(Mt,un,Z)||1;a.push(Mt/Ai,un/Ai,Z/Ai)};pe(0,0,e,!1);for(let ee=1;ee<=Kn.rings;ee++)for(let G=0;G<Y;G++)pe(K[G][0]*ee/Kn.rings,K[G][1]*ee/Kn.rings,e,!1);for(let ee=0;ee<Y;ee++)pe(K[ee][0],K[ee][1],e,!0);for(let ee=0;ee<Y;ee++)pe(K[ee][0],K[ee][1],-Kn.sink,!0);let q=ee=>ue+1+(ee-1)*Y,J=ue+1+Kn.rings*Y,ae=J+Y;for(let ee=0;ee<Y;ee++){let G=(ee+1)%Y;h.push(ue,q(1)+ee,q(1)+G);for(let S=1;S<Kn.rings;S++)h.push(q(S)+ee,q(S+1)+ee,q(S+1)+G,q(S)+ee,q(S+1)+G,q(S)+G);h.push(J+ee,ae+ee,ae+G,J+ee,ae+G,J+G)}u[g*2]=ue,u[g*2+1]=s.length/3,d[g]=i(_,R,M,g,g)}for(let g=0;g<Ae.plates;g++){let _=0,R=0,M=0;for(let A=0;A<Ae.n;A++)$n[A]===g&&(_+=Ze[A*3],R+=Ze[A*3+1],M+=Ze[A*3+2]);let w=-2;for(let A=0;A<me;A++){let b=_*be[A*3]+R*be[A*3+1]+M*be[A*3+2];b>w&&(w=b,p[g]=A)}}let f=s.length/3,x=new dt;x.setAttribute("position",new it(new Float32Array(f*3),3).setUsage(rn)),x.setAttribute("normal",new it(new Float32Array(f*3),3).setUsage(rn)),x.setAttribute("uv",new it(new Float32Array(l),2)),x.setIndex(new it(new Uint32Array(h),1));let m=new Float32Array(f*3).fill(1);if(n.shellGrad)for(let g=0;g<f;g++){let _=n.shellGrad(s[g*3],s[g*3+1],s[g*3+2]);m[g*3]=_[0],m[g*3+1]=_[1],m[g*3+2]=_[2]}let y=new Float32Array(m);x.setAttribute("color",new it(m,3).setUsage(rn)),x.boundingSphere=new pn(new U(0,.8,0),4);let v=new Float32Array(Ae.n*3);for(let g=0;g<Ae.n;g++){let _=u[g*2],R=u[g*2+1],M=Math.max(1,R-_),w=0,A=0,b=0;for(let C=_;C<R;C++)w+=s[C*3],A+=s[C*3+1],b+=s[C*3+2];v[g*3]=w/M,v[g*3+1]=A/M,v[g*3+2]=b/M}n.sd=Ut={nv:f,rest:new Float32Array(s),nrest:new Float32Array(a),nsurf:new Float32Array(o),bind:new Int32Array(c),range:u,anchor:d,plateAnchor:p,restC:v,baseCol:y},n.shellGeo=St.geometry=zr.geometry=x}var hn=new Uint8Array(Ae.max),Oe=new Float32Array(Ae.max*3),rt=new Float32Array(Ae.max*3),kt=new Float32Array(Ae.max*3),Ms=Array.from({length:Ae.max},()=>new Rt),Lc=new Uint8Array(Ae.max),wm=new Rt,zi=new U,va=new U,Am=new U,ps=new U,Sy=new Rn(new U(0,1,0),-.04),qi=420,Ey=new ao(.032,0),Ty=new bt({color:16775925,roughness:.34,clearcoat:.45}),Ti=new Mn(Ey,Ty,qi);Ti.castShadow=!0;Ti.receiveShadow=!0;Ti.frustumCulled=!1;ct.add(Ti);var Ot=new Float32Array(qi*3),Dt=new Float32Array(qi*3),lr=new Float32Array(qi*3),cr=new Float32Array(qi*3),ba=new Float32Array(qi*3),Ap=new Uint8Array(qi),kd=0,Ht=new en,Dc=new Me;function Rp(){Ap.fill(0),Ht.scale.set(0,0,0),Ht.updateMatrix();for(let n=0;n<qi;n++)Ti.setMatrixAt(n,Ht.matrix);Ti.instanceMatrix.needsUpdate=!0}Rp();function Cp(n,e,t,i,r=0,s=1,a=0,o=1){let l=jt.color;for(let c=0;c<i;c++){let h=kd;kd=(kd+1)%qi,Ap[h]=1;let u=h*3;Ot[u]=n+(Math.random()-.5)*.12,Ot[u+1]=Math.max(.04,e+(Math.random()-.5)*.08),Ot[u+2]=t+(Math.random()-.5)*.12;let d=(.85+Math.random()*1.45)*o;Dt[u]=r*d+(Math.random()-.5)*1.4,Dt[u+1]=Math.max(.65,s*d+.7+Math.random()*1.1),Dt[u+2]=a*d+(Math.random()-.5)*1.4,lr[u]=Math.random()*6.28,lr[u+1]=Math.random()*6.28,lr[u+2]=Math.random()*6.28,cr[u]=(Math.random()-.5)*14,cr[u+1]=(Math.random()-.5)*14,cr[u+2]=(Math.random()-.5)*14;let p=.55+Math.random()*1.1;ba[u]=p*(.8+Math.random()*.6),ba[u+1]=p*(.35+Math.random()*.35),ba[u+2]=p*(.8+Math.random()*.6),Dc.copy(l).offsetHSL(0,0,(Math.random()-.5)*.08),Ti.setColorAt(h,Dc)}Ti.instanceColor&&(Ti.instanceColor.needsUpdate=!0)}var lt={x:0,z:0,mag:0,prevCamX:0,prevCamZ:0,inited:!1,rattleCd:0};typeof window<"u"&&"DeviceMotionEvent"in window&&window.addEventListener("devicemotion",n=>{let e=n.acceleration||n.accelerationIncludingGravity;if(!e)return;let t=e.x||0,i=e.y||0;Math.hypot(t,i)>2.4&&(lt.x=Math.max(-14,Math.min(14,lt.x+t*.9)),lt.z=Math.max(-14,Math.min(14,lt.z-i*.9)))},{passive:!0});function wy(n){let e=Pt.position.x,t=Pt.position.z,i=Math.hypot(e,t)||1,r=e/i,s=t/i;if(lt.inited&&n>.001){let o=(r-lt.prevCamX)/n,l=(s-lt.prevCamZ)/n;Math.hypot(o,l)>.45&&(lt.x=Math.max(-14,Math.min(14,lt.x+o*2.1)),lt.z=Math.max(-14,Math.min(14,lt.z+l*2.1)))}lt.prevCamX=r,lt.prevCamZ=s,lt.inited=!0;let a=Math.exp(-7.5*n);lt.x*=a,lt.z*=a,lt.mag=Math.hypot(lt.x,lt.z),lt.rattleCd>0&&(lt.rattleCd=Math.max(0,lt.rattleCd-n))}function Rm(n){wy(n);let e=!1,t=Sd[ye.trayKind],i=lt.mag>.25;for(let r=0;r<qi;r++){if(!Ap[r])continue;let s=r*3;if(i&&(Dt[s]+=(lt.x+(Math.random()-.5)*1.2)*n*2.4,Dt[s+2]+=(lt.z+(Math.random()-.5)*1.2)*n*2.4,Ot[s+1]<=.025&&Math.random()<.16&&(Dt[s+1]+=.28+Math.random()*.32)),!(i||Ot[s+1]>.025||Math.abs(Dt[s])>.02||Math.abs(Dt[s+1])>.02||Math.abs(Dt[s+2])>.02))continue;e=!0,Dt[s+1]-=13.5*n,Ot[s]+=Dt[s]*n,Ot[s+1]+=Dt[s+1]*n,Ot[s+2]+=Dt[s+2]*n,lr[s]+=cr[s]*n,lr[s+1]+=cr[s+1]*n,lr[s+2]+=cr[s+2]*n,Math.abs(Ot[s])>1.72&&(Ot[s]=Math.sign(Ot[s])*1.72,Dt[s]*=-.35),Math.abs(Ot[s+2])>1.68&&(Ot[s+2]=Math.sign(Ot[s+2])*1.68,Dt[s+2]*=-.35);let o=Pr(Ot[s],Ot[s+2])-.04;Ot[s+1]>o&&(Ot[s+1]=Math.max(.018,o),Dt[s+1]>0&&(Dt[s+1]=-Dt[s+1]*.25)),Ot[s+1]<.018&&(Ot[s+1]=.018,Math.abs(Dt[s+1])>.45?Dt[s+1]=-Dt[s+1]*t.restitution*.8:Dt[s+1]=0,Dt[s]*=t.friction,Dt[s+2]*=t.friction,cr[s]*=.65,cr[s+1]*=.65,cr[s+2]*=.65),Ht.position.set(Ot[s],Ot[s+1],Ot[s+2]),Ht.rotation.set(lr[s],lr[s+1],lr[s+2]),Ht.scale.set(ba[s],ba[s+1],ba[s+2]),Ht.updateMatrix(),Ti.setMatrixAt(r,Ht.matrix)}e&&(Ti.instanceMatrix.needsUpdate=!0)}var gs=130,ln=new Mn(new Di(.055,.022,.026),new bt({roughness:.25,clearcoat:.8}),gs);ln.castShadow=!0;ln.frustumCulled=!1;ln.visible=!1;ct.add(ln);var a1=new Int16Array(gs),Hd=new Float32Array(gs*3),Sa=new Float32Array(gs*3),ya=0;function Ay(n){if(!n||n==="none"||!Ut){ln.visible=!1,ya=0;return}ln.visible=!0,ya=Math.min(gs,Ae.n);let e={sprinkles:[16739229,16765286,7268279,8246268,12891645,16777215],nuts:[11826236,9064742,13933666,7027739],gold:[16767083,16761395,16771230]},t=e[n]||e.sprinkles;ln.material.metalness=n==="gold"?.85:.05,ln.material.roughness=n==="gold"?.18:n==="nuts"?.65:.28,ln.material.needsUpdate=!0;let i=97,r=()=>(i=i*16807%2147483647)/2147483647,s=0;for(let a=0;a<Ae.n&&s<gs;a++)Ze[a*3+1]<-.15||r()>.68||(a1[s]=a,Hd[s*3]=(r()-.5)*.06,Hd[s*3+1]=.015,Hd[s*3+2]=(r()-.5)*.06,Sa[s*3]=r()*6.28,Sa[s*3+1]=r()*6.28,Sa[s*3+2]=r()*6.28,Dc.setHex(t[r()*t.length|0]),ln.setColorAt(s,Dc),s++);ya=s,Ht.scale.set(0,0,0),Ht.updateMatrix();for(let a=ya;a<gs;a++)ln.setMatrixAt(a,Ht.matrix);ln.instanceColor&&(ln.instanceColor.needsUpdate=!0),ln.instanceMatrix.needsUpdate=!0}function o1(){if(!ln.visible||!ya||!Ut)return;let n=St.geometry.attributes.position.array,e=St.geometry.attributes.normal.array,t=ye.diy.topping;for(let i=0;i<ya;i++){let r=a1[i];if(hn[r]===2||cn[r*4]===1){Ht.scale.set(0,0,0),Ht.updateMatrix(),ln.setMatrixAt(i,Ht.matrix);continue}let s=Ut.range[r*2]*3,a=e[s],o=e[s+1],l=e[s+2];Ht.position.set(n[s]+a*.018,n[s+1]+o*.018,n[s+2]+l*.018),hn[r]===1?Ht.quaternion.copy(Ms[r]):Ht.rotation.set(Sa[i*3],Sa[i*3+1],Sa[i*3+2]),t==="gold"?Ht.scale.set(1.3,.35,1.3):t==="nuts"?Ht.scale.set(.95,1.2,.95):Ht.scale.set(1.25,.85,.85),Ht.updateMatrix(),ln.setMatrixAt(i,Ht.matrix)}ln.instanceMatrix.needsUpdate=!0}function Ry(n,e){if(!Ut)return!1;let t=e*e;for(let i=0;i<Ae.n;i++){if(cn[i*4]!==0||hn[i]!==0)continue;let r=Ut.anchor[i]*3,s=V[r]-n.x,a=V[r+1]-n.y,o=V[r+2]-n.z;if(s*s+a*a+o*o<t)return!0}return!1}function Uc(n,e=null,t=1){if(hn[n]!==0||!Ut)return;let i=Ut.anchor[n]*3,r=Ei[i],s=Ei[i+1],a=Ei[i+2],o=V[i],l=V[i+1],c=V[i+2],h=Vi[i],u=Vi[i+1],d=Vi[i+2],p=ft[i],f=ft[i+1],x=ft[i+2];zi.set(h,u,d).normalize(),va.set(p,f,x).normalize(),Ms[n].setFromUnitVectors(zi,va);let m=Ut.restC[n*3]-r,y=Ut.restC[n*3+1]-s,v=Ut.restC[n*3+2]-a;zi.set(m,y,v).applyQuaternion(Ms[n]),Oe[n*3]=o+zi.x,Oe[n*3+1]=Math.max(.04,l+zi.y),Oe[n*3+2]=c+zi.z;let _=Wc().ejectBoost*t,R=e?e.x:p,M=e?e.y:f,w=e?e.z:x,A=(1.1+Math.random()*1.15)*_;rt[n*3]=R*A+(Math.random()-.5)*.9,rt[n*3+1]=Math.max(.75,M*A+.65+Math.random()*.75),rt[n*3+2]=w*A+(Math.random()-.5)*.9,kt[n*3]=(Math.random()-.5)*11,kt[n*3+1]=(Math.random()-.5)*11,kt[n*3+2]=(Math.random()-.5)*11,hn[n]=1,Lc[n]=0,cn[n*4]=255,Cp(Oe[n*3],Oe[n*3+1],Oe[n*3+2],2,R,M,w,_)}var ma=[];function Cy(n){if(!Ut)return;let e=Sd[ye.trayKind],t=lt.mag>.25,i=Ke.length>0;ma.length=0;for(let h=0;h<Ae.n;h++)hn[h]===1&&ma.push(h);let r=ma.length;if(!r)return;if(t&&lt.rattleCd<=0){lt.rattleCd=.075+Math.random()*.06;let h=ma[Math.random()*r|0],u=gr(Oe[h*3],.06,Oe[h*3+2]);Ie.shardBounce(u,Math.min(2.2,.55+lt.mag*.16),ye.trayKind),Ie.pouchRustle(Math.min(1.5,lt.mag*.22),n,u)}let s=0,a=0,o=0,l=0;for(let h=0;h<me*3;h+=24)s+=V[h],a+=V[h+2],o++;o&&(s/=o,a/=o);for(let h=0;h<me*3;h+=24)if(V[h+1]<.35){let u=V[h]-s,d=V[h+2]-a,p=u*u+d*d;p>l&&(l=p)}let c=Math.max(.55,Math.min(1.28,Math.sqrt(l)*.84));for(let h=0;h<r;h++){let u=ma[h],d=u*3;t&&(rt[d]+=(lt.x+(Math.random()-.5)*1.1)*n*2.1,rt[d+2]+=(lt.z+(Math.random()-.5)*1.1)*n*2.1,Oe[d+1]<=.12&&Math.random()<.14&&(rt[d+1]+=.24+Math.min(.45,lt.mag*.06)*Math.random(),kt[d]+=(Math.random()-.5)*4.5,kt[d+1]+=(Math.random()-.5)*4.5,kt[d+2]+=(Math.random()-.5)*4.5));let p=!1;if(i)for(let w=0;w<Ke.length;w++){let A=Ke[w],b=Oe[d]-A.c.x,C=Oe[d+2]-A.c.z,P=b*b+C*C,I=A.plate?1.15:A.r+.34;if(P<I*I&&P>1e-5){let N=Math.sqrt(P),z=(1-N/I)*(A.plate?5.5:8.5)*n;rt[d]+=b/N*z,rt[d+2]+=C/N*z,kt[d+1]+=(Math.random()-.5)*2.5*z,p=!0}}if(Oe[d+1]<.24){let w=Oe[d]-s,A=Oe[d+2]-a,b=w*w+A*A;if(b<c*c&&b>1e-5){let C=Math.sqrt(b),P=(c-C)*5.2*n;rt[d]+=w/C*P,rt[d+2]+=A/C*P,p=!0}}let f=0,x=Oe[d],m=Oe[d+2];for(let w=0;w<r;w++){if(w===h)continue;let A=ma[w]*3,b=x-Oe[A],C=m-Oe[A+2],P=b*b+C*C;if(P<.032&&(f++,P>1e-6&&P<.016)){let I=Math.sqrt(P),N=(.126-I)*2.4*n;rt[d]+=b/I*N,rt[d+2]+=C/I*N}}let y=.034+Math.min(.115,f*.016),v=rt[d]*rt[d]+rt[d+1]*rt[d+1]+rt[d+2]*rt[d+2];if(!t&&!p&&Oe[d+1]<=y+.004&&v<.002&&Math.abs(kt[d])+Math.abs(kt[d+1])+Math.abs(kt[d+2])<.08){rt[d]=rt[d+1]=rt[d+2]=0,kt[d]=kt[d+1]=kt[d+2]=0,Oe[d+1]+=(y-Oe[d+1])*Math.min(1,n*8);continue}rt[d+1]-=13.5*n,Oe[d]+=rt[d]*n,Oe[d+1]+=rt[d+1]*n,Oe[d+2]+=rt[d+2]*n;let g=Math.hypot(kt[d],kt[d+1],kt[d+2]);g>.01&&(Am.set(kt[d]/g,kt[d+1]/g,kt[d+2]/g),wm.setFromAxisAngle(Am,g*n),Ms[u].premultiply(wm).normalize());let _=1.72,R=1.68;Math.abs(Oe[d])>_&&(Oe[d]=Math.sign(Oe[d])*_,rt[d]*=-.32),Math.abs(Oe[d+2])>R&&(Oe[d+2]=Math.sign(Oe[d+2])*R,rt[d+2]*=-.32);let M=Pr(Oe[d],Oe[d+2])-.05;if(Oe[d+1]>M&&(Oe[d+1]=Math.max(y,M),rt[d+1]>0&&(rt[d+1]=-rt[d+1]*.25)),Oe[d+1]<y){let w=Math.abs(rt[d+1]);Oe[d+1]=y,w>.45&&Lc[u]<4&&(Lc[u]++,Ie.shardBounce(gr(Oe[d],.04,Oe[d+2]),w,ye.trayKind)),w>.35?rt[d+1]=w*e.restitution:rt[d+1]=0,rt[d]*=e.friction,rt[d+2]*=e.friction,kt[d]*=.62,kt[d+1]*=.62,kt[d+2]*=.62}}}function fp(n){if(!Ut||n.direction.y>-.04||!n.intersectPlane(Sy,ps))return!1;let e=0;for(let t=0;t<Ae.n;t++){if(hn[t]!==1)continue;let i=t*3;if(Oe[i+1]>.32)continue;let r=Oe[i]-ps.x,s=Oe[i+2]-ps.z;r*r+s*s<.34*.34&&(hn[t]=2,e++,Cp(Oe[i],.05,Oe[i+2],6,0,1,0,.9))}if(e>0){let t=gr(ps.x,.04,ps.z);return Ie.crack(Math.min(4,e+1),!0,t),_p(.015),yp(ps.x,.05,ps.z),navigator.vibrate?.([8,12,6]),Bo(),!0}return!1}function Pp(n,e,t){if(!Ut)return;let i=performance.now();if(i-ye.lastPeelAt<45)return;let r=-1,s=.44*.44;for(let h=0;h<Ae.n;h++){if(hn[h]!==0||cn[h*4]===1)continue;let u=Ut.anchor[h]*3,d=V[u]-n.x,p=V[u+1]-n.y,f=V[u+2]-n.z,x=d*d+p*p+f*f;x<s&&(s=x,r=h)}if(r<0)return;ye.lastPeelAt=i;let a=$n[r],o=e.clone().multiplyScalar(1.2);t&&o.addScaledVector(t,6.5),o.y=Math.max(.8,o.y+.5),o.normalize(),Uc(r,o,1.15);let l=0;for(let h=0;h<Ae.n&&l<2;h++){if(h===r||hn[h]!==0||cn[h*4]===1||$n[h]!==a)continue;let u=Ut.anchor[h]*3,d=V[u]-n.x,p=V[u+1]-n.y,f=V[u+2]-n.z;d*d+p*p+f*f<.38*.38&&(Uc(h,o,1),l++)}let c=gr(n.x,n.y,n.z);Ie.peel(c),_p(.016),yp(n.x,n.y,n.z),navigator.vibrate?.([6,10,10]),Fo()}function Fo(){let n=document.getElementById("crackHud");if(!n)return;if(!Re[Te]?.wax){n.classList.remove("on");return}n.classList.add("on");let e=0,t=0;for(let o=0;o<Ae.n;o++){let l=cn[o*4];l!==1&&(e++,(l>=128||hn[o]>0)&&t++)}let i=e?Math.round(t/e*100):0;if(typeof wi<"u"){let o=.92,l=.44,c=0;if(V&&V.length){if(Te==="goldbar"){let h=0;for(let u=1;u<V.length;u+=12)V[u]>h&&(h=V[u]);o=h}else if(Te==="tanghulu"){let h=0,u=0,d=0,p=0,f=0,x=0;for(let m=0;m<V.length;m+=12)h+=V[m+1],u++,V[m]<-.35?(d+=V[m+1],p++):V[m]>.35&&(f+=V[m+1],x++);u&&(l=h/u),p&&x&&(c=(f/x-d/p)*.45)}}wi.update(Te,e?t/e:0,o,l,c)}let r=document.getElementById("zenProgressFill");r&&(r.style.width=i+"%",r.classList.toggle("done",i>=90));let s=document.getElementById("crackLabel"),a=document.getElementById("crackBarFill");s&&(s.textContent=i>=90?"\u5168\u788E\u8FBE\u6210":`\u8106\u58F3\u788E\u88C2 ${i}%`),a&&(a.style.width=i+"%"),i>=90&&!ye.allCrushedNotified&&di&&(ye.allCrushedNotified=!0,Ie.allCrushed(),typeof Gm=="function"&&Gm(Te),Gn("\u2728 \u5168\u788E\u8FBE\u6210\uFF01\u7529\u8F6C\u89C6\u89D2\u53EF\u4EE5\u6643\u52A8\u888B\u5185\u788E\u58F3\u54E6",2800))}function Bo(){let{rest:n,nrest:e,nsurf:t,bind:i,range:r,anchor:s,restC:a,baseCol:o}=Ut,l=St.geometry.attributes.position.array,c=St.geometry.attributes.normal.array,h=St.geometry.attributes.color.array,u=(Re[Te]?.crackAt||Ae.crackAt)*Wc().crackMul,d=Bo.pl||(Bo.pl=new Float32Array(Ae.plates*13));d.fill(0);for(let p=0;p<Ae.n;p++)if(hn[p]===0&&cn[p*4]===128){let f=s[p]*3,x=$n[p]*13;d[x]++;for(let m=0;m<3;m++)d[x+1+m]+=Ei[f+m],d[x+4+m]+=V[f+m],d[x+7+m]+=Vi[f+m],d[x+10+m]+=ft[f+m]}for(let p=0;p<Ae.n;p++){let f=cn[p*4],x=hn[p],m=r[p*2],y=r[p*2+1];if(f===1||x===2){for(let q=m*3;q<y*3;q++)l[q]=0;continue}if(x===1){let q=a[p*3],J=a[p*3+1],ae=a[p*3+2],ee=Oe[p*3],G=Oe[p*3+1],S=Oe[p*3+2],T=Ms[p];for(let D=m;D<y;D++){let O=D*3;zi.set(n[O]-q,n[O+1]-J,n[O+2]-ae).applyQuaternion(T),l[O]=ee+zi.x,l[O+1]=G+zi.y,l[O+2]=S+zi.z,va.set(e[O],e[O+1],e[O+2]).applyQuaternion(T),c[O]=va.x,c[O+1]=va.y,c[O+2]=va.z}continue}if(f===0){let q=Math.max(0,Math.min(1,(Eo[p]/Math.max(.01,u)-.3)/.7)),J=(y-m-1)/(Kn.rings+2),ae=m+1+(Kn.rings-1)*J;for(let ee=m;ee<y;ee++){let G=i[ee]*3,S=ee*3;if(l[S]=V[G]+n[S]-Ei[G],l[S+1]=V[G+1]+n[S+1]-Ei[G+1],l[S+2]=V[G+2]+n[S+2]-Ei[G+2],c[S]=t[S],c[S+1]=t[S+1],c[S+2]=t[S+2],o){let T=q>.01?q*(ee>=ae?.58:.22):0;h[S]=o[S]+(1-o[S])*T,h[S+1]=o[S+1]+(.985-o[S+1])*T,h[S+2]=o[S+2]+(.955-o[S+2])*T}}if(zr.visible){let ee=(m+1+Kn.rings*J)*3,G=ee+J*3;for(let S=0;S<J*3;S++)l[G+S]=l[ee+S]}continue}let v,g,_,R,M,w,A,b,C,P,I,N;if(f===255||!d[$n[p]*13]){let q=s[p]*3;v=Ei[q],g=Ei[q+1],_=Ei[q+2],R=V[q],M=V[q+1],w=V[q+2],A=Vi[q],b=Vi[q+1],C=Vi[q+2],P=ft[q],I=ft[q+1],N=ft[q+2]}else{let q=$n[p]*13,J=1/d[q];v=d[q+1]*J,g=d[q+2]*J,_=d[q+3]*J,R=d[q+4]*J,M=d[q+5]*J,w=d[q+6]*J;let ae=1/(Math.hypot(d[q+7],d[q+8],d[q+9])||1);A=d[q+7]*ae,b=d[q+8]*ae,C=d[q+9]*ae,ae=1/(Math.hypot(d[q+10],d[q+11],d[q+12])||1),P=d[q+10]*ae,I=d[q+11]*ae,N=d[q+12]*ae}let z=b*N-C*I,H=C*P-A*N,j=A*I-b*P,K=Math.hypot(z,H,j),Y=A*P+b*I+C*N;K>1e-6&&(z/=K,H/=K,j/=K);let ue=(y-m-1)/(Kn.rings+2),pe=m+1+Kn.rings*ue;for(let q=m;q<y;q++){let J=q*3;for(let ae=0;ae<2;ae++){let ee=ae?e[J]:n[J]-v,G=ae?e[J+1]:n[J+1]-g,S=ae?e[J+2]:n[J+2]-_,T=(z*ee+H*G+j*S)*(1-Y),D=ee*Y+(H*S-j*G)*K+z*T,O=G*Y+(j*ee-z*S)*K+H*T,L=S*Y+(z*G-H*ee)*K+j*T;ae?(c[J]=D,c[J+1]=O,c[J+2]=L):(l[J]=R+D,l[J+1]=M+O,l[J+2]=w+L)}if(o){let ae=q>=pe?.45:.1;h[J]=o[J]+(1-o[J])*ae,h[J+1]=o[J+1]+(.985-o[J+1])*ae,h[J+2]=o[J+2]+(.955-o[J+2])*ae}}}St.geometry.attributes.position.needsUpdate=!0,St.geometry.attributes.normal.needsUpdate=!0,o&&(St.geometry.attributes.color.needsUpdate=!0)}var Cn={p:null,A:0,ang:new Float32Array(Ae.max),orig:null};function Py(n,e,t){let i=e*0-t*1,r=t*0-n*0,s=n*1-e*0;i*i+r*r+s*s<.01&&(i=0,r=-t,s=e);let a=Math.hypot(i,r,s);i/=a,r/=a,s/=a;let o=e*s-t*r,l=t*i-n*s,c=n*r-e*i,h=[.38,.8,1.35,2.05,3.2],u=[3,5,7,7,5],d=[0,3,8,15,22];for(let p=0;p<Ae.n;p++){let f=Ze[p*3],x=Ze[p*3+1],m=Ze[p*3+2],y=Math.acos(Math.max(-1,Math.min(1,f*n+x*e+m*t))),v=0;for(;y>h[v];)v++;let g=Math.atan2(f*o+x*l+m*c,f*i+x*r+m*s)/6.2832+v*.37,_=g-Math.floor(g);Cn.ang[p]=y,$n[p]=d[v]+Math.min(u[v]-1,_*u[v]|0)}Cn.p=[n,e,t],Cn.A=.4}var Vd={def:null},l1=()=>({n:Ae.n,seed:Ze.slice(),vs:La.slice(),pl:$n.slice(),cell:jc.slice()});function Iy(n){Ae.n=n.n,Ze.set(n.seed),La.set(n.vs),$n.set(n.pl),jc.set(n.cell)}function Ly({S:n,P:e}){Ae.n=n.length;for(let t=0;t<n.length;t++)Ze[t*3]=n[t][0],Ze[t*3+1]=n[t][1],Ze[t*3+2]=n[t][2],$n[t]=e[t];s1();for(let t=0;t<me;t++)wp(be[t*3],be[t*3+1],be[t*3+2]),La[t]=Oo;return l1()}var Cm=new Me(15136511),Dy=new Me(16773598),Uy=new Me(14248724),Ny=new Me(16777215),Gd=new Me;function qc(){let n=Re[Te];if(!n||!n.wax)return;let e=Gc(),t=Te==="goldbar",i=Te==="tanghulu";Gd.set(n.shellColor||16775925),e<0&&Gd.lerp(Cm,-e*.24),jt.color.copy(Gd);let r=n.clear||0,s=n.shellRoughness??(r?.3:.28);jt.bumpMap=t?Tm.bumpMap:Ic.bumpMap,jt.roughnessMap=t?Tm.roughnessMap:Ic.roughnessMap,jt.roughness=Math.max(.035,Math.min(.68,s+(e<0?-e*.14:-e*.1))),jt.metalness=t?.86:n.shellMetalness??0;let a=n.shellClearcoat??.62;jt.clearcoat=e<0?Math.min(1,a+.16):e>0?Math.max(.25,a-.12):a,jt.clearcoatRoughness=i?.02:t?.08:.14,jt.ior=i?1.54:1.45,jt.envMapIntensity=i?2.05:t?1.68:1.02,jt.attenuationColor.copy(i?Uy:Ny),jt.attenuationDistance=i?.52:2.2,jt.thickness=i?.36:.22,jt.sheen=t?.08:e<0?.72*-e:.42,jt.sheenColor=e<0?Cm:Dy,jt.bumpScale=t?.026:r>.65?.006:.018,Do?jt.transmission=r:jt.transmission=r||.16,jt.needsUpdate=!0}function Oy(){var e;My(),Vd.def||(Vd.def=l1()),Iy(Re[Te].waxSeeds?(e=Re[Te]).wset||(e.wset=Ly(Re[Te].waxSeeds())):Vd.def),Cn.p=null,Cn.A=0,by(Re[Te]),qc();for(let t=0;t<256;t++)cn[t*4]=0,cn[t*4+3]=255;hn.fill(0),Lc.fill(0),ye.allCrushedNotified=!1,Rp();let n=Re[Te].bare;if(n)for(let t=0;t<Ae.n;t++)n(Ze[t*3],Ze[t*3+1],Ze[t*3+2])&&(cn[t*4]=1);pp.fill(0),To=0,Bo(),Ay(Re[Te].topping||null),o1(),Fo()}function zy(n){let e=0,t=0,i=0;for(let v=0;v<me*3;v+=3)e+=V[v],t+=V[v+1],i+=V[v+2];e/=me,t/=me,i/=me,zt.fixed&&(e=0,t=Sn,i=0),Eo.fill(0),xa=0;for(let v=0,g=0;g<me;v+=3,g++){let _=La[g],R=V[v]-e-Jn[v],M=V[v+1]-t-Jn[v+1],w=V[v+2]-i-Jn[v+2],A=Math.sqrt(R*R+M*M+w*w);A>Eo[_]&&(Eo[_]=A),A>xa&&(xa=A,wo=g)}let r=Wc(),s=0,a=0,o=0,l=0,c=.7,h=0,u=0,d=Re[Te].radial,p=(Re[Te].crackAt||Ae.crackAt)*r.crackMul,f=(Re[Te].shatterAt||Ae.shatterAt)*r.crackMul,x=(Re[Te].detachAt||.255)*r.detachMul;d&&!Cn.p&&xa>p?Py(be[wo*3],be[wo*3+1],be[wo*3+2]):d&&Cn.p&&Ke.length&&xa>p&&(Cn.A=Math.min(3.2,Cn.A+n*.5));let m=new Uint8Array(Ae.plates),y=Ke.length>0;for(let v=0;v<Ae.n;v++){if(hn[v]!==0)continue;let g=Eo[v],_=cn[v*4];if(_===255&&(To+=Math.abs(g-pp[v])),pp[v]=g,_===0&&(g>p||d&&Cn.p&&Cn.ang[v]<Cn.A)){_=128,s++,m[$n[v]]=1;let R=Ut.anchor[v]*3;l+=V[R],c+=V[R+1],h+=V[R+2],u++}if(_===128&&g>f){_=255,a++;let R=Ut.anchor[v]*3;l+=V[R],c+=V[R+1],h+=V[R+2],u++}cn[v*4]=_,_===255&&y&&g>x&&!Re[Te].noDetach&&(Uc(v,null,1),o++)}for(let v=0;v<Ae.n;v++)hn[v]===0&&cn[v*4]===0&&m[$n[v]]&&!(d&&Cn.p&&Cn.ang[v]>Cn.A+.55)&&(cn[v*4]=128,s++);if(s||a||o){u>0?(l/=u,c/=u,h/=u):Ke[0]&&(l=Ke[0].c.x,c=Ke[0].c.y,h=Ke[0].c.z);let v=gr(l,c,h);if(y){Ie.crack(s+a+o,a>0||o>0,v);let g=!1;for(let _ of Ke)(_.tension||0)>.18&&(_.depth=Math.min(_.maxDepth,_.depth+.095*_.tension),_.tension=0,g=!0);_p(o||a?g?.036:.024:.014),(g||o||a)&&(yp(l,c,h),navigator.vibrate?.(o?[12,16,14]:[8,12,6])),a&&!o&&Cp(l,c,h,Math.min(5,a+1),0,1,0,r.ejectBoost*.8)}To=0,Fo()}else if(To>1.8){if(y){let v=Ke[0],g=v?gr(v.c.x,v.c.y,v.c.z):0;Ie.crack(1,!1,g)}To=0}Bo()}var ga={bun0:-.5,patty:-.24,cheese:-.12,lettuce:.08};function Fy(n,e,t){let i=e,r=Math.atan2(n,t),s=2.6,a=Math.pow(Math.max(0,1-Math.pow(Math.abs(i),s)),1/s),o=Math.hypot(n,t)||1,l=(f,x)=>Math.exp(-((i-f)/x)*((i-f)/x)),c=l(-.02,.075),h=1+.05*l(-.37,.11)+.05*l(-.18,.05)+(.06+.03*Math.sin(r*9))*c-.035*l(-.5,.05)-.03*l(.12,.05),u=1.12*a*h,d=(i>0?.8:.82)*i+.03*Math.sin(r*9+1.3)*c,p=d+.62;return d=-.62+.625*p+.375*Math.sqrt(p*p+.012),[n/o*u,d,t/o*u]}function By(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),i=t.createImageData(1024,1024),r=i.data,s=11,a=()=>(s=s*16807%2147483647)/2147483647,o=(y,v,g)=>[y[0]+(v[0]-y[0])*g,y[1]+(v[1]-y[1])*g,y[2]+(v[2]-y[2])*g],l=(y,v,g)=>{let _=Math.min(1,Math.max(0,(g-y)/(v-y)));return _*_*(3-2*_)},c=[236,186,110],h=[205,128,52],u=[246,214,150],d=[104,56,34],p=[255,200,40],f=[122,196,66],x=[78,160,50];for(let y=0;y<1024;y++)for(let v=0;v<1024;v++){let g=(v+.5)/1024-.5,_=.5-(y+.5)/1024,R=Math.hypot(g,_)||1e-6,M=Math.min(Math.PI,R*2*Math.PI),w=Math.sin(M),A=g/R*w,b=_/R*w,C=Math.cos(M),P=b,I=Math.atan2(A,C),N,z=I/(Math.PI/2),H=Math.abs(z-Math.floor(z)-.5),j=Math.max(0,1-H/.2),K=ga.patty-.17*j,Y=ga.cheese+.03*Math.sin(I*9+.6)+.015*Math.sin(I*23);if(P>ga.lettuce)N=o(o(u,c,l(ga.lettuce,ga.lettuce+.12,P)),h,l(.2,.75,P));else if(P>Y)N=o(x,f,.5+.5*Math.sin(I*9+P*30));else if(P>K)N=p;else if(P>ga.bun0){let q=.82+.3*a();N=[d[0]*q,d[1]*q,d[2]*q]}else N=o(h,c,l(-.55,-.8,P));let ue=.97+.06*a(),pe=(y*1024+v)*4;r[pe]=Math.min(255,N[0]*ue),r[pe+1]=Math.min(255,N[1]*ue),r[pe+2]=Math.min(255,N[2]*ue),r[pe+3]=255}t.putImageData(i,0,0),t.fillStyle="#fff3d6";for(let y=0;y<70;y++){let v=.38+.6*a(),g=a()*Math.PI*2,_=Math.sqrt(1-v*v),R=_*Math.sin(g),M=_*Math.cos(g),w=Math.acos(M),A=Math.hypot(R,v)||1;if(w>2.6)continue;let b=.5+R/A*w*.15915494,C=.5+v/A*w*.15915494;t.save(),t.translate(b*1024,(1-C)*1024),t.rotate(a()*Math.PI),t.beginPath(),t.ellipse(0,0,7,3.6,0,0,7),t.fill(),t.restore()}let m=new vt(e);return m.colorSpace=ut,m.anisotropy=8,m}var mp=[];{let n=[.62,.78,.66,.8,.7,.58],e=[.4,.5,.36,.52,.44,.38];for(let t=0;t<6;t++)mp.push([-.625+.25*t,-.19,n[t]]),mp.push([-.625+.25*t,.19,e[t]])}function c1(n,e,t){let i=e,r=Math.hypot(n,t)||1,s=.88,a=n/r,o=t/r,l=1/(Math.pow(Math.pow(Math.abs(a),4)+Math.pow(Math.abs(o),4),.25)||1);if(a*=l,o*=l,i<-.6){let m=Math.sqrt((i+1)/.4);return[a*m*.62*s,0,o*m*.36*s,0,0]}if(i<.3){let m=(i+.6)/.9;return[a*(.62+.2*m)*s,m*s,o*(.36+.06*m)*s,1,m]}let c=Math.sqrt((1-i)/.7),h=a*c*.82,u=o*c*.42,d=0,p=0;for(let m of mp){let y=Math.min((.105-Math.abs(h-m[0]))/.035,(.15-Math.abs(u-m[1]))/.035);if(y>0){let v=y>=1?1:y*y*(3-2*y);v*m[2]>d&&(d=v*m[2]),v>p&&(p=v)}}let f=Math.min(1,(1-c)/.1),x=f*f*(3-2*f);return[h*s,(1+(.04+d)*x)*s,u*s,2,p]}function ky(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),i=t.createImageData(1024,1024),r=i.data,s=23,a=()=>(s=s*16807%2147483647)/2147483647;for(let l=0;l<1024;l++)for(let c=0;c<1024;c++){let h=(c+.5)/1024-.5,u=.5-(l+.5)/1024,d=Math.hypot(h,u)||1e-6,p=Math.min(Math.PI,d*2*Math.PI),f=Math.sin(p),x=c1(h/d*f,u/d*f,Math.cos(p)),m;if(x[3]===2){let g=x[4];m=[190+65*g,128+84*g,36+56*g]}else x[3]===1&&x[4]>.56&&x[4]<.7?m=[255,244,232]:m=[228,52,44];let y=.97+.06*a(),v=(l*1024+c)*4;r[v]=Math.min(255,m[0]*y),r[v+1]=Math.min(255,m[1]*y),r[v+2]=Math.min(255,m[2]*y),r[v+3]=255}t.putImageData(i,0,0);let o=new vt(e);return o.colorSpace=ut,o.anisotropy=8,o}var hi={a:.42,Rc:.72,u0:.1,u1:.9,A:Math.PI*1.5+.6};function gp(n){return-Math.PI/2+(n-hi.u0)/(hi.u1-hi.u0)*hi.A}function h1(n,e,t){let{a:i,Rc:r,u0:s,u1:a}=hi,o=(e+1)/2,l=Math.hypot(n,t)||1,c=Math.atan2(n,t),h,u;if(o<s)h=r*Math.sqrt(o/s),u=0;else if(o<a){let d=gp(o);h=r+i*Math.cos(d),u=i+i*Math.sin(d)}else{let d=gp(a),p=(1-o)/(1-a);h=(r+i*Math.cos(d))*Math.sqrt(p),u=.15+(i+i*Math.sin(d)-.15)*p}return h*=1+.02*Math.sin(c*3+.7),[n/l*h,u*.92,t/l*h]}function Hy(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),i=t.createImageData(1024,1024),r=i.data,s=31,a=()=>(s=s*16807%2147483647)/2147483647;for(let c=0;c<1024;c++)for(let h=0;h<1024;h++){let u=(h+.5)/1024-.5,d=.5-(c+.5)/1024,p=Math.hypot(u,d)||1e-6,f=Math.min(Math.PI,p*2*Math.PI),x=Math.sin(f),m=u/p*x,y=d/p*x,v=Math.cos(f),g=Math.atan2(m,v),_=(y+1)/2,R=gp(_),M=.1+.24*Math.sin(g*5)+.1*Math.sin(g*11+1),w=Math.PI+.3+.1*Math.sin(g*7),A;if(_>=hi.u0&&_<hi.u1&&R>M&&R<w)A=[255,138,178];else if(_>=hi.u1)A=[196,140,78];else{let P=Math.min(1,Math.abs(R)/1.2);A=[236-22*P,184-30*P,112-26*P]}let b=.97+.06*a(),C=(c*1024+h)*4;r[C]=Math.min(255,A[0]*b),r[C+1]=Math.min(255,A[1]*b),r[C+2]=Math.min(255,A[2]*b),r[C+3]=255}t.putImageData(i,0,0);let o=["#ffffff","#ffe14d","#6fd3ff","#8be07a","#b98bff","#ff5f6d"];for(let c=0;c<150;c++){let h=.75+2.2*a(),u=a()*Math.PI*2,d=hi.u0+(h+Math.PI/2)/hi.A*(hi.u1-hi.u0),p=d*2-1,f=Math.sqrt(1-p*p),x=f*Math.sin(u),m=f*Math.cos(u),y=Math.acos(m),v=Math.hypot(x,p)||1;y>2.7||(t.fillStyle=o[c%o.length],t.save(),t.translate((.5+x/v*y*.15915494)*1024,(.5-p/v*y*.15915494)*1024),t.rotate(a()*Math.PI),t.beginPath(),t.roundRect(-8,-2.6,16,5.2,2.6),t.fill(),t.restore())}let l=new vt(e);return l.colorSpace=ut,l.anisotropy=8,l}function Vy(n){let e=null,t=0;return(i,r,s)=>{if(e===null){let o=0,l=0;for(let c=0;c<me;c++){let h=n(be[c*3],be[c*3+1],be[c*3+2]);o+=h[0],l+=h[2]}e=o/me,t=l/me}let a=n(i,r,s);return a[0]-=e,a[2]-=t,a}}function pt(n,e,t){let i=document.createElement("canvas");i.width=i.height=n;let r=i.getContext("2d"),s=r.createImageData(n,n),a=s.data,o=()=>(e=e*16807%2147483647)/2147483647;for(let c=0;c<n;c++)for(let h=0;h<n;h++){let u=(h+.5)/n-.5,d=.5-(c+.5)/n,p=Math.hypot(u,d)||1e-6,f=Math.min(Math.PI,p*2*Math.PI),x=Math.sin(f),m=t(u/p*x,d/p*x,Math.cos(f)),y=.97+.06*o(),v=(c*n+h)*4;a[v]=Math.min(255,m[0]*y),a[v+1]=Math.min(255,m[1]*y),a[v+2]=Math.min(255,m[2]*y),a[v+3]=255}r.putImageData(s,0,0);let l=new vt(i);return l.colorSpace=ut,l.anisotropy=8,l}var vn=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n));function u1(n,e,t){let i=(n+1)/2,r=Math.hypot(e,t)||1,s=e/r,a=t/r,o=Math.atan2(e,t),l=1.15,c,h,u,d;if(i<.2)d=i/.2,c=-1.72+.57*d,u=1,h=(.07+.2*Math.sin(Math.PI*Math.pow(d,.7)*.93))*(1+.22*Math.cos(3*o)*Math.sin(Math.PI*d))*Math.sqrt(Math.min(1,d/.08));else{d=(i-.2)/.8,c=-1.15+2.3*d,u=0;let p=Math.min(1,d/.1);h=(.114*(1-p)+.46*(1-.8*d)*Math.sqrt(p*(2-p)))*(1+.015*Math.sin(c*14))*Math.sqrt(Math.min(1,(1-d)/.05))}return[c*l,(h*s+h)*l,h*a*l,u,c,o]}var Gy=Vy(u1);function Wy(){return pt(768,41,(n,e,t)=>{let i=u1(n,e,t);if(i[3]===1){let r=.5+.5*Math.cos(3*i[5]);return[78+30*r,158+30*r,52+14*r]}return Math.sin(i[4]*14)>.9&&Math.cos(i[5]*2+i[4]*5)>.1?[212,98,22]:[246,130,36]})}function Pm(n,e,t,i,r){if(i<=1e-6)return 0;let s=n*n/(i*i)+e*e/(r*r),a=2*t*e/(r*r),o=t*t/(r*r)-1;return(-a+Math.sqrt(Math.max(0,a*a-4*s*o)))/(2*s)}function d1(n,e,t){let i=1.4*n,r=Math.hypot(e,t)||1,s=e/r,a=t/r,o=Math.abs(i),l=o<1.27?Math.pow(1-Math.pow(o/1.27,3),1/3):0,c=Math.pow(Math.max(0,1-Math.pow(Math.abs(n),3)),1/3),h=(Math.acos(Math.max(-1,Math.min(1,s)))-.8)/.3,u=Pm(a,s,.35*l,.76*l,.62*l)*(1+.5*Math.exp(-h*h)),d=Pm(a,s,-.27*c,.34*c,.34*c),p=Math.max(u,d),f=.35+p*s,x=f+.52;return[i,-.52+.625*x+.375*Math.sqrt(x*x+.01),p*a,d>=u?1:0,f,s]}function Xy(){return pt(768,43,(n,e,t)=>{let i=d1(n,e,t);if(i[3]===1){let s=i[0]*1.7-Math.floor(i[0]*1.7),a=.11*(4*Math.abs(s-.5)-1);return i[5]>.55&&Math.abs(i[0])<1.15&&Math.abs(i[2]-a)<.05?[250,204,48]:[194,70,44]}if(i[4]>.5)return[248,220,168];let r=vn((i[4]+.1)/.5);return[234-22*r,172-34*r,96-30*r]})}function p1(n,e,t){let i=1.2*n,r=Math.pow(Math.max(0,1-Math.pow(Math.abs(n),4)),.25),s=Math.hypot(e,t)||1,a=e/s,o=t/s,l=1/(Math.pow(Math.pow(Math.abs(o),4)+Math.pow(Math.abs(a),4),.25)||1),c=.5+.5*Math.cos(i*Math.PI*2/.8),h=vn(a/.6),u=Math.exp(-((a-.45)/.25)*((a-.45)/.25));return[i,.58*l*a*r*(1+(.18+.16*c)*h),.62*l*o*r*(1+.14*u),a,c]}function jy(){return pt(768,47,(n,e,t)=>{let i=p1(n,e,t),r=vn((i[3]-.05)/.5),s=Math.abs(i[0])<1?r*(1-vn(i[4]/.25))*.14:0;return[(238-44*r)*(1-s),(184-74*r)*(1-s),(106-62*r)*(1-s)]})}function qy(n,e,t){let i=.738/(Math.pow(Math.pow(n,6)+Math.pow(e,6)+Math.pow(t,6),.16666666666666666)||1);return[n*i,e*i,t*i]}var Yy=()=>pt(64,71,()=>[150,208,255]);function Zy(n,e,t){let i=1/(Math.pow(Math.pow(n,6)+Math.pow(e,6)+Math.pow(t,6),.16666666666666666)||1);return[1.2*n*i,.46*e*i,.46*t*i]}var Ky=()=>pt(64,89,()=>[255,214,70]),Jy={kShape:60,damp:330,vol:.3,spread:.34,gravity:.6},$y={kShape:40,damp:560,vol:.3,spread:.22,gravity:1},Im={roughness:.05,clearcoat:1,clearcoatRoughness:.03,sheen:0};var Wd=(n,e)=>(t,i,r)=>{let s=n(t,i,r);return s[0]*=e,s[1]*=e,s[2]*=e,s},mr=2/3,Fr=Math.round((ji?700:1300)*mr*mr),Ea=new Float32Array(Fr*3);for(let n=0;n<Fr;n++){let e=1-(n+.5)/Fr*2,t=Math.sqrt(1-e*e),i=n*2.39996323;Ea[n*3]=t*Math.cos(i),Ea[n*3+1]=e,Ea[n*3+2]=t*Math.sin(i)}var Ur=.9*mr*Math.sqrt(4*Math.PI/Fr)*.56;function Xd(n,e,t){let r=e*.9,s=r+.74;return r=-.74+.625*s+.375*Math.sqrt(s*s+.015),[n*.9,r,t*.9]}var jd=()=>pt(64,83,()=>[236,120,162]),xs=[],Ip=[];for(let n=1,e=0;n>.06;n-=Ur*1.72/(.9*mr),e++){let t=e?Math.max(4,Math.round(Fr*n*n)):Fr,i=e*1.1,r=Math.cos(i),s=Math.sin(i);for(let a=0;a<t;a++){let o,l,c;if(e){l=1-(a+.5)/t*2;let h=Math.sqrt(1-l*l),u=a*2.39996323;o=h*Math.cos(u),c=h*Math.sin(u);let d=o*r-l*s;l=o*s+l*r,o=d}else o=Ea[a*3],l=Ea[a*3+1],c=Ea[a*3+2];xs.push(o,l,c),Ip.push(n)}}var Br=Ip.length,bs=new Mn(new Yn(1,10,7),new bt({color:16499670,roughness:.5,clearcoat:.15,clearcoatRoughness:.5}),Br);bs.frustumCulled=!1;bs.visible=!1;bs.castShadow=!0;ct.add(bs);var Lo=null,xp=null,Ao=null,_a=new ze,Vn=6,Oi=new Float32Array(Br*3),Ss=new Mn(new ss([[0,-.3],[.92,-.3],[1,-.22],[1,.2],[.94,.26],[.58,.26],[.58,.5],[.5,.56],[0,.56]].map(n=>new he(n[0],n[1])),16),new bt({color:14272758,roughness:.45,clearcoat:.25,clearcoatRoughness:.4}),Br);Ss.frustumCulled=!1;Ss.visible=!1;Ss.castShadow=!0;ct.add(Ss);var f1=new Float32Array(Br*4),qd=Ur*1.22;{let n=new Rt,e=new Rt,t=new U(0,1,0),i=new U,r=new U,s=131,a=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<Br;o++)i.set(xs[o*3],xs[o*3+1],xs[o*3+2]),n.setFromUnitVectors(t,i),r.set(a()-.5,a()-.5,a()-.5).normalize(),e.setFromAxisAngle(r,o<Fr?a()*.75:a()*Math.PI),n.premultiply(e).toArray(f1,o*4)}var Qy=new Rt,e_=new U,t_=new U(qd,qd,qd);function n_(){Lo=new Int32Array(Br),xp=new Float32Array(me),Ao=new Int32Array(me*Vn).fill(-1);let n=new Float32Array(me*Vn).fill(-2);Sp();for(let e=0;e<Br;e++){let t=xs[e*3],i=xs[e*3+1],r=xs[e*3+2];if(e>=Fr){Lo[e]=Xo[Xc(t,i,r,Fn)]*3;continue}let s=-2,a=0;for(let h=0;h<me;h++){let u=be[h*3]*t+be[h*3+1]*i+be[h*3+2]*r;u>s&&(s=u,a=h)}Lo[e]=a*3;let o=be[a*3],l=be[a*3+1],c=be[a*3+2];for(let h=0;h<me;h++){let u=be[h*3]*o+be[h*3+1]*l+be[h*3+2]*c,d=h*Vn;if(u<=n[d+Vn-1])continue;let p=Vn-1;for(;p>0&&n[d+p-1]<u;)n[d+p]=n[d+p-1],Ao[d+p]=Ao[d+p-1],p--;n[d+p]=u,Ao[d+p]=e}}for(let e=0;e<me;e++){let t=Math.sqrt(Math.max(0,2-2*n[e*Vn]))*.9*mr/Ur;xp[e]=.02+(t<1?Ur*Math.sqrt(1-t*t):0)}}function m1(){if(Re[Te].bigBeads)return r_();Lo||n_();let n=!!Re[Te].bricks;for(let e=0;e<Br;e++){let t=Lo[e],i=Ip[e],r=e*3;Oi[r]=V[t]*i,Oi[r+1]=Sn+(V[t+1]-Sn)*i,Oi[r+2]=V[t+2]*i,n?(_a.compose(e_.set(Oi[r],Oi[r+1],Oi[r+2]),Qy.fromArray(f1,e*4),t_),Ss.setMatrixAt(e,_a)):(_a.makeScale(Ur,Ur,Ur).setPosition(Oi[r],Oi[r+1],Oi[r+2]),bs.setMatrixAt(e,_a))}(n?Ss:bs).instanceMatrix.needsUpdate=!0}function Lm(n,e=Ur,t=Ao,i=Oi){let r=e+.014,s=r*r,a=t,o=i;for(let l=0;l<me;l++)for(let c=0,h=l*Vn;c<Vn;c++){let u=a[h+c]*3;if(u<0)break;let d=n[l*3]-o[u],p=n[l*3+1]-o[u+1],f=n[l*3+2]-o[u+2],x=d*d+p*p+f*f;if(x<s&&x>1e-10){let m=r/Math.sqrt(x);n[l*3]=o[u]+d*m,n[l*3+1]=o[u+1]+p*m,n[l*3+2]=o[u+2]+f*m}}}var ms=(()=>{let n=.9*mr,e=.092,t=Math.round(4*Math.PI*Math.pow(.56*n/e,2)),i=[],r=[];for(let o=1,l=0;o>.12;o-=e*1.72/n,l++){let c=l?Math.max(3,Math.round(t*o*o)):t,h=l*1.1,u=Math.cos(h),d=Math.sin(h);for(let p=0;p<c;p++){let f=1-(p+.5)/c*2,x=Math.sqrt(1-f*f),m=p*2.39996323,y=x*Math.cos(m);i.push(y*u-f*d,y*d+f*u,x*Math.sin(m)),r.push(o)}}let s=r.length,a=new Mn(new Yn(1,22,16),new bt({color:4169215,roughness:.06,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.68,envMapIntensity:2.2}),s);return a.frustumCulled=!1,a.visible=!1,a.castShadow=!0,ct.add(a),{R0:n,r:e,NBo:t,dir:i,f:r,n:s,mesh:a,vert:null,skinOff:null,skinNear:null,C:new Float32Array(s*3)}})();function i_(){let n=ms;n.vert=new Int32Array(n.n),n.skinOff=new Float32Array(me),n.skinNear=new Int32Array(me*Vn).fill(-1);let e=new Float32Array(me*Vn).fill(-2);Sp();for(let t=0;t<n.n;t++){let i=n.dir[t*3],r=n.dir[t*3+1],s=n.dir[t*3+2];if(t>=n.NBo){n.vert[t]=Xo[Xc(i,r,s,Fn)]*3;continue}let a=-2,o=0;for(let u=0;u<me;u++){let d=be[u*3]*i+be[u*3+1]*r+be[u*3+2]*s;d>a&&(a=d,o=u)}n.vert[t]=o*3;let l=be[o*3],c=be[o*3+1],h=be[o*3+2];for(let u=0;u<me;u++){let d=be[u*3]*l+be[u*3+1]*c+be[u*3+2]*h,p=u*Vn;if(d<=e[p+Vn-1])continue;let f=Vn-1;for(;f>0&&e[p+f-1]<d;)e[p+f]=e[p+f-1],n.skinNear[p+f]=n.skinNear[p+f-1],f--;e[p+f]=d,n.skinNear[p+f]=t}}for(let t=0;t<me;t++){let i=Math.sqrt(Math.max(0,2-2*e[t*Vn]))*n.R0/n.r;n.skinOff[t]=.02+(i<1?n.r*Math.sqrt(1-i*i):0)}}function r_(){let n=ms;n.vert||i_();for(let e=0,t=0;e<n.n;e++,t+=3){let i=n.vert[e],r=n.f[e];n.C[t]=V[i]*r,n.C[t+1]=Sn+(V[i+1]-Sn)*r,n.C[t+2]=V[i+2]*r,_a.makeScale(n.r,n.r,n.r).setPosition(n.C[t],n.C[t+1],n.C[t+2]),n.mesh.setMatrixAt(e,_a)}n.mesh.instanceMatrix.needsUpdate=!0}var fc={kShape:320,damp:90,vol:.05,spread:.16,plastic:30,yield:.02,cap:.6,gravity:2,fixed:!0};function Ro(n,e){let r=-.52*e,s=r+Math.sqrt(r*r-.52*.52+1.3*1.3),a=e<-1e-4?.52/-e:1e3;return Math.pow(Math.pow(s,-8)+Math.pow(a,-8),-1/8)}function mc(n,e,t){let i=Math.hypot(n,t)||1,r=n/i,s=t/i,a=Ro(r,s),o=Math.pow(Math.max(0,1-Math.pow(Math.abs(e),2.4)),1/2.4);return[r*o*a,.3*Math.sign(e)*Math.pow(Math.abs(e),.8),s*o*a]}var s_=()=>pt(64,97,()=>[70,160,255]),a_=()=>pt(64,97,()=>[255,176,40]),o_=()=>pt(64,97,()=>[58,22,8]),l_=()=>pt(64,97,()=>[226,242,250]),gc={kShape:70,damp:110,vol:1,spread:.36,gravity:3},xc={roughness:.08,clearcoat:1,clearcoatRoughness:.04,sheen:0},c_={lemon:{parts:[[0,0,0,.36,.25,.26,16769610],[.36,0,0,.09,.08,.08,15779374],[-.36,0,0,.09,.08,.08,15779374]],at:[[0,.08,.25]],h:.25,crushAt:.4,rate:620,shard:[16769610,16769610],ss:1},orange:{parts:[[0,0,0,.27,.075,.27,15227392],[0,0,0,.215,.088,.215,16752670],[0,0,0,.045,.095,.045,16774880]],at:[[-.52,.02,.2],[.1,.34,1.1],[.56,-.1,2.2]],h:.075,crushAt:.3,rate:250,shard:[16747034,16758861],ss:.6},cola:{parts:[[-.08,0,0,.3,.16,.16,16052712],[-.08,0,0,.19,.17,.17,14688298],[.22,0,0,.17,.105,.105,16052712],[.4,0,0,.09,.055,.055,16052712],[.49,0,0,.035,.066,.066,14688298]],at:[[0,.08,.2]],h:.17,crushAt:.33,rate:620,shard:[16052712,14688298],ss:.75},lychee:{parts:[[.07,.02,0,.23,.23,.23,16775925],[-.07,-.02,0,.25,.25,.25,14039632],[.19,-.17,.13,.11,.035,.09,14039632],[.22,-.16,-.11,.09,.035,.11,13185098],[-.31,.02,0,.04,.04,.04,7031338]],at:[[0,.08,.3]],h:.26,crushAt:.4,rate:620,shard:[14039632,16774126],ss:.8}},Ni=(n,e={})=>new bt({color:n,roughness:.45,clearcoat:.6,clearcoatRoughness:.25,...e}),Dm=(n,e=32)=>new ss(n.map(t=>new he(t[0],t[1])),e),h_={lemon(){let n=[[0,-.45],[.03,-.445],[.05,-.42],[.075,-.385]];for(let s=0;s<=20;s++){let a=.42+(Math.PI-.84)*s/20;n.push([.255*Math.pow(Math.sin(a),.8),-.4*Math.cos(a)])}n.push([.075,.385],[.05,.42],[.03,.445],[0,.45]);let e=Dm(n,36),t=e.attributes.position;for(let s=0;s<t.count;s++){let a=t.getX(s),o=t.getY(s),l=t.getZ(s),c=1+.014*Math.sin(a*60+o*31)*Math.sin(l*55-o*27);t.setXYZ(s,a*c,o,l*c)}e.computeVertexNormals(),e.rotateZ(Math.PI/2);let i=new Qt;i.add(new Ne(e,Ni(16769354,{roughness:.55})));let r=new Ne(new ai(.022,.03,.035,10),Ni(8824892));return r.rotation.z=Math.PI/2,r.position.x=-.455,i.add(r),i},orange(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),i=256/2;t.fillStyle="#f37a12",t.fillRect(0,0,256,256),t.fillStyle="#fff1d2",t.beginPath(),t.arc(i,i,i*.9,0,7),t.fill();for(let c=0;c<10;c++){let h=c/10*6.2832+.05,u=(c+1)/10*6.2832-.05,d=t.createRadialGradient(i,i,i*.1,i,i,i*.82);d.addColorStop(0,"#ffb646"),d.addColorStop(1,"#ff8f1a"),t.fillStyle=d,t.beginPath(),t.moveTo(i+Math.cos((h+u)/2)*i*.1,i+Math.sin((h+u)/2)*i*.1),t.arc(i,i,i*.82,h,u),t.closePath(),t.fill(),t.strokeStyle="rgba(255,225,160,.55)",t.lineWidth=1.2;for(let p=1;p<5;p++){let f=h+(u-h)*p/5;t.beginPath(),t.moveTo(i+Math.cos(f)*i*.22,i+Math.sin(f)*i*.22),t.lineTo(i+Math.cos(f)*i*.76,i+Math.sin(f)*i*.76),t.stroke()}}t.fillStyle="#fff6e2",t.beginPath(),t.arc(i,i,i*.09,0,7),t.fill();let r=new vt(e);r.colorSpace=ut,r.anisotropy=8;let s=Ni(16777215,{map:r,roughness:.3}),a=Ni(15956498,{roughness:.6}),o=new Qt;o.add(new Ne(new ai(.262,.262,.115,44),[a,s,s]));let l=new Ne(new la(.262,.06,12,44),a);return l.rotation.x=Math.PI/2,o.add(l),o},cola(){let n=Dm([[0,0],[.11,0],[.142,.012],[.152,.04],[.152,.1],[.14,.17],[.126,.24],[.132,.31],[.15,.39],[.156,.46],[.15,.53],[.128,.6],[.098,.67],[.072,.74],[.058,.8],[.054,.85],[.064,.862],[.064,.885],[.054,.89],[.054,.905],[0,.905]],36),e=256,t=document.createElement("canvas");t.width=e,t.height=64;let i=t.getContext("2d");i.fillStyle="#df1f2b",i.fillRect(0,0,e,64),i.strokeStyle="#ffffff",i.lineWidth=7,i.lineCap="round",i.beginPath();for(let d=0;d<=e;d+=4){let p=32+13*Math.sin(d/e*6.2832*2);d?i.lineTo(d,p):i.moveTo(d,p)}i.stroke();let r=new vt(t);r.colorSpace=ut,r.wrapS=ii;let s=new Qt,a=new Qt;s.add(a),a.add(new Ne(n,Ni(15333102,{roughness:.06,clearcoat:1,clearcoatRoughness:.03})));let o=new Ne(new ai(.159,.156,.15,36,1,!0),Ni(16777215,{map:r,roughness:.5,clearcoat:.2}));o.position.y=.45,a.add(o);let l=[];for(let d=0;d<=44;d++){let p=d/44*6.2832,f=.07+.006*Math.cos(p*22);l.push(new he(Math.cos(p)*f,Math.sin(p)*f))}let c=new ho(new oa(l),{depth:.04,bevelEnabled:!0,bevelSize:.006,bevelThickness:.008,bevelSegments:2});c.rotateX(-Math.PI/2);let h=new Ne(c,Ni(14622507,{roughness:.3,metalness:.4}));h.position.y=.885,a.add(h),a.position.y=-.45,s.rotation.z=-Math.PI/2;let u=new Qt;return u.add(s),u},lychee(){let t=l=>{let c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),p=c.getZ(h),f=Math.hypot(u,d,p)||1,x=Math.acos(d/f),m=Math.atan2(p,u),y=1+.05*Math.pow(Math.abs(Math.sin(x*13)*Math.sin(m*Math.max(3,Math.round(13*Math.sin(x))))),.6);c.setXYZ(h,u*y,d*y,p*y)}return l.computeVertexNormals(),l},i=Ni(13840458,{roughness:.62,clearcoat:.25,side:Zn}),r=new Qt,s=new Qt;r.add(s),s.add(new Ne(t(new Yn(.238,52,30,0,6.2832,1.12,Math.PI-1.12)),i));let a=new Ne(new Yn(.238*.94,36,26),Ni(16776439,{roughness:.12,clearcoat:1,clearcoatRoughness:.05,sheen:.6}));a.position.y=.035,s.add(a);let o=new Ne(new ai(.02,.028,.06,8),Ni(7031338,{roughness:.8,clearcoat:0}));return o.position.y=-.238-.02,s.add(o),s.rotation.z=-.35,s.rotation.x=.3,r}},Yd={},Nc=3,g1=16,Oc=ji?3200:11e3,Ta=new Mn(new Yn(1,14,10),new bt({roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),g1),Ra=new Mn(new Yn(1,6,4),new bt({color:16777215,roughness:.1,clearcoat:1,transparent:!0,opacity:.5,depthWrite:!1,depthTest:!1}),Oc);{let n=Ra.instanceMatrix.array;n.fill(0);for(let e=15;e<n.length;e+=16)n[e]=1}Ra.renderOrder=.5;for(let n of[Ta,Ra])n.frustumCulled=!1,n.visible=!1,ct.add(n);var Qe={paw:[],bub:new Float32Array(Oc*6),next:0,gas:0,acc:0,rate:0},vc=new ze,Um=new Rt,_o=new U,Zd=new U,u_=new U(0,1,0),zc=[[1.7,.25,1.15,5,4],[1.15,.95,1.25,4,4],[2.2,1.55,.95,6,3],[.95,.35,.85,3,3]],Yc=4,Fc=zc.length*Yc,d_=new bt({color:16777215,roughness:.4,clearcoat:.5,side:Zn});function p_(n,e,t,i,r,s=.74){let a=[],o=[],l=i+1,c=(p,f,x)=>{let m=n*f/i,y=e+t*x/r;a.push(-p*Math.cos(m)*Math.sin(y),p*Math.cos(y),p*Math.sin(m)*Math.sin(y))};for(let p of[1,s])for(let f=0;f<=r;f++)for(let x=0;x<=i;x++)c(p,x,f);let h=l*(r+1),u=(p,f,x)=>p*h+x*l+f;for(let p=0;p<r;p++)for(let f=0;f<i;f++)o.push(u(0,f+1,p),u(0,f,p),u(0,f+1,p+1),u(0,f,p),u(0,f,p+1),u(0,f+1,p+1)),o.push(u(1,f,p),u(1,f+1,p),u(1,f+1,p+1),u(1,f,p+1),u(1,f,p),u(1,f+1,p+1));for(let p=0;p<i;p++)for(let f of[0,r])o.push(u(0,p,f),u(0,p+1,f),u(1,p+1,f),u(0,p,f),u(1,p+1,f),u(1,p,f));for(let p=0;p<r;p++)for(let f of[0,i])o.push(u(0,f,p),u(0,f,p+1),u(1,f,p+1),u(0,f,p),u(1,f,p+1),u(1,f,p));let d=new dt;return d.setAttribute("position",new Fe(a,3)),d.setIndex(o),d=d.toNonIndexed(),d.computeVertexNormals(),d}var Bc=zc.map(n=>{let e=new Mn(p_(n[0],n[1],n[2],n[3]+2,n[4]+2),d_,Nc*Yc);return e.frustumCulled=!1,e.visible=!1,ct.add(e),e}),Bn=new Float32Array(Nc*Fc*10),Zc=ji?160:380,Es=new Mn(new as(1,6),new bt({metalness:.35,roughness:.18,envMapIntensity:3.2,emissive:16777215,emissiveIntensity:.32,side:Zn}),Zc);Es.frustumCulled=!1;Es.visible=!1;ct.add(Es);var fn=new Float32Array(Zc*8);{let n=[16771496,16777215,16759001,11068671,14271231,16774084].map(e=>new Me(e));for(let e=0,t=0;e<Zc;e++,t+=8)fn[t]=Math.random()*6.2832,fn[t+1]=Math.sqrt(Math.random())*.86,fn[t+2]=Math.random(),fn[t+3]=.014+Math.random()*Math.random()*.034,fn[t+4]=Math.random()-.5,fn[t+5]=Math.random()-.5,fn[t+6]=Math.random()-.5,fn[t+7]=Math.random()*100,Es.setColorAt(e,n[e%n.length])}var Lp=new Rn(new U(0,-1,0),9);function f_(){Qe.paw.length=0,Qe.bub.fill(0),Qe.next=0,Qe.gas=0,Qe.acc=0,Qe.rate=0,Qe.h0=0,Lp.constant=9;let n=Qe.K=c_[Re[Te].fizz],e=n.parts.length,t=new Me,i=new ze().makeScale(0,0,0);for(let o=0;o<g1;o++)Ta.setMatrixAt(o,i),Ta.setColorAt(o,t.set(n.parts[o%e][6]));Ta.instanceColor.needsUpdate=!0,Bc.forEach((o,l)=>{for(let c=0;c<Nc*Yc;c++)o.setMatrixAt(c,i),o.setColorAt(c,t.set(n.shard[(c+l)%2]));o.instanceColor.needsUpdate=!0});for(let o of Qe.models||[])o.visible=!1;let r=Re[Te].fizz;Qe.models=Yd[r]||(Yd[r]=n.at.map(()=>{let o=h_[r]();return o.traverse(l=>{l.frustumCulled=!1}),ct.add(o),o}));for(let[o,l,c]of n.at){let h=0,u=1e9;for(let d=0;d<me*3;d+=3){if(V[d+1]<Sn)continue;let p=(V[d]-o)*(V[d]-o)+(V[d+2]-l)*(V[d+2]-l);p<u&&(u=p,h=d)}Qe.paw.push({v:h,rot:c,crushed:0,fizz:0,age:0,x:0,y:0,z:0})}let s=new Rt,a=new U;for(let o=0,l=0;o<Nc*Fc;o++,l+=10){let c=Math.random()*2-1,h=Math.random()*6.283,u=Math.sqrt(1-c*c),d=.55+.45*Math.random();Bn[l]=u*Math.cos(h)*.3*d*n.ss,Bn[l+1]=c*.16*d*n.ss,Bn[l+2]=u*Math.sin(h)*.22*d*n.ss,s.setFromAxisAngle(a.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),Math.random()*6.283).toArray(Bn,l+3);let p=(.7+Math.random()*.4)*n.ss;Bn[l+7]=.36*p,Bn[l+8]=.25*p,Bn[l+9]=.26*p}}function x1(n){let e=Qe.bub,t=Qe.K,i=t.parts.length,r=0,s=0,a=0,o=0;for(let u=0;u<me*3;u+=3)V[u+1]>s&&(s=V[u+1]),a+=V[u],o+=V[u+2];a/=me,o/=me,Qe.gas>0&&!Qe.h0&&(Qe.h0=s);let l=Qe.h0?Qe.h0*(1-.3*(1-1/_s)):9;Lp.constant=l,Qe.paw.forEach((u,d)=>{let p=V[u.v+1];if(!u.crushed&&p<t.crushAt&&n>0){u.dmg=(u.dmg||0)+n;let y=Math.min(3,u.dmg/.6|0);y>(u.stage||0)&&(u.stage=y,y<3&&Ie.crack(3+y*2,!1)),y>=3&&(u.crushed=1,u.fizz=16,u.age=0,Ie.crack(7,!0),Ie.fizzOpen())}u.x=V[u.v],u.z=V[u.v+2],u.y=Math.max(t.h,Math.min(p,l)-t.h-.02),Um.setFromAxisAngle(u_,u.rot);{let y=Qe.models[d],v=!u.crushed&&p<t.crushAt?1:0,g=u.stage||0;y.visible=!u.crushed,y.position.set(u.x,u.y,u.z),y.rotation.y=u.rot+v*.03*(1+g)*Math.sin(performance.now()*.07),y.scale.set(1+.05*v*(1+g),1-.07*v*(1+g),1+.05*v*(1+g))}u.crushed&&(u.age+=n);let f=Math.min(1,u.age/.6),x=1-(1-f)*(1-f);for(let y=0,v=d*Fc*10;y<Fc;y++,v+=10){let g=u.crushed?1:0,_=1+.9*x;_o.set(Bn[v]*_,0,Bn[v+2]*_).applyQuaternion(Um);let R=u.x+_o.x-a,M=u.z+_o.z-o,w=Math.hypot(R,M)||1e-6,A=Ro(R/w,M/w)*.97-.42*t.ss;w>A&&(R*=A/w,M*=A/w);let b=u.y+Bn[v+1],C=Math.min(.2+y%4*.015,Math.max(.12,p-.1));vc.compose(_o.set(a+R,b+(C-b)*x,o+M),Nm.fromArray(Bn,v+3),Zd.set(Bn[v+7]*g,Bn[v+8]*g,Bn[v+9]*g)),Bc[y%zc.length].setMatrixAt(d*Yc+(y/zc.length|0),vc)}let m=!u.crushed&&u.stage?u.stage:0;if(u.fizz>0||m){u.fizz>0&&(u.fizz-=n);let y=5*Math.pow(Math.max(0,u.fizz)/16,2.4),v=m?22*m:t.rate*y+Math.min(400,kn*900)/t.at.length;r+=v;for(let g=0;g<60;g++){let _=(Math.random()*me|0)*3;V[_+1]>Sn&&(an[_+1]+=(Math.random()-.35)*2.2*y)}for(u.acc=(u.acc||0)+v*n;u.acc>=1;){u.acc--;let g=Qe.next*6;if(Qe.next=(Qe.next+1)%Oc,Qe.gas++,m||Math.random()<.22)e[g]=u.x+(Math.random()-.5)*1,e[g+2]=u.z+(Math.random()-.5)*.8;else{let _=Math.random()*6.2832,R=Math.cos(_),M=Math.sin(_),w=Math.sqrt(Math.random())*.93*Ro(R,M);e[g]=a+R*w,e[g+2]=o+M*w}e[g+1]=.03+Math.random()*.25,e[g+3]=.007+Math.random()*Math.random()*.03,e[g+4]=1+Math.random()*1.8;{let _=e[g]-a,R=e[g+2]-o,M=Math.hypot(_,R)||1e-6;e[g+5]=Math.min(.999,M/Ro(_/M,R/M))}}}});let c=Ra.instanceMatrix.array;for(let u=0,d=0;u<Oc;u++,d+=6){let p=0;if(e[d+4]>0){let x=Math.min(s*Math.pow(1-Math.pow(e[d+5],2.4),.34)-.03,l)-e[d+3];e[d+1]+=(.3+e[d+3]*22)*n,e[d]+=Math.sin(e[d+1]*31+u)*.1*n,e[d+1]>=x&&(e[d+1]=x,e[d+4]-=n),p=e[d+3]*Math.min(1,e[d+4]*6)}let f=u*16;c[f]=c[f+5]=c[f+10]=p,c[f+12]=e[d],c[f+13]=e[d+1],c[f+14]=e[d+2]}Qe.spin=(Qe.spin||0)+n*(.35+5*Math.min(1,r/260+kn*3));let h=Math.min(s,l)-.07;for(let u=0,d=0;u<Zc;u++,d+=8){let p=fn[d+7],f=fn[d]+.12*Math.sin(Qe.spin*.3+p),x=Math.cos(f),m=Math.sin(f),y=fn[d+1]*(Ro(x,m)-.12),v=.05+(.5+.5*Math.sin(Qe.spin*.21+p))*fn[d+2]*Math.max(.05,h-.05);vc.compose(_o.set(a+x*y,v,o+m*y),Nm.setFromAxisAngle(Zd.set(fn[d+4],fn[d+5],fn[d+6]).normalize(),Qe.spin*(.6+u%5*.25)+p),Zd.set(fn[d+3],fn[d+3],fn[d+3])),Es.setMatrixAt(u,vc)}Es.instanceMatrix.needsUpdate=!0,Ta.instanceMatrix.needsUpdate=!0,Ra.instanceMatrix.needsUpdate=!0;for(let u of Bc)u.instanceMatrix.needsUpdate=!0;_s=1+1.15*(1-Math.exp(-Qe.gas/3600)),Qe.rate=r}var Nm=new Rt,Pn=[[-.96,.16],[0,.5],[.96,.16],[-.5,-.5],[.5,-.5]],Ma=.37,hr=Pn.length,In=[],Nr=[];for(let n=0;n<hr;n++)for(let e=1,t=0;e>.15;e-=.2,t++){let i=Math.max(5,Math.round((ji?100:240)*e*e)),r=t*1.3+n,s=Math.cos(r),a=Math.sin(r);for(let o=0;o<i;o++){let l=1-(o+.5)/i*2,c=Math.sqrt(1-l*l),h=o*2.39996323,u=c*Math.cos(h),d=c*Math.sin(h);In.push(Pn[n][0]+(u*s-l*a)*e*Ma,Ma+.02+(u*a+l*s)*e*Ma,Pn[n][1]+d*e*Ma),Nr.push(n)}}var Dn=Nr.length,fs=Dn*2,ko=new Mn(new la(1,.3,5,7,2.1),new bt({roughness:.85,clearcoat:0,sheen:.3}),Dn),Ho=new Mn(new uo(1,0),new bt({roughness:.9,clearcoat:0,flatShading:!0}),fs);for(let n of[ko,Ho])n.frustumCulled=!1,n.visible=!1,n.castShadow=!0,ct.add(n);var ve={q:new Float32Array(Dn*4),s:new Float32Array(Dn),st:new Uint8Array(Dn),p:new Float32Array(Dn*3),u:new Float32Array(Dn*3),ax:new Float32Array(Dn*3),ang:new Float32Array(Dn),hm:new Float32Array(1600),broken:0,per:new Int32Array(hr),tot:new Int32Array(hr)},Zt={p:new Float32Array(fs*3),u:new Float32Array(fs*3),st:new Uint8Array(fs),s:new Float32Array(fs),q:new Float32Array(fs*4)};{let n=new Rt,e=new U,t=[16752061,16771504,12560639,10479308,16760719].map(o=>new Me(o)),i=new Me(16777215),r=new Me,s=401,a=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<Dn;o++){n.setFromAxisAngle(e.set(a()-.5,a()-.5,a()-.5).normalize(),a()*6.283).toArray(ve.q,o*4),ve.s[o]=.052+a()*.03,ve.ax[o*3]=a()-.5,ve.ax[o*3+1]=a()-.5,ve.ax[o*3+2]=a()-.5,ve.tot[Nr[o]]++;let l=r.copy(t[Nr[o]%t.length]).lerp(i,a()*.45).clone();ko.setColorAt(o,l);for(let c=0;c<2;c++){let h=o*2+c;Ho.setColorAt(h,l),Zt.s[h]=.014+a()*.022,n.setFromAxisAngle(e.set(a()-.5,a()-.5,a()-.5).normalize(),a()*6.283).toArray(Zt.q,h*4)}}}function m_(n,e,t){let i=Math.hypot(n,t)||1,r=n/i,s=t/i,a=1/(Math.pow(Math.pow(Math.abs(r),3)+Math.pow(Math.abs(s),3),1/3)||1);r*=a,s*=a;let o=Math.pow(Math.max(0,1-Math.pow(Math.abs(e),2.4)),1/2.4);return[r*o*1.36,.46*e,s*o*1.02]}var g_=()=>pt(32,107,()=>[255,220,232]);function x_(){ve.st.fill(0),ve.hm.fill(0),ve.broken=0,ve.ang.fill(0),ve.per.fill(0),Zt.st.fill(0),ve.doom&&ve.doom.fill(0),ve.dmg&&(ve.dmg.fill(0),ve.stage.fill(0))}var yc=new Rt,v_=new Rt,Ir=new U,Kd=new U,_c=new ze;function Jd(n,e,t,i){let r=n*3;ve.st[n]=1,ve.broken++,ve.per[Nr[n]]++,ve.p[r]=In[r],ve.p[r+1]=In[r+1],ve.p[r+2]=In[r+2];let s=In[r]-e,a=In[r+2]-t,o=Math.hypot(s,a)||1;s/=o,a/=o;let l=(.7+Math.random()*1.9)*i;ve.u[r]=s*l+(Math.random()-.5)*.9,ve.u[r+1]=.5+Math.random()*2.2*i,ve.u[r+2]=a*l+(Math.random()-.5)*.9;for(let c=0;c<2;c++){let h=(n*2+c)*3,u=(.9+Math.random()*2.4)*i;Zt.st[n*2+c]=1,Zt.p[h]=In[r],Zt.p[h+1]=In[r+1],Zt.p[h+2]=In[r+2],Zt.u[h]=s*u+(Math.random()-.5)*1.6,Zt.u[h+1]=.6+Math.random()*2.8*i,Zt.u[h+2]=a*u+(Math.random()-.5)*1.6}}function Om(n,e,t,i,r){let s=ve.hm,a=40,o=.11,l=-a*o/2;e[t+1]-=9*i,n[t]+=e[t]*i,n[t+1]+=e[t+1]*i,n[t+2]+=e[t+2]*i;let c=Math.hypot(n[t],n[t+2]);c>2.02&&(n[t]*=2.02/c,n[t+2]*=2.02/c,e[t]=e[t+2]=0);let h=Math.min(a-1,Math.max(0,(n[t]-l)/o|0)),u=Math.min(a-1,Math.max(0,(n[t+2]-l)/o|0));if(n[t+1]>s[h+u*a]+.025||e[t+1]>=0)return!1;for(let[d,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=h+d,x=u+p;f>=0&&f<a&&x>=0&&x<a&&s[f+x*a]<s[h+u*a]-.04&&(h=f,u=x,n[t]+=d*o,n[t+2]+=p*o)}return n[t+1]=s[h+u*a]+.025,s[h+u*a]+=r,!0}function v1(n){let e=0;if(ve.held=0,n>0){for(let a of Ke){if(a.pinch)continue;let o=a.plate?0:a.r+.07,l=o*o;for(let c=0,h=0;c<Dn;c++,h+=3){if(ve.st[c])continue;let u=In[h]-a.c.x,d=In[h+1]-a.c.y,p=In[h+2]-a.c.z;(a.plate?u*a.ax+d*a.ay+p*a.az<.06&&u*u+d*d+p*p<a.r*a.r:u*u+d*d+p*p<l)&&(Jd(c,a.c.x,a.c.z,1),e++)}}let t=ve.doom||(ve.doom=new Uint8Array(hr)),i=ve.dmg||(ve.dmg=new Float32Array(hr)),r=ve.stage||(ve.stage=new Uint8Array(hr)),s=0;for(let a of Ke)if(a.plate&&a.depth>a.maxDepth*.3)t.fill(2);else if(a.pinch&&a.depth>a.maxDepth*.4){let o=-1,l=1e9,c=a.touch.anchor;for(let h=0;h<hr;h++){let u=Math.hypot(c.x-Pn[h][0],c.z-Pn[h][1]);u<l&&(l=u,o=h)}l<Ma+.35&&!t[o]&&(s|=1<<o)}ve.held=s;for(let a=0;a<hr;a++)if(s>>a&1){i[a]+=n;let o=Math.min(3,i[a]/.6|0);if(o>r[a])if(r[a]=o,o>=3)t[a]=2;else{Ie.crack(3+o*2,!1);let l=10;for(let c=0;c<Dn&&l;c++)!ve.st[c]&&Nr[c]===a&&Math.random()<.08&&(Jd(c,Pn[a][0],Pn[a][1],.45),l--,e++)}}for(let a=0;a<hr;a++){if(!t[a]&&ve.per[a]>ve.tot[a]*.5&&(t[a]=1),!t[a]||ve.per[a]>=ve.tot[a])continue;let o=t[a]===2?90:34,l=t[a]===2?1.15:.6;for(let c=0;c<Dn&&o;c++)!ve.st[c]&&Nr[c]===a&&(Jd(c,Pn[a][0],Pn[a][1],l),o--,e++)}}for(let t=0,i=0;t<Dn;t++,i+=3){let r=ve.s[t];if(ve.st[t]===0){Ir.set(In[i],In[i+1],In[i+2]),yc.fromArray(ve.q,t*4);let s=Nr[t];if(ve.held>>s&1){let a=1+ve.stage[s],o=.03*a*Math.sin(performance.now()*.07),l=Math.cos(o),c=Math.sin(o),h=1+.05*a,u=(Ir.x-Pn[s][0])*h,d=(Ir.z-Pn[s][1])*h;Ir.set(Pn[s][0]+u*l+d*c,Ir.y*(1-.07*a),Pn[s][1]-u*c+d*l)}}else ve.st[t]===1&&(ve.ang[t]+=8*n,Om(ve.p,ve.u,i,n,.03)&&(ve.st[t]=2)),r*=.8,Ir.set(ve.p[i],ve.p[i+1],ve.p[i+2]),yc.fromArray(ve.q,t*4).premultiply(v_.setFromAxisAngle(Kd.set(ve.ax[i],ve.ax[i+1],ve.ax[i+2]).normalize(),ve.ang[t]));_c.compose(Ir,yc,Kd.set(r,r,r*.6)),ko.setMatrixAt(t,_c)}for(let t=0,i=0;t<fs;t++,i+=3){let r=Zt.st[t]?Zt.s[t]:0;Zt.st[t]===1&&Om(Zt.p,Zt.u,i,n,.008)&&(Zt.st[t]=2),_c.compose(Ir.set(Zt.p[i],Zt.p[i+1],Zt.p[i+2]),yc.fromArray(Zt.q,t*4),Kd.set(r,r*.7,r)),Ho.setMatrixAt(t,_c)}ko.instanceMatrix.needsUpdate=!0,Ho.instanceMatrix.needsUpdate=!0,e&&Ie.crack(Math.min(7,1+(e>>2)),e>12)}var Kc={n:6,H:.17,R:.76};function zm(n,e){return[Kc.R*(1+.075*Math.sin(2*e+n*1.7)+.045*Math.sin(3*e+n*2.9+1)+.02*Math.sin(5*e+n)),.07*Math.sin(n*2.3+.4),.07*Math.cos(n*1.9+1),.028*Math.sin(2*e+n*1.1)+.014*Math.sin(3*e+n*2)]}function y1(n,e,t){let{n:i,H:r}=Kc,s=Math.atan2(n,t),a=Math.hypot(n,t)||1,o=n/a,l=t/a,c=.84;if(e>c||e<-c){let x=e>0,m=x?i-1:0,y=zm(m,s),v=Math.sqrt((1-Math.abs(e))/(1-c)),g=y[0]*.6*v;return[o*g+y[1],(x?i*r+.012*(1-v*v):-.012*(1-v*v))+y[3]*v,l*g+y[2],m,x?1:-1]}let h=(e+c)/(2*c)*i,u=Math.min(i-1,Math.floor(h)),d=(h-u)*2-1,p=zm(u,s),f=p[0]*(.6+.4*Math.sqrt(Math.max(0,1-d*d)));return[o*f+p[1],(u+.5+d*.5)*r+p[3],l*f+p[2],u,d]}function $d(){let n=[],e=[],t=Kc.n,i=.84,r=77,s=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<t;a++){let o=-i+(a+.5)*2*i/t,l=Math.sqrt(1-o*o);for(let c=0;c<16;c++){let h=(c+.5*(a%2)+(s()-.5)*.4)/16*6.2832;n.push([l*Math.sin(h),o,l*Math.cos(h)]),e.push(a*4+(c>>2))}}for(let a of[1,-1]){let o=24+(a>0?0:1);n.push([0,a,0]),e.push(o);for(let l=0;l<7;l++){let c=(l+s()*.3)/7*6.2832,h=.955*a,u=Math.sqrt(1-h*h);n.push([u*Math.sin(c),h,u*Math.cos(c)]),e.push(o)}}return{S:n,P:e}}function y_(){let n=[[255,205,220],[255,224,190],[255,243,184],[206,240,196],[196,232,250],[214,206,255]];return pt(768,113,(e,t,i)=>{let r=y1(e,t,i),s=n[r[3]%n.length],a=1-.22*Math.pow(Math.abs(r[4]),6);return[s[0]*a,s[1]*a,s[2]*a]})}var wa={a:.8,R:1.5,phi:.62,T:.27,e:.12,seeds:[]};for(let[n,e]of[[.52,[-.2,.2]],[.82,[-.36,0,.36]],[1.1,[-.44,-.15,.15,.44]]])for(let t of e)wa.seeds.push([n*Math.sin(t),wa.a-n*Math.cos(t),Math.sin(t),-Math.cos(t)]);function _1(n,e,t){let{a:i,R:r,phi:s,T:a,e:o}=wa,l=1-Math.abs(t),c=Math.hypot(n,e)||1,h=n/c,u=e/c,d=Math.abs(h)*Math.cos(s)+u*Math.sin(s),p=u*i,f=p+Math.sqrt(p*p+r*r-i*i),x=d>1e-4?i*Math.sin(s)/d:1e9,m=Math.pow(Math.pow(f,-10)+Math.pow(x,-10),-.1),y,v;if(l<.5)y=(m-o)*Math.sqrt(l/.5),v=a;else if(l<.62){let M=(l-.5)/.12*Math.PI/2;y=m-o+o*Math.sin(M),v=a-o+o*Math.cos(M)}else y=m,v=(a-o)*(1-l)/.38;let g=h*y,_=u*y,R=_+.55;return[g,-.55+.625*R+.375*Math.sqrt(R*R+.01),t<0?-v:v,g,_,l<.56?1:0]}function __(){return pt(768,127,(n,e,t)=>{let i=_1(n,e,t),r=Math.hypot(i[3],i[4]-wa.a),s=wa.R;if(r>s-.13)return Math.sin(i[3]*15+1.6*Math.sin(i[2]*11))>.25?[30,104,50]:[86,172,72];if(r>s-.23)return[226,242,196];if(i[5])for(let o of wa.seeds){let l=i[3]-o[0],c=i[4]-o[1],h=l*o[2]+c*o[3],u=l*o[3]-c*o[2];if(h*h/.0036+u*u/.0011<1)return[44,26,24]}let a=vn((r-(s-.42))/.19);return[240+12*a,58+90*a,70+70*a]})}var Co=[];for(let n=0;n<90;n++){let e=1-(n+.5)/90*2,t=Math.sqrt(1-e*e),i=n*2.39996323;Co.push(t*Math.cos(i),e,t*Math.sin(i))}function M1(n,e,t){let i=Math.atan2(n,t),r=Math.acos(Math.max(-1,Math.min(1,e))),s=.8,a=vn((.3+.48*Math.pow(.5+.5*Math.cos(5*i),1.3)-r)/.07),o=-1;if(a<1)for(let p=0;p<Co.length;p+=3){let f=n*Co[p]+e*Co[p+1]+t*Co[p+2];f>o&&(o=f)}let l=Math.acos(Math.min(1,o)),c=(1-a)*Math.exp(-l*l/.0032),h=.98*(.6+.4*vn((e+1.05)/1.25))*(1-.035*c)*(1+.04*a),u=e*(1.15-.2*e)+.035*a+.2*vn((.15-r)/.13),d=u+1.22;return u=-1.22+.625*d+.375*Math.sqrt(d*d+.012),[n*h*s,u*s,t*h*s,a,l,r,i]}function M_(){return pt(768,131,(n,e,t)=>{let i=M1(n,e,t);if(i[3]>.5){let a=i[5]<.15?.2:.5+.5*Math.cos(5*i[6]);return[58+44*a,138+40*a,50+16*a]}if(i[4]<.034)return[252,224,120];let r=vn((.085-i[4])/.05),s=vn((.95-i[5])/.5);return[(228+16*s)*(1-.2*r),(34+60*s)*(1-.3*r),(46+40*s)*(1-.3*r)]})}function b1(n){let e=Kc.n,t=.84,i=n.H,r=(s,a)=>[n.R[s%2]*(1+n.wob*(.075*Math.sin(2*a+s*1.7)+.045*Math.sin(3*a+s*2.9+1))+n.lobe*Math.cos(5*a+s*1.3)),n.off*Math.sin(s*2.3+.4),n.off*Math.cos(s*1.9+1),n.wob*(.028*Math.sin(2*a+s*1.1)+.014*Math.sin(3*a+s*2))];return(s,a,o)=>{let l=Math.atan2(s,o),c=Math.hypot(s,o)||1,h=s/c,u=o/c;if(a>t||a<-t){let y=a>0,v=y?e-1:0,g=r(v,l),_=Math.sqrt((1-Math.abs(a))/(1-t)),R=g[0]*.6*_;return[h*R+g[1],(y?e*i+.012*(1-_*_):-.012*(1-_*_))+g[3]*_,u*R+g[2],v,y?1:-1,.6*_,l]}let d=(a+t)/(2*t)*e,p=Math.min(e-1,Math.floor(d)),f=(d-p)*2-1,x=r(p,l),m=.6+.4*Math.sqrt(Math.max(0,1-f*f));return[h*x[0]*m+x[1],(p+.5+f*.5)*i+x[3],u*x[0]*m+x[2],p,f,m,l]}}var S1=b1({H:.18,R:[.8,.77],wob:.5,lobe:.012,off:.06});function b_(){return pt(768,137,(n,e,t)=>{let i=S1(n,e,t),r=i[5],s=i[6],a=1-.2*Math.pow(Math.abs(i[4]),6);if(r>.93){let l=i[3]%2?[208,34,44]:[146,198,58],c=.93+.07*Math.sin(s*37+i[3]);return[l[0]*c,l[1]*c,l[2]*c]}for(let l=0;l<5;l++){let c=l*1.2566,h=Math.sin(c),u=Math.cos(c),d=r*Math.sin(s)-.15*h,p=r*Math.cos(s)-.15*u,f=d*h+p*u,x=d*u-p*h;if(f*f/.0042+x*x/.0011<1)return[96,54,28]}let o=.3*(.42+.58*Math.pow(.5+.5*Math.cos(5*s),2));return r<o?[244,228,170]:r<o+.018?[226,206,140]:[255*a,245*a,212*a]})}var E1=b1({H:.15,R:[.74,.8],wob:.3,lobe:0,off:.07});function S_(){return pt(768,139,(n,e,t)=>{let i=E1(n,e,t),r=i[5],s=i[6],a=i[3]%2,o=1-.2*Math.pow(Math.abs(i[4]),6);if(r>.93)return a?[255,142,26]:[255,218,52];let l=s*1.5915+i[3]*.37,c=Math.abs(l-Math.round(l))*.6283*r;if(r>.85||r<.055||c<.017)return[255*o,247*o,224*o];let h=.9+.1*Math.sin(s*70+r*26)*Math.sin(r*60+i[3]);return a?[255*h*o,166*h*o,44*h*o]:[255*h*o,232*h*o,104*h*o]})}var Or=new dt;Or.setAttribute("position",new it(new Float32Array(me*3),3).setUsage(rn));var Tc=new Float32Array(me*3);Or.setAttribute("normal",new it(Tc,3).setUsage(rn));Or.setIndex(Vt.index);Or.boundingSphere=new pn(new U(0,.8,0),4);var vs=new Ne(Or,new bt({color:16777215,transparent:!0,opacity:.16,roughness:.14,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1}));vs.frustumCulled=!1;vs.visible=!1;vs.renderOrder=1;ct.add(vs);function T1(){let n=Or.attributes.position.array,e=Re[Te].bag,t=Re[Te].beads?Re[Te].bigBeads?ms.skinOff:xp:null,i=Re[Te].ooze||0;for(let s=0;s<me*3;s+=3){let a=t?t[s/3]:i?e+i*Go[s/3]:e*(1+.35*Math.sin(be[s]*13+be[s+1]*7)*Math.sin(be[s+2]*11-be[s+1]*9));n[s]=V[s]+ft[s]*a,n[s+1]=Math.max(.004,V[s+1]+ft[s+1]*a),n[s+2]=V[s+2]+ft[s+2]*a}t&&(Re[Te].bigBeads?Lm(n,ms.r,ms.skinNear,ms.C):Lm(n));let r=Re[Te].crinkle||0;for(let s=0;s<me*3;s+=3){let a=be[s]*9+be[s+2]*5,o=be[s+2]*11-be[s]*4,l=be[s]*23+be[s+1]*17+be[s+2]*19,c=ft[s]+r*(Math.sin(a)+.5*Math.sin(l)),h=ft[s+1]+r*.3*Math.sin(a+o),u=ft[s+2]+r*(Math.sin(o)+.5*Math.cos(l)),d=1/(Math.sqrt(c*c+h*h+u*u)||1);Tc[s]=c*d,Tc[s+1]=h*d,Tc[s+2]=u*d}Or.attributes.normal.needsUpdate=!0,Or.attributes.position.needsUpdate=!0}function E_(n,e,t){let r=1-Math.abs(e),s=Math.hypot(n,t)||1,a=n/s,o=t/s,l=1/(Math.pow(Math.pow(Math.abs(a),4)+Math.pow(Math.abs(o)/.56,4),.25)||1),c=.22,h,u;if(r<.78)h=(l-c)*Math.sqrt(r/.78),u=.34;else if(r<.9){let d=(r-.78)/.12*Math.PI/2;h=l-c+c*Math.sin(d),u=.34-c+c*Math.cos(d)}else h=l,u=(.34-c)*(1-r)/.1;return[a*h,e<0?-u:u,o*h]}var T_=E_,jo=new Ne(new Di(1,.07,.22),new rr({color:14859656,roughness:.8}));jo.position.set(1.35,.34,0);jo.castShadow=!0;jo.visible=!1;ct.add(jo);function w_(){return pt(768,53,()=>[255,246,226])}function w1(n,e,t){let i=1-.17*n;n*=1.3,e*=.95*i,t*=.95*i;let r=e+.5;return e=-.5+.625*r+.375*Math.sqrt(r*r+.015),[n,e,t]}function A_(n,e,t){let i=1-.14*n,r=1.28*n,s=.8*i*t,a=.9*i*e-.1*n*n+.04,o=a+.52;return a=-.52+.625*o+.375*Math.sqrt(o*o+.015),[r,a,s]}function R_(n,e,t){let i=p=>p.map(f=>Math.pow(f,2.2)),r=(p,f,x)=>[p[0]+(f[0]-p[0])*x,p[1]+(f[1]-p[1])*x,p[2]+(f[2]-p[2])*x],s=Math.min(1,Math.max(0,(n+1.3)/2.6)),a=.04*Math.sin(n*9+t*7)*Math.sin(e*8+n*3),o=[.45,.68,.2],l=[.76,.82,.22],c=[1,.8,.16],h=[1,.6,.14],u=[.93,.33,.22],d=s<.3?r(o,l,vn(s/.3)):s<.6?r(l,c,vn((s-.3)/.3)):r(c,h,vn((s-.6)/.4));return d=r(d,u,.6*vn((s-.35)/.3)*vn((e-.45)/.5)*vn((t+.25)/.6)),i(d.map(p=>Math.min(1,Math.max(0,p+a))))}var C_=()=>pt(256,61,(n,e,t)=>{let i=.5+.5*Math.sin(n*9+e*7)*Math.sin(t*8+e*5);return[255,208-14*i,58-16*i]});function P_(n,e,t){let i=Math.sin(n*7+1.3)*Math.sin(e*7+.4)*Math.sin(t*7+2.1)+.5*Math.sin(n*13)*Math.sin(e*11+1)*Math.sin(t*12+2),r=.92*(1+.075*vn(i*1.7+.25)),s=e*r,a=s+.74;return s=-.74+.625*a+.375*Math.sqrt(a*a+.015),[n*r,s,t*r]}var I_=()=>pt(256,67,(n,e,t)=>{let i=.5+.5*Math.sin(n*8+t*6)*Math.sin(e*9+n*4);return[128-16*i,82-12*i,50-8*i]});function L_(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#fff3dc",t.fillRect(0,0,512,512);let i=8,r=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<4e3;a++)t.fillStyle=r()<.5?"rgba(255,255,255,.08)":"rgba(190,150,90,.05)",t.beginPath(),t.arc(r()*512,r()*512,1+r()*2.5,0,7),t.fill();let s=new vt(e);return s.colorSpace=ut,s.anisotropy=8,s}var ke={total:520,left:0,holes:[],burstAt:.5,maxHoles:3,acc:0,wait:0,holeR:.17,inset:.2,drain:.14,absorbed:0,sip:0},A1=new Rn(new U(0,-1,0),9),Ts=new dt;Ts.setAttribute("position",new it(new Float32Array(me*3),3).setUsage(rn));Ts.setAttribute("normal",Vt.attributes.normal);Ts.setIndex(Vt.index);Ts.boundingSphere=new pn(new U(0,.8,0),4);var Ca=new Ne(Ts,new bt({color:16753951,roughness:.16,clearcoat:1,clearcoatRoughness:.05,side:Zn,clippingPlanes:[A1]}));Ca.frustumCulled=!1;Ca.visible=!1;ct.add(Ca);var Bi=new Float32Array(me),ki=new Uint8Array(me),Qd=0,wc=!1;function D_(n,e){let t=we.n;if(t){let s=1/we.h,a=Tt*Tt,o=.2*.2,l=3*n*1.1;for(let c=Qd;c<me;c+=3){if(zn[c]>=1)continue;let h=V[c*3],u=V[c*3+1],d=V[c*3+2],p=(h-Cc)*s|0,f=u*s|0,x=(d-Cc)*s|0,m=!1;for(let y=-1;y<=1&&!m;y++){let v=x+y;if(!(v<0||v>=Tt))for(let g=-1;g<=1&&!m;g++){let _=f+g;if(!(_<0||_>=Tt))for(let R=-1;R<=1&&!m;R++){let M=p+R;if(M<0||M>=Tt)continue;let w=M+_*Tt+v*a;for(let A=ar[w+1],b=ar[w];b<A;b++){let C=hp[b];if(C>=t)continue;let P=oe[C*3]-h,I=oe[C*3+1]-u,N=oe[C*3+2]-d;if(P*P+I*I+N*N<o){m=!0;break}}}}}m&&(zn[c]=Math.min(1,zn[c]+l),wc=!0)}Qd=(Qd+1)%3}let i=ke.absorbed/ke.total;if(i>0){wc=!0;let s=.62*i,a=Math.min(1,e*3*n);for(let o=0;o<me;o++)zn[o]+=(s-zn[o])*a*(zn[o]<s?1:i)}if(!wc)return;let r=Math.min(.5,e*5*n);if(r>.002){Bi.fill(0),ki.fill(0);for(let s=0;s<Kt.length;s+=3){let a=Kt[s],o=Kt[s+1],l=Kt[s+2],c=zn[a],h=zn[o],u=zn[l];Bi[a]+=h+u,Bi[o]+=c+u,Bi[l]+=c+h,ki[a]+=2,ki[o]+=2,ki[l]+=2}for(let s=0;s<me;s++)zn[s]+=(Bi[s]/ki[s]-zn[s])*r}Vt.attributes.stain.needsUpdate=!0}function U_(n,e){var r;if(e<.01)return;for(let s of Ke){let a=0,o=1e9;for(let x=0;x<me*3;x+=3){let m=V[x]-s.c.x,y=V[x+1]-s.c.y,v=V[x+2]-s.c.z,g=m*m+y*y+v*v;g<o&&(o=g,a=x)}if(o>(s.plate?9:.5))continue;(r=s.touch).sw??(r.sw=Math.random()<.5?-1:1);let l=s.touch.sw*(s.pinch?s.pinch.sg:1)*3.2*e*n,c=be[a],h=be[a+1],u=be[a+2],d=li[a],p=li[a+1],f=li[a+2];for(let x=0;x<me*3;x+=3){let m=be[x]*c+be[x+1]*h+be[x+2]*u;if(m<.4)continue;let y=l*Math.exp(-(1-m)*10),v=Math.cos(y),g=Math.sin(y),_=li[x],R=li[x+1],M=li[x+2],w=(d*_+p*R+f*M)*(1-v);li[x]=_*v+(p*M-f*R)*g+d*w,li[x+1]=R*v+(f*_-d*M)*g+p*w,li[x+2]=M*v+(d*R-p*_)*g+f*w}Vt.attributes.colDir.needsUpdate=!0}let t=e*2*n,i=Math.min(.5,e*5*n);Bi.fill(0),ki.fill(0);for(let s=0;s<Kt.length;s+=3){let a=Kt[s],o=Kt[s+1],l=Kt[s+2],c=or[a],h=or[o],u=or[l];Bi[a]+=h+u,Bi[o]+=c+u,Bi[l]+=c+h,ki[a]+=2,ki[o]+=2,ki[l]+=2}for(let s=0;s<me;s++)or[s]=Math.min(1,or[s]+(Bi[s]/ki[s]-or[s])*i+Go[s]*t);Vt.attributes.knead.needsUpdate=!0}function N_(n,e){let t=we.n,i=Math.min(1,e*4);if(!t||i<.05)return;ke.sip+=Math.min(60,e*185)*n;let r=-1,s=1e9,a=12*i*n;for(let l=0;l<t;l++){let c=oe[l*3],h=oe[l*3+1]-Sn,u=oe[l*3+2],d=Math.sqrt(c*c+h*h+u*u)||1e-6,p=Xo[Xc(c/d,h/d,u/d,Fn)]*3,f=V[p+1]-Sn,x=d-Math.sqrt(V[p]*V[p]+f*f+V[p+2]*V[p+2]);if(x>.2){let m=Math.sqrt(c*c+u*u)||1;Ct[l*3]-=c/m*a,Ct[l*3+2]-=u/m*a}x<s&&(s=x,r=l)}if(ke.sip<1||s>.35)return;ke.sip--,ke.absorbed++;let o=t-1;for(let l=0;l<3;l++)oe[r*3+l]=oe[o*3+l],on[r*3+l]=on[o*3+l],Ct[r*3+l]=Ct[o*3+l];ur.fill(-1,r*ui,r*ui+ui),ur.fill(-1,o*ui,o*ui+ui),we.n=o,we.tick=0}function R1(){for(let n of Wi.holes.value)n.set(0,0,1,2);_s=1,Ca.visible=!1,zn.fill(0),wc=!1,Vt.attributes.stain.needsUpdate=!0}function O_(){Sp(),up("yolk"),R1(),Ca.visible=!1;let n=Re[Te].juice||{color:16753951,atten:16747008,stain:[1,.36,.02]};n.fluid&&up(n.fluid),ci.color.set(n.color),ci.attenuationColor.set(n.atten),Ca.material.color.set(n.color),Wi.stainCol.value.set(...n.stain),ke.left=ke.total,ke.absorbed=0,ke.sip=0,ke.holes.length=0,ke.acc=0,ke.wait=0,we.n=0,Ct.fill(0),ur.fill(-1),Gi=0,dr.setDrawRange(0,0)}function z_(n){if(ke.wait-=n,ke.left>0&&ke.holes.length<ke.maxHoles&&xa>ke.burstAt&&ke.wait<=0){let a=wo*3,o=-1,l=0;for(let h=0,u=0;u<me;h+=3,u++){let d=V[h]-V[a],p=V[h+1]-V[a+1],f=V[h+2]-V[a+2];if(d*d+p*p+f*f>.5)continue;let x=!0;for(let y of Ke){if(y.plate)continue;let v=V[h]-y.c.x,g=V[h+1]-y.c.y,_=V[h+2]-y.c.z,R=y.pinch?y.bx:-y.ax,M=y.pinch?y.by:-y.ay,w=y.pinch?y.bz:-y.az,A=Math.max(0,v*R+g*M+_*w);if(Math.hypot(v-A*R,g-A*M,_-A*w)<y.r+.14){x=!1;break}}if(!x)continue;let m=Math.hypot(V[h]-Jn[h],V[h+1]-Sn-Jn[h+1],V[h+2]-Jn[h+2]);m>l&&(l=m,o=u)}let c=o>=0;for(let h of ke.holes)c&&Math.hypot(V[h*3]-V[o*3],V[h*3+1]-V[o*3+1],V[h*3+2]-V[o*3+2])<.6&&(c=!1);if(c){let h=be[o*3],u=be[o*3+1],d=be[o*3+2];Wi.holes.value[ke.holes.length].set(h,u,d,Math.cos(ke.holeR));for(let p=0;p<Ae.n;p++)h*Ze[p*3]+u*Ze[p*3+1]+d*Ze[p*3+2]>Math.cos(ke.holeR+.1)&&(cn[p*4]=1);Ie.crack(5,!0),ke.holes.push(o),ke.acc+=34,ke.wait=2.5}}if(ke.holes.length&&ke.left>0){ke.acc+=(14+Math.min(106,kn*260))*n;for(let a=0;a<2&&ke.acc>=1&&ke.left>0&&we.n<we.MAX;a++){ke.acc--,ke.left--;let o=ke.holes[Math.random()*ke.holes.length|0]*3,l=we.n*3,c=()=>Math.random()-.5;oe[l]=V[o]-ft[o]*.03+c()*.09,oe[l+1]=V[o+1]-ft[o+1]*.03+c()*.09,oe[l+2]=V[o+2]-ft[o+2]*.03+c()*.09,Ct[l]=ft[o]*.45+c()*.25,Ct[l+1]=ft[o+1]*.45+c()*.25,Ct[l+2]=ft[o+2]*.45+c()*.25,on[l]=oe[l],on[l+1]=oe[l+1],on[l+2]=oe[l+2],we.n++}}let e=1-ke.left/ke.total,t=Ts.attributes.position.array,i=0;for(let a=0;a<me*3;a+=3)t[a]=V[a]-ft[a]*ke.inset,t[a+1]=V[a+1]-ft[a+1]*ke.inset,t[a+2]=V[a+2]-ft[a+2]*ke.inset,t[a+1]>i&&(i=t[a+1]);Ts.attributes.position.needsUpdate=!0,A1.constant=.12+(i+.05-.12)*(1-e),_s=1-ke.drain*(e-ke.absorbed/ke.total);let r=kn;Gi+=n;let s=0;for(;we.n&&Gi>=we.dt&&s<3;)Ep(),Gi-=we.dt,s++;(s===3||!we.n)&&(Gi=0),kn=r,N_(n,r),D_(n,r),Tp()}var F_={transmission:0,thickness:0,ior:1.5,sheen:.7,attenuationDistance:1/0};function vp(){let n=Re[Te];zt=n.feel||Wm[rp],n.size&&(zt={...zt,spread:zt.spread*n.size,yield:(zt.yield||0)*n.size,cap:(zt.cap||.6)*n.size}),Object.assign(oi,F_,ay[rp],n.look),oi.transparent=!!n.glass,oi.opacity=n.glass||1,oi.side=n.fizz?Zn:ld,oi.envMapIntensity=n.shine||1,oi.clippingPlanes=n.fizz?[Lp]:null,oi.polygonOffset=!!n.fizz,oi.polygonOffsetFactor=-6,oi.polygonOffsetUnits=-6,oi.needsUpdate=!0,Wi.pressTint.value.set(...n.tint||[.93,.66,.68]),document.getElementById("feel").style.display=n.fluid||n.feel?"none":""}var Xt={kShape:320,damp:60,vol:.2,spread:.2,plastic:12,yield:.035,gravity:2,fixed:!0},Lr={kShape:300,damp:40,vol:1,spread:.24,plastic:9,yield:.05,gravity:2,fixed:!0},_t={roughness:.88,clearcoat:0,sheen:.25},Re={slime:{fluid:!0},cake:{shape:ey,face:ry},cat:{shape:Qv,face:sy},crisp:{shape:Pc,face:Sm,wax:!0,tint:[.84,.8,.82],feel:Xt,look:_t},burger:{shape:Fy,face:By,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Xt,look:_t},fries:{shape:c1,face:ky,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Xt,look:_t},donut:{shape:h1,face:Hy,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Xt,look:_t},carrot:{shape:Gy,face:Wy,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Xt,look:_t},hotdog:{shape:d1,face:Xy,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Xt,look:_t},bread:{shape:p1,face:jy,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Xt,look:_t},ice:{shape:T_,face:w_,wax:!0,shellColor:6042655,stick:!0,tint:[.9,.84,.78],feel:Xt,look:_t},mango:{shape:A_,face:C_,wax:!0,yolk:!0,shellColor:16777215,shellGrad:R_,shellT:.08,crackAt:.09,shatterAt:99,radial:!0,juice:{fluid:"cream",color:16749592,atten:16747008,stain:[1,.3,.02]},tint:[.95,.85,.7],feel:Lr,look:_t},choco:{shape:P_,face:I_,wax:!0,yolk:!0,shellColor:5976857,juice:{color:2822662,atten:1969156,stain:[.025,.008,.003]},tint:[.85,.8,.78],feel:Lr,look:_t},malt:{shape:qy,face:Yy,pressK:.45,bag:.05,glass:.42,sound:"gel",tint:[.9,.95,1],feel:$y,look:Im},bead:{shape:Wd(Xd,mr),face:jd,beads:!0,pokeK:.6,bag:.02,bagLook:[.42,.45,.25],sound:"crisp",tint:[1,.76,.85],feel:fc,look:{roughness:.42,clearcoat:.3,clearcoatRoughness:.4,sheen:0}},pearl:{shape:Wd(Xd,mr),face:jd,beads:!0,bigBeads:!0,pokeK:.6,bag:.02,bagLook:[.15,.03,1,4],sound:"crisp",tint:[1,.76,.85],feel:fc,look:{roughness:.42,clearcoat:.3,clearcoatRoughness:.4,sheen:0}},brick:{shape:Wd(Xd,mr),face:jd,beads:!0,bricks:!0,pokeK:.6,bag:.02,bagLook:[.42,.45,.25],sound:"crisp",tint:[1,.76,.85],feel:fc,look:{roughness:.42,clearcoat:.3,clearcoatRoughness:.4,sheen:0}},butter:{shape:Zy,face:Ky,bag:.04,glass:.66,sound:"gel",tint:[1,.92,.75],feel:Jy,look:Im},fizz:{shape:mc,face:s_,fizz:"lemon",top:!0,bag:.045,bagLook:[.32,.02,1,9],crinkle:.34,shine:4,glass:.5,sound:"fizz",tint:[1,1,1],feel:gc,look:xc},fizzO:{shape:mc,face:a_,fizz:"orange",top:!0,bag:.045,bagLook:[.32,.02,1,9],crinkle:.34,shine:4,glass:.55,sound:"fizz",tint:[1,1,1],feel:gc,look:xc},fizzC:{shape:mc,face:o_,fizz:"cola",top:!0,bag:.045,bagLook:[.16,.02,1,9],crinkle:.34,shine:4,glass:.82,sound:"fizz",tint:[1,1,1],feel:gc,look:xc},fizzL:{shape:mc,face:l_,fizz:"lychee",top:!0,bag:.045,bagLook:[.32,.02,1,9],crinkle:.34,shine:4,glass:.2,sound:"fizz",tint:[1,1,1],feel:gc,look:xc},soap:{shape:m_,face:g_,soap:!0,pokeK:.8,sound:"crisp",feel:fc,look:_t},layer:{shape:y1,face:y_,wax:!0,waxSeeds:$d,clear:.5,tint:[.9,.84,.86],feel:Xt,look:_t},melon:{shape:_1,face:__,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Xt,look:_t},berry:{shape:M1,face:M_,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Xt,look:_t},apple:{shape:S1,face:b_,wax:!0,waxSeeds:$d,clear:.8,tint:[.9,.84,.86],feel:Xt,look:_t},citrus:{shape:E1,face:S_,wax:!0,waxSeeds:$d,clear:.8,tint:[.9,.84,.86],feel:Xt,look:_t},egg:{shape:w1,face:L_,wax:!0,yolk:!0,shellColor:14938602,tint:[.9,.84,.78],feel:Lr,look:_t},sweetpotato:{shape:Ed,face:()=>Pf(pt),wax:!0,shellColor:16777215,shellGrad:Cf,shellT:.062,shellRoughness:.56,shellClearcoat:.18,crackAt:.058,shatterAt:.15,tint:[.96,.82,.48],feel:Xt,look:_t},pineapple:{shape:Td,face:()=>Lf(pt),wax:!0,shellColor:16777215,shellGrad:If,shellT:.064,tint:[.98,.86,.56],feel:Xt,look:_t},peach:{shape:wd,face:()=>Uf(pt),wax:!0,yolk:!0,shellColor:16777215,shellGrad:Df,clear:.48,shellT:.06,juice:{color:16748459,atten:16739211,stain:[1,.38,.54]},tint:[1,.78,.84],feel:Lr,look:_t},boiledegg:{shape:Cd,face:()=>Gf(pt),wax:!0,yolk:!0,shellColor:16777215,shellGrad:Vf,shellT:.044,shellRoughness:.52,shellClearcoat:.24,crackAt:.058,shatterAt:.145,juice:{color:16751378,atten:15759360,stain:[1,.55,.05]},tint:[.98,.96,.92],feel:Lr,look:_t},tanghulu:{shape:Pd,face:()=>Xf(pt),wax:!0,stick:!1,shellColor:16773328,shellGrad:Wf,clear:.85,shellT:.056,shellRoughness:.05,shellClearcoat:1,crackAt:.062,shatterAt:.15,tint:[.95,.32,.34],feel:Xt,look:_t},mochi:{shape:Id,face:()=>qf(pt),wax:!0,yolk:!0,shellColor:16777215,shellGrad:jf,clear:.14,shellT:.042,shellRoughness:.58,shellClearcoat:.2,crackAt:.054,shatterAt:.14,juice:{fluid:"cream",color:6469718,atten:4099892,stain:[.34,.68,.28]},tint:[.82,.95,.78],feel:Lr,look:_t},goldbar:{shape:Ld,face:()=>Zf(pt),wax:!0,shellColor:16777215,shellGrad:Yf,shellT:.068,shellRoughness:.16,shellMetalness:.72,shellClearcoat:.96,crackAt:.074,shatterAt:.18,tint:[1,.88,.52],feel:Xt,look:_t},dubai_choc:{shape:Kf,face:()=>$f(pt),wax:!0,shellColor:16777215,shellGrad:Jf,shellT:.06,shellRoughness:.24,shellClearcoat:.72,crackAt:.064,shatterAt:.155,tint:[.68,.88,.42],feel:Xt,look:_t},guava:{shape:Qf,face:()=>tm(pt),wax:!0,yolk:!0,shellColor:16777215,shellGrad:em,clear:.22,shellT:.05,shellRoughness:.42,shellClearcoat:.36,crackAt:.056,shatterAt:.145,juice:{color:16015490,atten:14235744,stain:[.96,.32,.48]},tint:[1,.64,.72],feel:Lr,look:_t},catpaw:{shape:nm,face:()=>rm(pt),wax:!0,shellColor:16777215,shellGrad:im,clear:.18,shellT:.048,shellRoughness:.36,shellClearcoat:.48,crackAt:.055,shatterAt:.14,tint:[1,.78,.86],feel:Xt,look:_t},diy:{shape:Pc,face:Sm,wax:!0,shellColor:16775925,clear:.35,shellT:.058,tint:[.9,.8,.84],feel:Xt,look:_t,topping:"sprinkles"}},B_={crisp:Pc,sweetpotato:Ed,pineapple:Td,peach:wd,donut:h1,egg:w1,boiledegg:Cd,tanghulu:Pd,mochi:Id,goldbar:Ld};function qo(){let n=ye.diy,e=[.038,.058,.088][(n.waxLayers||2)-1]||.058,t=n.coreStyle==="burst",i=new Me(n.coreColor||"#ff96b2"),r=[Math.min(1,i.r*1.05),Math.min(1,i.g*.75),Math.min(1,i.b*.75)],s=new Me(n.coreColor||"#ff96b2").offsetHSL(0,.12,-.05);Object.assign(Re.diy,{shape:B_[n.shape]||Pc,face:()=>Nf(n.coreColor,n.marbleColor,n.coreStyle==="marble"),wax:!0,yolk:t,juice:t?{color:s.getHex(),atten:s.getHex(),stain:r}:null,shellColor:new Me(n.waxColor||"#fffaf5").getHex(),shellGrad:null,clear:Number(n.waxClear)||0,shellT:e,crackAt:n.waxLayers===1?.055:n.waxLayers===3?.095:.07,shatterAt:n.waxLayers===1?.13:n.waxLayers===3?.21:.17,feel:t?Lr:Xt,topping:n.topping||"none",sd:null,tex:null,wset:null})}qo();function xr(n){let e=Re[n];Te=n,typeof wi<"u"&&wi.setToy(n),Ie.kit=e.soap?"soap":e.beads?"beads":"wax";for(let t of Ke)ct.remove(t.mesh);Ke.length=0,fr.clear(),Ft.enabled=!0,pr.visible=!e.fluid,Rs.visible=!!e.fluid||!!e.yolk,R1(),Rp(),ln.visible=!1,St.visible=!!e.wax,zr.visible=!1,jo.visible=!!e.stick,vs.visible=!!e.bag,bs.visible=!!e.beads&&!e.bricks&&!e.bigBeads,Ss.visible=!!e.bricks,ms.mesh.visible=!!e.bigBeads,e.beads&&(pr.visible=!1),Ra.visible=Es.visible=!!e.fizz,Ta.visible=!1;for(let t of Qe.models||[])t.visible=!1;ko.visible=Ho.visible=!!e.soap,e.soap&&(pr.visible=!1);for(let t of Bc)t.visible=!!e.fizz;{let t=e.bagLook||[.16,.14,1];vs.material.color.set(e.bagColor||16777215),Object.assign(vs.material,{opacity:t[0],roughness:t[1],clearcoat:t[2],envMapIntensity:t[3]||1,clearcoatRoughness:t[3]?.02:.08})}if(e.fluid){up("slime"),xy(),vp(),Fo();return}ny(e.shape),or.fill(0),Vt.attributes.knead.needsUpdate=!0,li.set(be),Vt.attributes.colDir.needsUpdate=!0,vp(),e.tex??(e.tex=[e.face(!1),e.face(!0)]),Wi.faceA.value=e.tex[0],Wi.faceB.value=e.tex[1],Wi.faceMix.value=0,e.wax?Oy():Fo(),e1(),e.beads&&m1(),e.fizz&&(f_(),x1(0)),e.soap&&(x_(),v1(0)),e.bag&&T1(),e.yolk&&O_()}var W2="nie-thumbs-"+(document.querySelector('script[type="module"]')?.textContent.length||0);function ws(){let n=Math.max(240,innerWidth-28),e=Math.max(240,innerHeight-275),t=Math.round(Math.min(n,e,520)),i=document.getElementById("pouchOverlay");i&&(i.style.width=t+"px",i.style.height=t+"px");let r=Math.tan(ic.degToRad(Pt.fov*.5)),s=Math.max(6.8,4.82*innerHeight/(2*r*t));Pt.position.set(0,s,.52),Ft.target.set(0,.08,.16),Ft.update()}addEventListener("resize",()=>{di&&ws()});var wt=window.__hint={kind:"",x:0,y:0,tool:""},Hi=[],Fm=0,kc=0,Bm="",C1=n=>{try{return+localStorage.getItem("nie-hint2-"+n)||0}catch{return 9}},P1=(n,e)=>{try{localStorage.setItem("nie-hint2-"+n,e)}catch{}};function k_(n){Hi=[n.fizz?"holdF":n.soap?"holdS":"","rot","tool"].filter(e=>e&&C1(e)<3),wt.kind="",kc=performance.now()+700}function Hc(n){Hi.includes(n)&&(P1(n,3),Hi=Hi.filter(e=>e!==n),wt.kind===n&&(wt.kind="",kc=performance.now()+900))}function H_(){Hi=[],wt.kind="",I1()}var Mo=new U;function V_(n){if(Hi.includes("holdF")&&Qe.paw&&Qe.paw.some(e=>e.stage||e.crushed)&&Hc("holdF"),Hi.includes("holdS")&&(ve.stage&&ve.stage.some(e=>e)||ve.doom&&ve.doom.some(e=>e))&&Hc("holdS"),wt.kind&&n-Fm>6e3&&(Hi.shift(),wt.kind="",kc=n+900),!wt.kind&&Hi.length&&n>kc&&!Ke.length){let e=Hi[0];wt.kind=e,Fm=n,P1(e,C1(e)+1)}if(wt.tool="",wt.kind==="holdF"){let e=null,t=1e9;for(let i of Qe.paw){if(i.crushed)continue;let r=V[i.v]*V[i.v]+V[i.v+2]*V[i.v+2];r<t&&(t=r,e=i)}e&&Mo.set(V[e.v],V[e.v+1],V[e.v+2])}else if(wt.kind==="holdS"){let e=1;ve.doom&&ve.doom[e]&&(e=ve.doom.findIndex(t=>!t)),e>=0&&Mo.set(Pn[e][0],Ma*1.5,Pn[e][1]),Ac!=="pinch"&&(wt.tool="pinch")}(wt.kind==="holdF"||wt.kind==="holdS")&&(Mo.project(Pt),wt.x=(Mo.x+1)/2*innerWidth,wt.y=(1-Mo.y)/2*innerHeight),I1()}var G_={rot:document.getElementById("hint"),hold:document.getElementById("hintHold"),tool:document.getElementById("hintTool"),btns:[...document.querySelectorAll("#tools button")]},Mc=null;function I1(){let n=wt.kind,e=n==="holdF"||n==="holdS",t=G_;e&&(t.hold.style.transform="translate("+wt.x.toFixed(1)+"px,"+wt.y.toFixed(1)+"px)");let i=n+"|"+wt.tool;if(i!==Bm){Bm=i,t.rot.classList.toggle("on",n==="rot"),t.hold.classList.toggle("on",e),t.tool.classList.toggle("on",n==="tool"||!!wt.tool);let r=t.hold.querySelector("i");if(n==="holdS"?(r.textContent="\u{1F90F}",r.style.top="-19px"):n==="holdF"&&(r.textContent="\u{1F446}",r.style.top="-4px"),(n==="tool"||wt.tool)&&t.btns[0].getBoundingClientRect){let s=t.btns[0].getBoundingClientRect(),a=t.btns[t.btns.length-1].getBoundingClientRect(),o=a.top-s.top>a.left-s.left,l=d=>o?[d.right+20,d.top+d.height/2]:[d.left+d.width/2,d.top-20],c=l(s),h=l(a);wt.tool&&(c=h=l(t.btns.find(d=>d.dataset.tool===wt.tool).getBoundingClientRect())),Mc={A:c,B:h,vert:o,one:!!wt.tool};let u=o?[[6,-6],[6,6]]:[[-6,6],[6,6]];t.tool.querySelector("path").setAttribute("d",Mc.one?"":"M"+c+"L"+h+"M"+[c[0]+u[0][0],c[1]+u[0][1]]+"L"+c+"L"+[c[0]+u[1][0],c[1]+u[1][1]]+"M"+[h[0]-u[0][0],h[1]-u[0][1]]+"L"+h+"L"+[h[0]-u[1][0],h[1]-u[1][1]]),t.tool.querySelector("i").textContent=o?"\u{1F448}":"\u{1F447}"}}if((n==="tool"||wt.tool)&&Mc){let r=Mc,s=performance.now()/1e3,a=r.one?0:.5-.5*Math.cos(s*2.1),o=r.one?5*Math.sin(s*6):0,l=r.A[0]+(r.B[0]-r.A[0])*a+(r.vert?20+o:0),c=r.A[1]+(r.B[1]-r.A[1])*a-(r.vert?0:20+o);t.tool.querySelector("i").style.transform="translate("+l.toFixed(1)+"px,"+c.toFixed(1)+"px)"}}Ft.addEventListener("start",()=>{di&&Hc("rot")});function W_(n){if(xr(n.dataset.toy),k_(Re[n.dataset.toy]),document.getElementById("toyTitle").textContent=n.dataset.name,document.body.classList.add("playing"),di=!0,Wo(),ws(),Re[n.dataset.toy].top&&(Pt.position.set(0,4.3,4.3),Ft.target.set(0,.25,0),Ft.update()),innerWidth<innerHeight*.8&&!Re[n.dataset.toy].fluid){Pt.updateMatrixWorld(!0);let e=.01,t=new U;for(let i=0;i<me*3;i+=9)e=Math.max(e,Math.abs(t.set(V[i],V[i+1],V[i+2]).project(Pt).x));Pt.position.sub(Ft.target).multiplyScalar(1/Math.min(1.2,.93/e)).add(Ft.target),Ft.update()}}for(let n of document.querySelectorAll(".card[data-toy]"))n.onclick=()=>W_(n);document.getElementById("reset").onclick=()=>{xr(Te),ws(),Gn("\u5DF2\u590D\u539F\u4E3A\u5168\u65B0\u672A\u788E\u72B6\u6001")};document.getElementById("back").onclick=()=>{Vc.active&&Vc.stop(),document.getElementById("diyDrawer").classList.remove("open");for(let n of Ke)ct.remove(n.mesh);Ke.length=0,fr.clear(),Ft.enabled=!0,di=!1,document.body.classList.remove("playing"),H_()};function Dp(){let n=document.getElementById("tempBadge"),e=document.getElementById("btnTemp"),t=document.getElementById("btnTempLabel"),i=document.getElementById("frostOverlay"),r=Math.round(ye.tempC);n&&(n.dataset.mode=ye.tempMode,n.textContent=ye.tempMode==="chilled"?`\u51B0\u8106 ${r}\xB0C`:ye.tempMode==="warm"?`\u5FAE\u6696 ${r}\xB0C`:`\u5BA4\u6E29 ${r}\xB0C`),e&&(e.classList.toggle("ice-on",ye.tempMode==="chilled"),e.classList.toggle("warm-on",ye.tempMode==="warm")),t&&(t.textContent=ye.tempMode==="chilled"?"\u51B7\u85CF\u4E2D":ye.tempMode==="warm"?"\u5DF2\u6342\u70ED":"\u51B7\u85CF"),i&&i.classList.toggle("chilled",ye.tempMode==="chilled"&&ye.tempC<10)}function Up(n,e=!0){if(ye.tempMode=n,ye.tempC=n==="chilled"?-4:n==="warm"?36:22,Ie.setTempNorm(Gc()),qc(),Dp(),e)if(n==="chilled"){Ie.chill();let t=document.getElementById("frostOverlay");t&&(t.classList.add("flash"),setTimeout(()=>t.classList.remove("flash"),750)),Gn("\u51B0\u7BB1\u51B7\u85CF -4\xB0C\uFF1A\u8721\u58F3\u66F4\u8106\u3001\u97F3\u6548\u66F4\u6E05\u4EAE\u3001\u788E\u7247\u66F4\u6613\u5D29\u98DE")}else Gn(n==="warm"?"\u624B\u6E29\u6342\u70ED 36\xB0C\uFF1A\u8721\u58F3\u53D8\u97E7\u7C98\u6CE5\uFF0C\u58F0\u97F3\u504F\u9187\u539A":"\u5DF2\u6062\u590D\u5BA4\u6E29 22\xB0C \u6807\u51C6\u8106\u5EA6")}Dp();document.getElementById("btnTemp").onclick=()=>{let n=ye.tempMode==="room"?"chilled":ye.tempMode==="chilled"?"warm":"room";Up(n,!0)};var ep=["ceramic","wood","silicone"];document.getElementById("btnTray").onclick=()=>{let n=(ep.indexOf(ye.trayKind)+1)%ep.length;Mp(ep[n],!1),Ie.wake(),Ie.shardBounce(0,1.5,ye.trayKind)};document.getElementById("btnAsmr").onclick=function(){ye.asmrOn=!ye.asmrOn,Ie.wake(),Ie.setAsmr(ye.asmrOn),this.classList.toggle("on",ye.asmrOn),Gn(ye.asmrOn?"\u8D34\u8033\u7ACB\u4F53\u58F0 ASMR \u5DF2\u5F00\u542F\uFF08\u6234\u8033\u673A\u6548\u679C\u6700\u4F73\uFF09":"\u5DF2\u5207\u6362\u6807\u51C6\u97F3\u6548")};var Cs=document.getElementById("diyDrawer");function L1(){try{localStorage.setItem("nie-diy-v1",JSON.stringify(ye.diy))}catch{}}function Np(){for(let t of Cs.querySelectorAll("[data-diy]")){let i=t.dataset.diy,r=String(ye.diy[i]);for(let s of t.querySelectorAll("button[data-val]"))s.classList.toggle("on",s.dataset.val===r)}let n=["1 \u5C42\u8584\u8106","2 \u5C42\u6807\u51C6","3 \u5C42\u539A\u58F3"][(ye.diy.waxLayers||2)-1]||"2 \u5C42\u6807\u51C6";document.getElementById("diyLayerVal").textContent=n;let e=Math.round((Number(ye.diy.waxClear)||0)*100);document.getElementById("diyClearSlider").value=e,document.getElementById("diyClearVal").textContent=e+"%"}Np();function D1(){!di||!Cs.classList.contains("open")||(innerWidth<=640?(Ft.target.set(0,-.58,0),Pt.position.set(0,2,6.9),Ft.update()):innerWidth<=1366&&(Ft.target.set(.42,.65,0),Ft.update()))}function Op(){qo(),di?Te!=="diy"&&(xr("diy"),document.getElementById("toyTitle").textContent="DIY \u5B9A\u5236\u8106\u76AE",ws()):(xr("diy"),document.getElementById("toyTitle").textContent="DIY \u5B9A\u5236\u8106\u76AE",document.body.classList.add("playing"),di=!0,Wo(),ws()),Np(),Cs.classList.add("open"),document.getElementById("btnDiy").classList.add("on"),D1()}addEventListener("resize",()=>{di&&Cs.classList.contains("open")&&D1()});function zp(){Cs.classList.remove("open"),document.getElementById("btnDiy").classList.remove("on"),di&&ws()}document.getElementById("openDiyHome").onclick=Op;document.getElementById("btnDiy").onclick=()=>{Cs.classList.contains("open")?zp():Op()};document.getElementById("diyClose").onclick=zp;for(let n of Cs.querySelectorAll("[data-diy]")){let e=n.dataset.diy;for(let t of n.querySelectorAll("button[data-val]"))t.onclick=()=>{ye.diy[e]=e==="waxLayers"?Number(t.dataset.val):t.dataset.val,L1(),Np(),qo(),xr("diy")}}document.getElementById("diyClearSlider").oninput=n=>{ye.diy.waxClear=Number(n.target.value)/100,document.getElementById("diyClearVal").textContent=n.target.value+"%",L1(),Re.diy.clear=ye.diy.waxClear,qc()};document.getElementById("diyDipBtn").onclick=()=>{qo(),xr("diy"),ye.dipAnim=1,Ie.dip(),Gn(`\u5DF2\u8638\u70ED\u8721\u9505\uFF1A${ye.diy.waxLayers} \u5C42\u8106\u76AE\u5B9A\u578B\u5B8C\u6210`)};document.getElementById("diyChillPlay").onclick=()=>{qo(),xr("diy"),Up("chilled",!0),zp()};var U1=document.getElementById("btnRec"),N1=document.getElementById("recPill"),X_=document.getElementById("recTime"),Vc=om({canvas:Un,getAudioStream:()=>Ie.getStream(),onStateChange:n=>{U1.classList.toggle("rec-on",!!n.active),N1.classList.toggle("on",!!n.active),n.elapsed&&(X_.textContent=n.elapsed),n.error&&Gn(n.error,3200),n.saving&&Gn("\u6B63\u5728\u5C01\u88C5 ASMR \u89C6\u9891..."),n.saved&&(n.saved.cancelled?Gn("\u5DF2\u53D6\u6D88\u5206\u4EAB"):n.saved.shared?Gn("\u5DF2\u547C\u51FA\u7CFB\u7EDF\u5206\u4EAB\uFF0C\u53EF\u76F4\u63A5\u4FDD\u5B58\u5230\u76F8\u518C"):Gn("\u89C6\u9891\u5DF2\u4FDD\u5B58\uFF1A"+n.saved.filename,2600))}});U1.onclick=()=>{Ie.wake(),Vc.toggle()};N1.onclick=()=>Vc.stop();var X2=Object.fromEntries(xn.map(n=>[n.id,n])),Pa=0,Po=!0;Ft.enableRotate=!0;Ft.enableZoom=!0;Ft.maxPolarAngle=1.32;var km=document.getElementById("zenIndex"),Hm=document.getElementById("zenTitle"),Vm=document.getElementById("zenTip"),Aa=document.getElementById("catalogModal"),tp=document.getElementById("catalogGrid"),O1="crispy-squishy-crushed-v1",Vo=new Set((()=>{try{return JSON.parse(localStorage.getItem(O1)||"[]")}catch{return[]}})()),ys=pm({showToast:Gn,isVibeEnabled:()=>Po,getStats:()=>({toyName:xn[Pa]&&xn[Pa].name||"\u6D41\u5FC3\u54B8\u9E2D\u86CB",collected:Vo.size,totalToys:xn.length}),onUnlocked:n=>{Jc(),n&&Da(n)}});function Gm(n){if(n){Vo.add(n);try{localStorage.setItem(O1,JSON.stringify([...Vo]))}catch{}ys.onToyCrushed(),Jc()}}function Jc(){if(!tp)return;let n=String(xn.length).padStart(2,"0"),e=document.querySelector("#catalogModal .catalog-head h3");e&&(e.textContent=`\u8106\u76AE\u624B\u4F5C\u56FE\u9274 \xB7 \u5DF2\u634F\u788E ${Vo.size}/${xn.length}`),tp.innerHTML=xn.map((t,i)=>{let r=ys.isUnlocked(t.id),s=r?Vo.has(t.id)?'<span class="c-done">\u2713 \u5DF2\u634F\u788E</span>':"":'<span class="c-lock">\u{1F512} \u9650\u5B9A\u89E3\u9501</span>';return`
    <button class="catalog-item ${i===Pa?"on":""} ${r?"":"locked"}" data-idx="${i}" type="button">
      <div class="c-num">\u2014 ${t.num} / ${n} \u2014 ${s}</div>
      <div class="c-name">${t.name}</div>
      <div class="c-desc">${t.desc}</div>
    </button>
  `}).join("");for(let t of tp.querySelectorAll(".catalog-item"))t.onclick=()=>{Ie.wake();let i=xn[Number(t.dataset.idx)];if(!ys.isUnlocked(i.id)){ys.openUnlockModal(i);return}Da(i.id),Aa?.classList.remove("open")}}function Da(n){let e=Math.max(0,xn.findIndex(r=>r.id===n));Pa=e;let t=xn[e],i=String(xn.length).padStart(2,"0");document.body.classList.add("playing"),di=!0,xr(t.id),Wo(),ws(),t.id==="tanghulu"&&Ut&&St.geometry.attributes.position&&wi.updateSesame(Ut,St.geometry.attributes.position.array,St.geometry.attributes.normal.array,hn,Ms,cn,Ae.n),km&&(km.textContent=`\u2014 ${t.num} / ${i} \u2014`),Hm&&(Hm.textContent=t.name),Vm&&(Vm.textContent="\u6309\u4F4F\u634F\u788E\u8106\u58F3 \xB7 \u62D6\u52A8\u7A7A\u767D\u684C\u9762\u53EF 3D \u65CB\u8F6C"),Jc()}Un.addEventListener("pointerdown",()=>{Ft.enabled||(wi.setSquish(!0),ys.hapticShort())});addEventListener("pointerup",()=>wi.setSquish(!1));addEventListener("pointercancel",()=>wi.setSquish(!1));document.getElementById("btnCatalog")?.addEventListener("click",()=>{Jc(),Aa?.classList.add("open")});document.getElementById("btnCatalogClose")?.addEventListener("click",()=>{Aa?.classList.remove("open")});Aa?.addEventListener("click",n=>{n.target===Aa&&Aa.classList.remove("open")});var np=document.getElementById("btnVibe");np&&(np.onclick=()=>{Po=!Po,np.classList.toggle("off",!Po),Po&&navigator.vibrate?.(15)});document.getElementById("btnZenReset")?.addEventListener("click",()=>{Ie.wake(),Da(xn[Pa].id)});document.getElementById("btnZenNext")?.addEventListener("click",()=>{Ie.wake();let n=(Pa+1)%xn.length,e=xn[n];if(!ys.isUnlocked(e.id)){ys.openUnlockModal(e);return}Da(e.id)});var ip=document.getElementById("zenMute");ip&&(ip.onclick=()=>{document.getElementById("sound")?.click(),ip.classList.toggle("muted",document.getElementById("sound")?.classList.contains("muted"))});Da("boiledegg");requestAnimationFrame(cp);window.__loaded=!0;window.__nie={selectHotToy:Da,toyProps:wi,PRO:ye,setTempMode:Up,setTray:Mp,openDiyStudio:Op,peelWaxAt:Pp,detachShard:Uc,shDet:hn,SO:ve,NSO:Dn,FIZZ:Qe,get volScale(){return _s},stain:zn,knead:or,colDir:li,camera:Pt,controls:Ft,press:Go,q:st,pos:V,vel:an,fingers:Ke,get activity(){return kn},N:me,substep:Qm,volumeAndGrad:bp,get V0(){return Rc},loadToy:xr,advance:i1,sfx:Ie,waxSt:cn,WAX:Ae,shell:St,YOLK:ke,SL:we,MCG:Ln,sp:oe,sv:Ct,slimeStep:Ep,slimeSurface:Tp,slimeMesh:Rs,bondJ:ur,get pairN(){return Fi}};})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
