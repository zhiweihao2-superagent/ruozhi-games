(()=>{var rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var ef=2;var rd=0,Kl=1,Zn=2;var Yr=100,O1=101,z1=102;var F1=200,B1=201,k1=202,H1=203,Nh=204,Oh=205,V1=206,G1=207,W1=208,X1=209,q1=210,j1=211,Y1=212,Z1=213,K1=214,J1=0,$1=1,Q1=2,eg=3,tg=4,ng=5,ig=6,rg=7;var tf=4;var nf=300,Ys=301,Zs=302,zh=303,Fh=304,Jl=306,ni=1e3,qa=1001,ja=1002,yi=1003,sg=1004;var jo=1005;var ti=1006,th=1007;var Gs=1008;var Tr=1009,rf=1010,sf=1011,Ya=1012,sd=1013,Jr=1014,Ri=1015,po=1016,ad=1017,od=1018,Ks=1020,af=35902,of=1021,lf=1022,Ci=1023,cf=1024,hf=1025,Za=1026,Js=1027,ld=1028,cd=1029,uf=1030,hd=1031;var ud=1033,bl=33776,Sl=33777,El=33778,wl=33779,Bh=35840,kh=35841,Hh=35842,Vh=35843,Gh=36196,Wh=37492,Xh=37496,qh=37808,jh=37809,Yh=37810,Zh=37811,Kh=37812,Jh=37813,$h=37814,Qh=37815,eu=37816,tu=37817,nu=37818,iu=37819,ru=37820,su=37821,Tl=36492,au=36494,ou=36495,df=36283,lu=36284,cu=36285,hu=36286;var Al=2300,uu=2301,nh=2302,qp=2400,jp=2401,Yp=2402;var Hs="",ut="srgb",sa="srgb-linear",$l="linear",mt="srgb";var As=7680;var ag=512,og=513,lg=514,cg=515,hg=516,ug=517,dg=518,pg=519,Zp=35044,tn=35048;var Kp="300 es",$s=2e3,Rl=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jp=1234567,Xs=Math.PI/180,Ka=180/Math.PI;function as(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(yn[255&i]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[255&e]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[63&t|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[255&n]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function du(i,e){return(i%e+e)%e}function Va(i,e,t){return(1-t)*i+t*e}function Vs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Ql={DEG2RAD:Xs,RAD2DEG:Ka,generateUUID:as,clamp:qt,euclideanModulo:du,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Va,damp:function(i,e,t,n){return Va(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(du(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Jp=i);let e=Jp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Xs},radToDeg:function(i){return i*Ka},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Tn,denormalize:Vs},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],v=r[0],m=r[3],y=r[6],x=r[1],g=r[4],_=r[7],A=r[2],M=r[5],w=r[8];return s[0]=a*v+o*x+l*A,s[3]=a*m+o*g+l*M,s[6]=a*y+o*_+l*w,s[1]=c*v+h*x+u*A,s[4]=c*m+h*g+u*M,s[7]=c*y+h*_+u*w,s[2]=d*v+p*x+f*A,s[5]=d*m+p*g+f*M,s[8]=d*y+p*_+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(r*c-h*n)*v,e[2]=(o*n-r*a)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new We;function pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fg(){let i=Cl("canvas");return i.style.display="block",i}var $p={};function Ha(i){i in $p||($p[i]=!0,console.warn(i))}var lt={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(i,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===mt&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hs?$l:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $i(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function qs(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Qp=[.64,.33,.3,.6,.15,.06],e0=[.2126,.7152,.0722],t0=[.3127,.329],n0=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i0=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Rs;lt.define({[sa]:{primaries:Qp,whitePoint:t0,transfer:$l,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e0,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:Qp,whitePoint:t0,transfer:mt,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e0,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}});var pu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rs===void 0&&(Rs=Cl("canvas")),Rs.width=e.width,Rs.height=e.height;let n=Rs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*$i(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*$i(t[n]/255)):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mg=0,Pl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(rh(r[a].image)):s.push(rh(r[a]))}else s=rh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gg=0,zn=class i extends Qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=as(),this.name="",this.source=new Pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case qa:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case qa:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null,zn.DEFAULT_MAPPING=nf,zn.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],y=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,_=(p+1)/2,A=(y+1)/2,M=(h+d)/4,w=(u+v)/4,T=(f+m)/4;return g>_&&g>A?g<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(g),r=M/n,s=w/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=M/r,s=T/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=w/s,r=T/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fu=class extends Qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new zn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},er=class extends fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Il=class extends zn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yi,this.minFilter=yi,this.wrapR=qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mu=class extends zn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yi,this.minFilter=yi,this.wrapR=qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==f){let m=1-o,y=l*d+c*p+h*f+u*v,x=y>=0?1:-1,g=1-y*y;if(g>Number.EPSILON){let A=Math.sqrt(g),M=Math.atan2(A,y*x);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A}let _=o*x;if(l=l*m+d*_,c=c*m+p*_,h=h*m+f*_,u=u*m+v*_,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(r0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(r0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sh.copy(this).projectOnVector(e),this.sub(sh)}reflect(e){return this.sub(sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sh=new U,r0=new Tt,Mi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(s,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),Zo.subVectors(this.max,Da),Cs.subVectors(e.a,Da),Ps.subVectors(e.b,Da),Is.subVectors(e.c,Da),vr.subVectors(Ps,Cs),yr.subVectors(Is,Ps),Hr.subVectors(Cs,Is);let t=[0,-vr.z,vr.y,0,-yr.z,yr.y,0,-Hr.z,Hr.y,vr.z,0,-vr.x,yr.z,0,-yr.x,Hr.z,0,-Hr.x,-vr.y,vr.x,0,-yr.y,yr.x,0,-Hr.y,Hr.x,0];return!!ah(t,Cs,Ps,Is,Zo)&&(t=[1,0,0,0,1,0,0,0,1],!!ah(t,Cs,Ps,Is,Zo)&&(Ko.crossVectors(vr,yr),t=[Ko.x,Ko.y,Ko.z],ah(t,Cs,Ps,Is,Zo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(gi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ji=[new U,new U,new U,new U,new U,new U,new U,new U],gi=new U,Yo=new Mi,Cs=new U,Ps=new U,Is=new U,vr=new U,yr=new U,Hr=new U,Da=new U,Zo=new U,Ko=new U,Vr=new U;function ah(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Vr.fromArray(i,s);let o=r.x*Math.abs(Vr.x)+r.y*Math.abs(Vr.y)+r.z*Math.abs(Vr.z),l=e.dot(Vr),c=t.dot(Vr),h=n.dot(Vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xg=new Mi,Ua=new U,oh=new U,dn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);let t=Ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Ua,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(oh)),this.expandByPoint(Ua.copy(e.center).sub(oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yi=new U,lh=new U,Jo=new U,_r=new U,ch=new U,$o=new U,hh=new U,tr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lh.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(lh);let s=.5*e.distanceTo(t),a=-this.direction.dot(Jo),o=_r.dot(this.direction),l=-_r.dot(Jo),c=_r.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lh).addScaledVector(Jo,d),p}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),r=Yi.dot(Yi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,r,s){ch.subVectors(t,e),$o.subVectors(n,e),hh.crossVectors(ch,$o);let a,o=this.direction.dot(hh);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}_r.subVectors(this.origin,e);let l=a*this.direction.dot($o.crossVectors(_r,$o));if(l<0)return null;let c=a*this.direction.dot(ch.cross(_r));if(c<0||l+c>o)return null;let h=-a*_r.dot(hh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,p,f,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,v,m)}set(e,t,n,r,s,a,o,l,c,h,u,d,p,f,v,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=u,y[14]=d,y[3]=p,y[7]=f,y[11]=v,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d+v*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vg,e,yg)}lookAt(e,t,n){let r=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Mr.crossVectors(n,qn),Mr.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Mr.crossVectors(n,qn)),Mr.normalize(),Qo.crossVectors(qn,Mr),r[0]=Mr.x,r[4]=Qo.x,r[8]=qn.x,r[1]=Mr.y,r[5]=Qo.y,r[9]=qn.y,r[2]=Mr.z,r[6]=Qo.z,r[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],v=n[6],m=n[10],y=n[14],x=n[3],g=n[7],_=n[11],A=n[15],M=r[0],w=r[4],T=r[8],b=r[12],C=r[1],P=r[5],I=r[9],O=r[13],z=r[2],V=r[6],j=r[10],K=r[14],Y=r[3],he=r[7],ue=r[11],q=r[15];return s[0]=a*M+o*C+l*z+c*Y,s[4]=a*w+o*P+l*V+c*he,s[8]=a*T+o*I+l*j+c*ue,s[12]=a*b+o*O+l*K+c*q,s[1]=h*M+u*C+d*z+p*Y,s[5]=h*w+u*P+d*V+p*he,s[9]=h*T+u*I+d*j+p*ue,s[13]=h*b+u*O+d*K+p*q,s[2]=f*M+v*C+m*z+y*Y,s[6]=f*w+v*P+m*V+y*he,s[10]=f*T+v*I+m*j+y*ue,s[14]=f*b+v*O+m*K+y*q,s[3]=x*M+g*C+_*z+A*Y,s[7]=x*w+g*P+_*V+A*he,s[11]=x*T+g*I+_*j+A*ue,s[15]=x*b+g*O+_*K+A*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],y=e[15],x=u*m*c-v*d*c+v*l*p-o*m*p-u*l*y+o*d*y,g=f*d*c-h*m*c-f*l*p+a*m*p+h*l*y-a*d*y,_=h*v*c-f*u*c+f*o*p-a*v*p-h*o*y+a*u*y,A=f*u*l-h*v*l-f*o*d+a*v*d+h*o*m-a*u*m,M=t*x+n*g+r*_+s*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=x*w,e[1]=(v*d*s-u*m*s-v*r*p+n*m*p+u*r*y-n*d*y)*w,e[2]=(o*m*s-v*l*s+v*r*c-n*m*c-o*r*y+n*l*y)*w,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*p-n*l*p)*w,e[4]=g*w,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*y+t*d*y)*w,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*y-t*l*y)*w,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*w,e[8]=_*w,e[9]=(f*u*s-h*v*s-f*n*p+t*v*p+h*n*y-t*u*y)*w,e[10]=(a*v*s-f*o*s+f*n*c-t*v*c-a*n*y+t*o*y)*w,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*w,e[12]=A*w,e[13]=(h*v*r-f*u*r+f*n*d-t*v*d-h*n*m+t*u*m)*w,e[14]=(f*o*r-a*v*r-f*n*l+t*v*l+a*n*m-t*o*m)*w,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,v=a*h,m=a*u,y=o*u,x=l*c,g=l*h,_=l*u,A=n.x,M=n.y,w=n.z;return r[0]=(1-(v+y))*A,r[1]=(p+_)*A,r[2]=(f-g)*A,r[3]=0,r[4]=(p-_)*M,r[5]=(1-(d+y))*M,r[6]=(m+x)*M,r[7]=0,r[8]=(f+g)*w,r[9]=(m-x)*w,r[10]=(1-(d+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ls.set(r[0],r[1],r[2]).length(),a=Ls.set(r[4],r[5],r[6]).length(),o=Ls.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],xi.copy(this);let l=1/s,c=1/a,h=1/o;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=c,xi.elements[5]*=c,xi.elements[6]*=c,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,t.setFromRotationMatrix(xi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,f;if(o===$s)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Rl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,p=(n+r)*h,f,v;if(o===$s)f=(a+s)*u,v=-2*u;else{if(o!==Rl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new U,xi=new ze,vg=new U(0,0,0),yg=new U(1,1,1),Mr=new U,Qo=new U,qn=new U,s0=new ze,a0=new Tt,Pi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return s0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(s0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return a0.setFromEuler(this),this.setFromQuaternion(a0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},_g=0,o0=new U,Ds=new Tt,Zi=new ze,el=new U,Na=new U,Mg=new U,bg=new Tt,l0=new U(1,0,0),c0=new U(0,1,0),h0=new U(0,0,1),u0={type:"added"},Sg={type:"removed"},Us={type:"childadded",child:null},uh={type:"childremoved",child:null},$t=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Pi,n=new Tt,r=new U(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new We}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(l0,e)}rotateY(e){return this.rotateOnAxis(c0,e)}rotateZ(e){return this.rotateOnAxis(h0,e)}translateOnAxis(e,t){return o0.copy(e).applyQuaternion(this.quaternion),this.position.add(o0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(l0,e)}translateY(e){return this.translateOnAxis(c0,e)}translateZ(e){return this.translateOnAxis(h0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?el.copy(e):el.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Na,el,this.up):Zi.lookAt(el,Na,this.up),this.quaternion.setFromRotationMatrix(Zi),r&&(Zi.extractRotation(r.matrixWorld),Ds.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(u0),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg),uh.child=e,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(u0),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,Mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};$t.DEFAULT_UP=new U(0,1,0),$t.DEFAULT_MATRIX_AUTO_UPDATE=!0,$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new U,Ki=new U,dh=new U,Ji=new U,Ns=new U,Os=new U,d0=new U,ph=new U,fh=new U,mh=new U,gh=new gt,xh=new gt,vh=new gt,Er=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){vi.subVectors(r,t),Ki.subVectors(n,t),dh.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(Ki),l=vi.dot(dh),c=Ki.dot(Ki),h=Ki.dot(dh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ji)!==null&&Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return gh.setScalar(0),xh.setScalar(0),vh.setScalar(0),gh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,n),vh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gh,s.x),a.addScaledVector(xh,s.y),a.addScaledVector(vh,s.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),Ki.subVectors(e,t),vi.cross(Ki).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),.5*vi.cross(Ki).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ns.subVectors(r,n),Os.subVectors(s,n),ph.subVectors(e,n);let l=Ns.dot(ph),c=Os.dot(ph);if(l<=0&&c<=0)return t.copy(n);fh.subVectors(e,r);let h=Ns.dot(fh),u=Os.dot(fh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ns,a);mh.subVectors(e,s);let p=Ns.dot(mh),f=Os.dot(mh);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Os,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return d0.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(d0,o);let y=1/(m+v+d);return a=v*y,o=d*y,t.copy(n).addScaledVector(Ns,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},tl={h:0,s:0,l:0};function yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=du(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=yh(a,s,e+1/3),this.g=yh(a,s,e),this.b=yh(a,s,e-1/3)}return lt.toWorkingColorSpace(this,r),this}setStyle(e,t=ut){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return lt.fromWorkingColorSpace(_n.copy(this),e),65536*Math.round(qt(255*_n.r,0,255))+256*Math.round(qt(255*_n.g,0,255))+Math.round(qt(255*_n.b,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,s=_n.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ut){lt.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(tl);let n=Va(br.h,tl.h,t),r=Va(br.s,tl.s,t),s=Va(br.l,tl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Me;Me.NAMES=ff;var Eg=0,$r=class extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=as(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Oh,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nh&&(n.blendSrc=this.blendSrc),this.blendDst!==Oh&&(n.blendDst=this.blendDst),this.blendEquation!==Yr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ii=class extends $r{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},k_=wg();function wg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Xt=new U,nl=new ce,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zp,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array),s=Tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zp&&(e.usage=this.usage),e}};var Ll=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dl=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tg=0,ei=new ze,_h=new $t,zs=new U,jn=new Mi,Oa=new Mi,un=new U,dt=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?Dl:Ll)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new U,1/0);if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(jn.min,Oa.min),jn.expandByPoint(un),un.addVectors(jn.max,Oa.max),jn.expandByPoint(un)):(jn.expandByPoint(Oa.min),jn.expandByPoint(Oa.max))}jn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)un.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(un));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),un.add(zs)),r=Math.max(r,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new U,l[T]=new U;let c=new U,h=new U,u=new U,d=new ce,p=new ce,f=new ce,v=new U,m=new U;function y(T,b,C){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,C),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,b),f.fromBufferAttribute(s,C),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let P=1/(p.x*f.y-f.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(P),o[T].add(v),o[b].add(v),o[C].add(v),l[T].add(m),l[b].add(m),l[C].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,b=x.length;T<b;++T){let C=x[T],P=C.start;for(let I=P,O=P+C.count;I<O;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let g=new U,_=new U,A=new U,M=new U;function w(T){A.fromBufferAttribute(r,T),M.copy(A);let b=o[T];g.copy(b),g.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(M,b);let C=_.dot(l[T])<0?-1:1;a.setXYZW(T,g.x,g.y,g.z,C)}for(let T=0,b=x.length;T<b;++T){let C=x[T],P=C.start;for(let I=P,O=P+C.count;I<O;I+=3)w(e.getX(I+0)),w(e.getX(I+1)),w(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let y=0;y<h;y++)d[f++]=c[p++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},p0=new ze,Gr=new tr,il=new dn,f0=new U,rl=new U,sl=new U,al=new U,Mh=new U,ol=new U,m0=new U,ll=new U,Oe=class extends $t{constructor(e=new dt,t=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ol.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Mh.fromBufferAttribute(u,e),a?ol.addScaledVector(Mh,h):ol.addScaledVector(Mh.sub(t),h))}t.add(ol)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),Gr.copy(e.ray).recast(e.near),il.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(il,f0)===null||Gr.origin.distanceToSquared(f0)>(e.far-e.near)**2))return;p0.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(p0),n.boundingBox!==null&&Gr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Gr)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],y=a[m.materialIndex];for(let x=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<g;x+=3)r=cl(this,y,e,n,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)r=cl(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],y=a[m.materialIndex];for(let x=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<g;x+=3)r=cl(this,y,e,n,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)r=cl(this,a,e,n,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function cl(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,rl),i.getVertexPosition(l,sl),i.getVertexPosition(c,al);let h=(function(u,d,p,f,v,m,y,x){let g;if(g=d.side===1?f.intersectTriangle(y,m,v,!0,x):f.intersectTriangle(v,m,y,d.side===0,x),g===null)return null;ll.copy(x),ll.applyMatrix4(u.matrixWorld);let _=p.ray.origin.distanceTo(ll);return _<p.near||_>p.far?null:{distance:_,point:ll.clone(),object:u}})(i,e,t,n,rl,sl,al,m0);if(h){let u=new U;Er.getBarycoord(m0,rl,sl,al,u),r&&(h.uv=Er.getInterpolatedAttribute(r,o,l,c,u,new ce)),s&&(h.uv1=Er.getInterpolatedAttribute(s,o,l,c,u,new ce)),a&&(h.normal=Er.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Er.getNormal(rl,sl,al,d.normal),h.face=d,h.barycoord=u}return h}var Ii=class i extends dt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(v,m,y,x,g,_,A,M,w,T,b){let C=_/w,P=A/T,I=_/2,O=A/2,z=M/2,V=w+1,j=T+1,K=0,Y=0,he=new U;for(let ue=0;ue<j;ue++){let q=ue*P-O;for(let J=0;J<V;J++){let oe=J*C-I;he[v]=oe*x,he[m]=q*g,he[y]=z,c.push(he.x,he.y,he.z),he[v]=0,he[m]=0,he[y]=M>0?1:-1,h.push(he.x,he.y,he.z),u.push(J/w),u.push(1-ue/T),K+=1}}for(let ue=0;ue<T;ue++)for(let q=0;q<w;q++){let J=d+q+V*ue,oe=d+q+V*(ue+1),ee=d+(q+1)+V*(ue+1),H=d+(q+1)+V*ue;l.push(J,oe,H),l.push(oe,ee,H),Y+=6}o.addGroup(p,Y,b),p+=Y,d+=K}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Qs(i[t]);for(let r in n)e[r]=n[r]}return e}function mf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Ag={clone:Qs,merge:An},Li=class extends $r{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$a=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=$s}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sr=new U,g0=new ce,x0=new ce,Rn=class extends $a{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ka*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Xs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ka*Math.atan(Math.tan(.5*Xs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,g0,x0),t.subVectors(x0,g0)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Xs*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fs=-90,gu=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rn(Fs,1,e,t);r.layers=this.layers,this.add(r);let s=new Rn(Fs,1,e,t);s.layers=this.layers,this.add(s);let a=new Rn(Fs,1,e,t);a.layers=this.layers,this.add(a);let o=new Rn(Fs,1,e,t);o.layers=this.layers,this.add(o);let l=new Rn(Fs,1,e,t);l.layers=this.layers,this.add(l);let c=new Rn(Fs,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===$s)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Rl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ul=class extends zn{constructor(e,t,n,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ys,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xu=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ul(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ti}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Oe(r,s),o=t.minFilter;return t.minFilter===Gs&&(t.minFilter=ti),new gu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},bh=new U,Rg=new U,Cg=new We,Cn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bh.subVectors(n,t).cross(Rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cg.getNormalMatrix(e),r=this.coplanarPoint(bh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wr=new dn,hl=new U,ea=class{constructor(e=new Cn,t=new Cn,n=new Cn,r=new Cn,s=new Cn,a=new Cn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],v=r[10],m=r[11],y=r[12],x=r[13],g=r[14],_=r[15];if(n[0].setComponents(l-s,d-c,m-p,_-y).normalize(),n[1].setComponents(l+s,d+c,m+p,_+y).normalize(),n[2].setComponents(l+a,d+h,m+f,_+x).normalize(),n[3].setComponents(l-a,d-h,m-f,_-x).normalize(),n[4].setComponents(l-o,d-u,m-v,_-g).normalize(),t===$s)n[5].setComponents(l+o,d+u,m+v,_+g).normalize();else{if(t!==Rl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,v,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hl.x=r.normal.x>0?e.max.x:e.min.x,hl.y=r.normal.y>0?e.max.y:e.min.y,hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Pg(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var ri=class i extends dt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let y=0;y<h;y++){let x=y*d-a;for(let g=0;g<c;g++){let _=g*u-s;f.push(_,-x,0),v.push(0,0,1),m.push(g/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let x=0;x<o;x++){let g=x+c*y,_=x+c*(y+1),A=x+1+c*(y+1),M=x+1+c*y;p.push(g,_,M),p.push(_,A,M)}this.setIndex(p),this.setAttribute("position",new Fe(f,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ge={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ai={basic:{uniforms:An([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:An([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Me(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:An([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:An([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:An([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Me(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:An([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:An([ge.points,ge.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:An([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:An([ge.common,ge.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:An([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:An([ge.sprite,ge.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:An([ge.common,ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:An([ge.lights,ge.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ai.physical={uniforms:An([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var ul={r:0,b:0,g:0},Xr=new Pi,Ig=new ze;function Lg(i,e,t,n,r,s,a){let o=new Me(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let y=m.isScene===!0?m.background:null;return y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y}function v(m,y){m.getRGB(ul,mf(i)),n.buffers.color.setClear(ul.r,ul.g,ul.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),h=y,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let y=!1,x=f(m);x===null?v(o,h):x&&x.isColor&&(v(x,1),y=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(m,y){let x=f(y);x&&(x.isCubeTexture||x.mapping===Jl)?(c===void 0&&(c=new Oe(new Ii(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Qs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,_,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Xr.copy(y.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(Xr)),c.material.toneMapped=lt.getTransfer(x.colorSpace)!==mt,u===x&&d===x.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Oe(new ri(2,2),new Li({name:"BackgroundMaterial",uniforms:Qs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Dg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(y){return i.bindVertexArray(y)}function l(y){return i.deleteVertexArray(y)}function c(y){let x=[],g=[],_=[];for(let A=0;A<t;A++)x[A]=0,g[A]=0,_[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:g,attributeDivisors:_,object:y,attributes:{},index:null}}function h(){let y=s.newAttributes;for(let x=0,g=y.length;x<g;x++)y[x]=0}function u(y){d(y,0)}function d(y,x){let g=s.newAttributes,_=s.enabledAttributes,A=s.attributeDivisors;g[y]=1,_[y]===0&&(i.enableVertexAttribArray(y),_[y]=1),A[y]!==x&&(i.vertexAttribDivisor(y,x),A[y]=x)}function p(){let y=s.newAttributes,x=s.enabledAttributes;for(let g=0,_=x.length;g<_;g++)x[g]!==y[g]&&(i.disableVertexAttribArray(g),x[g]=0)}function f(y,x,g,_,A,M,w){w===!0?i.vertexAttribIPointer(y,x,g,A,M):i.vertexAttribPointer(y,x,g,_,A,M)}function v(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(y,x,g,_,A){let M=!1,w=(function(T,b,C){let P=C.wireframe===!0,I=n[T.id];I===void 0&&(I={},n[T.id]=I);let O=I[b.id];O===void 0&&(O={},I[b.id]=O);let z=O[P];return z===void 0&&(z=c(i.createVertexArray()),O[P]=z),z})(_,g,x);s!==w&&(s=w,o(s.object)),M=(function(T,b,C,P){let I=s.attributes,O=b.attributes,z=0,V=C.getAttributes();for(let j in V)if(V[j].location>=0){let K=I[j],Y=O[j];if(Y===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),K===void 0||K.attribute!==Y||Y&&K.data!==Y.data)return!0;z++}return s.attributesNum!==z||s.index!==P})(y,_,g,A),M&&(function(T,b,C,P){let I={},O=b.attributes,z=0,V=C.getAttributes();for(let j in V)if(V[j].location>=0){let K=O[j];K===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(K=T.instanceColor));let Y={};Y.attribute=K,K&&K.data&&(Y.data=K.data),I[j]=Y,z++}s.attributes=I,s.attributesNum=z,s.index=P})(y,_,g,A),A!==null&&e.update(A,i.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(T,b,C,P){h();let I=P.attributes,O=C.getAttributes(),z=b.defaultAttributeValues;for(let V in O){let j=O[V];if(j.location>=0){let K=I[V];if(K===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(K=T.instanceColor)),K!==void 0){let Y=K.normalized,he=K.itemSize,ue=e.get(K);if(ue===void 0)continue;let q=ue.buffer,J=ue.type,oe=ue.bytesPerElement,ee=J===i.INT||J===i.UNSIGNED_INT||K.gpuType===sd;if(K.isInterleavedBufferAttribute){let H=K.data,S=H.stride,E=K.offset;if(H.isInstancedInterleavedBuffer){for(let D=0;D<j.locationSize;D++)d(j.location+D,H.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let D=0;D<j.locationSize;D++)u(j.location+D);i.bindBuffer(i.ARRAY_BUFFER,q);for(let D=0;D<j.locationSize;D++)f(j.location+D,he/j.locationSize,J,Y,S*oe,(E+he/j.locationSize*D)*oe,ee)}else{if(K.isInstancedBufferAttribute){for(let H=0;H<j.locationSize;H++)d(j.location+H,K.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let H=0;H<j.locationSize;H++)u(j.location+H);i.bindBuffer(i.ARRAY_BUFFER,q);for(let H=0;H<j.locationSize;H++)f(j.location+H,he/j.locationSize,J,Y,he*oe,he/j.locationSize*H*oe,ee)}}else if(z!==void 0){let Y=z[V];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(j.location,Y);break;case 3:i.vertexAttrib3fv(j.location,Y);break;case 4:i.vertexAttrib4fv(j.location,Y);break;default:i.vertexAttrib1fv(j.location,Y)}}}}p()})(y,x,g,_),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let y in n){let x=n[y];for(let g in x){let _=x[g];for(let A in _)l(_[A].object),delete _[A];delete x[g]}delete n[y]}},releaseStatesOfGeometry:function(y){if(n[y.id]===void 0)return;let x=n[y.id];for(let g in x){let _=x[g];for(let A in _)l(_[A].object),delete _[A];delete x[g]}delete n[y.id]},releaseStatesOfProgram:function(y){for(let x in n){let g=n[x];if(g[y.id]===void 0)continue;let _=g[y.id];for(let A in _)l(_[A].object),delete _[A];delete g[y.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Ug(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function Ng(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===Ci||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Tr&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Ri&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Og(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Cn,o=new We,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=d+4*f,y=u.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,g=d;x!==f;++x,g+=4)a.copy(h[x]).applyMatrix4(y,o),a.normal.toArray(v,g),v[g+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let y=s?0:n,x=4*y,g=m.clippingState||null;l.value=g,g=c(p,u,x,d);for(let _=0;_!==x;++_)g[_]=t[_];m.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=y}}}function zg(i){let e=new WeakMap;function t(r,s){return s===zh?r.mapping=Ys:s===Fh&&(r.mapping=Zs),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===zh||s===Fh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new xu(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Nl=class extends $a{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},v0=[.125,.215,.35,.446,.526,.582],za=20,Sh=new Nl,y0=new Me,Eh=null,wh=0,Th=0,Ah=!1,jr=(1+Math.sqrt(5))/2,Bs=1/jr,_0=[new U(-jr,Bs,0),new U(jr,Bs,0),new U(-Bs,0,jr),new U(Bs,0,jr),new U(0,jr,-Bs),new U(0,jr,Bs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ta=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Eh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eh,wh,Th),this._renderer.xr.enabled=Ah,e.scissorTest=!1,dl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:po,format:Ci,colorSpace:sa,depthBuffer:!1},r=M0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=M0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+v0.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=v0[d-a+4-1]:d===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,y=1+v,x=[m,m,y,m,y,y,m,m,y,y,m,y],g=6,_=6,A=3,M=2,w=1,T=new Float32Array(A*_*g),b=new Float32Array(M*_*g),C=new Float32Array(w*_*g);for(let I=0;I<g;I++){let O=I%3*2/3-1,z=I>2?0:-1,V=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];T.set(V,A*_*I),b.set(x,M*_*I);let j=[I,I,I,I,I,I];C.set(j,w*_*I)}let P=new dt;P.setAttribute("position",new rt(T,A)),P.setAttribute("uv",new rt(b,M)),P.setAttribute("faceIndex",new rt(C,w)),o.push(P),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(za),h=new U(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:za,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:dd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Oe(this._lodPlanes[0],e);this._renderer.compile(t,Sh)}_sceneToCubeUV(e,t,n,r){let s=new Rn(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(y0),l.toneMapping=0,l.autoClear=!1;let u=new ii({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Oe(new Ii,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(y0),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let y=this._cubeSize;dl(r,m*y,v>2?y:0,y,y),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ys||e.mapping===Zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=b0());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Oe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;dl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Sh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=_0[(r-s-1)%_0.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Oe(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,v=isFinite(s)?1+Math.floor(3*f):za;v>za&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],y=0;for(let _=0;_<za;++_){let A=_/f,M=Math.exp(-A*A/2);m.push(M),_===0?y+=M:_<v&&(y+=2*M)}for(let _=0;_<m.length;_++)m[_]=m[_]/y;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let g=this._sizeLods[r];dl(t,3*g*(r>x-4?r-x+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,Sh)}};function M0(i,e,t){let n=new er(i,e,t);return n.texture.mapping=Jl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function b0(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function S0(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function Fg(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===zh||s===Fh,o=s===Ys||s===Zs;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new ta(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new ta(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ha("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function kg(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,y=v.length;m<y;m+=3){let x=v[m+0],g=v[m+1],_=v[m+2];c.push(x,g,g,_,_,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,y=v.length/3-1;m<y;m+=3){let x=m+0,g=m+1,_=m+2;c.push(x,g,g,_,_,x)}}}let p=new(pf(c)?Dl:Ll)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Hg(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function Vg(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Gg(i,e,t){let n=new WeakMap,r=new gt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let T=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let g=a.attributes.position.count*x,_=1;g>e.maxTextureSize&&(_=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let A=new Float32Array(g*_*4*h),M=new Il(A,g,_,h);M.type=Ri,M.needsUpdate=!0;let w=4*x;for(let b=0;b<h;b++){let C=v[b],P=m[b],I=y[b],O=g*_*4*b;for(let z=0;z<C.count;z++){let V=z*w;d===!0&&(r.fromBufferAttribute(C,z),A[O+V+0]=r.x,A[O+V+1]=r.y,A[O+V+2]=r.z,A[O+V+3]=0),p===!0&&(r.fromBufferAttribute(P,z),A[O+V+4]=r.x,A[O+V+5]=r.y,A[O+V+6]=r.z,A[O+V+7]=0),f===!0&&(r.fromBufferAttribute(I,z),A[O+V+8]=r.x,A[O+V+9]=r.y,A[O+V+10]=r.z,A[O+V+11]=I.itemSize===4?r.w:1)}}u={count:h,texture:M,size:new ce(g,_)},n.set(a,u),a.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function Wg(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Ol=class extends zn{constructor(e,t,n,r,s,a,o,l,c,h=1026){if(h!==Za&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Za&&(n=Jr),n===void 0&&h===Js&&(n=Ks),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:yi,this.minFilter=l!==void 0?l:yi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xf=new zn,E0=new Ol(1,1),vf=new Il,yf=new mu,_f=new Ul,w0=[],T0=[],A0=new Float32Array(16),R0=new Float32Array(9),C0=new Float32Array(4);function aa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=w0[r];if(s===void 0&&(s=new Float32Array(r),w0[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=T0[e];t===void 0&&(t=new Int32Array(e),T0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;C0.set(n),i.uniformMatrix2fv(this.addr,!1,C0),en(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;R0.set(n),i.uniformMatrix3fv(this.addr,!1,R0),en(t,n)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;A0.set(n),i.uniformMatrix4fv(this.addr,!1,A0),en(t,n)}}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function ax(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(E0.compareFunction=515,s=E0):s=xf,t.setTexture2D(e||s,r)}function ox(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||yf,r)}function lx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||_f,r)}function cx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||vf,r)}function hx(i,e){i.uniform1fv(this.addr,e)}function ux(i,e){let t=aa(e,this.size,2);i.uniform2fv(this.addr,t)}function dx(i,e){let t=aa(e,this.size,3);i.uniform3fv(this.addr,t)}function px(i,e){let t=aa(e,this.size,4);i.uniform4fv(this.addr,t)}function fx(i,e){let t=aa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mx(i,e){let t=aa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gx(i,e){let t=aa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xx(i,e){i.uniform1iv(this.addr,e)}function vx(i,e){i.uniform2iv(this.addr,e)}function yx(i,e){i.uniform3iv(this.addr,e)}function _x(i,e){i.uniform4iv(this.addr,e)}function Mx(i,e){i.uniform1uiv(this.addr,e)}function bx(i,e){i.uniform2uiv(this.addr,e)}function Sx(i,e){i.uniform3uiv(this.addr,e)}function Ex(i,e){i.uniform4uiv(this.addr,e)}function wx(i,e,t){let n=this.cache,r=e.length,s=ec(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||xf,s[a])}function Tx(i,e,t){let n=this.cache,r=e.length,s=ec(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||yf,s[a])}function Ax(i,e,t){let n=this.cache,r=e.length,s=ec(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||_f,s[a])}function Rx(i,e,t){let n=this.cache,r=e.length,s=ec(t,r);Qt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||vf,s[a])}var vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Xg;case 35664:return qg;case 35665:return jg;case 35666:return Yg;case 35674:return Zg;case 35675:return Kg;case 35676:return Jg;case 5124:case 35670:return $g;case 35667:case 35671:return Qg;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return rx;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}})(t.type)}},yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return hx;case 35664:return ux;case 35665:return dx;case 35666:return px;case 35674:return fx;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return yx;case 35669:case 35673:return _x;case 5125:return Mx;case 36294:return bx;case 36295:return Sx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}})(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function P0(i,e){i.seq.push(e),i.map[e.id]=e}function Cx(i,e,t){let n=i.name,r=n.length;for(Rh.lastIndex=0;;){let s=Rh.exec(n),a=Rh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){P0(t,c===void 0?new vu(o,i,e):new yu(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new _u(o),P0(t,h)),t=h}}}var js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);Cx(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function I0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Px=0,L0=new We;function D0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function Ix(i,e){let t=(function(n){lt._getMatrix(L0,lt.workingColorSpace,n);let r=`mat3( ${L0.elements.map((s=>s.toFixed(4)))} )`;switch(lt.getTransfer(n)){case $l:return[r,"LinearTransferOETF"];case mt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lx(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new U;function Dx(){return lt.getLuminanceCoefficients(pl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${pl.x.toFixed(4)}, ${pl.y.toFixed(4)}, ${pl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fa(i){return i!==""}function U0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function N0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(Ux,Ox)}var Nx=new Map;function Ox(i,e){let t=qe[e];if(t===void 0){let n=Nx.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Mu(t)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(i){return i.replace(zx,Fx)}function Fx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function z0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Bx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(P){let I="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===1?I="SHADOWMAP_TYPE_PCF":P.shadowMapType===2?I="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===3&&(I="SHADOWMAP_TYPE_VSM"),I})(t),c=(function(P){let I="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case Ys:case Zs:I="ENVMAP_TYPE_CUBE";break;case Jl:I="ENVMAP_TYPE_CUBE_UV"}return I})(t),h=(function(P){let I="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===Zs&&(I="ENVMAP_MODE_REFRACTION"),I})(t),u=(function(P){let I="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case 0:I="ENVMAP_BLENDING_MULTIPLY";break;case 1:I="ENVMAP_BLENDING_MIX";break;case 2:I="ENVMAP_BLENDING_ADD"}return I})(t),d=(function(P){let I=P.envMapCubeUVHeight;if(I===null)return null;let O=Math.log2(I)-2,z=1/I;return{texelWidth:1/(3*Math.max(Math.pow(2,O),112)),texelHeight:z,maxMip:O}})(t),p=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",P.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)})(t),f=(function(P){let I=[];for(let O in P){let z=P[O];z!==!1&&I.push("#define "+O+" "+z)}return I.join(`
`)})(s),v=r.createProgram(),m,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fa).join(`
`),m.length>0&&(m+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fa).join(`
`),y.length>0&&(y+=`
`)):(m=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),y=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?qe.tonemapping_pars_fragment:"",t.toneMapping!==0?Lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),a=Mu(a),a=U0(a,t),a=N0(a,t),o=Mu(o),o=U0(o,t),o=N0(o,t),a=O0(a),o=O0(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",t.glslVersion===Kp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let g=x+m+a,_=x+y+o,A=I0(r,r.VERTEX_SHADER,g),M=I0(r,r.FRAGMENT_SHADER,_);function w(P){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(v).trim(),O=r.getShaderInfoLog(A).trim(),z=r.getShaderInfoLog(M).trim(),V=!0,j=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,A,M);else{let K=D0(r,A,"vertex"),Y=D0(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+K+`
`+Y)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):O!==""&&z!==""||(j=!1);j&&(P.diagnostics={runnable:V,programLog:I,vertexShader:{log:O,prefix:m},fragmentShader:{log:z,prefix:y}})}r.deleteShader(A),r.deleteShader(M),T=new js(r,v),b=(function(I,O){let z={},V=I.getProgramParameter(O,I.ACTIVE_ATTRIBUTES);for(let j=0;j<V;j++){let K=I.getActiveAttrib(O,j),Y=K.name,he=1;K.type===I.FLOAT_MAT2&&(he=2),K.type===I.FLOAT_MAT3&&(he=3),K.type===I.FLOAT_MAT4&&(he=4),z[Y]={type:K.type,location:I.getAttribLocation(O,Y),locationSize:he}}return z})(r,v)}let T,b;r.attachShader(v,A),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return T===void 0&&w(this),T},this.getAttributes=function(){return b===void 0&&w(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(v,37297)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=M,this}var kx=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Hx(i,e,t,n,r,s,a){let o=new Ja,l=new bu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,y,x,g,_){let A=g.fog,M=_.geometry,w=m.isMeshStandardMaterial?g.environment:null,T=(m.isMeshStandardMaterial?t:e).get(m.envMap||w),b=T&&T.mapping===Jl?T.image.height:null,C=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let P=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,I=P!==void 0?P.length:0,O,z,V,j,K=0;if(M.morphAttributes.position!==void 0&&(K=1),M.morphAttributes.normal!==void 0&&(K=2),M.morphAttributes.color!==void 0&&(K=3),C){let On=Ai[C];O=On.vertexShader,z=On.fragmentShader}else O=m.vertexShader,z=m.fragmentShader,l.update(m),V=l.getVertexShaderID(m),j=l.getFragmentShaderID(m);let Y=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ue=_.isInstancedMesh===!0,q=_.isBatchedMesh===!0,J=!!m.map,oe=!!m.matcap,ee=!!T,H=!!m.aoMap,S=!!m.lightMap,E=!!m.bumpMap,D=!!m.normalMap,N=!!m.displacementMap,L=!!m.emissiveMap,B=!!m.metalnessMap,R=!!m.roughnessMap,k=m.anisotropy>0,W=m.clearcoat>0,$=m.dispersion>0,X=m.iridescence>0,re=m.sheen>0,ne=m.transmission>0,se=k&&!!m.anisotropyMap,me=W&&!!m.clearcoatMap,fe=W&&!!m.clearcoatNormalMap,xe=W&&!!m.clearcoatRoughnessMap,Pe=X&&!!m.iridescenceMap,Ve=X&&!!m.iridescenceThicknessMap,ke=re&&!!m.sheenColorMap,we=re&&!!m.sheenRoughnessMap,et=!!m.specularMap,ot=!!m.specularColorMap,$e=!!m.specularIntensityMap,_e=ne&&!!m.transmissionMap,De=ne&&!!m.thicknessMap,Ye=!!m.gradientMap,cn=!!m.alphaMap,En=m.alphaTest>0,mn=!!m.alphaHash,Zt=!!m.extensions,hn=0;m.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(hn=i.toneMapping));let Z={shaderID:C,shaderType:m.type,shaderName:m.name,vertexShader:O,fragmentShader:z,defines:m.defines,customVertexShaderID:V,customFragmentShaderID:j,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:q,batchingColor:q&&_._colorsTexture!==null,instancing:ue,instancingColor:ue&&_.instanceColor!==null,instancingMorph:ue&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:sa,alphaToCoverage:!!m.alphaToCoverage,map:J,matcap:oe,envMap:ee,envMapMode:ee&&T.mapping,envMapCubeUVHeight:b,aoMap:H,lightMap:S,bumpMap:E,normalMap:D,displacementMap:d&&N,emissiveMap:L,normalMapObjectSpace:D&&m.normalMapType===1,normalMapTangentSpace:D&&m.normalMapType===0,metalnessMap:B,roughnessMap:R,anisotropy:k,anisotropyMap:se,clearcoat:W,clearcoatMap:me,clearcoatNormalMap:fe,clearcoatRoughnessMap:xe,dispersion:$,iridescence:X,iridescenceMap:Pe,iridescenceThicknessMap:Ve,sheen:re,sheenColorMap:ke,sheenRoughnessMap:we,specularMap:et,specularColorMap:ot,specularIntensityMap:$e,transmission:ne,transmissionMap:_e,thicknessMap:De,gradientMap:Ye,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:cn,alphaTest:En,alphaHash:mn,combine:m.combine,mapUv:J&&v(m.map.channel),aoMapUv:H&&v(m.aoMap.channel),lightMapUv:S&&v(m.lightMap.channel),bumpMapUv:E&&v(m.bumpMap.channel),normalMapUv:D&&v(m.normalMap.channel),displacementMapUv:N&&v(m.displacementMap.channel),emissiveMapUv:L&&v(m.emissiveMap.channel),metalnessMapUv:B&&v(m.metalnessMap.channel),roughnessMapUv:R&&v(m.roughnessMap.channel),anisotropyMapUv:se&&v(m.anisotropyMap.channel),clearcoatMapUv:me&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(m.sheenRoughnessMap.channel),specularMapUv:et&&v(m.specularMap.channel),specularColorMapUv:ot&&v(m.specularColorMap.channel),specularIntensityMapUv:$e&&v(m.specularIntensityMap.channel),transmissionMapUv:_e&&v(m.transmissionMap.channel),thicknessMapUv:De&&v(m.thicknessMap.channel),alphaMapUv:cn&&v(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(D||k),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!M.attributes.uv&&(J||cn),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:he,skinning:_.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:hn,decodeVideoTexture:J&&m.map.isVideoTexture===!0&&lt.getTransfer(m.map.colorSpace)===mt,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&lt.getTransfer(m.emissiveMap.colorSpace)===mt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Zt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&m.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Z.vertexUv1s=c.has(1),Z.vertexUv2s=c.has(2),Z.vertexUv3s=c.has(3),c.clear(),Z},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)y.push(x),y.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,g){x.push(g.precision),x.push(g.outputColorSpace),x.push(g.envMapMode),x.push(g.envMapCubeUVHeight),x.push(g.mapUv),x.push(g.alphaMapUv),x.push(g.lightMapUv),x.push(g.aoMapUv),x.push(g.bumpMapUv),x.push(g.normalMapUv),x.push(g.displacementMapUv),x.push(g.emissiveMapUv),x.push(g.metalnessMapUv),x.push(g.roughnessMapUv),x.push(g.anisotropyMapUv),x.push(g.clearcoatMapUv),x.push(g.clearcoatNormalMapUv),x.push(g.clearcoatRoughnessMapUv),x.push(g.iridescenceMapUv),x.push(g.iridescenceThicknessMapUv),x.push(g.sheenColorMapUv),x.push(g.sheenRoughnessMapUv),x.push(g.specularMapUv),x.push(g.specularColorMapUv),x.push(g.specularIntensityMapUv),x.push(g.transmissionMapUv),x.push(g.thicknessMapUv),x.push(g.combine),x.push(g.fogExp2),x.push(g.sizeAttenuation),x.push(g.morphTargetsCount),x.push(g.morphAttributeCount),x.push(g.numDirLights),x.push(g.numPointLights),x.push(g.numSpotLights),x.push(g.numSpotLightMaps),x.push(g.numHemiLights),x.push(g.numRectAreaLights),x.push(g.numDirLightShadows),x.push(g.numPointLightShadows),x.push(g.numSpotLightShadows),x.push(g.numSpotLightShadowsWithMaps),x.push(g.numLightProbes),x.push(g.shadowMapType),x.push(g.toneMapping),x.push(g.numClippingPlanes),x.push(g.numClipIntersection),x.push(g.depthPacking)})(y,m),(function(x,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),x.push(o.mask)})(y,m),y.push(i.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=f[m.type],x;if(y){let g=Ai[y];x=Ag.clone(g.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,y){let x;for(let g=0,_=h.length;g<_;g++){let A=h[g];if(A.cacheKey===y){x=A,++x.usedTimes;break}}return x===void 0&&(x=new Bx(i,y,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let y=h.indexOf(m);h[y]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Vx(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Gx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function F0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function B0(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Gx),n.length>1&&n.sort(o||F0),r.length>1&&r.sort(o||F0)}}}function Wx(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new B0,i.set(e,[r])):t>=n.length?(r=new B0,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function Xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Me};break;case"SpotLight":t={position:new U,direction:new U,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new U,halfWidth:new U,halfHeight:new U}}return i[e.id]=t,t}}}var qx=0;function jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yx(i){let e=new Xx,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new U);let r=new U,s=new ze,a=new ze;return{setup:function(o){let l=0,c=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,d=0,p=0,f=0,v=0,m=0,y=0,x=0,g=0,_=0,A=0;o.sort(jx);for(let w=0,T=o.length;w<T;w++){let b=o[w],C=b.color,P=b.intensity,I=b.distance,O=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)l+=C.r*P,c+=C.g*P,h+=C.b*P;else if(b.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(b.sh.coefficients[z],P);A++}else if(b.isDirectionalLight){let z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let V=b.shadow,j=t.get(b);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.directionalShadow[u]=j,n.directionalShadowMap[u]=O,n.directionalShadowMatrix[u]=b.shadow.matrix,m++}n.directional[u]=z,u++}else if(b.isSpotLight){let z=e.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(C).multiplyScalar(P),z.distance=I,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,n.spot[p]=z;let V=b.shadow;if(b.map&&(n.spotLightMap[g]=b.map,g++,V.updateMatrices(b),b.castShadow&&_++),n.spotLightMatrix[p]=V.matrix,b.castShadow){let j=t.get(b);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,n.spotShadow[p]=j,n.spotShadowMap[p]=O,x++}p++}else if(b.isRectAreaLight){let z=e.get(b);z.color.copy(C).multiplyScalar(P),z.halfWidth.set(.5*b.width,0,0),z.halfHeight.set(0,.5*b.height,0),n.rectArea[f]=z,f++}else if(b.isPointLight){let z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){let V=b.shadow,j=t.get(b);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,n.pointShadow[d]=j,n.pointShadowMap[d]=O,n.pointShadowMatrix[d]=b.shadow.matrix,y++}n.point[d]=z,d++}else if(b.isHemisphereLight){let z=e.get(b);z.skyColor.copy(b.color).multiplyScalar(P),z.groundColor.copy(b.groundColor).multiplyScalar(P),n.hemi[v]=z,v++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===v&&M.numDirectionalShadows===m&&M.numPointShadows===y&&M.numSpotShadows===x&&M.numSpotMaps===g&&M.numLightProbes===A||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+g-_,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=v,M.numDirectionalShadows=m,M.numPointShadows=y,M.numSpotShadows=x,M.numSpotMaps=g,M.numLightProbes=A,n.version=qx++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let y=o[v];if(y.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),c++}else if(y.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),u++}else if(y.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(y.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*y.width,0,0),x.halfHeight.set(0,.5*y.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(y.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(f),h++}else if(y.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function k0(i){let e=new Yx(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Zx(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new k0(i),e.set(t,[s])):n>=r.length?(s=new k0(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}var Eu=class extends $r{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wu=class extends $r{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kx(i,e,t){let n=new ea,r=new ce,s=new ce,a=new gt,o=new Eu({depthPacking:3201}),l=new wu,c={},h=t.maxTextureSize,u={[rd]:1,[Kl]:0,[Zn]:2},d=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new dt;f.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;function x(M,w){let T=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new er(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,T,d,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,T,p,v,null)}function g(M,w,T,b){let C=null,P=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)C=P;else if(C=T.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let I=C.uuid,O=w.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let V=z[O];V===void 0&&(V=C.clone(),z[O]=V,w.addEventListener("dispose",A)),C=V}return C.visible=w.visible,C.wireframe=w.wireframe,C.side=b===3?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:u[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(i.properties.get(C).light=T),C}function _(M,w,T,b,C){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let I=e.update(M),O=M.material;if(Array.isArray(O)){let z=I.groups;for(let V=0,j=z.length;V<j;V++){let K=z[V],Y=O[K.materialIndex];if(Y&&Y.visible){let he=g(M,Y,b,C);M.onBeforeShadow(i,M,w,T,I,he,K),i.renderBufferDirect(T,null,I,he,M,K),M.onAfterShadow(i,M,w,T,I,he,K)}}}else if(O.visible){let z=g(M,O,b,C);M.onBeforeShadow(i,M,w,T,I,z,null),i.renderBufferDirect(T,null,I,z,M,null),M.onAfterShadow(i,M,w,T,I,z,null)}}let P=M.children;for(let I=0,O=P.length;I<O;I++)_(P[I],w,T,b,C)}function A(M){M.target.removeEventListener("dispose",A);for(let w in c){let T=c[w],b=M.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}this.render=function(M,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let b=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(0),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let O=y!==3&&this.type===3,z=y===3&&this.type!==3;for(let V=0,j=M.length;V<j;V++){let K=M[V],Y=K.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let he=Y.getFrameExtents();if(r.multiply(he),s.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/he.x),r.x=s.x*he.x,Y.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/he.y),r.y=s.y*he.y,Y.mapSize.y=s.y)),Y.map===null||O===!0||z===!0){let q=this.type!==3?{minFilter:yi,magFilter:yi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new er(r.x,r.y,q),Y.map.texture.name=K.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let ue=Y.getViewportCount();for(let q=0;q<ue;q++){let J=Y.getViewport(q);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),I.viewport(a),Y.updateMatrices(K,q),n=Y.getFrustum(),_(w,T,Y.camera,K,this.type)}Y.isPointLightShadow!==!0&&this.type===3&&x(Y,T),Y.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(b,C,P)}}var Jx={[J1]:1,[Q1]:6,[tg]:7,[eg]:5,[$1]:0,[ig]:2,[rg]:4,[ng]:3};function $x(i,e){let t=new function(){let R=!1,k=new gt,W=null,$=new gt(0,0,0,0);return{setMask:function(X){W===X||R||(i.colorMask(X,X,X,X),W=X)},setLocked:function(X){R=X},setClear:function(X,re,ne,se,me){me===!0&&(X*=se,re*=se,ne*=se),k.set(X,re,ne,se),$.equals(k)===!1&&(i.clearColor(X,re,ne,se),$.copy(k))},reset:function(){R=!1,W=null,$.set(-1,0,0,0)}}},n=new function(){let R=!1,k=!1,W=null,$=null,X=null;return{setReversed:function(re){if(k!==re){let ne=e.get("EXT_clip_control");k?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let se=X;X=null,this.setClear(se)}k=re},getReversed:function(){return k},setTest:function(re){re?ee(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(re){W===re||R||(i.depthMask(re),W=re)},setFunc:function(re){if(k&&(re=Jx[re]),$!==re){switch(re){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}$=re}},setLocked:function(re){R=re},setClear:function(re){X!==re&&(k&&(re=1-re),i.clearDepth(re),X=re)},reset:function(){R=!1,W=null,$=null,X=null,k=!1}}},r=new function(){let R=!1,k=null,W=null,$=null,X=null,re=null,ne=null,se=null,me=null;return{setTest:function(fe){R||(fe?ee(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(fe){k===fe||R||(i.stencilMask(fe),k=fe)},setFunc:function(fe,xe,Pe){W===fe&&$===xe&&X===Pe||(i.stencilFunc(fe,xe,Pe),W=fe,$=xe,X=Pe)},setOp:function(fe,xe,Pe){re===fe&&ne===xe&&se===Pe||(i.stencilOp(fe,xe,Pe),re=fe,ne=xe,se=Pe)},setLocked:function(fe){R=fe},setClear:function(fe){me!==fe&&(i.clearStencil(fe),me=fe)},reset:function(){R=!1,k=null,W=null,$=null,X=null,re=null,ne=null,se=null,me=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,y=null,x=null,g=null,_=new Me(0,0,0),A=0,M=!1,w=null,T=null,b=null,C=null,P=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=z>=1):V.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=z>=2);let j=null,K={},Y=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),ue=new gt().fromArray(Y),q=new gt().fromArray(he);function J(R,k,W,$){let X=new Uint8Array(4),re=i.createTexture();i.bindTexture(R,re),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<W;ne++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(k+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return re}let oe={};function ee(R){o[R]!==!0&&(i.enable(R),o[R]=!0)}function H(R){o[R]!==!1&&(i.disable(R),o[R]=!1)}oe[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ee(i.DEPTH_TEST),n.setFunc(3),N(!1),L(1),ee(i.CULL_FACE),D(0);let S={[Yr]:i.FUNC_ADD,[O1]:i.FUNC_SUBTRACT,[z1]:i.FUNC_REVERSE_SUBTRACT};S[103]=i.MIN,S[104]=i.MAX;let E={[F1]:i.ZERO,[B1]:i.ONE,[k1]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[q1]:i.SRC_ALPHA_SATURATE,[W1]:i.DST_COLOR,[V1]:i.DST_ALPHA,[H1]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[X1]:i.ONE_MINUS_DST_COLOR,[G1]:i.ONE_MINUS_DST_ALPHA,[j1]:i.CONSTANT_COLOR,[Y1]:i.ONE_MINUS_CONSTANT_COLOR,[Z1]:i.CONSTANT_ALPHA,[K1]:i.ONE_MINUS_CONSTANT_ALPHA};function D(R,k,W,$,X,re,ne,se,me,fe){if(R!==0){if(d===!1&&(ee(i.BLEND),d=!0),R===5)X=X||k,re=re||W,ne=ne||$,k===f&&X===y||(i.blendEquationSeparate(S[k],S[X]),f=k,y=X),W===v&&$===m&&re===x&&ne===g||(i.blendFuncSeparate(E[W],E[$],E[re],E[ne]),v=W,m=$,x=re,g=ne),se.equals(_)!==!1&&me===A||(i.blendColor(se.r,se.g,se.b,me),_.copy(se),A=me),p=R,M=!1;else if(R!==p||fe!==M){if(f===Yr&&y===Yr||(i.blendEquation(i.FUNC_ADD),f=Yr,y=Yr),fe)switch(R){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R)}else switch(R){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R)}v=null,m=null,x=null,g=null,_.set(0,0,0),A=0,p=R,M=fe}}else d===!0&&(H(i.BLEND),d=!1)}function N(R){w!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),w=R)}function L(R){R!==0?(ee(i.CULL_FACE),R!==T&&(R===1?i.cullFace(i.BACK):R===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),T=R}function B(R,k,W){R?(ee(i.POLYGON_OFFSET_FILL),C===k&&P===W||(i.polygonOffset(k,W),C=k,P=W)):H(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ee,disable:H,bindFramebuffer:function(R,k){return l[R]!==k&&(i.bindFramebuffer(R,k),l[R]=k,R===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=k),R===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=k),!0)},drawBuffers:function(R,k){let W=h,$=!1;if(R){W=c.get(k),W===void 0&&(W=[],c.set(k,W));let X=R.textures;if(W.length!==X.length||W[0]!==i.COLOR_ATTACHMENT0){for(let re=0,ne=X.length;re<ne;re++)W[re]=i.COLOR_ATTACHMENT0+re;W.length=X.length,$=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,$=!0);$&&i.drawBuffers(W)},useProgram:function(R){return u!==R&&(i.useProgram(R),u=R,!0)},setBlending:D,setMaterial:function(R,k){R.side===2?H(i.CULL_FACE):ee(i.CULL_FACE);let W=R.side===1;k&&(W=!W),N(W),R.blending===1&&R.transparent===!1?D(0):D(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),n.setFunc(R.depthFunc),n.setTest(R.depthTest),n.setMask(R.depthWrite),t.setMask(R.colorWrite);let $=R.stencilWrite;r.setTest($),$&&(r.setMask(R.stencilWriteMask),r.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),r.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),B(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:L,setLineWidth:function(R){R!==b&&(O&&i.lineWidth(R),b=R)},setPolygonOffset:B,setScissorTest:function(R){R?ee(i.SCISSOR_TEST):H(i.SCISSOR_TEST)},activeTexture:function(R){R===void 0&&(R=i.TEXTURE0+I-1),j!==R&&(i.activeTexture(R),j=R)},bindTexture:function(R,k,W){W===void 0&&(W=j===null?i.TEXTURE0+I-1:j);let $=K[W];$===void 0&&($={type:void 0,texture:void 0},K[W]=$),$.type===R&&$.texture===k||(j!==W&&(i.activeTexture(W),j=W),i.bindTexture(R,k||oe[R]),$.type=R,$.texture=k)},unbindTexture:function(){let R=K[j];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},updateUBOMapping:function(R,k){let W=a.get(k);W===void 0&&(W=new WeakMap,a.set(k,W));let $=W.get(R);$===void 0&&($=i.getUniformBlockIndex(k,R.name),W.set(R,$))},uniformBlockBinding:function(R,k){let W=a.get(k).get(R);s.get(k)!==W&&(i.uniformBlockBinding(k,W,R.__bindingPointIndex),s.set(k,W))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}},scissor:function(R){ue.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),ue.copy(R))},viewport:function(R){q.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),q.copy(R))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},j=null,K={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,y=null,x=null,g=null,_=new Me(0,0,0),A=0,M=!1,w=null,T=null,b=null,C=null,P=null,ue.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function H0(i,e,t,n){let r=(function(s){switch(s){case Tr:case rf:return{byteLength:1,components:1};case Ya:case sf:case po:return{byteLength:2,components:1};case ad:case od:return{byteLength:2,components:4};case Jr:case sd:case Ri:return{byteLength:4,components:1};case af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case of:case cf:return i*e;case hf:return i*e*2;case ld:case cd:return i*e/r.components*r.byteLength;case uf:case hd:return i*e*2/r.components*r.byteLength;case lf:return i*e*3/r.components*r.byteLength;case Ci:case ud:return i*e*4/r.components*r.byteLength;case bl:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kh:case Vh:return Math.max(i,16)*Math.max(e,8)/4;case Bh:case Hh:return Math.max(i,8)*Math.max(e,8)/2;case Gh:case Wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xh:case qh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $h:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ru:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tl:case au:case ou:return Math.ceil(i/4)*Math.ceil(e/4)*16;case df:case lu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cu:case hu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,E){return p?new OffscreenCanvas(S,E):Cl("canvas")}function v(S,E,D){let N=1,L=H(S);if((L.width>D||L.height>D)&&(N=D/Math.max(L.width,L.height)),N<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let B=Math.floor(N*L.width),R=Math.floor(N*L.height);u===void 0&&(u=f(B,R));let k=E?f(B,R):u;return k.width=B,k.height=R,k.getContext("2d").drawImage(S,0,0,B,R),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+B+"x"+R+")."),k}return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),S}return S}function m(S){return S.generateMipmaps}function y(S){i.generateMipmap(S)}function x(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(S,E,D,N,L=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let B=E;if(E===i.RED&&(D===i.FLOAT&&(B=i.R32F),D===i.HALF_FLOAT&&(B=i.R16F),D===i.UNSIGNED_BYTE&&(B=i.R8)),E===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(B=i.R8UI),D===i.UNSIGNED_SHORT&&(B=i.R16UI),D===i.UNSIGNED_INT&&(B=i.R32UI),D===i.BYTE&&(B=i.R8I),D===i.SHORT&&(B=i.R16I),D===i.INT&&(B=i.R32I)),E===i.RG&&(D===i.FLOAT&&(B=i.RG32F),D===i.HALF_FLOAT&&(B=i.RG16F),D===i.UNSIGNED_BYTE&&(B=i.RG8)),E===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(B=i.RG8UI),D===i.UNSIGNED_SHORT&&(B=i.RG16UI),D===i.UNSIGNED_INT&&(B=i.RG32UI),D===i.BYTE&&(B=i.RG8I),D===i.SHORT&&(B=i.RG16I),D===i.INT&&(B=i.RG32I)),E===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(B=i.RGB8UI),D===i.UNSIGNED_SHORT&&(B=i.RGB16UI),D===i.UNSIGNED_INT&&(B=i.RGB32UI),D===i.BYTE&&(B=i.RGB8I),D===i.SHORT&&(B=i.RGB16I),D===i.INT&&(B=i.RGB32I)),E===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),D===i.UNSIGNED_INT&&(B=i.RGBA32UI),D===i.BYTE&&(B=i.RGBA8I),D===i.SHORT&&(B=i.RGBA16I),D===i.INT&&(B=i.RGBA32I)),E===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),E===i.RGBA){let R=L?$l:lt.getTransfer(N);D===i.FLOAT&&(B=i.RGBA32F),D===i.HALF_FLOAT&&(B=i.RGBA16F),D===i.UNSIGNED_BYTE&&(B=R===mt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return B!==i.R16F&&B!==i.R32F&&B!==i.RG16F&&B!==i.RG32F&&B!==i.RGBA16F&&B!==i.RGBA32F||e.get("EXT_color_buffer_float"),B}function _(S,E){let D;return S?E===null||E===Jr||E===Ks?D=i.DEPTH24_STENCIL8:E===Ri?D=i.DEPTH32F_STENCIL8:E===Ya&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Jr||E===Ks?D=i.DEPTH_COMPONENT24:E===Ri?D=i.DEPTH_COMPONENT32F:E===Ya&&(D=i.DEPTH_COMPONENT16),D}function A(S,E){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==yi&&S.minFilter!==ti?Math.log2(Math.max(E.width,E.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?E.mipmaps.length:1}function M(S){let E=S.target;E.removeEventListener("dispose",M),(function(D){let N=n.get(D);if(N.__webglInit===void 0)return;let L=D.source,B=d.get(L);if(B){let R=B[N.__cacheKey];R.usedTimes--,R.usedTimes===0&&T(D),Object.keys(B).length===0&&d.delete(L)}n.remove(D)})(E),E.isVideoTexture&&h.delete(E)}function w(S){let E=S.target;E.removeEventListener("dispose",w),(function(D){let N=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(N.__webglFramebuffer[B]))for(let R=0;R<N.__webglFramebuffer[B].length;R++)i.deleteFramebuffer(N.__webglFramebuffer[B][R]);else i.deleteFramebuffer(N.__webglFramebuffer[B]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[B])}else{if(Array.isArray(N.__webglFramebuffer))for(let B=0;B<N.__webglFramebuffer.length;B++)i.deleteFramebuffer(N.__webglFramebuffer[B]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let B=0;B<N.__webglColorRenderbuffer.length;B++)N.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[B]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let L=D.textures;for(let B=0,R=L.length;B<R;B++){let k=n.get(L[B]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(L[B])}n.remove(D)})(E)}function T(S){let E=n.get(S);i.deleteTexture(E.__webglTexture);let D=S.source;delete d.get(D)[E.__cacheKey],a.memory.textures--}let b=0;function C(S,E){let D=n.get(S);if(S.isVideoTexture&&(function(N){let L=a.render.frame;h.get(N)!==L&&(h.set(N,L),N.update())})(S),S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){let N=S.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void j(D,S,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+E)}let P={[ni]:i.REPEAT,[qa]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},I={[yi]:i.NEAREST,[sg]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[th]:i.LINEAR_MIPMAP_NEAREST,[Gs]:i.LINEAR_MIPMAP_LINEAR},O={[ag]:i.NEVER,[pg]:i.ALWAYS,[og]:i.LESS,[cg]:i.LEQUAL,[lg]:i.EQUAL,[dg]:i.GEQUAL,[hg]:i.GREATER,[ug]:i.NOTEQUAL};function z(S,E){if(E.type!==Ri||e.has("OES_texture_float_linear")!==!1||E.magFilter!==ti&&E.magFilter!==th&&E.magFilter!==jo&&E.magFilter!==Gs&&E.minFilter!==ti&&E.minFilter!==th&&E.minFilter!==jo&&E.minFilter!==Gs||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,P[E.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,P[E.wrapT]),S!==i.TEXTURE_3D&&S!==i.TEXTURE_2D_ARRAY||i.texParameteri(S,i.TEXTURE_WRAP_R,P[E.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,I[E.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,I[E.minFilter]),E.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,O[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===yi||E.minFilter!==jo&&E.minFilter!==Gs||E.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function V(S,E){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,E.addEventListener("dispose",M));let N=E.source,L=d.get(N);L===void 0&&(L={},d.set(N,L));let B=(function(R){let k=[];return k.push(R.wrapS),k.push(R.wrapT),k.push(R.wrapR||0),k.push(R.magFilter),k.push(R.minFilter),k.push(R.anisotropy),k.push(R.internalFormat),k.push(R.format),k.push(R.type),k.push(R.generateMipmaps),k.push(R.premultiplyAlpha),k.push(R.flipY),k.push(R.unpackAlignment),k.push(R.colorSpace),k.join()})(E);if(B!==S.__cacheKey){L[B]===void 0&&(L[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),L[B].usedTimes++;let R=L[S.__cacheKey];R!==void 0&&(L[S.__cacheKey].usedTimes--,R.usedTimes===0&&T(E)),S.__cacheKey=B,S.__webglTexture=L[B].texture}return D}function j(S,E,D){let N=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(N=i.TEXTURE_3D);let L=V(S,E),B=E.source;t.bindTexture(N,S.__webglTexture,i.TEXTURE0+D);let R=n.get(B);if(B.version!==R.__version||L===!0){t.activeTexture(i.TEXTURE0+D);let k=lt.getPrimaries(lt.workingColorSpace),W=E.colorSpace===Hs?null:lt.getPrimaries(E.colorSpace),$=E.colorSpace===Hs||k===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let X=v(E.image,!1,r.maxTextureSize);X=ee(E,X);let re=s.convert(E.format,E.colorSpace),ne=s.convert(E.type),se,me=g(E.internalFormat,re,ne,E.colorSpace,E.isVideoTexture);z(N,E);let fe=E.mipmaps,xe=E.isVideoTexture!==!0,Pe=R.__version===void 0||L===!0,Ve=B.dataReady,ke=A(E,X);if(E.isDepthTexture)me=_(E.format===Js,E.type),Pe&&(xe?t.texStorage2D(i.TEXTURE_2D,1,me,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,me,X.width,X.height,0,re,ne,null));else if(E.isDataTexture)if(fe.length>0){xe&&Pe&&t.texStorage2D(i.TEXTURE_2D,ke,me,fe[0].width,fe[0].height);for(let we=0,et=fe.length;we<et;we++)se=fe[we],xe?Ve&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,se.width,se.height,re,ne,se.data):t.texImage2D(i.TEXTURE_2D,we,me,se.width,se.height,0,re,ne,se.data);E.generateMipmaps=!1}else xe?(Pe&&t.texStorage2D(i.TEXTURE_2D,ke,me,X.width,X.height),Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,X.width,X.height,re,ne,X.data)):t.texImage2D(i.TEXTURE_2D,0,me,X.width,X.height,0,re,ne,X.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){xe&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,me,fe[0].width,fe[0].height,X.depth);for(let we=0,et=fe.length;we<et;we++)if(se=fe[we],E.format!==Ci)if(re!==null)if(xe){if(Ve)if(E.layerUpdates.size>0){let ot=H0(se.width,se.height,E.format,E.type);for(let $e of E.layerUpdates){let _e=se.data.subarray($e*ot/se.data.BYTES_PER_ELEMENT,($e+1)*ot/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,$e,se.width,se.height,1,re,_e)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,se.width,se.height,X.depth,re,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,me,se.width,se.height,X.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,se.width,se.height,X.depth,re,ne,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,me,se.width,se.height,X.depth,0,re,ne,se.data)}else{xe&&Pe&&t.texStorage2D(i.TEXTURE_2D,ke,me,fe[0].width,fe[0].height);for(let we=0,et=fe.length;we<et;we++)se=fe[we],E.format!==Ci?re!==null?xe?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,se.width,se.height,re,se.data):t.compressedTexImage2D(i.TEXTURE_2D,we,me,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ve&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,se.width,se.height,re,ne,se.data):t.texImage2D(i.TEXTURE_2D,we,me,se.width,se.height,0,re,ne,se.data)}else if(E.isDataArrayTexture)if(xe){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,me,X.width,X.height,X.depth),Ve)if(E.layerUpdates.size>0){let we=H0(X.width,X.height,E.format,E.type);for(let et of E.layerUpdates){let ot=X.data.subarray(et*we/X.data.BYTES_PER_ELEMENT,(et+1)*we/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,X.width,X.height,1,re,ne,ot)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,re,ne,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,X.width,X.height,X.depth,0,re,ne,X.data);else if(E.isData3DTexture)xe?(Pe&&t.texStorage3D(i.TEXTURE_3D,ke,me,X.width,X.height,X.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,re,ne,X.data)):t.texImage3D(i.TEXTURE_3D,0,me,X.width,X.height,X.depth,0,re,ne,X.data);else if(E.isFramebufferTexture){if(Pe)if(xe)t.texStorage2D(i.TEXTURE_2D,ke,me,X.width,X.height);else{let we=X.width,et=X.height;for(let ot=0;ot<ke;ot++)t.texImage2D(i.TEXTURE_2D,ot,me,we,et,0,re,ne,null),we>>=1,et>>=1}}else if(fe.length>0){if(xe&&Pe){let we=H(fe[0]);t.texStorage2D(i.TEXTURE_2D,ke,me,we.width,we.height)}for(let we=0,et=fe.length;we<et;we++)se=fe[we],xe?Ve&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,re,ne,se):t.texImage2D(i.TEXTURE_2D,we,me,re,ne,se);E.generateMipmaps=!1}else if(xe){if(Pe){let we=H(X);t.texStorage2D(i.TEXTURE_2D,ke,me,we.width,we.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ne,X)}else t.texImage2D(i.TEXTURE_2D,0,me,re,ne,X);m(E)&&y(N),R.__version=B.version,E.onUpdate&&E.onUpdate(E)}S.__version=E.version}function K(S,E,D,N,L,B){let R=s.convert(D.format,D.colorSpace),k=s.convert(D.type),W=g(D.internalFormat,R,k,D.colorSpace),$=n.get(E),X=n.get(D);if(X.__renderTarget=E,!$.__hasExternalTextures){let re=Math.max(1,E.width>>B),ne=Math.max(1,E.height>>B);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?t.texImage3D(L,B,W,re,ne,E.depth,0,R,k,null):t.texImage2D(L,B,W,re,ne,0,R,k,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),oe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,L,X.__webglTexture,0,J(E)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,L,X.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(S,E,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),E.depthBuffer){let N=E.depthTexture,L=N&&N.isDepthTexture?N.type:null,B=_(E.stencilBuffer,L),R=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=J(E);oe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,B,E.width,E.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,B,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,B,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,S)}else{let N=E.textures;for(let L=0;L<N.length;L++){let B=N[L],R=s.convert(B.format,B.colorSpace),k=s.convert(B.type),W=g(B.internalFormat,R,k,B.colorSpace),$=J(E);D&&oe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,W,E.width,E.height):oe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,W,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,W,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(S){let E=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==S.depthTexture){let N=S.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),N){let L=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,N.removeEventListener("dispose",L)};N.addEventListener("dispose",L),E.__depthDisposeCallback=L}E.__boundDepthTexture=N}if(S.depthTexture&&!E.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");(function(N,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(L.depthTexture);B.__renderTarget=L,B.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),C(L.depthTexture,0);let R=B.__webglTexture,k=J(L);if(L.depthTexture.format===Za)oe(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,R,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,R,0);else{if(L.depthTexture.format!==Js)throw new Error("Unknown depthTexture format");oe(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,R,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,R,0)}})(E.__webglFramebuffer,S)}else if(D){E.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[N]),E.__webglDepthbuffer[N]===void 0)E.__webglDepthbuffer[N]=i.createRenderbuffer(),Y(E.__webglDepthbuffer[N],S,!1);else{let L=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,B)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Y(E.__webglDepthbuffer,S,!1);else{let N=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,L)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ue=[],q=[];function J(S){return Math.min(r.maxSamples,S.samples)}function oe(S){let E=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ee(S,E){let D=S.colorSpace,N=S.format,L=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==sa&&D!==Hs&&(lt.getTransfer(D)===mt?N===Ci&&L===Tr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),E}function H(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=b;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),b+=1,S},this.resetTextureUnits=function(){b=0},this.setTexture2D=C,this.setTexture2DArray=function(S,E){let D=n.get(S);S.version>0&&D.__version!==S.version?j(D,S,E):t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+E)},this.setTexture3D=function(S,E){let D=n.get(S);S.version>0&&D.__version!==S.version?j(D,S,E):t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=function(S,E){let D=n.get(S);S.version>0&&D.__version!==S.version?(function(N,L,B){if(L.image.length!==6)return;let R=V(N,L),k=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+B);let W=n.get(k);if(k.version!==W.__version||R===!0){t.activeTexture(i.TEXTURE0+B);let $=lt.getPrimaries(lt.workingColorSpace),X=L.colorSpace===Hs?null:lt.getPrimaries(L.colorSpace),re=L.colorSpace===Hs||$===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ne=L.isCompressedTexture||L.image[0].isCompressedTexture,se=L.image[0]&&L.image[0].isDataTexture,me=[];for(let _e=0;_e<6;_e++)me[_e]=ne||se?se?L.image[_e].image:L.image[_e]:v(L.image[_e],!0,r.maxCubemapSize),me[_e]=ee(L,me[_e]);let fe=me[0],xe=s.convert(L.format,L.colorSpace),Pe=s.convert(L.type),Ve=g(L.internalFormat,xe,Pe,L.colorSpace),ke=L.isVideoTexture!==!0,we=W.__version===void 0||R===!0,et=k.dataReady,ot,$e=A(L,fe);if(z(i.TEXTURE_CUBE_MAP,L),ne){ke&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ve,fe.width,fe.height);for(let _e=0;_e<6;_e++){ot=me[_e].mipmaps;for(let De=0;De<ot.length;De++){let Ye=ot[De];L.format!==Ci?xe!==null?ke?et&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De,0,0,Ye.width,Ye.height,xe,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De,Ve,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?et&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De,0,0,Ye.width,Ye.height,xe,Pe,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De,Ve,Ye.width,Ye.height,0,xe,Pe,Ye.data)}}}else{if(ot=L.mipmaps,ke&&we){ot.length>0&&$e++;let _e=H(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ve,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(se){ke?et&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,me[_e].width,me[_e].height,xe,Pe,me[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ve,me[_e].width,me[_e].height,0,xe,Pe,me[_e].data);for(let De=0;De<ot.length;De++){let Ye=ot[De].image[_e].image;ke?et&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De+1,0,0,Ye.width,Ye.height,xe,Pe,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De+1,Ve,Ye.width,Ye.height,0,xe,Pe,Ye.data)}}else{ke?et&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,xe,Pe,me[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ve,xe,Pe,me[_e]);for(let De=0;De<ot.length;De++){let Ye=ot[De];ke?et&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De+1,0,0,xe,Pe,Ye.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,De+1,Ve,xe,Pe,Ye.image[_e])}}}m(L)&&y(i.TEXTURE_CUBE_MAP),W.__version=k.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version})(D,S,E):t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+E)},this.rebindTextures=function(S,E,D){let N=n.get(S);E!==void 0&&K(N.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&he(S)},this.setupRenderTarget=function(S){let E=S.texture,D=n.get(S),N=n.get(E);S.addEventListener("dispose",w);let L=S.textures,B=S.isWebGLCubeRenderTarget===!0,R=L.length>1;if(R||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=E.version,a.memory.textures++),B){D.__webglFramebuffer=[];for(let k=0;k<6;k++)if(E.mipmaps&&E.mipmaps.length>0){D.__webglFramebuffer[k]=[];for(let W=0;W<E.mipmaps.length;W++)D.__webglFramebuffer[k][W]=i.createFramebuffer()}else D.__webglFramebuffer[k]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){D.__webglFramebuffer=[];for(let k=0;k<E.mipmaps.length;k++)D.__webglFramebuffer[k]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(R)for(let k=0,W=L.length;k<W;k++){let $=n.get(L[k]);$.__webglTexture===void 0&&($.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&oe(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let k=0;k<L.length;k++){let W=L[k];D.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[k]);let $=s.convert(W.format,W.colorSpace),X=s.convert(W.type),re=g(W.internalFormat,$,X,W.colorSpace,S.isXRRenderTarget===!0),ne=J(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,D.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(D.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),z(i.TEXTURE_CUBE_MAP,E);for(let k=0;k<6;k++)if(E.mipmaps&&E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)K(D.__webglFramebuffer[k][W],S,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,W);else K(D.__webglFramebuffer[k],S,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);m(E)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(R){for(let k=0,W=L.length;k<W;k++){let $=L[k],X=n.get($);t.bindTexture(i.TEXTURE_2D,X.__webglTexture),z(i.TEXTURE_2D,$),K(D.__webglFramebuffer,S,$,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,0),m($)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let k=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(k=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,N.__webglTexture),z(k,E),E.mipmaps&&E.mipmaps.length>0)for(let W=0;W<E.mipmaps.length;W++)K(D.__webglFramebuffer[W],S,E,i.COLOR_ATTACHMENT0,k,W);else K(D.__webglFramebuffer,S,E,i.COLOR_ATTACHMENT0,k,0);m(E)&&y(k),t.unbindTexture()}S.depthBuffer&&he(S)},this.updateRenderTargetMipmap=function(S){let E=S.textures;for(let D=0,N=E.length;D<N;D++){let L=E[D];if(m(L)){let B=x(S),R=n.get(L).__webglTexture;t.bindTexture(B,R),y(B),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(oe(S)===!1){let E=S.textures,D=S.width,N=S.height,L=i.COLOR_BUFFER_BIT,B=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=n.get(S),k=E.length>1;if(k)for(let W=0;W<E.length;W++)t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,R.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,R.__webglFramebuffer);for(let W=0;W<E.length;W++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,R.__webglColorRenderbuffer[W]);let $=n.get(E[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,D,N,0,0,D,N,L,i.NEAREST),l===!0&&(ue.length=0,q.length=0,ue.push(i.COLOR_ATTACHMENT0+W),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ue.push(B),q.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let W=0;W<E.length;W++){t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,R.__webglColorRenderbuffer[W]);let $=n.get(E[W]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,$,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,R.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let E=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=K,this.useMultisampledRTT=oe}function ev(i,e){return{convert:function(t,n=""){let r,s=lt.getTransfer(n);if(t===Tr)return i.UNSIGNED_BYTE;if(t===ad)return i.UNSIGNED_SHORT_4_4_4_4;if(t===od)return i.UNSIGNED_SHORT_5_5_5_1;if(t===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===rf)return i.BYTE;if(t===sf)return i.SHORT;if(t===Ya)return i.UNSIGNED_SHORT;if(t===sd)return i.INT;if(t===Jr)return i.UNSIGNED_INT;if(t===Ri)return i.FLOAT;if(t===po)return i.HALF_FLOAT;if(t===of)return i.ALPHA;if(t===lf)return i.RGB;if(t===Ci)return i.RGBA;if(t===cf)return i.LUMINANCE;if(t===hf)return i.LUMINANCE_ALPHA;if(t===Za)return i.DEPTH_COMPONENT;if(t===Js)return i.DEPTH_STENCIL;if(t===ld)return i.RED;if(t===cd)return i.RED_INTEGER;if(t===uf)return i.RG;if(t===hd)return i.RG_INTEGER;if(t===ud)return i.RGBA_INTEGER;if(t===bl||t===Sl||t===El||t===wl)if(s===mt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Bh||t===kh||t===Hh||t===Vh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===kh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Gh||t===Wh||t===Xh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Gh||t===Wh)return s===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Xh)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===qh||t===jh||t===Yh||t===Zh||t===Kh||t===Jh||t===$h||t===Qh||t===eu||t===tu||t===nu||t===iu||t===ru||t===su){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===qh)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===jh)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Yh)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Zh)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Kh)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Jh)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===$h)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Qh)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===eu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===tu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===nu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===iu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ru)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===su)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Tl||t===au||t===ou){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Tl)return s===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===df||t===lu||t===cu||t===hu){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(t===lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===cu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===hu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ks?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var Tu=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Jt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},tv={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),y=this._getHandJoint(c,v);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new zn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Li({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends Qi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=new Au,m=t.getContextAttributes(),y=null,x=null,g=[],_=[],A=new ce,M=null,w=new Rn;w.viewport=new gt;let T=new Rn;T.viewport=new gt;let b=[w,T],C=new Tu,P=null,I=null;function O(q){let J=_.indexOf(q.inputSource);if(J===-1)return;let oe=g[J];oe!==void 0&&(oe.update(q.inputSource,q.frame,c||a),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",V);for(let q=0;q<g.length;q++){let J=_[q];J!==null&&(_[q]=null,g[q].disconnect(J))}P=null,I=null,v.reset(),e.setRenderTarget(y),p=null,d=null,u=null,r=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}function V(q){for(let J=0;J<q.removed.length;J++){let oe=q.removed[J],ee=_.indexOf(oe);ee>=0&&(_[ee]=null,g[ee].disconnect(oe))}for(let J=0;J<q.added.length;J++){let oe=q.added[J],ee=_.indexOf(oe);if(ee===-1){for(let S=0;S<g.length;S++){if(S>=_.length){_.push(oe),ee=S;break}if(_[S]===null){_[S]=oe,ee=S;break}}if(ee===-1)break}let H=g[ee];H&&H.connect(oe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=g[q];return J===void 0&&(J=new Ga,g[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=g[q];return J===void 0&&(J=new Ga,g[q]=J),J.getGripSpace()},this.getHand=function(q){let J=g[q];return J===void 0&&(J=new Ga,g[q]=J),J.getHandSpace()},this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",z),r.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),r.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new er(p.framebufferWidth,p.framebufferHeight,{format:Ci,type:Tr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,oe=null,ee=null;m.depth&&(ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=m.stencil?Js:Za,oe=m.stencil?Ks:Jr);let H={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(H),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new er(d.textureWidth,d.textureHeight,{format:Ci,type:Tr,depthTexture:new Ol(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let j=new U,K=new U;function Y(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let J=q.near,oe=q.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),C.near=T.near=w.near=J,C.far=T.far=w.far=oe,P===C.near&&I===C.far||(r.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,I=C.far),w.layers.mask=2|q.layers.mask,T.layers.mask=4|q.layers.mask,C.layers.mask=w.layers.mask|T.layers.mask;let ee=q.parent,H=C.cameras;Y(C,ee);for(let S=0;S<H.length;S++)Y(H[S],ee);H.length===2?(function(S,E,D){j.setFromMatrixPosition(E.matrixWorld),K.setFromMatrixPosition(D.matrixWorld);let N=j.distanceTo(K),L=E.projectionMatrix.elements,B=D.projectionMatrix.elements,R=L[14]/(L[10]-1),k=L[14]/(L[10]+1),W=(L[9]+1)/L[5],$=(L[9]-1)/L[5],X=(L[8]-1)/L[0],re=(B[8]+1)/B[0],ne=R*X,se=R*re,me=N/(-X+re),fe=me*-X;if(E.matrixWorld.decompose(S.position,S.quaternion,S.scale),S.translateX(fe),S.translateZ(me),S.matrixWorld.compose(S.position,S.quaternion,S.scale),S.matrixWorldInverse.copy(S.matrixWorld).invert(),L[10]===-1)S.projectionMatrix.copy(E.projectionMatrix),S.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let xe=R+me,Pe=k+me,Ve=ne-fe,ke=se+(N-fe),we=W*k/Pe*xe,et=$*k/Pe*xe;S.projectionMatrix.makePerspective(Ve,ke,we,et,xe,Pe),S.projectionMatrixInverse.copy(S.projectionMatrix).invert()}})(C,w,T):C.projectionMatrix.copy(w.projectionMatrix),(function(S,E,D){D===null?S.matrix.copy(E.matrixWorld):(S.matrix.copy(D.matrixWorld),S.matrix.invert(),S.matrix.multiply(E.matrixWorld)),S.matrix.decompose(S.position,S.quaternion,S.scale),S.updateMatrixWorld(!0),S.projectionMatrix.copy(E.projectionMatrix),S.projectionMatrixInverse.copy(E.projectionMatrixInverse),S.isPerspectiveCamera&&(S.fov=2*Ka*Math.atan(1/S.projectionMatrix.elements[5]),S.zoom=1)})(q,C,ee)},this.getCamera=function(){return C},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)};let he=null,ue=new gf;ue.setAnimationLoop((function(q,J){if(h=J.getViewerPose(c||a),f=J,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ee=!1;oe.length!==C.cameras.length&&(C.cameras.length=0,ee=!0);for(let S=0;S<oe.length;S++){let E=oe[S],D=null;if(p!==null)D=p.getViewport(E);else{let L=u.getViewSubImage(d,E);D=L.viewport,S===0&&(e.setRenderTargetTextures(x,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(x))}let N=b[S];N===void 0&&(N=new Rn,N.layers.enable(S),N.viewport=new gt,b[S]=N),N.matrix.fromArray(E.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(E.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(D.x,D.y,D.width,D.height),S===0&&(C.matrix.copy(N.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ee===!0&&C.cameras.push(N)}let H=r.enabledFeatures;if(H&&H.includes("depth-sensing")){let S=u.getDepthInformation(oe[0]);S&&S.isValid&&S.texture&&v.init(e,S,r.renderState)}}for(let oe=0;oe<g.length;oe++){let ee=_[oe],H=g[oe];ee!==null&&H!==void 0&&H.update(ee,J,c||a)}he&&he(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),f=null})),this.setAnimationLoop=function(q){he=q},this.dispose=function(){}}},qr=new Pi,nv=new ze;function iv(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,qr.copy(l),qr.x*=-1,qr.y*=-1,qr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),r.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(qr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,mf(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function rv(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let v=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let y=f[m];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return f[m]=v,!0}else if(y.equals(v)===!1)return y.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let y=m.uniforms,x=0,g=16;for(let A=0,M=y.length;A<M;A++){let w=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,b=w.length;T<b;T++){let C=w[T],P=Array.isArray(C.value)?C.value:[C.value];for(let I=0,O=P.length;I<O;I++){let z=c(P[I]),V=x%g,j=V%z.boundary,K=V+j;x+=j,K!==0&&g-K<z.storage&&(x+=g-K),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=z.storage}}}let _=x%g;_>0&&(x+=g-_),m.__size=x,m.__cache={}})(u),p=(function(m){let y=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let x=i.createBuffer(),g=m.__size,_=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,g,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let v=e.render.frame;s[u.id]!==v&&((function(m){let y=r[m.id],x=m.uniforms,g=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let _=0,A=x.length;_<A;_++){let M=Array.isArray(x[_])?x[_]:[x[_]];for(let w=0,T=M.length;w<T;w++){let b=M[w];if(l(b,_,w,g)===!0){let C=b.__offset,P=Array.isArray(b.value)?b.value:[b.value],I=0;for(let O=0;O<P.length;O++){let z=P[O],V=c(z);typeof z=="number"||typeof z=="boolean"?(b.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,C+I,b.__data)):z.isMatrix3?(b.__data[0]=z.elements[0],b.__data[1]=z.elements[1],b.__data[2]=z.elements[2],b.__data[3]=0,b.__data[4]=z.elements[3],b.__data[5]=z.elements[4],b.__data[6]=z.elements[5],b.__data[7]=0,b.__data[8]=z.elements[6],b.__data[9]=z.elements[7],b.__data[10]=z.elements[8],b.__data[11]=0):(z.toArray(b.__data,I),I+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var zl=class{constructor(e={}){let{canvas:t=fg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),v=new Int32Array(4),m=null,y=null,x=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this.toneMapping=0,this.toneMappingExposure=1;let _=this,A=!1,M=0,w=0,T=null,b=-1,C=null,P=new gt,I=new gt,O=null,z=new Me(0),V=0,j=t.width,K=t.height,Y=1,he=null,ue=null,q=new gt(0,0,j,K),J=new gt(0,0,j,K),oe=!1,ee=new ea,H=!1,S=!1,E=new ze,D=new ze,N=new U,L=new gt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},R=!1;function k(){return T===null?Y:1}let W,$,X,re,ne,se,me,fe,xe,Pe,Ve,ke,we,et,ot,$e,_e,De,Ye,cn,En,mn,Zt,hn,Z=n;function On(F,Q){return t.getContext(F,Q)}try{let F={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Ca,!1),t.addEventListener("webglcontextrestored",Pa,!1),t.addEventListener("webglcontextcreationerror",ws,!1),Z===null){let Q="webgl2";if(Z=On(Q,F),Z===null)throw On(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function qi(){W=new Bg(Z),W.init(),mn=new ev(Z,W),$=new Ng(Z,W,e,mn),X=new $x(Z,W),$.reverseDepthBuffer&&d&&X.buffers.depth.setReversed(!0),re=new Vg(Z),ne=new Vx,se=new Qx(Z,W,X,ne,$,mn,re),me=new zg(_),fe=new Fg(_),xe=new Pg(Z),Zt=new Dg(Z,xe),Pe=new kg(Z,xe,re,Zt),Ve=new Wg(Z,Pe,xe,re),Ye=new Gg(Z,$,se),$e=new Og(ne),ke=new Hx(_,me,fe,W,$,Zt,$e),we=new iv(_,ne),et=new Wx,ot=new Zx(W),De=new Lg(_,me,fe,X,Ve,p,l),_e=new Kx(_,Ve,$),hn=new rv(Z,re,$,X),cn=new Ug(Z,W,re),En=new Hg(Z,W,re),re.programs=ke.programs,_.capabilities=$,_.extensions=W,_.properties=ne,_.renderLists=et,_.shadowMap=_e,_.state=X,_.info=re}qi();let Dt=new Ru(_,Z);function Ca(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pa(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let F=re.autoReset,Q=_e.enabled,ie=_e.autoUpdate,le=_e.needsUpdate,te=_e.type;qi(),re.autoReset=F,_e.enabled=Q,_e.autoUpdate=ie,_e.needsUpdate=le,_e.type=te}function ws(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Dp(F){let Q=F.target;Q.removeEventListener("dispose",Dp),(function(ie){(function(le){let te=ne.get(le).programs;te!==void 0&&(te.forEach((function(de){ke.releaseProgram(de)})),le.isShaderMaterial&&ke.releaseShaderCache(le))})(ie),ne.remove(ie)})(Q)}function Up(F,Q,ie){F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=1,F.needsUpdate=!0,qo(F,Q,ie),F.side=0,F.needsUpdate=!0,qo(F,Q,ie),F.side=2):qo(F,Q,ie)}this.xr=Dt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let F=W.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=W.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(F){F!==void 0&&(Y=F,this.setSize(j,K,!1))},this.getSize=function(F){return F.set(j,K)},this.setSize=function(F,Q,ie=!0){Dt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=F,K=Q,t.width=Math.floor(F*Y),t.height=Math.floor(Q*Y),ie===!0&&(t.style.width=F+"px",t.style.height=Q+"px"),this.setViewport(0,0,F,Q))},this.getDrawingBufferSize=function(F){return F.set(j*Y,K*Y).floor()},this.setDrawingBufferSize=function(F,Q,ie){j=F,K=Q,Y=ie,t.width=Math.floor(F*ie),t.height=Math.floor(Q*ie),this.setViewport(0,0,F,Q)},this.getCurrentViewport=function(F){return F.copy(P)},this.getViewport=function(F){return F.copy(q)},this.setViewport=function(F,Q,ie,le){F.isVector4?q.set(F.x,F.y,F.z,F.w):q.set(F,Q,ie,le),X.viewport(P.copy(q).multiplyScalar(Y).round())},this.getScissor=function(F){return F.copy(J)},this.setScissor=function(F,Q,ie,le){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,Q,ie,le),X.scissor(I.copy(J).multiplyScalar(Y).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(F){X.setScissorTest(oe=F)},this.setOpaqueSort=function(F){he=F},this.setTransparentSort=function(F){ue=F},this.getClearColor=function(F){return F.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(F=!0,Q=!0,ie=!0){let le=0;if(F){let te=!1;if(T!==null){let de=T.texture.format;te=de===ud||de===hd||de===cd}if(te){let de=T.texture.type,Se=de===Tr||de===Jr||de===Ya||de===Ks||de===ad||de===od,Ce=De.getClearColor(),Le=De.getClearAlpha(),Ge=Ce.r,Xe=Ce.g,Ue=Ce.b;Se?(f[0]=Ge,f[1]=Xe,f[2]=Ue,f[3]=Le,Z.clearBufferuiv(Z.COLOR,0,f)):(v[0]=Ge,v[1]=Xe,v[2]=Ue,v[3]=Le,Z.clearBufferiv(Z.COLOR,0,v))}else le|=Z.COLOR_BUFFER_BIT}Q&&(le|=Z.DEPTH_BUFFER_BIT),ie&&(le|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ca,!1),t.removeEventListener("webglcontextrestored",Pa,!1),t.removeEventListener("webglcontextcreationerror",ws,!1),et.dispose(),ot.dispose(),ne.dispose(),me.dispose(),fe.dispose(),Ve.dispose(),Zt.dispose(),hn.dispose(),ke.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Np),Dt.removeEventListener("sessionend",Op),Fr.stop()},this.renderBufferDirect=function(F,Q,ie,le,te,de){Q===null&&(Q=B);let Se=te.isMesh&&te.matrixWorld.determinant()<0,Ce=(function(it,wn,gn,Ze,He){wn.isScene!==!0&&(wn=B),se.resetTextureUnits();let pi=wn.fog,Zc=Ze.isMeshStandardMaterial?wn.environment:null,Ia=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:sa,Ts=(Ze.isMeshStandardMaterial?fe:me).get(Ze.envMap||Zc),Kc=Ze.vertexColors===!0&&!!gn.attributes.color&&gn.attributes.color.itemSize===4,Jc=!!gn.attributes.tangent&&(!!Ze.normalMap||Ze.anisotropy>0),$c=!!gn.morphAttributes.position,gr=!!gn.morphAttributes.normal,D1=!!gn.morphAttributes.color,Vp=0;Ze.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(Vp=_.toneMapping));let Gp=gn.morphAttributes.position||gn.morphAttributes.normal||gn.morphAttributes.color,U1=Gp!==void 0?Gp.length:0,nt=ne.get(Ze),N1=y.state.lights;if(H===!0&&(S===!0||it!==C)){let Qn=it===C&&Ze.id===b;$e.setState(Ze,it,Qn)}let fi=!1;Ze.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==N1.state.version||nt.outputColorSpace!==Ia||He.isBatchedMesh&&nt.batching===!1?fi=!0:He.isBatchedMesh||nt.batching!==!0?He.isBatchedMesh&&nt.batchingColor===!0&&He.colorTexture===null||He.isBatchedMesh&&nt.batchingColor===!1&&He.colorTexture!==null||He.isInstancedMesh&&nt.instancing===!1?fi=!0:He.isInstancedMesh||nt.instancing!==!0?He.isSkinnedMesh&&nt.skinning===!1?fi=!0:He.isSkinnedMesh||nt.skinning!==!0?He.isInstancedMesh&&nt.instancingColor===!0&&He.instanceColor===null||He.isInstancedMesh&&nt.instancingColor===!1&&He.instanceColor!==null||He.isInstancedMesh&&nt.instancingMorph===!0&&He.morphTexture===null||He.isInstancedMesh&&nt.instancingMorph===!1&&He.morphTexture!==null||nt.envMap!==Ts||Ze.fog===!0&&nt.fog!==pi?fi=!0:nt.numClippingPlanes===void 0||nt.numClippingPlanes===$e.numPlanes&&nt.numIntersection===$e.numIntersection?(nt.vertexAlphas!==Kc||nt.vertexTangents!==Jc||nt.morphTargets!==$c||nt.morphNormals!==gr||nt.morphColors!==D1||nt.toneMapping!==Vp||nt.morphTargetsCount!==U1)&&(fi=!0):fi=!0:fi=!0:fi=!0:fi=!0:(fi=!0,nt.__version=Ze.version);let Br=nt.currentProgram;fi===!0&&(Br=qo(Ze,wn,He));let Wp=!1,La=!1,Qc=!1,Vt=Br.getUniforms(),xr=nt.uniforms;if(X.useProgram(Br.program)&&(Wp=!0,La=!0,Qc=!0),Ze.id!==b&&(b=Ze.id,La=!0),Wp||C!==it){X.buffers.depth.getReversed()?(E.copy(it.projectionMatrix),(function(kr){let Ct=kr.elements;Ct[2]=.5*Ct[2]+.5*Ct[3],Ct[6]=.5*Ct[6]+.5*Ct[7],Ct[10]=.5*Ct[10]+.5*Ct[11],Ct[14]=.5*Ct[14]+.5*Ct[15]})(E),(function(kr){let Ct=kr.elements;Ct[11]===-1?(Ct[10]=-Ct[10]-1,Ct[14]=-Ct[14]):(Ct[10]=-Ct[10],Ct[14]=1-Ct[14])})(E),Vt.setValue(Z,"projectionMatrix",E)):Vt.setValue(Z,"projectionMatrix",it.projectionMatrix),Vt.setValue(Z,"viewMatrix",it.matrixWorldInverse);let Qn=Vt.map.cameraPosition;Qn!==void 0&&Qn.setValue(Z,N.setFromMatrixPosition(it.matrixWorld)),$.logarithmicDepthBuffer&&Vt.setValue(Z,"logDepthBufFC",2/(Math.log(it.far+1)/Math.LN2)),(Ze.isMeshPhongMaterial||Ze.isMeshToonMaterial||Ze.isMeshLambertMaterial||Ze.isMeshBasicMaterial||Ze.isMeshStandardMaterial||Ze.isShaderMaterial)&&Vt.setValue(Z,"isOrthographic",it.isOrthographicCamera===!0),C!==it&&(C=it,La=!0,Qc=!0)}if(He.isSkinnedMesh){Vt.setOptional(Z,He,"bindMatrix"),Vt.setOptional(Z,He,"bindMatrixInverse");let Qn=He.skeleton;Qn&&(Qn.boneTexture===null&&Qn.computeBoneTexture(),Vt.setValue(Z,"boneTexture",Qn.boneTexture,se))}He.isBatchedMesh&&(Vt.setOptional(Z,He,"batchingTexture"),Vt.setValue(Z,"batchingTexture",He._matricesTexture,se),Vt.setOptional(Z,He,"batchingIdTexture"),Vt.setValue(Z,"batchingIdTexture",He._indirectTexture,se),Vt.setOptional(Z,He,"batchingColorTexture"),He._colorsTexture!==null&&Vt.setValue(Z,"batchingColorTexture",He._colorsTexture,se));let eh=gn.morphAttributes;eh.position===void 0&&eh.normal===void 0&&eh.color===void 0||Ye.update(He,gn,Br),(La||nt.receiveShadow!==He.receiveShadow)&&(nt.receiveShadow=He.receiveShadow,Vt.setValue(Z,"receiveShadow",He.receiveShadow)),Ze.isMeshGouraudMaterial&&Ze.envMap!==null&&(xr.envMap.value=Ts,xr.flipEnvMap.value=Ts.isCubeTexture&&Ts.isRenderTargetTexture===!1?-1:1),Ze.isMeshStandardMaterial&&Ze.envMap===null&&wn.environment!==null&&(xr.envMapIntensity.value=wn.environmentIntensity),La&&(Vt.setValue(Z,"toneMappingExposure",_.toneMappingExposure),nt.needsLights&&(mi=Qc,(Ti=xr).ambientLightColor.needsUpdate=mi,Ti.lightProbe.needsUpdate=mi,Ti.directionalLights.needsUpdate=mi,Ti.directionalLightShadows.needsUpdate=mi,Ti.pointLights.needsUpdate=mi,Ti.pointLightShadows.needsUpdate=mi,Ti.spotLights.needsUpdate=mi,Ti.spotLightShadows.needsUpdate=mi,Ti.rectAreaLights.needsUpdate=mi,Ti.hemisphereLights.needsUpdate=mi),pi&&Ze.fog===!0&&we.refreshFogUniforms(xr,pi),we.refreshMaterialUniforms(xr,Ze,Y,K,y.state.transmissionRenderTarget[it.id]),js.upload(Z,kp(nt),xr,se));var Ti,mi;if(Ze.isShaderMaterial&&Ze.uniformsNeedUpdate===!0&&(js.upload(Z,kp(nt),xr,se),Ze.uniformsNeedUpdate=!1),Ze.isSpriteMaterial&&Vt.setValue(Z,"center",He.center),Vt.setValue(Z,"modelViewMatrix",He.modelViewMatrix),Vt.setValue(Z,"normalMatrix",He.normalMatrix),Vt.setValue(Z,"modelMatrix",He.matrixWorld),Ze.isShaderMaterial||Ze.isRawShaderMaterial){let Qn=Ze.uniformsGroups;for(let kr=0,Ct=Qn.length;kr<Ct;kr++){let Xp=Qn[kr];hn.update(Xp,Br),hn.bind(Xp,Br)}}return Br})(F,Q,ie,le,te);X.setMaterial(le,Se);let Le=ie.index,Ge=1;if(le.wireframe===!0){if(Le=Pe.getWireframeAttribute(ie),Le===void 0)return;Ge=2}let Xe=ie.drawRange,Ue=ie.attributes.position,tt=Xe.start*Ge,Ft=(Xe.start+Xe.count)*Ge;de!==null&&(tt=Math.max(tt,de.start*Ge),Ft=Math.min(Ft,(de.start+de.count)*Ge)),Le!==null?(tt=Math.max(tt,0),Ft=Math.min(Ft,Le.count)):Ue!=null&&(tt=Math.max(tt,0),Ft=Math.min(Ft,Ue.count));let _t=Ft-tt;if(_t<0||_t===1/0)return;let Kt;Zt.setup(te,le,Ce,ie,Le);let wt=cn;if(Le!==null&&(Kt=xe.get(Le),wt=En,wt.setIndex(Kt)),te.isMesh)le.wireframe===!0?(X.setLineWidth(le.wireframeLinewidth*k()),wt.setMode(Z.LINES)):wt.setMode(Z.TRIANGLES);else if(te.isLine){let it=le.linewidth;it===void 0&&(it=1),X.setLineWidth(it*k()),te.isLineSegments?wt.setMode(Z.LINES):te.isLineLoop?wt.setMode(Z.LINE_LOOP):wt.setMode(Z.LINE_STRIP)}else te.isPoints?wt.setMode(Z.POINTS):te.isSprite&&wt.setMode(Z.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)wt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))wt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let it=te._multiDrawStarts,wn=te._multiDrawCounts,gn=te._multiDrawCount,Ze=Le?xe.get(Le).bytesPerElement:1,He=ne.get(le).currentProgram.getUniforms();for(let pi=0;pi<gn;pi++)He.setValue(Z,"_gl_DrawID",pi),wt.render(it[pi]/Ze,wn[pi])}else if(te.isInstancedMesh)wt.renderInstances(tt,_t,te.count);else if(ie.isInstancedBufferGeometry){let it=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,wn=Math.min(ie.instanceCount,it);wt.renderInstances(tt,_t,wn)}else wt.render(tt,_t)},this.compile=function(F,Q,ie=null){ie===null&&(ie=F),y=ot.get(ie),y.init(Q),g.push(y),ie.traverseVisible((function(te){te.isLight&&te.layers.test(Q.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))})),F!==ie&&F.traverseVisible((function(te){te.isLight&&te.layers.test(Q.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))})),y.setupLights();let le=new Set;return F.traverse((function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let de=te.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){let Ce=de[Se];Up(Ce,ie,te),le.add(Ce)}else Up(de,ie,te),le.add(de)})),g.pop(),y=null,le},this.compileAsync=function(F,Q,ie=null){let le=this.compile(F,Q,ie);return new Promise((te=>{function de(){le.forEach((function(Se){ne.get(Se).currentProgram.isReady()&&le.delete(Se)})),le.size!==0?setTimeout(de,10):te(F)}W.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)}))};let jc=null;function Np(){Fr.stop()}function Op(){Fr.start()}let Fr=new gf;function Yc(F,Q,ie,le){if(F.visible===!1)return;if(F.layers.test(Q.layers)){if(F.isGroup)ie=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Q);else if(F.isLight)y.pushLight(F),F.castShadow&&y.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||ee.intersectsSprite(F)){le&&L.setFromMatrixPosition(F.matrixWorld).applyMatrix4(D);let de=Ve.update(F),Se=F.material;Se.visible&&m.push(F,de,Se,ie,L.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||ee.intersectsObject(F))){let de=Ve.update(F),Se=F.material;if(le&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),L.copy(F.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),L.copy(de.boundingSphere.center)),L.applyMatrix4(F.matrixWorld).applyMatrix4(D)),Array.isArray(Se)){let Ce=de.groups;for(let Le=0,Ge=Ce.length;Le<Ge;Le++){let Xe=Ce[Le],Ue=Se[Xe.materialIndex];Ue&&Ue.visible&&m.push(F,de,Ue,ie,L.z,Xe)}}else Se.visible&&m.push(F,de,Se,ie,L.z,null)}}let te=F.children;for(let de=0,Se=te.length;de<Se;de++)Yc(te[de],Q,ie,le)}function zp(F,Q,ie,le){let te=F.opaque,de=F.transmissive,Se=F.transparent;y.setupLightsView(ie),H===!0&&$e.setGlobalState(_.clippingPlanes,ie),le&&X.viewport(P.copy(le)),te.length>0&&Xo(te,Q,ie),de.length>0&&Xo(de,Q,ie),Se.length>0&&Xo(Se,Q,ie),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Fp(F,Q,ie,le){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[le.id]===void 0&&(y.state.transmissionRenderTarget[le.id]=new er(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?po:Tr,minFilter:Gs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let te=y.state.transmissionRenderTarget[le.id],de=le.viewport||P;te.setSize(de.z,de.w);let Se=_.getRenderTarget();_.setRenderTarget(te),_.getClearColor(z),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),R&&De.render(ie);let Ce=_.toneMapping;_.toneMapping=0;let Le=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),y.setupLightsView(le),H===!0&&$e.setGlobalState(_.clippingPlanes,le),Xo(F,ie,le),se.updateMultisampleRenderTarget(te),se.updateRenderTargetMipmap(te),W.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Xe=0,Ue=Q.length;Xe<Ue;Xe++){let tt=Q[Xe],Ft=tt.object,_t=tt.geometry,Kt=tt.material,wt=tt.group;if(Kt.side===2&&Ft.layers.test(le.layers)){let it=Kt.side;Kt.side=1,Kt.needsUpdate=!0,Bp(Ft,ie,le,_t,Kt,wt),Kt.side=it,Kt.needsUpdate=!0,Ge=!0}}Ge===!0&&(se.updateMultisampleRenderTarget(te),se.updateRenderTargetMipmap(te))}_.setRenderTarget(Se),_.setClearColor(z,V),Le!==void 0&&(le.viewport=Le),_.toneMapping=Ce}function Xo(F,Q,ie){let le=Q.isScene===!0?Q.overrideMaterial:null;for(let te=0,de=F.length;te<de;te++){let Se=F[te],Ce=Se.object,Le=Se.geometry,Ge=le===null?Se.material:le,Xe=Se.group;Ce.layers.test(ie.layers)&&Bp(Ce,Q,ie,Le,Ge,Xe)}}function Bp(F,Q,ie,le,te,de){F.onBeforeRender(_,Q,ie,le,te,de),F.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),te.onBeforeRender(_,Q,ie,le,F,de),te.transparent===!0&&te.side===2&&te.forceSinglePass===!1?(te.side=1,te.needsUpdate=!0,_.renderBufferDirect(ie,Q,le,te,F,de),te.side=0,te.needsUpdate=!0,_.renderBufferDirect(ie,Q,le,te,F,de),te.side=2):_.renderBufferDirect(ie,Q,le,te,F,de),F.onAfterRender(_,Q,ie,le,te,de)}function qo(F,Q,ie){Q.isScene!==!0&&(Q=B);let le=ne.get(F),te=y.state.lights,de=y.state.shadowsArray,Se=te.state.version,Ce=ke.getParameters(F,te.state,de,Q,ie),Le=ke.getProgramCacheKey(Ce),Ge=le.programs;le.environment=F.isMeshStandardMaterial?Q.environment:null,le.fog=Q.fog,le.envMap=(F.isMeshStandardMaterial?fe:me).get(F.envMap||le.environment),le.envMapRotation=le.environment!==null&&F.envMap===null?Q.environmentRotation:F.envMapRotation,Ge===void 0&&(F.addEventListener("dispose",Dp),Ge=new Map,le.programs=Ge);let Xe=Ge.get(Le);if(Xe!==void 0){if(le.currentProgram===Xe&&le.lightsStateVersion===Se)return Hp(F,Ce),Xe}else Ce.uniforms=ke.getUniforms(F),F.onBeforeCompile(Ce,_),Xe=ke.acquireProgram(Ce,Le),Ge.set(Le,Xe),le.uniforms=Ce.uniforms;let Ue=le.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(Ue.clippingPlanes=$e.uniform),Hp(F,Ce),le.needsLights=(function(tt){return tt.isMeshLambertMaterial||tt.isMeshToonMaterial||tt.isMeshPhongMaterial||tt.isMeshStandardMaterial||tt.isShadowMaterial||tt.isShaderMaterial&&tt.lights===!0})(F),le.lightsStateVersion=Se,le.needsLights&&(Ue.ambientLightColor.value=te.state.ambient,Ue.lightProbe.value=te.state.probe,Ue.directionalLights.value=te.state.directional,Ue.directionalLightShadows.value=te.state.directionalShadow,Ue.spotLights.value=te.state.spot,Ue.spotLightShadows.value=te.state.spotShadow,Ue.rectAreaLights.value=te.state.rectArea,Ue.ltc_1.value=te.state.rectAreaLTC1,Ue.ltc_2.value=te.state.rectAreaLTC2,Ue.pointLights.value=te.state.point,Ue.pointLightShadows.value=te.state.pointShadow,Ue.hemisphereLights.value=te.state.hemi,Ue.directionalShadowMap.value=te.state.directionalShadowMap,Ue.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ue.spotShadowMap.value=te.state.spotShadowMap,Ue.spotLightMatrix.value=te.state.spotLightMatrix,Ue.spotLightMap.value=te.state.spotLightMap,Ue.pointShadowMap.value=te.state.pointShadowMap,Ue.pointShadowMatrix.value=te.state.pointShadowMatrix),le.currentProgram=Xe,le.uniformsList=null,Xe}function kp(F){if(F.uniformsList===null){let Q=F.currentProgram.getUniforms();F.uniformsList=js.seqWithValue(Q.seq,F.uniforms)}return F.uniformsList}function Hp(F,Q){let ie=ne.get(F);ie.outputColorSpace=Q.outputColorSpace,ie.batching=Q.batching,ie.batchingColor=Q.batchingColor,ie.instancing=Q.instancing,ie.instancingColor=Q.instancingColor,ie.instancingMorph=Q.instancingMorph,ie.skinning=Q.skinning,ie.morphTargets=Q.morphTargets,ie.morphNormals=Q.morphNormals,ie.morphColors=Q.morphColors,ie.morphTargetsCount=Q.morphTargetsCount,ie.numClippingPlanes=Q.numClippingPlanes,ie.numIntersection=Q.numClipIntersection,ie.vertexAlphas=Q.vertexAlphas,ie.vertexTangents=Q.vertexTangents,ie.toneMapping=Q.toneMapping}Fr.setAnimationLoop((function(F){jc&&jc(F)})),typeof self<"u"&&Fr.setContext(self),this.setAnimationLoop=function(F){jc=F,Dt.setAnimationLoop(F),F===null?Fr.stop():Fr.start()},Dt.addEventListener("sessionstart",Np),Dt.addEventListener("sessionend",Op),this.render=function(F,Q){if(Q!==void 0&&Q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(Q),Q=Dt.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,Q,T),y=ot.get(F,g.length),y.init(Q),g.push(y),D.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ee.setFromProjectionMatrix(D),S=this.localClippingEnabled,H=$e.init(this.clippingPlanes,S),m=et.get(F,x.length),m.init(),x.push(m),Dt.enabled===!0&&Dt.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&Yc(de,Q,-1/0,_.sortObjects)}Yc(F,Q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(he,ue),R=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,R&&De.addToRenderList(m,F),this.info.render.frame++,H===!0&&$e.beginShadows();let ie=y.state.shadowsArray;_e.render(ie,F,Q),H===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=m.opaque,te=m.transmissive;if(y.setupLights(),Q.isArrayCamera){let de=Q.cameras;if(te.length>0)for(let Se=0,Ce=de.length;Se<Ce;Se++)Fp(le,te,F,de[Se]);R&&De.render(F);for(let Se=0,Ce=de.length;Se<Ce;Se++){let Le=de[Se];zp(m,F,Le,Le.viewport)}}else te.length>0&&Fp(le,te,F,Q),R&&De.render(F),zp(m,F,Q);T!==null&&(se.updateMultisampleRenderTarget(T),se.updateRenderTargetMipmap(T)),F.isScene===!0&&F.onAfterRender(_,F,Q),Zt.resetDefaultState(),b=-1,C=null,g.pop(),g.length>0?(y=g[g.length-1],H===!0&&$e.setGlobalState(_.clippingPlanes,y.state.camera)):y=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(F,Q,ie){ne.get(F.texture).__webglTexture=Q,ne.get(F.depthTexture).__webglTexture=ie;let le=ne.get(F);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ie===void 0,le.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,Q){let ie=ne.get(F);ie.__webglFramebuffer=Q,ie.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(F,Q=0,ie=0){T=F,M=Q,w=ie;let le=!0,te=null,de=!1,Se=!1;if(F){let Ce=ne.get(F);if(Ce.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(Z.FRAMEBUFFER,null),le=!1;else if(Ce.__webglFramebuffer===void 0)se.setupRenderTarget(F);else if(Ce.__hasExternalTextures)se.rebindTextures(F,ne.get(F.texture).__webglTexture,ne.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Xe=F.depthTexture;if(Ce.__boundDepthTexture!==Xe){if(Xe!==null&&ne.has(Xe)&&(F.width!==Xe.image.width||F.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(F)}}let Le=F.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Se=!0);let Ge=ne.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(te=Array.isArray(Ge[Q])?Ge[Q][ie]:Ge[Q],de=!0):te=F.samples>0&&se.useMultisampledRTT(F)===!1?ne.get(F).__webglMultisampledFramebuffer:Array.isArray(Ge)?Ge[ie]:Ge,P.copy(F.viewport),I.copy(F.scissor),O=F.scissorTest}else P.copy(q).multiplyScalar(Y).floor(),I.copy(J).multiplyScalar(Y).floor(),O=oe;if(X.bindFramebuffer(Z.FRAMEBUFFER,te)&&le&&X.drawBuffers(F,te),X.viewport(P),X.scissor(I),X.setScissorTest(O),de){let Ce=ne.get(F.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ce.__webglTexture,ie)}else if(Se){let Ce=ne.get(F.texture),Le=Q||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ce.__webglTexture,ie||0,Le)}b=-1},this.readRenderTargetPixels=function(F,Q,ie,le,te,de,Se){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ne.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){X.bindFramebuffer(Z.FRAMEBUFFER,Ce);try{let Le=F.texture,Ge=Le.format,Xe=Le.type;if(!$.textureFormatReadable(Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Xe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Q>=0&&Q<=F.width-le&&ie>=0&&ie<=F.height-te&&Z.readPixels(Q,ie,le,te,mn.convert(Ge),mn.convert(Xe),de)}finally{let Le=T!==null?ne.get(T).__webglFramebuffer:null;X.bindFramebuffer(Z.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(F,Q,ie,le,te,de,Se){if(!F||!F.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ne.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){let Le=F.texture,Ge=Le.format,Xe=Le.type;if(!$.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=F.width-le&&ie>=0&&ie<=F.height-te){X.bindFramebuffer(Z.FRAMEBUFFER,Ce);let Ue=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ue),Z.bufferData(Z.PIXEL_PACK_BUFFER,de.byteLength,Z.STREAM_READ),Z.readPixels(Q,ie,le,te,mn.convert(Ge),mn.convert(Xe),0);let tt=T!==null?ne.get(T).__webglFramebuffer:null;X.bindFramebuffer(Z.FRAMEBUFFER,tt);let Ft=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await(function(_t,Kt,wt){return new Promise((function(it,wn){setTimeout((function gn(){switch(_t.clientWaitSync(Kt,_t.SYNC_FLUSH_COMMANDS_BIT,0)){case _t.WAIT_FAILED:wn();break;case _t.TIMEOUT_EXPIRED:setTimeout(gn,wt);break;default:it()}}),wt)}))})(Z,Ft,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ue),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,de),Z.deleteBuffer(Ue),Z.deleteSync(Ft),de}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,Q=null,ie=0){F.isTexture!==!0&&(Ha("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,F=arguments[1]);let le=Math.pow(2,-ie),te=Math.floor(F.image.width*le),de=Math.floor(F.image.height*le),Se=Q!==null?Q.x:0,Ce=Q!==null?Q.y:0;se.setTexture2D(F,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ie,0,0,Se,Ce,te,de),X.unbindTexture()},this.copyTextureToTexture=function(F,Q,ie=null,le=null,te=0){let de,Se,Ce,Le,Ge,Xe,Ue,tt,Ft;F.isTexture!==!0&&(Ha("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,F=arguments[1],Q=arguments[2],te=arguments[3]||0,ie=null);let _t=F.isCompressedTexture?F.mipmaps[te]:F.image;ie!==null?(de=ie.max.x-ie.min.x,Se=ie.max.y-ie.min.y,Ce=ie.isBox3?ie.max.z-ie.min.z:1,Le=ie.min.x,Ge=ie.min.y,Xe=ie.isBox3?ie.min.z:0):(de=_t.width,Se=_t.height,Ce=_t.depth||1,Le=0,Ge=0,Xe=0),le!==null?(Ue=le.x,tt=le.y,Ft=le.z):(Ue=0,tt=0,Ft=0);let Kt=mn.convert(Q.format),wt=mn.convert(Q.type),it;Q.isData3DTexture?(se.setTexture3D(Q,0),it=Z.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(se.setTexture2DArray(Q,0),it=Z.TEXTURE_2D_ARRAY):(se.setTexture2D(Q,0),it=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Q.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,Q.unpackAlignment);let wn=Z.getParameter(Z.UNPACK_ROW_LENGTH),gn=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ze=Z.getParameter(Z.UNPACK_SKIP_PIXELS),He=Z.getParameter(Z.UNPACK_SKIP_ROWS),pi=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,_t.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,_t.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Le),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ge),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Xe);let Zc=F.isDataArrayTexture||F.isData3DTexture,Ia=Q.isDataArrayTexture||Q.isData3DTexture;if(F.isRenderTargetTexture||F.isDepthTexture){let Ts=ne.get(F),Kc=ne.get(Q),Jc=ne.get(Ts.__renderTarget),$c=ne.get(Kc.__renderTarget);X.bindFramebuffer(Z.READ_FRAMEBUFFER,Jc.__webglFramebuffer),X.bindFramebuffer(Z.DRAW_FRAMEBUFFER,$c.__webglFramebuffer);for(let gr=0;gr<Ce;gr++)Zc&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ne.get(F).__webglTexture,te,Xe+gr),F.isDepthTexture?(Ia&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ne.get(Q).__webglTexture,te,Ft+gr),Z.blitFramebuffer(Le,Ge,de,Se,Ue,tt,de,Se,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):Ia?Z.copyTexSubImage3D(it,te,Ue,tt,Ft+gr,Le,Ge,de,Se):Z.copyTexSubImage2D(it,te,Ue,tt,Ft+gr,Le,Ge,de,Se);X.bindFramebuffer(Z.READ_FRAMEBUFFER,null),X.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ia?F.isDataTexture||F.isData3DTexture?Z.texSubImage3D(it,te,Ue,tt,Ft,de,Se,Ce,Kt,wt,_t.data):Q.isCompressedArrayTexture?Z.compressedTexSubImage3D(it,te,Ue,tt,Ft,de,Se,Ce,Kt,_t.data):Z.texSubImage3D(it,te,Ue,tt,Ft,de,Se,Ce,Kt,wt,_t):F.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,te,Ue,tt,de,Se,Kt,wt,_t.data):F.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,te,Ue,tt,_t.width,_t.height,Kt,_t.data):Z.texSubImage2D(Z.TEXTURE_2D,te,Ue,tt,de,Se,Kt,wt,_t);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,wn),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,gn),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ze),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,He),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,pi),te===0&&Q.generateMipmaps&&Z.generateMipmap(it),X.unbindTexture()},this.copyTextureToTexture3D=function(F,Q,ie=null,le=null,te=0){return F.isTexture!==!0&&(Ha("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,le=arguments[1]||null,F=arguments[2],Q=arguments[3],te=arguments[4]||0),Ha('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,Q,ie,le,te)},this.initRenderTarget=function(F){ne.get(F).__webglFramebuffer===void 0&&se.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?se.setTextureCube(F,0):F.isData3DTexture?se.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?se.setTexture2DArray(F,0):se.setTexture2D(F,0),X.unbindTexture()},this.resetState=function(){M=0,w=0,T=null,X.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $s}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Fl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qr=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var H_=new U;var V_=new U,G_=new U,W_=new U,X_=new ce,q_=new ce,j_=new ze,Y_=new U,Z_=new U,K_=new U,J_=new ce,$_=new ce,Q_=new ce;var eM=new U,tM=new U;var nM=new U,iM=new gt,rM=new gt,sM=new U,aM=new ze,oM=new U,lM=new dn,cM=new ze,hM=new tr;var Cu=class extends zn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uM=new ze,dM=new ze;var Bl=class extends rt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new ze,V0=new ze,fl=[],G0=new Mi,sv=new ze,Ba=new Oe,ka=new dn,Mn=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bl(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,sv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),G0.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(G0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),ka.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[s+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(n),e.ray.intersectsSphere(ka)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),V0.multiplyMatrices(n,ks),Ba.matrixWorld=V0,Ba.raycast(e,fl);for(let a=0,o=fl.length;a<o;a++){let l=fl[a];l.instanceId=s,l.object=this,t.push(l)}fl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bl(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cu(new Float32Array(r*this.count),r,this.count,ld,Ri));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},pM=new ze,fM=new Me(1,1,1),mM=new ea,gM=new Mi,xM=new dn,vM=new U,yM=new U,_M=new U,MM=new Pu,bM=new Oe;var SM=new U,EM=new U,wM=new ze,TM=new tr,AM=new dn,RM=new U,CM=new U;var PM=new U,IM=new U;var LM=new ze,DM=new tr,UM=new dn,NM=new U;var Mt=class extends zn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ce:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,r=[],s=[],a=[],o=new U,l=new ze;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(qt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(qt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qa=class extends si{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Iu=class extends Qa{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var ml=new U,Ch=new pd,Ph=new pd,Ih=new pd,Lu=class extends si{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(ml.subVectors(r[0],r[1]).add(r[0]),o=ml);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(ml.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=ml),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Ch.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,v,m),Ph.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,v,m),Ih.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Ph.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Ih.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Ch.calc(h),Ph.calc(h),Ih.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function W0(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function Wa(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function Xa(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var kl=class extends si{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,r.x,s.x,a.x,o.x),Xa(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Du=class extends si{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,r.x,s.x,a.x,o.x),Xa(e,r.y,s.y,a.y,o.y),Xa(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends si{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uu=class extends si{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends si{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Wa(e,r.x,s.x,a.x),Wa(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends si{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Wa(e,r.x,s.x,a.x),Wa(e,r.y,s.y,a.y),Wa(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(W0(o,l.x,c.x,h.x,u.x),W0(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ce().fromArray(r))}return this}},Xl=Object.freeze({__proto__:null,ArcCurve:Iu,CatmullRomCurve3:Lu,CubicBezierCurve:kl,CubicBezierCurve3:Du,EllipseCurve:Qa,LineCurve:Hl,LineCurve3:Uu,QuadraticBezierCurve:Vl,QuadraticBezierCurve3:Gl,SplineCurve:Wl}),Nu=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Xl[r.type]().fromJSON(r))}return this}},eo=class extends Nu{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Hl(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Vl(this.currentPoint.clone(),new ce(e,t),new ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new kl(this.currentPoint.clone(),new ce(e,t),new ce(n,r),new ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Qa(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},es=class i extends dt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=qt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new ce,p=new U,f=new U,v=new U,m=0,y=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,p.x=1*y,p.y=-m,p.z=0*y,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,p.x=1*y,p.y=-m,p.z=0*y,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let x=0;x<=t;x++){let g=n+x*h*r,_=Math.sin(g),A=Math.cos(g);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*A,a.push(u.x,u.y,u.z),d.x=x/t,d.y=M/(e.length-1),o.push(d.x,d.y);let w=l[3*M+0]*_,T=l[3*M+1],b=l[3*M+0]*A;c.push(w,T,b)}}for(let x=0;x<t;x++)for(let g=0;g<e.length-1;g++){let _=g+x*e.length,A=_,M=_+e.length,w=_+e.length+1,T=_+1;s.push(A,M,T),s.push(w,T,M)}this.setIndex(s),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},to=class i extends es{constructor(e=1,t=1,n=4,r=8){let s=new eo;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ts=class i extends dt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new U,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ai=class i extends dt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,v=[],m=n/2,y=0;function x(g){let _=f,A=new ce,M=new U,w=0,T=g===!0?e:t,b=g===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),f++;let C=f;for(let P=0;P<=r;P++){let I=P/r*l+o,O=Math.cos(I),z=Math.sin(I);M.x=T*z,M.y=m*b,M.z=T*O,u.push(M.x,M.y,M.z),d.push(0,b,0),A.x=.5*O+.5,A.y=.5*z*b+.5,p.push(A.x,A.y),f++}for(let P=0;P<r;P++){let I=_+P,O=C+P;g===!0?h.push(O,O+1,I):h.push(O+1,O,I),w+=3}c.addGroup(y,w,g===!0?1:2),y+=w}(function(){let g=new U,_=new U,A=0,M=(t-e)/n;for(let w=0;w<=s;w++){let T=[],b=w/s,C=b*(t-e)+e;for(let P=0;P<=r;P++){let I=P/r,O=I*l+o,z=Math.sin(O),V=Math.cos(O);_.x=C*z,_.y=-b*n+m,_.z=C*V,u.push(_.x,_.y,_.z),g.set(z,M,V).normalize(),d.push(g.x,g.y,g.z),p.push(I,1-b),T.push(f++)}v.push(T)}for(let w=0;w<r;w++)for(let T=0;T<s;T++){let b=v[T][w],C=v[T+1][w],P=v[T+1][w+1],I=v[T][w+1];(e>0||T!==0)&&(h.push(b,C,I),A+=3),(t>0||T!==s-1)&&(h.push(C,P,I),A+=3)}c.addGroup(y,A,0),y+=A})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},no=class i extends ai{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ns=class i extends dt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,p,f,v){let m=v+1,y=[];for(let x=0;x<=m;x++){y[x]=[];let g=d.clone().lerp(f,x/m),_=p.clone().lerp(f,x/m),A=m-x;for(let M=0;M<=A;M++)y[x][M]=M===0&&x===m?g:g.clone().lerp(_,M/A)}for(let x=0;x<m;x++)for(let g=0;g<2*(m-x)-1;g++){let _=Math.floor(g/2);g%2==0?(l(y[x][_+1]),l(y[x+1][_]),l(y[x][_])):(l(y[x][_+1]),l(y[x+1][_+1]),l(y[x+1][_]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,v){v<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new U,f=new U,v=new U;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,d)})(r),(function(d){let p=new U;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(n),(function(){let d=new U;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let v=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-m)}var p;(function(){let f=new U,v=new U,m=new U,y=new U,x=new ce,g=new ce,_=new ce;for(let A=0,M=0;A<s.length;A+=9,M+=6){f.set(s[A+0],s[A+1],s[A+2]),v.set(s[A+3],s[A+4],s[A+5]),m.set(s[A+6],s[A+7],s[A+8]),x.set(a[M+0],a[M+1]),g.set(a[M+2],a[M+3]),_.set(a[M+4],a[M+5]),y.copy(f).add(v).add(m).divideScalar(3);let w=u(y);h(x,M+0,f,w),h(g,M+2,v,w),h(_,M+4,m,w)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],y=a[f+4],x=Math.max(v,m,y),g=Math.min(v,m,y);x>.9&&g<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),y<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(s.slice(),3)),this.setAttribute("uv",new Fe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},io=class i extends ns{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gl=new U,xl=new U,Lh=new U,vl=new Er,Ou=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Xs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:y}=vl;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),vl.getNormal(Lh),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let g=(x+1)%3,_=u[x],A=u[g],M=vl[h[x]],w=vl[h[g]],T=`${_}_${A}`,b=`${A}_${_}`;b in d&&d[b]?(Lh.dot(d[b].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(w.x,w.y,w.z)),d[b]=null):T in d||(d[T]={index0:c[x],index1:c[g],normal:Lh.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:m}=d[f];gl.fromBufferAttribute(o,v),xl.fromBufferAttribute(o,m),p.push(gl.x,gl.y,gl.z),p.push(xl.x,xl.y,xl.z)}this.setAttribute("position",new Fe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},na=class extends eo{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new eo().fromJSON(r))}return this}},av=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=X0(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=(function(f,v,m,y){let x=[],g,_,A,M,w;for(g=0,_=v.length;g<_;g++)A=v[g]*y,M=g<_-1?v[g+1]*y:f.length,w=X0(f,A,M,y,!1),w===w.next&&(w.steiner=!0),x.push(fv(w));for(x.sort(uv),g=0;g<x.length;g++)m=dv(x[g],m);return m})(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let f=t;f<r;f+=t)u=i[f],d=i[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return ro(s,a,t,o,l,p,0),a};function X0(i,e,t,n,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=q0(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=q0(s,i[s],i[s+1],a);return a&&tc(a,a.next)&&(ao(a),a=a.next),a}function is(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!tc(n,n.next)&&Ut(n.prev,n,n.next)!==0)n=n.next;else{if(ao(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function ro(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=zu(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,y,x,g,_,A,M,w,T=1;do{for(y=v,v=null,_=null,A=0;y;){for(A++,x=y,M=0,m=0;m<T&&(M++,x=x.nextZ,x);m++);for(w=T;M>0||w>0&&x;)M!==0&&(w===0||!x||y.z<=x.z)?(g=y,y=y.nextZ,M--):(g=x,x=x.nextZ,w--),_?_.nextZ=g:v=g,g.prevZ=_,_=g;y=x}_.nextZ=null,T*=2}while(A>1)})(f)})(i,n,r,s);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,s?lv(i,n,r,s):ov(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),ao(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?ro(i=cv(is(i),e,t),e,t,n,r,s,2):a===2&&hv(i,e,t,n,r,s):ro(is(i),e,t,n,r,s,1);break}}function ov(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Ws(r,o,s,l,a,c,f.x,f.y)&&Ut(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function lv(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Ut(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,y=zu(p,f,e,t,n),x=zu(v,m,e,t,n),g=i.prevZ,_=i.nextZ;for(;g&&g.z>=y&&_&&_.z<=x;){if(g.x>=p&&g.x<=v&&g.y>=f&&g.y<=m&&g!==r&&g!==a&&Ws(o,h,l,u,c,d,g.x,g.y)&&Ut(g.prev,g,g.next)>=0||(g=g.prevZ,_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Ws(o,h,l,u,c,d,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;g&&g.z>=y;){if(g.x>=p&&g.x<=v&&g.y>=f&&g.y<=m&&g!==r&&g!==a&&Ws(o,h,l,u,c,d,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Ws(o,h,l,u,c,d,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function cv(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!tc(r,s)&&Mf(r,n,n.next,s)&&so(r,s)&&so(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ao(n),ao(n.next),n=i=s),n=n.next}while(n!==i);return is(n)}function hv(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mv(a,o)){let l=bf(a,o);return a=is(a,a.next),l=is(l,l.next),ro(a,e,t,n,r,s,0),void ro(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function uv(i,e){return i.x-e.x}function dv(i,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Ws(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),so(o,r)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&pv(a,o)))&&(a=o,v=f)),o=o.next;while(o!==u);return a})(i,e);if(!t)return e;let n=bf(t,i);return is(n,n.next),is(t,t.next)}function pv(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function zu(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function fv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ws(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function mv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Mf(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(so(i,e)&&so(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||tc(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tc(i,e){return i.x===e.x&&i.y===e.y}function Mf(i,e,t,n){let r=_l(Ut(i,e,t)),s=_l(Ut(i,e,n)),a=_l(Ut(t,n,i)),o=_l(Ut(t,n,e));return r!==s&&a!==o||!(r!==0||!yl(i,t,e))||!(s!==0||!yl(i,n,e))||!(a!==0||!yl(t,i,n))||!(o!==0||!yl(t,e,n))}function yl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _l(i){return i>0?1:i<0?-1:0}function so(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function bf(i,e){let t=new Fu(i.i,i.x,i.y),n=new Fu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function q0(i,e,t,n){let r=new Fu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var wr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];j0(e),Y0(n,e);let a=e.length;t.forEach(j0);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Y0(n,t[l]);let o=av(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function j0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Y0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var oo=class i extends dt{constructor(e=new na([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:gv,g,_,A,M,w,T=!1;y&&(g=y.getSpacedPoints(h),T=!0,d=!1,_=y.computeFrenetFrames(h,!1),A=new U,M=new U,w=new U),d||(m=0,p=0,f=0,v=0);let b=o.extractPoints(c),C=b.shape,P=b.holes;if(!wr.isClockWise(C)){C=C.reverse();for(let N=0,L=P.length;N<L;N++){let B=P[N];wr.isClockWise(B)&&(P[N]=B.reverse())}}let I=wr.triangulateShape(C,P),O=C;for(let N=0,L=P.length;N<L;N++){let B=P[N];C=C.concat(B)}function z(N,L,B){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(L,B)}let V=C.length,j=I.length;function K(N,L,B){let R,k,W,$=N.x-L.x,X=N.y-L.y,re=B.x-N.x,ne=B.y-N.y,se=$*$+X*X,me=$*ne-X*re;if(Math.abs(me)>Number.EPSILON){let fe=Math.sqrt(se),xe=Math.sqrt(re*re+ne*ne),Pe=L.x-X/fe,Ve=L.y+$/fe,ke=((B.x-ne/xe-Pe)*ne-(B.y+re/xe-Ve)*re)/($*ne-X*re);R=Pe+$*ke-N.x,k=Ve+X*ke-N.y;let we=R*R+k*k;if(we<=2)return new ce(R,k);W=Math.sqrt(we/2)}else{let fe=!1;$>Number.EPSILON?re>Number.EPSILON&&(fe=!0):$<-Number.EPSILON?re<-Number.EPSILON&&(fe=!0):Math.sign(X)===Math.sign(ne)&&(fe=!0),fe?(R=-X,k=$,W=Math.sqrt(se)):(R=$,k=X,W=Math.sqrt(se/2))}return new ce(R/W,k/W)}let Y=[];for(let N=0,L=O.length,B=L-1,R=N+1;N<L;N++,B++,R++)B===L&&(B=0),R===L&&(R=0),Y[N]=K(O[N],O[B],O[R]);let he=[],ue,q=Y.concat();for(let N=0,L=P.length;N<L;N++){let B=P[N];ue=[];for(let R=0,k=B.length,W=k-1,$=R+1;R<k;R++,W++,$++)W===k&&(W=0),$===k&&($=0),ue[R]=K(B[R],B[W],B[$]);he.push(ue),q=q.concat(ue)}for(let N=0;N<m;N++){let L=N/m,B=p*Math.cos(L*Math.PI/2),R=f*Math.sin(L*Math.PI/2)+v;for(let k=0,W=O.length;k<W;k++){let $=z(O[k],Y[k],R);ee($.x,$.y,-B)}for(let k=0,W=P.length;k<W;k++){let $=P[k];ue=he[k];for(let X=0,re=$.length;X<re;X++){let ne=z($[X],ue[X],R);ee(ne.x,ne.y,-B)}}}let J=f+v;for(let N=0;N<V;N++){let L=d?z(C[N],q[N],J):C[N];T?(M.copy(_.normals[0]).multiplyScalar(L.x),A.copy(_.binormals[0]).multiplyScalar(L.y),w.copy(g[0]).add(M).add(A),ee(w.x,w.y,w.z)):ee(L.x,L.y,0)}for(let N=1;N<=h;N++)for(let L=0;L<V;L++){let B=d?z(C[L],q[L],J):C[L];T?(M.copy(_.normals[N]).multiplyScalar(B.x),A.copy(_.binormals[N]).multiplyScalar(B.y),w.copy(g[N]).add(M).add(A),ee(w.x,w.y,w.z)):ee(B.x,B.y,u/h*N)}for(let N=m-1;N>=0;N--){let L=N/m,B=p*Math.cos(L*Math.PI/2),R=f*Math.sin(L*Math.PI/2)+v;for(let k=0,W=O.length;k<W;k++){let $=z(O[k],Y[k],R);ee($.x,$.y,u+B)}for(let k=0,W=P.length;k<W;k++){let $=P[k];ue=he[k];for(let X=0,re=$.length;X<re;X++){let ne=z($[X],ue[X],R);T?ee(ne.x,ne.y+g[h-1].y,g[h-1].x+B):ee(ne.x,ne.y,u+B)}}}function oe(N,L){let B=N.length;for(;--B>=0;){let R=B,k=B-1;k<0&&(k=N.length-1);for(let W=0,$=h+2*m;W<$;W++){let X=V*W,re=V*(W+1);S(L+R+X,L+k+X,L+k+re,L+R+re)}}}function ee(N,L,B){l.push(N),l.push(L),l.push(B)}function H(N,L,B){E(N),E(L),E(B);let R=r.length/3,k=x.generateTopUV(n,r,R-3,R-2,R-1);D(k[0]),D(k[1]),D(k[2])}function S(N,L,B,R){E(N),E(L),E(R),E(L),E(B),E(R);let k=r.length/3,W=x.generateSideWallUV(n,r,k-6,k-3,k-2,k-1);D(W[0]),D(W[1]),D(W[3]),D(W[1]),D(W[2]),D(W[3])}function E(N){r.push(l[3*N+0]),r.push(l[3*N+1]),r.push(l[3*N+2])}function D(N){s.push(N.x),s.push(N.y)}(function(){let N=r.length/3;if(d){let L=0,B=V*L;for(let R=0;R<j;R++){let k=I[R];H(k[2]+B,k[1]+B,k[0]+B)}L=h+2*m,B=V*L;for(let R=0;R<j;R++){let k=I[R];H(k[0]+B,k[1]+B,k[2]+B)}}else{for(let L=0;L<j;L++){let B=I[L];H(B[2],B[1],B[0])}for(let L=0;L<j;L++){let B=I[L];H(B[0]+V*h,B[1]+V*h,B[2]+V*h)}}n.addGroup(N,r.length/3-N,0)})(),(function(){let N=r.length/3,L=0;oe(O,L),L+=O.length;for(let B=0,R=P.length;B<R;B++){let k=P[B];oe(k,L),L+=k.length}n.addGroup(N,r.length/3-N,1)})()}this.setAttribute("position",new Fe(r,3)),this.setAttribute("uv",new Fe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Xl[r.type]().fromJSON(r)),new i(n,e.options)}},gv={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new ce(s,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],v=e[3*s],m=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-f),new ce(v,1-y)]:[new ce(o,1-l),new ce(h,1-u),new ce(p,1-f),new ce(m,1-y)]}},Bu=class i extends ns{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},lo=class i extends ns{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ku=class i extends dt{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new U,f=new ce;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){let y=s+m/n*a;p.x=u*Math.cos(y),p.y=u*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<r;v++){let m=v*(n+1);for(let y=0;y<n;y++){let x=y+m,g=x,_=x+n+1,A=x+n+2,M=x+1;o.push(g,_,M),o.push(_,A,M)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hu=class i extends dt{constructor(e=new na([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;wr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=f.length;m<y;m++){let x=f[m];wr.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=wr.triangulateShape(p,f);for(let m=0,y=f.length;m<y;m++){let x=f[m];p=p.concat(x)}for(let m=0,y=p.length;m<y;m++){let x=p[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,y=v.length;m<y;m++){let x=v[m],g=x[0]+u,_=x[1]+u,A=x[2]+u;n.push(g,_,A),l+=3}}this.setIndex(n),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(s,3)),this.setAttribute("uv",new Fe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},Yn=class i extends dt{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,p=[],f=[],v=[],m=[];for(let y=0;y<=n;y++){let x=[],g=y/n,_=0;y===0&&a===0?_=.5/t:y===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let M=A/t;u.x=-e*Math.cos(r+M*s)*Math.sin(a+g*o),u.y=e*Math.cos(a+g*o),u.z=e*Math.sin(r+M*s)*Math.sin(a+g*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(M+_,1-g),x.push(c++)}h.push(x)}for(let y=0;y<n;y++)for(let x=0;x<t;x++){let g=h[y][x+1],_=h[y][x],A=h[y+1][x],M=h[y+1][x+1];(y!==0||a>0)&&p.push(g,_,M),(y!==n-1||l<Math.PI)&&p.push(_,A,M)}this.setIndex(p),this.setAttribute("position",new Fe(f,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Vu=class i extends ns{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ia=class i extends dt{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new U,u=new U,d=new U;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let v=f/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let v=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,y=(r+1)*(p-1)+f,x=(r+1)*p+f;a.push(v,m,x),a.push(m,y,x)}this.setIndex(a),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Gu=class i extends dt{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new U,d=new U,p=new U,f=new U,v=new U,m=new U,y=new U;for(let g=0;g<=n;++g){let _=g/n*s*Math.PI*2;x(_,s,a,e,p),x(_+.01,s,a,e,f),m.subVectors(f,p),y.addVectors(f,p),v.crossVectors(m,y),y.crossVectors(v,m),v.normalize(),y.normalize();for(let A=0;A<=r;++A){let M=A/r*Math.PI*2,w=-t*Math.cos(M),T=t*Math.sin(M);u.x=p.x+(w*y.x+T*v.x),u.y=p.y+(w*y.y+T*v.y),u.z=p.z+(w*y.z+T*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(g/n),h.push(A/r)}}for(let g=1;g<=n;g++)for(let _=1;_<=r;_++){let A=(r+1)*(g-1)+(_-1),M=(r+1)*g+(_-1),w=(r+1)*g+_,T=(r+1)*(g-1)+_;o.push(A,M,T),o.push(M,w,T)}function x(g,_,A,M,w){let T=Math.cos(g),b=Math.sin(g),C=A/_*g,P=Math.cos(C);w.x=M*(2+P)*.5*T,w.y=M*(2+P)*b*.5,w.z=M*Math.sin(C)*.5}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Wu=class i extends dt{constructor(e=new Gl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new ce,h=new U,u=[],d=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let y=a.normals[m],x=a.binormals[m];for(let g=0;g<=r;g++){let _=g/r*Math.PI*2,A=Math.sin(_),M=-Math.cos(_);l.x=M*y.x+A*x.x,l.y=M*y.y+A*x.y,l.z=M*y.z+A*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=r;y++)c.x=m/t,c.y=y/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=r;y++){let x=(r+1)*(m-1)+(y-1),g=(r+1)*m+(y-1),_=(r+1)*m+y,A=(r+1)*(m-1)+y;f.push(x,g,A),f.push(g,_,A)}})()})(),this.setIndex(f),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Xl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Xu=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new U,s=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),y=o.getX(p+(v+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,y),Z0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Z0(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Z0(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var OM=Object.freeze({__proto__:null,BoxGeometry:Ii,CapsuleGeometry:to,CircleGeometry:ts,ConeGeometry:no,CylinderGeometry:ai,DodecahedronGeometry:io,EdgesGeometry:Ou,ExtrudeGeometry:oo,IcosahedronGeometry:Bu,LatheGeometry:es,OctahedronGeometry:lo,PlaneGeometry:ri,PolyhedronGeometry:ns,RingGeometry:ku,ShapeGeometry:Hu,SphereGeometry:Yn,TetrahedronGeometry:Vu,TorusGeometry:ia,TorusKnotGeometry:Gu,TubeGeometry:Wu,WireframeGeometry:Xu});var nr=class extends $r{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bt=class extends nr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ml(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ra=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qu=class extends ra{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qp,endingEnd:qp}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case jp:s=e,o=2*t-n;break;case Yp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jp:a=e,l=2*n-t;break;case Yp:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),v=f*f,m=v*f,y=-d*m+2*d*v-d*f,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,g=(-1-p)*m+(1.5+p)*v+.5*f,_=p*m-p*v;for(let A=0;A!==o;++A)s[A]=y*a[h+A]+x*a[c+A]+g*a[l+A]+_*a[u+A];return s}},ju=class extends ra{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Yu=class extends ra{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ml(t,this.TimeBufferType),this.values=Ml(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ml(e.times,Array),values:Ml(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Al:t=this.InterpolantFactoryMethodDiscrete;break;case uu:t=this.InterpolantFactoryMethodLinear;break;case nh:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Al;case this.InterpolantFactoryMethodLinear:return uu;case this.InterpolantFactoryMethodSmooth:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&xv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===nh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};_i.prototype.TimeBufferType=Float32Array,_i.prototype.ValueBufferType=Float32Array,_i.prototype.DefaultInterpolation=uu;var Zr=class extends _i{constructor(e,t,n){super(e,t,n)}};Zr.prototype.ValueTypeName="bool",Zr.prototype.ValueBufferType=Array,Zr.prototype.DefaultInterpolation=Al,Zr.prototype.InterpolantFactoryMethodLinear=void 0,Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends _i{};Zu.prototype.ValueTypeName="color";var Ku=class extends _i{};Ku.prototype.ValueTypeName="number";var Ju=class extends ra{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Tt.slerpFlat(s,0,a,c-o,a,c,l);return s}},ql=class extends _i{InterpolantFactoryMethodLinear(e){return new Ju(this.times,this.values,this.getValueSize(),e)}};ql.prototype.ValueTypeName="quaternion",ql.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends _i{constructor(e,t,n){super(e,t,n)}};Kr.prototype.ValueTypeName="string",Kr.prototype.ValueBufferType=Array,Kr.prototype.DefaultInterpolation=Al,Kr.prototype.InterpolantFactoryMethodLinear=void 0,Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var $u=class extends _i{};$u.prototype.ValueTypeName="vector";var Qu=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},vv=new Qu,ed=class{constructor(e){this.manager=e!==void 0?e:vv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ed.DEFAULT_MATERIAL_NAME="__DEFAULT";var jl=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yl=class extends jl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dh=new ze,K0=new U,J0=new U,td=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;K0.setFromMatrixPosition(e.matrixWorld),t.position.copy(K0),J0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(J0),t.updateMatrixWorld(),Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zM=new ze,FM=new U,BM=new U;var nd=class extends td{constructor(){super(new Nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var kM=new ze,HM=new ze,VM=new ze;var GM=new U,WM=new Tt,XM=new U,qM=new U;var jM=new U,YM=new Tt,ZM=new U,KM=new U;var fd="\\[\\]\\.:\\/",yv=new RegExp("["+fd+"]","g"),Uh="[^"+fd+"]",_v="[^"+fd.replace("\\.","")+"]",Mv=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Uh)+/(WCOD+)?/.source.replace("WCOD",_v)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh)+"$"),bv=["material","materials","bones","map"],Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yv,"")}static parseTrackName(e){let t=Mv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);bv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=class{constructor(i,e,t){let n=t||Pt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray],Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JM=new Float32Array(1);var $0=new ze,ho=class{constructor(e,t,n=0,r=1/0){this.ray=new tr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($0),this}intersectObject(e,t=!0,n=[]){return id(e,this,n,t),n.sort(Q0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)id(e[r],this,n,t);return n.sort(Q0),n}};function Q0(i,e){return i.distance-e.distance}function id(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)id(s[a],e,t,!0)}}var uo=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $M=new ce;var QM=new U,e2=new U;var t2=new U;var n2=new U,i2=new ze,r2=new ze;var s2=new U,a2=new Me,o2=new Me;var l2=new U,c2=new U,h2=new U;var u2=new U,d2=new $a;var p2=new Mi;var f2=new U;var Zl=class extends Qi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Sf={type:"change"},xd={type:"start"},wf={type:"end"},nc=new tr,Ef=new Cn,Sv=Math.cos(70*Ql.DEG2RAD),nn=new U,Fn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gd=1e-6,ic=class extends Zl{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:ss.ROTATE,TWO:ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Tt,this._lastTargetPosition=new U,this._quat=new Tt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new uo,this._sphericalDelta=new uo,this._scale=1,this._panOffset=new U,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new U,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wv.bind(this),this._onPointerDown=Ev.bind(this),this._onPointerUp=Tv.bind(this),this._onContextMenu=Dv.bind(this),this._onMouseWheel=Cv.bind(this),this._onKeyDown=Pv.bind(this),this._onTouchStart=Iv.bind(this),this._onTouchMove=Lv.bind(this),this._onMouseDown=Av.bind(this),this._onMouseMove=Rv.bind(this),this._interceptControlDown=Uv.bind(this),this._interceptControlUp=Nv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Sf),this.update(),this.state=xt.NONE}update(e=null){let t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Fn:n>Math.PI&&(n-=Fn),r<-Math.PI?r+=Fn:r>Math.PI&&(r-=Fn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=nn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<Sv?this.object.lookAt(this.target):(Ef.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(Ef,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>gd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gd||this._lastTargetPosition.distanceToSquared(this.target)>gd?(this.dispatchEvent(Sf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Fn/60*this.autoRotateSpeed*e:Fn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;nn.copy(r).sub(this.target);let s=nn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ev(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function wv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Tv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wf),this.state=xt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Av(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xt.DOLLY;break;case rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}break;case rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(xd)}function Rv(i){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Cv(i){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(i.preventDefault(),this.dispatchEvent(xd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(wf))}function Pv(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Iv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ss.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xt.TOUCH_ROTATE;break;case ss.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xt.TOUCH_DOLLY_PAN;break;case ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(xd)}function Lv(i){switch(this._trackPointer(i),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xt.NONE}}function Dv(i){this.enabled!==!1&&i.preventDefault()}function Uv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Nv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Tf=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),vd=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var ir=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)},yd={ceramic:{id:"ceramic",label:"\u9676\u74F7\u76D8",restitution:.44,friction:.78,roughness:.24,clearcoat:.85,clearcoatRoughness:.12,metalness:.02,color:16709887},wood:{id:"wood",label:"\u80E1\u6843\u6728",restitution:.34,friction:.72,roughness:.58,clearcoat:.22,clearcoatRoughness:.45,metalness:0,color:16777215},silicone:{id:"silicone",label:"\u7845\u80F6\u57AB",restitution:.16,friction:.52,roughness:.74,clearcoat:.04,clearcoatRoughness:.7,metalness:0,color:16777215}};function _d(i,e,t){let n=1-.12*i*i,r=i*1.48,s=e*.74*n+.14*(i*i-.35),a=t*.78*n,o=1+.025*Math.sin(i*16+t*9)*Math.cos(e*12),l=s+.46;return s=-.46+.625*l+.375*Math.sqrt(l*l+.015),[r*o,s,a*o]}function Af(i,e,t){let n=h=>h.map(u=>Math.pow(Math.max(.01,Math.min(1,u)),2.2)),r=ir((e-.15)/.75),s=ir(Math.abs(i)/1.4),a=.05*Math.sin(i*11+t*9)*Math.cos(e*10),o=.56-.14*r-.1*s+a,l=.23-.07*r-.04*s+a*.5,c=.28-.06*r+.02*s+a*.4;return n([o,l,c])}function Rf(i){return i(256,73,(e,t,n)=>{let r=.5+.5*Math.sin(e*10+t*7)*Math.cos(n*9+e*5);return[248-10*r,184-18*r,52-14*r]})}function Md(i,e,t){let n=1;if(e>-.1){let l=(i+t)*5.2,c=(i-t)*5.2,h=Math.abs(Math.sin(l))*Math.abs(Math.sin(c)),u=ir((e+.05)/.45);n+=.055*u*Math.pow(h,.55)}let r=i*1.18*n,s=e*.72*n,a=t*1.18*n,o=s+.44;return s=-.44+.625*o+.375*Math.sqrt(o*o+.016),[r,s,a]}function Cf(i,e,t){let n=u=>u.map(d=>Math.pow(Math.max(.01,Math.min(1,d)),2.2)),r=(i+t)*5.2,s=(i-t)*5.2,a=1-ir(Math.min(Math.abs(Math.sin(r)),Math.abs(Math.sin(s)))*4),o=ir((e-.2)/.7),l=.96-.06*o+.04*a,c=.72-.14*o+.16*a,h=.32-.1*o+.22*a;return n([l,c,h])}function Pf(i){return i(256,79,(e,t,n)=>{let r=.5+.5*Math.sin(e*12+n*8)*Math.sin(t*10);return[255-6*r,232-12*r,168-16*r]})}function bd(i,e,t){let n=t<-.2?.18*Math.pow((-t-.2)/.8,1.5):0,r=e>0?.09*Math.exp(-(i*i)/.05)*ir((e+.1)*2)*(1-Math.abs(t)*.4):0,s=1+n-r,a=i*1.18*s,o=e*.68*s,l=t*1.14*s,c=o+.42;return o=-.42+.64*c+.36*Math.sqrt(c*c+.014),[a,o,l]}function If(i,e,t){let n=l=>l.map(c=>Math.pow(Math.max(.01,Math.min(1,c)),2.2)),r=ir((e-.25)/.85)*.85+ir((t+.2)/1.2)*.15,s=1,a=.94-.38*r,o=.9-.32*r;return n([s,a,o])}function Lf(i){return i(256,83,(e,t,n)=>{let r=ir((t+.2)/1),s=.5+.5*Math.sin(e*9+n*9);return[255,224-46*r-8*s,214-42*r-8*s]})}var Sd={shape:"crisp",coreColor:"#ff96b2",marbleColor:"#fff0c8",coreStyle:"marble",juiceColor:"#ff9d24",waxColor:"#fffaf5",waxLayers:2,waxClear:.35,topping:"sprinkles"};function Df(i,e,t){let r=document.createElement("canvas");r.width=r.height=512;let s=r.getContext("2d");s.fillStyle=i,s.fillRect(0,0,512,512);let a=41,o=()=>(a=a*16807%2147483647)/2147483647;if(t){for(let c=0;c<16;c++){s.strokeStyle=e,s.globalAlpha=.42+o()*.35,s.lineWidth=14+o()*28,s.lineCap="round",s.beginPath();let h=o()*512;s.moveTo(-20,h),s.bezierCurveTo(512*.33,h+(o()-.5)*180,512*.66,h+(o()-.5)*180,532,h+(o()-.5)*120),s.stroke()}s.globalAlpha=1}for(let c=0;c<4200;c++)s.fillStyle=o()<.5?"rgba(255,255,255,0.07)":"rgba(60,30,50,0.05)",s.beginPath(),s.arc(o()*512,o()*512,1+o()*2.2,0,Math.PI*2),s.fill();let l=new Mt(r);return l.colorSpace=ut,l.anisotropy=8,l}var pn=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)},os=i=>i.map(e=>Math.pow(Math.max(.01,Math.min(1,e)),2.2));function Uf(i){let e=new Qr;e.background=new Me(2958108);let t=new Oe(new Yn(18,24,16),new ii({color:4864816,side:Kl}));e.add(t);let n=new Oe(new ri(7.2,6.2),new ii({color:new Me(3.6,3.35,3),side:Zn}));n.position.set(-5.4,6.8,3.6),n.lookAt(0,0,0),e.add(n);let r=new Oe(new ts(3.4,24),new ii({color:new Me(2.4,2.02,1.62),side:Zn}));r.position.set(6.2,4.2,-2.6),r.lookAt(0,0,0),e.add(r);let s=new Oe(new ri(24,24),new ii({color:8084288,side:Zn}));s.position.set(0,-3.5,0),s.rotation.x=-Math.PI*.5,e.add(s);let a=i.fromScene(e,.04);return e.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),a.texture}var rc=null;function Nf(){if(rc)return rc;let i=512,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=n.height=i;let r=n.getContext("2d"),s=137,a=()=>(s=s*16807%2147483647)/2147483647;t.fillStyle="#808080",t.fillRect(0,0,i,i),r.fillStyle="#626262",r.fillRect(0,0,i,i);for(let c=0;c<32;c++){let h=a()*i,u=a()*i,d=16+a()*34,p=80+a()*210,f=t.createRadialGradient(h,u,2,h,u+p*.3,d*1.4);f.addColorStop(0,"rgba(205,205,205,0.14)"),f.addColorStop(1,"rgba(128,128,128,0)"),t.fillStyle=f,t.beginPath(),t.ellipse(h,u+p*.25,d,p*.5,0,0,Math.PI*2),t.fill()}for(let c=0;c<1800;c++){let h=a()*i,u=a()*i,d=.7+a()*1.8,p=a()<.52;t.fillStyle=p?"rgba(195,195,195,0.07)":"rgba(78,78,78,0.06)",t.beginPath(),t.arc(h,u,d,0,Math.PI*2),t.fill(),r.fillStyle=p?"rgba(130,130,130,0.09)":"rgba(65,65,65,0.08)",r.beginPath(),r.arc(h,u,d*1.1,0,Math.PI*2),r.fill()}let o=new Mt(e);o.wrapS=o.wrapT=ni,o.repeat.set(2,2),o.anisotropy=4;let l=new Mt(n);return l.wrapS=l.wrapT=ni,l.repeat.set(2,2),l.anisotropy=4,rc={bumpMap:o,roughnessMap:l},rc}var sc=null;function Of(){if(sc)return sc;let i=512,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=n.height=i;let r=n.getContext("2d"),s=521,a=()=>(s=s*16807%2147483647)/2147483647;t.fillStyle="#808080",t.fillRect(0,0,i,i),r.fillStyle="#383838",r.fillRect(0,0,i,i);for(let c=0;c<1600;c++){let h=a()*i,u=a()*i,d=60+a()*240,p=a()<.5;t.strokeStyle=p?"rgba(215,215,215,0.16)":"rgba(52,52,52,0.16)",t.lineWidth=.7+a()*1.1,t.beginPath(),t.moveTo(u,h),t.lineTo(u+d,h+(a()-.5)*1.4),t.stroke(),r.strokeStyle=p?"rgba(92,92,92,0.20)":"rgba(30,30,30,0.18)",r.lineWidth=1,r.beginPath(),r.moveTo(u,h),r.lineTo(u+d,h+(a()-.5)*1.4),r.stroke()}for(let c=0;c<420;c++){let h=a()*i,u=a()*i,d=1.2+a()*3;t.fillStyle=a()<.5?"rgba(185,185,185,0.08)":"rgba(85,85,85,0.08)",t.beginPath(),t.arc(h,u,d,0,Math.PI*2),t.fill()}let o=new Mt(e);o.wrapS=o.wrapT=ni,o.repeat.set(2.5,2.5),o.anisotropy=8;let l=new Mt(n);return l.wrapS=l.wrapT=ni,l.repeat.set(2.5,2.5),l.anisotropy=8,sc={bumpMap:o,roughnessMap:l},sc}var ac=null;function zf(){if(ac)return ac;let i=512,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=n.height=i;let r=n.getContext("2d"),s=t.createImageData(i,i),a=r.createImageData(i,i),o=s.data,l=a.data,c=Math.PI*2;for(let d=0;d<i;d++){let p=d/i,f=p*c,v=Math.sin(f*2+.4)*.22+Math.sin(f*5-1.1)*.08;for(let m=0;m<i;m++){let x=m/i*c,g=Math.sin(x*1+f*2+.3)*.35+Math.sin(x*2-f*1+1.7)*.18+Math.cos(x*3+f*3-.8)*.07,_=(p+v*.08+g*.065)*c,A=Math.sin(_*11)*.5+.5,M=Math.sin(_*23+Math.sin(x*2)*.9)*.5+.5,w=Math.sin(_*59+Math.cos(x*4+f*2)*.7)*.5+.5,T=Math.sin(x*9+f*83)*Math.sin(x*17-f*41),b=T>.78?-.09:T<-.82?.05:0,C=A*.58+M*.27+w*.15+b,P=Math.max(0,Math.min(1,C)),I=Math.round(162+P*42),O=Math.round(122+P*38),z=Math.round(86+P*30),V=(d*i+m)*4;o[V]=I,o[V+1]=O,o[V+2]=z,o[V+3]=255;let j=Math.round(114+P*28);l[V]=j,l[V+1]=j,l[V+2]=j,l[V+3]=255}}t.putImageData(s,0,0),r.putImageData(a,0,0);let h=new Mt(e);h.colorSpace=ut,h.wrapS=h.wrapT=ni,h.repeat.set(8.5,8.5),h.anisotropy=8;let u=new Mt(n);return u.wrapS=u.wrapT=ni,u.repeat.set(8.5,8.5),u.anisotropy=4,ac={map:h,bumpMap:u},ac}var oc=null;function Ff(){if(oc)return oc;let i=384,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d");t.fillStyle="#f5f2ec",t.fillRect(0,0,i,i);let n=(c,h,u,d,p,f)=>{t.save(),t.translate(c,h),t.rotate(p);let v=t.createRadialGradient(0,0,0,0,0,Math.max(u,d));v.addColorStop(0,`rgba(28, 20, 14, ${f})`),v.addColorStop(.55,`rgba(34, 24, 16, ${f*.72})`),v.addColorStop(1,"rgba(34, 24, 16, 0)"),t.fillStyle=v,t.scale(u/Math.max(u,d),d/Math.max(u,d)),t.beginPath(),t.arc(0,0,Math.max(u,d),0,Math.PI*2),t.fill(),t.restore()},r=(c,h,u,d,p,f,v,m)=>{let y=m,x=()=>(y=y*16807%2147483647)/2147483647;for(let g=0;g<3;g++)t.strokeStyle=`rgba(32, 22, 14, ${.14-g*.03})`,t.lineWidth=7+g*7,t.lineCap="round",t.beginPath(),t.moveTo(c,h),t.quadraticCurveTo(p,f,u,d),t.stroke();for(let g=0;g<v;g++){let _=.06+g/v*.92,A=1-_,M=A*A*c+2*A*_*p+_*_*u,w=A*A*h+2*A*_*f+_*_*d,T=2*A*(p-c)+2*_*(u-p),b=2*A*(f-h)+2*_*(d-f),C=Math.atan2(b,T),P=g%2===0?1:-1,I=14+x()*26,O=M+Math.cos(C+P*1.15)*I,z=w+Math.sin(C+P*1.15)*I,V=18+x()*20,j=9+x()*9,K=C+P*(.55+x()*.65);n(O,z,V,j,K,.36+x()*.24)}};r(-24,52,185,138,78,86,16,101),r(20,-18,165,108,108,36,13,211),r(i+24,48,225,152,310,88,15,307),r(i+18,228,210,326,304,286,15,409),r(-18,275,158,365,72,318,14,503),r(130,i+20,275,295,210,355,12,607);let s=719,a=()=>(s=s*16807%2147483647)/2147483647;for(let c=0;c<24;c++){let h=a()*i,u=a()*i;Math.hypot(h-i*.5,u-i*.5)<i*.19||n(h,u,16+a()*24,10+a()*14,a()*Math.PI,.22+a()*.18)}let o=[[i*.48,i*.47,88,.55],[i*.34,i*.36,52,.42],[i*.62,i*.56,58,.4],[i*.26,i*.62,44,.36],[i*.72,i*.34,48,.36]];for(let[c,h,u,d]of o){let p=t.createRadialGradient(c,h,0,c,h,u);p.addColorStop(0,`rgba(255, 252, 244, ${d})`),p.addColorStop(.6,`rgba(255, 248, 234, ${d*.45})`),p.addColorStop(1,"rgba(255, 248, 234, 0)"),t.fillStyle=p,t.beginPath(),t.arc(c,h,u,0,Math.PI*2),t.fill()}let l=new Mt(e);return l.wrapS=l.wrapT=ja,l.minFilter=ti,l.magFilter=ti,oc=l,oc}function Ov(i,e){(i.width!==1024||i.height!==1024)&&(i.width=i.height=1024);let n=i.getContext("2d");n.clearRect(0,0,1024,1024);let r=54,s=1024-r*2,a=1024-r*2,o=(h=0)=>{let u=r+h,d=r+h,p=1024-r-h,f=1024-r-h,v=1024*.5,m=1024*.5,y=28;n.beginPath(),n.moveTo(u+18,d+10),n.quadraticCurveTo(v,d+28,p-18,d+8),n.quadraticCurveTo(p-4,d+12,p-8,d+28),n.quadraticCurveTo(p-y,m,p-8,f-28),n.quadraticCurveTo(p-4,f-10,p-22,f-8),n.quadraticCurveTo(v,f-24,u+22,f-10),n.quadraticCurveTo(u+4,f-12,u+8,f-28),n.quadraticCurveTo(u+y,m,u+8,d+28),n.quadraticCurveTo(u+4,d+12,u+18,d+10),n.closePath()};n.save(),n.shadowColor="rgba(46, 24, 10, 0.48)",n.shadowBlur=36,n.shadowOffsetX=18,n.shadowOffsetY=26,o(4),n.fillStyle="rgba(255, 250, 242, 0.05)",n.fill(),n.restore(),n.save(),o(0);let l=n.createLinearGradient(r,r,1024-r,1024-r);l.addColorStop(0,"rgba(255, 255, 255, 0.16)"),l.addColorStop(.22,"rgba(255, 255, 255, 0.015)"),l.addColorStop(.5,"rgba(255, 255, 255, 0.005)"),l.addColorStop(.78,"rgba(255, 255, 255, 0.03)"),l.addColorStop(1,"rgba(240, 232, 224, 0.14)"),n.fillStyle=l,n.fill(),n.clip();let c=(h,u,d,p,f,v)=>{let m=n.createLinearGradient(h,u,d,p);m.addColorStop(0,"rgba(255,255,255,0)"),m.addColorStop(.42,`rgba(255,255,255,${v})`),m.addColorStop(.58,`rgba(255,255,255,${v*.65})`),m.addColorStop(1,"rgba(255,255,255,0)"),n.strokeStyle=m,n.lineWidth=f,n.lineCap="round",n.beginPath(),n.moveTo(h,u),n.quadraticCurveTo((h+d)*.5+18,(u+p)*.5-12,d,p),n.stroke()};if(c(r+20,r+35,r+230,r+250,22,.34),c(r+50,r+16,r+260,r+170,12,.26),c(1024-r-25,r+30,1024-r-260,r+260,26,.38),c(1024-r-70,r+20,1024-r-210,r+310,14,.24),c(r+25,1024-r-40,r+240,1024-r-220,20,.28),c(1024-r-30,1024-r-30,1024-r-250,1024-r-230,22,.3),c(r+140,r+190,1024-r-160,r+380,38,.16),c(r+120,1024-r-250,1024-r-180,1024-r-140,28,.13),e){let u=e.id==="goldbar"?788.48:573.44;n.save(),n.globalAlpha=.82,n.textAlign="center",n.textBaseline="middle",n.font='900 54px "Songti SC", "STSong", "Noto Serif SC", "PingFang SC", serif',n.lineWidth=5,n.strokeStyle="rgba(255, 250, 242, 0.55)",n.strokeText(e.labelCn,490,u),n.fillStyle="#332419",n.fillText(e.labelCn,490,u),n.font="700 18px -apple-system, BlinkMacSystemFont, sans-serif",n.fillStyle="rgba(62, 44, 30, 0.80)",n.fillText(`\u2014\u2014  ${e.labelEn}  \u2014\u2014`,490,u+42);let d=512+(e.labelCn.length>=4?102:76),p=u-2;n.save(),n.translate(d,p),n.rotate(-.07),n.strokeStyle="#a82c24",n.lineWidth=3.2,n.fillStyle="rgba(255, 248, 240, 0.48)",n.beginPath(),n.roundRect(-18,-32,36,64,5),n.fill(),n.stroke(),n.font='800 20px "Songti SC", "STSong", serif',n.fillStyle="#a82c24",n.fillText(e.stamp[0]||"\u8106",0,-13),n.fillText(e.stamp[1]||"\u76AE",0,14),n.restore(),n.restore()}n.restore(),n.save(),o(0),n.strokeStyle="rgba(255, 255, 255, 0.85)",n.lineWidth=6,n.stroke(),o(0),n.strokeStyle="rgba(130, 102, 76, 0.28)",n.lineWidth=2,n.stroke(),o(20),n.setLineDash([6,7]),n.strokeStyle="rgba(255, 255, 255, 0.65)",n.lineWidth=2.5,n.stroke(),o(22),n.strokeStyle="rgba(120, 96, 74, 0.22)",n.lineWidth=1.5,n.stroke(),n.restore()}function Ed(i,e,t){let n=1-.14*i-.04*i*i,r=i*1.44,s=e*.68*n,a=t*1.06*n,o=s+.42;return s=-.42+.68*o+.32*Math.sqrt(o*o+.014),[r,s,a]}function Bf(i,e,t){let r=Math.sin(i*74+t*82+e*60)*Math.cos(t*68-i*71)>.9?.055:0,s=.02*Math.sin(i*12+t*10),a=pn((e-.1)/.85),o=.63+.06*a-r+s,l=.85+.04*a-r+s,c=.79+.04*a-r+s;return os([o,l,c])}function kf(i){return i(256,101,(e,t,n)=>{let r=Math.exp(-(e*e+n*n)*3)*pn((t+.3)*1.4),s=.5+.5*Math.sin(e*6+n*6);return[253-2*s,250-16*r-2*s,242-52*r-2*s]})}function wd(i,e,t){let n=[-.94,0,.94],r=.54,s=.25;for(let h=0;h<3;h++){let u=n[h],d=i*u,p=d*d-(u*u-r*r);if(p>0){let f=d+Math.sqrt(p);f>s&&(s=f)}}let a=i*s,o=e*s*.86,l=t*s*.96,c=o+.42;return o=-.42+.66*c+.34*Math.sqrt(c*c+.01),[a,o,l]}function Hf(i,e,t){let n=Math.exp(-Math.pow((i-.47)/.14,2)),r=Math.exp(-Math.pow((i+.47)/.14,2)),s=Math.max(n,r),a=Math.sin(i*46+e*39+t*41)>.86?.12:0,o=.98,l=.84-.16*s+a,c=.56-.22*s+a*.7;return os([o,l,c])}function Vf(i){return i(256,107,(e,t,n)=>{let r=Math.sin(e*54+t*48)*Math.cos(n*52)>.85?1:0,s=.5+.5*Math.sin(t*7+e*5);return[204-18*s+24*r,26+10*s+32*r,34+8*s+24*r]})}function Td(i,e,t){let n=Math.atan2(t,i),r=e<.05?.02*Math.sin(n*8)*pn((.05-e)*2.5):0,s=1+.07*(1-e*e)+r,a=i*1.26*s,o=e*.72,l=t*1.22*s,c=o+.44;return o=-.44+.64*c+.36*Math.sqrt(c*c+.014),[a,o,l]}function Gf(i,e,t){let n=Math.hypot(i,t),r=pn((e-.56)/.36)*(1-pn((n-.3)/.62)),s=.03*Math.sin(i*58+t*52)*Math.cos(e*44),a=Math.max(0,Math.min(1,r+s*2.2*r)),o=.98*(1-a)+.28*a+s*.35,l=.97*(1-a)+.58*a+s*.35,c=.94*(1-a)+.2*a+s*.25;return os([o,l,c])}function Wf(i){return i(256,113,(e,t,n)=>{let r=.5+.5*Math.sin(e*10+n*8+Math.sin(t*9));return[96+32*r,162+26*r,76+22*r]})}function Ad(i,e,t){let r=Math.abs(i),s=Math.abs(e),a=Math.abs(t),o=Math.pow(Math.pow(r,11)+Math.pow(s,11)+Math.pow(a,11),1/11)||1,l=i/o,c=e/o,h=t/o,u=1-.2*pn((c+.55)/1.55),d=l*1.46*u,p=c*.54,f=h*.84*u,v=p+.38;return p=-.38+.68*v+.32*Math.sqrt(v*v+.008),[d,p,f]}function Xf(i,e,t){let n=pn((e-.55)/.35),r=pn((Math.abs(i)/1.18+Math.abs(t)/.66)*.52),s=.025*Math.sin(i*48+t*12),a=.98-.03*(1-n)+s,o=.77+.1*n+.04*r+s*.7,l=.24+.12*n+.06*r;return os([a,o,l])}function qf(i){return i(256,127,(e,t,n)=>{let r=.5+.5*Math.sin(e*11+n*9+t*7);return[255,214-18*r,92-20*r]})}function jf(i,e,t){let r=Math.abs(i),s=Math.abs(e),a=Math.abs(t),o=Math.pow(Math.pow(r,10)+Math.pow(s,10)+Math.pow(a,10),1/10)||1,l=i/o,c=e/o,h=t/o,u=l*1.42,d=h*.96,p=c*.44;if(c>.1){let v=Math.abs(Math.sin(l*Math.PI*1.5)),m=Math.abs(Math.sin(h*Math.PI*1)),y=pn((v-.14)/.22)*pn((m-.14)/.22);p+=.08*y*pn((c-.1)/.5)}let f=p+.34;return p=-.34+.68*f+.32*Math.sqrt(f*f+.008),[u,p,d]}function Yf(i,e,t){let n=Math.abs(Math.sin(i*Math.PI*1.5)),r=Math.abs(Math.sin(t*Math.PI*1)),s=1-pn(Math.min(n,r)*4.5),a=e>.35&&Math.sin(i*16+t*22+Math.sin(i*7)*2)>.9?1:0,o=.26-.07*s+.28*a,l=.16-.05*s+.42*a,c=.11-.03*s+.12*a;return os([o,l,c])}function Zf(i){return i(256,131,(e,t,n)=>{let r=.5+.5*Math.sin(e*16+n*14)*Math.cos(t*12),s=Math.sin(e*48+n*52+t*39)>.72?1:0;return[128+30*r+48*s,192+24*r+26*s,78+20*r+18*s]})}function Kf(i,e,t){let n=1+.1*i-.06*i*i,r=1+.022*Math.cos(Math.atan2(t,e)*5)*(1-i*i),s=i*1.32*r,a=e*.66*n*r,o=t*1.12*n*r,l=a+.4;return a=-.4+.66*l+.34*Math.sqrt(l*l+.014),[s,a,o]}function Jf(i,e,t){let n=pn((e+.1)*1.2)*pn((i+.4)*.9),r=Math.sin(i*64+t*58+e*50)>.88?-.05:0,s=.52+.24*n+r,a=.84+.08*n+r,o=.34+.06*n+r;return os([s,a,o])}function $f(i){return i(256,137,(e,t,n)=>{let r=Math.exp(-(e*e+n*n)*1.8),s=Math.sin(e*54+n*48+t*42)>.91&&r>.35?1:0;return[246-12*(1-r)+6*s,106+78*(1-r)+95*s,128+64*(1-r)+52*s]})}function Qf(i,e,t){let n=i*1.26,r=t*1.16,s=e*.52;if(e>0){let o=Math.exp(-(i*i/.16+(t-.18)*(t-.18)/.11)),l=[[-.58,-.26],[-.2,-.48],[.2,-.48],[.58,-.26]],c=0;for(let[h,u]of l)c=Math.max(c,Math.exp(-((i-h)*(i-h)+(t-u)*(t-u))/.042));s+=(.18*o+.15*c)*pn(e/.45)}let a=s+.36;return s=-.36+.66*a+.34*Math.sqrt(a*a+.012),[n,s,r]}function em(i,e,t){let n=0;if(e>.08){let o=Math.exp(-(i*i/.14+(t-.18)*(t-.18)/.095)),l=[[-.58,-.26],[-.2,-.48],[.2,-.48],[.58,-.26]],c=0;for(let[h,u]of l)c=Math.max(c,Math.exp(-((i-h)*(i-h)+(t-u)*(t-u))/.036));n=pn((Math.max(o,c)-.32)/.36)*pn((e-.08)/.25)}let r=.98*(1-n)+.99*n,s=.96*(1-n)+.66*n,a=.94*(1-n)+.74*n;return os([r,s,a])}function tm(i){return i(256,139,(e,t,n)=>{let r=.5+.5*Math.sin(e*9+n*9+t*6);return[255,206+24*r,220+20*r]})}function zv(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=document.createElement("canvas");t.width=512,t.height=256;let n=t.getContext("2d"),r=e.createLinearGradient(0,0,512,256);r.addColorStop(0,"#ffe88c"),r.addColorStop(.45,"#f2ba34"),r.addColorStop(.75,"#e0a222"),r.addColorStop(1,"#c88614"),e.fillStyle=r,e.fillRect(0,0,512,256),n.fillStyle="#909090",n.fillRect(0,0,512,256);let s=337,a=()=>(s=s*16807%2147483647)/2147483647;for(let h=0;h<480;h++){let u=a()*256,d=a()*440,p=40+a()*140;e.strokeStyle=a()<.5?"rgba(255,248,200,0.16)":"rgba(130,78,10,0.12)",e.lineWidth=1,e.beginPath(),e.moveTo(d,u),e.lineTo(d+p,u),e.stroke(),n.strokeStyle=a()<.5?"rgba(200,200,200,0.18)":"rgba(80,80,80,0.18)",n.lineWidth=1,n.beginPath(),n.moveTo(d,u),n.lineTo(d+p,u),n.stroke()}e.strokeStyle="rgba(116, 62, 6, 0.85)",e.lineWidth=10,e.strokeRect(20,20,472,216),e.strokeStyle="rgba(255, 248, 206, 0.80)",e.lineWidth=4,e.strokeRect(28,28,456,200),n.strokeStyle="#383838",n.lineWidth=10,n.strokeRect(20,20,472,216),n.strokeStyle="#dcdcdc",n.lineWidth=4,n.strokeRect(28,28,456,200),e.textAlign="center",e.textBaseline="middle",n.textAlign="center",n.textBaseline="middle";let o=(h,u,d,p)=>{e.font=p,e.fillStyle="rgba(255, 248, 205, 0.82)",e.fillText(h,u+2,d+2),e.fillStyle="rgba(104, 54, 4, 0.94)",e.fillText(h,u,d),n.font=p,n.fillStyle="#e0e0e0",n.fillText(h,u+1.5,d+1.5),n.fillStyle="#282828",n.fillText(h,u,d)};o("\u8DB3\u91D1 \xB7 \u8106\u76AE\u66B4\u5BCC",256,68,'900 32px "PingFang SC","Microsoft YaHei",sans-serif'),o("AU 999.9",256,134,"900 66px Georgia, serif"),o("NET WT 1000g  \xB7  \u767C",256,198,'800 28px "PingFang SC","Microsoft YaHei",sans-serif');let l=new Mt(i);l.colorSpace=ut,l.anisotropy=8;let c=new Mt(t);return c.anisotropy=8,{map:l,bumpMap:c}}function Ar(i,e){let t=i/2.04,n=e/2.04,r=Math.max(Math.abs(t),Math.abs(n));if(r>=1)return .03;let s=Math.pow(Math.cos(Math.min(1,Math.hypot(t*.84,n*.84))*Math.PI*.5),.52),a=1-r*r;return .03+1.44*s*Math.min(1,a*2.4)}function nm(i,e=!1){let t=new Jt;i.add(t);let n=new Jt,r=new Jt;r.position.set(0,.44,0);let s=new nr({color:14464120,roughness:.62,metalness:0}),a=new Oe(new ai(.034,.04,3.15,16),s);a.rotation.z=Math.PI*.5,a.position.set(.14,0,0),a.castShadow=!0,r.add(a);let o=new Oe(new no(.034,.2,16),s);o.rotation.z=Math.PI*.5,o.position.set(-1.52,0,0),r.add(o),n.add(r);let l=new Yn(.025,8,6);l.scale(1.6,.55,.9);let c=new nr({color:16774358,roughness:.42}),h=36,u=new Mn(l,c,h);u.frustumCulled=!1;let d=new $t,p=new Int32Array(h).fill(-1),f=new Float32Array(h*3),v=!1,m=77,y=()=>(m=m*16807%2147483647)/2147483647;for(let H=0;H<h;H++)f[H*3]=y()*Math.PI,f[H*3+1]=y()*Math.PI*2,f[H*3+2]=y()*Math.PI;n.add(u),n.visible=!1,t.add(n);let x=new Jt,g=zv(),_=new bt({map:g.map,bumpMap:g.bumpMap,bumpScale:.026,metalness:.86,roughness:.17,clearcoat:.92,clearcoatRoughness:.1,envMapIntensity:1.55,transparent:!0,opacity:1,polygonOffset:!0,polygonOffsetFactor:-2}),A=new Oe(new ri(1.94,1.02),_);A.rotation.x=-Math.PI*.5,A.position.set(0,.96,0),x.add(A),x.visible=!1,t.add(x);let M=document.createElement("canvas");M.width=M.height=1024;let w=new Mt(M);w.colorSpace=ut,w.anisotropy=8;let T=e?32:44,b=new ri(4.45,4.45,T,T);b.rotateX(-Math.PI*.5);let C=b.attributes.position,P=C.count,I=new Float32Array(P),O=new Float32Array(P),z=new Float32Array(P),V=new Float32Array(P),j=new Float32Array(P),K=new Float32Array(P);for(let H=0;H<P;H++){let S=C.getX(H),E=C.getZ(H),D=Ar(S,E);I[H]=S,O[H]=E,z[H]=D,V[H]=D;let N=Math.max(Math.abs(S/2.02),Math.abs(E/2.02));j[H]=pn((.96-N)/.24),C.setY(H,D)}C.setUsage(tn);let Y=new rt(K,1).setUsage(tn);b.setAttribute("crease",Y),b.computeVertexNormals();let he=new bt({map:w,transparent:!0,opacity:.94,roughness:.1,metalness:0,clearcoat:.95,clearcoatRoughness:.05,envMapIntensity:.72,reflectivity:.92,side:Zn,depthWrite:!1});he.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
attribute float crease;
varying float vCrease;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrease = crease;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying float vCrease;`).replace("#include <dithering_fragment>",`{
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPosition);
          float ndv = abs(dot(N, V));
          float fresnel = pow(1.0 - ndv, 2.8);
          vec3 L1 = normalize(vec3(-0.46, 0.76, 0.45));
          vec3 H1 = normalize(L1 + V);
          float spec1 = pow(max(0.0, abs(dot(N, H1))), 64.0);
          vec3 L2 = normalize(vec3(0.55, 0.50, -0.66));
          vec3 H2 = normalize(L2 + V);
          float spec2 = pow(max(0.0, abs(dot(N, H2))), 38.0);
          float sheen = (spec1 * 0.42 + spec2 * 0.18) * (0.16 + vCrease * 1.65) + vCrease * (0.10 + 0.24 * fresnel);
          gl_FragColor.rgb += vec3(1.0, 0.99, 0.96) * sheen;
          gl_FragColor.a = min(0.98, gl_FragColor.a + sheen * 0.34);
        }
        #include <dithering_fragment>`)};let ue=new Oe(b,he);ue.renderOrder=6,t.add(ue);let q=!1,J=0;function oe(H,S=1/60){let E=H&&H.length>0;if(!E&&!q)return 0;let D=1-Math.exp(-Math.min(.1,S)*(E?22:11));E&&(J+=S*4.2);let N=E?H.length:0,L=0;for(let W=0;W<N;W++){let $=H[W];L+=Math.min(1,$.depth/Math.max(.15,$.maxDepth))}let B=Math.min(.075,L*.042),R=0,k=0;for(let W=0;W<P;W++){let $=j[W];if($<=1e-4){K[W]=0;continue}let X=I[W],re=O[W],ne=z[W],se=ne+B*$*(.4+.6*(ne/1.47)),me=0;for(let ot=0;ot<N;ot++){let $e=H[ot],_e=Math.min(1,$e.depth/Math.max(.15,$e.maxDepth));if(_e<=.005)continue;let De=X-$e.c.x,Ye=re-$e.c.z,cn=De*De+Ye*Ye,En=$e.plate?Math.min(1.28,$e.r*.68):Math.max(.42,$e.r*2.35),mn=1/(2*En*En),Zt=Math.exp(-cn*mn);if(Zt>.002){let hn=$e.plate?Math.max(.24,$e.c.y+.07):Math.max(.16,$e.c.y-$e.r*.35+.08),Z=Math.min(se,hn),On=(se-Z)*Zt*(.35+.65*_e)*$;se-=On,me+=Zt*_e*.65}if(cn<En*En*6.2){let hn=Math.sqrt(cn),Z=Math.exp(-Math.pow((hn-En*.92)/(En*.72),2));if(Z>.02){let On=Math.atan2(Ye,De),qi=Math.sin(On*7+hn*4.2+J*.35)*.58+Math.cos(On*11-hn*3.1)*.42,Dt=.042*_e*Z*$*qi;se+=Dt,me+=Math.abs(qi)*Z*_e*.92}}}se=Math.max(.06,se);let fe=V[W],xe=fe+(se-fe)*D;V[W]=xe,C.setY(W,xe);let Pe=K[W],Ve=Math.min(1,me*$),ke=Pe+(Ve-Pe)*D;K[W]=ke;let we=Math.abs(xe-ne)+ke*.05;we>R&&(R=we);let et=Math.abs(xe-fe)/Math.max(.004,S);et>k&&(k=et)}return C.needsUpdate=!0,Y.needsUpdate=!0,b.computeVertexNormals(),q=E||R>.0012,k}function ee(H,S,E,D,N,L,B){if(!(!n.visible||!H||!S)){if(!v){let R=[];for(let k=0;k<B;k++)H.restC[k*3+1]>.34&&R.push(k);for(let k=0;k<h;k++)p[k]=R.length?R[Math.floor(k/h*R.length)]:-1;v=!0}for(let R=0;R<h;R++){let k=p[R];if(k<0||D[k]===2||L[k*4]===1){d.scale.set(0,0,0),d.updateMatrix(),u.setMatrixAt(R,d.matrix);continue}let W=H.range[k*2]*3,$=E[W],X=E[W+1],re=E[W+2];d.position.set(S[W]+$*.015,S[W+1]+X*.015,S[W+2]+re*.015),D[k]===1?d.quaternion.copy(N[k]):d.rotation.set(f[R*3],f[R*3+1],f[R*3+2]),d.scale.set(1,1,1),d.updateMatrix(),u.setMatrixAt(R,d.matrix)}u.instanceMatrix.needsUpdate=!0}}return{pouch3D:ue,setToy(H){n.visible=H==="tanghulu",x.visible=H==="goldbar",A.visible=H==="goldbar",_.opacity=1,u.visible=H==="tanghulu",v=!1,r.position.set(0,.44,0),r.rotation.set(0,0,0);let S=xn.find(E=>E.id===H)||xn[0];Ov(M,S),w.needsUpdate=!0;for(let E=0;E<P;E++)V[E]=z[E],K[E]=0,C.setY(E,z[E]);C.needsUpdate=!0,Y.needsUpdate=!0,b.computeVertexNormals(),q=!1},setSquish(H){ue.scale.set(H?1.015:1,H?.94:1,H?1.015:1)},updatePouch:oe,updateSesame:ee,update(H,S,E,D=.44,N=0){if(H==="goldbar"){let L=Math.max(0,Math.min(1,1-(S-.02)/.14));_.opacity=L,A.visible=L>.02,A.visible&&E>.2&&(A.position.y=E+.068)}else if(H==="tanghulu"){let L=Math.max(.065,Math.min(.46,D*.88));r.position.y+=(L-r.position.y)*.25,r.rotation.z+=(Math.max(-.18,Math.min(.18,N))-r.rotation.z)*.2}}}}var xn=[{id:"boiledegg",num:"01",name:"\u6D41\u5FC3\u54B8\u9E2D\u86CB",labelCn:"\u54B8\u9E2D\u86CB",labelEn:"SALTED EGG",stamp:"\u6D41\u5FC3",desc:"\u6572\u788E\u9752\u58F3 \xB7 \u6A59\u4EAE\u6D41\u5FC3"},{id:"tanghulu",num:"02",name:"\u8106\u76AE\u51B0\u7CD6\u846B\u82A6",labelCn:"\u51B0\u7CD6\u846B\u82A6",labelEn:"TANGHULU",stamp:"\u8106\u7CD6",desc:"\u73BB\u7483\u7CD6\u8863 \xB7 \u5B9E\u5FC3\u5C71\u6942"},{id:"mochi",num:"03",name:"\u7206\u6D46\u62B9\u8336\u9EBB\u85AF",labelCn:"\u62B9\u8336\u9EBB\u85AF",labelEn:"MATCHA MOCHI",stamp:"\u7206\u6D46",desc:"\u96EA\u767D\u8106\u76AE \xB7 \u62B9\u8336\u5976\u6CB9"},{id:"goldbar",num:"04",name:"\u8DB3\u91D1\u5927\u91D1\u7816",labelCn:"\u5927\u91D1\u7816",labelEn:"AU 999.9 GOLD",stamp:"\u66B4\u5BCC",desc:"24K\u8106\u91D1 \xB7 \u8F6F\u7CEF\u5976\u9EC4"},{id:"sweetpotato",num:"05",name:"\u7126\u7CD6\u70E4\u7EA2\u85AF",labelCn:"\u70E4\u7EA2\u85AF",labelEn:"ROASTED YAM",stamp:"\u8F6F\u7CEF",desc:"\u7126\u7CD6\u7D2B\u76AE \xB7 \u5B9E\u5FC3\u871C\u85AF"},{id:"pineapple",num:"06",name:"\u9165\u76AE\u83E0\u841D\u5305",labelCn:"\u83E0\u841D\u5305",labelEn:"PINEAPPLE BUN",stamp:"\u9165\u8106",desc:"\u91D1\u9EC4\u83F1\u683C \xB7 \u5976\u9EC4\u8F6F\u82AF"},{id:"peach",num:"07",name:"\u7206\u6D46\u6C34\u871C\u6843",labelCn:"\u6C34\u871C\u6843",labelEn:"JUICY PEACH",stamp:"\u7206\u6C41",desc:"\u7C89\u5AE9\u8106\u58F3 \xB7 \u871C\u6843\u7206\u6D46"},{id:"dubai_choc",num:"08",name:"\u8106\u76AE\u8FEA\u62DC\u9ED1\u5DE7",labelCn:"\u8FEA\u62DC\u9ED1\u5DE7",labelEn:"DUBAI CHOCOLATE",stamp:"\u8106\u5DE7",desc:"\u9ED1\u5DE7\u8106\u58F3 \xB7 \u5F00\u5FC3\u679C\u9165"},{id:"guava",num:"09",name:"\u7206\u6D46\u7EA2\u5FC3\u82AD\u4E50",labelCn:"\u7EA2\u5FC3\u82AD\u4E50",labelEn:"RED GUAVA",stamp:"\u7206\u6C41",desc:"\u9752\u7FE0\u679C\u76AE \xB7 \u7C89\u7EA2\u7206\u6D46"},{id:"catpaw",num:"10",name:"\u8106\u76AE\u7C89\u5AE9\u732B\u722A",labelCn:"\u7C89\u5AE9\u732B\u722A",labelEn:"PINK CAT PAW",stamp:"\u6CBB\u6108",desc:"\u5976\u767D\u8106\u58F3 \xB7 \u7C89\u8272\u8089\u57AB"}];function im({canvas:i,getAudioStream:e,onStateChange:t}){let n=null,r=[],s=null,a=0,o=!1;function l(){if(typeof MediaRecorder>"u")return"";let f=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4;codecs=avc1,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"];for(let v of f)try{if(MediaRecorder.isTypeSupported(v))return v}catch{}return""}function c(f){let v=Math.floor(f/1e3),m=String(Math.floor(v/60)).padStart(2,"0"),y=String(v%60).padStart(2,"0");return`${m}:${y}`}async function h(f,v){let m=v.includes("mp4")?"mp4":"webm",y=`crispy-squishy-asmr-${Date.now()}.${m}`,x=new File([f],y,{type:f.type||v||"video/mp4"});if(navigator.canShare&&navigator.canShare({files:[x]}))try{return await navigator.share({files:[x],title:"\u8106\u76AE\u634F\u634F ASMR"}),{shared:!0,filename:y}}catch(A){if(A&&A.name==="AbortError")return{shared:!1,cancelled:!0,filename:y}}let g=URL.createObjectURL(f),_=document.createElement("a");return _.href=g,_.download=y,document.body.appendChild(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(g),1e4),{shared:!1,filename:y}}function u(){if(o)return!1;if(typeof MediaRecorder>"u"||!i.captureStream)return t?.({active:!1,error:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u76F4\u63A5\u5F55\u5C4F\uFF0C\u53EF\u70B9\u51FB\u6807\u9898\u8FDB\u5165\u7EAF\u51C0\u753B\u9762\u540E\u7528\u7CFB\u7EDF\u5F55\u5C4F"}),!1;let f=l(),v=i.captureStream(60),m=[...v.getVideoTracks()],y=e?.();if(y)for(let g of y.getAudioTracks())m.push(g);let x=new MediaStream(m);r=[];try{n=f?new MediaRecorder(x,{mimeType:f,videoBitsPerSecond:6e6}):new MediaRecorder(x)}catch(g){return t?.({active:!1,error:"\u5F55\u5236\u521D\u59CB\u5316\u5931\u8D25\uFF1A"+(g.message||g)}),!1}return n.ondataavailable=g=>{g.data&&g.data.size>0&&r.push(g.data)},n.onstop=async()=>{clearInterval(s),o=!1,t?.({active:!1,elapsed:"00:00",saving:!0});let g=n.mimeType||f||"video/webm",_=new Blob(r,{type:g});r=[];for(let A of v.getTracks())A.stop();if(_.size>0){let A=await h(_,g);t?.({active:!1,elapsed:"00:00",saving:!1,saved:A})}else t?.({active:!1,elapsed:"00:00",saving:!1})},n.start(250),o=!0,a=Date.now(),t?.({active:!0,elapsed:"00:00"}),s=setInterval(()=>{let g=Date.now()-a;t?.({active:!0,elapsed:c(g)}),g>=6e4&&d()},250),!0}function d(){if(!(!o||!n))try{n.state!=="inactive"&&n.stop()}catch{}}function p(){o?d():u()}return{start:u,stop:d,toggle:p,get active(){return o}}}var rm="crispy_squishy_total_crushed_v1",sm="crispy_squishy_unlocked_v1",am="crispy_squishy_welcome_follow_day",om=["pineapple","peach","dubai_choc","guava","catpaw"];function oa(){return typeof window<"u"&&window.xhs&&window.xhs.miniTool?window.xhs.miniTool:null}function Rd(i){if(!i)return!1;let e=i.safeArea&&typeof i.safeArea.top=="number"?i.safeArea.top:typeof i.statusBarHeight=="number"?i.statusBarHeight:0,t=i.menuButtons||{},n=t.capsule,r=l=>l&&typeof l.width=="number"&&l.width>0&&typeof l.height=="number"&&l.height>0&&typeof l.bottom=="number",s=r(n)?[n]:[t.back,t.me,t.share].filter(r),a=e;for(let l=0;l<s.length;l++)s[l].bottom>a&&(a=s[l].bottom);if(a<=0)return!1;let o=Math.max(12,Math.ceil(a+6));return document.documentElement.style.setProperty("--xhs-safe-top",o+"px"),!0}function lm(){let i=typeof window<"u"?window.xhs:null;if(!i){document.documentElement.style.setProperty("--xhs-safe-top","12px");return}let e=i.launchOptions&&i.launchOptions.miniToolEnv&&i.launchOptions.miniToolEnv.windowInfo;Rd(e)||document.documentElement.style.setProperty("--xhs-safe-top","44px");let t=oa();if(t&&typeof t.getWindowInfo=="function")try{let n=t.getWindowInfo();n&&typeof n.then=="function"?n.then(r=>{Rd(r)}).catch(()=>{}):n&&Rd(n)}catch{}}function Fv(){let i=oa();if(i){if(typeof i.setKeepScreenOn=="function")try{let e=i.setKeepScreenOn({keepScreenOn:!0});e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}if(typeof i.setCloseRetentionEnabled=="function")try{let e=i.setCloseRetentionEnabled({enabled:!0});e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}}function cm({showToast:i,getStats:e,isVibeEnabled:t,onUnlocked:n}){lm(),Fv(),window.addEventListener("resize",lm);let r=0;try{r=Math.max(0,parseInt(localStorage.getItem(rm)||"0",10)||0)}catch{}let s=new Set((()=>{try{return JSON.parse(localStorage.getItem(sm)||"[]")}catch{return[]}})());function a(){try{localStorage.setItem(sm,JSON.stringify([...s]))}catch{}}function o(O){return om.includes(O)?s.has(O):!0}function l(O,z){O&&(s.add(O),a(),M(),T(),z&&i(z,2400),n&&n(O))}function c(O){for(let V of om)s.add(V);a();let z=x?x.id:null;M(),T(),O&&i(O,2600),n&&n(z)}function h(){if(!(t&&!t()))try{let O=oa();if(O&&typeof O.vibrateShort=="function"){let z=O.vibrateShort({type:"light"});z&&typeof z.catch=="function"&&z.catch(()=>{})}else navigator&&navigator.vibrate&&navigator.vibrate(8)}catch{}}function u(){if(!(t&&!t()))try{let O=oa();if(O&&typeof O.vibrateLong=="function"){let z=O.vibrateLong({});z&&typeof z.catch=="function"&&z.catch(()=>{})}else navigator&&navigator.vibrate&&navigator.vibrate([35,25,50])}catch{}}function d(){r++;try{localStorage.setItem(rm,String(r))}catch{}u()}let p=document.getElementById("xhsFollowModal"),f=document.getElementById("xhsFollowUnlockRow"),v=document.getElementById("xhsUnlockModal"),m=document.getElementById("xhsUnlockTitle"),y=document.getElementById("xhsUnlockDesc"),x=null,g=0,_=!1;function A(O){x=O,p&&p.classList.remove("open"),document.getElementById("catalogModal")?.classList.remove("open"),m&&(m.textContent=`\u89E3\u9501\u300C${O.name}\u300D`),y&&(y.textContent=O.desc||"2026 \u70ED\u70B9\u9650\u5B9A\u8106\u76AE\u634F\u634F"),v&&v.classList.add("open")}function M(){v&&v.classList.remove("open")}function w(O=!1){_=!!O,g=0,v&&v.classList.remove("open"),document.getElementById("catalogModal")?.classList.remove("open"),f&&(f.style.display=_?"block":"none"),p&&p.classList.add("open")}function T(){g=0,_=!1,p&&p.classList.remove("open")}function b(O=!1){let z=oa();if(z&&typeof z.rewardAuthor=="function")try{let V=z.rewardAuthor();V&&typeof V.then=="function"?V.then(()=>{O?c("\u2764\uFE0F \u611F\u8C22\u8D5E\u8D4F\uFF01\u5DF2\u89E3\u9501\u5168\u90E8 5 \u6B3E\u9650\u5B9A\u8106\u76AE\u634F\u634F"):i("\u2764\uFE0F \u611F\u8C22\u8D5E\u8D4F\u652F\u6301\uFF0C\u795D\u4F60\u5929\u5929\u597D\u5FC3\u60C5\uFF01",2400)}).catch(()=>{i("\u2764\uFE0F \u8C22\u8C22\u4F60\u7684\u559C\u6B22~",1800)}):O&&c("\u2764\uFE0F \u611F\u8C22\u8D5E\u8D4F\uFF01\u5DF2\u89E3\u9501\u5168\u90E8 5 \u6B3E\u9650\u5B9A\u8106\u76AE\u634F\u634F");return}catch{i("\u2764\uFE0F \u8D5E\u8D4F\u9762\u677F\u6682\u672A\u8C03\u8D77\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5",2e3);return}i(O?"\u2764\uFE0F \u8BF7\u5728\u5C0F\u7EA2\u4E66 App \u5185\u6253\u5F00\u5373\u53EF\u8D5E\u8D4F\u89E3\u9501~":"\u2764\uFE0F \u8BF7\u5728\u5C0F\u7EA2\u4E66 App \u5C0F\u5DE5\u5177\u5185\u6253\u5F00\u5373\u53EF\u8D5E\u8D4F\u4F5C\u8005~",2200)}function C(O=null){let z=e?e():{toyName:"\u6D41\u5FC3\u54B8\u9E2D\u86CB",collected:0,totalToys:10},V=O?`\u521A\u5728\u3010\u8106\u76AE\u634F\u634F\u3011\u628A\u300C${z.toyName}\u300D\u634F\u788E\u4E86\uFF0C\u5494\u5693\u58F0\u8D85\u89E3\u538B\uFF01\u6765\u89E3\u9501\u300C${O.name}\u300D\u8BD5\u8BD5 \u2728`:`\u6211\u5728\u3010\u8106\u76AE\u634F\u634F\u3011\u634F\u788E\u4E86 ${Math.max(1,r)} \u9897\u8106\u76AE\uFF08\u5DF2\u6536\u96C6 ${z.collected}/${z.totalToys} \u6B3E\uFF0C\u521A\u634F\u5B8C\u300C${z.toyName}\u300D\uFF09\u5494\u5693\u8D85\u89E3\u538B\uFF01\u4F60\u4EEC\u6700\u7231\u634F\u54EA\u4E00\u6B3E\uFF1F\u{1F95A}\u2728`,j=oa();if(j&&typeof j.interactionOpenApi=="function")try{Promise.resolve(j.interactionOpenApi({payload:{action:"post_comment",content:V},saveToAlbum:!1})).then(()=>{O?l(O.id,`\u{1F389} \u5DF2\u89E3\u9501\u300C${O.name}\u300D\uFF0C\u5FEB\u53BB\u634F\u788E\u5B83\u5427\uFF01`):i("\u{1F4AC} \u5DF2\u62C9\u8D77\u8BC4\u8BBA\u5E76\u586B\u5165\u6587\u6848\uFF0C\u53BB\u6652\u56FE\u9274\u5427\uFF01",2200)}).catch(()=>{i("\u{1F4AC} \u8BC4\u8BBA\u6846\u672A\u6253\u5F00\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21",2e3)});return}catch{}navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(V).catch(()=>{}),O?l(O.id,`\u{1F4AC} \u6587\u6848\u5DF2\u590D\u5236\uFF0C\u5DF2\u4E3A\u4F60\u89E3\u9501\u300C${O.name}\u300D\uFF01\uFF08\u5C0F\u7EA2\u4E66\u5185\u4F1A\u81EA\u52A8\u62C9\u8D77\u8BC4\u8BBA\u6846\uFF09`):i("\u{1F4AC} \u6218\u7EE9\u6587\u6848\u5DF2\u590D\u5236\uFF0C\u8BF7\u5728\u5C0F\u7EA2\u4E66\u8BC4\u8BBA\u533A\u7C98\u8D34\uFF01",2200)}function P(){p&&p.classList.contains("open")&&!g&&(g=Date.now())}function I(){if(!p||!p.classList.contains("open")||!g)return;let O=Date.now()-g;g=0,!(O<280)&&(_?c("\u{1F389} \u611F\u8C22\u5173\u6CE8\uFF01\u5DF2\u4E3A\u4F60\u89E3\u9501\u5168\u90E8 5 \u6B3E\u9650\u5B9A\u8106\u76AE\u634F\u634F"):(T(),i("\u2764\uFE0F \u611F\u8C22\u652F\u6301\uFF01\u795D\u4F60\u9897\u9897\u634F\u5F97\u8D85\u89E3\u538B~",2400)))}return window.addEventListener("blur",P),window.addEventListener("focus",I),document.addEventListener("visibilitychange",()=>{document.hidden?P():I()}),document.getElementById("btnXhsReward")?.addEventListener("click",()=>b(!1)),document.getElementById("btnXhsComment")?.addEventListener("click",()=>C(null)),document.getElementById("btnXhsFollow")?.addEventListener("click",()=>w(!1)),document.getElementById("btnXhsFollowClose")?.addEventListener("click",T),document.getElementById("btnXhsFollowUnlock")?.addEventListener("click",()=>{c("\u{1F389} \u611F\u8C22\u5173\u6CE8\uFF01\u5DF2\u89E3\u9501\u5168\u90E8 5 \u6B3E\u9650\u5B9A\u8106\u76AE\u634F\u634F")}),p?.addEventListener("click",O=>{O.target===p&&T()}),document.getElementById("btnXhsUnlockComment")?.addEventListener("click",()=>{x&&C(x)}),document.getElementById("btnXhsUnlockFollow")?.addEventListener("click",()=>{w(!0)}),document.getElementById("btnXhsUnlockReward")?.addEventListener("click",()=>{b(!0)}),document.getElementById("btnXhsUnlockClose")?.addEventListener("click",M),v?.addEventListener("click",O=>{O.target===v&&M()}),(function(){let z=new Date,V=z.getFullYear()+String(z.getMonth()+1).padStart(2,"0")+String(z.getDate()).padStart(2,"0"),j="";try{j=localStorage.getItem(am)||""}catch{}if(j!==V){try{localStorage.setItem(am,V)}catch{}setTimeout(()=>{(!v||!v.classList.contains("open"))&&!document.getElementById("catalogModal")?.classList.contains("open")&&w(!1)},550)}})(),{isUnlocked:o,openUnlockModal:A,openFollowModal:w,onToyCrushed:d,hapticShort:h,hapticSnap:u,triggerRewardAuthor:b,triggerCommentShare:C,get totalCrushed(){return r}}}var km={bouncy:{kShape:600,damp:15,vol:1,spread:.24},slow:{kShape:36,damp:250,vol:.003,spread:.21},water:{kShape:110,damp:2.5,vol:1,spread:.5}},Bv={poke:{r:.17,maxDepth:.95,floor:.08,rate:9,grip:0},pinch:{r:.18,maxDepth:1,floor:.06,rate:4.5,grip:1,spread:.66,sink:.52,hand:1.9},palm:{r:1.75,keep:.45,floor:0,rate:1.8,grip:0,plate:!0},peel:{r:.24,maxDepth:.22,floor:.06,rate:11,grip:0,peel:!0}},hm=6,kv=6,Hv=150,Hm=9,Wi=matchMedia("(pointer: coarse)").matches,Vm=Wi&&Math.min(screen.width,screen.height)>=700,Po=Wi&&!Vm,Ot=km.bouncy,Qd="bouncy",Ee="cake",bc="poke",ye={tempMode:"room",tempC:22,trayKind:"ceramic",asmrOn:!0,shake:0,allCrushedNotified:!1,dipAnim:0,lastPeelAt:0,diy:(()=>{try{return{...Sd,...JSON.parse(localStorage.getItem("nie-diy-v1")||"{}")}}catch{return{...Sd}}})()},Ro=new U;function fr(i,e,t){return Ro.set(i,e,t).project(Rt),Math.max(-.82,Math.min(.82,Ro.x*.9))}function Fc(){return ye.tempC<22?Math.max(-1,(ye.tempC-22)/26):Math.min(1,(ye.tempC-22)/14)}function Bc(){let i=Fc();return{tn:i,crackMul:1+i*.34,detachMul:1+i*.42,resistFactor:.36+i*.16,ejectBoost:1-i*.35}}var um=0;function Xn(i,e=1900){let t=document.getElementById("toast");t&&(t.textContent=i,t.classList.add("on"),clearTimeout(um),um=setTimeout(()=>t.classList.remove("on"),e))}function fp(i,e,t){let n=document.getElementById("snapRipple");if(!n)return;Ro.set(i,e,t).project(Rt);let r=(Ro.x*.5+.5)*innerWidth,s=(-Ro.y*.5+.5)*innerHeight;n.style.left=r.toFixed(1)+"px",n.style.top=s.toFixed(1)+"px",n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")}function mp(i){ye.shake=Math.min(.065,ye.shake+i)}var Nn=document.getElementById("stage"),Gi=new zl({canvas:Nn,antialias:!0,alpha:!0,preserveDrawingBuffer:!1});Gi.setPixelRatio(Math.min(devicePixelRatio,Vm?2.5:3));Gi.toneMapping=tf;Gi.toneMappingExposure=1.02;Gi.shadowMap.enabled=!0;Gi.localClippingEnabled=!0;Gi.shadowMap.type=ef;var ht=new Qr,Gm=new Me(13149310);ht.background=Gm;ht.fog=new Fl(Gm,14.5,42);var Vv=new ta(Gi);ht.environment=Uf(Vv);ht.environmentIntensity=.85;var Rt=new Rn(34,1,.1,120);Rt.position.set(0,1.9,5.9);var zr=new co(16774630,2.65);zr.position.set(-3.2,4.9,3.2);zr.castShadow=!0;zr.shadow.mapSize.set(Po?1024:2048,Po?1024:2048);Object.assign(zr.shadow.camera,{left:-4.6,right:4.6,top:4.6,bottom:-4.6,near:1,far:14});zr.shadow.bias=-4e-4;zr.shadow.normalBias=.03;zr.shadow.radius=4;ht.add(zr);var Wm=new co(16770759,.98);Wm.position.set(3.6,2.6,-3.4);ht.add(Wm);var Gv=new Yl(16774890,7031602,.28);ht.add(Gv);var dm=zf(),Wv=Ff(),Xm={uTreeGobo:{value:Wv},uTime:{value:0}},qm=new bt({color:16777215,map:dm.map,bumpMap:dm.bumpMap,bumpScale:.011,roughness:.76,clearcoat:.05,clearcoatRoughness:.65,envMapIntensity:.45});qm.onBeforeCompile=i=>{Object.assign(i.uniforms,Xm),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDeskWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDeskWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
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
    `)};var Ta=new Oe(new ri(96,96),qm);Ta.rotation.order="YXZ";Ta.rotation.x=-Math.PI*.5;Ta.rotation.y=.22;Ta.position.y=0;Ta.receiveShadow=!0;ht.add(Ta);var wi=nm(ht,Po);function gp(i,e=!1){ye.trayKind="wood";let t=document.getElementById("btnTrayLabel");t&&(t.textContent="\u6D45\u8272\u6728\u684C")}gp("wood",!0);function Xv(i){let e=(1+Math.sqrt(5))/2,t=[-1,e,0,1,e,0,-1,-e,0,1,-e,0,0,-1,e,0,1,e,0,-1,-e,0,1,-e,e,0,-1,e,0,1,-e,0,-1,-e,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];for(let r=0;r<i;r++){let s=new Map,a=[],o=(l,c)=>{let h=l<c?l*1e6+c:c*1e6+l,u=s.get(h);return u===void 0&&(u=t.length/3,t.push((t[l*3]+t[c*3])/2,(t[l*3+1]+t[c*3+1])/2,(t[l*3+2]+t[c*3+2])/2),s.set(h,u)),u};for(let l=0;l<n.length;l+=3){let c=n[l],h=n[l+1],u=n[l+2],d=o(c,h),p=o(h,u),f=o(u,c);a.push(c,d,f,h,p,d,u,f,p,d,p,f)}n=a}for(let r=0;r<t.length;r+=3){let s=Math.hypot(t[r],t[r+1],t[r+2]);t[r]/=s,t[r+1]/=s,t[r+2]/=s}return{dirs:new Float32Array(t),tris:new Uint32Array(n)}}var qv=[[-.66,.75,0],[.66,.75,0]].map(i=>{let e=Math.hypot(...i);return i.map(t=>t/e)});function jv(i,e,t){let n=1;for(let s of qv){let a=i-s[0],o=e-s[1],l=t-s[2];n+=.5*Math.max(0,1-Math.sqrt(a*a+o*o+l*l*1.6)/.42)}i*=n*1.07,e*=n*.84,t*=n*.98;let r=e+.5;return e=-.5+.625*r+.375*Math.sqrt(r*r+.015),[i,e,t]}var bn={R:1.08,H:.52,P:5,cherryW:.36,dollopW:.21,dollops:Array.from({length:6},(i,e)=>{let t=(e+.5)/6*Math.PI*2,n=[.7*Math.sin(t),.52,.7*Math.cos(t)],r=Math.hypot(...n);return n.map(s=>s/r)})};function jm(i,e,t){let n=Math.hypot(i,t);return Math.pow(Math.pow(n/bn.R,bn.P)+Math.pow(Math.abs(e)/bn.H,bn.P),-1/bn.P)}function Yv(i,e,t){let n=jm(i,e,t);if(e>0){let r=Math.acos(Math.min(1,e));r<bn.cherryW&&(n+=.3*Math.sqrt(1-(r/bn.cherryW)**2));for(let s of bn.dollops){let a=Math.acos(Math.min(1,i*s[0]+e*s[1]+t*s[2]));a<bn.dollopW&&(n+=.2*Math.sqrt(1-(a/bn.dollopW)**2))}}return[i*n,e*n,t*n]}var{dirs:be,tris:Yt}=Xv(Po?4:5),pe=be.length/3,Zv=Yt.length/3,G=new Float32Array(pe*3),bi=new Float32Array(pe*3),rn=new Float32Array(pe*3),Si=new Float32Array(pe*3),ki=new Float32Array(pe*3),ep=null,Ym=0,Sn=0,Jn=new Float32Array(pe*3),at=new Float32Array(pe*3),je=new Float32Array(pe*3),ft=new Float32Array(pe*3),ko=new Float32Array(pe);function Kv(i){let e=1/0;for(let s=0;s<pe;s++){let a=i(be[s*3],be[s*3+1],be[s*3+2]);G[s*3]=a[0],G[s*3+1]=a[1],G[s*3+2]=a[2],a[1]<e&&(e=a[1])}let t=0,n=0,r=0;for(let s=0;s<pe;s++)G[s*3+1]-=e,t+=G[s*3],n+=G[s*3+1],r+=G[s*3+2];t/=pe,n/=pe,r/=pe;for(let s=0;s<pe;s++)at[s*3]=G[s*3]-t,at[s*3+1]=G[s*3+1]-n,at[s*3+2]=G[s*3+2]-r;bi.set(G),rn.fill(0),Jn.set(at),xc=0;for(let s=0;s<tp;s++){let a=Io[s*2]*3,o=Io[s*2+1]*3;xc+=Math.hypot(at[a]-at[o],at[a+1]-at[o+1],at[a+2]-at[o+2])}xc/=tp,Sc=xp(),Si.set(G),ep=i,Ym=e,Sn=n;for(let s=0;s<pe*3;s+=3){let a=1/(Math.hypot(je[s],je[s+1],je[s+2])||1);ki[s]=je[s]*a,ki[s+1]=je[s+1]*a,ki[s+2]=je[s+2]*a}}var Io=(()=>{let i=new Set,e=[],t=(n,r)=>{let s=n<r?n*1e6+r:r*1e6+n;i.has(s)||(i.add(s),e.push(n,r))};for(let n=0;n<Yt.length;n+=3)t(Yt[n],Yt[n+1]),t(Yt[n+1],Yt[n+2]),t(Yt[n+2],Yt[n]);return new Uint32Array(e)})(),tp=Io.length/2,xc=1,Je=[],Vn=0,Sc=0;function xp(){je.fill(0);let i=0;for(let e=0;e<Zv;e++){let t=Yt[e*3]*3,n=Yt[e*3+1]*3,r=Yt[e*3+2]*3,s=G[t],a=G[t+1],o=G[t+2],l=G[n],c=G[n+1],h=G[n+2],u=G[r],d=G[r+1],p=G[r+2],f=c*p-h*d,v=h*u-l*p,m=l*d-c*u;je[t]+=f,je[t+1]+=v,je[t+2]+=m,je[n]+=d*o-p*a,je[n+1]+=p*s-u*o,je[n+2]+=u*a-d*s,je[r]+=a*h-o*c,je[r+1]+=o*l-s*h,je[r+2]+=s*c-a*l,i+=s*f+a*v+o*m}return i}function Zm(i){let e=i*i,t=pe*3;for(let b of Je){let C=b.target.x-b.c.x,P=b.target.y-b.c.y,I=b.target.z-b.c.z,O=Math.hypot(C,P,I),z=Hm*i,V=O>z?z/O:1;b.c.x+=C*V,b.c.y+=P*V,b.c.z+=I*V}let n=0,r=0,s=0,a=(Ot.gravity??kv)*i;for(let b=0;b<t;b+=3)rn[b+1]-=a,bi[b]=G[b],bi[b+1]=G[b+1],bi[b+2]=G[b+2],G[b]+=rn[b]*i,G[b+1]+=rn[b+1]*i,G[b+2]+=rn[b+2]*i,n+=G[b],r+=G[b+1],s+=G[b+2];n/=pe,r/=pe,s/=pe,Ot.fixed&&(n=0,r=Sn,s=0);let o=Math.min(1,Ot.kShape*e),l=(Ot.anchor??Hv)*e,c=-n*l,h=-s*l;for(let b=0;b<t;b+=3)G[b]+=o*(n+at[b]-G[b])+c,G[b+1]+=o*(r+at[b+1]-G[b+1]),G[b+2]+=o*(s+at[b+2]-G[b+2])+h;let u=Ot.spread/xc,p=1/(2+1/(Ot.kShape*u*u*e));for(let b=0;b<tp;b++){let C=Io[b*2]*3,P=Io[b*2+1]*3,I=(G[C]-G[P]-at[C]+at[P])*p,O=(G[C+1]-G[P+1]-at[C+1]+at[P+1])*p,z=(G[C+2]-G[P+2]-at[C+2]+at[P+2])*p;G[C]-=I,G[C+1]-=O,G[C+2]-=z,G[P]+=I,G[P+1]+=O,G[P+2]+=z}let f=xp(),v=0;for(let b=0;b<t;b++)v+=je[b]*je[b];if(Ot.plastic){let b=0;for(let P=0;P<t;P+=3)b+=Math.sqrt(je[P]*je[P]+je[P+1]*je[P+1]+je[P+2]*je[P+2]);let C=Math.max(-.004,Math.min(.004,-Ot.vol*(f-Sc*ms)/(b+1e-9)));for(let P=0;P<t;P+=3){let I=C/(Math.sqrt(je[P]*je[P]+je[P+1]*je[P+1]+je[P+2]*je[P+2])||1);G[P]+=je[P]*I,G[P+1]+=je[P+1]*I,G[P+2]+=je[P+2]*I}}else{let b=-Ot.vol*(f-Sc*ms)/(v+1e-9);for(let C=0;C<t;C++)G[C]+=b*je[C]}let m=Je.length,y=Ot.slip?1:.3;for(let b=0;b<t;b+=3){for(let P=0;P<m;P++){let I=Je[P],O=I.c,z=I.r,V=G[b]-O.x,j=G[b+1]-O.y,K=G[b+2]-O.z,Y=V*I.ax+j*I.ay+K*I.az,he=V-Y*I.ax,ue=j-Y*I.ay,q=K-Y*I.az,J=he*he+ue*ue+q*q;if(I.pinch){let H=V*I.bx+j*I.by+K*I.bz,S=V-H*I.bx,E=j-H*I.by,D=K-H*I.bz,N=z*z,L=V*V+j*j+K*K;if(H>=0?S*S+E*E+D*D>=N:L>=N)continue;let B=I.ax*I.bx+I.ay*I.by+I.az*I.bz,R=I.ax-B*I.bx,k=I.ay-B*I.by,W=I.az-B*I.bz,$=R*R+k*k+W*W,X=S*R+E*k+D*W,re=S*S+E*E+D*D-N,ne=-1;if($>1e-8&&re<0){let se=(-X+Math.sqrt(X*X-$*re))/$;H+se*B>=0&&(ne=se)}if(ne<0){let se=Y,me=se*se-(L-N);ne=me>0?-se+Math.sqrt(me):0}G[b]+=ne*I.ax,G[b+1]+=ne*I.ay,G[b+2]+=ne*I.az;continue}if(I.plate){Y<0&&(G[b]-=Y*I.ax,G[b+1]-=Y*I.ay,G[b+2]-=Y*I.az);continue}if(J>=z*z)continue;let oe=Math.sqrt(z*z-J)-Y;if(oe<=0)continue;let ee=Math.sqrt(J);if(Y>=0||oe<=z-ee||ee<1e-6)G[b]+=oe*I.ax,G[b+1]+=oe*I.ay,G[b+2]+=oe*I.az;else{let H=(z-ee)/ee;G[b]+=he*H,G[b+1]+=ue*H,G[b+2]+=q*H}}G[b+1]<0&&(G[b+1]=0,G[b]=bi[b]+(G[b]-bi[b])*y,G[b+2]=bi[b+2]+(G[b+2]-bi[b+2])*y),G[b]>1.7?G[b]=1.7:G[b]<-1.7&&(G[b]=-1.7),G[b+2]>1.66?G[b+2]=1.66:G[b+2]<-1.66&&(G[b+2]=-1.66);let C=Math.max(.05,Ar(G[b],G[b+2])-.06);G[b+1]>C&&(G[b+1]=C)}for(let b=0;b<m;b++){let C=Je[b];if(!C.grip)continue;let P=C.c;if(!C.held&&C.depth>C.maxDepth*.85){let I=[],O=[],z=C.r*C.r*.8;for(let V=0;V<t;V+=3){let j=G[V]-P.x,K=G[V+1]-P.y,Y=G[V+2]-P.z,he=j*C.ax+K*C.ay+Y*C.az;if(he<-.02||he>C.r+.06)continue;let ue=j-he*C.ax,q=K-he*C.ay,J=Y-he*C.az;ue*ue+q*q+J*J<z&&(I.push(V),O.push(j,K,Y))}C.held={idx:I,off:O}}if(C.held){let{idx:I,off:O}=C.held;for(let z=0;z<I.length;z++){let V=I[z];G[V]=Math.max(-1.7,Math.min(1.7,P.x+O[z*3])),G[V+2]=Math.max(-1.66,Math.min(1.66,P.z+O[z*3+2]));let j=Math.max(.05,Ar(G[V],G[V+2])-.06);G[V+1]=Math.max(0,Math.min(j,P.y+O[z*3+1]))}}}let x=0,g=0,_=0,A=1/i;for(let b=0;b<t;b+=3)rn[b]=(G[b]-bi[b])*A,rn[b+1]=(G[b+1]-bi[b+1])*A,rn[b+2]=(G[b+2]-bi[b+2])*A,x+=rn[b],g+=rn[b+1],_+=rn[b+2];x/=pe,g/=pe,_/=pe;let M=Math.exp(-Ot.damp*i),w=Math.exp(-1.5*i),T=0;for(let b=0;b<t;b+=3){let C=(rn[b]-x)*M,P=(rn[b+1]-g)*M,I=(rn[b+2]-_)*M;rn[b]=(x+C)*w,rn[b+1]=(g+P)*w,rn[b+2]=(_+I)*w,T+=C*C+P*P+I*I}if(Vn=Math.sqrt(T/pe),Ot.plastic){let b=0,C=0,P=0;for(let V=0;V<t;V+=3)b+=G[V],C+=G[V+1],P+=G[V+2];b/=pe,C/=pe,P/=pe,Ot.fixed&&(b=0,C=Sn,P=0);let I=1-Math.exp(-Ot.plastic*i),O=Ot.yield,z=Ot.cap||.6;for(let V=0;V<t;V+=3){let j=G[V]-b-at[V],K=G[V+1]-C-at[V+1],Y=G[V+2]-P-at[V+2],he=Math.sqrt(j*j+K*K+Y*Y);if(he>O){let ee=I*(1-O/he);at[V]+=j*ee,at[V+1]+=K*ee,at[V+2]+=Y*ee}let ue=at[V]-Jn[V],q=at[V+1]-Jn[V+1],J=at[V+2]-Jn[V+2],oe=Math.sqrt(ue*ue+q*q+J*J);if(oe>z){let ee=z/oe;at[V]=Jn[V]+ue*ee,at[V+1]=Jn[V+1]+q*ee,at[V+2]=Jn[V+2]+J*ee}}}}var Cd=null;function Jv(){if(Cd)return Cd;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=t.createImageData(i,i),r=n.data,s=[250,217,160],a=[255,249,240],o=[255,190,205],l=[226,60,84],c=(u,d,p)=>[u[0]+(d[0]-u[0])*p,u[1]+(d[1]-u[1])*p,u[2]+(d[2]-u[2])*p],h=(u,d,p)=>{let f=Math.min(1,Math.max(0,(p-u)/(d-u)));return f*f*(3-2*f)};for(let u=0;u<i;u++)for(let d=0;d<i;d++){let p=((d+.5)/i-.5)*2,f=(.5-(u+.5)/i)*2,v=Math.hypot(p,f)||1e-6,m=Math.min(v,1)*Math.PI,y=Math.sin(m),x=y*p/v,g=y*f/v,_=Math.cos(m),A=jm(x,g,_),M=A*g/bn.H,w=Math.atan2(x,_),T=.5-.42*Math.pow(.5+.5*Math.cos(w*7+Math.PI),2),b=c(s,a,h(T-.03,T+.03,M));if(g>0){for(let I of bn.dollops){let O=Math.acos(Math.min(1,x*I[0]+g*I[1]+_*I[2]));b=c(b,o,1-h(bn.dollopW+.015,bn.dollopW+.05,O))}let P=Math.acos(Math.min(1,g));b=c(b,l,1-h(bn.cherryW+.015,bn.cherryW+.05,P))}let C=(u*i+d)*4;r[C]=b[0],r[C+1]=b[1],r[C+2]=b[2],r[C+3]=255}return t.putImageData(n,0,0),Cd=e}function $v(i){let t=document.createElement("canvas");t.width=t.height=2048;let n=t.getContext("2d"),r=2048*.5/Math.PI,s=(h,u,d)=>{let p=Math.hypot(h,u,d);h/=p,u/=p,d/=p;let f=Math.acos(d),v=Math.hypot(h,u)||1;return[(.5+h/v*f/Math.PI*.5)*2048,(1-(.5+u/v*f/Math.PI*.5))*2048]},a=(h,u,d,p,f)=>{let v=n.createRadialGradient(h,u,0,h,u,d);v.addColorStop(0,p),v.addColorStop(1,f),n.fillStyle=v,n.beginPath(),n.arc(h,u,d,0,7),n.fill()};n.imageSmoothingQuality="high",n.drawImage(Jv(),0,0,2048,2048);for(let h of[-1,1]){let[u,d]=s(h*.5,-.19,1);if(a(u,d,(i?.2:.15)*r,`rgba(255,120,150,${i?.85:.6})`,"rgba(255,120,150,0)"),[u,d]=s(h*.27,-.06,1),i){let p=.075*r;n.strokeStyle="#4a3228",n.lineWidth=.032*r,n.lineCap=n.lineJoin="round",n.beginPath(),n.moveTo(u+h*p,d-p),n.lineTo(u-h*p*.7,d),n.lineTo(u+h*p,d+p),n.stroke()}else n.fillStyle="#4a3228",n.beginPath(),n.ellipse(u,d,.062*r,.078*r,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(u-.02*r,d-.03*r,.025*r,0,7),n.fill(),n.beginPath(),n.arc(u+.023*r,d+.027*r,.011*r,0,7),n.fill()}let[o,l]=s(0,-.18,1);if(i)n.fillStyle="#d9707e",n.beginPath(),n.ellipse(o,l+.01*r,.036*r,.046*r,0,0,7),n.fill();else{n.strokeStyle="#6b4636",n.lineWidth=.02*r,n.lineCap="round";for(let h of[-1,1])n.beginPath(),n.arc(o+h*.04*r,l-.02*r,.04*r,0,Math.PI),n.stroke()}let c=new Mt(t);return c.colorSpace=ut,c.anisotropy=8,c}function Qv(i){let t=document.createElement("canvas");t.width=t.height=2048;let n=t.getContext("2d"),r=2048*.5/Math.PI,s=(h,u,d)=>{let p=Math.hypot(h,u,d);h/=p,u/=p,d/=p;let f=Math.acos(d),v=Math.hypot(h,u)||1;return[(.5+h/v*f/Math.PI*.5)*2048,(1-(.5+u/v*f/Math.PI*.5))*2048]},a=(h,u,d,p,f)=>{let v=n.createRadialGradient(h,u,0,h,u,d);v.addColorStop(0,p),v.addColorStop(1,f),n.fillStyle=v,n.beginPath(),n.arc(h,u,d,0,7),n.fill()};n.fillStyle="#ffeedb",n.fillRect(0,0,2048,2048),a(2048/2,2048*.56,2048*.3,"rgba(255,250,244,.9)","rgba(255,250,244,0)");for(let h of[-1,1]){let[u,d]=s(h*.66,.75,0);if(n.save(),n.translate(u,d),n.rotate(Math.atan2(d-2048/2,u-2048/2)),n.fillStyle=n.strokeStyle="#f9a8b8",n.lineWidth=.03*r,n.lineJoin="round",n.beginPath(),n.moveTo(-.09*r,0),n.lineTo(-.27*r,.21*r),n.lineTo(-.27*r,-.21*r),n.closePath(),n.fill(),n.stroke(),n.restore(),[u,d]=s(h*.52,.1,1),a(u,d,(i?.22:.17)*r,`rgba(255,120,150,${i?.85:.6})`,"rgba(255,120,150,0)"),[u,d]=s(h*.3,.36,1),i){let p=.085*r;n.strokeStyle="#4a3228",n.lineWidth=.034*r,n.lineCap=n.lineJoin="round",n.beginPath(),n.moveTo(u+h*p,d-p),n.lineTo(u-h*p*.7,d),n.lineTo(u+h*p,d+p),n.stroke()}else n.fillStyle="#4a3228",n.beginPath(),n.ellipse(u,d,.07*r,.088*r,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(u-.022*r,d-.034*r,.028*r,0,7),n.fill(),n.beginPath(),n.arc(u+.026*r,d+.03*r,.012*r,0,7),n.fill()}let[o,l]=s(0,.2,1);if(n.fillStyle="#ee8fa2",n.strokeStyle="#ee8fa2",n.lineWidth=.016*r,n.lineJoin="round",n.beginPath(),n.moveTo(o-.042*r,l-.024*r),n.lineTo(o+.042*r,l-.024*r),n.lineTo(o,l+.028*r),n.closePath(),n.fill(),n.stroke(),i)n.fillStyle="#d9707e",n.beginPath(),n.ellipse(o,l+.115*r,.04*r,.052*r,0,0,7),n.fill();else{n.strokeStyle="#6b4636",n.lineWidth=.02*r,n.lineCap="round";for(let h of[-1,1])n.beginPath(),n.arc(o+h*.045*r,l+.045*r,.045*r,0,Math.PI),n.stroke()}let c=new Mt(t);return c.colorSpace=ut,c.anisotropy=8,c}var Bn=new Float32Array(pe),sr=new Float32Array(pe),li=new Float32Array(pe*3),Ht=new dt;Ht.setAttribute("colDir",new rt(li,3).setUsage(tn));Ht.setAttribute("knead",new rt(sr,1).setUsage(tn));Ht.setAttribute("stain",new rt(Bn,1).setUsage(tn));Ht.setAttribute("position",new rt(G,3).setUsage(tn));Ht.setAttribute("normal",new rt(ft,3).setUsage(tn));Ht.setAttribute("press",new rt(ko,1).setUsage(tn));Ht.setAttribute("restDir",new rt(be,3));Ht.setIndex(new rt(Yt,1));Ht.boundingSphere=new dn(new U(0,.8,0),4);var Vi={faceA:{value:null},faceB:{value:null},faceMix:{value:0},pressTint:{value:new U(.93,.66,.68)},stainCol:{value:new U(1,.36,.02)},holes:{value:[new gt(0,0,1,2),new gt(0,0,1,2),new gt(0,0,1,2)]}},oi=new bt({roughness:.4,clearcoat:.35,clearcoatRoughness:.4,sheen:.7,sheenColor:new Me(16767458),sheenRoughness:.5});oi.onBeforeCompile=i=>{Object.assign(i.uniforms,Vi),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
vColDir = colDir;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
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
    `)};var ey={bouncy:{roughness:.4,clearcoat:.35,clearcoatRoughness:.4},slow:{roughness:.62,clearcoat:.05,clearcoatRoughness:.6},water:{roughness:.12,clearcoat:1,clearcoatRoughness:.06}},ur=new Oe(Ht,oi);ur.castShadow=!0;ur.receiveShadow=!0;ur.frustumCulled=!1;ht.add(ur);function Km(){let i=0,e=0,t=0;for(let n=0;n<pe*3;n+=3)i+=G[n],e+=G[n+1],t+=G[n+2];i/=pe,e/=pe,t/=pe;for(let n=0,r=0;n<pe*3;n+=3,r++){let s=1/(Math.hypot(je[n],je[n+1],je[n+2])||1);ft[n]=je[n]*s,ft[n+1]=je[n+1]*s,ft[n+2]=je[n+2]*s;let a=(i+at[n]-G[n])*ft[n]+(e+at[n+1]-G[n+1])*ft[n+1]+(t+at[n+2]-G[n+2])*ft[n+2];ko[r]=a>0?Math.min(1,a*2.2):0}Ht.attributes.press.needsUpdate=!0,Ht.attributes.position.needsUpdate=!0,Ht.attributes.normal.needsUpdate=!0}var zt=(()=>{Nn.addEventListener("pointerdown",oy);let i=new ic(Rt,Nn);return i.target.set(0,.25,0),i.enablePan=!1,i.enableDamping=!0,i.minDistance=3.5,i.maxDistance=13,i.maxPolarAngle=Math.PI*.472,i.minPolarAngle=.08,i.update(),i})(),Pr=new ho,pm=new ce,dr=new Map,ty=new to(1,6,16,40).translate(0,-3,0),ny=new ai(1,1,.07,72).translate(0,-.035,0),Jm=new U(0,1,0),fo=new U,iy=new bt({color:16770006,transparent:!0,opacity:.42,roughness:.25,depthWrite:!1}),ry=new bt({color:16777215,transparent:!0,opacity:.22,roughness:.08,depthWrite:!1,side:Zn}),sy=0,ay=!1;function np(i){let e=Nn.getBoundingClientRect();pm.set((i.clientX-e.left)/e.width*2-1,-(i.clientY-e.top)/e.height*2+1),Pr.setFromCamera(pm,Rt)}function lc(i,e,t,n,r,s){let a={touch:i,off:e,r:n.r,floor:n.floor,plate:!!n.plate,depth:0,maxDepth:r,rate:n.rate,grip:n.grip,held:null,pinch:s||null,bx:0,by:1,bz:0,cfg:n,ax:t.x,ay:t.y,az:t.z,c:new U,target:new U,mesh:new Oe(n.plate?ny:ty,n.plate?ry:iy)};a.plate?a.mesh.scale.set(n.r,1,n.r):a.mesh.scale.setScalar(n.r*.97),a.mesh.quaternion.setFromUnitVectors(Jm,t),a.mesh.renderOrder=2,a.mesh.visible=ay,ip(a),a.c.copy(a.target),ip(a),ht.add(a.mesh),Je.push(a),i.list.push(a)}function ip(i){if(i.pinch){let{sg:s,s:a,n:o}=i.pinch,l=i.touch.anchor,c=i.cfg,h=s*(c.spread-(c.spread-i.r-.035)*i.depth),u=i.r-c.sink*Math.min(1,i.depth*2.2);i.target.set(l.x+a.x*h+o.x*u,l.y+a.y*h+o.y*u,l.z+a.z*h+o.z*u),i.target.y<i.r+i.floor&&(i.target.y=i.r+i.floor),fo.set(l.x+o.x*c.hand-i.c.x,l.y+o.y*c.hand-i.c.y,l.z+o.z*c.hand-i.c.z).normalize(),i.bx=fo.x,i.by=fo.y,i.bz=fo.z,i.mesh.quaternion.setFromUnitVectors(Jm,fo.negate());return}let e=i.touch,t=i.plate?0:i.r,n=i.depth-t;if(i.target.set(e.anchor.x+i.off.x+i.ax*n,e.anchor.y+i.off.y+i.ay*n,e.anchor.z+i.off.z+i.az*n),i.plate)return;let r=i.r+i.floor;i.target.y<r&&(i.target.y=r)}var z2=new ho,fm=new U;function oy(i){if(i.button>0)return;np(i);let e=!!Re[Ee].fluid,t=e?dy(Pr.ray):Pr.intersectObject(ur)[0];if(!t){if(Re[Ee].wax&&cp(Pr.ray)){zt.enabled=!1;try{Nn.setPointerCapture(i.pointerId)}catch{}dr.set(i.pointerId,{traySweep:!0,list:[]}),Ie.wake()}return}zt.enabled=!1;try{Nn.setPointerCapture(i.pointerId)}catch{}let n=bc;dr.size>=2&&n!=="palm"&&n!=="peel"&&(n="palm");let r=Bv[n],s=Re[Ee].size;if(Re[Ee].pressK&&(r={...r,rate:r.rate*Re[Ee].pressK}),s){r={...r};for(let h of["r","maxDepth","floor","spread","sink","hand"])r[h]&&(r[h]*=s)}let a={t0:t.distance,anchor:t.point.clone(),home:t.point.clone(),lastPt:t.point.clone(),reach:r.grip?e?2.2:.9:99,peel:!!r.peel,list:[]};dr.set(i.pointerId,a);let o=new U;if(n==="peel"){let h=(t.normal||t.face.normal).clone().normalize();lc(a,o,h.clone().negate(),r,r.maxDepth),Re[Ee].wax&&wp(t.point,h,null)}else if(n==="poke"){let h=(t.normal||t.face.normal).clone().normalize();lc(a,o,h.negate(),r,r.maxDepth*(Re[Ee].pokeK||1))}else if(n==="pinch"){let h=(t.normal||t.face.normal).clone().normalize(),u=new U().setFromMatrixColumn(Rt.matrixWorld,1);u.addScaledVector(h,-u.dot(h)),u.lengthSq()<.01&&u.setFromMatrixColumn(Rt.matrixWorld,0).addScaledVector(h,-u.dot(h)),u.normalize();for(let d of[1,-1])lc(a,o,u.clone().multiplyScalar(-d),r,r.maxDepth,{sg:d,s:u,n:h});e||(a.fixed=!0)}else{let h=e?ae:G,u=e?Te.n:pe,d=0,p=0;for(let g=0;g<u*3;g+=3)d+=h[g],p+=h[g+2];let f=new U(d/u,0,p/u).sub(t.point),v=f.length();f.normalize();let m=1/0;for(let g=0;g<u*3;g+=3){let _=h[g]*f.x+h[g+1]*f.y+h[g+2]*f.z;_<m&&(m=_)}let y=m-t.point.dot(f),x=(v-y)*(1-r.keep);a.fixed=!0,lc(a,f.clone().multiplyScalar(y),f,r,x)}Nn.style.cursor="grabbing",sy++,navigator.vibrate?.(8);let l=Re[Ee].sound,c=fr(t.point.x,t.point.y,t.point.z);e||l==="gel"?Ie.slimePress():Re[Ee].wax||l==="crisp"||l==="fizz"||l==="sponge"?Ie.wake():Ie.press(c),Ie.pouchCrinkle(n==="palm"?.95:.72,c)}function ly(i){let e=dr.get(i.pointerId);if(!e)return;if(e.traySweep){np(i),cp(Pr.ray);return}if(e.fixed)return;if(np(i),fm.copy(e.anchor),Pr.ray.at(e.t0,e.anchor),e.peel&&Re[Ee].wax){let n=Pr.intersectObject(ur)[0];if(n){let r=e.anchor.clone().sub(fm);wp(n.point,(n.normal||n.face.normal).clone().normalize(),r)}else cp(Pr.ray)}let t=e.anchor.distanceTo(e.home);t>e.reach&&e.anchor.lerp(e.home,1-e.reach/t)}function $m(i){let e=dr.get(i.pointerId);if(!e)return;for(let n of e.list)ht.remove(n.mesh),Je.splice(Je.indexOf(n),1);if(dr.delete(i.pointerId),dr.size||(zt.enabled=!0,Nn.style.cursor="grab"),e.traySweep||e.peel)return;let t=e.anchor?fr(e.anchor.x,e.anchor.y,e.anchor.z):0;Re[Ee].fluid||Re[Ee].sound==="gel"||Re[Ee].sound==="sponge"?Ie.slimeRelease():Re[Ee].wax||Re[Ee].sound==="crisp"||Re[Ee].sound==="fizz"||Ie.release(t),Ie.pouchCrinkle(.45,t)}Nn.addEventListener("pointermove",ly);Nn.addEventListener("pointerup",$m);Nn.addEventListener("pointercancel",$m);Nn.addEventListener("contextmenu",i=>i.preventDefault());for(let i of document.querySelectorAll("#tools button"))i.onclick=()=>{bc=i.dataset.tool,Oc("tool"),document.querySelectorAll("#tools button").forEach(e=>e.classList.toggle("on",e===i)),bc==="peel"&&Re[Ee].wax&&Xn("\u6CBF\u8721\u58F3\u8868\u9762\u6ED1\u52A8\uFF0C\u628A\u8106\u76AE\u6574\u7247\u6380\u4E0B\u6765")};for(let i of document.querySelectorAll("#feel button"))i.onclick=()=>{Qd=i.dataset.feel,pp(),document.querySelectorAll("#feel button").forEach(e=>e.classList.toggle("on",e===i))};var Ie=(()=>{let i,e,t,n,r=!0,s=null,a=null,o=null,l=null,c=null,h=null,u=null,d=1,p=5200,f=document.getElementById("sound"),v='<svg class="ico" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9.5 9.5 0 0 1 0 13.6"/></svg>',m='<svg class="ico" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6"/><path d="M16 9l6 6"/></svg>';f.onclick=()=>{r=!r,f.innerHTML=r?v:m,!r&&e&&(e.gain.value=0),!r&&b&&(b.gain.cancelScheduledValues(0),b.gain.value=0),h&&i&&h.gain.setTargetAtTime(r?1:1e-4,i.currentTime,.02)};function y(H){let S=Math.floor(H.sampleRate*.18),E=H.createBuffer(2,S,H.sampleRate);for(let D=0;D<2;D++){let N=E.getChannelData(D);for(let L=0;L<S;L++){let B=Math.pow(1-L/S,3.2),R=L<400?.55:1;N[L]=(Math.random()*2-1)*B*R*.45}}return E}function x(){if(!i||!a||!c)return;let H=i.currentTime;a.gain.setTargetAtTime(ye.asmrOn?4:0,H,.05),c.gain.setTargetAtTime(ye.asmrOn?.2:0,H,.05)}function g(H,S=0){if(!(!i||!s))if(ye.asmrOn&&typeof i.createStereoPanner=="function"&&Math.abs(S)>.01){let E=i.createStereoPanner();E.pan.value=Math.max(-.88,Math.min(.88,S)),H.connect(E).connect(s)}else H.connect(s)}function _(){if(i)return;i=new(window.AudioContext||window.webkitAudioContext);let H=i.createBuffer(1,i.sampleRate*2,i.sampleRate),S=H.getChannelData(0);for(let D=0;D<S.length;D++)S[D]=Math.random()*2-1;n=H,s=i.createGain(),a=i.createBiquadFilter(),a.type="peaking",a.frequency.value=4300,a.Q.value=.9,a.gain.value=ye.asmrOn?4:0,o=i.createDynamicsCompressor(),o.threshold.value=-10,o.knee.value=12,o.ratio.value=4,o.attack.value=.003,o.release.value=.14,h=i.createGain(),h.gain.value=r?1:1e-4,l=i.createConvolver(),l.buffer=y(i),c=i.createGain(),c.gain.value=ye.asmrOn?.2:0,s.connect(a).connect(o),o.connect(h),o.connect(l).connect(c).connect(h),h.connect(i.destination);try{u=i.createMediaStreamDestination(),h.connect(u)}catch{u=null}let E=i.createBufferSource();E.buffer=H,E.loop=!0,t=i.createBiquadFilter(),t.type="bandpass",t.frequency.value=600,t.Q.value=1.4,e=i.createGain(),e.gain.value=0,E.connect(t).connect(e).connect(s),E.start(),P()}let A=window.NIE_SOUNDS,M={},w="wax",T=0,b=null,C=0;function P(){if(M={},b=null,O=null,z=null,!A)return;let H=i,S=M;for(let E in A.meta)A.load(E).then(D=>new Promise((N,L)=>{let B=H.decodeAudioData(D,N,L);B&&B.catch&&B.catch(()=>{})})).then(D=>{i===H&&(S[E]=D)}).catch(()=>{})}function I(H,S,E=.4,D=0,N=0,L=0,B=1,R=null,k=0){let W=M[H];if(!W||!r||!i)return!1;let $=A.meta[H].on,X=$[Math.random()*$.length|0],re=N||.85+Math.random()*.4,ne=L||Math.min(X[1],E),se=i.currentTime+D,me=S/Math.max(.06,X[2]),fe=i.createBufferSource(),xe=i.createGain();fe.buffer=W;try{fe.playbackRate.setValueAtTime(re,se),B!==1&&fe.playbackRate.linearRampToValueAtTime(re*B,se+ne/re)}catch{try{fe.playbackRate.value=re}catch{}}return xe.gain.setValueAtTime(me,se),xe.gain.setValueAtTime(me,se+ne/re*.7),xe.gain.linearRampToValueAtTime(1e-4,se+ne/re),fe.connect(xe),R?xe.connect(R):g(xe,k),fe.start(se,X[0],ne+.02),!0}let O=null,z=null,V=0;function j(H=0){let S=i.createBiquadFilter();S.type="lowpass",S.frequency.value=p,S.Q.value=.65;let E=i.createBiquadFilter();return E.type="lowshelf",E.frequency.value=420,E.gain.value=p>6e3?3.5:7,S.connect(E),g(E,H),S}function K(H,S,E,D,N=0){if(!r||!i)return;let L=i.createOscillator(),B=i.createGain(),R=i.currentTime;L.frequency.setValueAtTime(H,R),L.frequency.exponentialRampToValueAtTime(S,R+D),B.gain.setValueAtTime(E,R),B.gain.exponentialRampToValueAtTime(.001,R+D),L.connect(B),g(B,N),L.start(R),L.stop(R+D)}let Y=null,he=0,ue=0,q=0,J=0;function oe(H,S,E,D,N){if(!r||!i)return;Y||(Y=i.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=7e3,Y.connect(s));let L=i.createOscillator(),B=i.createGain(),R=Math.max(H,i.currentTime);L.frequency.setValueAtTime(S,R),L.frequency.exponentialRampToValueAtTime(S*(1+N),R+E),B.gain.setValueAtTime(1e-4,R),B.gain.exponentialRampToValueAtTime(D,R+.001),B.gain.exponentialRampToValueAtTime(1e-4,R+E),L.connect(B).connect(Y),L.start(R),L.stop(R+E+.01),he++}function ee(H,S,E=0,D=1){if(!r||!i)return;let N=i.currentTime+E,L=Math.round((8+8*S)*Math.sqrt(D)),B=(.11+.07*S)*D;for(let R=0;R<L;R++){let k=R/(L-1),$=(700+1500*(H?1-k:k))*(.8+Math.random()*.4);oe(N+k*B+Math.random()*.012,$,.008+Math.random()*.012,(.05+.07*Math.random())*(.6+.5*S),.25+Math.random()*.5)}}return{setTempNorm(H){d=1-H*.17,p=Math.max(2600,Math.min(9200,5200-H*2600))},setAsmr(H){ye.asmrOn=H,x()},getStream(){return _(),u?u.stream:null},slimePress(){_(),i.resume(),ue=i.currentTime+.45},slimeRelease(){!r||!i||I("slime",.5,.45)||(ee(!1,.5),oe(i.currentTime+.14,900+Math.random()*200,.022,.24,1.2))},slimeMove(H,S,E){if(!r||!i||(e.gain.setTargetAtTime(0,i.currentTime,.03),E||i.currentTime<ue))return;if(M.slime){let L=Math.min(7,Math.max(0,H-.035)*22)*S;Math.random()<L&&I("slime",.22+Math.random()*.14,.3);return}let N=Math.min(45,Math.max(0,H-.035)*140)*S;N=Math.floor(N)+(Math.random()<N%1?1:0);for(let L=0;L<N;L++)oe(i.currentTime+Math.random()*S,800+Math.random()*1800,.007+Math.random()*.011,.03+Math.random()*.05,.2+Math.random()*.5)},get bubbles(){return he},wake(){_(),i.state!=="running"&&i.resume()},get started(){return!!i},revive(){try{i&&i.close()}catch{}i=null,Y=null,e=null,t=null,ue=0,s=a=o=l=c=h=u=null,_(),i.state!=="running"&&i.resume()},crack(H,S,E=0){if(!r||!i)return;if(w==="soap"&&M.soap){let B=i.currentTime;if(B-T<.03)return;T=B,I("soap",(S?.5:.3)*(.6+Math.random()*.6),.13,0,0,0,1,null,E),q++;return}if(w==="beads"&&M.pop){let B=i.currentTime;if(B<T)return;T=B+.012+Math.random()*.022,I("pop",(S?.4:.26)*(.6+Math.random()*.7),.12,0,0,.09,1,null,E),q++;return}let D=1;if(w==="wax"&&M.crack1&&M.crack2&&(S||i.currentTime-T>.035)){T=i.currentTime;let B=Math.min(6,2+H+(S?1:0)),R=(.98+Math.random()*.16)*d,k=j(E),W=0;for(let $=0;$<B;$++)I(Math.random()<.5?"crack1":"crack2",(S?.62:.42)*(1-.1*$)*(.7+Math.random()*.5),.16,W,R-.055*$,0,.82,k),W+=.013+Math.random()*.024;I("shatter",S?.64:.26,.3,.012,(S?.92:.8)*d,0,.85,k),D=d>1.05?.42:.3}let N=i.currentTime,L=Math.min(7,1+H+(S?2:0));for(let B=0;B<L;B++){let R=N+B*(.008+Math.random()*.026),k=.005+Math.random()*.011,W=i.createBufferSource(),$=i.createBiquadFilter(),X=i.createGain();W.buffer=n,$.type="highpass",$.frequency.value=(2200+Math.random()*3800)*d,X.gain.setValueAtTime(D*(S?.36:.2)*(.6+Math.random()*.6),R),X.gain.exponentialRampToValueAtTime(.001,R+k),W.connect($).connect(X),g(X,E),W.start(R,Math.random()*1.8,k+.01)}q+=L},peel(H=0){if(!r||!i)return;let S=j(H);if(M.crack1&&M.crack2){let B=(1.12+Math.random()*.18)*d;I("crack1",.46,.11,0,B,0,.92,S),I("crack2",.34,.1,.024,B*.94,0,.88,S)}let E=i.currentTime,D=i.createBufferSource(),N=i.createBiquadFilter(),L=i.createGain();D.buffer=n,N.type="bandpass",N.frequency.value=4600*d,N.Q.value=1.6,L.gain.setValueAtTime(.24,E),L.gain.exponentialRampToValueAtTime(.001,E+.055),D.connect(N).connect(L),g(L,H),D.start(E,Math.random()*1.5,.06)},shardBounce(H=0,S=1.2,E="ceramic"){if(!r||!i)return;let D=i.currentTime;if(D-C<.024)return;C=D;let N=Math.min(.24,Math.max(.03,S*.075));if(E==="ceramic"){let L=(2400+Math.random()*1600)*d,B=i.createOscillator(),R=i.createOscillator(),k=i.createGain();B.type="sine",R.type="triangle",B.frequency.setValueAtTime(L,D),R.frequency.setValueAtTime(L*1.63,D),k.gain.setValueAtTime(N*.85,D),k.gain.exponentialRampToValueAtTime(8e-4,D+.048),B.connect(k),R.connect(k),g(k,H),B.start(D),R.start(D),B.stop(D+.052),R.stop(D+.052)}else if(E==="wood"){let L=680+Math.random()*420,B=i.createOscillator(),R=i.createGain();B.type="triangle",B.frequency.setValueAtTime(L,D),B.frequency.exponentialRampToValueAtTime(L*.65,D+.042),R.gain.setValueAtTime(N*.95,D),R.gain.exponentialRampToValueAtTime(8e-4,D+.045),B.connect(R),g(R,H),B.start(D),B.stop(D+.048)}else{let L=i.createBufferSource(),B=i.createBiquadFilter(),R=i.createGain();L.buffer=n,B.type="lowpass",B.frequency.value=950,R.gain.setValueAtTime(N*.6,D),R.gain.exponentialRampToValueAtTime(8e-4,D+.025),L.connect(B).connect(R),g(R,H),L.start(D,Math.random(),.03)}},chill(){if(_(),!r||!i)return;i.resume();let H=i.currentTime;[1318.5,1760,2093,2637].forEach((S,E)=>{let D=i.createOscillator(),N=i.createGain();D.type="sine",D.frequency.setValueAtTime(S,H+E*.055),N.gain.setValueAtTime(1e-4,H+E*.055),N.gain.linearRampToValueAtTime(.08,H+E*.055+.012),N.gain.exponentialRampToValueAtTime(5e-4,H+E*.055+.36),D.connect(N),g(N,(E-1.5)*.35),D.start(H+E*.055),D.stop(H+E*.055+.38)})},dip(){if(_(),!r||!i)return;i.resume();let H=i.currentTime,S=i.createBufferSource(),E=i.createBiquadFilter(),D=i.createGain();S.buffer=n,E.type="bandpass",E.Q.value=2.4,E.frequency.setValueAtTime(360,H),E.frequency.exponentialRampToValueAtTime(1400,H+.28),E.frequency.exponentialRampToValueAtTime(520,H+.65),D.gain.setValueAtTime(.001,H),D.gain.linearRampToValueAtTime(.18,H+.16),D.gain.exponentialRampToValueAtTime(.001,H+.68),S.connect(E).connect(D),g(D,0),S.start(H,0,.7)},allCrushed(){if(!r||!i)return;let H=i.currentTime;[880,1108.7,1318.5].forEach((S,E)=>{let D=i.createOscillator(),N=i.createGain();D.type="sine",D.frequency.setValueAtTime(S,H+E*.07),N.gain.setValueAtTime(.06,H+E*.07),N.gain.exponentialRampToValueAtTime(6e-4,H+E*.07+.45),D.connect(N),g(N,(E-1)*.3),D.start(H+E*.07),D.stop(H+E*.07+.48)})},get cracks(){return q},set kit(H){w=H},get samples(){return Object.keys(M)},fizzOpen(){if(!r||!i||!M.fizz)return;let H=i.currentTime;if(H-V<.2)return;V=H,z||(z=b=i.createGain(),z.connect(s)),z.gain.value=1;let S=i.createBufferSource(),E=i.createGain();S.buffer=M.fizz,S.loop=!0,E.gain.setValueAtTime(1e-4,H),E.gain.linearRampToValueAtTime(5.6,H+.04),E.gain.setTargetAtTime(0,H+.06,1.05),S.connect(E).connect(z),S.start(H,Math.random()*4),S.stop(H+5.2)},fizz(H,S,E){if(!r||!i)return;let D=Math.min(260,H*.45)*S;D=Math.floor(D)+(Math.random()<D%1?1:0);for(let L=0;L<D;L++)oe(i.currentTime+Math.random()*S,2200+Math.random()*5200,.003+Math.random()*.007,.018+Math.random()*.03,.15);let N=Math.min(26,H*.04)*S;N=Math.floor(N)+(Math.random()<N%1?1:0);for(let L=0;L<N;L++)oe(i.currentTime+Math.random()*S,500+Math.random()*900,.012+Math.random()*.02,.1+Math.random()*.1,.6)},crunch(H,S){if(!r||!i)return;let E=Math.min(120,Math.max(0,H-.02)*110)*S;E=Math.floor(E)+(Math.random()<E%1?1:0);for(let D=0;D<E;D++)this.crack(0,!1,(Math.random()-.5)*.5)},get _dbg(){return{ctx:i,wet:Y}},press(H=0){_(),i.resume(),J=i.currentTime},release(H=0){if(!i)return;let S=Math.min(1,(i.currentTime-J)/.55),E=.12+.88*S*S;I("squish",.34*E,0,0,1.05+Math.random()*.2,.1,1,null,H)||K(210,420,.12*E,.07,H)},pouchCrinkle(H=.7,S=0){if(!r||!i||!n)return;let E=i.currentTime,D=Math.max(2,Math.min(6,Math.round(2+H*4)));for(let N=0;N<D;N++){let L=E+N*(.008+Math.random()*.022),B=.006+Math.random()*.014,R=i.createBufferSource(),k=i.createBiquadFilter(),W=i.createBiquadFilter(),$=i.createGain();R.buffer=n,k.type="bandpass",k.frequency.value=3400+Math.random()*5200,k.Q.value=3.2+Math.random()*3.8,W.type="highpass",W.frequency.value=2200;let X=(.045+Math.random()*.055)*H*(1-N*.1);$.gain.setValueAtTime(1e-4,L),$.gain.linearRampToValueAtTime(X,L+.0012),$.gain.exponentialRampToValueAtTime(4e-4,L+B),R.connect(W).connect(k).connect($),g($,Math.max(-.85,Math.min(.85,S+(Math.random()-.5)*.24))),R.start(L,Math.random()*1.6,B+.012)}},pouchRustle(H,S,E=0){if(!r||!i||!n||H<.08)return;let N=Math.min(26,(H-.08)*14)*S;if(Math.random()>=N)return;let L=i.currentTime,B=.01+Math.random()*.018,R=i.createBufferSource(),k=i.createBiquadFilter(),W=i.createGain();R.buffer=n,k.type="bandpass",k.frequency.value=4100+Math.random()*4400,k.Q.value=2.6+Math.random()*3.2;let $=Math.min(.075,.018+H*.022)*(.7+Math.random()*.5);W.gain.setValueAtTime(1e-4,L),W.gain.linearRampToValueAtTime($,L+.002),W.gain.exponentialRampToValueAtTime(4e-4,L+B),R.connect(k).connect(W),g(W,Math.max(-.85,Math.min(.85,E+(Math.random()-.5)*.2))),R.start(L,Math.random()*1.6,B+.01)},update(H){if(!i||!r)return;let S=i.currentTime;e.gain.setTargetAtTime(0,S,.04),t.frequency.setTargetAtTime(380+Math.min(H,3)*420,S,.05)}}})(),Lo=!1;document.addEventListener("visibilitychange",()=>{document.hidden&&(Lo=!0)});addEventListener("pagehide",()=>{Lo=!0});addEventListener("blur",()=>{Wi&&(Lo=!0)});for(let i of["pointerdown","touchend","click","keydown"])addEventListener(i,()=>{Lo&&Ie.started?(Lo=!1,Ie.revive()):Ie.wake()},{capture:!0,passive:!0});for(let i of["contextmenu","selectstart","dragstart"])document.addEventListener(i,e=>e.preventDefault());Nn.addEventListener("touchstart",i=>i.preventDefault(),{passive:!1});document.getElementById("toyTitle").addEventListener("click",()=>document.body.classList.add("clean"));document.getElementById("cleanExit").addEventListener("click",()=>document.body.classList.remove("clean"));function Ho(){let i=innerWidth,e=innerHeight;Gi.setSize(i,e,!1),Rt.aspect=i/e;let t=i/e;Rt.fov=t<.65?46:t<.95?40:34,Rt.updateProjectionMatrix()}addEventListener("resize",Ho);Ho();var Pd=performance.now(),di=!1,Id=new U;function rp(i){if(!di){Pd=i,requestAnimationFrame(rp);return}let e=Math.min((i-Pd)/1e3,1/30);Pd=i,Xm.uTime.value=i*.001,window.__manual||Qm(e),zt.update(),O_(i),ye.shake>5e-4?(Id.set((Math.random()-.5)*ye.shake,(Math.random()-.5)*ye.shake,(Math.random()-.5)*ye.shake*.5),Rt.position.add(Id),Gi.render(ht,Rt),Rt.position.sub(Id),ye.shake*=Math.exp(-18*e)):(ye.shake=0,Gi.render(ht,Rt)),requestAnimationFrame(rp)}function Qm(i){if(i>0){let e=Bc(),t=!!Re[Ee].wax;if(ye.tempMode==="chilled"&&Je.length>0&&ye.tempC<16&&(ye.tempC=Math.min(16,ye.tempC+i*.42),Ie.setTempNorm(Fc()),Rp(),Vc()),ye.dipAnim>0){ye.dipAnim=Math.max(0,ye.dipAnim-i*1.4);let a=1+Math.sin(ye.dipAnim*Math.PI)*.045;yt.scale.setScalar(a)}else yt.scale.x!==1&&yt.scale.setScalar(1);let n=0;for(let a of Je){let o=a.rate;t&&!a.touch.peel&&by(a.c,a.plate?.9:a.r+.22)?(o*=e.resistFactor,a.tension=Math.min(1,(a.tension||0)+i*2.6)):a.tension=Math.max(0,(a.tension||0)-i*4),a.depth+=(a.maxDepth-a.depth)*(1-Math.exp(-o*i)),ip(a),a.depth>n&&(n=a.depth)}if(Re[Ee].fluid){Hi+=i;let a=0;for(;Hi>=Te.dt&&a<3;)yp(),Hi-=Te.dt,a++;a===3&&(Hi=0),_p()}else{let a=i/hm;for(let o=0;o<hm;o++)Zm(a);Vi.faceMix.value+=((n>.12?1:0)-Vi.faceMix.value)*(1-Math.exp(-14*i)),Km(),t?(R_(i,Vn),Iy(i),Sy(i),Em(i),i1(i),Ee==="tanghulu"&&Lt&&yt.geometry.attributes.position&&wi.updateSesame(Lt,yt.geometry.attributes.position.array,yt.geometry.attributes.normal.array,ln,gs,on,Ae.n)):Em(i),Re[Ee].beads&&u1(),Re[Ee].fizz&&p1(i),Re[Ee].soap&&f1(i),Re[Ee].bag&&M1(),Re[Ee].yolk&&I_(i)}for(let a of Je)a.mesh.position.copy(a.c);let r=wi.updatePouch(Je,i);if(r>.08){let a=Je[0],o=a?fr(a.c.x,a.c.y,a.c.z):0;Ie.pouchRustle(r,i,o)}let s=Re[Ee].sound;Re[Ee].fluid||s==="gel"?Ie.slimeMove(Vn,i,Je.some(a=>a.depth<a.maxDepth*.97)):s==="crisp"?(Ie.update(0),Ie.crunch(Vn*5+(Je.some(a=>a.depth<a.maxDepth*.985)?.85:0),i)):s==="sponge"?(Ie.update(0),Ie.fizz(Math.min(520,Vn*2600),i),Ie.crunch(Vn*.5,i)):s==="fizz"?(Ie.update(0),Ie.fizz(Qe.rate,i,Qe.gas>0)):Ie.update(t?0:Vn)}}var Te={n:0,MAX:2400,dt:1/120,h:.286,space:.13,rho0:4.3,k:.006,kNear:.012,spring:.12,yieldR:.12,plast:8,visc:.08,drag:1,gravity:12,rad:.055,stick:.75,trayR:2.15,top:4.4},ui=32,ae=new Float32Array(Te.MAX*3),sn=new Float32Array(Te.MAX*3),At=new Float32Array(Te.MAX*3),mo=new Float32Array(Te.MAX),go=new Float32Array(Te.MAX),cr=new Int32Array(Te.MAX*ui),Ld=new Float32Array(Te.MAX*ui),bs=12e4,yo=new Int32Array(bs),_o=new Int32Array(bs),Dd=new Float32Array(bs),mm=new Float32Array(bs),gm=new Float32Array(bs),xm=new Float32Array(bs),Oi=0,Hi=0,St=22,Ec=-St*Te.h/2,rr=new Int32Array(St*St*St+1),Ud=new Int32Array(Te.MAX),sp=new Int32Array(Te.MAX),cy={slime:{spring:.12,yieldR:.12,plast:8,visc:.08,drag:1,gravity:12,stick:.75,body:0,coh:1,mcR:.33,mcIso:3,color:8840146,transmission:.35,atten:5231288,ior:1.35,env:1.2},cream:{spring:.07,yieldR:.1,plast:6,visc:.14,drag:1.6,gravity:9,stick:.7,body:.075,coh:.9,mcR:.33,mcIso:2.6,color:16768160,transmission:0,atten:16768160,rough:.14,coat:.94,coatRough:.05,ior:1.44,env:1.45},yolk:{spring:0,yieldR:.12,plast:12,visc:.022,drag:.18,gravity:12,stick:.14,body:.075,coh:.16,mcR:.27,mcIso:2,color:16747528,transmission:.14,atten:14241280,rough:.03,coat:1,coatRough:.02,ior:1.47,env:1.85}};function ap(i){let e=cy[i];Object.assign(Te,{spring:e.spring,yieldR:e.yieldR,plast:e.plast,visc:e.visc,drag:e.drag,gravity:e.gravity,stick:e.stick,body:e.body,coh:e.coh}),Dn.R=e.mcR,Dn.iso=e.mcIso,ci.color.set(e.color),ci.transmission=Wi?0:e.transmission,ci.attenuationColor.set(e.atten),ci.roughness=e.rough??.07,ci.clearcoat=e.coat??1,ci.clearcoatRoughness=e.coatRough??.03,ci.ior=e.ior??1.38,ci.envMapIntensity=e.env??1.25,ci.needsUpdate=!0}var kn=20,Vo=new Int32Array(6*kn*kn),vm=!1;function kc(i,e,t,n){let r=Math.abs(i),s=Math.abs(e),a=Math.abs(t),o,l,c;return r>=s&&r>=a?(o=i>0?0:1,l=e/r,c=t/r):s>=a?(o=e>0?2:3,l=i/s,c=t/s):(o=t>0?4:5,l=i/a,c=e/a),(o*n+Math.min(n-1,(c+1)*.5*n|0))*n+Math.min(n-1,(l+1)*.5*n|0)}function vp(){if(vm)return;vm=!0;let i=new Float32Array(6*kn*kn).fill(-2);for(let e=0;e<6;e++)for(let t=0;t<kn;t++)for(let n=0;n<kn;n++){let r=(n+.5)/kn*2-1,s=(t+.5)/kn*2-1,a=e%2?-1:1,o,l,c;e<2?(o=a,l=r,c=s):e<4?(l=a,o=r,c=s):(c=a,o=r,l=s);let h=Math.hypot(o,l,c),u=(e*kn+t)*kn+n;o/=h,l/=h,c/=h;for(let d=0;d<pe;d++){let p=o*be[d*3]+l*be[d*3+1]+c*be[d*3+2];p>i[u]&&(i[u]=p,Vo[u]=d)}}}var ci=new bt({color:8840146,roughness:.07,clearcoat:1,clearcoatRoughness:.03,transmission:.35,thickness:.9,ior:1.35,attenuationColor:new Me(5231288),attenuationDistance:1.4}),Dn={c:Wi?.11:.085,R:.33,iso:3,MX:80,MY:64,MZ:80,MAXV:36e3*3},hy=new Float32Array(Dn.MX*Dn.MY*Dn.MZ),vc=new Float32Array(Dn.MAXV*3),yc=new Float32Array(Dn.MAXV*3),la=new Float32Array(36),ca=new Float32Array(36),hr=new dt;hr.setAttribute("position",new rt(vc,3).setUsage(tn));hr.setAttribute("normal",new rt(yc,3).setUsage(tn));hr.boundingSphere=new dn(new U(0,1,0),6);var Ss=new Oe(hr,ci);Ss.castShadow=!0;Ss.receiveShadow=!0;Ss.frustumCulled=!1;Ss.visible=!1;ht.add(Ss);function uy(){let i=0,e=11,t=()=>(e=e*16807%2147483647)/2147483647-.5,n=Te.space;for(let r=.07;r<.85;r+=n)for(let s=-1.3;s<=1.3;s+=n)for(let a=-1.2;a<=1.2;a+=n)(s/1.3)**2+(r/.8)**2+(a/1.2)**2>1||i>=Te.MAX||(ae[i*3]=s+t()*n*.3,ae[i*3+1]=r+t()*n*.2,ae[i*3+2]=a+t()*n*.3,i++);Te.n=i,sn.set(ae),At.fill(0),cr.fill(-1),Hi=0}function op(){let i=Te.n,e=Te.h,t=1/e,n=St*St;rr.fill(0);for(let a=0;a<i;a++){let o=Math.min(St-1,Math.max(0,(ae[a*3]-Ec)*t|0)),l=Math.min(St-1,Math.max(0,ae[a*3+1]*t|0)),c=Math.min(St-1,Math.max(0,(ae[a*3+2]-Ec)*t|0)),h=o+l*St+c*n;Ud[a]=h,rr[h+1]++}for(let a=0;a<St*n;a++)rr[a+1]+=rr[a];let r=op.fill||(op.fill=new Int32Array(St*n));r.set(rr.subarray(0,St*n));for(let a=0;a<i;a++)sp[r[Ud[a]]++]=a;Oi=0;let s=e*e;for(let a=0;a<i;a++){let o=Ud[a],l=o%St,c=(o/St|0)%St,h=o/n|0,u=ae[a*3],d=ae[a*3+1],p=ae[a*3+2];for(let f=-1;f<=1;f++){let v=h+f;if(!(v<0||v>=St))for(let m=-1;m<=1;m++){let y=c+m;if(!(y<0||y>=St))for(let x=-1;x<=1;x++){let g=l+x;if(g<0||g>=St)continue;let _=g+y*St+v*n;for(let A=rr[_],M=rr[_+1];A<M;A++){let w=sp[A];if(w<=a)continue;let T=ae[w*3]-u,b=ae[w*3+1]-d,C=ae[w*3+2]-p;T*T+b*b+C*C<s&&Oi<bs&&(yo[Oi]=a,_o[Oi]=w,Oi++)}}}}}}function yp(){let i=Te.n,e=i*3,t=Te.dt,n=Te.h,r=1/n;for(let M of Je){let w=M.target.x-M.c.x,T=M.target.y-M.c.y,b=M.target.z-M.c.z,C=Math.hypot(w,T,b),P=Hm*t,I=C>P?P/C:1;M.c.x+=w*I,M.c.y+=T*I,M.c.z+=b*I}let s=(Te.tick=(Te.tick|0)+1)&1;s&&op();let a=Te.gravity*t;for(let M=1;M<e;M+=3)At[M]-=a;for(let M=0;M<Oi;M++){let w=yo[M]*3,T=_o[M]*3,b=ae[T]-ae[w],C=ae[T+1]-ae[w+1],P=ae[T+2]-ae[w+2],I=Te.visc*(1-Math.sqrt(b*b+C*C+P*P)*r),O=(At[T]-At[w])*I,z=(At[T+1]-At[w+1])*I,V=(At[T+2]-At[w+2])*I;At[w]+=O,At[w+1]+=z,At[w+2]+=V,At[T]-=O,At[T+1]-=z,At[T+2]-=V}for(let M=0;M<e;M++)sn[M]=ae[M],ae[M]+=At[M]*t;if(s)for(let M=0;M<Oi;M++){let w=yo[M],T=_o[M],b=w*ui,C=-1,P=!1;for(let I=0;I<ui;I++){let O=cr[b+I];if(O===T){P=!0;break}O<0&&C<0&&(C=I)}!P&&C>=0&&(cr[b+C]=T,Ld[b+C]=n)}let o=Te.spring,l=Te.yieldR,c=Te.plast*t;for(let M=0;M<i;M++)for(let w=0,T=M*ui;w<ui;w++){let b=cr[T+w];if(b<0)continue;let C=M*3,P=b*3,I=ae[P]-ae[C],O=ae[P+1]-ae[C+1],z=ae[P+2]-ae[C+2],V=Math.sqrt(I*I+O*O+z*z)+1e-9,j=Ld[T+w],K=l*j;if(V>j+K?j+=c*(V-j-K):V<j-K&&(j-=c*(j-K-V)),j>n){cr[T+w]=-1;continue}Ld[T+w]=j;let Y=o*(1-j*r)*(j-V)*.5/V;ae[C]-=I*Y,ae[C+1]-=O*Y,ae[C+2]-=z*Y,ae[P]+=I*Y,ae[P+1]+=O*Y,ae[P+2]+=z*Y}mo.fill(0,0,i),go.fill(0,0,i);for(let M=0;M<Oi;M++){let w=yo[M],T=_o[M],b=ae[T*3]-ae[w*3],C=ae[T*3+1]-ae[w*3+1],P=ae[T*3+2]-ae[w*3+2],I=Math.sqrt(b*b+C*C+P*P)+1e-9,O=1-I*r;if(O<=0){Dd[M]=0;continue}Dd[M]=O,mm[M]=b/I,gm[M]=C/I,xm[M]=P/I;let z=O*O;mo[w]+=z,mo[T]+=z,go[w]+=z*O,go[T]+=z*O}let h=Te.k,u=Te.kNear,d=Te.rho0,p=Te.coh;for(let M=0;M<Oi;M++){let w=Dd[M];if(w<=0)continue;let T=yo[M],b=_o[M],C=(mo[T]+mo[b]-2*d)*.5;C<0&&(C*=p);let P=(h*C*w+u*(go[T]+go[b])*.5*w*w)*.5,I=mm[M]*P,O=gm[M]*P,z=xm[M]*P;ae[T*3]-=I,ae[T*3+1]-=O,ae[T*3+2]-=z,ae[b*3]+=I,ae[b*3+1]+=O,ae[b*3+2]+=z}let f=Te.rad,v=1-Te.stick,m=Te.trayR,y=Te.top,x=Je.length;for(let M=0;M<e;M+=3){for(let T=0;T<x;T++){let b=Je[T],C=b.c,P=ae[M]-C.x,I=ae[M+1]-C.y,O=ae[M+2]-C.z;if(b.plate){let oe=P*b.ax+I*b.ay+O*b.az-f;oe<0&&(ae[M]-=oe*b.ax,ae[M+1]-=oe*b.ay,ae[M+2]-=oe*b.az);continue}let z=b.pinch?b.bx:-b.ax,V=b.pinch?b.by:-b.ay,j=b.pinch?b.bz:-b.az,K=Math.max(0,P*z+I*V+O*j),Y=P-K*z,he=I-K*V,ue=O-K*j,q=b.r+f,J=Y*Y+he*he+ue*ue;if(J<q*q&&J>1e-10){let oe=q/Math.sqrt(J)-1;ae[M]+=Y*oe,ae[M+1]+=he*oe,ae[M+2]+=ue*oe}}if(Te.body){let T=ae[M],b=ae[M+1]-Sn,C=ae[M+2],P=Math.sqrt(T*T+b*b+C*C)||1e-6,I=Vo[kc(T/P,b/P,C/P,kn)]*3,O=G[I+1]-Sn,z=Math.sqrt(G[I]*G[I]+O*O+G[I+2]*G[I+2])+Te.body;if(P<z){let V=(P+Math.min(z-P,.012))/P;ae[M]=T*V,ae[M+1]=Sn+b*V,ae[M+2]=C*V}}ae[M]>1.6?ae[M]=1.6:ae[M]<-1.6&&(ae[M]=-1.6),ae[M+2]>1.56?ae[M+2]=1.56:ae[M+2]<-1.56&&(ae[M+2]=-1.56);let w=Math.max(f,Ar(ae[M],ae[M+2])-.16);ae[M+1]<f?(ae[M+1]=f,ae[M]=sn[M]+(ae[M]-sn[M])*v,ae[M+2]=sn[M+2]+(ae[M+2]-sn[M+2])*v):ae[M+1]>w&&(ae[M+1]=w,ae[M]=sn[M]+(ae[M]-sn[M])*.85,ae[M+2]=sn[M+2]+(ae[M+2]-sn[M+2])*.85)}for(let M of Je){if(!M.grip)continue;let w=M.c;if(!M.heldS&&M.depth>M.maxDepth*.85){let T=[],b=[],C=M.r+.15;for(let P=0;P<e;P+=3){let I=ae[P]-w.x,O=ae[P+1]-w.y,z=ae[P+2]-w.z;I*I+O*O+z*z<C*C&&(T.push(P),b.push(I,O,z))}M.heldS={idx:T,off:b}}if(M.heldS)for(let T=0,{idx:b,off:C}=M.heldS;T<b.length;T++){let P=b[T];ae[P]=Math.max(-1.6,Math.min(1.6,w.x+C[T*3])),ae[P+2]=Math.max(-1.56,Math.min(1.56,w.z+C[T*3+2]));let I=Math.max(f,Ar(ae[P],ae[P+2])-.16);ae[P+1]=Math.max(f,Math.min(I,w.y+C[T*3+1]))}}let g=1/t,_=Math.exp(-Te.drag*t),A=0;if(Te.body){let M=3.6*t;for(let w=0;w<e;w++){let T=ae[w]-sn[w];T>M?ae[w]=sn[w]+M:T<-M&&(ae[w]=sn[w]-M)}}for(let M=0;M<e;M++){let w=(ae[M]-sn[M])*g*_;At[M]=w,A+=w*w}Vn=Math.sqrt(A/i)*.8}function _p(){if(!Te.n){hr.setDrawRange(0,0);return}let i=Te.n*3,e=Dn.c,t=1/e,n=Dn.R,r=n*n,s=1/r,a=Dn.iso,o=hy,l=1e9,c=1e9,h=1e9,u=-1e9,d=-1e9,p=-1e9;for(let w=0;w<i;w+=3){let T=ae[w],b=ae[w+1],C=ae[w+2];T<l&&(l=T),T>u&&(u=T),b<c&&(c=b),b>d&&(d=b),C<h&&(h=C),C>p&&(p=C)}let f=n+e;l-=f,c-=f,h-=f;let v=Math.min(Dn.MX,Math.ceil((u+f-l)*t)+1),m=Math.min(Dn.MY,Math.ceil((d+f-c)*t)+1),y=Math.min(Dn.MZ,Math.ceil((p+f-h)*t)+1),x=v*m;o.fill(0,0,x*y);let g=n*t;for(let w=0;w<i;w+=3){let T=(ae[w]-l)*t,b=(ae[w+1]-c)*t,C=(ae[w+2]-h)*t,P=Math.max(0,Math.ceil(T-g)),I=Math.min(v-1,Math.floor(T+g)),O=Math.max(0,Math.ceil(b-g)),z=Math.min(m-1,Math.floor(b+g)),V=Math.max(0,Math.ceil(C-g)),j=Math.min(y-1,Math.floor(C+g));for(let K=V;K<=j;K++){let Y=(K-C)*e,he=Y*Y;for(let ue=O;ue<=z;ue++){let q=(ue-b)*e,J=he+q*q;if(J>=r)continue;let oe=P+ue*v+K*x;for(let ee=P;ee<=I;ee++,oe++){let H=(ee-T)*e,S=J+H*H;if(S<r){let E=1-S*s;o[oe]+=E*E*E}}}}}let _=(w,T,b,C,P,I,O)=>{let z=T+b*v+C*x,V=P+I*v+O*x,j=o[z],K=o[V],Y=(a-j)/(K-j),he=w*3;la[he]=l+(T+(P-T)*Y)*e,la[he+1]=c+(b+(I-b)*Y)*e,la[he+2]=h+(C+(O-C)*Y)*e;let ue=o[T>0?z-1:z]-o[T<v-1?z+1:z],q=o[b>0?z-v:z]-o[b<m-1?z+v:z],J=o[C>0?z-x:z]-o[C<y-1?z+x:z],oe=o[P>0?V-1:V]-o[P<v-1?V+1:V],ee=o[I>0?V-v:V]-o[I<m-1?V+v:V],H=o[O>0?V-x:V]-o[O<y-1?V+x:V],S=ue+(oe-ue)*Y,E=q+(ee-q)*Y,D=J+(H-J)*Y,N=1/(Math.sqrt(S*S+E*E+D*D)||1);ca[he]=S*N,ca[he+1]=E*N,ca[he+2]=D*N},A=0,M=Dn.MAXV*3-9;for(let w=0;w<y-1;w++)for(let T=0;T<m-1;T++){let b=T*v+w*x;for(let C=0;C<v-1;C++,b++){let P=0;o[b]<a&&(P|=1),o[b+1]<a&&(P|=2),o[b+v]<a&&(P|=8),o[b+1+v]<a&&(P|=4),o[b+x]<a&&(P|=16),o[b+1+x]<a&&(P|=32),o[b+v+x]<a&&(P|=128),o[b+1+v+x]<a&&(P|=64);let I=Tf[P];if(!I)continue;let O=C+1,z=T+1,V=w+1;I&1&&_(0,C,T,w,O,T,w),I&2&&_(1,O,T,w,O,z,w),I&4&&_(2,C,z,w,O,z,w),I&8&&_(3,C,T,w,C,z,w),I&16&&_(4,C,T,V,O,T,V),I&32&&_(5,O,T,V,O,z,V),I&64&&_(6,C,z,V,O,z,V),I&128&&_(7,C,T,V,C,z,V),I&256&&_(8,C,T,w,C,T,V),I&512&&_(9,O,T,w,O,T,V),I&1024&&_(10,O,z,w,O,z,V),I&2048&&_(11,C,z,w,C,z,V);for(let j=P*16;vd[j]!==-1&&A<M;j+=3)for(let K=0;K<3;K++,A+=3){let Y=vd[j+K]*3;vc[A]=la[Y],vc[A+1]=la[Y+1],vc[A+2]=la[Y+2],yc[A]=ca[Y],yc[A+1]=ca[Y+1],yc[A+2]=ca[Y+2]}}}for(let w of[hr.attributes.position,hr.attributes.normal])w.clearUpdateRanges(),w.addUpdateRange(0,A),w.needsUpdate=!0;hr.setDrawRange(0,A/3),Te.tris=A/9}function dy(i){let e=i.origin,t=i.direction,n=.12,r=1/0;for(let l=0,c=Te.n*3;l<c;l+=3){let h=ae[l]-e.x,u=ae[l+1]-e.y,d=ae[l+2]-e.z,p=h*t.x+u*t.y+d*t.z,f=h*h+u*u+d*d-p*p;if(f<n*n){let v=p-Math.sqrt(n*n-f);v>0&&v<r&&(r=v)}}if(r===1/0)return null;let s=i.at(r,new U),a=new U,o=0;for(let l=0,c=Te.n*3;l<c;l+=3){let h=ae[l]-s.x,u=ae[l+1]-s.y,d=ae[l+2]-s.z;h*h+u*u+d*d<.2&&(a.x-=h,a.y-=u,a.z-=d,o++)}return a.lengthSq()<1e-4*o*o&&a.set(0,1,0),{distance:r,point:s,normal:a.normalize()}}function wc(i,e,t){i*=1.08,e*=.88,t*=1.02;let n=e+.52;return e=-.52+.625*n+.375*Math.sqrt(n*n+.015),[i,e,t]}function ym(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#ff8fa6",t.fillRect(0,0,512,512);let n=5,r=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<5e3;a++)t.fillStyle=r()<.5?"rgba(255,255,255,.07)":"rgba(150,40,70,.06)",t.beginPath(),t.arc(r()*512,r()*512,1+r()*2.5,0,7),t.fill();let s=new Mt(e);return s.colorSpace=ut,s.anisotropy=8,s}var Ae={n:0,max:236,plates:28,crackAt:.07,shatterAt:.17},Ke=new Float32Array(Ae.max*3),on=new Uint8Array(256*4),Aa=new Uint8Array(pe),$n=new Uint8Array(Ae.max),Mo=new Float32Array(Ae.max),lp=new Float32Array(Ae.max),bo=0,da=0,So=0,ms=1,_m=!1,Do=0,e1=0,py=0,Gn=12,Uo=32,Hc=new Int16Array(6*Gn*Gn*Uo);function fy(i,e,t){let n=Math.abs(i),r=Math.abs(e),s=Math.abs(t),a,o,l;n>=r&&n>=s?(a=i>0?0:1,o=e/n,l=t/n):r>=s?(a=e>0?2:3,o=i/r,l=t/r):(a=t>0?4:5,o=i/s,l=e/s);let c=Math.min(Gn-1,(o+1)*.5*Gn|0),h=Math.min(Gn-1,(l+1)*.5*Gn|0);return(a*Gn+h)*Gn+c}function t1(){let i=new Float32Array(Ae.n),e=Array.from({length:Ae.n},(t,n)=>n);for(let t=0;t<6;t++)for(let n=0;n<Gn;n++)for(let r=0;r<Gn;r++){let s=(r+.5)/Gn*2-1,a=(n+.5)/Gn*2-1,o=t%2?-1:1,l,c,h;t<2?(l=o,c=s,h=a):t<4?(c=o,l=s,h=a):(h=o,l=s,c=a);let u=Math.hypot(l,c,h);l/=u,c/=u,h/=u;for(let p=0;p<Ae.n;p++)i[p]=l*Ke[p*3]+c*Ke[p*3+1]+h*Ke[p*3+2];e.sort((p,f)=>i[f]-i[p]);let d=((t*Gn+n)*Gn+r)*Uo;for(let p=0;p<Uo;p++)Hc[d+p]=e[p]}}function Mp(i,e,t){let n=-2,r=-2,s=0,a=0;for(let o=fy(i,e,t)*Uo,l=o+Uo;o<l;o++){let c=Hc[o],h=i*Ke[c*3]+e*Ke[c*3+1]+t*Ke[c*3+2];h>n?(r=n,a=s,n=h,s=c):h>r&&(r=h,a=c)}Do=s,e1=a,py=Math.acos(Math.min(1,r))-Math.acos(Math.min(1,n))}function my(){if(_m)return;_m=!0;let i=3,e=()=>(i=i*16807%2147483647)/2147483647,t=()=>{let s,a,o,l;do s=e()*2-1,a=e()*2-1,o=e()*2-1,l=s*s+a*a+o*o;while(l>1||l<1e-4);return l=Math.sqrt(l),[s/l,a/l,o/l]},n=Array.from({length:5},t);for(let s=0;Ae.n<Ae.max&&s<3e4;s++){let[a,o,l]=t(),c=0;for(let p of n)c+=Math.max(0,a*p[0]+o*p[1]+l*p[2])**2;let h=.085+.2*Math.min(1,c*.7)*(.5+e()),u=Math.cos(h),d=!0;for(let p=0;p<Ae.n&&d;p++)a*Ke[p*3]+o*Ke[p*3+1]+l*Ke[p*3+2]>u&&(d=!1);d&&(Ke[Ae.n*3]=a,Ke[Ae.n*3+1]=o,Ke[Ae.n*3+2]=l,Ae.n++)}let r=Array.from({length:Ae.plates},t);for(let s=0;s<Ae.n;s++){let a=-2;for(let o=0;o<r.length;o++){let l=Ke[s*3]*r[o][0]+Ke[s*3+1]*r[o][1]+Ke[s*3+2]*r[o][2];l>a&&(a=l,$n[s]=o)}}t1();for(let s=0;s<pe;s++)Mp(be[s*3],be[s*3+1],be[s*3+2]),Aa[s]=Do}var Kn={t:.055,sink:.03,rings:3,seg:.085},Tc=Nf(),Mm=Of(),Wt=new bt({vertexColors:!0,color:16775925,roughness:.28,roughnessMap:Tc.roughnessMap,bumpMap:Tc.bumpMap,bumpScale:.018,clearcoat:.62,clearcoatRoughness:.22,sheen:.42,sheenColor:new Me(16773598),sheenRoughness:.52,iridescence:.12,iridescenceIOR:1.38,transmission:.16,thickness:.16,ior:1.44,attenuationColor:new Me(16770759),attenuationDistance:.35});Wi&&(Wt.transmission=0);var yt=new Oe(new dt,Wt);yt.castShadow=!0;yt.receiveShadow=!0;yt.frustumCulled=!1;yt.visible=!1;ht.add(yt);var Ur=new Oe(yt.geometry,new ii({colorWrite:!1,transparent:!0}));Ur.frustumCulled=!1;Ur.visible=!1;Ur.renderOrder=-.2;ht.add(Ur);var Lt=null;function gy(i){if(i.sd){Lt=i.sd,yt.geometry=Ur.geometry=i.shellGeo;return}let e=i.shellT||Kn.t,t=Array.from({length:Ae.n},()=>[]);for(let g=0;g<pe;g++)t[Aa[g]].push(g);let n=(g,_,A,M,w)=>{let T=-2,b=0;for(let C of M===w?[t[M]]:[t[M],t[w]])for(let P of C){let I=g*be[P*3]+_*be[P*3+1]+A*be[P*3+2];I>T&&(T=I,b=P)}return b},r=(g,_,A,M)=>{let w=[];for(let T=0;T<g.length;T++){let b=g[T],C=g[(T+1)%g.length],P=_*b[0]+A*b[1]+M,I=_*C[0]+A*C[1]+M;if(P>=0&&w.push(b),P>=0!=I>=0){let O=P/(P-I);w.push([b[0]+(C[0]-b[0])*O,b[1]+(C[1]-b[1])*O])}}return w},s=[],a=[],o=[],l=[],c=[],h=[],u=new Int32Array(Ae.n*2),d=new Int32Array(Ae.n),p=new Int32Array(Ae.plates);for(let g=0;g<Ae.n;g++){let _=Ke[g*3],A=Ke[g*3+1],M=Ke[g*3+2],w=Math.abs(A)<.9?0:1,T=Math.abs(A)<.9?1:0,b=A*0-M*T,C=M*w-_*0,P=_*T-A*w,I=Math.hypot(b,C,P);b/=I,C/=I,P/=I;let O=A*P-M*C,z=M*b-_*P,V=_*C-A*b,j=[[-1.5,-1.5],[1.5,-1.5],[1.5,1.5],[-1.5,1.5]];for(let ee=0;ee<Ae.n&&j.length;ee++){if(ee===g)continue;let H=Ke[ee*3],S=Ke[ee*3+1],E=Ke[ee*3+2];if(_*H+A*S+M*E<.2)continue;let D=_-H,N=A-S,L=M-E;j=r(j,b*D+C*N+P*L,O*D+z*N+V*L,_*D+A*N+M*L)}let K=[];for(let ee=0;ee<j.length;ee++){let H=j[ee],S=j[(ee+1)%j.length],E=Math.max(1,Math.ceil(Math.hypot(S[0]-H[0],S[1]-H[1])/Kn.seg));for(let D=0;D<E;D++)K.push([H[0]+(S[0]-H[0])*D/E,H[1]+(S[1]-H[1])*D/E])}let Y=K.length,he=s.length/3,ue=(ee,H,S,E)=>{let D=_+ee*b+H*O,N=A+ee*C+H*z,L=M+ee*P+H*V,B=Math.hypot(D,N,L);D/=B,N/=B,L/=B,Mp(D,N,L);let R=n(D,N,L,g,Do===g?e1:Do),k=ep(D,N,L),W=N*0-L*1,$=L*0-D*0,X=D*1-N*0;W*W+$*$+X*X<.01&&(W=0,$=-L,X=N);let re=Math.hypot(W,$,X);W/=re,$/=re,X/=re;let ne=N*X-L*$,se=L*W-D*X,me=D*$-N*W,fe=.012,xe=(Dt,Ca,Pa)=>{let ws=Math.hypot(Dt,Ca,Pa);return ep(Dt/ws,Ca/ws,Pa/ws)},Pe=xe(D+W*fe,N+$*fe,L+X*fe),Ve=xe(D+ne*fe,N+se*fe,L+me*fe),ke=Pe[0]-k[0],we=Pe[1]-k[1],et=Pe[2]-k[2],ot=Ve[0]-k[0],$e=Ve[1]-k[1],_e=Ve[2]-k[2],De=we*_e-et*$e,Ye=et*ot-ke*_e,cn=ke*$e-we*ot,En=Math.hypot(De,Ye,cn)||1,mn=1;if(De*=mn/En,Ye*=mn/En,cn*=mn/En,s.push(k[0]+De*S,k[1]-Ym+Ye*S,k[2]+cn*S),c.push(R),o.push(De,Ye,cn),l.push(Math.atan2(D,L)/6.2831853+.5,Math.asin(Math.max(-1,Math.min(1,N)))/3.1415926+.5),!E){a.push(De,Ye,cn);return}let Zt=ee*b+H*O,hn=ee*C+H*z,Z=ee*P+H*V,On=Zt*De+hn*Ye+Z*cn;Zt-=On*De,hn-=On*Ye,Z-=On*cn;let qi=Math.hypot(Zt,hn,Z)||1;a.push(Zt/qi,hn/qi,Z/qi)};ue(0,0,e,!1);for(let ee=1;ee<=Kn.rings;ee++)for(let H=0;H<Y;H++)ue(K[H][0]*ee/Kn.rings,K[H][1]*ee/Kn.rings,e,!1);for(let ee=0;ee<Y;ee++)ue(K[ee][0],K[ee][1],e,!0);for(let ee=0;ee<Y;ee++)ue(K[ee][0],K[ee][1],-Kn.sink,!0);let q=ee=>he+1+(ee-1)*Y,J=he+1+Kn.rings*Y,oe=J+Y;for(let ee=0;ee<Y;ee++){let H=(ee+1)%Y;h.push(he,q(1)+ee,q(1)+H);for(let S=1;S<Kn.rings;S++)h.push(q(S)+ee,q(S+1)+ee,q(S+1)+H,q(S)+ee,q(S+1)+H,q(S)+H);h.push(J+ee,oe+ee,oe+H,J+ee,oe+H,J+H)}u[g*2]=he,u[g*2+1]=s.length/3,d[g]=n(_,A,M,g,g)}for(let g=0;g<Ae.plates;g++){let _=0,A=0,M=0;for(let T=0;T<Ae.n;T++)$n[T]===g&&(_+=Ke[T*3],A+=Ke[T*3+1],M+=Ke[T*3+2]);let w=-2;for(let T=0;T<pe;T++){let b=_*be[T*3]+A*be[T*3+1]+M*be[T*3+2];b>w&&(w=b,p[g]=T)}}let f=s.length/3,v=new dt;v.setAttribute("position",new rt(new Float32Array(f*3),3).setUsage(tn)),v.setAttribute("normal",new rt(new Float32Array(f*3),3).setUsage(tn)),v.setAttribute("uv",new rt(new Float32Array(l),2)),v.setIndex(new rt(new Uint32Array(h),1));let m=new Float32Array(f*3).fill(1);if(i.shellGrad)for(let g=0;g<f;g++){let _=i.shellGrad(s[g*3],s[g*3+1],s[g*3+2]);m[g*3]=_[0],m[g*3+1]=_[1],m[g*3+2]=_[2]}let y=new Float32Array(m);v.setAttribute("color",new rt(m,3).setUsage(tn)),v.boundingSphere=new dn(new U(0,.8,0),4);let x=new Float32Array(Ae.n*3);for(let g=0;g<Ae.n;g++){let _=u[g*2],A=u[g*2+1],M=Math.max(1,A-_),w=0,T=0,b=0;for(let C=_;C<A;C++)w+=s[C*3],T+=s[C*3+1],b+=s[C*3+2];x[g*3]=w/M,x[g*3+1]=T/M,x[g*3+2]=b/M}i.sd=Lt={nv:f,rest:new Float32Array(s),nrest:new Float32Array(a),nsurf:new Float32Array(o),bind:new Int32Array(c),range:u,anchor:d,plateAnchor:p,restC:x,baseCol:y},i.shellGeo=yt.geometry=Ur.geometry=v}var ln=new Uint8Array(Ae.max),Ne=new Float32Array(Ae.max*3),st=new Float32Array(Ae.max*3),Bt=new Float32Array(Ae.max*3),gs=Array.from({length:Ae.max},()=>new Tt),Ac=new Uint8Array(Ae.max),bm=new Tt,Ni=new U,pa=new U,Sm=new U,ls=new U,xy=new Cn(new U(0,1,0),-.04),Xi=420,vy=new io(.032,0),yy=new bt({color:16775925,roughness:.34,clearcoat:.45}),Ei=new Mn(vy,yy,Xi);Ei.castShadow=!0;Ei.receiveShadow=!0;Ei.frustumCulled=!1;ht.add(Ei);var Nt=new Float32Array(Xi*3),It=new Float32Array(Xi*3),ar=new Float32Array(Xi*3),or=new Float32Array(Xi*3),xa=new Float32Array(Xi*3),bp=new Uint8Array(Xi),Nd=0,kt=new $t,Rc=new Me;function Sp(){bp.fill(0),kt.scale.set(0,0,0),kt.updateMatrix();for(let i=0;i<Xi;i++)Ei.setMatrixAt(i,kt.matrix);Ei.instanceMatrix.needsUpdate=!0}Sp();function Ep(i,e,t,n,r=0,s=1,a=0,o=1){let l=Wt.color;for(let c=0;c<n;c++){let h=Nd;Nd=(Nd+1)%Xi,bp[h]=1;let u=h*3;Nt[u]=i+(Math.random()-.5)*.12,Nt[u+1]=Math.max(.04,e+(Math.random()-.5)*.08),Nt[u+2]=t+(Math.random()-.5)*.12;let d=(.85+Math.random()*1.45)*o;It[u]=r*d+(Math.random()-.5)*1.4,It[u+1]=Math.max(.65,s*d+.7+Math.random()*1.1),It[u+2]=a*d+(Math.random()-.5)*1.4,ar[u]=Math.random()*6.28,ar[u+1]=Math.random()*6.28,ar[u+2]=Math.random()*6.28,or[u]=(Math.random()-.5)*14,or[u+1]=(Math.random()-.5)*14,or[u+2]=(Math.random()-.5)*14;let p=.55+Math.random()*1.1;xa[u]=p*(.8+Math.random()*.6),xa[u+1]=p*(.35+Math.random()*.35),xa[u+2]=p*(.8+Math.random()*.6),Rc.copy(l).offsetHSL(0,0,(Math.random()-.5)*.08),Ei.setColorAt(h,Rc)}Ei.instanceColor&&(Ei.instanceColor.needsUpdate=!0)}var ct={x:0,z:0,mag:0,prevCamX:0,prevCamZ:0,inited:!1,rattleCd:0};typeof window<"u"&&"DeviceMotionEvent"in window&&window.addEventListener("devicemotion",i=>{let e=i.acceleration||i.accelerationIncludingGravity;if(!e)return;let t=e.x||0,n=e.y||0;Math.hypot(t,n)>2.4&&(ct.x=Math.max(-14,Math.min(14,ct.x+t*.9)),ct.z=Math.max(-14,Math.min(14,ct.z-n*.9)))},{passive:!0});function _y(i){let e=Rt.position.x,t=Rt.position.z,n=Math.hypot(e,t)||1,r=e/n,s=t/n;if(ct.inited&&i>.001){let o=(r-ct.prevCamX)/i,l=(s-ct.prevCamZ)/i;Math.hypot(o,l)>.45&&(ct.x=Math.max(-14,Math.min(14,ct.x+o*2.1)),ct.z=Math.max(-14,Math.min(14,ct.z+l*2.1)))}ct.prevCamX=r,ct.prevCamZ=s,ct.inited=!0;let a=Math.exp(-7.5*i);ct.x*=a,ct.z*=a,ct.mag=Math.hypot(ct.x,ct.z),ct.rattleCd>0&&(ct.rattleCd=Math.max(0,ct.rattleCd-i))}function Em(i){_y(i);let e=!1,t=yd[ye.trayKind],n=ct.mag>.25;for(let r=0;r<Xi;r++){if(!bp[r])continue;let s=r*3;if(n&&(It[s]+=(ct.x+(Math.random()-.5)*1.2)*i*2.4,It[s+2]+=(ct.z+(Math.random()-.5)*1.2)*i*2.4,Nt[s+1]<=.025&&Math.random()<.16&&(It[s+1]+=.28+Math.random()*.32)),!(n||Nt[s+1]>.025||Math.abs(It[s])>.02||Math.abs(It[s+1])>.02||Math.abs(It[s+2])>.02))continue;e=!0,It[s+1]-=13.5*i,Nt[s]+=It[s]*i,Nt[s+1]+=It[s+1]*i,Nt[s+2]+=It[s+2]*i,ar[s]+=or[s]*i,ar[s+1]+=or[s+1]*i,ar[s+2]+=or[s+2]*i,Math.abs(Nt[s])>1.72&&(Nt[s]=Math.sign(Nt[s])*1.72,It[s]*=-.35),Math.abs(Nt[s+2])>1.68&&(Nt[s+2]=Math.sign(Nt[s+2])*1.68,It[s+2]*=-.35);let o=Ar(Nt[s],Nt[s+2])-.04;Nt[s+1]>o&&(Nt[s+1]=Math.max(.018,o),It[s+1]>0&&(It[s+1]=-It[s+1]*.25)),Nt[s+1]<.018&&(Nt[s+1]=.018,Math.abs(It[s+1])>.45?It[s+1]=-It[s+1]*t.restitution*.8:It[s+1]=0,It[s]*=t.friction,It[s+2]*=t.friction,or[s]*=.65,or[s+1]*=.65,or[s+2]*=.65),kt.position.set(Nt[s],Nt[s+1],Nt[s+2]),kt.rotation.set(ar[s],ar[s+1],ar[s+2]),kt.scale.set(xa[s],xa[s+1],xa[s+2]),kt.updateMatrix(),Ei.setMatrixAt(r,kt.matrix)}e&&(Ei.instanceMatrix.needsUpdate=!0)}var us=130,an=new Mn(new Ii(.055,.022,.026),new bt({roughness:.25,clearcoat:.8}),us);an.castShadow=!0;an.frustumCulled=!1;an.visible=!1;ht.add(an);var n1=new Int16Array(us),Od=new Float32Array(us*3),va=new Float32Array(us*3),fa=0;function My(i){if(!i||i==="none"||!Lt){an.visible=!1,fa=0;return}an.visible=!0,fa=Math.min(us,Ae.n);let e={sprinkles:[16739229,16765286,7268279,8246268,12891645,16777215],nuts:[11826236,9064742,13933666,7027739],gold:[16767083,16761395,16771230]},t=e[i]||e.sprinkles;an.material.metalness=i==="gold"?.85:.05,an.material.roughness=i==="gold"?.18:i==="nuts"?.65:.28,an.material.needsUpdate=!0;let n=97,r=()=>(n=n*16807%2147483647)/2147483647,s=0;for(let a=0;a<Ae.n&&s<us;a++)Ke[a*3+1]<-.15||r()>.68||(n1[s]=a,Od[s*3]=(r()-.5)*.06,Od[s*3+1]=.015,Od[s*3+2]=(r()-.5)*.06,va[s*3]=r()*6.28,va[s*3+1]=r()*6.28,va[s*3+2]=r()*6.28,Rc.setHex(t[r()*t.length|0]),an.setColorAt(s,Rc),s++);fa=s,kt.scale.set(0,0,0),kt.updateMatrix();for(let a=fa;a<us;a++)an.setMatrixAt(a,kt.matrix);an.instanceColor&&(an.instanceColor.needsUpdate=!0),an.instanceMatrix.needsUpdate=!0}function i1(){if(!an.visible||!fa||!Lt)return;let i=yt.geometry.attributes.position.array,e=yt.geometry.attributes.normal.array,t=ye.diy.topping;for(let n=0;n<fa;n++){let r=n1[n];if(ln[r]===2||on[r*4]===1){kt.scale.set(0,0,0),kt.updateMatrix(),an.setMatrixAt(n,kt.matrix);continue}let s=Lt.range[r*2]*3,a=e[s],o=e[s+1],l=e[s+2];kt.position.set(i[s]+a*.018,i[s+1]+o*.018,i[s+2]+l*.018),ln[r]===1?kt.quaternion.copy(gs[r]):kt.rotation.set(va[n*3],va[n*3+1],va[n*3+2]),t==="gold"?kt.scale.set(1.3,.35,1.3):t==="nuts"?kt.scale.set(.95,1.2,.95):kt.scale.set(1.25,.85,.85),kt.updateMatrix(),an.setMatrixAt(n,kt.matrix)}an.instanceMatrix.needsUpdate=!0}function by(i,e){if(!Lt)return!1;let t=e*e;for(let n=0;n<Ae.n;n++){if(on[n*4]!==0||ln[n]!==0)continue;let r=Lt.anchor[n]*3,s=G[r]-i.x,a=G[r+1]-i.y,o=G[r+2]-i.z;if(s*s+a*a+o*o<t)return!0}return!1}function Cc(i,e=null,t=1){if(ln[i]!==0||!Lt)return;let n=Lt.anchor[i]*3,r=Si[n],s=Si[n+1],a=Si[n+2],o=G[n],l=G[n+1],c=G[n+2],h=ki[n],u=ki[n+1],d=ki[n+2],p=ft[n],f=ft[n+1],v=ft[n+2];Ni.set(h,u,d).normalize(),pa.set(p,f,v).normalize(),gs[i].setFromUnitVectors(Ni,pa);let m=Lt.restC[i*3]-r,y=Lt.restC[i*3+1]-s,x=Lt.restC[i*3+2]-a;Ni.set(m,y,x).applyQuaternion(gs[i]),Ne[i*3]=o+Ni.x,Ne[i*3+1]=Math.max(.04,l+Ni.y),Ne[i*3+2]=c+Ni.z;let _=Bc().ejectBoost*t,A=e?e.x:p,M=e?e.y:f,w=e?e.z:v,T=(1.1+Math.random()*1.15)*_;st[i*3]=A*T+(Math.random()-.5)*.9,st[i*3+1]=Math.max(.75,M*T+.65+Math.random()*.75),st[i*3+2]=w*T+(Math.random()-.5)*.9,Bt[i*3]=(Math.random()-.5)*11,Bt[i*3+1]=(Math.random()-.5)*11,Bt[i*3+2]=(Math.random()-.5)*11,ln[i]=1,Ac[i]=0,on[i*4]=255,Ep(Ne[i*3],Ne[i*3+1],Ne[i*3+2],2,A,M,w,_)}var ha=[];function Sy(i){if(!Lt)return;let e=yd[ye.trayKind],t=ct.mag>.25,n=Je.length>0;ha.length=0;for(let h=0;h<Ae.n;h++)ln[h]===1&&ha.push(h);let r=ha.length;if(!r)return;if(t&&ct.rattleCd<=0){ct.rattleCd=.075+Math.random()*.06;let h=ha[Math.random()*r|0],u=fr(Ne[h*3],.06,Ne[h*3+2]);Ie.shardBounce(u,Math.min(2.2,.55+ct.mag*.16),ye.trayKind),Ie.pouchRustle(Math.min(1.5,ct.mag*.22),i,u)}let s=0,a=0,o=0,l=0;for(let h=0;h<pe*3;h+=24)s+=G[h],a+=G[h+2],o++;o&&(s/=o,a/=o);for(let h=0;h<pe*3;h+=24)if(G[h+1]<.35){let u=G[h]-s,d=G[h+2]-a,p=u*u+d*d;p>l&&(l=p)}let c=Math.max(.55,Math.min(1.28,Math.sqrt(l)*.84));for(let h=0;h<r;h++){let u=ha[h],d=u*3;t&&(st[d]+=(ct.x+(Math.random()-.5)*1.1)*i*2.1,st[d+2]+=(ct.z+(Math.random()-.5)*1.1)*i*2.1,Ne[d+1]<=.12&&Math.random()<.14&&(st[d+1]+=.24+Math.min(.45,ct.mag*.06)*Math.random(),Bt[d]+=(Math.random()-.5)*4.5,Bt[d+1]+=(Math.random()-.5)*4.5,Bt[d+2]+=(Math.random()-.5)*4.5));let p=!1;if(n)for(let w=0;w<Je.length;w++){let T=Je[w],b=Ne[d]-T.c.x,C=Ne[d+2]-T.c.z,P=b*b+C*C,I=T.plate?1.15:T.r+.34;if(P<I*I&&P>1e-5){let O=Math.sqrt(P),z=(1-O/I)*(T.plate?5.5:8.5)*i;st[d]+=b/O*z,st[d+2]+=C/O*z,Bt[d+1]+=(Math.random()-.5)*2.5*z,p=!0}}if(Ne[d+1]<.24){let w=Ne[d]-s,T=Ne[d+2]-a,b=w*w+T*T;if(b<c*c&&b>1e-5){let C=Math.sqrt(b),P=(c-C)*5.2*i;st[d]+=w/C*P,st[d+2]+=T/C*P,p=!0}}let f=0,v=Ne[d],m=Ne[d+2];for(let w=0;w<r;w++){if(w===h)continue;let T=ha[w]*3,b=v-Ne[T],C=m-Ne[T+2],P=b*b+C*C;if(P<.032&&(f++,P>1e-6&&P<.016)){let I=Math.sqrt(P),O=(.126-I)*2.4*i;st[d]+=b/I*O,st[d+2]+=C/I*O}}let y=.034+Math.min(.115,f*.016),x=st[d]*st[d]+st[d+1]*st[d+1]+st[d+2]*st[d+2];if(!t&&!p&&Ne[d+1]<=y+.004&&x<.002&&Math.abs(Bt[d])+Math.abs(Bt[d+1])+Math.abs(Bt[d+2])<.08){st[d]=st[d+1]=st[d+2]=0,Bt[d]=Bt[d+1]=Bt[d+2]=0,Ne[d+1]+=(y-Ne[d+1])*Math.min(1,i*8);continue}st[d+1]-=13.5*i,Ne[d]+=st[d]*i,Ne[d+1]+=st[d+1]*i,Ne[d+2]+=st[d+2]*i;let g=Math.hypot(Bt[d],Bt[d+1],Bt[d+2]);g>.01&&(Sm.set(Bt[d]/g,Bt[d+1]/g,Bt[d+2]/g),bm.setFromAxisAngle(Sm,g*i),gs[u].premultiply(bm).normalize());let _=1.72,A=1.68;Math.abs(Ne[d])>_&&(Ne[d]=Math.sign(Ne[d])*_,st[d]*=-.32),Math.abs(Ne[d+2])>A&&(Ne[d+2]=Math.sign(Ne[d+2])*A,st[d+2]*=-.32);let M=Ar(Ne[d],Ne[d+2])-.05;if(Ne[d+1]>M&&(Ne[d+1]=Math.max(y,M),st[d+1]>0&&(st[d+1]=-st[d+1]*.25)),Ne[d+1]<y){let w=Math.abs(st[d+1]);Ne[d+1]=y,w>.45&&Ac[u]<4&&(Ac[u]++,Ie.shardBounce(fr(Ne[d],.04,Ne[d+2]),w,ye.trayKind)),w>.35?st[d+1]=w*e.restitution:st[d+1]=0,st[d]*=e.friction,st[d+2]*=e.friction,Bt[d]*=.62,Bt[d+1]*=.62,Bt[d+2]*=.62}}}function cp(i){if(!Lt||i.direction.y>-.04||!i.intersectPlane(xy,ls))return!1;let e=0;for(let t=0;t<Ae.n;t++){if(ln[t]!==1)continue;let n=t*3;if(Ne[n+1]>.32)continue;let r=Ne[n]-ls.x,s=Ne[n+2]-ls.z;r*r+s*s<.34*.34&&(ln[t]=2,e++,Ep(Ne[n],.05,Ne[n+2],6,0,1,0,.9))}if(e>0){let t=fr(ls.x,.04,ls.z);return Ie.crack(Math.min(4,e+1),!0,t),mp(.015),fp(ls.x,.05,ls.z),navigator.vibrate?.([8,12,6]),Oo(),!0}return!1}function wp(i,e,t){if(!Lt)return;let n=performance.now();if(n-ye.lastPeelAt<45)return;let r=-1,s=.44*.44;for(let h=0;h<Ae.n;h++){if(ln[h]!==0||on[h*4]===1)continue;let u=Lt.anchor[h]*3,d=G[u]-i.x,p=G[u+1]-i.y,f=G[u+2]-i.z,v=d*d+p*p+f*f;v<s&&(s=v,r=h)}if(r<0)return;ye.lastPeelAt=n;let a=$n[r],o=e.clone().multiplyScalar(1.2);t&&o.addScaledVector(t,6.5),o.y=Math.max(.8,o.y+.5),o.normalize(),Cc(r,o,1.15);let l=0;for(let h=0;h<Ae.n&&l<2;h++){if(h===r||ln[h]!==0||on[h*4]===1||$n[h]!==a)continue;let u=Lt.anchor[h]*3,d=G[u]-i.x,p=G[u+1]-i.y,f=G[u+2]-i.z;d*d+p*p+f*f<.38*.38&&(Cc(h,o,1),l++)}let c=fr(i.x,i.y,i.z);Ie.peel(c),mp(.016),fp(i.x,i.y,i.z),navigator.vibrate?.([6,10,10]),No()}function No(){let i=document.getElementById("crackHud");if(!i)return;if(!Re[Ee]?.wax){i.classList.remove("on");return}i.classList.add("on");let e=0,t=0;for(let o=0;o<Ae.n;o++){let l=on[o*4];l!==1&&(e++,(l>=128||ln[o]>0)&&t++)}let n=e?Math.round(t/e*100):0;if(typeof wi<"u"){let o=.92,l=.44,c=0;if(G&&G.length){if(Ee==="goldbar"){let h=0;for(let u=1;u<G.length;u+=12)G[u]>h&&(h=G[u]);o=h}else if(Ee==="tanghulu"){let h=0,u=0,d=0,p=0,f=0,v=0;for(let m=0;m<G.length;m+=12)h+=G[m+1],u++,G[m]<-.35?(d+=G[m+1],p++):G[m]>.35&&(f+=G[m+1],v++);u&&(l=h/u),p&&v&&(c=(f/v-d/p)*.45)}}wi.update(Ee,e?t/e:0,o,l,c)}let r=document.getElementById("zenProgressFill");r&&(r.style.width=n+"%",r.classList.toggle("done",n>=90));let s=document.getElementById("crackLabel"),a=document.getElementById("crackBarFill");s&&(s.textContent=n>=90?"\u5168\u788E\u8FBE\u6210":`\u8106\u58F3\u788E\u88C2 ${n}%`),a&&(a.style.width=n+"%"),n>=90&&!ye.allCrushedNotified&&di&&(ye.allCrushedNotified=!0,Ie.allCrushed(),typeof Bm=="function"&&Bm(Ee),Xn("\u2728 \u5168\u788E\u8FBE\u6210\uFF01\u7529\u8F6C\u89C6\u89D2\u53EF\u4EE5\u6643\u52A8\u888B\u5185\u788E\u58F3\u54E6",2800))}function Oo(){let{rest:i,nrest:e,nsurf:t,bind:n,range:r,anchor:s,restC:a,baseCol:o}=Lt,l=yt.geometry.attributes.position.array,c=yt.geometry.attributes.normal.array,h=yt.geometry.attributes.color.array,u=(Re[Ee]?.crackAt||Ae.crackAt)*Bc().crackMul,d=Oo.pl||(Oo.pl=new Float32Array(Ae.plates*13));d.fill(0);for(let p=0;p<Ae.n;p++)if(ln[p]===0&&on[p*4]===128){let f=s[p]*3,v=$n[p]*13;d[v]++;for(let m=0;m<3;m++)d[v+1+m]+=Si[f+m],d[v+4+m]+=G[f+m],d[v+7+m]+=ki[f+m],d[v+10+m]+=ft[f+m]}for(let p=0;p<Ae.n;p++){let f=on[p*4],v=ln[p],m=r[p*2],y=r[p*2+1];if(f===1||v===2){for(let q=m*3;q<y*3;q++)l[q]=0;continue}if(v===1){let q=a[p*3],J=a[p*3+1],oe=a[p*3+2],ee=Ne[p*3],H=Ne[p*3+1],S=Ne[p*3+2],E=gs[p];for(let D=m;D<y;D++){let N=D*3;Ni.set(i[N]-q,i[N+1]-J,i[N+2]-oe).applyQuaternion(E),l[N]=ee+Ni.x,l[N+1]=H+Ni.y,l[N+2]=S+Ni.z,pa.set(e[N],e[N+1],e[N+2]).applyQuaternion(E),c[N]=pa.x,c[N+1]=pa.y,c[N+2]=pa.z}continue}if(f===0){let q=Math.max(0,Math.min(1,(Mo[p]/Math.max(.01,u)-.3)/.7)),J=(y-m-1)/(Kn.rings+2),oe=m+1+(Kn.rings-1)*J;for(let ee=m;ee<y;ee++){let H=n[ee]*3,S=ee*3;if(l[S]=G[H]+i[S]-Si[H],l[S+1]=G[H+1]+i[S+1]-Si[H+1],l[S+2]=G[H+2]+i[S+2]-Si[H+2],c[S]=t[S],c[S+1]=t[S+1],c[S+2]=t[S+2],o){let E=q>.01?q*(ee>=oe?.58:.22):0;h[S]=o[S]+(1-o[S])*E,h[S+1]=o[S+1]+(.985-o[S+1])*E,h[S+2]=o[S+2]+(.955-o[S+2])*E}}if(Ur.visible){let ee=(m+1+Kn.rings*J)*3,H=ee+J*3;for(let S=0;S<J*3;S++)l[H+S]=l[ee+S]}continue}let x,g,_,A,M,w,T,b,C,P,I,O;if(f===255||!d[$n[p]*13]){let q=s[p]*3;x=Si[q],g=Si[q+1],_=Si[q+2],A=G[q],M=G[q+1],w=G[q+2],T=ki[q],b=ki[q+1],C=ki[q+2],P=ft[q],I=ft[q+1],O=ft[q+2]}else{let q=$n[p]*13,J=1/d[q];x=d[q+1]*J,g=d[q+2]*J,_=d[q+3]*J,A=d[q+4]*J,M=d[q+5]*J,w=d[q+6]*J;let oe=1/(Math.hypot(d[q+7],d[q+8],d[q+9])||1);T=d[q+7]*oe,b=d[q+8]*oe,C=d[q+9]*oe,oe=1/(Math.hypot(d[q+10],d[q+11],d[q+12])||1),P=d[q+10]*oe,I=d[q+11]*oe,O=d[q+12]*oe}let z=b*O-C*I,V=C*P-T*O,j=T*I-b*P,K=Math.hypot(z,V,j),Y=T*P+b*I+C*O;K>1e-6&&(z/=K,V/=K,j/=K);let he=(y-m-1)/(Kn.rings+2),ue=m+1+Kn.rings*he;for(let q=m;q<y;q++){let J=q*3;for(let oe=0;oe<2;oe++){let ee=oe?e[J]:i[J]-x,H=oe?e[J+1]:i[J+1]-g,S=oe?e[J+2]:i[J+2]-_,E=(z*ee+V*H+j*S)*(1-Y),D=ee*Y+(V*S-j*H)*K+z*E,N=H*Y+(j*ee-z*S)*K+V*E,L=S*Y+(z*H-V*ee)*K+j*E;oe?(c[J]=D,c[J+1]=N,c[J+2]=L):(l[J]=A+D,l[J+1]=M+N,l[J+2]=w+L)}if(o){let oe=q>=ue?.45:.1;h[J]=o[J]+(1-o[J])*oe,h[J+1]=o[J+1]+(.985-o[J+1])*oe,h[J+2]=o[J+2]+(.955-o[J+2])*oe}}}yt.geometry.attributes.position.needsUpdate=!0,yt.geometry.attributes.normal.needsUpdate=!0,o&&(yt.geometry.attributes.color.needsUpdate=!0)}var Pn={p:null,A:0,ang:new Float32Array(Ae.max),orig:null};function Ey(i,e,t){let n=e*0-t*1,r=t*0-i*0,s=i*1-e*0;n*n+r*r+s*s<.01&&(n=0,r=-t,s=e);let a=Math.hypot(n,r,s);n/=a,r/=a,s/=a;let o=e*s-t*r,l=t*n-i*s,c=i*r-e*n,h=[.38,.8,1.35,2.05,3.2],u=[3,5,7,7,5],d=[0,3,8,15,22];for(let p=0;p<Ae.n;p++){let f=Ke[p*3],v=Ke[p*3+1],m=Ke[p*3+2],y=Math.acos(Math.max(-1,Math.min(1,f*i+v*e+m*t))),x=0;for(;y>h[x];)x++;let g=Math.atan2(f*o+v*l+m*c,f*n+v*r+m*s)/6.2832+x*.37,_=g-Math.floor(g);Pn.ang[p]=y,$n[p]=d[x]+Math.min(u[x]-1,_*u[x]|0)}Pn.p=[i,e,t],Pn.A=.4}var zd={def:null},r1=()=>({n:Ae.n,seed:Ke.slice(),vs:Aa.slice(),pl:$n.slice(),cell:Hc.slice()});function wy(i){Ae.n=i.n,Ke.set(i.seed),Aa.set(i.vs),$n.set(i.pl),Hc.set(i.cell)}function Ty({S:i,P:e}){Ae.n=i.length;for(let t=0;t<i.length;t++)Ke[t*3]=i[t][0],Ke[t*3+1]=i[t][1],Ke[t*3+2]=i[t][2],$n[t]=e[t];t1();for(let t=0;t<pe;t++)Mp(be[t*3],be[t*3+1],be[t*3+2]),Aa[t]=Do;return r1()}var wm=new Me(15136511),Ay=new Me(16773598),Ry=new Me(14248724),Cy=new Me(16777215),Fd=new Me;function Vc(){let i=Re[Ee];if(!i||!i.wax)return;let e=Fc(),t=Ee==="goldbar",n=Ee==="tanghulu";Fd.set(i.shellColor||16775925),e<0&&Fd.lerp(wm,-e*.24),Wt.color.copy(Fd);let r=i.clear||0,s=i.shellRoughness??(r?.3:.28);Wt.bumpMap=t?Mm.bumpMap:Tc.bumpMap,Wt.roughnessMap=t?Mm.roughnessMap:Tc.roughnessMap,Wt.roughness=Math.max(.035,Math.min(.68,s+(e<0?-e*.14:-e*.1))),Wt.metalness=t?.86:i.shellMetalness??0;let a=i.shellClearcoat??.62;Wt.clearcoat=e<0?Math.min(1,a+.16):e>0?Math.max(.25,a-.12):a,Wt.clearcoatRoughness=n?.02:t?.08:.14,Wt.ior=n?1.54:1.45,Wt.envMapIntensity=n?2.05:t?1.68:1.02,Wt.attenuationColor.copy(n?Ry:Cy),Wt.attenuationDistance=n?.52:2.2,Wt.thickness=n?.36:.22,Wt.sheen=t?.08:e<0?.72*-e:.42,Wt.sheenColor=e<0?wm:Ay,Wt.bumpScale=t?.026:r>.65?.006:.018,Po?Wt.transmission=r:Wt.transmission=r||.16,Wt.needsUpdate=!0}function Py(){var e;my(),zd.def||(zd.def=r1()),wy(Re[Ee].waxSeeds?(e=Re[Ee]).wset||(e.wset=Ty(Re[Ee].waxSeeds())):zd.def),Pn.p=null,Pn.A=0,gy(Re[Ee]),Vc();for(let t=0;t<256;t++)on[t*4]=0,on[t*4+3]=255;ln.fill(0),Ac.fill(0),ye.allCrushedNotified=!1,Sp();let i=Re[Ee].bare;if(i)for(let t=0;t<Ae.n;t++)i(Ke[t*3],Ke[t*3+1],Ke[t*3+2])&&(on[t*4]=1);lp.fill(0),bo=0,Oo(),My(Re[Ee].topping||null),i1(),No()}function Iy(i){let e=0,t=0,n=0;for(let x=0;x<pe*3;x+=3)e+=G[x],t+=G[x+1],n+=G[x+2];e/=pe,t/=pe,n/=pe,Ot.fixed&&(e=0,t=Sn,n=0),Mo.fill(0),da=0;for(let x=0,g=0;g<pe;x+=3,g++){let _=Aa[g],A=G[x]-e-Jn[x],M=G[x+1]-t-Jn[x+1],w=G[x+2]-n-Jn[x+2],T=Math.sqrt(A*A+M*M+w*w);T>Mo[_]&&(Mo[_]=T),T>da&&(da=T,So=g)}let r=Bc(),s=0,a=0,o=0,l=0,c=.7,h=0,u=0,d=Re[Ee].radial,p=(Re[Ee].crackAt||Ae.crackAt)*r.crackMul,f=(Re[Ee].shatterAt||Ae.shatterAt)*r.crackMul,v=(Re[Ee].detachAt||.255)*r.detachMul;d&&!Pn.p&&da>p?Ey(be[So*3],be[So*3+1],be[So*3+2]):d&&Pn.p&&Je.length&&da>p&&(Pn.A=Math.min(3.2,Pn.A+i*.5));let m=new Uint8Array(Ae.plates),y=Je.length>0;for(let x=0;x<Ae.n;x++){if(ln[x]!==0)continue;let g=Mo[x],_=on[x*4];if(_===255&&(bo+=Math.abs(g-lp[x])),lp[x]=g,_===0&&(g>p||d&&Pn.p&&Pn.ang[x]<Pn.A)){_=128,s++,m[$n[x]]=1;let A=Lt.anchor[x]*3;l+=G[A],c+=G[A+1],h+=G[A+2],u++}if(_===128&&g>f){_=255,a++;let A=Lt.anchor[x]*3;l+=G[A],c+=G[A+1],h+=G[A+2],u++}on[x*4]=_,_===255&&y&&g>v&&!Re[Ee].noDetach&&(Cc(x,null,1),o++)}for(let x=0;x<Ae.n;x++)ln[x]===0&&on[x*4]===0&&m[$n[x]]&&!(d&&Pn.p&&Pn.ang[x]>Pn.A+.55)&&(on[x*4]=128,s++);if(s||a||o){u>0?(l/=u,c/=u,h/=u):Je[0]&&(l=Je[0].c.x,c=Je[0].c.y,h=Je[0].c.z);let x=fr(l,c,h);if(y){Ie.crack(s+a+o,a>0||o>0,x);let g=!1;for(let _ of Je)(_.tension||0)>.18&&(_.depth=Math.min(_.maxDepth,_.depth+.095*_.tension),_.tension=0,g=!0);mp(o||a?g?.036:.024:.014),(g||o||a)&&(fp(l,c,h),navigator.vibrate?.(o?[12,16,14]:[8,12,6])),a&&!o&&Ep(l,c,h,Math.min(5,a+1),0,1,0,r.ejectBoost*.8)}bo=0,No()}else if(bo>1.8){if(y){let x=Je[0],g=x?fr(x.c.x,x.c.y,x.c.z):0;Ie.crack(1,!1,g)}bo=0}Oo()}var ua={bun0:-.5,patty:-.24,cheese:-.12,lettuce:.08};function Ly(i,e,t){let n=e,r=Math.atan2(i,t),s=2.6,a=Math.pow(Math.max(0,1-Math.pow(Math.abs(n),s)),1/s),o=Math.hypot(i,t)||1,l=(f,v)=>Math.exp(-((n-f)/v)*((n-f)/v)),c=l(-.02,.075),h=1+.05*l(-.37,.11)+.05*l(-.18,.05)+(.06+.03*Math.sin(r*9))*c-.035*l(-.5,.05)-.03*l(.12,.05),u=1.12*a*h,d=(n>0?.8:.82)*n+.03*Math.sin(r*9+1.3)*c,p=d+.62;return d=-.62+.625*p+.375*Math.sqrt(p*p+.012),[i/o*u,d,t/o*u]}function Dy(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=t.createImageData(1024,1024),r=n.data,s=11,a=()=>(s=s*16807%2147483647)/2147483647,o=(y,x,g)=>[y[0]+(x[0]-y[0])*g,y[1]+(x[1]-y[1])*g,y[2]+(x[2]-y[2])*g],l=(y,x,g)=>{let _=Math.min(1,Math.max(0,(g-y)/(x-y)));return _*_*(3-2*_)},c=[236,186,110],h=[205,128,52],u=[246,214,150],d=[104,56,34],p=[255,200,40],f=[122,196,66],v=[78,160,50];for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){let g=(x+.5)/1024-.5,_=.5-(y+.5)/1024,A=Math.hypot(g,_)||1e-6,M=Math.min(Math.PI,A*2*Math.PI),w=Math.sin(M),T=g/A*w,b=_/A*w,C=Math.cos(M),P=b,I=Math.atan2(T,C),O,z=I/(Math.PI/2),V=Math.abs(z-Math.floor(z)-.5),j=Math.max(0,1-V/.2),K=ua.patty-.17*j,Y=ua.cheese+.03*Math.sin(I*9+.6)+.015*Math.sin(I*23);if(P>ua.lettuce)O=o(o(u,c,l(ua.lettuce,ua.lettuce+.12,P)),h,l(.2,.75,P));else if(P>Y)O=o(v,f,.5+.5*Math.sin(I*9+P*30));else if(P>K)O=p;else if(P>ua.bun0){let q=.82+.3*a();O=[d[0]*q,d[1]*q,d[2]*q]}else O=o(h,c,l(-.55,-.8,P));let he=.97+.06*a(),ue=(y*1024+x)*4;r[ue]=Math.min(255,O[0]*he),r[ue+1]=Math.min(255,O[1]*he),r[ue+2]=Math.min(255,O[2]*he),r[ue+3]=255}t.putImageData(n,0,0),t.fillStyle="#fff3d6";for(let y=0;y<70;y++){let x=.38+.6*a(),g=a()*Math.PI*2,_=Math.sqrt(1-x*x),A=_*Math.sin(g),M=_*Math.cos(g),w=Math.acos(M),T=Math.hypot(A,x)||1;if(w>2.6)continue;let b=.5+A/T*w*.15915494,C=.5+x/T*w*.15915494;t.save(),t.translate(b*1024,(1-C)*1024),t.rotate(a()*Math.PI),t.beginPath(),t.ellipse(0,0,7,3.6,0,0,7),t.fill(),t.restore()}let m=new Mt(e);return m.colorSpace=ut,m.anisotropy=8,m}var hp=[];{let i=[.62,.78,.66,.8,.7,.58],e=[.4,.5,.36,.52,.44,.38];for(let t=0;t<6;t++)hp.push([-.625+.25*t,-.19,i[t]]),hp.push([-.625+.25*t,.19,e[t]])}function s1(i,e,t){let n=e,r=Math.hypot(i,t)||1,s=.88,a=i/r,o=t/r,l=1/(Math.pow(Math.pow(Math.abs(a),4)+Math.pow(Math.abs(o),4),.25)||1);if(a*=l,o*=l,n<-.6){let m=Math.sqrt((n+1)/.4);return[a*m*.62*s,0,o*m*.36*s,0,0]}if(n<.3){let m=(n+.6)/.9;return[a*(.62+.2*m)*s,m*s,o*(.36+.06*m)*s,1,m]}let c=Math.sqrt((1-n)/.7),h=a*c*.82,u=o*c*.42,d=0,p=0;for(let m of hp){let y=Math.min((.105-Math.abs(h-m[0]))/.035,(.15-Math.abs(u-m[1]))/.035);if(y>0){let x=y>=1?1:y*y*(3-2*y);x*m[2]>d&&(d=x*m[2]),x>p&&(p=x)}}let f=Math.min(1,(1-c)/.1),v=f*f*(3-2*f);return[h*s,(1+(.04+d)*v)*s,u*s,2,p]}function Uy(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=t.createImageData(1024,1024),r=n.data,s=23,a=()=>(s=s*16807%2147483647)/2147483647;for(let l=0;l<1024;l++)for(let c=0;c<1024;c++){let h=(c+.5)/1024-.5,u=.5-(l+.5)/1024,d=Math.hypot(h,u)||1e-6,p=Math.min(Math.PI,d*2*Math.PI),f=Math.sin(p),v=s1(h/d*f,u/d*f,Math.cos(p)),m;if(v[3]===2){let g=v[4];m=[190+65*g,128+84*g,36+56*g]}else v[3]===1&&v[4]>.56&&v[4]<.7?m=[255,244,232]:m=[228,52,44];let y=.97+.06*a(),x=(l*1024+c)*4;r[x]=Math.min(255,m[0]*y),r[x+1]=Math.min(255,m[1]*y),r[x+2]=Math.min(255,m[2]*y),r[x+3]=255}t.putImageData(n,0,0);let o=new Mt(e);return o.colorSpace=ut,o.anisotropy=8,o}var hi={a:.42,Rc:.72,u0:.1,u1:.9,A:Math.PI*1.5+.6};function up(i){return-Math.PI/2+(i-hi.u0)/(hi.u1-hi.u0)*hi.A}function a1(i,e,t){let{a:n,Rc:r,u0:s,u1:a}=hi,o=(e+1)/2,l=Math.hypot(i,t)||1,c=Math.atan2(i,t),h,u;if(o<s)h=r*Math.sqrt(o/s),u=0;else if(o<a){let d=up(o);h=r+n*Math.cos(d),u=n+n*Math.sin(d)}else{let d=up(a),p=(1-o)/(1-a);h=(r+n*Math.cos(d))*Math.sqrt(p),u=.15+(n+n*Math.sin(d)-.15)*p}return h*=1+.02*Math.sin(c*3+.7),[i/l*h,u*.92,t/l*h]}function Ny(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=t.createImageData(1024,1024),r=n.data,s=31,a=()=>(s=s*16807%2147483647)/2147483647;for(let c=0;c<1024;c++)for(let h=0;h<1024;h++){let u=(h+.5)/1024-.5,d=.5-(c+.5)/1024,p=Math.hypot(u,d)||1e-6,f=Math.min(Math.PI,p*2*Math.PI),v=Math.sin(f),m=u/p*v,y=d/p*v,x=Math.cos(f),g=Math.atan2(m,x),_=(y+1)/2,A=up(_),M=.1+.24*Math.sin(g*5)+.1*Math.sin(g*11+1),w=Math.PI+.3+.1*Math.sin(g*7),T;if(_>=hi.u0&&_<hi.u1&&A>M&&A<w)T=[255,138,178];else if(_>=hi.u1)T=[196,140,78];else{let P=Math.min(1,Math.abs(A)/1.2);T=[236-22*P,184-30*P,112-26*P]}let b=.97+.06*a(),C=(c*1024+h)*4;r[C]=Math.min(255,T[0]*b),r[C+1]=Math.min(255,T[1]*b),r[C+2]=Math.min(255,T[2]*b),r[C+3]=255}t.putImageData(n,0,0);let o=["#ffffff","#ffe14d","#6fd3ff","#8be07a","#b98bff","#ff5f6d"];for(let c=0;c<150;c++){let h=.75+2.2*a(),u=a()*Math.PI*2,d=hi.u0+(h+Math.PI/2)/hi.A*(hi.u1-hi.u0),p=d*2-1,f=Math.sqrt(1-p*p),v=f*Math.sin(u),m=f*Math.cos(u),y=Math.acos(m),x=Math.hypot(v,p)||1;y>2.7||(t.fillStyle=o[c%o.length],t.save(),t.translate((.5+v/x*y*.15915494)*1024,(.5-p/x*y*.15915494)*1024),t.rotate(a()*Math.PI),t.beginPath(),t.roundRect(-8,-2.6,16,5.2,2.6),t.fill(),t.restore())}let l=new Mt(e);return l.colorSpace=ut,l.anisotropy=8,l}function Oy(i){let e=null,t=0;return(n,r,s)=>{if(e===null){let o=0,l=0;for(let c=0;c<pe;c++){let h=i(be[c*3],be[c*3+1],be[c*3+2]);o+=h[0],l+=h[2]}e=o/pe,t=l/pe}let a=i(n,r,s);return a[0]-=e,a[2]-=t,a}}function pt(i,e,t){let n=document.createElement("canvas");n.width=n.height=i;let r=n.getContext("2d"),s=r.createImageData(i,i),a=s.data,o=()=>(e=e*16807%2147483647)/2147483647;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=(h+.5)/i-.5,d=.5-(c+.5)/i,p=Math.hypot(u,d)||1e-6,f=Math.min(Math.PI,p*2*Math.PI),v=Math.sin(f),m=t(u/p*v,d/p*v,Math.cos(f)),y=.97+.06*o(),x=(c*i+h)*4;a[x]=Math.min(255,m[0]*y),a[x+1]=Math.min(255,m[1]*y),a[x+2]=Math.min(255,m[2]*y),a[x+3]=255}r.putImageData(s,0,0);let l=new Mt(n);return l.colorSpace=ut,l.anisotropy=8,l}var vn=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i));function o1(i,e,t){let n=(i+1)/2,r=Math.hypot(e,t)||1,s=e/r,a=t/r,o=Math.atan2(e,t),l=1.15,c,h,u,d;if(n<.2)d=n/.2,c=-1.72+.57*d,u=1,h=(.07+.2*Math.sin(Math.PI*Math.pow(d,.7)*.93))*(1+.22*Math.cos(3*o)*Math.sin(Math.PI*d))*Math.sqrt(Math.min(1,d/.08));else{d=(n-.2)/.8,c=-1.15+2.3*d,u=0;let p=Math.min(1,d/.1);h=(.114*(1-p)+.46*(1-.8*d)*Math.sqrt(p*(2-p)))*(1+.015*Math.sin(c*14))*Math.sqrt(Math.min(1,(1-d)/.05))}return[c*l,(h*s+h)*l,h*a*l,u,c,o]}var zy=Oy(o1);function Fy(){return pt(768,41,(i,e,t)=>{let n=o1(i,e,t);if(n[3]===1){let r=.5+.5*Math.cos(3*n[5]);return[78+30*r,158+30*r,52+14*r]}return Math.sin(n[4]*14)>.9&&Math.cos(n[5]*2+n[4]*5)>.1?[212,98,22]:[246,130,36]})}function Tm(i,e,t,n,r){if(n<=1e-6)return 0;let s=i*i/(n*n)+e*e/(r*r),a=2*t*e/(r*r),o=t*t/(r*r)-1;return(-a+Math.sqrt(Math.max(0,a*a-4*s*o)))/(2*s)}function l1(i,e,t){let n=1.4*i,r=Math.hypot(e,t)||1,s=e/r,a=t/r,o=Math.abs(n),l=o<1.27?Math.pow(1-Math.pow(o/1.27,3),1/3):0,c=Math.pow(Math.max(0,1-Math.pow(Math.abs(i),3)),1/3),h=(Math.acos(Math.max(-1,Math.min(1,s)))-.8)/.3,u=Tm(a,s,.35*l,.76*l,.62*l)*(1+.5*Math.exp(-h*h)),d=Tm(a,s,-.27*c,.34*c,.34*c),p=Math.max(u,d),f=.35+p*s,v=f+.52;return[n,-.52+.625*v+.375*Math.sqrt(v*v+.01),p*a,d>=u?1:0,f,s]}function By(){return pt(768,43,(i,e,t)=>{let n=l1(i,e,t);if(n[3]===1){let s=n[0]*1.7-Math.floor(n[0]*1.7),a=.11*(4*Math.abs(s-.5)-1);return n[5]>.55&&Math.abs(n[0])<1.15&&Math.abs(n[2]-a)<.05?[250,204,48]:[194,70,44]}if(n[4]>.5)return[248,220,168];let r=vn((n[4]+.1)/.5);return[234-22*r,172-34*r,96-30*r]})}function c1(i,e,t){let n=1.2*i,r=Math.pow(Math.max(0,1-Math.pow(Math.abs(i),4)),.25),s=Math.hypot(e,t)||1,a=e/s,o=t/s,l=1/(Math.pow(Math.pow(Math.abs(o),4)+Math.pow(Math.abs(a),4),.25)||1),c=.5+.5*Math.cos(n*Math.PI*2/.8),h=vn(a/.6),u=Math.exp(-((a-.45)/.25)*((a-.45)/.25));return[n,.58*l*a*r*(1+(.18+.16*c)*h),.62*l*o*r*(1+.14*u),a,c]}function ky(){return pt(768,47,(i,e,t)=>{let n=c1(i,e,t),r=vn((n[3]-.05)/.5),s=Math.abs(n[0])<1?r*(1-vn(n[4]/.25))*.14:0;return[(238-44*r)*(1-s),(184-74*r)*(1-s),(106-62*r)*(1-s)]})}function Hy(i,e,t){let n=.738/(Math.pow(Math.pow(i,6)+Math.pow(e,6)+Math.pow(t,6),.16666666666666666)||1);return[i*n,e*n,t*n]}var Vy=()=>pt(64,71,()=>[150,208,255]);function Gy(i,e,t){let n=1/(Math.pow(Math.pow(i,6)+Math.pow(e,6)+Math.pow(t,6),.16666666666666666)||1);return[1.2*i*n,.46*e*n,.46*t*n]}var Wy=()=>pt(64,89,()=>[255,214,70]),Xy={kShape:60,damp:330,vol:.3,spread:.34,gravity:.6},qy={kShape:40,damp:560,vol:.3,spread:.22,gravity:1},Am={roughness:.05,clearcoat:1,clearcoatRoughness:.03,sheen:0};var Bd=(i,e)=>(t,n,r)=>{let s=i(t,n,r);return s[0]*=e,s[1]*=e,s[2]*=e,s},pr=2/3,Nr=Math.round((Wi?700:1300)*pr*pr),ya=new Float32Array(Nr*3);for(let i=0;i<Nr;i++){let e=1-(i+.5)/Nr*2,t=Math.sqrt(1-e*e),n=i*2.39996323;ya[i*3]=t*Math.cos(n),ya[i*3+1]=e,ya[i*3+2]=t*Math.sin(n)}var Ir=.9*pr*Math.sqrt(4*Math.PI/Nr)*.56;function kd(i,e,t){let r=e*.9,s=r+.74;return r=-.74+.625*s+.375*Math.sqrt(s*s+.015),[i*.9,r,t*.9]}var Hd=()=>pt(64,83,()=>[236,120,162]),ds=[],Tp=[];for(let i=1,e=0;i>.06;i-=Ir*1.72/(.9*pr),e++){let t=e?Math.max(4,Math.round(Nr*i*i)):Nr,n=e*1.1,r=Math.cos(n),s=Math.sin(n);for(let a=0;a<t;a++){let o,l,c;if(e){l=1-(a+.5)/t*2;let h=Math.sqrt(1-l*l),u=a*2.39996323;o=h*Math.cos(u),c=h*Math.sin(u);let d=o*r-l*s;l=o*s+l*r,o=d}else o=ya[a*3],l=ya[a*3+1],c=ya[a*3+2];ds.push(o,l,c),Tp.push(i)}}var Or=Tp.length,xs=new Mn(new Yn(1,10,7),new bt({color:16499670,roughness:.5,clearcoat:.15,clearcoatRoughness:.5}),Or);xs.frustumCulled=!1;xs.visible=!1;xs.castShadow=!0;ht.add(xs);var Co=null,dp=null,Eo=null,ma=new ze,Wn=6,Ui=new Float32Array(Or*3),vs=new Mn(new es([[0,-.3],[.92,-.3],[1,-.22],[1,.2],[.94,.26],[.58,.26],[.58,.5],[.5,.56],[0,.56]].map(i=>new ce(i[0],i[1])),16),new bt({color:14272758,roughness:.45,clearcoat:.25,clearcoatRoughness:.4}),Or);vs.frustumCulled=!1;vs.visible=!1;vs.castShadow=!0;ht.add(vs);var h1=new Float32Array(Or*4),Vd=Ir*1.22;{let i=new Tt,e=new Tt,t=new U(0,1,0),n=new U,r=new U,s=131,a=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<Or;o++)n.set(ds[o*3],ds[o*3+1],ds[o*3+2]),i.setFromUnitVectors(t,n),r.set(a()-.5,a()-.5,a()-.5).normalize(),e.setFromAxisAngle(r,o<Nr?a()*.75:a()*Math.PI),i.premultiply(e).toArray(h1,o*4)}var jy=new Tt,Yy=new U,Zy=new U(Vd,Vd,Vd);function Ky(){Co=new Int32Array(Or),dp=new Float32Array(pe),Eo=new Int32Array(pe*Wn).fill(-1);let i=new Float32Array(pe*Wn).fill(-2);vp();for(let e=0;e<Or;e++){let t=ds[e*3],n=ds[e*3+1],r=ds[e*3+2];if(e>=Nr){Co[e]=Vo[kc(t,n,r,kn)]*3;continue}let s=-2,a=0;for(let h=0;h<pe;h++){let u=be[h*3]*t+be[h*3+1]*n+be[h*3+2]*r;u>s&&(s=u,a=h)}Co[e]=a*3;let o=be[a*3],l=be[a*3+1],c=be[a*3+2];for(let h=0;h<pe;h++){let u=be[h*3]*o+be[h*3+1]*l+be[h*3+2]*c,d=h*Wn;if(u<=i[d+Wn-1])continue;let p=Wn-1;for(;p>0&&i[d+p-1]<u;)i[d+p]=i[d+p-1],Eo[d+p]=Eo[d+p-1],p--;i[d+p]=u,Eo[d+p]=e}}for(let e=0;e<pe;e++){let t=Math.sqrt(Math.max(0,2-2*i[e*Wn]))*.9*pr/Ir;dp[e]=.02+(t<1?Ir*Math.sqrt(1-t*t):0)}}function u1(){if(Re[Ee].bigBeads)return $y();Co||Ky();let i=!!Re[Ee].bricks;for(let e=0;e<Or;e++){let t=Co[e],n=Tp[e],r=e*3;Ui[r]=G[t]*n,Ui[r+1]=Sn+(G[t+1]-Sn)*n,Ui[r+2]=G[t+2]*n,i?(ma.compose(Yy.set(Ui[r],Ui[r+1],Ui[r+2]),jy.fromArray(h1,e*4),Zy),vs.setMatrixAt(e,ma)):(ma.makeScale(Ir,Ir,Ir).setPosition(Ui[r],Ui[r+1],Ui[r+2]),xs.setMatrixAt(e,ma))}(i?vs:xs).instanceMatrix.needsUpdate=!0}function Rm(i,e=Ir,t=Eo,n=Ui){let r=e+.014,s=r*r,a=t,o=n;for(let l=0;l<pe;l++)for(let c=0,h=l*Wn;c<Wn;c++){let u=a[h+c]*3;if(u<0)break;let d=i[l*3]-o[u],p=i[l*3+1]-o[u+1],f=i[l*3+2]-o[u+2],v=d*d+p*p+f*f;if(v<s&&v>1e-10){let m=r/Math.sqrt(v);i[l*3]=o[u]+d*m,i[l*3+1]=o[u+1]+p*m,i[l*3+2]=o[u+2]+f*m}}}var hs=(()=>{let i=.9*pr,e=.092,t=Math.round(4*Math.PI*Math.pow(.56*i/e,2)),n=[],r=[];for(let o=1,l=0;o>.12;o-=e*1.72/i,l++){let c=l?Math.max(3,Math.round(t*o*o)):t,h=l*1.1,u=Math.cos(h),d=Math.sin(h);for(let p=0;p<c;p++){let f=1-(p+.5)/c*2,v=Math.sqrt(1-f*f),m=p*2.39996323,y=v*Math.cos(m);n.push(y*u-f*d,y*d+f*u,v*Math.sin(m)),r.push(o)}}let s=r.length,a=new Mn(new Yn(1,22,16),new bt({color:4169215,roughness:.06,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.68,envMapIntensity:2.2}),s);return a.frustumCulled=!1,a.visible=!1,a.castShadow=!0,ht.add(a),{R0:i,r:e,NBo:t,dir:n,f:r,n:s,mesh:a,vert:null,skinOff:null,skinNear:null,C:new Float32Array(s*3)}})();function Jy(){let i=hs;i.vert=new Int32Array(i.n),i.skinOff=new Float32Array(pe),i.skinNear=new Int32Array(pe*Wn).fill(-1);let e=new Float32Array(pe*Wn).fill(-2);vp();for(let t=0;t<i.n;t++){let n=i.dir[t*3],r=i.dir[t*3+1],s=i.dir[t*3+2];if(t>=i.NBo){i.vert[t]=Vo[kc(n,r,s,kn)]*3;continue}let a=-2,o=0;for(let u=0;u<pe;u++){let d=be[u*3]*n+be[u*3+1]*r+be[u*3+2]*s;d>a&&(a=d,o=u)}i.vert[t]=o*3;let l=be[o*3],c=be[o*3+1],h=be[o*3+2];for(let u=0;u<pe;u++){let d=be[u*3]*l+be[u*3+1]*c+be[u*3+2]*h,p=u*Wn;if(d<=e[p+Wn-1])continue;let f=Wn-1;for(;f>0&&e[p+f-1]<d;)e[p+f]=e[p+f-1],i.skinNear[p+f]=i.skinNear[p+f-1],f--;e[p+f]=d,i.skinNear[p+f]=t}}for(let t=0;t<pe;t++){let n=Math.sqrt(Math.max(0,2-2*e[t*Wn]))*i.R0/i.r;i.skinOff[t]=.02+(n<1?i.r*Math.sqrt(1-n*n):0)}}function $y(){let i=hs;i.vert||Jy();for(let e=0,t=0;e<i.n;e++,t+=3){let n=i.vert[e],r=i.f[e];i.C[t]=G[n]*r,i.C[t+1]=Sn+(G[n+1]-Sn)*r,i.C[t+2]=G[n+2]*r,ma.makeScale(i.r,i.r,i.r).setPosition(i.C[t],i.C[t+1],i.C[t+2]),i.mesh.setMatrixAt(e,ma)}i.mesh.instanceMatrix.needsUpdate=!0}var cc={kShape:320,damp:90,vol:.05,spread:.16,plastic:30,yield:.02,cap:.6,gravity:2,fixed:!0};function wo(i,e){let r=-.52*e,s=r+Math.sqrt(r*r-.52*.52+1.3*1.3),a=e<-1e-4?.52/-e:1e3;return Math.pow(Math.pow(s,-8)+Math.pow(a,-8),-1/8)}function hc(i,e,t){let n=Math.hypot(i,t)||1,r=i/n,s=t/n,a=wo(r,s),o=Math.pow(Math.max(0,1-Math.pow(Math.abs(e),2.4)),1/2.4);return[r*o*a,.3*Math.sign(e)*Math.pow(Math.abs(e),.8),s*o*a]}var Qy=()=>pt(64,97,()=>[70,160,255]),e_=()=>pt(64,97,()=>[255,176,40]),t_=()=>pt(64,97,()=>[58,22,8]),n_=()=>pt(64,97,()=>[226,242,250]),uc={kShape:70,damp:110,vol:1,spread:.36,gravity:3},dc={roughness:.08,clearcoat:1,clearcoatRoughness:.04,sheen:0},i_={lemon:{parts:[[0,0,0,.36,.25,.26,16769610],[.36,0,0,.09,.08,.08,15779374],[-.36,0,0,.09,.08,.08,15779374]],at:[[0,.08,.25]],h:.25,crushAt:.4,rate:620,shard:[16769610,16769610],ss:1},orange:{parts:[[0,0,0,.27,.075,.27,15227392],[0,0,0,.215,.088,.215,16752670],[0,0,0,.045,.095,.045,16774880]],at:[[-.52,.02,.2],[.1,.34,1.1],[.56,-.1,2.2]],h:.075,crushAt:.3,rate:250,shard:[16747034,16758861],ss:.6},cola:{parts:[[-.08,0,0,.3,.16,.16,16052712],[-.08,0,0,.19,.17,.17,14688298],[.22,0,0,.17,.105,.105,16052712],[.4,0,0,.09,.055,.055,16052712],[.49,0,0,.035,.066,.066,14688298]],at:[[0,.08,.2]],h:.17,crushAt:.33,rate:620,shard:[16052712,14688298],ss:.75},lychee:{parts:[[.07,.02,0,.23,.23,.23,16775925],[-.07,-.02,0,.25,.25,.25,14039632],[.19,-.17,.13,.11,.035,.09,14039632],[.22,-.16,-.11,.09,.035,.11,13185098],[-.31,.02,0,.04,.04,.04,7031338]],at:[[0,.08,.3]],h:.26,crushAt:.4,rate:620,shard:[14039632,16774126],ss:.8}},Di=(i,e={})=>new bt({color:i,roughness:.45,clearcoat:.6,clearcoatRoughness:.25,...e}),Cm=(i,e=32)=>new es(i.map(t=>new ce(t[0],t[1])),e),r_={lemon(){let i=[[0,-.45],[.03,-.445],[.05,-.42],[.075,-.385]];for(let s=0;s<=20;s++){let a=.42+(Math.PI-.84)*s/20;i.push([.255*Math.pow(Math.sin(a),.8),-.4*Math.cos(a)])}i.push([.075,.385],[.05,.42],[.03,.445],[0,.45]);let e=Cm(i,36),t=e.attributes.position;for(let s=0;s<t.count;s++){let a=t.getX(s),o=t.getY(s),l=t.getZ(s),c=1+.014*Math.sin(a*60+o*31)*Math.sin(l*55-o*27);t.setXYZ(s,a*c,o,l*c)}e.computeVertexNormals(),e.rotateZ(Math.PI/2);let n=new Jt;n.add(new Oe(e,Di(16769354,{roughness:.55})));let r=new Oe(new ai(.022,.03,.035,10),Di(8824892));return r.rotation.z=Math.PI/2,r.position.x=-.455,n.add(r),n},orange(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=256/2;t.fillStyle="#f37a12",t.fillRect(0,0,256,256),t.fillStyle="#fff1d2",t.beginPath(),t.arc(n,n,n*.9,0,7),t.fill();for(let c=0;c<10;c++){let h=c/10*6.2832+.05,u=(c+1)/10*6.2832-.05,d=t.createRadialGradient(n,n,n*.1,n,n,n*.82);d.addColorStop(0,"#ffb646"),d.addColorStop(1,"#ff8f1a"),t.fillStyle=d,t.beginPath(),t.moveTo(n+Math.cos((h+u)/2)*n*.1,n+Math.sin((h+u)/2)*n*.1),t.arc(n,n,n*.82,h,u),t.closePath(),t.fill(),t.strokeStyle="rgba(255,225,160,.55)",t.lineWidth=1.2;for(let p=1;p<5;p++){let f=h+(u-h)*p/5;t.beginPath(),t.moveTo(n+Math.cos(f)*n*.22,n+Math.sin(f)*n*.22),t.lineTo(n+Math.cos(f)*n*.76,n+Math.sin(f)*n*.76),t.stroke()}}t.fillStyle="#fff6e2",t.beginPath(),t.arc(n,n,n*.09,0,7),t.fill();let r=new Mt(e);r.colorSpace=ut,r.anisotropy=8;let s=Di(16777215,{map:r,roughness:.3}),a=Di(15956498,{roughness:.6}),o=new Jt;o.add(new Oe(new ai(.262,.262,.115,44),[a,s,s]));let l=new Oe(new ia(.262,.06,12,44),a);return l.rotation.x=Math.PI/2,o.add(l),o},cola(){let i=Cm([[0,0],[.11,0],[.142,.012],[.152,.04],[.152,.1],[.14,.17],[.126,.24],[.132,.31],[.15,.39],[.156,.46],[.15,.53],[.128,.6],[.098,.67],[.072,.74],[.058,.8],[.054,.85],[.064,.862],[.064,.885],[.054,.89],[.054,.905],[0,.905]],36),e=256,t=document.createElement("canvas");t.width=e,t.height=64;let n=t.getContext("2d");n.fillStyle="#df1f2b",n.fillRect(0,0,e,64),n.strokeStyle="#ffffff",n.lineWidth=7,n.lineCap="round",n.beginPath();for(let d=0;d<=e;d+=4){let p=32+13*Math.sin(d/e*6.2832*2);d?n.lineTo(d,p):n.moveTo(d,p)}n.stroke();let r=new Mt(t);r.colorSpace=ut,r.wrapS=ni;let s=new Jt,a=new Jt;s.add(a),a.add(new Oe(i,Di(15333102,{roughness:.06,clearcoat:1,clearcoatRoughness:.03})));let o=new Oe(new ai(.159,.156,.15,36,1,!0),Di(16777215,{map:r,roughness:.5,clearcoat:.2}));o.position.y=.45,a.add(o);let l=[];for(let d=0;d<=44;d++){let p=d/44*6.2832,f=.07+.006*Math.cos(p*22);l.push(new ce(Math.cos(p)*f,Math.sin(p)*f))}let c=new oo(new na(l),{depth:.04,bevelEnabled:!0,bevelSize:.006,bevelThickness:.008,bevelSegments:2});c.rotateX(-Math.PI/2);let h=new Oe(c,Di(14622507,{roughness:.3,metalness:.4}));h.position.y=.885,a.add(h),a.position.y=-.45,s.rotation.z=-Math.PI/2;let u=new Jt;return u.add(s),u},lychee(){let t=l=>{let c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),p=c.getZ(h),f=Math.hypot(u,d,p)||1,v=Math.acos(d/f),m=Math.atan2(p,u),y=1+.05*Math.pow(Math.abs(Math.sin(v*13)*Math.sin(m*Math.max(3,Math.round(13*Math.sin(v))))),.6);c.setXYZ(h,u*y,d*y,p*y)}return l.computeVertexNormals(),l},n=Di(13840458,{roughness:.62,clearcoat:.25,side:Zn}),r=new Jt,s=new Jt;r.add(s),s.add(new Oe(t(new Yn(.238,52,30,0,6.2832,1.12,Math.PI-1.12)),n));let a=new Oe(new Yn(.238*.94,36,26),Di(16776439,{roughness:.12,clearcoat:1,clearcoatRoughness:.05,sheen:.6}));a.position.y=.035,s.add(a);let o=new Oe(new ai(.02,.028,.06,8),Di(7031338,{roughness:.8,clearcoat:0}));return o.position.y=-.238-.02,s.add(o),s.rotation.z=-.35,s.rotation.x=.3,r}},Gd={},Pc=3,d1=16,Ic=Wi?3200:11e3,_a=new Mn(new Yn(1,14,10),new bt({roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),d1),Sa=new Mn(new Yn(1,6,4),new bt({color:16777215,roughness:.1,clearcoat:1,transparent:!0,opacity:.5,depthWrite:!1,depthTest:!1}),Ic);{let i=Sa.instanceMatrix.array;i.fill(0);for(let e=15;e<i.length;e+=16)i[e]=1}Sa.renderOrder=.5;for(let i of[_a,Sa])i.frustumCulled=!1,i.visible=!1,ht.add(i);var Qe={paw:[],bub:new Float32Array(Ic*6),next:0,gas:0,acc:0,rate:0},pc=new ze,Pm=new Tt,xo=new U,Wd=new U,s_=new U(0,1,0),Lc=[[1.7,.25,1.15,5,4],[1.15,.95,1.25,4,4],[2.2,1.55,.95,6,3],[.95,.35,.85,3,3]],Gc=4,Dc=Lc.length*Gc,a_=new bt({color:16777215,roughness:.4,clearcoat:.5,side:Zn});function o_(i,e,t,n,r,s=.74){let a=[],o=[],l=n+1,c=(p,f,v)=>{let m=i*f/n,y=e+t*v/r;a.push(-p*Math.cos(m)*Math.sin(y),p*Math.cos(y),p*Math.sin(m)*Math.sin(y))};for(let p of[1,s])for(let f=0;f<=r;f++)for(let v=0;v<=n;v++)c(p,v,f);let h=l*(r+1),u=(p,f,v)=>p*h+v*l+f;for(let p=0;p<r;p++)for(let f=0;f<n;f++)o.push(u(0,f+1,p),u(0,f,p),u(0,f+1,p+1),u(0,f,p),u(0,f,p+1),u(0,f+1,p+1)),o.push(u(1,f,p),u(1,f+1,p),u(1,f+1,p+1),u(1,f,p+1),u(1,f,p),u(1,f+1,p+1));for(let p=0;p<n;p++)for(let f of[0,r])o.push(u(0,p,f),u(0,p+1,f),u(1,p+1,f),u(0,p,f),u(1,p+1,f),u(1,p,f));for(let p=0;p<r;p++)for(let f of[0,n])o.push(u(0,f,p),u(0,f,p+1),u(1,f,p+1),u(0,f,p),u(1,f,p+1),u(1,f,p));let d=new dt;return d.setAttribute("position",new Fe(a,3)),d.setIndex(o),d=d.toNonIndexed(),d.computeVertexNormals(),d}var Uc=Lc.map(i=>{let e=new Mn(o_(i[0],i[1],i[2],i[3]+2,i[4]+2),a_,Pc*Gc);return e.frustumCulled=!1,e.visible=!1,ht.add(e),e}),Hn=new Float32Array(Pc*Dc*10),Wc=Wi?160:380,ys=new Mn(new ts(1,6),new bt({metalness:.35,roughness:.18,envMapIntensity:3.2,emissive:16777215,emissiveIntensity:.32,side:Zn}),Wc);ys.frustumCulled=!1;ys.visible=!1;ht.add(ys);var fn=new Float32Array(Wc*8);{let i=[16771496,16777215,16759001,11068671,14271231,16774084].map(e=>new Me(e));for(let e=0,t=0;e<Wc;e++,t+=8)fn[t]=Math.random()*6.2832,fn[t+1]=Math.sqrt(Math.random())*.86,fn[t+2]=Math.random(),fn[t+3]=.014+Math.random()*Math.random()*.034,fn[t+4]=Math.random()-.5,fn[t+5]=Math.random()-.5,fn[t+6]=Math.random()-.5,fn[t+7]=Math.random()*100,ys.setColorAt(e,i[e%i.length])}var Ap=new Cn(new U(0,-1,0),9);function l_(){Qe.paw.length=0,Qe.bub.fill(0),Qe.next=0,Qe.gas=0,Qe.acc=0,Qe.rate=0,Qe.h0=0,Ap.constant=9;let i=Qe.K=i_[Re[Ee].fizz],e=i.parts.length,t=new Me,n=new ze().makeScale(0,0,0);for(let o=0;o<d1;o++)_a.setMatrixAt(o,n),_a.setColorAt(o,t.set(i.parts[o%e][6]));_a.instanceColor.needsUpdate=!0,Uc.forEach((o,l)=>{for(let c=0;c<Pc*Gc;c++)o.setMatrixAt(c,n),o.setColorAt(c,t.set(i.shard[(c+l)%2]));o.instanceColor.needsUpdate=!0});for(let o of Qe.models||[])o.visible=!1;let r=Re[Ee].fizz;Qe.models=Gd[r]||(Gd[r]=i.at.map(()=>{let o=r_[r]();return o.traverse(l=>{l.frustumCulled=!1}),ht.add(o),o}));for(let[o,l,c]of i.at){let h=0,u=1e9;for(let d=0;d<pe*3;d+=3){if(G[d+1]<Sn)continue;let p=(G[d]-o)*(G[d]-o)+(G[d+2]-l)*(G[d+2]-l);p<u&&(u=p,h=d)}Qe.paw.push({v:h,rot:c,crushed:0,fizz:0,age:0,x:0,y:0,z:0})}let s=new Tt,a=new U;for(let o=0,l=0;o<Pc*Dc;o++,l+=10){let c=Math.random()*2-1,h=Math.random()*6.283,u=Math.sqrt(1-c*c),d=.55+.45*Math.random();Hn[l]=u*Math.cos(h)*.3*d*i.ss,Hn[l+1]=c*.16*d*i.ss,Hn[l+2]=u*Math.sin(h)*.22*d*i.ss,s.setFromAxisAngle(a.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),Math.random()*6.283).toArray(Hn,l+3);let p=(.7+Math.random()*.4)*i.ss;Hn[l+7]=.36*p,Hn[l+8]=.25*p,Hn[l+9]=.26*p}}function p1(i){let e=Qe.bub,t=Qe.K,n=t.parts.length,r=0,s=0,a=0,o=0;for(let u=0;u<pe*3;u+=3)G[u+1]>s&&(s=G[u+1]),a+=G[u],o+=G[u+2];a/=pe,o/=pe,Qe.gas>0&&!Qe.h0&&(Qe.h0=s);let l=Qe.h0?Qe.h0*(1-.3*(1-1/ms)):9;Ap.constant=l,Qe.paw.forEach((u,d)=>{let p=G[u.v+1];if(!u.crushed&&p<t.crushAt&&i>0){u.dmg=(u.dmg||0)+i;let y=Math.min(3,u.dmg/.6|0);y>(u.stage||0)&&(u.stage=y,y<3&&Ie.crack(3+y*2,!1)),y>=3&&(u.crushed=1,u.fizz=16,u.age=0,Ie.crack(7,!0),Ie.fizzOpen())}u.x=G[u.v],u.z=G[u.v+2],u.y=Math.max(t.h,Math.min(p,l)-t.h-.02),Pm.setFromAxisAngle(s_,u.rot);{let y=Qe.models[d],x=!u.crushed&&p<t.crushAt?1:0,g=u.stage||0;y.visible=!u.crushed,y.position.set(u.x,u.y,u.z),y.rotation.y=u.rot+x*.03*(1+g)*Math.sin(performance.now()*.07),y.scale.set(1+.05*x*(1+g),1-.07*x*(1+g),1+.05*x*(1+g))}u.crushed&&(u.age+=i);let f=Math.min(1,u.age/.6),v=1-(1-f)*(1-f);for(let y=0,x=d*Dc*10;y<Dc;y++,x+=10){let g=u.crushed?1:0,_=1+.9*v;xo.set(Hn[x]*_,0,Hn[x+2]*_).applyQuaternion(Pm);let A=u.x+xo.x-a,M=u.z+xo.z-o,w=Math.hypot(A,M)||1e-6,T=wo(A/w,M/w)*.97-.42*t.ss;w>T&&(A*=T/w,M*=T/w);let b=u.y+Hn[x+1],C=Math.min(.2+y%4*.015,Math.max(.12,p-.1));pc.compose(xo.set(a+A,b+(C-b)*v,o+M),Im.fromArray(Hn,x+3),Wd.set(Hn[x+7]*g,Hn[x+8]*g,Hn[x+9]*g)),Uc[y%Lc.length].setMatrixAt(d*Gc+(y/Lc.length|0),pc)}let m=!u.crushed&&u.stage?u.stage:0;if(u.fizz>0||m){u.fizz>0&&(u.fizz-=i);let y=5*Math.pow(Math.max(0,u.fizz)/16,2.4),x=m?22*m:t.rate*y+Math.min(400,Vn*900)/t.at.length;r+=x;for(let g=0;g<60;g++){let _=(Math.random()*pe|0)*3;G[_+1]>Sn&&(rn[_+1]+=(Math.random()-.35)*2.2*y)}for(u.acc=(u.acc||0)+x*i;u.acc>=1;){u.acc--;let g=Qe.next*6;if(Qe.next=(Qe.next+1)%Ic,Qe.gas++,m||Math.random()<.22)e[g]=u.x+(Math.random()-.5)*1,e[g+2]=u.z+(Math.random()-.5)*.8;else{let _=Math.random()*6.2832,A=Math.cos(_),M=Math.sin(_),w=Math.sqrt(Math.random())*.93*wo(A,M);e[g]=a+A*w,e[g+2]=o+M*w}e[g+1]=.03+Math.random()*.25,e[g+3]=.007+Math.random()*Math.random()*.03,e[g+4]=1+Math.random()*1.8;{let _=e[g]-a,A=e[g+2]-o,M=Math.hypot(_,A)||1e-6;e[g+5]=Math.min(.999,M/wo(_/M,A/M))}}}});let c=Sa.instanceMatrix.array;for(let u=0,d=0;u<Ic;u++,d+=6){let p=0;if(e[d+4]>0){let v=Math.min(s*Math.pow(1-Math.pow(e[d+5],2.4),.34)-.03,l)-e[d+3];e[d+1]+=(.3+e[d+3]*22)*i,e[d]+=Math.sin(e[d+1]*31+u)*.1*i,e[d+1]>=v&&(e[d+1]=v,e[d+4]-=i),p=e[d+3]*Math.min(1,e[d+4]*6)}let f=u*16;c[f]=c[f+5]=c[f+10]=p,c[f+12]=e[d],c[f+13]=e[d+1],c[f+14]=e[d+2]}Qe.spin=(Qe.spin||0)+i*(.35+5*Math.min(1,r/260+Vn*3));let h=Math.min(s,l)-.07;for(let u=0,d=0;u<Wc;u++,d+=8){let p=fn[d+7],f=fn[d]+.12*Math.sin(Qe.spin*.3+p),v=Math.cos(f),m=Math.sin(f),y=fn[d+1]*(wo(v,m)-.12),x=.05+(.5+.5*Math.sin(Qe.spin*.21+p))*fn[d+2]*Math.max(.05,h-.05);pc.compose(xo.set(a+v*y,x,o+m*y),Im.setFromAxisAngle(Wd.set(fn[d+4],fn[d+5],fn[d+6]).normalize(),Qe.spin*(.6+u%5*.25)+p),Wd.set(fn[d+3],fn[d+3],fn[d+3])),ys.setMatrixAt(u,pc)}ys.instanceMatrix.needsUpdate=!0,_a.instanceMatrix.needsUpdate=!0,Sa.instanceMatrix.needsUpdate=!0;for(let u of Uc)u.instanceMatrix.needsUpdate=!0;ms=1+1.15*(1-Math.exp(-Qe.gas/3600)),Qe.rate=r}var Im=new Tt,In=[[-.96,.16],[0,.5],[.96,.16],[-.5,-.5],[.5,-.5]],ga=.37,lr=In.length,Ln=[],Lr=[];for(let i=0;i<lr;i++)for(let e=1,t=0;e>.15;e-=.2,t++){let n=Math.max(5,Math.round((Wi?100:240)*e*e)),r=t*1.3+i,s=Math.cos(r),a=Math.sin(r);for(let o=0;o<n;o++){let l=1-(o+.5)/n*2,c=Math.sqrt(1-l*l),h=o*2.39996323,u=c*Math.cos(h),d=c*Math.sin(h);Ln.push(In[i][0]+(u*s-l*a)*e*ga,ga+.02+(u*a+l*s)*e*ga,In[i][1]+d*e*ga),Lr.push(i)}}var Un=Lr.length,cs=Un*2,zo=new Mn(new ia(1,.3,5,7,2.1),new bt({roughness:.85,clearcoat:0,sheen:.3}),Un),Fo=new Mn(new lo(1,0),new bt({roughness:.9,clearcoat:0,flatShading:!0}),cs);for(let i of[zo,Fo])i.frustumCulled=!1,i.visible=!1,i.castShadow=!0,ht.add(i);var ve={q:new Float32Array(Un*4),s:new Float32Array(Un),st:new Uint8Array(Un),p:new Float32Array(Un*3),u:new Float32Array(Un*3),ax:new Float32Array(Un*3),ang:new Float32Array(Un),hm:new Float32Array(1600),broken:0,per:new Int32Array(lr),tot:new Int32Array(lr)},jt={p:new Float32Array(cs*3),u:new Float32Array(cs*3),st:new Uint8Array(cs),s:new Float32Array(cs),q:new Float32Array(cs*4)};{let i=new Tt,e=new U,t=[16752061,16771504,12560639,10479308,16760719].map(o=>new Me(o)),n=new Me(16777215),r=new Me,s=401,a=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<Un;o++){i.setFromAxisAngle(e.set(a()-.5,a()-.5,a()-.5).normalize(),a()*6.283).toArray(ve.q,o*4),ve.s[o]=.052+a()*.03,ve.ax[o*3]=a()-.5,ve.ax[o*3+1]=a()-.5,ve.ax[o*3+2]=a()-.5,ve.tot[Lr[o]]++;let l=r.copy(t[Lr[o]%t.length]).lerp(n,a()*.45).clone();zo.setColorAt(o,l);for(let c=0;c<2;c++){let h=o*2+c;Fo.setColorAt(h,l),jt.s[h]=.014+a()*.022,i.setFromAxisAngle(e.set(a()-.5,a()-.5,a()-.5).normalize(),a()*6.283).toArray(jt.q,h*4)}}}function c_(i,e,t){let n=Math.hypot(i,t)||1,r=i/n,s=t/n,a=1/(Math.pow(Math.pow(Math.abs(r),3)+Math.pow(Math.abs(s),3),1/3)||1);r*=a,s*=a;let o=Math.pow(Math.max(0,1-Math.pow(Math.abs(e),2.4)),1/2.4);return[r*o*1.36,.46*e,s*o*1.02]}var h_=()=>pt(32,107,()=>[255,220,232]);function u_(){ve.st.fill(0),ve.hm.fill(0),ve.broken=0,ve.ang.fill(0),ve.per.fill(0),jt.st.fill(0),ve.doom&&ve.doom.fill(0),ve.dmg&&(ve.dmg.fill(0),ve.stage.fill(0))}var fc=new Tt,d_=new Tt,Rr=new U,Xd=new U,mc=new ze;function qd(i,e,t,n){let r=i*3;ve.st[i]=1,ve.broken++,ve.per[Lr[i]]++,ve.p[r]=Ln[r],ve.p[r+1]=Ln[r+1],ve.p[r+2]=Ln[r+2];let s=Ln[r]-e,a=Ln[r+2]-t,o=Math.hypot(s,a)||1;s/=o,a/=o;let l=(.7+Math.random()*1.9)*n;ve.u[r]=s*l+(Math.random()-.5)*.9,ve.u[r+1]=.5+Math.random()*2.2*n,ve.u[r+2]=a*l+(Math.random()-.5)*.9;for(let c=0;c<2;c++){let h=(i*2+c)*3,u=(.9+Math.random()*2.4)*n;jt.st[i*2+c]=1,jt.p[h]=Ln[r],jt.p[h+1]=Ln[r+1],jt.p[h+2]=Ln[r+2],jt.u[h]=s*u+(Math.random()-.5)*1.6,jt.u[h+1]=.6+Math.random()*2.8*n,jt.u[h+2]=a*u+(Math.random()-.5)*1.6}}function Lm(i,e,t,n,r){let s=ve.hm,a=40,o=.11,l=-a*o/2;e[t+1]-=9*n,i[t]+=e[t]*n,i[t+1]+=e[t+1]*n,i[t+2]+=e[t+2]*n;let c=Math.hypot(i[t],i[t+2]);c>2.02&&(i[t]*=2.02/c,i[t+2]*=2.02/c,e[t]=e[t+2]=0);let h=Math.min(a-1,Math.max(0,(i[t]-l)/o|0)),u=Math.min(a-1,Math.max(0,(i[t+2]-l)/o|0));if(i[t+1]>s[h+u*a]+.025||e[t+1]>=0)return!1;for(let[d,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=h+d,v=u+p;f>=0&&f<a&&v>=0&&v<a&&s[f+v*a]<s[h+u*a]-.04&&(h=f,u=v,i[t]+=d*o,i[t+2]+=p*o)}return i[t+1]=s[h+u*a]+.025,s[h+u*a]+=r,!0}function f1(i){let e=0;if(ve.held=0,i>0){for(let a of Je){if(a.pinch)continue;let o=a.plate?0:a.r+.07,l=o*o;for(let c=0,h=0;c<Un;c++,h+=3){if(ve.st[c])continue;let u=Ln[h]-a.c.x,d=Ln[h+1]-a.c.y,p=Ln[h+2]-a.c.z;(a.plate?u*a.ax+d*a.ay+p*a.az<.06&&u*u+d*d+p*p<a.r*a.r:u*u+d*d+p*p<l)&&(qd(c,a.c.x,a.c.z,1),e++)}}let t=ve.doom||(ve.doom=new Uint8Array(lr)),n=ve.dmg||(ve.dmg=new Float32Array(lr)),r=ve.stage||(ve.stage=new Uint8Array(lr)),s=0;for(let a of Je)if(a.plate&&a.depth>a.maxDepth*.3)t.fill(2);else if(a.pinch&&a.depth>a.maxDepth*.4){let o=-1,l=1e9,c=a.touch.anchor;for(let h=0;h<lr;h++){let u=Math.hypot(c.x-In[h][0],c.z-In[h][1]);u<l&&(l=u,o=h)}l<ga+.35&&!t[o]&&(s|=1<<o)}ve.held=s;for(let a=0;a<lr;a++)if(s>>a&1){n[a]+=i;let o=Math.min(3,n[a]/.6|0);if(o>r[a])if(r[a]=o,o>=3)t[a]=2;else{Ie.crack(3+o*2,!1);let l=10;for(let c=0;c<Un&&l;c++)!ve.st[c]&&Lr[c]===a&&Math.random()<.08&&(qd(c,In[a][0],In[a][1],.45),l--,e++)}}for(let a=0;a<lr;a++){if(!t[a]&&ve.per[a]>ve.tot[a]*.5&&(t[a]=1),!t[a]||ve.per[a]>=ve.tot[a])continue;let o=t[a]===2?90:34,l=t[a]===2?1.15:.6;for(let c=0;c<Un&&o;c++)!ve.st[c]&&Lr[c]===a&&(qd(c,In[a][0],In[a][1],l),o--,e++)}}for(let t=0,n=0;t<Un;t++,n+=3){let r=ve.s[t];if(ve.st[t]===0){Rr.set(Ln[n],Ln[n+1],Ln[n+2]),fc.fromArray(ve.q,t*4);let s=Lr[t];if(ve.held>>s&1){let a=1+ve.stage[s],o=.03*a*Math.sin(performance.now()*.07),l=Math.cos(o),c=Math.sin(o),h=1+.05*a,u=(Rr.x-In[s][0])*h,d=(Rr.z-In[s][1])*h;Rr.set(In[s][0]+u*l+d*c,Rr.y*(1-.07*a),In[s][1]-u*c+d*l)}}else ve.st[t]===1&&(ve.ang[t]+=8*i,Lm(ve.p,ve.u,n,i,.03)&&(ve.st[t]=2)),r*=.8,Rr.set(ve.p[n],ve.p[n+1],ve.p[n+2]),fc.fromArray(ve.q,t*4).premultiply(d_.setFromAxisAngle(Xd.set(ve.ax[n],ve.ax[n+1],ve.ax[n+2]).normalize(),ve.ang[t]));mc.compose(Rr,fc,Xd.set(r,r,r*.6)),zo.setMatrixAt(t,mc)}for(let t=0,n=0;t<cs;t++,n+=3){let r=jt.st[t]?jt.s[t]:0;jt.st[t]===1&&Lm(jt.p,jt.u,n,i,.008)&&(jt.st[t]=2),mc.compose(Rr.set(jt.p[n],jt.p[n+1],jt.p[n+2]),fc.fromArray(jt.q,t*4),Xd.set(r,r*.7,r)),Fo.setMatrixAt(t,mc)}zo.instanceMatrix.needsUpdate=!0,Fo.instanceMatrix.needsUpdate=!0,e&&Ie.crack(Math.min(7,1+(e>>2)),e>12)}var Xc={n:6,H:.17,R:.76};function Dm(i,e){return[Xc.R*(1+.075*Math.sin(2*e+i*1.7)+.045*Math.sin(3*e+i*2.9+1)+.02*Math.sin(5*e+i)),.07*Math.sin(i*2.3+.4),.07*Math.cos(i*1.9+1),.028*Math.sin(2*e+i*1.1)+.014*Math.sin(3*e+i*2)]}function m1(i,e,t){let{n,H:r}=Xc,s=Math.atan2(i,t),a=Math.hypot(i,t)||1,o=i/a,l=t/a,c=.84;if(e>c||e<-c){let v=e>0,m=v?n-1:0,y=Dm(m,s),x=Math.sqrt((1-Math.abs(e))/(1-c)),g=y[0]*.6*x;return[o*g+y[1],(v?n*r+.012*(1-x*x):-.012*(1-x*x))+y[3]*x,l*g+y[2],m,v?1:-1]}let h=(e+c)/(2*c)*n,u=Math.min(n-1,Math.floor(h)),d=(h-u)*2-1,p=Dm(u,s),f=p[0]*(.6+.4*Math.sqrt(Math.max(0,1-d*d)));return[o*f+p[1],(u+.5+d*.5)*r+p[3],l*f+p[2],u,d]}function jd(){let i=[],e=[],t=Xc.n,n=.84,r=77,s=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<t;a++){let o=-n+(a+.5)*2*n/t,l=Math.sqrt(1-o*o);for(let c=0;c<16;c++){let h=(c+.5*(a%2)+(s()-.5)*.4)/16*6.2832;i.push([l*Math.sin(h),o,l*Math.cos(h)]),e.push(a*4+(c>>2))}}for(let a of[1,-1]){let o=24+(a>0?0:1);i.push([0,a,0]),e.push(o);for(let l=0;l<7;l++){let c=(l+s()*.3)/7*6.2832,h=.955*a,u=Math.sqrt(1-h*h);i.push([u*Math.sin(c),h,u*Math.cos(c)]),e.push(o)}}return{S:i,P:e}}function p_(){let i=[[255,205,220],[255,224,190],[255,243,184],[206,240,196],[196,232,250],[214,206,255]];return pt(768,113,(e,t,n)=>{let r=m1(e,t,n),s=i[r[3]%i.length],a=1-.22*Math.pow(Math.abs(r[4]),6);return[s[0]*a,s[1]*a,s[2]*a]})}var Ma={a:.8,R:1.5,phi:.62,T:.27,e:.12,seeds:[]};for(let[i,e]of[[.52,[-.2,.2]],[.82,[-.36,0,.36]],[1.1,[-.44,-.15,.15,.44]]])for(let t of e)Ma.seeds.push([i*Math.sin(t),Ma.a-i*Math.cos(t),Math.sin(t),-Math.cos(t)]);function g1(i,e,t){let{a:n,R:r,phi:s,T:a,e:o}=Ma,l=1-Math.abs(t),c=Math.hypot(i,e)||1,h=i/c,u=e/c,d=Math.abs(h)*Math.cos(s)+u*Math.sin(s),p=u*n,f=p+Math.sqrt(p*p+r*r-n*n),v=d>1e-4?n*Math.sin(s)/d:1e9,m=Math.pow(Math.pow(f,-10)+Math.pow(v,-10),-.1),y,x;if(l<.5)y=(m-o)*Math.sqrt(l/.5),x=a;else if(l<.62){let M=(l-.5)/.12*Math.PI/2;y=m-o+o*Math.sin(M),x=a-o+o*Math.cos(M)}else y=m,x=(a-o)*(1-l)/.38;let g=h*y,_=u*y,A=_+.55;return[g,-.55+.625*A+.375*Math.sqrt(A*A+.01),t<0?-x:x,g,_,l<.56?1:0]}function f_(){return pt(768,127,(i,e,t)=>{let n=g1(i,e,t),r=Math.hypot(n[3],n[4]-Ma.a),s=Ma.R;if(r>s-.13)return Math.sin(n[3]*15+1.6*Math.sin(n[2]*11))>.25?[30,104,50]:[86,172,72];if(r>s-.23)return[226,242,196];if(n[5])for(let o of Ma.seeds){let l=n[3]-o[0],c=n[4]-o[1],h=l*o[2]+c*o[3],u=l*o[3]-c*o[2];if(h*h/.0036+u*u/.0011<1)return[44,26,24]}let a=vn((r-(s-.42))/.19);return[240+12*a,58+90*a,70+70*a]})}var To=[];for(let i=0;i<90;i++){let e=1-(i+.5)/90*2,t=Math.sqrt(1-e*e),n=i*2.39996323;To.push(t*Math.cos(n),e,t*Math.sin(n))}function x1(i,e,t){let n=Math.atan2(i,t),r=Math.acos(Math.max(-1,Math.min(1,e))),s=.8,a=vn((.3+.48*Math.pow(.5+.5*Math.cos(5*n),1.3)-r)/.07),o=-1;if(a<1)for(let p=0;p<To.length;p+=3){let f=i*To[p]+e*To[p+1]+t*To[p+2];f>o&&(o=f)}let l=Math.acos(Math.min(1,o)),c=(1-a)*Math.exp(-l*l/.0032),h=.98*(.6+.4*vn((e+1.05)/1.25))*(1-.035*c)*(1+.04*a),u=e*(1.15-.2*e)+.035*a+.2*vn((.15-r)/.13),d=u+1.22;return u=-1.22+.625*d+.375*Math.sqrt(d*d+.012),[i*h*s,u*s,t*h*s,a,l,r,n]}function m_(){return pt(768,131,(i,e,t)=>{let n=x1(i,e,t);if(n[3]>.5){let a=n[5]<.15?.2:.5+.5*Math.cos(5*n[6]);return[58+44*a,138+40*a,50+16*a]}if(n[4]<.034)return[252,224,120];let r=vn((.085-n[4])/.05),s=vn((.95-n[5])/.5);return[(228+16*s)*(1-.2*r),(34+60*s)*(1-.3*r),(46+40*s)*(1-.3*r)]})}function v1(i){let e=Xc.n,t=.84,n=i.H,r=(s,a)=>[i.R[s%2]*(1+i.wob*(.075*Math.sin(2*a+s*1.7)+.045*Math.sin(3*a+s*2.9+1))+i.lobe*Math.cos(5*a+s*1.3)),i.off*Math.sin(s*2.3+.4),i.off*Math.cos(s*1.9+1),i.wob*(.028*Math.sin(2*a+s*1.1)+.014*Math.sin(3*a+s*2))];return(s,a,o)=>{let l=Math.atan2(s,o),c=Math.hypot(s,o)||1,h=s/c,u=o/c;if(a>t||a<-t){let y=a>0,x=y?e-1:0,g=r(x,l),_=Math.sqrt((1-Math.abs(a))/(1-t)),A=g[0]*.6*_;return[h*A+g[1],(y?e*n+.012*(1-_*_):-.012*(1-_*_))+g[3]*_,u*A+g[2],x,y?1:-1,.6*_,l]}let d=(a+t)/(2*t)*e,p=Math.min(e-1,Math.floor(d)),f=(d-p)*2-1,v=r(p,l),m=.6+.4*Math.sqrt(Math.max(0,1-f*f));return[h*v[0]*m+v[1],(p+.5+f*.5)*n+v[3],u*v[0]*m+v[2],p,f,m,l]}}var y1=v1({H:.18,R:[.8,.77],wob:.5,lobe:.012,off:.06});function g_(){return pt(768,137,(i,e,t)=>{let n=y1(i,e,t),r=n[5],s=n[6],a=1-.2*Math.pow(Math.abs(n[4]),6);if(r>.93){let l=n[3]%2?[208,34,44]:[146,198,58],c=.93+.07*Math.sin(s*37+n[3]);return[l[0]*c,l[1]*c,l[2]*c]}for(let l=0;l<5;l++){let c=l*1.2566,h=Math.sin(c),u=Math.cos(c),d=r*Math.sin(s)-.15*h,p=r*Math.cos(s)-.15*u,f=d*h+p*u,v=d*u-p*h;if(f*f/.0042+v*v/.0011<1)return[96,54,28]}let o=.3*(.42+.58*Math.pow(.5+.5*Math.cos(5*s),2));return r<o?[244,228,170]:r<o+.018?[226,206,140]:[255*a,245*a,212*a]})}var _1=v1({H:.15,R:[.74,.8],wob:.3,lobe:0,off:.07});function x_(){return pt(768,139,(i,e,t)=>{let n=_1(i,e,t),r=n[5],s=n[6],a=n[3]%2,o=1-.2*Math.pow(Math.abs(n[4]),6);if(r>.93)return a?[255,142,26]:[255,218,52];let l=s*1.5915+n[3]*.37,c=Math.abs(l-Math.round(l))*.6283*r;if(r>.85||r<.055||c<.017)return[255*o,247*o,224*o];let h=.9+.1*Math.sin(s*70+r*26)*Math.sin(r*60+n[3]);return a?[255*h*o,166*h*o,44*h*o]:[255*h*o,232*h*o,104*h*o]})}var Dr=new dt;Dr.setAttribute("position",new rt(new Float32Array(pe*3),3).setUsage(tn));var _c=new Float32Array(pe*3);Dr.setAttribute("normal",new rt(_c,3).setUsage(tn));Dr.setIndex(Ht.index);Dr.boundingSphere=new dn(new U(0,.8,0),4);var ps=new Oe(Dr,new bt({color:16777215,transparent:!0,opacity:.16,roughness:.14,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1}));ps.frustumCulled=!1;ps.visible=!1;ps.renderOrder=1;ht.add(ps);function M1(){let i=Dr.attributes.position.array,e=Re[Ee].bag,t=Re[Ee].beads?Re[Ee].bigBeads?hs.skinOff:dp:null,n=Re[Ee].ooze||0;for(let s=0;s<pe*3;s+=3){let a=t?t[s/3]:n?e+n*ko[s/3]:e*(1+.35*Math.sin(be[s]*13+be[s+1]*7)*Math.sin(be[s+2]*11-be[s+1]*9));i[s]=G[s]+ft[s]*a,i[s+1]=Math.max(.004,G[s+1]+ft[s+1]*a),i[s+2]=G[s+2]+ft[s+2]*a}t&&(Re[Ee].bigBeads?Rm(i,hs.r,hs.skinNear,hs.C):Rm(i));let r=Re[Ee].crinkle||0;for(let s=0;s<pe*3;s+=3){let a=be[s]*9+be[s+2]*5,o=be[s+2]*11-be[s]*4,l=be[s]*23+be[s+1]*17+be[s+2]*19,c=ft[s]+r*(Math.sin(a)+.5*Math.sin(l)),h=ft[s+1]+r*.3*Math.sin(a+o),u=ft[s+2]+r*(Math.sin(o)+.5*Math.cos(l)),d=1/(Math.sqrt(c*c+h*h+u*u)||1);_c[s]=c*d,_c[s+1]=h*d,_c[s+2]=u*d}Dr.attributes.normal.needsUpdate=!0,Dr.attributes.position.needsUpdate=!0}function v_(i,e,t){let r=1-Math.abs(e),s=Math.hypot(i,t)||1,a=i/s,o=t/s,l=1/(Math.pow(Math.pow(Math.abs(a),4)+Math.pow(Math.abs(o)/.56,4),.25)||1),c=.22,h,u;if(r<.78)h=(l-c)*Math.sqrt(r/.78),u=.34;else if(r<.9){let d=(r-.78)/.12*Math.PI/2;h=l-c+c*Math.sin(d),u=.34-c+c*Math.cos(d)}else h=l,u=(.34-c)*(1-r)/.1;return[a*h,e<0?-u:u,o*h]}var y_=v_,Go=new Oe(new Ii(1,.07,.22),new nr({color:14859656,roughness:.8}));Go.position.set(1.35,.34,0);Go.castShadow=!0;Go.visible=!1;ht.add(Go);function __(){return pt(768,53,()=>[255,246,226])}function b1(i,e,t){let n=1-.17*i;i*=1.3,e*=.95*n,t*=.95*n;let r=e+.5;return e=-.5+.625*r+.375*Math.sqrt(r*r+.015),[i,e,t]}function M_(i,e,t){let n=1-.14*i,r=1.28*i,s=.8*n*t,a=.9*n*e-.1*i*i+.04,o=a+.52;return a=-.52+.625*o+.375*Math.sqrt(o*o+.015),[r,a,s]}function b_(i,e,t){let n=p=>p.map(f=>Math.pow(f,2.2)),r=(p,f,v)=>[p[0]+(f[0]-p[0])*v,p[1]+(f[1]-p[1])*v,p[2]+(f[2]-p[2])*v],s=Math.min(1,Math.max(0,(i+1.3)/2.6)),a=.04*Math.sin(i*9+t*7)*Math.sin(e*8+i*3),o=[.45,.68,.2],l=[.76,.82,.22],c=[1,.8,.16],h=[1,.6,.14],u=[.93,.33,.22],d=s<.3?r(o,l,vn(s/.3)):s<.6?r(l,c,vn((s-.3)/.3)):r(c,h,vn((s-.6)/.4));return d=r(d,u,.6*vn((s-.35)/.3)*vn((e-.45)/.5)*vn((t+.25)/.6)),n(d.map(p=>Math.min(1,Math.max(0,p+a))))}var S_=()=>pt(256,61,(i,e,t)=>{let n=.5+.5*Math.sin(i*9+e*7)*Math.sin(t*8+e*5);return[255,208-14*n,58-16*n]});function E_(i,e,t){let n=Math.sin(i*7+1.3)*Math.sin(e*7+.4)*Math.sin(t*7+2.1)+.5*Math.sin(i*13)*Math.sin(e*11+1)*Math.sin(t*12+2),r=.92*(1+.075*vn(n*1.7+.25)),s=e*r,a=s+.74;return s=-.74+.625*a+.375*Math.sqrt(a*a+.015),[i*r,s,t*r]}var w_=()=>pt(256,67,(i,e,t)=>{let n=.5+.5*Math.sin(i*8+t*6)*Math.sin(e*9+i*4);return[128-16*n,82-12*n,50-8*n]});function T_(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#fff3dc",t.fillRect(0,0,512,512);let n=8,r=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<4e3;a++)t.fillStyle=r()<.5?"rgba(255,255,255,.08)":"rgba(190,150,90,.05)",t.beginPath(),t.arc(r()*512,r()*512,1+r()*2.5,0,7),t.fill();let s=new Mt(e);return s.colorSpace=ut,s.anisotropy=8,s}var Be={total:520,left:0,holes:[],burstAt:.5,maxHoles:3,acc:0,wait:0,holeR:.17,inset:.2,drain:.14,absorbed:0,sip:0},S1=new Cn(new U(0,-1,0),9),_s=new dt;_s.setAttribute("position",new rt(new Float32Array(pe*3),3).setUsage(tn));_s.setAttribute("normal",Ht.attributes.normal);_s.setIndex(Ht.index);_s.boundingSphere=new dn(new U(0,.8,0),4);var Ea=new Oe(_s,new bt({color:16753951,roughness:.16,clearcoat:1,clearcoatRoughness:.05,side:Zn,clippingPlanes:[S1]}));Ea.frustumCulled=!1;Ea.visible=!1;ht.add(Ea);var zi=new Float32Array(pe),Fi=new Uint8Array(pe),Yd=0,Mc=!1;function A_(i,e){let t=Te.n;if(t){let s=1/Te.h,a=St*St,o=.2*.2,l=3*i*1.1;for(let c=Yd;c<pe;c+=3){if(Bn[c]>=1)continue;let h=G[c*3],u=G[c*3+1],d=G[c*3+2],p=(h-Ec)*s|0,f=u*s|0,v=(d-Ec)*s|0,m=!1;for(let y=-1;y<=1&&!m;y++){let x=v+y;if(!(x<0||x>=St))for(let g=-1;g<=1&&!m;g++){let _=f+g;if(!(_<0||_>=St))for(let A=-1;A<=1&&!m;A++){let M=p+A;if(M<0||M>=St)continue;let w=M+_*St+x*a;for(let T=rr[w+1],b=rr[w];b<T;b++){let C=sp[b];if(C>=t)continue;let P=ae[C*3]-h,I=ae[C*3+1]-u,O=ae[C*3+2]-d;if(P*P+I*I+O*O<o){m=!0;break}}}}}m&&(Bn[c]=Math.min(1,Bn[c]+l),Mc=!0)}Yd=(Yd+1)%3}let n=Be.absorbed/Be.total;if(n>0){Mc=!0;let s=.62*n,a=Math.min(1,e*3*i);for(let o=0;o<pe;o++)Bn[o]+=(s-Bn[o])*a*(Bn[o]<s?1:n)}if(!Mc)return;let r=Math.min(.5,e*5*i);if(r>.002){zi.fill(0),Fi.fill(0);for(let s=0;s<Yt.length;s+=3){let a=Yt[s],o=Yt[s+1],l=Yt[s+2],c=Bn[a],h=Bn[o],u=Bn[l];zi[a]+=h+u,zi[o]+=c+u,zi[l]+=c+h,Fi[a]+=2,Fi[o]+=2,Fi[l]+=2}for(let s=0;s<pe;s++)Bn[s]+=(zi[s]/Fi[s]-Bn[s])*r}Ht.attributes.stain.needsUpdate=!0}function R_(i,e){var r;if(e<.01)return;for(let s of Je){let a=0,o=1e9;for(let v=0;v<pe*3;v+=3){let m=G[v]-s.c.x,y=G[v+1]-s.c.y,x=G[v+2]-s.c.z,g=m*m+y*y+x*x;g<o&&(o=g,a=v)}if(o>(s.plate?9:.5))continue;(r=s.touch).sw??(r.sw=Math.random()<.5?-1:1);let l=s.touch.sw*(s.pinch?s.pinch.sg:1)*3.2*e*i,c=be[a],h=be[a+1],u=be[a+2],d=li[a],p=li[a+1],f=li[a+2];for(let v=0;v<pe*3;v+=3){let m=be[v]*c+be[v+1]*h+be[v+2]*u;if(m<.4)continue;let y=l*Math.exp(-(1-m)*10),x=Math.cos(y),g=Math.sin(y),_=li[v],A=li[v+1],M=li[v+2],w=(d*_+p*A+f*M)*(1-x);li[v]=_*x+(p*M-f*A)*g+d*w,li[v+1]=A*x+(f*_-d*M)*g+p*w,li[v+2]=M*x+(d*A-p*_)*g+f*w}Ht.attributes.colDir.needsUpdate=!0}let t=e*2*i,n=Math.min(.5,e*5*i);zi.fill(0),Fi.fill(0);for(let s=0;s<Yt.length;s+=3){let a=Yt[s],o=Yt[s+1],l=Yt[s+2],c=sr[a],h=sr[o],u=sr[l];zi[a]+=h+u,zi[o]+=c+u,zi[l]+=c+h,Fi[a]+=2,Fi[o]+=2,Fi[l]+=2}for(let s=0;s<pe;s++)sr[s]=Math.min(1,sr[s]+(zi[s]/Fi[s]-sr[s])*n+ko[s]*t);Ht.attributes.knead.needsUpdate=!0}function C_(i,e){let t=Te.n,n=Math.min(1,e*4);if(!t||n<.05)return;Be.sip+=Math.min(60,e*185)*i;let r=-1,s=1e9,a=12*n*i;for(let l=0;l<t;l++){let c=ae[l*3],h=ae[l*3+1]-Sn,u=ae[l*3+2],d=Math.sqrt(c*c+h*h+u*u)||1e-6,p=Vo[kc(c/d,h/d,u/d,kn)]*3,f=G[p+1]-Sn,v=d-Math.sqrt(G[p]*G[p]+f*f+G[p+2]*G[p+2]);if(v>.2){let m=Math.sqrt(c*c+u*u)||1;At[l*3]-=c/m*a,At[l*3+2]-=u/m*a}v<s&&(s=v,r=l)}if(Be.sip<1||s>.35)return;Be.sip--,Be.absorbed++;let o=t-1;for(let l=0;l<3;l++)ae[r*3+l]=ae[o*3+l],sn[r*3+l]=sn[o*3+l],At[r*3+l]=At[o*3+l];cr.fill(-1,r*ui,r*ui+ui),cr.fill(-1,o*ui,o*ui+ui),Te.n=o,Te.tick=0}function E1(){for(let i of Vi.holes.value)i.set(0,0,1,2);ms=1,Ea.visible=!1,Bn.fill(0),Mc=!1,Ht.attributes.stain.needsUpdate=!0}function P_(){vp(),ap("yolk"),E1(),Ea.visible=!1;let i=Re[Ee].juice||{color:16753951,atten:16747008,stain:[1,.36,.02]};i.fluid&&ap(i.fluid),ci.color.set(i.color),ci.attenuationColor.set(i.atten),Ea.material.color.set(i.color),Vi.stainCol.value.set(...i.stain),Be.left=Be.total,Be.absorbed=0,Be.sip=0,Be.holes.length=0,Be.acc=0,Be.wait=0,Te.n=0,At.fill(0),cr.fill(-1),Hi=0,hr.setDrawRange(0,0)}function I_(i){if(Be.wait-=i,Be.left>0&&Be.holes.length<Be.maxHoles&&da>Be.burstAt&&Be.wait<=0){let a=So*3,o=-1,l=0;for(let h=0,u=0;u<pe;h+=3,u++){let d=G[h]-G[a],p=G[h+1]-G[a+1],f=G[h+2]-G[a+2];if(d*d+p*p+f*f>.5)continue;let v=!0;for(let y of Je){if(y.plate)continue;let x=G[h]-y.c.x,g=G[h+1]-y.c.y,_=G[h+2]-y.c.z,A=y.pinch?y.bx:-y.ax,M=y.pinch?y.by:-y.ay,w=y.pinch?y.bz:-y.az,T=Math.max(0,x*A+g*M+_*w);if(Math.hypot(x-T*A,g-T*M,_-T*w)<y.r+.14){v=!1;break}}if(!v)continue;let m=Math.hypot(G[h]-Jn[h],G[h+1]-Sn-Jn[h+1],G[h+2]-Jn[h+2]);m>l&&(l=m,o=u)}let c=o>=0;for(let h of Be.holes)c&&Math.hypot(G[h*3]-G[o*3],G[h*3+1]-G[o*3+1],G[h*3+2]-G[o*3+2])<.6&&(c=!1);if(c){let h=be[o*3],u=be[o*3+1],d=be[o*3+2];Vi.holes.value[Be.holes.length].set(h,u,d,Math.cos(Be.holeR));for(let p=0;p<Ae.n;p++)h*Ke[p*3]+u*Ke[p*3+1]+d*Ke[p*3+2]>Math.cos(Be.holeR+.1)&&(on[p*4]=1);Ie.crack(5,!0),Be.holes.push(o),Be.acc+=34,Be.wait=2.5}}if(Be.holes.length&&Be.left>0){Be.acc+=(14+Math.min(106,Vn*260))*i;for(let a=0;a<2&&Be.acc>=1&&Be.left>0&&Te.n<Te.MAX;a++){Be.acc--,Be.left--;let o=Be.holes[Math.random()*Be.holes.length|0]*3,l=Te.n*3,c=()=>Math.random()-.5;ae[l]=G[o]-ft[o]*.03+c()*.09,ae[l+1]=G[o+1]-ft[o+1]*.03+c()*.09,ae[l+2]=G[o+2]-ft[o+2]*.03+c()*.09,At[l]=ft[o]*.45+c()*.25,At[l+1]=ft[o+1]*.45+c()*.25,At[l+2]=ft[o+2]*.45+c()*.25,sn[l]=ae[l],sn[l+1]=ae[l+1],sn[l+2]=ae[l+2],Te.n++}}let e=1-Be.left/Be.total,t=_s.attributes.position.array,n=0;for(let a=0;a<pe*3;a+=3)t[a]=G[a]-ft[a]*Be.inset,t[a+1]=G[a+1]-ft[a+1]*Be.inset,t[a+2]=G[a+2]-ft[a+2]*Be.inset,t[a+1]>n&&(n=t[a+1]);_s.attributes.position.needsUpdate=!0,S1.constant=.12+(n+.05-.12)*(1-e),ms=1-Be.drain*(e-Be.absorbed/Be.total);let r=Vn;Hi+=i;let s=0;for(;Te.n&&Hi>=Te.dt&&s<3;)yp(),Hi-=Te.dt,s++;(s===3||!Te.n)&&(Hi=0),Vn=r,C_(i,r),A_(i,r),_p()}var L_={transmission:0,thickness:0,ior:1.5,sheen:.7,attenuationDistance:1/0};function pp(){let i=Re[Ee];Ot=i.feel||km[Qd],i.size&&(Ot={...Ot,spread:Ot.spread*i.size,yield:(Ot.yield||0)*i.size,cap:(Ot.cap||.6)*i.size}),Object.assign(oi,L_,ey[Qd],i.look),oi.transparent=!!i.glass,oi.opacity=i.glass||1,oi.side=i.fizz?Zn:rd,oi.envMapIntensity=i.shine||1,oi.clippingPlanes=i.fizz?[Ap]:null,oi.polygonOffset=!!i.fizz,oi.polygonOffsetFactor=-6,oi.polygonOffsetUnits=-6,oi.needsUpdate=!0,Vi.pressTint.value.set(...i.tint||[.93,.66,.68]),document.getElementById("feel").style.display=i.fluid||i.feel?"none":""}var Gt={kShape:320,damp:60,vol:.2,spread:.2,plastic:12,yield:.035,gravity:2,fixed:!0},Cr={kShape:300,damp:40,vol:1,spread:.24,plastic:9,yield:.05,gravity:2,fixed:!0},vt={roughness:.88,clearcoat:0,sheen:.25},Re={slime:{fluid:!0},cake:{shape:Yv,face:$v},cat:{shape:jv,face:Qv},crisp:{shape:wc,face:ym,wax:!0,tint:[.84,.8,.82],feel:Gt,look:vt},burger:{shape:Ly,face:Dy,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Gt,look:vt},fries:{shape:s1,face:Uy,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Gt,look:vt},donut:{shape:a1,face:Ny,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Gt,look:vt},carrot:{shape:zy,face:Fy,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Gt,look:vt},hotdog:{shape:l1,face:By,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Gt,look:vt},bread:{shape:c1,face:ky,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Gt,look:vt},ice:{shape:y_,face:__,wax:!0,shellColor:6042655,stick:!0,tint:[.9,.84,.78],feel:Gt,look:vt},mango:{shape:M_,face:S_,wax:!0,yolk:!0,shellColor:16777215,shellGrad:b_,shellT:.08,crackAt:.09,shatterAt:99,radial:!0,juice:{fluid:"cream",color:16749592,atten:16747008,stain:[1,.3,.02]},tint:[.95,.85,.7],feel:Cr,look:vt},choco:{shape:E_,face:w_,wax:!0,yolk:!0,shellColor:5976857,juice:{color:2822662,atten:1969156,stain:[.025,.008,.003]},tint:[.85,.8,.78],feel:Cr,look:vt},malt:{shape:Hy,face:Vy,pressK:.45,bag:.05,glass:.42,sound:"gel",tint:[.9,.95,1],feel:qy,look:Am},bead:{shape:Bd(kd,pr),face:Hd,beads:!0,pokeK:.6,bag:.02,bagLook:[.42,.45,.25],sound:"crisp",tint:[1,.76,.85],feel:cc,look:{roughness:.42,clearcoat:.3,clearcoatRoughness:.4,sheen:0}},pearl:{shape:Bd(kd,pr),face:Hd,beads:!0,bigBeads:!0,pokeK:.6,bag:.02,bagLook:[.15,.03,1,4],sound:"crisp",tint:[1,.76,.85],feel:cc,look:{roughness:.42,clearcoat:.3,clearcoatRoughness:.4,sheen:0}},brick:{shape:Bd(kd,pr),face:Hd,beads:!0,bricks:!0,pokeK:.6,bag:.02,bagLook:[.42,.45,.25],sound:"crisp",tint:[1,.76,.85],feel:cc,look:{roughness:.42,clearcoat:.3,clearcoatRoughness:.4,sheen:0}},butter:{shape:Gy,face:Wy,bag:.04,glass:.66,sound:"gel",tint:[1,.92,.75],feel:Xy,look:Am},fizz:{shape:hc,face:Qy,fizz:"lemon",top:!0,bag:.045,bagLook:[.32,.02,1,9],crinkle:.34,shine:4,glass:.5,sound:"fizz",tint:[1,1,1],feel:uc,look:dc},fizzO:{shape:hc,face:e_,fizz:"orange",top:!0,bag:.045,bagLook:[.32,.02,1,9],crinkle:.34,shine:4,glass:.55,sound:"fizz",tint:[1,1,1],feel:uc,look:dc},fizzC:{shape:hc,face:t_,fizz:"cola",top:!0,bag:.045,bagLook:[.16,.02,1,9],crinkle:.34,shine:4,glass:.82,sound:"fizz",tint:[1,1,1],feel:uc,look:dc},fizzL:{shape:hc,face:n_,fizz:"lychee",top:!0,bag:.045,bagLook:[.32,.02,1,9],crinkle:.34,shine:4,glass:.2,sound:"fizz",tint:[1,1,1],feel:uc,look:dc},soap:{shape:c_,face:h_,soap:!0,pokeK:.8,sound:"crisp",feel:cc,look:vt},layer:{shape:m1,face:p_,wax:!0,waxSeeds:jd,clear:.5,tint:[.9,.84,.86],feel:Gt,look:vt},melon:{shape:g1,face:f_,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Gt,look:vt},berry:{shape:x1,face:m_,wax:!0,clear:.8,tint:[.84,.8,.78],feel:Gt,look:vt},apple:{shape:y1,face:g_,wax:!0,waxSeeds:jd,clear:.8,tint:[.9,.84,.86],feel:Gt,look:vt},citrus:{shape:_1,face:x_,wax:!0,waxSeeds:jd,clear:.8,tint:[.9,.84,.86],feel:Gt,look:vt},egg:{shape:b1,face:T_,wax:!0,yolk:!0,shellColor:14938602,tint:[.9,.84,.78],feel:Cr,look:vt},sweetpotato:{shape:_d,face:()=>Rf(pt),wax:!0,shellColor:16777215,shellGrad:Af,shellT:.062,shellRoughness:.56,shellClearcoat:.18,crackAt:.058,shatterAt:.15,tint:[.96,.82,.48],feel:Gt,look:vt},pineapple:{shape:Md,face:()=>Pf(pt),wax:!0,shellColor:16777215,shellGrad:Cf,shellT:.064,tint:[.98,.86,.56],feel:Gt,look:vt},peach:{shape:bd,face:()=>Lf(pt),wax:!0,yolk:!0,shellColor:16777215,shellGrad:If,clear:.48,shellT:.06,juice:{color:16748459,atten:16739211,stain:[1,.38,.54]},tint:[1,.78,.84],feel:Cr,look:vt},boiledegg:{shape:Ed,face:()=>kf(pt),wax:!0,yolk:!0,shellColor:16777215,shellGrad:Bf,shellT:.044,shellRoughness:.52,shellClearcoat:.24,crackAt:.058,shatterAt:.145,juice:{color:16751378,atten:15759360,stain:[1,.55,.05]},tint:[.98,.96,.92],feel:Cr,look:vt},tanghulu:{shape:wd,face:()=>Vf(pt),wax:!0,stick:!1,shellColor:16773328,shellGrad:Hf,clear:.85,shellT:.056,shellRoughness:.05,shellClearcoat:1,crackAt:.062,shatterAt:.15,tint:[.95,.32,.34],feel:Gt,look:vt},mochi:{shape:Td,face:()=>Wf(pt),wax:!0,yolk:!0,shellColor:16777215,shellGrad:Gf,clear:.14,shellT:.042,shellRoughness:.58,shellClearcoat:.2,crackAt:.054,shatterAt:.14,juice:{fluid:"cream",color:6469718,atten:4099892,stain:[.34,.68,.28]},tint:[.82,.95,.78],feel:Cr,look:vt},goldbar:{shape:Ad,face:()=>qf(pt),wax:!0,shellColor:16777215,shellGrad:Xf,shellT:.068,shellRoughness:.16,shellMetalness:.72,shellClearcoat:.96,crackAt:.074,shatterAt:.18,tint:[1,.88,.52],feel:Gt,look:vt},dubai_choc:{shape:jf,face:()=>Zf(pt),wax:!0,shellColor:16777215,shellGrad:Yf,shellT:.06,shellRoughness:.24,shellClearcoat:.72,crackAt:.064,shatterAt:.155,tint:[.68,.88,.42],feel:Gt,look:vt},guava:{shape:Kf,face:()=>$f(pt),wax:!0,yolk:!0,shellColor:16777215,shellGrad:Jf,clear:.22,shellT:.05,shellRoughness:.42,shellClearcoat:.36,crackAt:.056,shatterAt:.145,juice:{color:16015490,atten:14235744,stain:[.96,.32,.48]},tint:[1,.64,.72],feel:Cr,look:vt},catpaw:{shape:Qf,face:()=>tm(pt),wax:!0,shellColor:16777215,shellGrad:em,clear:.18,shellT:.048,shellRoughness:.36,shellClearcoat:.48,crackAt:.055,shatterAt:.14,tint:[1,.78,.86],feel:Gt,look:vt},diy:{shape:wc,face:ym,wax:!0,shellColor:16775925,clear:.35,shellT:.058,tint:[.9,.8,.84],feel:Gt,look:vt,topping:"sprinkles"}},D_={crisp:wc,sweetpotato:_d,pineapple:Md,peach:bd,donut:a1,egg:b1,boiledegg:Ed,tanghulu:wd,mochi:Td,goldbar:Ad};function Wo(){let i=ye.diy,e=[.038,.058,.088][(i.waxLayers||2)-1]||.058,t=i.coreStyle==="burst",n=new Me(i.coreColor||"#ff96b2"),r=[Math.min(1,n.r*1.05),Math.min(1,n.g*.75),Math.min(1,n.b*.75)],s=new Me(i.coreColor||"#ff96b2").offsetHSL(0,.12,-.05);Object.assign(Re.diy,{shape:D_[i.shape]||wc,face:()=>Df(i.coreColor,i.marbleColor,i.coreStyle==="marble"),wax:!0,yolk:t,juice:t?{color:s.getHex(),atten:s.getHex(),stain:r}:null,shellColor:new Me(i.waxColor||"#fffaf5").getHex(),shellGrad:null,clear:Number(i.waxClear)||0,shellT:e,crackAt:i.waxLayers===1?.055:i.waxLayers===3?.095:.07,shatterAt:i.waxLayers===1?.13:i.waxLayers===3?.21:.17,feel:t?Cr:Gt,topping:i.topping||"none",sd:null,tex:null,wset:null})}Wo();function mr(i){let e=Re[i];Ee=i,typeof wi<"u"&&wi.setToy(i),Ie.kit=e.soap?"soap":e.beads?"beads":"wax";for(let t of Je)ht.remove(t.mesh);Je.length=0,dr.clear(),zt.enabled=!0,ur.visible=!e.fluid,Ss.visible=!!e.fluid||!!e.yolk,E1(),Sp(),an.visible=!1,yt.visible=!!e.wax,Ur.visible=!1,Go.visible=!!e.stick,ps.visible=!!e.bag,xs.visible=!!e.beads&&!e.bricks&&!e.bigBeads,vs.visible=!!e.bricks,hs.mesh.visible=!!e.bigBeads,e.beads&&(ur.visible=!1),Sa.visible=ys.visible=!!e.fizz,_a.visible=!1;for(let t of Qe.models||[])t.visible=!1;zo.visible=Fo.visible=!!e.soap,e.soap&&(ur.visible=!1);for(let t of Uc)t.visible=!!e.fizz;{let t=e.bagLook||[.16,.14,1];ps.material.color.set(e.bagColor||16777215),Object.assign(ps.material,{opacity:t[0],roughness:t[1],clearcoat:t[2],envMapIntensity:t[3]||1,clearcoatRoughness:t[3]?.02:.08})}if(e.fluid){ap("slime"),uy(),pp(),No();return}Kv(e.shape),sr.fill(0),Ht.attributes.knead.needsUpdate=!0,li.set(be),Ht.attributes.colDir.needsUpdate=!0,pp(),e.tex??(e.tex=[e.face(!1),e.face(!0)]),Vi.faceA.value=e.tex[0],Vi.faceB.value=e.tex[1],Vi.faceMix.value=0,e.wax?Py():No(),Km(),e.beads&&u1(),e.fizz&&(l_(),p1(0)),e.soap&&(u_(),f1(0)),e.bag&&M1(),e.yolk&&P_()}var F2="nie-thumbs-"+(document.querySelector('script[type="module"]')?.textContent.length||0);function Ms(){let i=Math.max(240,innerWidth-28),e=Math.max(240,innerHeight-275),t=Math.round(Math.min(i,e,520)),n=document.getElementById("pouchOverlay");n&&(n.style.width=t+"px",n.style.height=t+"px");let r=Math.tan(Ql.degToRad(Rt.fov*.5)),s=Math.max(6.5,4.55*innerHeight/(2*r*t));Rt.position.set(0,s,.35),zt.target.set(0,.12,0),zt.update()}addEventListener("resize",()=>{di&&Ms()});var Et=window.__hint={kind:"",x:0,y:0,tool:""},Bi=[],Um=0,Nc=0,Nm="",w1=i=>{try{return+localStorage.getItem("nie-hint2-"+i)||0}catch{return 9}},T1=(i,e)=>{try{localStorage.setItem("nie-hint2-"+i,e)}catch{}};function U_(i){Bi=[i.fizz?"holdF":i.soap?"holdS":"","rot","tool"].filter(e=>e&&w1(e)<3),Et.kind="",Nc=performance.now()+700}function Oc(i){Bi.includes(i)&&(T1(i,3),Bi=Bi.filter(e=>e!==i),Et.kind===i&&(Et.kind="",Nc=performance.now()+900))}function N_(){Bi=[],Et.kind="",A1()}var vo=new U;function O_(i){if(Bi.includes("holdF")&&Qe.paw&&Qe.paw.some(e=>e.stage||e.crushed)&&Oc("holdF"),Bi.includes("holdS")&&(ve.stage&&ve.stage.some(e=>e)||ve.doom&&ve.doom.some(e=>e))&&Oc("holdS"),Et.kind&&i-Um>6e3&&(Bi.shift(),Et.kind="",Nc=i+900),!Et.kind&&Bi.length&&i>Nc&&!Je.length){let e=Bi[0];Et.kind=e,Um=i,T1(e,w1(e)+1)}if(Et.tool="",Et.kind==="holdF"){let e=null,t=1e9;for(let n of Qe.paw){if(n.crushed)continue;let r=G[n.v]*G[n.v]+G[n.v+2]*G[n.v+2];r<t&&(t=r,e=n)}e&&vo.set(G[e.v],G[e.v+1],G[e.v+2])}else if(Et.kind==="holdS"){let e=1;ve.doom&&ve.doom[e]&&(e=ve.doom.findIndex(t=>!t)),e>=0&&vo.set(In[e][0],ga*1.5,In[e][1]),bc!=="pinch"&&(Et.tool="pinch")}(Et.kind==="holdF"||Et.kind==="holdS")&&(vo.project(Rt),Et.x=(vo.x+1)/2*innerWidth,Et.y=(1-vo.y)/2*innerHeight),A1()}var z_={rot:document.getElementById("hint"),hold:document.getElementById("hintHold"),tool:document.getElementById("hintTool"),btns:[...document.querySelectorAll("#tools button")]},gc=null;function A1(){let i=Et.kind,e=i==="holdF"||i==="holdS",t=z_;e&&(t.hold.style.transform="translate("+Et.x.toFixed(1)+"px,"+Et.y.toFixed(1)+"px)");let n=i+"|"+Et.tool;if(n!==Nm){Nm=n,t.rot.classList.toggle("on",i==="rot"),t.hold.classList.toggle("on",e),t.tool.classList.toggle("on",i==="tool"||!!Et.tool);let r=t.hold.querySelector("i");if(i==="holdS"?(r.textContent="\u{1F90F}",r.style.top="-19px"):i==="holdF"&&(r.textContent="\u{1F446}",r.style.top="-4px"),(i==="tool"||Et.tool)&&t.btns[0].getBoundingClientRect){let s=t.btns[0].getBoundingClientRect(),a=t.btns[t.btns.length-1].getBoundingClientRect(),o=a.top-s.top>a.left-s.left,l=d=>o?[d.right+20,d.top+d.height/2]:[d.left+d.width/2,d.top-20],c=l(s),h=l(a);Et.tool&&(c=h=l(t.btns.find(d=>d.dataset.tool===Et.tool).getBoundingClientRect())),gc={A:c,B:h,vert:o,one:!!Et.tool};let u=o?[[6,-6],[6,6]]:[[-6,6],[6,6]];t.tool.querySelector("path").setAttribute("d",gc.one?"":"M"+c+"L"+h+"M"+[c[0]+u[0][0],c[1]+u[0][1]]+"L"+c+"L"+[c[0]+u[1][0],c[1]+u[1][1]]+"M"+[h[0]-u[0][0],h[1]-u[0][1]]+"L"+h+"L"+[h[0]-u[1][0],h[1]-u[1][1]]),t.tool.querySelector("i").textContent=o?"\u{1F448}":"\u{1F447}"}}if((i==="tool"||Et.tool)&&gc){let r=gc,s=performance.now()/1e3,a=r.one?0:.5-.5*Math.cos(s*2.1),o=r.one?5*Math.sin(s*6):0,l=r.A[0]+(r.B[0]-r.A[0])*a+(r.vert?20+o:0),c=r.A[1]+(r.B[1]-r.A[1])*a-(r.vert?0:20+o);t.tool.querySelector("i").style.transform="translate("+l.toFixed(1)+"px,"+c.toFixed(1)+"px)"}}zt.addEventListener("start",()=>{di&&Oc("rot")});function F_(i){if(mr(i.dataset.toy),U_(Re[i.dataset.toy]),document.getElementById("toyTitle").textContent=i.dataset.name,document.body.classList.add("playing"),di=!0,Ho(),Ms(),Re[i.dataset.toy].top&&(Rt.position.set(0,4.3,4.3),zt.target.set(0,.25,0),zt.update()),innerWidth<innerHeight*.8&&!Re[i.dataset.toy].fluid){Rt.updateMatrixWorld(!0);let e=.01,t=new U;for(let n=0;n<pe*3;n+=9)e=Math.max(e,Math.abs(t.set(G[n],G[n+1],G[n+2]).project(Rt).x));Rt.position.sub(zt.target).multiplyScalar(1/Math.min(1.2,.93/e)).add(zt.target),zt.update()}}for(let i of document.querySelectorAll(".card[data-toy]"))i.onclick=()=>F_(i);document.getElementById("reset").onclick=()=>{mr(Ee),Ms(),Xn("\u5DF2\u590D\u539F\u4E3A\u5168\u65B0\u672A\u788E\u72B6\u6001")};document.getElementById("back").onclick=()=>{zc.active&&zc.stop(),document.getElementById("diyDrawer").classList.remove("open");for(let i of Je)ht.remove(i.mesh);Je.length=0,dr.clear(),zt.enabled=!0,di=!1,document.body.classList.remove("playing"),N_()};function Rp(){let i=document.getElementById("tempBadge"),e=document.getElementById("btnTemp"),t=document.getElementById("btnTempLabel"),n=document.getElementById("frostOverlay"),r=Math.round(ye.tempC);i&&(i.dataset.mode=ye.tempMode,i.textContent=ye.tempMode==="chilled"?`\u51B0\u8106 ${r}\xB0C`:ye.tempMode==="warm"?`\u5FAE\u6696 ${r}\xB0C`:`\u5BA4\u6E29 ${r}\xB0C`),e&&(e.classList.toggle("ice-on",ye.tempMode==="chilled"),e.classList.toggle("warm-on",ye.tempMode==="warm")),t&&(t.textContent=ye.tempMode==="chilled"?"\u51B7\u85CF\u4E2D":ye.tempMode==="warm"?"\u5DF2\u6342\u70ED":"\u51B7\u85CF"),n&&n.classList.toggle("chilled",ye.tempMode==="chilled"&&ye.tempC<10)}function Cp(i,e=!0){if(ye.tempMode=i,ye.tempC=i==="chilled"?-4:i==="warm"?36:22,Ie.setTempNorm(Fc()),Vc(),Rp(),e)if(i==="chilled"){Ie.chill();let t=document.getElementById("frostOverlay");t&&(t.classList.add("flash"),setTimeout(()=>t.classList.remove("flash"),750)),Xn("\u51B0\u7BB1\u51B7\u85CF -4\xB0C\uFF1A\u8721\u58F3\u66F4\u8106\u3001\u97F3\u6548\u66F4\u6E05\u4EAE\u3001\u788E\u7247\u66F4\u6613\u5D29\u98DE")}else Xn(i==="warm"?"\u624B\u6E29\u6342\u70ED 36\xB0C\uFF1A\u8721\u58F3\u53D8\u97E7\u7C98\u6CE5\uFF0C\u58F0\u97F3\u504F\u9187\u539A":"\u5DF2\u6062\u590D\u5BA4\u6E29 22\xB0C \u6807\u51C6\u8106\u5EA6")}Rp();document.getElementById("btnTemp").onclick=()=>{let i=ye.tempMode==="room"?"chilled":ye.tempMode==="chilled"?"warm":"room";Cp(i,!0)};var Zd=["ceramic","wood","silicone"];document.getElementById("btnTray").onclick=()=>{let i=(Zd.indexOf(ye.trayKind)+1)%Zd.length;gp(Zd[i],!1),Ie.wake(),Ie.shardBounce(0,1.5,ye.trayKind)};document.getElementById("btnAsmr").onclick=function(){ye.asmrOn=!ye.asmrOn,Ie.wake(),Ie.setAsmr(ye.asmrOn),this.classList.toggle("on",ye.asmrOn),Xn(ye.asmrOn?"\u8D34\u8033\u7ACB\u4F53\u58F0 ASMR \u5DF2\u5F00\u542F\uFF08\u6234\u8033\u673A\u6548\u679C\u6700\u4F73\uFF09":"\u5DF2\u5207\u6362\u6807\u51C6\u97F3\u6548")};var Es=document.getElementById("diyDrawer");function R1(){try{localStorage.setItem("nie-diy-v1",JSON.stringify(ye.diy))}catch{}}function Pp(){for(let t of Es.querySelectorAll("[data-diy]")){let n=t.dataset.diy,r=String(ye.diy[n]);for(let s of t.querySelectorAll("button[data-val]"))s.classList.toggle("on",s.dataset.val===r)}let i=["1 \u5C42\u8584\u8106","2 \u5C42\u6807\u51C6","3 \u5C42\u539A\u58F3"][(ye.diy.waxLayers||2)-1]||"2 \u5C42\u6807\u51C6";document.getElementById("diyLayerVal").textContent=i;let e=Math.round((Number(ye.diy.waxClear)||0)*100);document.getElementById("diyClearSlider").value=e,document.getElementById("diyClearVal").textContent=e+"%"}Pp();function C1(){!di||!Es.classList.contains("open")||(innerWidth<=640?(zt.target.set(0,-.58,0),Rt.position.set(0,2,6.9),zt.update()):innerWidth<=1366&&(zt.target.set(.42,.65,0),zt.update()))}function Ip(){Wo(),di?Ee!=="diy"&&(mr("diy"),document.getElementById("toyTitle").textContent="DIY \u5B9A\u5236\u8106\u76AE",Ms()):(mr("diy"),document.getElementById("toyTitle").textContent="DIY \u5B9A\u5236\u8106\u76AE",document.body.classList.add("playing"),di=!0,Ho(),Ms()),Pp(),Es.classList.add("open"),document.getElementById("btnDiy").classList.add("on"),C1()}addEventListener("resize",()=>{di&&Es.classList.contains("open")&&C1()});function Lp(){Es.classList.remove("open"),document.getElementById("btnDiy").classList.remove("on"),di&&Ms()}document.getElementById("openDiyHome").onclick=Ip;document.getElementById("btnDiy").onclick=()=>{Es.classList.contains("open")?Lp():Ip()};document.getElementById("diyClose").onclick=Lp;for(let i of Es.querySelectorAll("[data-diy]")){let e=i.dataset.diy;for(let t of i.querySelectorAll("button[data-val]"))t.onclick=()=>{ye.diy[e]=e==="waxLayers"?Number(t.dataset.val):t.dataset.val,R1(),Pp(),Wo(),mr("diy")}}document.getElementById("diyClearSlider").oninput=i=>{ye.diy.waxClear=Number(i.target.value)/100,document.getElementById("diyClearVal").textContent=i.target.value+"%",R1(),Re.diy.clear=ye.diy.waxClear,Vc()};document.getElementById("diyDipBtn").onclick=()=>{Wo(),mr("diy"),ye.dipAnim=1,Ie.dip(),Xn(`\u5DF2\u8638\u70ED\u8721\u9505\uFF1A${ye.diy.waxLayers} \u5C42\u8106\u76AE\u5B9A\u578B\u5B8C\u6210`)};document.getElementById("diyChillPlay").onclick=()=>{Wo(),mr("diy"),Cp("chilled",!0),Lp()};var P1=document.getElementById("btnRec"),I1=document.getElementById("recPill"),B_=document.getElementById("recTime"),zc=im({canvas:Nn,getAudioStream:()=>Ie.getStream(),onStateChange:i=>{P1.classList.toggle("rec-on",!!i.active),I1.classList.toggle("on",!!i.active),i.elapsed&&(B_.textContent=i.elapsed),i.error&&Xn(i.error,3200),i.saving&&Xn("\u6B63\u5728\u5C01\u88C5 ASMR \u89C6\u9891..."),i.saved&&(i.saved.cancelled?Xn("\u5DF2\u53D6\u6D88\u5206\u4EAB"):i.saved.shared?Xn("\u5DF2\u547C\u51FA\u7CFB\u7EDF\u5206\u4EAB\uFF0C\u53EF\u76F4\u63A5\u4FDD\u5B58\u5230\u76F8\u518C"):Xn("\u89C6\u9891\u5DF2\u4FDD\u5B58\uFF1A"+i.saved.filename,2600))}});P1.onclick=()=>{Ie.wake(),zc.toggle()};I1.onclick=()=>zc.stop();var B2=Object.fromEntries(xn.map(i=>[i.id,i])),wa=0,Ao=!0;zt.enableRotate=!0;zt.enableZoom=!0;zt.maxPolarAngle=1.32;var Om=document.getElementById("zenIndex"),zm=document.getElementById("zenTitle"),Fm=document.getElementById("zenTip"),ba=document.getElementById("catalogModal"),Kd=document.getElementById("catalogGrid"),L1="crispy-squishy-crushed-v1",Bo=new Set((()=>{try{return JSON.parse(localStorage.getItem(L1)||"[]")}catch{return[]}})()),fs=cm({showToast:Xn,isVibeEnabled:()=>Ao,getStats:()=>({toyName:xn[wa]&&xn[wa].name||"\u6D41\u5FC3\u54B8\u9E2D\u86CB",collected:Bo.size,totalToys:xn.length}),onUnlocked:i=>{qc(),i&&Ra(i)}});function Bm(i){if(i){Bo.add(i);try{localStorage.setItem(L1,JSON.stringify([...Bo]))}catch{}fs.onToyCrushed(),qc()}}function qc(){if(!Kd)return;let i=String(xn.length).padStart(2,"0"),e=document.querySelector("#catalogModal .catalog-head h3");e&&(e.textContent=`\u8106\u76AE\u624B\u4F5C\u56FE\u9274 \xB7 \u5DF2\u634F\u788E ${Bo.size}/${xn.length}`),Kd.innerHTML=xn.map((t,n)=>{let r=fs.isUnlocked(t.id),s=r?Bo.has(t.id)?'<span class="c-done">\u2713 \u5DF2\u634F\u788E</span>':"":'<span class="c-lock">\u{1F512} \u9650\u5B9A\u89E3\u9501</span>';return`
    <button class="catalog-item ${n===wa?"on":""} ${r?"":"locked"}" data-idx="${n}" type="button">
      <div class="c-num">\u2014 ${t.num} / ${i} \u2014 ${s}</div>
      <div class="c-name">${t.name}</div>
      <div class="c-desc">${t.desc}</div>
    </button>
  `}).join("");for(let t of Kd.querySelectorAll(".catalog-item"))t.onclick=()=>{Ie.wake();let n=xn[Number(t.dataset.idx)];if(!fs.isUnlocked(n.id)){fs.openUnlockModal(n);return}Ra(n.id),ba?.classList.remove("open")}}function Ra(i){let e=Math.max(0,xn.findIndex(r=>r.id===i));wa=e;let t=xn[e],n=String(xn.length).padStart(2,"0");document.body.classList.add("playing"),di=!0,mr(t.id),Ho(),Ms(),t.id==="tanghulu"&&Lt&&yt.geometry.attributes.position&&wi.updateSesame(Lt,yt.geometry.attributes.position.array,yt.geometry.attributes.normal.array,ln,gs,on,Ae.n),Om&&(Om.textContent=`\u2014 ${t.num} / ${n} \u2014`),zm&&(zm.textContent=t.name),Fm&&(Fm.textContent="\u6309\u4F4F\u634F\u788E\u8106\u58F3 \xB7 \u62D6\u52A8\u7A7A\u767D\u684C\u9762\u53EF 3D \u65CB\u8F6C"),qc()}Nn.addEventListener("pointerdown",()=>{zt.enabled||(wi.setSquish(!0),fs.hapticShort())});addEventListener("pointerup",()=>wi.setSquish(!1));addEventListener("pointercancel",()=>wi.setSquish(!1));document.getElementById("btnCatalog")?.addEventListener("click",()=>{qc(),ba?.classList.add("open")});document.getElementById("btnCatalogClose")?.addEventListener("click",()=>{ba?.classList.remove("open")});ba?.addEventListener("click",i=>{i.target===ba&&ba.classList.remove("open")});var Jd=document.getElementById("btnVibe");Jd&&(Jd.onclick=()=>{Ao=!Ao,Jd.classList.toggle("off",!Ao),Ao&&navigator.vibrate?.(15)});document.getElementById("btnZenReset")?.addEventListener("click",()=>{Ie.wake(),Ra(xn[wa].id)});document.getElementById("btnZenNext")?.addEventListener("click",()=>{Ie.wake();let i=(wa+1)%xn.length,e=xn[i];if(!fs.isUnlocked(e.id)){fs.openUnlockModal(e);return}Ra(e.id)});var $d=document.getElementById("zenMute");$d&&($d.onclick=()=>{document.getElementById("sound")?.click(),$d.classList.toggle("muted",document.getElementById("sound")?.classList.contains("muted"))});Ra("boiledegg");requestAnimationFrame(rp);window.__loaded=!0;window.__nie={selectHotToy:Ra,toyProps:wi,PRO:ye,setTempMode:Cp,setTray:gp,openDiyStudio:Ip,peelWaxAt:wp,detachShard:Cc,shDet:ln,SO:ve,NSO:Un,FIZZ:Qe,get volScale(){return ms},stain:Bn,knead:sr,colDir:li,camera:Rt,controls:zt,press:ko,q:at,pos:G,vel:rn,fingers:Je,get activity(){return Vn},N:pe,substep:Zm,volumeAndGrad:xp,get V0(){return Sc},loadToy:mr,advance:Qm,sfx:Ie,waxSt:on,WAX:Ae,shell:yt,YOLK:Be,SL:Te,MCG:Dn,sp:ae,sv:At,slimeStep:yp,slimeSurface:_p,slimeMesh:Ss,bondJ:cr,get pairN(){return Oi}};})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
