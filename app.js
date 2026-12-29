(()=>{var qp=Object.defineProperty;var Mh=(i,t)=>{for(var e in t)qp(i,e,{get:t[e],enumerable:!0})};var Yp=EventTarget.prototype.addEventListener;EventTarget.prototype.addEventListener=function(i,t,e){return i==="click"&&this instanceof Element&&this.tagName!=="CANVAS"&&this!==document.body&&this!==document.documentElement&&!this.matches(".plock, .lightbox, #sheet, .reader, .rd-pages")&&!this.hasAttribute("data-noclk")&&this.setAttribute("data-clk",""),Yp.call(this,i,t,e)};var Uu='a[href], button:not(:disabled), [role="button"], label[for], select, summary, input[type="submit"], input[type="button"], [data-clk], .clk-on';var ys={};Mh(ys,{ACESFilmicToneMapping:()=>sr,BackSide:()=>Mn,Box3:()=>On,BoxGeometry:()=>Wi,BufferAttribute:()=>Vn,BufferGeometry:()=>nn,CanvasTexture:()=>us,CatmullRomCurve3:()=>Wr,Color:()=>le,DataTexture:()=>Ds,DirectionalLight:()=>er,DoubleSide:()=>In,EdgesGeometry:()=>js,Euler:()=>ti,Float32BufferAttribute:()=>Oe,Fog:()=>Zs,FrontSide:()=>xi,Group:()=>Ye,HemisphereLight:()=>tr,InstancedBufferGeometry:()=>ia,InstancedInterleavedBuffer:()=>sa,InterleavedBufferAttribute:()=>ko,Line3:()=>ra,LineBasicMaterial:()=>Us,LineSegments:()=>Ks,MOUSE:()=>Fn,MathUtils:()=>Ln,Matrix4:()=>be,Mesh:()=>De,MeshBasicMaterial:()=>Wn,MeshStandardMaterial:()=>Xi,MultiplyBlending:()=>ps,PerspectiveCamera:()=>yn,Plane:()=>cn,PlaneGeometry:()=>vn,Quaternion:()=>$e,Raycaster:()=>ni,SRGBColorSpace:()=>ln,Scene:()=>Js,ShaderLib:()=>yi,ShaderMaterial:()=>ei,Shape:()=>Xr,ShapeGeometry:()=>Ko,ShapeUtils:()=>Is,Sphere:()=>cs,TOUCH:()=>Xn,TextureLoader:()=>fs,UniformsLib:()=>Lt,UniformsUtils:()=>Dc,Vector2:()=>Mt,Vector3:()=>P,Vector4:()=>Ge,WebGLRenderer:()=>eo,WireframeGeometry:()=>jo});var Fn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bd=0,r0=1,Ed=2;var aa=1,wd=2,Jr=3,xi=0,Mn=1,In=2,nr=0,Kr=1,o0=2,a0=3,ps=4,Td=5;var ir=100,Ad=101,Rd=102,Cd=103,Pd=104,Id=200,Ld=201,Dd=202,Nd=203,l0=204,c0=205,Ud=206,Od=207,Fd=208,Bd=209,kd=210,zd=211,Hd=212,Vd=213,Gd=214,ll=0,cl=1,hl=2,Ur=3,ul=4,dl=5,fl=6,pl=7,h0=0,Wd=1,Xd=2,qi=0,u0=1,d0=2,f0=3,sr=4,p0=5,m0=6,g0=7;var _0=300,rr=301,jr=302,ql=303,Yl=304,ml=1e3,Gi=1001,gl=1002,Pn=1003,qd=1004;var la=1005;var Kn=1006,$l=1007;var ms=1008;var ii=1009,x0=1010,y0=1011,Qr=1012,Zl=1013,Pi=1014,Ii=1015,Li=1016,Jl=1017,Kl=1018,or=1020,v0=35902,M0=35899,S0=1021,b0=1022,Di=1023,ls=1026,gs=1027,E0=1028,jl=1029,ks=1030,Ql=1031;var tc=1033,ca=33776,ha=33777,ua=33778,da=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37488,cc=37489,fa=37490,hc=37491,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,_c=37814,xc=37815,yc=37816,vc=37817,Mc=37818,Sc=37819,bc=37820,Ec=37821,wc=36492,Tc=36494,Ac=36495,Rc=36283,Cc=36284,pa=36285,Pc=36286;var Lo=2300,_l=2301,rl=2302,$h=2303,Zh=2400,Jh=2401,Kh=2402;var Yd=3200;var Ic=0,$d=1,_s="",ln="srgb",Do="srgb-linear",No="linear",Le="srgb";var ol=7680;var Zd=519,Jd=512,Kd=513,jd=514,w0=515,Qd=516,tf=517,T0=518,A0=519,R0=35044;var C0="300 es",_i=2e3,Or=2001;function $p(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=Fr("canvas");return i.style.display="block",i}var Ou={},Br=null;function Uo(...i){let t="THREE."+i.shift();Br?Br("log",t,...i):console.log(t,...i)}function nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=nf(i);let t="THREE."+i.shift();if(Br)Br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=nf(i);let t="THREE."+i.shift();if(Br)Br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ro(...i){let t=i.join(" ");t in Ou||(Ou[t]=!0,Jt(...i))}function sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rf={[ll]:ll,[hl]:fl,[ul]:ul,[Ur]:dl,[cl]:cl,[fl]:hl,[pl]:pl,[dl]:Ur},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fu=1234567,Dr=Math.PI/180,kr=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function P0(i,t){return(i%t+t)%t}function Jp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kp(i,t,e){return i!==t?(e-i)/(t-i):0}function Co(i,t,e){return(1-e)*i+e*t}function jp(i,t,e,n){return Co(i,t,1-Math.exp(-e*n))}function Qp(i,t=1){return t-Math.abs(P0(i,t*2)-t)}function tm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function em(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function im(i,t){return i+Math.random()*(t-i)}function sm(i){return i*(.5-Math.random())}function rm(i){i!==void 0&&(Fu=i);let t=Fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function om(i){return i*Dr}function am(i){return i*kr}function lm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function I0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function L0(i,t){if(t.constructor===Float32Array)return i;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function D0(i,t){if(t.constructor===Float32Array)return i;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ln={DEG2RAD:Dr,RAD2DEG:kr,generateUUID:xs,clamp:se,euclideanModulo:P0,mapLinear:Jp,inverseLerp:Kp,lerp:Co,damp:jp,pingpong:Qp,smoothstep:tm,smootherstep:em,randInt:nm,randFloat:im,randFloatSpread:sm,seededRandom:rm,degToRad:om,radToDeg:am,isPowerOfTwo:lm,ceilPowerOfTwo:cm,floorPowerOfTwo:I0,setQuaternionFromProperEuler:hm,normalize:D0,denormalize:L0},Mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);p=Math.sin(p*y)/M,a=Math.sin(a*y)/M,c=c*p+d*a,l=l*p+f*a,h=h*p+g*a,u=u*p+_*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+g*a,u=u*p+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new P,Bu=new $e,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],M=s[4],S=s[7],v=s[2],E=s[5],x=s[8];return r[0]=o*_+a*y+c*v,r[3]=o*m+a*M+c*E,r[6]=o*p+a*S+c*x,r[1]=l*_+h*y+u*v,r[4]=l*m+h*M+u*E,r[7]=l*p+h*S+u*x,r[2]=d*_+f*y+g*v,r[5]=d*m+f*M+g*E,r[8]=d*p+f*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ro("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return Ro("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return Ro("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bh=new re,ku=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let i={enabled:!0,workingColorSpace:Do,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Do]:{primaries:t,whitePoint:n,transfer:No,toXYZ:ku,fromXYZ:zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:ku,fromXYZ:zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var xe=um();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Fr("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dm=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eh(s[o].image)):r.push(Eh(s[o]))}else r=Eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var fm=0,wh=new P,Gn=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Kn,o=ms,a=Di,c=ii,l=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=xs(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ml:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ml:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=_0;Gn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,S=(f+1)/2,v=(p+1)/2,E=(h+d)/4,x=(u+_)/4,T=(g+m)/4;return M>S&&M>v?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=x/n):S>v?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=T/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=x/r,s=T/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oo=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pm,t,mm)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ts.crossVectors(n,oi),Ts.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ts.crossVectors(n,oi)),Ts.normalize(),Ia.crossVectors(oi,Ts),s[0]=Ts.x,s[4]=Ia.x,s[8]=oi.x,s[1]=Ts.y,s[5]=Ia.y,s[9]=oi.y,s[2]=Ts.z,s[6]=Ia.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],M=n[7],S=n[11],v=n[15],E=s[0],x=s[4],T=s[8],U=s[12],L=s[1],C=s[5],k=s[9],V=s[13],D=s[2],F=s[6],Y=s[10],W=s[14],Q=s[3],X=s[7],$=s[11],Z=s[15];return r[0]=o*E+a*L+c*D+l*Q,r[4]=o*x+a*C+c*F+l*X,r[8]=o*T+a*k+c*Y+l*$,r[12]=o*U+a*V+c*W+l*Z,r[1]=h*E+u*L+d*D+f*Q,r[5]=h*x+u*C+d*F+f*X,r[9]=h*T+u*k+d*Y+f*$,r[13]=h*U+u*V+d*W+f*Z,r[2]=g*E+_*L+m*D+p*Q,r[6]=g*x+_*C+m*F+p*X,r[10]=g*T+_*k+m*Y+p*$,r[14]=g*U+_*V+m*W+p*Z,r[3]=y*E+M*L+S*D+v*Q,r[7]=y*x+M*C+S*F+v*X,r[11]=y*T+M*k+S*Y+v*$,r[15]=y*U+M*V+S*W+v*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15],y=c*f-l*d,M=a*f-l*u,S=a*d-c*u,v=o*f-l*h,E=o*d-c*h,x=o*u-a*h;return e*(_*y-m*M+p*S)-n*(g*y-m*v+p*E)+s*(g*M-_*v+p*x)-r*(g*S-_*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=e*a-n*o,M=e*c-s*o,S=e*l-r*o,v=n*c-s*a,E=n*l-r*a,x=s*l-r*c,T=h*_-u*g,U=h*m-d*g,L=h*p-f*g,C=u*m-d*_,k=u*p-f*_,V=d*p-f*m,D=y*V-M*k+S*C+v*L-E*U+x*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(a*V-c*k+l*C)*F,t[1]=(s*k-n*V-r*C)*F,t[2]=(_*x-m*E+p*v)*F,t[3]=(d*E-u*x-f*v)*F,t[4]=(c*L-o*V-l*U)*F,t[5]=(e*V-s*L+r*U)*F,t[6]=(m*S-g*x-p*M)*F,t[7]=(h*x-d*S+f*M)*F,t[8]=(o*k-a*L+l*T)*F,t[9]=(n*L-e*k-r*T)*F,t[10]=(g*E-_*S+p*y)*F,t[11]=(u*S-h*E-f*y)*F,t[12]=(a*U-o*C-c*T)*F,t[13]=(e*C-n*U+s*T)*F,t[14]=(_*M-g*v-m*y)*F,t[15]=(h*v-u*M+d*y)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=c*l,M=c*h,S=c*u,v=n.x,E=n.y,x=n.z;return s[0]=(1-(_+p))*v,s[1]=(f+S)*v,s[2]=(g-M)*v,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(d+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+M)*x,s[9]=(m-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),c=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ti.copy(this);let l=1/o,h=1/a,u=1/c;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,e.setFromRotationMatrix(Ti),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===_i)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===_i)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Or)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new P,Ti=new be,pm=new P(0,0,0),mm=new P(1,1,1),Ts=new P,Ia=new P,oi=new P,Hu=new be,Vu=new $e,ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gm=0,Gu=new P,yr=new $e,es=new be,La=new P,So=new P,_m=new P,xm=new $e,Wu=new P(1,0,0),Xu=new P(0,1,0),qu=new P(0,0,1),Yu={type:"added"},ym={type:"removed"},vr={type:"childadded",child:null},Th={type:"childremoved",child:null},Un=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new ti,n=new $e,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new re}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?La.copy(t):La.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(So,La,this.up):es.lookAt(La,So,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(es),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),vr.child=t,this.dispatchEvent(vr),vr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ym),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new P(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ye=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},vm={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Ah(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=P0(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ah(o,r,t+1/3),this.g=Ah(o,r,t),this.b=Ah(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return xe.workingToColorSpace(Hn.copy(this),t),Math.round(se(Hn.r*255,0,255))*65536+Math.round(se(Hn.g*255,0,255))*256+Math.round(se(Hn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Hn.copy(this),e);let n=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=ln){xe.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,n=Hn.g,s=Hn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(Da);let n=Co(As.h,Da.h,e),s=Co(As.s,Da.s,e),r=Co(As.l,Da.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new le;le.NAMES=of;var Zs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Js=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new P,ns=new P,Rh=new P,is=new P,Mr=new P,Sr=new P,$u=new P,Ch=new P,Ph=new P,Ih=new P,Lh=new Ge,Dh=new Ge,Nh=new Ge,os=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),ns.subVectors(n,e),Rh.subVectors(t,e);let o=Ai.dot(Ai),a=Ai.dot(ns),c=Ai.dot(Rh),l=ns.dot(ns),h=ns.dot(Rh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,is.x),c.addScaledVector(o,is.y),c.addScaledVector(a,is.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),ns.subVectors(t,e),Ai.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ai.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),Sr.subVectors(r,n),Ch.subVectors(t,n);let c=Mr.dot(Ch),l=Sr.dot(Ch);if(c<=0&&l<=0)return e.copy(n);Ph.subVectors(t,s);let h=Mr.dot(Ph),u=Sr.dot(Ph);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Mr,o);Ih.subVectors(t,r);let f=Mr.dot(Ih),g=Sr.dot(Ih);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Sr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return $u.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector($u,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Mr,o).addScaledVector(Sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},On=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),Ua.subVectors(this.max,bo),br.subVectors(t.a,bo),Er.subVectors(t.b,bo),wr.subVectors(t.c,bo),Rs.subVectors(Er,br),Cs.subVectors(wr,Er),Xs.subVectors(br,wr);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Xs.z,Xs.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Xs.z,0,-Xs.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Xs.y,Xs.x,0];return!Uh(e,br,Er,wr,Ua)||(e=[1,0,0,0,1,0,0,0,1],!Uh(e,br,Er,wr,Ua))?!1:(Oa.crossVectors(Rs,Cs),e=[Oa.x,Oa.y,Oa.z],Uh(e,br,Er,wr,Ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new P,new P,new P,new P,new P,new P,new P,new P],Ri=new P,Na=new On,br=new P,Er=new P,wr=new P,Rs=new P,Cs=new P,Xs=new P,bo=new P,Ua=new P,Oa=new P,qs=new P;function Uh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=t.dot(qs),l=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var fn=new P,Fa=new Mt,Mm=0,Vn=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=R0,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=t!==void 0?Lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):L0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):D0(t,this.array)}};var Fo=class extends Vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bo=class extends Vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Oe=class extends Vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sm=new On,Eo=new P,Oh=new P,cs=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);let e=Eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Eo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add(Oh)),this.expandByPoint(Eo.copy(t.center).sub(Oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bm=0,gi=new be,Fh=new Un,Tr=new P,ai=new On,wo=new On,Cn=new P,nn=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($p(t)?Bo:Fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(ai.min,wo.min),ai.expandByPoint(Cn),Cn.addVectors(ai.max,wo.max),ai.expandByPoint(Cn)):(ai.expandByPoint(wo.min),ai.expandByPoint(wo.max))}ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Cn.fromBufferAttribute(a,l),c&&(Tr.fromBufferAttribute(t,l),Cn.add(Tr)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new P,c[U]=new P;let h=new P,u=new P,d=new P,f=new Mt,g=new Mt,_=new Mt,m=new P,p=new P;function y(U,L,C){l[U]=l[L]=l[C]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,U),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,C),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let k=1/(g.x*_.y-_.x*g.y);isFinite(k)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(k),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(k),a[U].add(m),a[L].add(m),a[C].add(m),c[U].add(p),c[L].add(p),c[C].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,L=M.length;U<L;++U){let C=M[U],k=C.start,V=C.count;for(let D=k,F=k+V;D<F;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new P,v=new P,E=new P,x=new P;function T(U){E.fromBufferAttribute(s,U),x.copy(E);let L=a[U];S.copy(L),S.sub(E.multiplyScalar(E.dot(L))).normalize(),v.crossVectors(x,L);let k=v.dot(c[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,k)}for(let U=0,L=n.count;U<L;++U)l[U]&&T(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Vn(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=R0,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jn=new P,ko=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Lc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyMatrix4(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyNormalMatrix(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.transformDirection(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):L0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):D0(t,this.data.array)}},Bh=new P,Em=new P,wm=new re,cn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bh.subVectors(n,e).cross(Em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wm.getNormalMatrix(t),s=this.coplanarPoint(Bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tm=0,hs=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Kr,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=l0,this.blendDst=c0,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var rs=new P,kh=new P,Ba=new P,ka=new P,Ls=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kh.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(kh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=ka.dot(this.direction),c=-ka.dot(Ba),l=ka.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kh).addScaledVector(Ba,d),f}intersectSphere(t,e){if(t.radius<0)return null;rs.subVectors(t.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=n.x-o.x,y=n.y-o.y,M=n.z-o.z,S=Math.abs(c),v=Math.abs(l),E=Math.abs(h),x,T,U,L,C,k,V,D,F,Y,W,Q;if(S>=v&&S>=E?(U=c,k=u,F=g,Q=p,c>=0?(x=l,T=h,L=d,C=f,V=_,D=m,Y=y,W=M):(x=h,T=l,L=f,C=d,V=m,D=_,Y=M,W=y)):v>=E?(U=l,k=d,F=_,Q=y,l>=0?(x=h,T=c,L=f,C=u,V=m,D=g,Y=M,W=p):(x=c,T=h,L=u,C=f,V=g,D=m,Y=p,W=M)):(U=h,k=f,F=m,Q=M,h>=0?(x=c,T=l,L=u,C=d,V=g,D=_,Y=p,W=y):(x=l,T=c,L=d,C=u,V=_,D=g,Y=y,W=p)),U===0)return null;let X=x/U,$=T/U,Z=1/U,ft=L-X*k,Ft=C-$*k,J=V-X*F,ut=D-$*F,At=Y-X*Q,Bt=W-$*Q,gt=At*ut-Bt*J,qt=ft*Bt-Ft*At,Ee=J*Ft-ut*ft;if(s){if(gt<0||qt<0||Ee<0)return null}else if((gt<0||qt<0||Ee<0)&&(gt>0||qt>0||Ee>0))return null;let ht=gt+qt+Ee;if(ht===0)return null;let Yt=Z*(gt*k+qt*F+Ee*Q);return(ht>0?Yt<0:Yt>0)?null:this.at(Yt/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=h0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ju=new be,Ys=new Ls,za=new cs,Ku=new P,Ha=new P,Va=new P,Ga=new P,zh=new P,Wa=new P,ju=new P,Xa=new P,De=class extends Un{constructor(t=new nn,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(zh.fromBufferAttribute(u,t),o?Wa.addScaledVector(zh,h):Wa.addScaledVector(zh.sub(e),h))}e.add(Wa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(za.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(za,Ku)===null||Ys.origin.distanceToSquared(Ku)>(t.far-t.near)**2))&&(Ju.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,v=M;S<v;S+=3){let E=a.getX(S),x=a.getX(S+1),T=a.getX(S+2);s=qa(this,p,t,n,l,h,u,E,x,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=qa(this,o,t,n,l,h,u,y,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,v=M;S<v;S+=3){let E=S,x=S+1,T=S+2;s=qa(this,p,t,n,l,h,u,E,x,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,M=m+1,S=m+2;s=qa(this,o,t,n,l,h,u,y,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Am(i,t,e,n,s,r,o,a){let c;if(t.side===Mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===xi,a),c===null)return null;Xa.copy(a),Xa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xa);return l<e.near||l>e.far?null:{distance:l,point:Xa.clone(),object:i}}function qa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ha),i.getVertexPosition(c,Va),i.getVertexPosition(l,Ga);let h=Am(i,t,e,n,Ha,Va,Ga,ju);if(h){let u=new P;os.getBarycoord(ju,Ha,Va,Ga,u),s&&(h.uv=os.getInterpolatedAttribute(s,a,c,l,u,new Mt)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,c,l,u,new Mt)),o&&(h.normal=os.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};os.getNormal(Ha,Va,Ga,d.normal),h.face=d,h.barycoord=u}return h}var Ds=class extends Gn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Pn,h=Pn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=new cs,Rm=new Mt(.5,.5),Ya=new P,Ns=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],M=r[13],S=r[14],v=r[15];if(s[0].setComponents(l-o,f-h,p-g,v-y).normalize(),s[1].setComponents(l+o,f+h,p+g,v+y).normalize(),s[2].setComponents(l+a,f+u,p+_,v+M).normalize(),s[3].setComponents(l-a,f-u,p-_,v-M).normalize(),n)s[4].setComponents(c,d,m,S).normalize(),s[5].setComponents(l-c,f-d,p-m,v-S).normalize();else if(s[4].setComponents(l-c,f-d,p-m,v-S).normalize(),e===_i)s[5].setComponents(l+c,f+d,p+m,v+S).normalize();else if(e===Or)s[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);let e=Rm.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new be,Sl=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(Qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Us=class extends hs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bl=new P,El=new P,td=new be,To=new Ls,$a=new cs,Hh=new P,ed=new P,wl=class extends Un{constructor(t=new nn,e=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bl.fromBufferAttribute(e,s-1),El.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bl.distanceTo(El);t.setAttribute("lineDistance",new Oe(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;td.copy(s).invert(),To.copy(t.ray).applyMatrix4(td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),y=h.getX(_+1),M=Za(this,t,To,c,p,y,_);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Za(this,t,To,c,_,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=Za(this,t,To,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=Za(this,t,To,c,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Za(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(bl.fromBufferAttribute(a,s),El.fromBufferAttribute(a,r),e.distanceSqToSegment(bl,El,Hh,ed)>n)return;Hh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Hh);if(!(l<t.near||l>t.far))return{distance:l,point:ed.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var nd=new P,id=new P,Ks=class extends wl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nd.fromBufferAttribute(e,s),id.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nd.distanceTo(id);t.setAttribute("lineDistance",new Oe(n,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zo=class extends Gn{constructor(t=[],e=rr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},us=class extends Gn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends Gn{constructor(t,e,n=Pi,s,r,o,a=Pn,c=Pn,l,h=ls,u=1){if(h!==ls&&h!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ho=class extends ds{constructor(t,e=Pi,n=rr,s,r,o=Pn,a=Pn,c,l=ls){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vo=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wi=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2));function g(_,m,p,y,M,S,v,E,x,T,U){let L=S/x,C=v/T,k=S/2,V=v/2,D=E/2,F=x+1,Y=T+1,W=0,Q=0,X=new P;for(let $=0;$<Y;$++){let Z=$*C-V;for(let ft=0;ft<F;ft++){let Ft=ft*L-k;X[_]=Ft*y,X[m]=Z*M,X[p]=D,l.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(ft/x),u.push(1-$/T),W+=1}}for(let $=0;$<T;$++)for(let Z=0;Z<x;Z++){let ft=d+Z+F*$,Ft=d+Z+F*($+1),J=d+(Z+1)+F*($+1),ut=d+(Z+1)+F*$;c.push(ft,Ft,ut),c.push(Ft,J,ut),Q+=6}a.addGroup(f,Q,U),f+=Q,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ja=new P,Ka=new P,Vh=new P,ja=new os,js=class extends nn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Dr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:m,c:p}=ja;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),ja.getNormal(Vh),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let M=(y+1)%3,S=u[y],v=u[M],E=ja[h[y]],x=ja[h[M]],T=`${S}_${v}`,U=`${v}_${S}`,L=d.get(U);L?(Vh.dot(L.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(x.x,x.y,x.z)),d.set(U,null)):d.has(T)||d.set(T,{index0:l[y],index1:l[M],normal:Vh.clone()})}}for(let g of d.values())if(g){let{index0:_,index1:m}=g;Ja.fromBufferAttribute(a,_),Ka.fromBufferAttribute(a,m),f.push(Ja.x,Ja.y,Ja.z),f.push(Ka.x,Ka.y,Ka.z)}this.setAttribute("position",new Oe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Mt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new be;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tl=class extends Gr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function N0(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var sd=new P,rd=new P,Gh=new N0,Wh=new N0,Xh=new N0,Wr=class extends ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(rd.subVectors(s[0],s[1]).add(s[0]),l=rd);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(sd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Gh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),Wh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),Xh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Wh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Xh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Gh.calc(c),Wh.calc(c),Xh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function od(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Cm(i,t){let e=1-i;return e*e*t}function Pm(i,t){return 2*(1-i)*i*t}function Im(i,t){return i*i*t}function Po(i,t,e,n){return Cm(i,t)+Pm(i,e)+Im(i,n)}function Lm(i,t){let e=1-i;return e*e*e*t}function Dm(i,t){let e=1-i;return 3*e*e*i*t}function Nm(i,t){return 3*(1-i)*i*i*t}function Um(i,t){return i*i*i*t}function Io(i,t,e,n,s){return Lm(i,t)+Dm(i,e)+Nm(i,n)+Um(i,s)}var Go=class extends ci{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(t,s.x,r.x,o.x,a.x),Io(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends ci{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(t,s.x,r.x,o.x,a.x),Io(t,s.y,r.y,o.y,a.y),Io(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends ci{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends ci{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends ci{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends ci{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y),Po(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(od(a,c.x,l.x,h.x,u.x),od(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},ad=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:Wr,CubicBezierCurve:Go,CubicBezierCurve3:Al,EllipseCurve:Gr,LineCurve:Wo,LineCurve3:Rl,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:Cl,SplineCurve:qo}),Pl=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ad[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ad[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yo=class extends Pl{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wo(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xo(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Go(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Gr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xr=class extends Yo{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yo().fromJSON(s))}return this}};function Om(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=af(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Hm(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return $o(r,o,e,a,c,l,0),o}function af(i,t,e,n,s){let r;if(s===jm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ld(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ld(o/n|0,i[o],i[o+1],r);return r&&qr(r,r.next)&&(Jo(r),r=r.next),r}function Qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qr(e,e.next)||Je(e.prev,e,e.next)===0)){if(Jo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Bm(i,n,s,r):Fm(i)){t.push(c.i,i.i,l.i),Jo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=km(Qs(i),t),$o(i,t,e,n,s,r,2)):o===2&&zm(i,t,e,n,s,r):$o(Qs(i),t,e,n,s,r,1);break}}}function Fm(i){let t=i.prev,e=i,n=i.next;if(Je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ao(s,a,r,c,o,l,g.x,g.y)&&Je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Je(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),_=Math.max(a,c,l),m=Math.max(h,u,d),p=jh(f,g,t,e,n),y=jh(_,m,t,e,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=p&&S&&S.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ao(a,h,c,u,l,d,M.x,M.y)&&Je(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ao(a,h,c,u,l,d,S.x,S.y)&&Je(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ao(a,h,c,u,l,d,M.x,M.y)&&Je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ao(a,h,c,u,l,d,S.x,S.y)&&Je(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function km(i,t){let e=i;do{let n=e.prev,s=e.next.next;!qr(n,s)&&cf(n,e,e.next,s)&&Zo(n,s)&&Zo(s,n)&&(t.push(n.i,e.i,s.i),Jo(e),Jo(e.next),e=i=s),e=e.next}while(e!==i);return Qs(e)}function zm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zm(o,a)){let c=hf(o,a);o=Qs(o,o.next),c=Qs(c,c.next),$o(o,t,e,n,s,r,0),$o(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=af(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push($m(l))}s.sort(Vm);for(let r=0;r<s.length;r++)e=Gm(s[r],e);return e}function Vm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gm(i,t){let e=Wm(i,t);if(!e)return t;let n=hf(e,i);return Qs(n,n.next),Qs(e,e.next)}function Wm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(qr(i,e))return e;do{if(qr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&lf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Zo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Xm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Xm(i,t){return Je(i.prev,i,t.prev)<0&&Je(t.next,i,i.next)<0}function qm(i,t,e,n){let s=i;do s.z===0&&(s.z=jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ym(s)}function Ym(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ao(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&lf(i,t,e,n,s,r,o,a)}function Zm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jm(i,t)&&(Zo(i,t)&&Zo(t,i)&&Km(i,t)&&(Je(i.prev,i,t.prev)||Je(i,t.prev,t))||qr(i,t)&&Je(i.prev,i,i.next)>0&&Je(t.prev,t,t.next)>0)}function Je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qr(i,t){return i.x===t.x&&i.y===t.y}function cf(i,t,e,n){let s=tl(Je(i,t,e)),r=tl(Je(i,t,n)),o=tl(Je(e,n,i)),a=tl(Je(e,n,t));return!!(s!==r&&o!==a||s===0&&Qa(i,e,t)||r===0&&Qa(i,n,t)||o===0&&Qa(e,i,n)||a===0&&Qa(e,t,n))}function Qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function tl(i){return i>0?1:i<0?-1:0}function Jm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zo(i,t){return Je(i.prev,i,i.next)<0?Je(i,t,i.next)>=0&&Je(i,i.prev,t)>=0:Je(i,t,i.prev)<0||Je(i,i.next,t)<0}function Km(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hf(i,t){let e=Qh(i.i,i.x,i.y),n=Qh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ld(i,t,e,n){let s=Qh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var t0=class{static triangulate(t,e,n=2){return Om(t,e,n)}},Is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cd(t),hd(n,t);let o=t.length;e.forEach(cd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,hd(n,e[c]);let a=t0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function cd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vn=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let M=0;M<l;M++){let S=M*u-r;g.push(S,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let M=y+l*p,S=y+l*(p+1),v=y+1+l*(p+1),E=y+1+l*p;f.push(M,S,E),f.push(S,v,E)}this.setIndex(f),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ko=class i extends nn{constructor(t=new Xr([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(r,3)),this.setAttribute("uv",new Oe(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Is.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Is.isClockWise(y)===!0&&(g[m]=y.reverse())}let _=Is.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){let y=_[m],M=y[0]+u,S=y[1]+u,v=y[2]+u;n.push(M,S,v),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Qm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Qm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var jo=class extends nn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new P,r=new P;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let g=d,_=d+f;g<_;g+=3)for(let m=0;m<3;m++){let p=a.getX(g+m),y=a.getX(g+(m+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,y),ud(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),ud(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Oe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function ud(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dd(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qn(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function U0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Dc={clone:ar,merge:qn},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Il=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xi=class extends hs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ll=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends Os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,a=2*e-n;break;case Kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,c=2*n-e;break;case Kh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,S=f*m-f*_;for(let v=0;v!==a;++v)r[v]=p*o[h+v]+y*o[l+v]+M*o[c+v]+S*o[u+v];return r}},Ul=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ol=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fl=class extends Os{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let _=o[l+g],m=o[c+g],p=f*d+g*2,y=u[p],M=u[p+1],S=t*d+g*2,v=h[S],E=h[S+1],x=sg(n,e,y,v,s);r[g]=uf(x,_,M,E,m)}return r}};function uf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ig(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function sg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=uf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=ig(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),el(t.settings)&&(n.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break;case $h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;el(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;el(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ne("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ne("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Zp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ne("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=_l;var Fs=class extends hi{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Lo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="color";var kl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};kl.prototype.ValueTypeName="number";var zl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)$e.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qo=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends hi{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Lo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="vector";var al={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(md(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!md(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function md(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new Vl,Yr=class{constructor(t){this.manager=t!==void 0?t:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,Gl=class extends Yr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=al.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Rr.get(o);u===void 0&&(u=[],Rr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Fr("img");function c(){h(),e&&e(this);let u=Rr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),al.remove(`image:${t}`);let d=Rr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),al.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var fs=class extends Yr{constructor(t){super(t)}load(t,e,n,s){let r=new Gn,o=new Gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ta=class extends Un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tr=class extends ta{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},qh=new be,gd=new P,_d=new P,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(qh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nl=new P,il=new $e,Vi=new P,ea=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nl,il,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(nl,il,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new P,xd=new Mt,yd=new Mt,yn=class extends ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,xd,yd),e.subVectors(yd,xd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var na=class extends ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},e0=class extends Wl{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new e0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ia=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cr=-90,Pr=1,$r=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Cr,Pr,t,e);s.layers=this.layers,this.add(s);let r=new yn(Cr,Pr,t,e);r.layers=this.layers,this.add(r);let o=new yn(Cr,Pr,t,e);o.layers=this.layers,this.add(o);let a=new yn(Cr,Pr,t,e);a.layers=this.layers,this.add(a);let c=new yn(Cr,Pr,t,e);c.layers=this.layers,this.add(c);let l=new yn(Cr,Pr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var O0="\\[\\]\\.:\\/",rg=new RegExp("["+O0+"]","g"),F0="[^"+O0+"]",og="[^"+O0.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",F0),lg=/(WCOD+)?/.source.replace("WCOD",og),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",F0),hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",F0),ug=new RegExp("^"+ag+lg+cg+hg+"$"),dg=["material","materials","bones","map"],n0=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rg,"")}static parseTrackName(t){let e=ug.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=n0;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f2=new Float32Array(1);var sa=class extends Ml{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var vd=new be,ni=class{constructor(t,e,n=0,s=1/0){this.ray=new Ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,n=[]){return i0(t,this,n,e),n.sort(Md),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)i0(t[s],this,n,e);return n.sort(Md),n}};function Md(i,t){return i.distance-t.distance}function i0(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)i0(r[o],t,e,!0)}}var Zr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var s0=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Sd=new P,sl=new P,Ir=new P,Lr=new P,Yh=new P,fg=new P,pg=new P,ra=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Sd.subVectors(t,this.start),sl.subVectors(this.end,this.start);let n=sl.dot(sl);if(n===0)return 0;let r=sl.dot(Sd)/n;return e&&(r=se(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=fg,n=pg){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,h=t.end;Ir.subVectors(l,a),Lr.subVectors(h,c),Yh.subVectors(a,c);let u=Ir.dot(Ir),d=Lr.dot(Lr),f=Lr.dot(Yh);if(u<=s&&d<=s)return e.copy(a),n.copy(c),e.distanceToSquared(n);if(u<=s)r=0,o=f/d,o=se(o,0,1);else{let g=Ir.dot(Yh);if(d<=s)o=0,r=se(-g/u,0,1);else{let _=Ir.dot(Lr),m=u*d-_*_;m!==0?r=se((_*f-g*d)/m,0,1):r=0,o=(_*r+f)/d,o<0?(o=0,r=se(-g/u,0,1)):o>1&&(o=1,r=se((_-g)/u,0,1))}}return e.copy(a).addScaledVector(Ir,r),n.copy(c).addScaledVector(Lr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var oa=class extends Ci{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function B0(i,t,e,n){let s=mg(n);switch(e){case S0:return i*t;case E0:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case ks:return i*t*2/s.components*s.byteLength;case Ql:return i*t*2/s.components*s.byteLength;case b0:return i*t*3/s.components*s.byteLength;case Di:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(i,8)*Math.max(t,8)/2;case rc:case oc:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ac:case fa:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wc:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pa:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mg(i){switch(i){case ii:case x0:return{byteLength:1,components:1};case Qr:case y0:case Li:return{byteLength:2,components:1};case Jl:case Kl:return{byteLength:2,components:4};case Pi:case Zl:case Ii:return{byteLength:4,components:1};case v0:case M0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _g(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,t1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,c1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,h1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,m1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,g1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,x1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A1=`#if defined( USE_POINTS_UV )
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
#endif`,R1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,n_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,__=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,w_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,U_=`#define MATCAP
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
}`,O_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,B_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,k_=`#define PHONG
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
}`,z_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,H_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,G_=`#define TOON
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
}`,W_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,$_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Z_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:xg,alphahash_pars_fragment:yg,alphamap_fragment:vg,alphamap_pars_fragment:Mg,alphatest_fragment:Sg,alphatest_pars_fragment:bg,aomap_fragment:Eg,aomap_pars_fragment:wg,batching_pars_vertex:Tg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Cg,bsdfs:Pg,iridescence_fragment:Ig,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Og,color_fragment:Fg,color_pars_fragment:Bg,color_pars_vertex:kg,color_vertex:zg,common:Hg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:qg,colorspace_fragment:Yg,colorspace_pars_fragment:$g,envmap_fragment:Zg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:Kg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:c1,envmap_vertex:Qg,fog_vertex:t1,fog_pars_vertex:e1,fog_fragment:n1,fog_pars_fragment:i1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:r1,lights_lambert_fragment:o1,lights_lambert_pars_fragment:a1,lights_pars_begin:l1,lights_toon_fragment:h1,lights_toon_pars_fragment:u1,lights_phong_fragment:d1,lights_phong_pars_fragment:f1,lights_physical_fragment:p1,lights_physical_pars_fragment:m1,lights_fragment_begin:g1,lights_fragment_maps:_1,lights_fragment_end:x1,lightprobes_pars_fragment:y1,logdepthbuf_fragment:v1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:b1,map_fragment:E1,map_pars_fragment:w1,map_particle_fragment:T1,map_particle_pars_fragment:A1,metalnessmap_fragment:R1,metalnessmap_pars_fragment:C1,morphinstance_vertex:P1,morphcolor_vertex:I1,morphnormal_vertex:L1,morphtarget_pars_vertex:D1,morphtarget_vertex:N1,normal_fragment_begin:U1,normal_fragment_maps:O1,normal_pars_fragment:F1,normal_pars_vertex:B1,normal_vertex:k1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:G1,iridescence_pars_fragment:W1,opaque_fragment:X1,packing:q1,premultiplied_alpha_fragment:Y1,project_vertex:$1,dithering_fragment:Z1,dithering_pars_fragment:J1,roughnessmap_fragment:K1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Q1,shadowmap_pars_vertex:t_,shadowmap_vertex:e_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:d_,uv_pars_fragment:f_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:__,background_frag:x_,backgroundCube_vert:y_,backgroundCube_frag:v_,cube_vert:M_,cube_frag:S_,depth_vert:b_,depth_frag:E_,distance_vert:w_,distance_frag:T_,equirect_vert:A_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:P_,meshbasic_vert:I_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:N_,meshmatcap_vert:U_,meshmatcap_frag:O_,meshnormal_vert:F_,meshnormal_frag:B_,meshphong_vert:k_,meshphong_frag:z_,meshphysical_vert:H_,meshphysical_frag:V_,meshtoon_vert:G_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:$_,sprite_vert:Z_,sprite_frag:J_},Lt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},yi={basic:{uniforms:qn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:qn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:qn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:qn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:qn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new le(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:qn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:qn([Lt.points,Lt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:qn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:qn([Lt.common,Lt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:qn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:qn([Lt.sprite,Lt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:qn([Lt.common,Lt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:qn([Lt.lights,Lt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};yi.physical={uniforms:qn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Nc={r:0,b:0,g:0},K_=new be,Uf=new re;Uf.set(-1,0,0,0,1,0,0,0,1);function j_(i,t,e,n,s,r){let o=new le(0),a=s===!0?0:1,c,l,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let S=y.backgroundBlurriness>0;M=t.get(M,S)}return M}function g(y){let M=!1,S=f(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),M=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,M){let S=f(M);S&&S.isCubeTexture?(l===void 0&&(l=new De(new Wi(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:ar(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Uf),l.material.toneMapped=xe.getTransfer(S.colorSpace)!==Le,(h!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new De(new vn(2,2),new ei({name:"BackgroundMaterial",uniforms:ar(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=xe.getTransfer(S.colorSpace)!==Le,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,M){y.getRGB(Nc,U0(i)),e.buffers.color.setClear(Nc.r,Nc.g,Nc.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:_,dispose:p}}function Q_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,k,V,D,F){let Y=!1,W=u(C,D,V,k);r!==W&&(r=W,l(r.object)),Y=f(C,D,V,F),Y&&g(C,D,V,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(C,k,V,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,k,V,D){let F=D.wireframe===!0,Y=n[k.id];Y===void 0&&(Y={},n[k.id]=Y);let W=C.isInstancedMesh===!0?C.id:0,Q=Y[W];Q===void 0&&(Q={},Y[W]=Q);let X=Q[V.id];X===void 0&&(X={},Q[V.id]=X);let $=X[F];return $===void 0&&($=d(c()),X[F]=$),$}function d(C){let k=[],V=[],D=[];for(let F=0;F<e;F++)k[F]=0,V[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:D,object:C,attributes:{},index:null}}function f(C,k,V,D){let F=r.attributes,Y=k.attributes,W=0,Q=V.getAttributes();for(let X in Q)if(Q[X].location>=0){let Z=F[X],ft=Y[X];if(ft===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor)),Z===void 0||Z.attribute!==ft||ft&&Z.data!==ft.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(C,k,V,D){let F={},Y=k.attributes,W=0,Q=V.getAttributes();for(let X in Q)if(Q[X].location>=0){let Z=Y[X];Z===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));let ft={};ft.attribute=Z,Z&&Z.data&&(ft.data=Z.data),F[X]=ft,W++}r.attributes=F,r.attributesNum=W,r.index=D}function _(){let C=r.newAttributes;for(let k=0,V=C.length;k<V;k++)C[k]=0}function m(C){p(C,0)}function p(C,k){let V=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;V[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),F[C]!==k&&(i.vertexAttribDivisor(C,k),F[C]=k)}function y(){let C=r.newAttributes,k=r.enabledAttributes;for(let V=0,D=k.length;V<D;V++)k[V]!==C[V]&&(i.disableVertexAttribArray(V),k[V]=0)}function M(C,k,V,D,F,Y,W){W===!0?i.vertexAttribIPointer(C,k,V,F,Y):i.vertexAttribPointer(C,k,V,D,F,Y)}function S(C,k,V,D){_();let F=D.attributes,Y=V.getAttributes(),W=k.defaultAttributeValues;for(let Q in Y){let X=Y[Q];if(X.location>=0){let $=F[Q];if($===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let Z=$.normalized,ft=$.itemSize,Ft=t.get($);if(Ft===void 0)continue;let J=Ft.buffer,ut=Ft.type,At=Ft.bytesPerElement,Bt=ut===i.INT||ut===i.UNSIGNED_INT||$.gpuType===Zl;if($.isInterleavedBufferAttribute){let gt=$.data,qt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Ee=$.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)p(X.location+ht,gt.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let ht=0;ht<X.locationSize;ht++)m(X.location+ht);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ht=0;ht<X.locationSize;ht++)M(X.location+ht,ft/X.locationSize,ut,Z,qt*At,(Ee+ft/X.locationSize*ht)*At,Bt)}else{if($.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)p(X.location+gt,$.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let gt=0;gt<X.locationSize;gt++)M(X.location+gt,ft/X.locationSize,ut,Z,ft*At,ft/X.locationSize*gt*At,Bt)}}else if(W!==void 0){let Z=W[Q];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(X.location,Z);break;case 3:i.vertexAttrib3fv(X.location,Z);break;case 4:i.vertexAttrib4fv(X.location,Z);break;default:i.vertexAttrib1fv(X.location,Z)}}}}y()}function v(){U();for(let C in n){let k=n[C];for(let V in k){let D=k[V];for(let F in D){let Y=D[F];for(let W in Y)h(Y[W].object),delete Y[W];delete D[F]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let k=n[C.id];for(let V in k){let D=k[V];for(let F in D){let Y=D[F];for(let W in Y)h(Y[W].object),delete Y[W];delete D[F]}}delete n[C.id]}function x(C){for(let k in n){let V=n[k];for(let D in V){let F=V[D];if(F[C.id]===void 0)continue;let Y=F[C.id];for(let W in Y)h(Y[W].object),delete Y[W];delete F[C.id]}}}function T(C){for(let k in n){let V=n[k],D=C.isInstancedMesh===!0?C.id:0,F=V[D];if(F!==void 0){for(let Y in F){let W=F[Y];for(let Q in W)h(W[Q].object),delete W[Q];delete F[Y]}delete V[D],Object.keys(V).length===0&&delete n[k]}}}function U(){L(),o=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:L,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function tx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ex(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Di&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===Li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ii&&x!==Ii&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:v,samples:E}}function nx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,M=y*4,S=p.clippingState||null;c.value=S,S=h(g,d,M,f);for(let v=0;v!==M;++v)S[v]=e[v];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=f;M!==_;++M,S+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var _a=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wi(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:nr});r.uniforms.tEquirect.value=e;let o=new De(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=Kn),new $r(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ff=256,ix=3,sx=20,Of=256,Ff=16,rx=3,ox=new P,ax=new le,Oc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new De(new Wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ox}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(ax));let m=new $r(n,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ff,I0(t))}_fromTexture(t,e){t.mapping===rr||t.mapping===jr?this._setSize(t.image.length===0?ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pf(t,!1,!1),n=Math.log2(t)-ix;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===rr||t.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lx(),this._integrationMaterial=cx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ff);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-rx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Of*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function pf(i,t,e){return new _a(i,{minFilter:ms,generateMipmaps:t,type:Li,colorSpace:Do,depthBuffer:e})}function xa(i,t,e){return new ei({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Mn,blending:nr,depthTest:!1,depthWrite:!1})}function lx(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cx(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hx(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mf(){return xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gf(){return xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ux(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ql||f===Yl)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new _a(g.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===ql||f===Yl,_=f===rr||f===jr;if(g||_){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Oc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new Oc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===ql?d.mapping=rr:f===Yl&&(d.mapping=jr),d}function c(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function dx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ro("WebGLRenderer: "+n+" extension not supported."),s}}}function fx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?Bo:Fo,S=new M(Math.ceil(y/3)*6,1),v=S.array;if(_!==null){let x=_.array;p=_.version;for(let T=0,U=0;T<y;T+=3){let L=x[T+0],C=x[T+1],k=x[T+2];v[U++]=L,v[U++]=C,v[U++]=C,v[U++]=k,v[U++]=k,v[U++]=L}}else{p=m.version;for(let x=0,T=0;x<y;x+=3){let U=x+0,L=x+1,C=x+2;v[T++]=U,v[T++]=L,v[T++]=L,v[T++]=C,v[T++]=C,v[T++]=U}}S.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,S)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function px(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function mx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gx(i,t,e){let n=new WeakMap,s=new Ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let U=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=a.attributes.position.count*M,v=1;S>t.maxTextureSize&&(v=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*v*4*u),x=new Oo(E,S,v,u);x.type=Ii,x.needsUpdate=!0;let T=M*4;for(let L=0;L<u;L++){let C=m[L],k=p[L],V=y[L],D=S*v*4*L;for(let F=0;F<C.count;F++){let Y=F*T;f===!0&&(s.fromBufferAttribute(C,F),E[D+Y+0]=s.x,E[D+Y+1]=s.y,E[D+Y+2]=s.z,E[D+Y+3]=0),g===!0&&(s.fromBufferAttribute(k,F),E[D+Y+4]=s.x,E[D+Y+5]=s.y,E[D+Y+6]=s.z,E[D+Y+7]=0),_===!0&&(s.fromBufferAttribute(V,F),E[D+Y+8]=s.x,E[D+Y+9]=s.y,E[D+Y+10]=s.z,E[D+Y+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Mt(S,v)},n.set(a,d),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _x(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var xx={[u0]:"LINEAR_TONE_MAPPING",[d0]:"REINHARD_TONE_MAPPING",[f0]:"CINEON_TONE_MAPPING",[sr]:"ACES_FILMIC_TONE_MAPPING",[m0]:"AGX_TONE_MAPPING",[g0]:"NEUTRAL_TONE_MAPPING",[p0]:"CUSTOM_TONE_MAPPING"};function yx(i,t,e,n,s,r){let o=new li(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new nn;h.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let u=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new De(h,u),f=new na(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,y=null,M=[],S=!1;this.setSize=function(v,E){o.setSize(v,E),a!==null&&a.setSize(v,E),c!==null&&c.setSize(v,E);for(let x=0;x<M.length;x++){let T=M[x];T.setSize&&T.setSize(v,E)}},this.setEffects=function(v){M=v,S=M.length>0&&M[0].isRenderPass===!0;let E=o.width,x=o.height;M.length>0&&a===null&&(a=new li(E,x,{type:Li,depthBuffer:!1,stencilBuffer:!1}),c=new li(E,x,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(U=>U.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new ds(E,x),r===!0&&(l.format=gs,l.type=or)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let U=0;U<M.length;U++){let L=M[U];L.setSize&&L.setSize(E,x),T&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(v,E){if(m||v.toneMapping===qi&&M.length===0)return!1;if(y=E,E!==null){let x=E.width,T=E.height;(o.width!==x||o.height!==T)&&this.setSize(x,T)}return S===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=qi,!0},this.hasRenderPass=function(){return S},this.end=function(v,E){v.toneMapping=p,m=!0;let x=o,T=a;for(let U=0;U<M.length;U++){let L=M[U];L.enabled!==!1&&(L.render(v,T,x,E),L.needsSwap!==!1&&(x=T,T=T===a?c:a))}if(g!==v.outputColorSpace||_!==v.toneMapping){g=v.outputColorSpace,_=v.toneMapping,u.defines={},xe.getTransfer(g)===Le&&(u.defines.SRGB_TRANSFER="");let U=xx[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,v.setRenderTarget(y),v.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bf=new Gn,kf=new ds(1,1),zf=new Ho(1),Hf=new Oo,Vf=new vl,Gf=new zo,_f=[],xf=[],yf=new Float32Array(16),vf=new Float32Array(9),Mf=new Float32Array(4);function no(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fc(i,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),bn(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),bn(e,n)}}function Tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),bn(e,n)}}function Ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function Ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function Bc(i){return i.version===0&&(i.compareFunction=A0,i.needsUpdate=!0),i}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc(kf):r=Bf,e.setTexture2D(t||r,s)}function Ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vf,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(zf):r=Gf,e.setTextureCube(t||r,s)}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hf,s)}function kx(i){switch(i){case 5126:return vx;case 35664:return Mx;case 35665:return Sx;case 35666:return bx;case 35674:return Ex;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Ix;case 36294:return Lx;case 36295:return Dx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Bx}}function zx(i,t){i.uniform1fv(this.addr,t)}function Hx(i,t){let e=no(t,this.size,2);i.uniform2fv(this.addr,e)}function Vx(i,t){let e=no(t,this.size,3);i.uniform3fv(this.addr,e)}function Gx(i,t){let e=no(t,this.size,4);i.uniform4fv(this.addr,e)}function Wx(i,t){let e=no(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xx(i,t){let e=no(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qx(i,t){let e=no(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yx(i,t){i.uniform1iv(this.addr,t)}function $x(i,t){i.uniform2iv(this.addr,t)}function Zx(i,t){i.uniform3iv(this.addr,t)}function Jx(i,t){i.uniform4iv(this.addr,t)}function Kx(i,t){i.uniform1uiv(this.addr,t)}function jx(i,t){i.uniform2uiv(this.addr,t)}function Qx(i,t){i.uniform3uiv(this.addr,t)}function ty(i,t){i.uniform4uiv(this.addr,t)}function ey(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bc(kf):o=Bf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ny(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vf,r[o])}function iy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bc(zf):o=Gf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hf,r[o])}function ry(i){switch(i){case 5126:return zx;case 35664:return Hx;case 35665:return Vx;case 35666:return Gx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return $x;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}var H0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kx(e.type)}},V0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ry(e.type)}},G0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},k0=/(\w+)(\])?(\[|\.)?/g;function Sf(i,t){i.seq.push(t),i.map[t.id]=t}function oy(i,t,e){let n=i.name,s=n.length;for(k0.lastIndex=0;;){let r=k0.exec(n),o=k0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sf(e,l===void 0?new H0(a,i,t):new V0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new G0(a),Sf(e,u)),e=u}}}var to=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);oy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ay=37297,ly=0;function cy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ef=new re;function hy(i){xe._getMatrix(Ef,xe.workingColorSpace,i);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case No:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cy(i.getShaderSource(t),a)}else return r}function uy(i,t){let e=hy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dy={[u0]:"Linear",[d0]:"Reinhard",[f0]:"Cineon",[sr]:"ACESFilmic",[m0]:"AgX",[g0]:"Neutral",[p0]:"Custom"};function fy(i,t){let e=dy[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new P;function py(){xe.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function gy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _y(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ga(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function W0(i){return i.replace(xy,yy)}function yy(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return W0(e)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(vy,My)}function My(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Sy={[aa]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function by(i){return Sy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ey={[jr]:"ENVMAP_MODE_REFRACTION"};function wy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ey[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ty={[h0]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function Ay(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ty[i.combine]||"ENVMAP_BLENDING_NONE"}function Ry(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=by(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wy(e),u=Ay(e),d=my(e),f=gy(r),g=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),m.length>0&&(m+=`
`)):(_=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),m=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?de.tonemapping_pars_fragment:"",e.toneMapping!==qi?fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,uy("linearToOutputTexel",e.outputColorSpace),py(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=W0(o),o=Tf(o,e),o=Af(o,e),a=W0(a),a=Tf(a,e),a=Af(a,e),o=Rf(o),a=Rf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===C0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===C0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+_+o,M=p+m+a,S=bf(s,s.VERTEX_SHADER,y),v=bf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,S),s.attachShader(g,v),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(L){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(S)||"",V=s.getShaderInfoLog(v)||"",D=C.trim(),F=k.trim(),Y=V.trim(),W=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,v);else{let X=wf(s,S,"vertex"),$=wf(s,v,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+X+`
`+$)}else D!==""?Jt("WebGLProgram: Program Info Log:",D):(F===""||Y==="")&&(Q=!1);Q&&(L.diagnostics={runnable:W,programLog:D,vertexShader:{log:F,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(S),s.deleteShader(v),x=new to(s,g),T=_y(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,ay)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ly++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=v,this}var Cy=0,X0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new q0(t),e.set(t,n)),n}},q0=class{constructor(t){this.id=Cy++,this.code=t,this.usedTimes=0}};function Py(i){return i===ks||i===fa||i===pa}function Iy(i,t,e,n,s,r){let o=new Hr,a=new X0,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,T,U,L,C,k){let V=L.fog,D=C.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=t.get(x.envMap||F,Y),Q=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=$!==void 0?$.length:0,ft=0;D.morphAttributes.position!==void 0&&(ft=1),D.morphAttributes.normal!==void 0&&(ft=2),D.morphAttributes.color!==void 0&&(ft=3);let Ft,J,ut,At;if(Q){let Pt=yi[Q];Ft=Pt.vertexShader,J=Pt.fragmentShader}else{Ft=x.vertexShader,J=x.fragmentShader;let Pt=a.getVertexShaderStage(x),Ce=a.getFragmentShaderStage(x);a.update(x,Pt,Ce),ut=Pt.id,At=Ce.id}let Bt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),qt=C.isInstancedMesh===!0,Ee=C.isBatchedMesh===!0,ht=!!x.map,Yt=!!x.matcap,Ae=!!W,ie=Ae&&W.isPMREMTexture===!0,Re=!!x.aoMap,Be=!!x.lightMap,rn=!!x.bumpMap&&x.wireframe===!1,we=!!x.normalMap,fi=!!x.displacementMap,ve=!!x.emissiveMap,on=!!x.metalnessMap,He=!!x.roughnessMap,me=x.anisotropy>0,B=x.clearcoat>0,je=x.diffuseRoughness>0,ue=x.dispersion>0,Ne=x.retroreflectivity>0,wt=x.iridescence>0,Qe=x.sheen>0,$t=x.transmission>0,Zt=me&&!!x.anisotropyMap,R=B&&!!x.clearcoatMap,b=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,at=je&&!!x.diffuseRoughnessMap,rt=wt&&!!x.iridescenceMap,pt=wt&&!!x.iridescenceThicknessMap,_t=Qe&&!!x.sheenColorMap,et=Qe&&!!x.sheenRoughnessMap,nt=!!x.specularMap,yt=!!x.specularColorMap,N=!!x.specularIntensityMap,it=$t&&!!x.transmissionMap,tt=$t&&!!x.thicknessMap,vt=!!x.gradientMap,dt=!!x.alphaMap,xt=x.alphaTest>0,Gt=!!x.alphaHash,ae=!!x.extensions,ct=qi;x.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Xt=ie?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Tt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Ft,fragmentShader:J,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&C._colorsTexture!==null,instancing:qt,instancingColor:qt&&C.instanceColor!==null,instancingMorph:qt&&C.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ht,matcap:Yt,envMap:Ae,envMapMode:Ae&&W.mapping,envMapPMREM:ie,envMapMaxLod:ie?Xt.length-1:null,envMapSize:ie?Xt[0].width:null,aoMap:Re,lightMap:Be,bumpMap:rn,normalMap:we,displacementMap:fi,emissiveMap:ve,normalMapObjectSpace:we&&x.normalMapType===$d,normalMapTangentSpace:we&&x.normalMapType===Ic,packedNormalMap:we&&x.normalMapType===Ic&&Py(x.normalMap.format),metalnessMap:on,roughnessMap:He,anisotropy:me,anisotropyMap:Zt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:je,diffuseRoughnessMap:at,dispersion:ue,retroreflection:Ne,iridescence:wt,iridescenceMap:rt,iridescenceThicknessMap:pt,sheen:Qe,sheenColorMap:_t,sheenRoughnessMap:et,specularMap:nt,specularColorMap:yt,specularIntensityMap:N,transmission:$t,transmissionMap:it,thicknessMap:tt,gradientMap:vt,opaque:x.transparent===!1&&x.blending===Kr&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:xt,alphaHash:Gt,combine:x.combine,mapUv:ht&&f(x.map.channel),aoMapUv:Re&&f(x.aoMap.channel),lightMapUv:Be&&f(x.lightMap.channel),bumpMapUv:rn&&f(x.bumpMap.channel),normalMapUv:we&&f(x.normalMap.channel),displacementMapUv:fi&&f(x.displacementMap.channel),emissiveMapUv:ve&&f(x.emissiveMap.channel),metalnessMapUv:on&&f(x.metalnessMap.channel),roughnessMapUv:He&&f(x.roughnessMap.channel),anisotropyMapUv:Zt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(x.sheenRoughnessMap.channel),specularMapUv:nt&&f(x.specularMap.channel),specularColorMapUv:yt&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:it&&f(x.transmissionMap.channel),thicknessMapUv:tt&&f(x.thicknessMap.channel),alphaMapUv:dt&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(we||me),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(ht||dt),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&we===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ft,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===In,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)T.push(U),T.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(T,x),p(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let T=d[x.type],U;if(T){let L=yi[T];U=Dc.clone(L.uniforms)}else U=x.uniforms;return U}function M(x,T){let U=h.get(T);return U!==void 0?++U.usedTimes:(U=new Ry(i,T,x,s),l.push(U),h.set(T,U)),U}function S(x){if(--x.usedTimes===0){let T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function v(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:v,programs:l,dispose:E}}function Ly(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function If(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,m,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=p),t++,y}function c(d,f,g,_,m,p,y){y.reversedDepth===!0&&(m=-m);let M=a(d,f,g,_,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function l(d,f,g,_,m,p){let y=a(d,f,g,_,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Dy),n.length>1&&n.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Ny(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new If,i.set(n,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new le};break;case"SpotLight":e={position:new P,direction:new P,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Oy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fy=0;function By(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ky(i){let t=new Uy,e=Oy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new be,o=new be;function a(l){let h=0,u=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,M=0,S=0,v=0,E=0,x=0,T=0,U=0,L=0;l.sort(By);for(let k=0,V=l.length;k<V;k++){let D=l[k],F=D.color,Y=D.intensity,W=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ks?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*Y,u+=F.g*Y,d+=F.b*Y;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],Y);L++}else if(D.isSunLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,Z=e.get(D);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=Q;let ft=$.getViewportCount();for(let Ft=0;Ft<ft;Ft++)n.sunShadowMatrix[_+Ft]=$.getMatrix(Ft),n.sunShadowCascade[_+Ft]=$._cascadeData[Ft];_+=ft,g++}n.sun[f]=X,f++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,Z=e.get(D);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=D.shadow.matrix,v++}n.directional[m]=X,m++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(F).multiplyScalar(Y),X.distance=W,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[y]=X;let $=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,$.updateMatrices(D),D.castShadow&&U++),n.spotLightMatrix[y]=$.matrix,D.castShadow){let Z=e.get(D);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=Q,x++}y++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(F).multiplyScalar(Y),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=X,M++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let $=D.shadow,Z=e.get(D);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,Z.shadowCameraNear=$.camera.near,Z.shadowCameraFar=$.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=D.shadow.matrix,E++}n.point[p]=X,p++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(Y),X.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[S]=X,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==M||C.hemiLength!==S||C.numSunShadows!==g||C.numDirectionalShadows!==v||C.numPointShadows!==E||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-U,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=L,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=y,C.rectAreaLength=M,C.hemiLength=S,C.numSunShadows=g,C.numDirectionalShadows=v,C.numPointShadows=E,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=L,n.version=Fy++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let S=l[y];if(S.isSunLight){let v=n.sun[u];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(S.isSpotLight){let v=n.spot[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function Lf(i){let t=new ky(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function zy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lf(i),t.set(s,[a])):r>=o.length?(a=new Lf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gy=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Wy=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Df=new be,ma=new P,z0=new P;function Xy(i,t,e){let n=new Ns,s=new Mt,r=new Mt,o=new Ge,a=new Ll,c=new Dl,l={},h=e.maxTextureSize,u={[xi]:Mn,[Mn]:xi,[In]:In},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Hy,fragmentShader:Vy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new De(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let p=this.type;this.render=function(E,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===wd&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let U=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(nr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=p!==this.type;V&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=E.length;D<F;D++){let Y=E[D],W=Y.shadow;if(W===void 0){Jt("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Q=W.getFrameExtents();s.multiply(Q),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,W.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||V===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Jr){if(Y.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new li(s.x,s.y,{format:ks,type:Li,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new ds(s.x,s.y,Ii),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=ls,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pn,W.map.depthTexture.magFilter=Pn}else Y.isPointLight?(W.map=new _a(s.x),W.map.depthTexture=new Ho(s.x,Pi)):(W.map=new li(s.x,s.y),W.map.depthTexture=new ds(s.x,s.y,Pi)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=ls,this.type===aa?(W.map.depthTexture.compareFunction=X?T0:w0,W.map.depthTexture.minFilter=Kn,W.map.depthTexture.magFilter=Kn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pn,W.map.depthTexture.magFilter=Pn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let $=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,T);let Z=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let ft=0;ft<$;ft++){let Ft=W.getCamera(ft);if(Y.isPointLight){let J=W.camera,ut=W.matrix,At=Y.distance||J.far;At!==J.far&&(J.far=At,J.updateProjectionMatrix()),ma.setFromMatrixPosition(Y.matrixWorld),J.position.copy(ma),z0.copy(J.position),z0.add(Gy[ft]),J.up.copy(Wy[ft]),J.lookAt(z0),J.updateMatrixWorld(),ut.makeTranslation(-ma.x,-ma.y,-ma.z),Df.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Df,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(W.map),i.clear());let J=W.getViewport(ft);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(o)}n=W.getFrustum(ft),S(x,T,Ft,Y,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Jr&&y(W,T),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(U,L,C)};function y(E,x){let T=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new li(s.x,s.y,{format:ks,type:Li}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,T,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,T,f,_,null)}function M(E,x,T,U){let L=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)L=C;else if(L=T.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=L.uuid,V=x.uuid,D=l[k];D===void 0&&(D={},l[k]=D);let F=D[V];F===void 0&&(F=L.clone(),D[V]=F,x.addEventListener("dispose",v)),L=F}if(L.visible=x.visible,L.wireframe=x.wireframe,U===Jr?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:u[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=i.properties.get(L);k.light=T}return L}function S(E,x,T,U,L,C){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Jr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=t.update(E),F=E.material;if(Array.isArray(F)){let Y=D.groups;for(let W=0,Q=Y.length;W<Q;W++){let X=Y[W],$=F[X.materialIndex];if($&&$.visible){let Z=M(E,$,U,C);E.onBeforeShadow(i,E,x,T,D,Z,X),i.renderBufferDirect(T,null,D,Z,E,X),E.onAfterShadow(i,E,x,T,D,Z,X)}}}else if(F.visible){let Y=M(E,F,U,C);E.onBeforeShadow(i,E,x,T,D,Y,null),i.renderBufferDirect(T,null,D,Y,E,null),E.onAfterShadow(i,E,x,T,D,Y,null)}}let V=E.children;for(let D=0,F=V.length;D<F;D++)S(V[D],x,T,U,L,C)}function v(E){E.target.removeEventListener("dispose",v);for(let T in l){let U=l[T],L=E.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function qy(i,t){function e(){let N=!1,it=new Ge,tt=null,vt=new Ge(0,0,0,0);return{setMask:function(dt){tt!==dt&&!N&&(i.colorMask(dt,dt,dt,dt),tt=dt)},setLocked:function(dt){N=dt},setClear:function(dt,xt,Gt,ae,ct){ct===!0&&(dt*=ae,xt*=ae,Gt*=ae),it.set(dt,xt,Gt,ae),vt.equals(it)===!1&&(i.clearColor(dt,xt,Gt,ae),vt.copy(it))},reset:function(){N=!1,tt=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,it=!1,tt=null,vt=null,dt=null;return{setReversed:function(xt){if(it!==xt){let Gt=t.get("EXT_clip_control");xt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),it=xt;let ae=dt;dt=null,this.setClear(ae)}},getReversed:function(){return it},setTest:function(xt){xt?gt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(xt){tt!==xt&&!N&&(i.depthMask(xt),tt=xt)},setFunc:function(xt){if(it&&(xt=rf[xt]),vt!==xt){switch(xt){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=xt}},setLocked:function(xt){N=xt},setClear:function(xt){dt!==xt&&(dt=xt,it&&(xt=1-xt),i.clearDepth(xt))},reset:function(){N=!1,tt=null,vt=null,dt=null,it=!1}}}function s(){let N=!1,it=null,tt=null,vt=null,dt=null,xt=null,Gt=null,ae=null,ct=null;return{setTest:function(Xt){N||(Xt?gt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Xt){it!==Xt&&!N&&(i.stencilMask(Xt),it=Xt)},setFunc:function(Xt,Tt,Pt){(tt!==Xt||vt!==Tt||dt!==Pt)&&(i.stencilFunc(Xt,Tt,Pt),tt=Xt,vt=Tt,dt=Pt)},setOp:function(Xt,Tt,Pt){(xt!==Xt||Gt!==Tt||ae!==Pt)&&(i.stencilOp(Xt,Tt,Pt),xt=Xt,Gt=Tt,ae=Pt)},setLocked:function(Xt){N=Xt},setClear:function(Xt){ct!==Xt&&(i.clearStencil(Xt),ct=Xt)},reset:function(){N=!1,it=null,tt=null,vt=null,dt=null,xt=null,Gt=null,ae=null,ct=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,y=null,M=null,S=null,v=null,E=null,x=null,T=new le(0,0,0),U=0,L=!1,C=null,k=null,V=null,D=null,F=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=Q>=2);let $=null,Z={},ft=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),J=new Ge().fromArray(ft),ut=new Ge().fromArray(Ft);function At(N,it,tt,vt){let dt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(N,xt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<tt;Gt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(it+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return xt}let Bt={};Bt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Ur),rn(!1),we(r0),gt(i.CULL_FACE),Re(nr);function gt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function qt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ee(N,it){return d[N]!==it?(i.bindFramebuffer(N,it),d[N]=it,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function ht(N,it){let tt=g,vt=!1;if(N){tt=f.get(it),tt===void 0&&(tt=[],f.set(it,tt));let dt=N.textures;if(tt.length!==dt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Gt=dt.length;xt<Gt;xt++)tt[xt]=i.COLOR_ATTACHMENT0+xt;tt.length=dt.length,vt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(tt)}function Yt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Ae={[ir]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};Ae[Cd]=i.MIN,Ae[Pd]=i.MAX;let ie={[Id]:i.ZERO,[Ld]:i.ONE,[Dd]:i.SRC_COLOR,[l0]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Ud]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[c0]:i.ONE_MINUS_SRC_ALPHA,[Bd]:i.ONE_MINUS_DST_COLOR,[Od]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(N,it,tt,vt,dt,xt,Gt,ae,ct,Xt){if(N===nr){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),N!==Td){if(N!==p||Xt!==L){if((y!==ir||v!==ir)&&(i.blendEquation(i.FUNC_ADD),y=ir,v=ir),Xt)switch(N){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case o0:i.blendFunc(i.ONE,i.ONE);break;case a0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ps:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",N);break}else switch(N){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case o0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case a0:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ps:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",N);break}M=null,S=null,E=null,x=null,T.set(0,0,0),U=0,p=N,L=Xt}return}dt=dt||it,xt=xt||tt,Gt=Gt||vt,(it!==y||dt!==v)&&(i.blendEquationSeparate(Ae[it],Ae[dt]),y=it,v=dt),(tt!==M||vt!==S||xt!==E||Gt!==x)&&(i.blendFuncSeparate(ie[tt],ie[vt],ie[xt],ie[Gt]),M=tt,S=vt,E=xt,x=Gt),(ae.equals(T)===!1||ct!==U)&&(i.blendColor(ae.r,ae.g,ae.b,ct),T.copy(ae),U=ct),p=N,L=!1}function Be(N,it){N.side===In?qt(i.CULL_FACE):gt(i.CULL_FACE);let tt=N.side===Mn;it&&(tt=!tt),rn(tt),N.blending===Kr&&N.transparent===!1?Re(nr):Re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let vt=N.stencilWrite;a.setTest(vt),vt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rn(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function we(N){N!==bd?(gt(i.CULL_FACE),N!==k&&(N===r0?i.cullFace(i.BACK):N===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),k=N}function fi(N){N!==V&&(W&&i.lineWidth(N),V=N)}function ve(N,it,tt){N?(gt(i.POLYGON_OFFSET_FILL),(D!==it||F!==tt)&&(D=it,F=tt,o.getReversed()&&(it=-it,tt=-tt),i.polygonOffset(it,tt))):qt(i.POLYGON_OFFSET_FILL)}function on(N){N?gt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function He(N){N===void 0&&(N=i.TEXTURE0+Y-1),$!==N&&(i.activeTexture(N),$=N)}function me(N,it,tt){tt===void 0&&($===null?tt=i.TEXTURE0+Y-1:tt=$);let vt=Z[tt];vt===void 0&&(vt={type:void 0,texture:void 0},Z[tt]=vt),(vt.type!==N||vt.texture!==it)&&($!==tt&&(i.activeTexture(tt),$=tt),i.bindTexture(N,it||Bt[N]),vt.type=N,vt.texture=it)}function B(){let N=Z[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function wt(){try{i.texSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Zt(){try{i.texStorage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function b(){try{i.texImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function H(){try{i.texImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function at(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function rt(N,it){u[N]!==it&&(i.pixelStorei(N,it),u[N]=it)}function pt(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function _t(N){ut.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ut.copy(N))}function et(N,it){let tt=l.get(it);tt===void 0&&(tt=new WeakMap,l.set(it,tt));let vt=tt.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(it,N.name),i.uniformBlockBinding(it,vt,vt),tt.set(N,vt))}function nt(N,it,tt){let dt=l.get(it).get(N);c[dt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,tt),c[dt]=tt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,Z={},d={},c={},f=new WeakMap,g=[],_=null,m=!1,p=null,y=null,M=null,S=null,v=null,E=null,x=null,T=new le(0,0,0),U=0,L=!1,C=null,k=null,V=null,D=null,F=null,J.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:qt,bindFramebuffer:Ee,drawBuffers:ht,useProgram:Yt,setBlending:Re,setMaterial:Be,setFlipSided:rn,setCullFace:we,setLineWidth:fi,setPolygonOffset:ve,setScissorTest:on,activeTexture:He,bindTexture:me,unbindTexture:B,compressedTexImage2D:je,compressedTexImage3D:ue,texImage2D:b,texImage3D:H,pixelStorei:rt,getParameter:at,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Zt,texStorage3D:R,texSubImage2D:Ne,texSubImage3D:wt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:$t,scissor:pt,viewport:_t,reset:yt}}function Yy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return m?new OffscreenCanvas(R,b):Fr("canvas")}function y(R,b,H){let at=1,rt=Zt(R);if((rt.width>H||rt.height>H)&&(at=H/Math.max(rt.width,rt.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pt=Math.floor(at*rt.width),_t=Math.floor(at*rt.height);d===void 0&&(d=p(pt,_t));let et=b?p(pt,_t):d;return et.width=pt,et.height=_t,et.getContext("2d").drawImage(R,0,0,pt,_t),Jt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+pt+"x"+_t+")."),et}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function M(R){return R.generateMipmaps}function S(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,b,H,at,rt,pt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _t;at&&(_t=t.get("EXT_texture_norm16"),_t||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=b;if(b===i.RED&&(H===i.FLOAT&&(et=i.R32F),H===i.HALF_FLOAT&&(et=i.R16F),H===i.UNSIGNED_BYTE&&(et=i.R8),H===i.UNSIGNED_SHORT&&_t&&(et=_t.R16_EXT),H===i.SHORT&&_t&&(et=_t.R16_SNORM_EXT)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.R8UI),H===i.UNSIGNED_SHORT&&(et=i.R16UI),H===i.UNSIGNED_INT&&(et=i.R32UI),H===i.BYTE&&(et=i.R8I),H===i.SHORT&&(et=i.R16I),H===i.INT&&(et=i.R32I)),b===i.RG&&(H===i.FLOAT&&(et=i.RG32F),H===i.HALF_FLOAT&&(et=i.RG16F),H===i.UNSIGNED_BYTE&&(et=i.RG8),H===i.UNSIGNED_SHORT&&_t&&(et=_t.RG16_EXT),H===i.SHORT&&_t&&(et=_t.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RG8UI),H===i.UNSIGNED_SHORT&&(et=i.RG16UI),H===i.UNSIGNED_INT&&(et=i.RG32UI),H===i.BYTE&&(et=i.RG8I),H===i.SHORT&&(et=i.RG16I),H===i.INT&&(et=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RGB8UI),H===i.UNSIGNED_SHORT&&(et=i.RGB16UI),H===i.UNSIGNED_INT&&(et=i.RGB32UI),H===i.BYTE&&(et=i.RGB8I),H===i.SHORT&&(et=i.RGB16I),H===i.INT&&(et=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),H===i.UNSIGNED_INT&&(et=i.RGBA32UI),H===i.BYTE&&(et=i.RGBA8I),H===i.SHORT&&(et=i.RGBA16I),H===i.INT&&(et=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_SHORT&&_t&&(et=_t.RGB16_EXT),H===i.SHORT&&_t&&(et=_t.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),b===i.RGBA){let nt=pt?No:xe.getTransfer(rt);H===i.FLOAT&&(et=i.RGBA32F),H===i.HALF_FLOAT&&(et=i.RGBA16F),H===i.UNSIGNED_BYTE&&(et=nt===Le?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&_t&&(et=_t.RGBA16_EXT),H===i.SHORT&&_t&&(et=_t.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(R,b){let H;return R?b===null||b===Pi||b===or?H=i.DEPTH24_STENCIL8:b===Ii?H=i.DEPTH32F_STENCIL8:b===Qr&&(H=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pi||b===or?H=i.DEPTH_COMPONENT24:b===Ii?H=i.DEPTH_COMPONENT32F:b===Qr&&(H=i.DEPTH_COMPONENT16),H}function T(R,b){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==Kn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function U(R){let b=new WeakRef(R);n.get(R).__ref=b,g.add(b),_.register(R,b,b)}function L(R){let b=n.get(R).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function C(R){V(R.target)}function k(R){D(R.target)}function V(R){R.removeEventListener("dispose",C),L(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",k),L(R),Q(R)}function F(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):V(b))}g.clear(),u.clear()}function Y(R){let b=n.get(R);if(b.__webglInit===void 0)return;let H=R.source,at=f.get(H);if(at){let rt=at[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&W(R),Object.keys(at).length===0&&f.delete(H)}n.remove(R)}function W(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let H=R.source,at=f.get(H);delete at[b.__cacheKey],o.memory.textures--}function Q(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&V(H),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let pt=0;pt<b.__webglFramebuffer[rt].length;pt++)i.deleteFramebuffer(b.__webglFramebuffer[rt][pt]);else i.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let at=R.textures;for(let rt=0,pt=at.length;rt<pt;rt++){let _t=n.get(at[rt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(at[rt])}n.remove(R)}let X=0;function $(){X=0}function Z(){return X}function ft(R){X=R}function Ft(){let R=X;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function J(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ut(R,b){let H=n.get(R);if(R.isVideoTexture&&Qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let at=R.image;if(at===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(H,R,b);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function At(R,b){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Be(H,R,b);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Bt(R,b){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Be(H,R,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function gt(R,b){let H=n.get(R);if(R.version>0&&H.__version!==R.version){rn(H,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let qt={[ml]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},Ee={[Pn]:i.NEAREST,[qd]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[$l]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},ht={[Jd]:i.NEVER,[A0]:i.ALWAYS,[Kd]:i.LESS,[w0]:i.LEQUAL,[jd]:i.EQUAL,[T0]:i.GEQUAL,[Qd]:i.GREATER,[tf]:i.NOTEQUAL};function Yt(R,b){if(b.type===Ii&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Kn||b.magFilter===$l||b.magFilter===la||b.magFilter===ms||b.minFilter===Kn||b.minFilter===$l||b.minFilter===la||b.minFilter===ms)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,qt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ee[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ee[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pn||b.minFilter!==la&&b.minFilter!==ms||b.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ae(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",C),U(b));let at=b.source,rt=f.get(at);rt===void 0&&(rt={},f.set(at,rt));let pt=J(b);if(pt!==R.__cacheKey){rt[pt]===void 0&&(rt[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),rt[pt].usedTimes++;let _t=rt[R.__cacheKey];_t!==void 0&&(rt[R.__cacheKey].usedTimes--,_t.usedTimes===0&&W(b)),R.__cacheKey=pt,R.__webglTexture=rt[pt].texture}return H}function ie(R,b,H){return Math.floor(Math.floor(R/H)/b)}function Re(R,b,H,at){let pt=R.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,at,b.data);else{pt.sort((N,it)=>N.start-it.start);let _t=0;for(let N=1;N<pt.length;N++){let it=pt[_t],tt=pt[N],vt=it.start+it.count,dt=ie(tt.start,b.width,4),xt=ie(it.start,b.width,4);tt.start<=vt+1&&dt===xt&&ie(tt.start+tt.count-1,b.width,4)===dt?it.count=Math.max(it.count,tt.start+tt.count-it.start):(++_t,pt[_t]=tt)}pt.length=_t+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let N=0,it=pt.length;N<it;N++){let tt=pt[N],vt=Math.floor(tt.start/4),dt=Math.ceil(tt.count/4),xt=vt%b.width,Gt=Math.floor(vt/b.width),ae=dt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,xt,Gt,ae,ct,H,at,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function Be(R,b,H){let at=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=i.TEXTURE_3D);let rt=Ae(R,b),pt=b.source;e.bindTexture(at,R.__webglTexture,i.TEXTURE0+H);let _t=n.get(pt);if(pt.version!==_t.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ct=xe.getPrimaries(xe.workingColorSpace),Xt=b.colorSpace===_s?null:xe.getPrimaries(b.colorSpace),Tt=b.colorSpace===_s||ct===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let nt=y(b.image,!1,s.maxTextureSize);nt=$t(b,nt);let yt=r.convert(b.format,b.colorSpace),N=r.convert(b.type),it=E(b.internalFormat,yt,N,b.normalized,b.colorSpace,b.isVideoTexture);Yt(at,b);let tt,vt=b.mipmaps,dt=b.isVideoTexture!==!0,xt=_t.__version===void 0||rt===!0,Gt=pt.dataReady,ae=T(b,nt);if(b.isDepthTexture)it=x(b.format===gs,b.type),xt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,yt,N,null));else if(b.isDataTexture)if(vt.length>0){dt&&xt&&e.texStorage2D(i.TEXTURE_2D,ae,it,vt[0].width,vt[0].height);for(let ct=0,Xt=vt.length;ct<Xt;ct++)tt=vt[ct],dt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,tt.width,tt.height,yt,N,tt.data):e.texImage2D(i.TEXTURE_2D,ct,it,tt.width,tt.height,0,yt,N,tt.data);b.generateMipmaps=!1}else dt?(xt&&e.texStorage2D(i.TEXTURE_2D,ae,it,nt.width,nt.height),Gt&&Re(b,nt,yt,N)):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,yt,N,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){dt&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,it,vt[0].width,vt[0].height,nt.depth);for(let ct=0,Xt=vt.length;ct<Xt;ct++)if(tt=vt[ct],b.format!==Di)if(yt!==null)if(dt){if(Gt)if(b.layerUpdates.size>0){let Tt=B0(tt.width,tt.height,b.format,b.type);for(let Pt of b.layerUpdates){let Ce=tt.data.subarray(Pt*Tt/tt.data.BYTES_PER_ELEMENT,(Pt+1)*Tt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Pt,tt.width,tt.height,1,yt,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,yt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,it,tt.width,tt.height,nt.depth,0,tt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,yt,N,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,it,tt.width,tt.height,nt.depth,0,yt,N,tt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{dt&&xt&&e.texStorage2D(i.TEXTURE_2D,ae,it,vt[0].width,vt[0].height);for(let ct=0,Xt=vt.length;ct<Xt;ct++)tt=vt[ct],b.format!==Di?yt!==null?dt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,tt.width,tt.height,yt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,it,tt.width,tt.height,0,tt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,tt.width,tt.height,yt,N,tt.data):e.texImage2D(i.TEXTURE_2D,ct,it,tt.width,tt.height,0,yt,N,tt.data)}else if(b.isDataArrayTexture)if(dt){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,it,nt.width,nt.height,nt.depth),Gt)if(b.layerUpdates.size>0){let ct=B0(nt.width,nt.height,b.format,b.type);for(let Xt of b.layerUpdates){let Tt=nt.data.subarray(Xt*ct/nt.data.BYTES_PER_ELEMENT,(Xt+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,nt.width,nt.height,1,yt,N,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,N,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,yt,N,nt.data);else if(b.isData3DTexture)dt?(xt&&e.texStorage3D(i.TEXTURE_3D,ae,it,nt.width,nt.height,nt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,N,nt.data)):e.texImage3D(i.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,yt,N,nt.data);else if(b.isFramebufferTexture){if(xt)if(dt)e.texStorage2D(i.TEXTURE_2D,ae,it,nt.width,nt.height);else{let ct=nt.width,Xt=nt.height;for(let Tt=0;Tt<ae;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,it,ct,Xt,0,yt,N,null),ct>>=1,Xt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),nt.parentNode!==ct){ct.appendChild(nt),u.add(b),ct.onpaint=Xt=>{let Tt=Xt.changedElements;for(let Pt of u)Tt.includes(Pt.image)&&(Pt.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Tt=i.RGBA,Pt=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Tt,Pt,Ce,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(dt&&xt){let ct=Zt(vt[0]);e.texStorage2D(i.TEXTURE_2D,ae,it,ct.width,ct.height)}for(let ct=0,Xt=vt.length;ct<Xt;ct++)tt=vt[ct],dt?Gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,yt,N,tt):e.texImage2D(i.TEXTURE_2D,ct,it,yt,N,tt);b.generateMipmaps=!1}else if(dt){if(xt){let ct=Zt(nt);e.texStorage2D(i.TEXTURE_2D,ae,it,ct.width,ct.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,N,nt)}else e.texImage2D(i.TEXTURE_2D,0,it,yt,N,nt);M(b)&&b.mipmapsAutoUpdate===!0&&S(at),_t.__version=pt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function rn(R,b,H){if(b.image.length!==6)return;let at=Ae(R,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let pt=n.get(rt);if(rt.version!==pt.__version||at===!0){e.activeTexture(i.TEXTURE0+H);let _t=xe.getPrimaries(xe.workingColorSpace),et=b.colorSpace===_s?null:xe.getPrimaries(b.colorSpace),nt=b.colorSpace===_s||_t===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let yt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,it=[];for(let Pt=0;Pt<6;Pt++)!yt&&!N?it[Pt]=y(b.image[Pt],!0,s.maxCubemapSize):it[Pt]=N?b.image[Pt].image:b.image[Pt],it[Pt]=$t(b,it[Pt]);let tt=it[0],vt=r.convert(b.format,b.colorSpace),dt=r.convert(b.type),xt=E(b.internalFormat,vt,dt,b.normalized,b.colorSpace),Gt=b.isVideoTexture!==!0,ae=pt.__version===void 0||at===!0,ct=rt.dataReady,Xt=T(b,tt);Yt(i.TEXTURE_CUBE_MAP,b);let Tt;if(b.isDepthTexture){if(xt=x(b.format===gs,b.type),ae)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,tt.width,tt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,tt.width,tt.height,0,vt,dt,null)}else if(yt){Gt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,xt,tt.width,tt.height);for(let Pt=0;Pt<6;Pt++){Tt=it[Pt].mipmaps;for(let Ce=0;Ce<Tt.length;Ce++){let an=Tt[Ce];b.format!==Di?vt!==null?Gt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ce,0,0,an.width,an.height,vt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ce,xt,an.width,an.height,0,an.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ce,0,0,an.width,an.height,vt,dt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ce,xt,an.width,an.height,0,vt,dt,an.data)}}}else{if(Tt=b.mipmaps,Gt&&ae){Tt.length>0&&Xt++;let Pt=Zt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,xt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(N){Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,it[Pt].width,it[Pt].height,vt,dt,it[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,it[Pt].width,it[Pt].height,0,vt,dt,it[Pt].data);for(let Ce=0;Ce<Tt.length;Ce++){let Bi=Tt[Ce].image[Pt].image;Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ce+1,0,0,Bi.width,Bi.height,vt,dt,Bi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ce+1,xt,Bi.width,Bi.height,0,vt,dt,Bi.data)}}else{Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,vt,dt,it[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,vt,dt,it[Pt]);for(let Ce=0;Ce<Tt.length;Ce++){let an=Tt[Ce];Gt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ce+1,0,0,vt,dt,an.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ce+1,xt,vt,dt,an.image[Pt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),pt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function we(R,b,H,at,rt,pt){let _t=r.convert(H.format,H.colorSpace),et=r.convert(H.type),nt=E(H.internalFormat,_t,et,H.normalized,H.colorSpace),yt=n.get(b),N=n.get(H);if(N.__renderTarget=b,!yt.__hasExternalTextures){let it=Math.max(1,b.width>>pt),tt=Math.max(1,b.height>>pt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,pt,nt,it,tt,b.depth,0,_t,et,null):e.texImage2D(rt,pt,nt,it,tt,0,_t,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,rt,N.__webglTexture,0,Ne(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,rt,N.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fi(R,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let at=b.depthTexture,rt=at&&at.isDepthTexture?at.type:null,pt=x(b.stencilBuffer,rt),_t=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(b),pt,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(b),pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,R)}else{let at=b.textures;for(let rt=0;rt<at.length;rt++){let pt=at[rt],_t=r.convert(pt.format,pt.colorSpace),et=r.convert(pt.type),nt=E(pt.internalFormat,_t,et,pt.normalized,pt.colorSpace);wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(b),nt,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(b),nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,nt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(R,b,H){let at=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(b.depthTexture);rt.__renderTarget=b;let pt=at?b.depthTexture.image[0]:b.depthTexture.image;(!rt.__webglTexture||pt.width!==b.width||pt.height!==b.height)&&(pt.width=b.width,pt.height=b.height,b.depthTexture.needsUpdate=!0),at?gt(b.depthTexture,0):ut(b.depthTexture,0);let _t=rt.__webglTexture,et=Ne(b),nt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,yt=b.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ls)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,nt,_t,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,yt,nt,_t,0);else if(b.depthTexture.format===gs)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,nt,_t,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,yt,nt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(R){let b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),at){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",rt)};at.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=at}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let at=0;at<6;at++)ve(b.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?ve(b.__webglFramebuffer[0],R,0):ve(b.__webglFramebuffer,R,0);else if(H){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=i.createRenderbuffer(),fi(b.__webglDepthbuffer[at],R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),fi(b.__webglDepthbuffer,R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(R,b,H){let at=n.get(R);b!==void 0&&we(at.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&on(R)}function me(R){let b=R.texture,H=n.get(R),at=n.get(b);R.addEventListener("dispose",k),U(R);let rt=R.textures,pt=R.isWebGLCubeRenderTarget===!0,_t=rt.length>1;if(_t||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=b.version,o.memory.textures++),pt){H.__webglFramebuffer=[];for(let et=0;et<6;et++)if(b.mipmaps.length>0){H.__webglFramebuffer[et]=[];for(let nt=0;nt<b.mipmaps.length;nt++)H.__webglFramebuffer[et][nt]=i.createFramebuffer()}else H.__webglFramebuffer[et]=i.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let et=0;et<b.mipmaps.length;et++)H.__webglFramebuffer[et]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(_t)for(let et=0,nt=rt.length;et<nt;et++){let yt=n.get(rt[et]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&wt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){let nt=rt[et];H.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[et]);let yt=r.convert(nt.format,nt.colorSpace),N=r.convert(nt.type),it=E(nt.internalFormat,yt,N,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),tt=Ne(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,it,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,H.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),fi(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,b);for(let et=0;et<6;et++)if(b.mipmaps.length>0)for(let nt=0;nt<b.mipmaps.length;nt++)we(H.__webglFramebuffer[et][nt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else we(H.__webglFramebuffer[et],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let et=0,nt=rt.length;et<nt;et++){let yt=rt[et],N=n.get(yt),it=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,N.__webglTexture),Yt(it,yt),we(H.__webglFramebuffer,R,yt,i.COLOR_ATTACHMENT0+et,it,0),M(yt)&&S(it)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,at.__webglTexture),Yt(et,b),b.mipmaps.length>0)for(let nt=0;nt<b.mipmaps.length;nt++)we(H.__webglFramebuffer[nt],R,b,i.COLOR_ATTACHMENT0,et,nt);else we(H.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,et,0);M(b)?S(et):b.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&on(R)}function B(R){let b=R.textures;for(let H=0,at=b.length;H<at;H++){let rt=b[H];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let pt=v(R),_t=n.get(rt).__webglTexture;e.bindTexture(pt,_t),S(pt),e.unbindTexture()}}}let je=[];function ue(R){if(R.samples>0){if(wt(R)===!1){let b=R.textures,H=R.width,at=R.height,rt=i.COLOR_BUFFER_BIT,pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(R),et=b.length>1;if(et)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[yt]);let N=n.get(b[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,H,at,0,0,H,at,rt,i.NEAREST),c===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+yt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&je.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[yt]);let N=n.get(b[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ne(R){return Math.min(s.maxSamples,R.samples)}function wt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qe(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function $t(R,b){let H=R.colorSpace,at=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Do&&H!==_s&&(xe.getTransfer(H)===Le?(at!==Di||rt!==ii)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",H)),b}function Zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ft,this.resetTextureUnits=$,this.getTextureUnits=Z,this.setTextureUnits=ft,this.setTexture2D=ut,this.setTexture2DArray=At,this.setTexture3D=Bt,this.setTextureCube=gt,this.rebindTextures=He,this.setupRenderTarget=me,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=we,this.useMultisampledRTT=wt,this.dispose=F}function $y(i,t){function e(n,s=_s){let r,o=xe.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===v0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===M0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===x0)return i.BYTE;if(n===y0)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Ii)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===S0)return i.ALPHA;if(n===b0)return i.RGB;if(n===Di)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===E0)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===ks)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===fa||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc||n===Mc||n===Sc||n===bc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===pa||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`,Y0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ei({vertexShader:Zy,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$0=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Y0,p={},y=e.getContextAttributes(),M=null,S=null,v=[],E=[],x=new Mt,T=null,U=null,L=new yn;L.viewport=new Ge;let C=new yn;C.viewport=new Ge;let k=[L,C],V=new Xl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ut=v[J];return ut===void 0&&(ut=new Vr,v[J]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(J){let ut=v[J];return ut===void 0&&(ut=new Vr,v[J]=ut),ut.getGripSpace()},this.getHand=function(J){let ut=v[J];return ut===void 0&&(ut=new Vr,v[J]=ut),ut.getHandSpace()};function Y(J){let ut=E.indexOf(J.inputSource);if(ut===-1)return;let At=v[ut];At!==void 0&&(At.update(J.inputSource,J.frame,l||o),At.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<v.length;J++){let ut=E[J];ut!==null&&(E[J]=null,v[J].disconnect(ut))}D=null,F=null,m.reset();for(let J in p)delete p[J];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,S=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),U!==null){let J=U.camera;J.fov=U.fov,J.zoom=U.zoom,J.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Bt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?gs:ls,Bt=y.stencil?or:Pi);let qt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new li(d.textureWidth,d.textureHeight,{format:Di,type:ii,depthTexture:new ds(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new li(f.framebufferWidth,f.framebufferHeight,{format:Di,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let ut=0;ut<J.removed.length;ut++){let At=J.removed[ut],Bt=E.indexOf(At);Bt>=0&&(E[Bt]=null,v[Bt].disconnect(At))}for(let ut=0;ut<J.added.length;ut++){let At=J.added[ut],Bt=E.indexOf(At);if(Bt===-1){for(let qt=0;qt<v.length;qt++)if(qt>=E.length){E.push(At),Bt=qt;break}else if(E[qt]===null){E[qt]=At,Bt=qt;break}if(Bt===-1)break}let gt=v[Bt];gt&&gt.connect(At)}}function X(J,ut){ut===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ut.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ut=J.near,At=J.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(At=m.depthFar)),V.near=C.near=L.near=ut,V.far=C.far=L.far=At,(D!==V.near||F!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,F=V.far),V.layers.mask=J.layers.mask|6,L.layers.mask=V.layers.mask&-5,C.layers.mask=V.layers.mask&-3;let Bt=J.parent,gt=V.cameras;X(V,Bt);for(let qt=0;qt<gt.length;qt++)X(gt[qt],Bt);V.projectionMatrix.copy(L.projectionMatrix),V.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&J.isPerspectiveCamera&&(U={camera:J,fov:J.fov,zoom:J.zoom}),$(J,V,Bt)};function $(J,ut,At){At===null?J.matrix.copy(ut.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(ut.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ut.projectionMatrix),J.projectionMatrixInverse.copy(ut.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=kr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(J){return p[J]};let Z=null;function ft(J,ut){if(h=ut.getViewerPose(l||o),g=ut,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Bt=!1;At.length!==V.cameras.length&&(V.cameras.length=0,Bt=!0);for(let ht=0;ht<At.length;ht++){let Yt=At[ht],Ae=null;if(f!==null)Ae=f.getViewport(Yt);else{let Re=u.getViewSubImage(d,Yt);Ae=Re.viewport,ht===0&&(t.setRenderTargetTextures(S,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(S))}let ie=k[ht];ie===void 0&&(ie=new yn,ie.layers.enable(ht),ie.viewport=new Ge,k[ht]=ie),ie.matrix.fromArray(Yt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Yt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ht===0&&(V.matrix.copy(ie.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Bt===!0&&V.cameras.push(ie)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ht=u.getDepthInformation(At[0]);ht&&ht.isValid&&ht.texture&&m.init(ht,s.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let ht=0;ht<At.length;ht++){let Yt=At[ht].camera;if(Yt){let Ae=p[Yt];Ae||(Ae=new Vo,p[Yt]=Ae);let ie=u.getCameraImage(Yt);Ae.sourceTexture=ie}}}}for(let At=0;At<v.length;At++){let Bt=E[At],gt=v[At];Bt!==null&&gt!==void 0&&gt.update(Bt,ut,l||o)}Z&&Z(J,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let Ft=new Nf;Ft.setAnimationLoop(ft),this.setAnimationLoop=function(J){Z=J},this.dispose=function(){}}},Ky=new be,Wf=new re;Wf.set(-1,0,0,0,1,0,0,0,1);function jy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,U0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,S=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qy(i,t,e,n){let s={},r={};function o(y,M){let S=M.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,M){let S=s[y.id];S===void 0&&(g(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",m));let v=M.program;n.updateUBOMapping(y,v);let E=t.render.frame;r[y.id]!==E&&(l(y),r[y.id]=E)}function c(y){let M=i.createBuffer(),S=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,v),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(y){let M=s[y.id],S=y.uniforms,v=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,x=S.length;E<x;E++){let T=S[E];if(Array.isArray(T))for(let U=0,L=T.length;U<L;U++)h(T[U],E,U,v);else h(T,E,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,S,v){if(d(y,M,S,v)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let T=0;for(let U=0;U<x.length;U++){let L=x[U],C=_(L,!0);u(L,y.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function u(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function d(y,M,S,v){let E=y.value,x=M+"_"+S;if(Array.isArray(E)){v[x]===void 0&&(v[x]=[]);let T=v[x],U=!1;for(let L=0;L<E.length;L++)f(E[L],T,L)===!0&&(U=!0);return U}return f(E,v,x)}function f(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let v=M[S];if(typeof y=="number"||typeof y=="boolean"){if(v!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(v.equals(y)===!1)return v.copy(y),!0}}return!1}function g(y){let M=y.uniforms,S=0,v=16;for(let x=0,T=M.length;x<T;x++){let U=Array.isArray(M[x])?M[x]:[M[x]];for(let L=0,C=U.length;L<C;L++){let k=U[L],V=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(M[x])||Array.isArray(k.value),F=S;for(let W=0,Q=V.length;W<Q;W++){let X=V[W],$=_(X,D),Z=S%v,ft=Z%$.boundary,Ft=Z+ft;S+=ft,Ft!==0&&v-Ft<$.storage&&(S+=v-Ft),W===0&&(F=S),S+=$.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((S-F)/Float32Array.BYTES_PER_ELEMENT),k.__offset=F}}let E=S%v;return E>0&&(S+=v-E),y.__size=S,y.__cache={},this}function _(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function ev(){return Yi===null&&(Yi=new Ds(tv,16,16,ks,Li),Yi.name="DFG_LUT",Yi.minFilter=Kn,Yi.magFilter=Kn,Yi.wrapS=Gi,Yi.wrapT=Gi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var eo=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,m=new Set([tc,Ql,jl]),p=new Set([ii,Pi,Qr,or,Jl,Kl]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},v=null,E=null,x=[],T=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,C=!1,k=null,V=null,D=null,F=null;this._outputColorSpace=ln;let Y=0,W=0,Q=null,X=-1,$=null,Z=new Ge,ft=new Ge,Ft=null,J=new le(0),ut=0,At=e.width,Bt=e.height,gt=1,qt=null,Ee=null,ht=new Ge(0,0,At,Bt),Yt=new Ge(0,0,At,Bt),Ae=!1,ie=new Ns,Re=new Sl,Be=!1,rn=!1,we=new be,fi=new P,ve=new Ge,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function me(){return Q===null?gt:1}let B=n;function je(w,O){return e.getContext(w,O)}let ue,Ne,wt,Qe,$t,Zt,R,b,H,at,rt,pt,_t,et,nt,yt,N,it,tt,vt,dt,xt,Gt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),B===null){let O="webgl2";if(B=je(O,w),B===null)throw je(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(w){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),ne("WebGLRenderer: "+w.message),w}function ae(){ue=new dx(B),ue.init(),dt=new $y(B,ue),Ne=new ex(B,ue,t,dt),wt=new qy(B,ue),Ne.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),V=B.createFramebuffer(),D=B.createFramebuffer(),F=B.createFramebuffer(),Qe=new mx(B),$t=new Ly,Zt=new Yy(B,ue,wt,$t,Ne,dt,Qe),R=new ux(L),b=new _g(B),xt=new Q_(B,b),H=new fx(B,b,Qe,xt),at=new _x(B,H,b,xt,Qe),it=new gx(B,Ne,Zt),nt=new nx($t),rt=new Iy(L,R,ue,Ne,xt,nt),pt=new jy(L,$t),_t=new Ny,et=new zy(ue),N=new j_(L,R,wt,at,g,c),yt=new Xy(L,at,Ne),Gt=new Qy(B,Qe,Ne,wt),tt=new tx(B,ue,Qe),vt=new px(B,ue,Qe),Qe.programs=rt.programs,L.capabilities=Ne,L.extensions=ue,L.properties=$t,L.renderLists=_t,L.shadowMap=yt,L.state=wt,L.info=Qe}_!==ii&&(U=new yx(_,e.width,e.height,a,s,r));let ct=new $0(L,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=ue.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ue.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(w){w!==void 0&&(gt=w,this.setSize(At,Bt,!1))},this.getSize=function(w){return w.set(At,Bt)},this.setSize=function(w,O,K=!0){if(ct.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=w,Bt=O,e.width=Math.floor(w*gt),e.height=Math.floor(O*gt),K===!0&&(e.style.width=w+"px",e.style.height=O+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(At*gt,Bt*gt).floor()},this.setDrawingBufferSize=function(w,O,K){At=w,Bt=O,gt=K,e.width=Math.floor(w*K),e.height=Math.floor(O*K),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===ii){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,O,K,G){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,O,K,G),wt.viewport(Z.copy(ht).multiplyScalar(me()).round())},this.getScissor=function(w){return w.copy(Yt)},this.setScissor=function(w,O,K,G){w.isVector4?Yt.set(w.x,w.y,w.z,w.w):Yt.set(w,O,K,G),wt.scissor(ft.copy(Yt).multiplyScalar(me()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(w){wt.setScissorTest(Ae=w)},this.setOpaqueSort=function(w){qt=w},this.setTransparentSort=function(w){Ee=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,K=!0){let G=0;if(w){let q=!1;if(Q!==null){let St=Q.texture.format;q=m.has(St)}if(q){let St=Q.texture.type,Ot=p.has(St),mt=N.getClearColor(),Dt=N.getClearAlpha(),Vt=mt.r,Kt=mt.g,pe=mt.b;Ot?(y[0]=Vt,y[1]=Kt,y[2]=pe,y[3]=Dt,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=Vt,M[1]=Kt,M[2]=pe,M[3]=Dt,B.clearBufferiv(B.COLOR,0,M))}else G|=B.COLOR_BUFFER_BIT}O&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),N.dispose(),_t.dispose(),et.dispose(),Zt.dispose(),$t.dispose(),R.dispose(),at.dispose(),H.dispose(),xt.dispose(),Gt.dispose(),rt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",pi),ct.removeEventListener("sessionend",Ra),Ki.stop()};function Xt(w){w.preventDefault(),Uo("WebGLRenderer: Context Lost."),C=!0}function Tt(){Uo("WebGLRenderer: Context Restored."),C=!1;let w=Qe.autoReset,O=yt.enabled,K=yt.autoUpdate,G=yt.needsUpdate,q=yt.type;ae(),Qe.autoReset=w,yt.enabled=O,yt.autoUpdate=K,yt.needsUpdate=G,yt.type=q}function Pt(w){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ce(w){let O=w.target;O.removeEventListener("dispose",Ce),an(O)}function an(w){Bi(w),$t.remove(w)}function Bi(w){let O=$t.get(w).programs;O!==void 0&&(O.forEach(function(K){rt.releaseProgram(K)}),w.isShaderMaterial&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,K,G,q,St){O===null&&(O=on);let Ot=q.isMesh&&q.matrixWorld.determinantAffine()<0,mt=yo(w,O,K,G,q);wt.setMaterial(G,Ot);let Dt=K.index,Vt=1;if(G.wireframe===!0){if(Dt=H.getWireframeAttribute(K),Dt===void 0)return;Vt=2}let Kt=K.drawRange,pe=K.attributes.position,kt=Kt.start*Vt,fe=(Kt.start+Kt.count)*Vt;St!==null&&(kt=Math.max(kt,St.start*Vt),fe=Math.min(fe,(St.start+St.count)*Vt)),Dt!==null?(kt=Math.max(kt,0),fe=Math.min(fe,Dt.count)):pe!=null&&(kt=Math.max(kt,0),fe=Math.min(fe,pe.count));let Ze=fe-kt;if(Ze<0||Ze===1/0)return;xt.setup(q,G,mt,K,Dt);let Pe,Ie=tt;if(Dt!==null&&(Pe=b.get(Dt),Ie=vt,Ie.setIndex(Pe)),q.isMesh)G.wireframe===!0?(wt.setLineWidth(G.wireframeLinewidth*me()),Ie.setMode(B.LINES)):Ie.setMode(B.TRIANGLES);else if(q.isLine){let _n=G.linewidth;_n===void 0&&(_n=1),wt.setLineWidth(_n*me()),q.isLineSegments?Ie.setMode(B.LINES):q.isLineLoop?Ie.setMode(B.LINE_LOOP):Ie.setMode(B.LINE_STRIP)}else q.isPoints?Ie.setMode(B.POINTS):q.isSprite&&Ie.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let _n=q._multiDrawStarts,Rt=q._multiDrawCounts,We=q._multiDrawCount,ge=Dt?b.get(Dt).bytesPerElement:1,zi=$t.get(G).currentProgram.getUniforms();for(let Rn=0;Rn<We;Rn++)zi.setValue(B,"_gl_DrawID",Rn),Ie.render(_n[Rn]/ge,Rt[Rn])}else if(q.isInstancedMesh)Ie.renderInstances(kt,Ze,q.count);else if(K.isInstancedBufferGeometry){let _n=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Rt=Math.min(K.instanceCount,_n);Ie.renderInstances(kt,Ze,Rt)}else Ie.render(kt,Ze)};function mo(w,O,K,G){k!==null&&w.isNodeMaterial&&k.setObject(G,w),Be===!0&&nt.setState(w,K,!1),w.transparent===!0&&w.side===In&&w.forceSinglePass===!1?(w.side=Mn,w.needsUpdate=!0,Nn(w,O,G),w.side=xi,w.needsUpdate=!0,Nn(w,O,G),w.side=In):Nn(w,O,G)}this.compile=function(w,O,K=null){K===null&&(K=w),k!==null&&k.renderStart(w,O,K),E=et.get(K),E.init(O),T.push(E),K.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),w!==K&&w.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),rn=this.localClippingEnabled,Be=nt.init(this.clippingPlanes,rn),Be===!0&&nt.setGlobalState(this.clippingPlanes,O),k!==null&&yt.render(E.state.shadowsArray,K,O);let G=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Ot=0;Ot<St.length;Ot++){let mt=St[Ot];mo(mt,K,O,q),G.add(mt)}else mo(St,K,O,q),G.add(St)}),E=T.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(w,O,K=null){let G=this.compile(w,O,K);return new Promise(q=>{function St(){if(G.forEach(function(Ot){let Dt=$t.get(Ot).currentProgram;(Dt===void 0||Dt.isReady())&&G.delete(Ot)}),G.size===0){q(w);return}setTimeout(St,10)}ue.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Gs=null;function ki(w){Gs&&Gs(w)}function pi(){Ki.stop()}function Ra(){Ki.start()}let Ki=new Nf;Ki.setAnimationLoop(ki),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(w){Gs=w,ct.setAnimationLoop(w),w===null?Ki.stop():Ki.start()},ct.addEventListener("sessionstart",pi),ct.addEventListener("sessionend",Ra),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;k!==null&&k.renderStart(w,O);let K=ct.enabled===!0&&ct.isPresenting===!0,G=U!==null&&(Q===null||K)&&U.begin(L,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,O,Q),E=et.get(w,T.length),E.init(O),E.state.textureUnits=Zt.getTextureUnits(),T.push(E),we.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Re.setFromArrayCamera(O):ie.setFromProjectionMatrix(we,_i,O.reversedDepth),rn=this.localClippingEnabled,Be=nt.init(this.clippingPlanes,rn),v=_t.get(w,x.length),v.init(),x.push(v),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ot=L.xr.getDepthSensingMesh();Ot!==null&&go(Ot,O,-1/0,L.sortObjects)}go(w,O,0,L.sortObjects),v.finish(),k!==null&&k.updateLights(E.state.lightsArray),L.sortObjects===!0&&v.sort(qt,Ee),He=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,He&&N.addToRenderList(v,w),this.info.autoReset===!0&&this.info.reset(),Be===!0&&nt.beginShadows();let q=E.state.shadowsArray;if(yt.render(q,w,O),Be===!0&&nt.endShadows(),(G&&U.hasRenderPass())===!1){let Ot=v.opaque,mt=v.transmissive;if(E.setupLights(),O.isArrayCamera){let Dt=O.cameras;if(mt.length>0)for(let Vt=0,Kt=Dt.length;Vt<Kt;Vt++){let pe=Dt[Vt];mr(Ot,mt,w,pe)}He&&N.render(w);for(let Vt=0,Kt=Dt.length;Vt<Kt;Vt++){let pe=Dt[Vt];_o(v,w,pe,pe.viewport)}}else mt.length>0&&mr(Ot,mt,w,O),He&&N.render(w),_o(v,w,O)}Q!==null&&W===0&&(Zt.updateMultisampleRenderTarget(Q),Zt.updateRenderTargetMipmap(Q)),G&&U.end(L),w.isScene===!0&&w.onAfterRender(L,w,O),xt.resetDefaultState(),X=-1,$=null,T.pop(),T.length>0?(E=T[T.length-1],Zt.setTextureUnits(E.state.textureUnits),Be===!0&&nt.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?v=x[x.length-1]:v=null,k!==null&&k.renderEnd()};function go(w,O,K,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ot=O.isArrayCamera?Re:ie;if(!w.frustumCulled||w.intersectsFrustum(Ot)){G&&ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(we);let mt=at.update(w),Dt=w.material;Dt.visible&&v.push(w,mt,Dt,K,ve.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ot=O.isArrayCamera?Re:ie;if(!w.frustumCulled||w.intersectsFrustum(Ot)){let mt=at.update(w),Dt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ve.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),ve.copy(mt.boundingSphere.center)),ve.applyMatrix4(w.matrixWorld).applyMatrix4(we)),Array.isArray(Dt)){let Vt=mt.groups;for(let Kt=0,pe=Vt.length;Kt<pe;Kt++){let kt=Vt[Kt],fe=Dt[kt.materialIndex];fe&&fe.visible&&v.push(w,mt,fe,K,ve.z,kt,O)}}else Dt.visible&&v.push(w,mt,Dt,K,ve.z,null,O)}}}let St=w.children;for(let Ot=0,mt=St.length;Ot<mt;Ot++)go(St[Ot],O,K,G)}function _o(w,O,K,G){let{opaque:q,transmissive:St,transparent:Ot}=w;E.setupLightsView(K),Be===!0&&nt.setGlobalState(L.clippingPlanes,K),G&&wt.viewport(Z.copy(G)),q.length>0&&ji(q,O,K),St.length>0&&ji(St,O,K),Ot.length>0&&ji(Ot,O,K),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function mr(w,O,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let kt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new li(1,1,{generateMipmaps:!0,type:kt?Li:ii,minFilter:ms,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let St=E.state.transmissionRenderTarget[G.id],Ot=G.viewport||Z;St.setSize(Ot.z*L.transmissionResolutionScale,Ot.w*L.transmissionResolutionScale);let mt=L.getRenderTarget(),Dt=L.getActiveCubeFace(),Vt=L.getActiveMipmapLevel();L.setRenderTarget(St),L.getClearColor(J),ut=L.getClearAlpha(),ut<1&&L.setClearColor(16777215,.5),L.clear(),He&&N.render(K);let Kt=L.toneMapping;L.toneMapping=qi;let pe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),Be===!0&&nt.setGlobalState(L.clippingPlanes,G),ji(w,K,G),Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St),ue.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let fe=0,Ze=O.length;fe<Ze;fe++){let Pe=O[fe],{object:Ie,geometry:_n,material:Rt,group:We}=Pe;if(Rt.side===In&&Ie.layers.test(G.layers)){let ge=Rt.side;Rt.side=Mn,Rt.needsUpdate=!0,xo(Ie,K,G,_n,Rt,We),Rt.side=ge,Rt.needsUpdate=!0,kt=!0}}kt===!0&&(Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St))}L.setRenderTarget(mt,Dt,Vt),L.setClearColor(J,ut),pe!==void 0&&(G.viewport=pe),L.toneMapping=Kt}function ji(w,O,K){let G=O.isScene===!0?O.overrideMaterial:null;for(let q=0,St=w.length;q<St;q++){let Ot=w[q],{object:mt,geometry:Dt,group:Vt}=Ot,Kt=Ot.material;Kt.allowOverride===!0&&G!==null&&(Kt=G),mt.layers.test(K.layers)&&xo(mt,O,K,Dt,Kt,Vt)}}function xo(w,O,K,G,q,St){k!==null&&q.isNodeMaterial&&k.setObject(w,q),w.onBeforeRender(L,O,K,G,q,St),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(L,O,K,G,w,St),q.transparent===!0&&q.side===In&&q.forceSinglePass===!1?(q.side=Mn,q.needsUpdate=!0,L.renderBufferDirect(K,O,G,q,w,St),q.side=xi,q.needsUpdate=!0,L.renderBufferDirect(K,O,G,q,w,St),q.side=In):L.renderBufferDirect(K,O,G,q,w,St),w.onAfterRender(L,O,K,G,q,St)}function Ws(w){let O=0;for(let K of w)K.texture!==null&&O++;return O}function Nn(w,O,K){O.isScene!==!0&&(O=on);let G=$t.get(w),q=E.state.lights,St=E.state.shadowsArray,Ot=q.state.version,mt=rt.getParameters(w,q.state,St,O,K,E.state.lightProbeGridArray),Dt=rt.getProgramCacheKey(mt),Vt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Kt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,Kt),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",Ce),Vt=new Map,G.programs=Vt,G.programVariants=new Map);let pe=Vt.get(Dt);if(pe!==void 0){if(G.currentProgram===pe&&G.lightsStateVersion===Ot)return ws(w,mt),pe}else mt.uniforms=rt.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,K,mt),w.onBeforeCompile(mt,L),pe=rt.acquireProgram(mt,Dt),Vt.set(Dt,pe),G.uniforms=mt.uniforms;let kt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=nt.uniform),ws(w,mt),G.needsLights=vo(w),G.lightsStateVersion=Ot,G.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.lightProbe.value=q.state.probe,kt.sunLights.value=q.state.sun,kt.sunLightShadows.value=q.state.sunShadow,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.sunShadowMatrix.value=q.state.sunShadowMatrix,kt.sunShadowCascade.value=q.state.sunShadowCascade,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=Ws(E.state.lightProbeGridArray),G.currentProgram=pe,G.uniformsList=null,pe}function _h(w,O,K,G,q){let St=$t.get(w),Ot=St.currentProgram.id+","+G+","+q,mt=St.programVariants.get(Ot);return mt===void 0?(mt=Nn(w,O,K),St.programVariants.set(Ot,mt)):(St.currentProgram=mt,St.uniformsList=null,St.outputColorSpace=G,St.toneMapping=q),mt}function Qi(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=to.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function ws(w,O){let K=$t.get(w);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function yo(w,O,K,G,q){O.isScene!==!0&&(O=on),Zt.resetTextureUnits();let St=O.fog,Ot=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,mt=Q===null?L.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:xe.workingColorSpace,Dt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Vt=R.get(G.envMap||Ot,Dt),Kt=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pe=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),kt=!!K.morphAttributes.position,fe=!!K.morphAttributes.normal,Ze=!!K.morphAttributes.color,Pe=qi;G.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pe=L.toneMapping);let Ie=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,_n=Ie!==void 0?Ie.length:0,Rt=$t.get(G),We=E.state.lights;if(Be===!0&&(rn===!0||w!==$)){let Xe=w===$&&G.id===X;nt.setState(G,w,Xe)}let ge=!1,zi=!1;G.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==We.state.version||q.isBatchedMesh&&Rt.batching===!1||!q.isBatchedMesh&&Rt.batching===!0||q.isBatchedMesh&&Rt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Rt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Rt.instancing===!1||!q.isInstancedMesh&&Rt.instancing===!0||q.isSkinnedMesh&&Rt.skinning===!1||!q.isSkinnedMesh&&Rt.skinning===!0||q.isInstancedMesh&&Rt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Rt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Rt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Rt.instancingMorph===!1&&q.morphTexture!==null||Rt.envMap!==Vt||G.fog===!0&&Rt.fog!==St||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==nt.numPlanes||Rt.numIntersection!==nt.numIntersection)||Rt.vertexAlphas!==Kt||Rt.vertexTangents!==pe||Rt.morphTargets!==kt||Rt.morphNormals!==fe||Rt.morphColors!==Ze||Rt.morphTargetsCount!==_n||Rt.numLightProbeGrids!==Ws(E.state.lightProbeGridArray)?ge=!0:(Rt.outputColorSpace!==mt||Rt.toneMapping!==Pe)&&(zi=!0):(ge=!0,Rt.__version=G.version);let Rn=Rt.currentProgram;(ge===!0||zi===!0)&&(Rn=zi===!0?_h(G,O,q,mt,Pe):Nn(G,O,q),k&&G.isNodeMaterial&&k.onUpdateProgram(G,Rn,Rt));let gr=!1,Hi=!1,ts=!1,Me=Rn.getUniforms(),xn=Rt.uniforms;if(wt.useProgram(Rn.program)&&(gr=!0,Hi=!0,ts=!0),G.id!==X&&(X=G.id,Hi=!0),gr||$!==w){wt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Me.setValue(B,"projectionMatrix",w.projectionMatrix),Me.setValue(B,"viewMatrix",w.matrixWorldInverse);let un=Me.map.cameraPosition;un!==void 0&&un.setValue(B,fi.setFromMatrixPosition(w.matrixWorld)),Ne.logarithmicDepthBuffer&&Me.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Me.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,Hi=!0,ts=!0)}if(Rt.needsLights&&(We.state.sunShadowMap.length>0&&Me.setValue(B,"sunShadowMap",We.state.sunShadowMap,Zt),We.state.directionalShadowMap.length>0&&Me.setValue(B,"directionalShadowMap",We.state.directionalShadowMap,Zt),We.state.spotShadowMap.length>0&&Me.setValue(B,"spotShadowMap",We.state.spotShadowMap,Zt),We.state.pointShadowMap.length>0&&Me.setValue(B,"pointShadowMap",We.state.pointShadowMap,Zt)),q.isSkinnedMesh){Me.setOptional(B,q,"bindMatrix"),Me.setOptional(B,q,"bindMatrixInverse");let Xe=q.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Me.setValue(B,"boneTexture",Xe.boneTexture,Zt))}q.isBatchedMesh&&(Me.setOptional(B,q,"batchingTexture"),Me.setValue(B,"batchingTexture",q._matricesTexture,Zt),Me.setOptional(B,q,"batchingIdTexture"),Me.setValue(B,"batchingIdTexture",q._indirectTexture,Zt),Me.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Me.setValue(B,"batchingColorTexture",q._colorsTexture,Zt));let Qn=K.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&it.update(q,K,Rn),(Hi||Rt.receiveShadow!==q.receiveShadow)&&(Rt.receiveShadow=q.receiveShadow,Me.setValue(B,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(xn.envMapIntensity.value=O.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=ev()),Hi){if(Me.setValue(B,"toneMappingExposure",L.toneMappingExposure),Rt.needsLights&&xh(xn,ts),St&&G.fog===!0&&pt.refreshFogUniforms(xn,St),pt.refreshMaterialUniforms(xn,G,gt,Bt,E.state.transmissionRenderTarget[w.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Xe=S,un=0;for(let wi of E.state.lightProbeGridArray)wi.texture!==null&&(Xe.textures[un]=wi.texture,Xe.min[un]=wi.boundingBox.min,Xe.max[un]=wi.boundingBox.max,Xe.resolution[un]=wi.resolution,un++);for(let wi in Xe)Xe[wi].length=un;xn.probesSH.value=Xe.textures,xn.probesMin.value=Xe.min,xn.probesMax.value=Xe.max,xn.probesResolution.value=Xe.resolution}to.upload(B,Qi(Rt),xn,Zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(to.upload(B,Qi(Rt),xn,Zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Me.setValue(B,"center",q.center),Me.setValue(B,"modelViewMatrix",q.modelViewMatrix),Me.setValue(B,"normalMatrix",q.normalMatrix),Me.setValue(B,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let Xe=G.uniformsGroups;for(let un=0,wi=Xe.length;un<wi;un++){let dn=Xe[un];Gt.update(dn,Rn),Gt.bind(dn,Rn)}}return Rn}function xh(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function vo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,O,K){let G=$t.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),$t.get(w.texture).__webglTexture=O,$t.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let K=$t.get(w);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,K=0){Q=w,Y=O,W=K;let G=null,q=!1,St=!1;if(w){let mt=$t.get(w);if(mt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(B.FRAMEBUFFER,mt.__webglFramebuffer),Z.copy(w.viewport),ft.copy(w.scissor),Ft=w.scissorTest,wt.viewport(Z),wt.scissor(ft),wt.setScissorTest(Ft),X=-1;return}else if(mt.__webglFramebuffer===void 0)Zt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Zt.rebindTextures(w,$t.get(w.texture).__webglTexture,$t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Kt=w.depthTexture;if(mt.__boundDepthTexture!==Kt){if(Kt!==null&&$t.has(Kt)&&(w.width!==Kt.image.width||w.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(w)}}let Dt=w.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(St=!0);let Vt=$t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[O])?G=Vt[O][K]:G=Vt[O],q=!0):w.samples>0&&Zt.useMultisampledRTT(w)===!1?G=$t.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?G=Vt[K]:G=Vt,Z.copy(w.viewport),ft.copy(w.scissor),Ft=w.scissorTest}else Z.copy(ht).multiplyScalar(gt).floor(),ft.copy(Yt).multiplyScalar(gt).floor(),Ft=Ae;if(K!==0&&(G=V),wt.bindFramebuffer(B.FRAMEBUFFER,G)&&wt.drawBuffers(w,G),wt.viewport(Z),wt.scissor(ft),wt.setScissorTest(Ft),q){let mt=$t.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,mt.__webglTexture,K)}else if(St){let mt=O;for(let Dt=0;Dt<w.textures.length;Dt++){let Vt=$t.get(w.textures[Dt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Dt,Vt.__webglTexture,K,mt)}}else if(w!==null&&K!==0){let mt=$t.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,K)}X=-1};function Ca(w){let O=$t.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Ne.textureFormatReadable(w.format),O.__typeReadable=Ne.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,K,G,q,St,Ot,mt=0){if(!(w&&w.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){wt.bindFramebuffer(B.FRAMEBUFFER,Dt);try{let Vt=w.textures[mt],Kt=Vt.format,pe=Vt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let kt=Ca(Vt);if(kt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&K>=0&&K<=w.height-q&&B.readPixels(O,K,G,q,dt.convert(Kt),dt.convert(pe),St)}finally{let Vt=Q!==null?$t.get(Q).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(w,O,K,G,q,St,Ot,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(O>=0&&O<=w.width-G&&K>=0&&K<=w.height-q){wt.bindFramebuffer(B.FRAMEBUFFER,Dt);let Vt=w.textures[mt],Kt=Vt.format,pe=Vt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let kt=Ca(Vt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,fe),B.bufferData(B.PIXEL_PACK_BUFFER,St.byteLength,B.STREAM_READ),B.readPixels(O,K,G,q,dt.convert(Kt),dt.convert(pe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ze=Q!==null?$t.get(Q).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,Ze);let Pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await sf(B,Pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,fe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,St),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(fe),B.deleteSync(Pe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,K=0){let G=Math.pow(2,-K),q=Math.floor(w.image.width*G),St=Math.floor(w.image.height*G),Ot=O!==null?O.x:0,mt=O!==null?O.y:0;Zt.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Ot,mt,q,St),wt.unbindTexture()},this.copyTextureToTexture=function(w,O,K=null,G=null,q=0,St=0){let Ot,mt,Dt,Vt,Kt,pe,kt,fe,Ze,Pe=w.isCompressedTexture?w.mipmaps[St]:w.image;if(K!==null)Ot=K.max.x-K.min.x,mt=K.max.y-K.min.y,Dt=K.isBox3?K.max.z-K.min.z:1,Vt=K.min.x,Kt=K.min.y,pe=K.isBox3?K.min.z:0;else{let Me=Math.pow(2,-q);Ot=Math.floor(Pe.width*Me),mt=Math.floor(Pe.height*Me),w.isDataArrayTexture?Dt=Pe.depth:w.isData3DTexture?Dt=Math.floor(Pe.depth*Me):Dt=1,Vt=0,Kt=0,pe=0}G!==null?(kt=G.x,fe=G.y,Ze=G.z):(kt=0,fe=0,Ze=0);let Ie=dt.convert(O.format),_n=dt.convert(O.type),Rt;O.isData3DTexture?(Zt.setTexture3D(O,0),Rt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Zt.setTexture2DArray(O,0),Rt=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(O,0),Rt=B.TEXTURE_2D),wt.activeTexture(B.TEXTURE0),wt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),wt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),wt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let We=wt.getParameter(B.UNPACK_ROW_LENGTH),ge=wt.getParameter(B.UNPACK_IMAGE_HEIGHT),zi=wt.getParameter(B.UNPACK_SKIP_PIXELS),Rn=wt.getParameter(B.UNPACK_SKIP_ROWS),gr=wt.getParameter(B.UNPACK_SKIP_IMAGES);wt.pixelStorei(B.UNPACK_ROW_LENGTH,Pe.width),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pe.height),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,Vt),wt.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,pe);let Hi=w.isDataArrayTexture||w.isData3DTexture,ts=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Me=$t.get(w),xn=$t.get(O),Qn=$t.get(Me.__renderTarget),Xe=$t.get(xn.__renderTarget);wt.bindFramebuffer(B.READ_FRAMEBUFFER,Qn.__webglFramebuffer),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let un=0;un<Dt;un++)Hi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.get(w).__webglTexture,q,pe+un),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.get(O).__webglTexture,St,Ze+un)),B.blitFramebuffer(Vt,Kt,Vt+Ot,Kt+mt,kt,fe,kt+Ot,fe+mt,B.DEPTH_BUFFER_BIT,B.NEAREST);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||$t.has(w)){let Me=$t.get(w),xn=$t.get(O);wt.bindFramebuffer(B.READ_FRAMEBUFFER,D),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let Qn=0;Qn<Dt;Qn++)Hi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.__webglTexture,q,pe+Qn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,q),ts?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xn.__webglTexture,St,Ze+Qn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xn.__webglTexture,St),q!==0?B.blitFramebuffer(Vt,Kt,Vt+Ot,Kt+mt,kt,fe,kt+Ot,fe+mt,B.COLOR_BUFFER_BIT,B.NEAREST):ts?B.copyTexSubImage3D(Rt,St,kt,fe,Ze+Qn,Vt,Kt,Ot,mt):B.copyTexSubImage2D(Rt,St,kt,fe,Vt,Kt,Ot,mt);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ts?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Rt,St,kt,fe,Ze,Ot,mt,Dt,Ie,_n,Pe.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,St,kt,fe,Ze,Ot,mt,Dt,Ie,Pe.data):B.texSubImage3D(Rt,St,kt,fe,Ze,Ot,mt,Dt,Ie,_n,Pe):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,St,kt,fe,Ot,mt,Ie,_n,Pe.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,St,kt,fe,Pe.width,Pe.height,Ie,Pe.data):B.texSubImage2D(B.TEXTURE_2D,St,kt,fe,Ot,mt,Ie,_n,Pe);wt.pixelStorei(B.UNPACK_ROW_LENGTH,We),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ge),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,zi),wt.pixelStorei(B.UNPACK_SKIP_ROWS,Rn),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,gr),St===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Rt),wt.unbindTexture()},this.initRenderTarget=function(w){$t.get(w).__webglFramebuffer===void 0&&Zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Zt.setTextureCube(w,0):w.isData3DTexture?Zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Zt.setTexture2DArray(w,0):Zt.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){Y=0,W=0,Q=null,wt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Xf={type:"change"},J0={type:"start"},Yf={type:"end"},kc=new Ls,qf=new cn,nv=Math.cos(70*Ln.DEG2RAD),En=new P,si=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Z0=1e-6,zc=class extends oa{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fn.ROTATE,MIDDLE:Fn.DOLLY,RIGHT:Fn.PAN},this.touches={ONE:Xn.ROTATE,TWO:Xn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new $e,this._lastTargetPosition=new P,this._quat=new $e().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zr,this._sphericalDelta=new Zr,this._scale=1,this._panOffset=new P,this._rotateStart=new Mt,this._rotateEnd=new Mt,this._rotateDelta=new Mt,this._panStart=new Mt,this._panEnd=new Mt,this._panDelta=new Mt,this._dollyStart=new Mt,this._dollyEnd=new Mt,this._dollyDelta=new Mt,this._dollyDirection=new P,this._mouse=new Mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sv.bind(this),this._onPointerDown=iv.bind(this),this._onPointerUp=rv.bind(this),this._onContextMenu=dv.bind(this),this._onMouseWheel=lv.bind(this),this._onKeyDown=cv.bind(this),this._onTouchStart=hv.bind(this),this._onTouchMove=uv.bind(this),this._onMouseDown=ov.bind(this),this._onMouseMove=av.bind(this),this._interceptControlDown=fv.bind(this),this._interceptControlUp=pv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Te.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xf),this.update(),this.state=Te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;En.copy(e).sub(this.target),En.applyQuaternion(this._quat),this._spherical.setFromVector3(En),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=si:n>Math.PI&&(n-=si),s<-Math.PI?s+=si:s>Math.PI&&(s-=si),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(En.setFromSpherical(this._spherical),En.applyQuaternion(this._quatInverse),e.copy(this.target).add(En),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=En.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=En.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(kc.origin.copy(this.object.position),kc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kc.direction))<nv?this.object.lookAt(this.target):(qf.setFromNormalAndCoplanarPoint(this.object.up,this.target),kc.intersectPlane(qf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Z0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Z0||this._lastTargetPosition.distanceToSquared(this.target)>Z0?(this.dispatchEvent(Xf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?si/60*this.autoRotateSpeed*t:si/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){En.setFromMatrixColumn(e,0),En.multiplyScalar(-t),this._panOffset.add(En)}_panUp(t,e){this.screenSpacePanning===!0?En.setFromMatrixColumn(e,1):(En.setFromMatrixColumn(e,0),En.crossVectors(this.object.up,En)),En.multiplyScalar(t),this._panOffset.add(En)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;En.copy(s).sub(this.target);let r=En.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(si*this._rotateDelta.x/e.clientHeight),this._rotateUp(si*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(si*this._rotateDelta.x/e.clientHeight),this._rotateUp(si*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function iv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function rv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yf),this.state=Te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ov(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Te.DOLLY;break;case Fn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}break;case Fn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(J0)}function av(i){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function lv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(i.preventDefault(),this.dispatchEvent(J0),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yf))}function cv(i){this.enabled!==!1&&this._handleKeyDown(i)}function hv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xn.ROTATE:if(this.enableRotate===!1){this.state=Te.NONE;break}this._handleTouchStartRotate(i),this.state=Te.TOUCH_ROTATE;break;case Xn.PAN:if(this.enablePan===!1){this.state=Te.NONE;break}this._handleTouchStartPan(i),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case Xn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Te.TOUCH_DOLLY_PAN;break;case Xn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(J0)}function uv(i){switch(this._trackPointer(i),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Te.NONE}}function dv(i){this.enabled!==!1&&i.preventDefault()}function fv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var K0=new cn,Hc=new ni,io=new Mt,j0=new P,Vc=class extends zc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Fn.PAN,MIDDLE:Fn.DOLLY,RIGHT:Fn.ROTATE},this.touches={ONE:Xn.PAN,TWO:Xn.DOLLY_ROTATE},this._panWorldStart=new P}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;K0.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();io.x=(t.clientX-n.left)/n.width*2-1,io.y=-((t.clientY-n.top)/n.height)*2+1,Hc.setFromCamera(io,this.object),Hc.ray.intersectPlane(K0,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();io.x=(t.clientX-n.left)/n.width*2-1,io.y=-((t.clientY-n.top)/n.height)*2+1,Hc.setFromCamera(io,this.object),Hc.ray.intersectPlane(K0,j0)&&(j0.sub(this._panWorldStart),this._panOffset.copy(j0).negate(),this.update())}};function pn(i){let t=i*9301+49297;return()=>(t=(t*9301+49297)%233280,t/233280)}function lr(i,t="#232328"){let e=new Wn({color:t,side:In,transparent:!0,opacity:i,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});return e.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 grain; varying vec2 vGrain;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain = grain;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vGrain; float gh(vec2 p){ return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
float gt = gh(vGrain * 5.0); diffuseColor.a *= gt < 0.1 ? 0.75 : 0.9 + 0.1 * gt;`)},e}function ya(i,t,e,n,s,r=!0){let o=i.map(([a,c],l)=>({x:a,z:c,w:r?t*(.55+.45*Math.sin(Math.PI*Math.min(1,(l+.6)/(i.length-.4)))):t}));for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a],h=l.x-c.x,u=l.z-c.z,d=Math.hypot(h,u)||1,f=-u/d,g=h/d,_=[[c.x+f*c.w/2,c.z+g*c.w/2],[c.x-f*c.w/2,c.z-g*c.w/2],[l.x+f*l.w/2,l.z+g*l.w/2],[l.x-f*l.w/2,l.z-g*l.w/2]];for(let m of[0,1,2,2,1,3])n.push(_[m][0],e,_[m][1]),s.push(_[m][0]*2.6,_[m][1]*2.6)}}function cr(i,t,e,n){let s=[],r=[];ya(i,t,n,s,r);let o=new nn;o.setAttribute("position",new Oe(s,3)),o.setAttribute("grain",new Oe(r,2));let a=new De(o,e);return a.renderOrder=2,a}function vi(i,t,e,n,s,r=.25,o=0){let a=f=>(s()-.5)*f,c=Math.hypot(e-i,n-t);o=o||Math.max(4,Math.round(c*5));let l=a(r*Math.min(1,c/3)),h=-(n-t)/(c||1),u=(e-i)/(c||1),d=[];for(let f=0;f<=o;f++){let g=f/o,_=Math.sin(Math.PI*g)*l+a(.02);d.push([i+(e-i)*g+h*_,t+(n-t)*g+u*_])}return d}function sn(i,{seed:t=1,y:e=.015,color:n,a:s=.88}={}){let r=pn(t),o=[lr(s,n),lr(s*.45,n)],a=new Ye,c=[];for(let h=0;h<2;h++){let u=[],d=[],f=[];for(let m of i){let p=h?m.pts.map(([y,M])=>[y+(r()-.5)*.05,M+(r()-.5)*.05]):m.pts;ya(p,(m.w||.09)*.72*(h?.6:1),e+h*.002,u,d),f.push(u.length/3)}let g=new nn;g.setAttribute("position",new Oe(u,3)),g.setAttribute("grain",new Oe(d,2)),g.setDrawRange(0,0);let _=new De(g,o[h]);_.renderOrder=2,_.frustumCulled=!1,a.add(_),c.push({g,total:u.length/3})}let l=o.map(h=>h.opacity);return{group:a,mats:o,draw(h){for(let u of c)u.g.setDrawRange(0,Math.floor(mv(h)*u.total/3)*3)},ink(h){o.forEach((u,d)=>{u.opacity=l[d]*h})}}}var mv=i=>Math.min(1,Math.max(0,i));function va(i){return Object.assign(i,{toneMapped:!1,transparent:!0,blending:ps,premultipliedAlpha:!0,depthWrite:!1}),i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
float pp(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
          float lum = dot(diffuseColor.rgb, vec3(.299, .587, .114));
          float tooth = pp(floor(vMapUv * vec2(900., 1280.)));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), (1. - lum) * .16 * tooth);
        #endif`).replace("#include <premultiplied_alpha_fragment>",`#include <premultiplied_alpha_fragment>
gl_FragColor = vec4(gl_FragColor.rgb + (1.0 - gl_FragColor.a), 1.0);`)},i.needsUpdate=!0,i}var Ke=!0;var Ma={meta:{capHeight:1,xHeight:.691,ascender:1.02,descender:.452,lean:.011,leanMeasured:.018,gap:.223,space:1,weight:.1074,weightBold:.1489,weightLight:.0659,capWidths:{A:.697,B:.69,C:.757,D:.733,E:.56,F:.704,G:.894,H:.825,I:.128,J:.323,K:.693,L:.682,M:.964,N:.851,O:1.149,P:.621,Q:.739,R:.818,S:.598,T:.94,U:.768,V:.851,W:1.354,X:.72,Y:.829,Z:.821}},glyphs:{A:[[[[0,.99],[.045,.935],[.098,.763],[.155,.661],[.185,.53],[.271,.273],[.3,.222],[.355,.157],[.365,.048],[.379,.027],[.399,.018],[.418,.024],[.429,.045],[.418,.154],[.459,.262],[.608,.845],[.653,.938],[.717,1]],[[.172,.675],[.545,.665]]],[[[.376,0],[.354,.133],[.286,.247],[.202,.475],[.165,.665],[.102,.74],[.063,.897],[0,.98]],[[.378,.147],[.44,.21],[.491,.336],[.545,.635],[.597,.741],[.624,.874],[.677,1]],[[.191,.696],[.534,.686]]]],B:[[[[.423,.345],[.477,.143],[.471,.101],[.439,.055],[.402,.033],[.345,.017],[.135,.004],[.079,.012],[.034,.047],[.004,.128],[0,.383],[.023,.607],[.089,.805],[.1,1]],[[.029,.418],[.305,.381],[.423,.345]],[[.423,.345],[.549,.426],[.595,.482],[.609,.598],[.579,.696],[.536,.731],[.423,.768],[.107,.771]]],[[[.539,.44],[.649,.194],[.648,.152],[.617,.106],[.468,.036],[.275,.005],[.079,.008],[.037,.018],[.007,.043],[0,.112],[.048,.562],[.101,.829],[.139,.941],[.138,1]],[[.054,.476],[.31,.486],[.534,.467],[.723,.514],[.769,.549],[.788,.585],[.783,.657],[.762,.71],[.699,.773],[.65,.807],[.498,.871],[.158,.94]]]],C:[[[[.663,.11],[.593,.032],[.545,.005],[.396,.005],[.31,.03],[.172,.09],[.103,.145],[.028,.291],[0,.375],[.019,.569],[.039,.657],[.103,.842],[.172,.938],[.279,.989],[.382,.995],[.496,.961],[.585,.882]]],[[[.682,.122],[.676,.083],[.637,.045],[.583,.022],[.479,.007],[.376,.014],[.26,.047],[.209,.076],[.123,.159],[.039,.3],[0,.507],[.013,.64],[.044,.706],[.148,.814],[.197,.847],[.373,.932],[.759,.996],[.832,.989],[.896,.953]]]],D:[[[[.043,0],[.222,.02],[.431,.103],[.619,.227],[.71,.326],[.776,.46],[.785,.624],[.75,.784],[.705,.862],[.666,.904],[.528,.96],[.44,.977],[.14,.996],[.098,.988],[.068,.962],[.042,.893],[.027,.82],[0,.264],[.002,.189],[.031,.011]]]],E:[[[[0,0],[.224,.029],[.435,.027],[.624,.077]],[[.021,.033],[.043,.485],[.036,.95],[.06,.981],[.113,.998],[.445,1]],[[.063,.484],[.526,.461]]],[[[.03,.01],[0,.173],[0,.61],[.041,1]],[[.04,0],[.392,.001],[.509,.031]],[[.02,.408],[.356,.419],[.452,.376],[.52,.296]],[[.051,1],[.409,.909],[.49,.867]]]],F:[[[[0,.02],[.051,.441],[.01,1]],[[.011,.01],[.433,.002],[.52,.02]],[[.069,.43],[.384,.412],[.562,.425],[.691,.39]]],[[[.01,0],[0,.104],[.016,.254],[.014,.389],[.037,.52],[.018,.744],[.017,1]],[[.017,.147],[.348,.087],[.531,.083]],[[.059,.505],[.272,.504],[.421,.482],[.558,.483],[.643,.459]],[[.364,.422],[.306,.448],[.254,.486]],[[.532,.404],[.487,.415],[.423,.459]]]],G:[[[[.889,.153],[.814,.061],[.721,.016],[.572,.005],[.382,.045],[.307,.092],[.103,.269],[.031,.364],[0,.478],[.03,.731],[.064,.83],[.136,.903],[.299,.979],[.372,.993],[.431,.993],[.59,.949],[.749,.866],[.863,.747]],[[.515,.505],[.682,.504],[.779,.541],[.847,.618],[.859,.66],[.864,.736]]],[[[.761,.161],[.673,.081],[.527,.006],[.409,.006],[.314,.047],[.13,.201],[.032,.351],[0,.497],[.004,.677],[.026,.794],[.08,.9],[.142,.963],[.182,.981],[.241,.992],[.345,.992],[.536,.953],[.694,.868],[.79,.774]],[[.577,.473],[.716,.475],[.882,.437]],[[.73,.497],[.805,.75]]]],H:[[[[0,0],[.036,.066],[.047,.109],[.085,.454]],[[.73,.019],[.701,.529],[.719,.889]],[[.045,.5],[.094,.467],[.15,.451],[.524,.417],[.729,.379],[.83,.398]],[[.045,.5],[.034,1]]],[[[.014,.071],[.026,.175],[0,.494],[.021,.627],[.021,.763],[.078,.95],[.102,.982],[.128,1]],[[.715,0],[.681,.114],[.641,.715],[.641,.804],[.66,.877]],[[.032,.596],[.42,.535]]]],I:[[[[.024,0],[.051,.147],[0,.869],[.029,1]]],[[[.038,0],[0,.531],[.048,1]]]],J:[[[[.091,.049],[.297,.008],[.337,.018],[.363,.047],[.375,.405],[.406,.797],[.392,.854],[.363,.904],[.251,.976],[.163,.992],[.104,.992],[0,.937]]],[[[.117,0],[.115,.121],[.173,.555],[.176,.782],[.146,.898],[.119,.95],[.073,.982],[0,1]]]],K:[[[[0,0],[.041,.16],[.066,.506],[.086,.624],[.079,1]],[[.095,.55],[.369,.268],[.51,.109],[.625,.01]],[[.095,.55],[.286,.746],[.665,1]]],[[[.055,0],[.037,.088],[.03,.328],[.044,.459],[.017,.553],[0,.778],[.003,.898],[.026,1]],[[.056,.55],[.168,.501],[.228,.457],[.508,.155],[.619,.01]],[[.056,.55],[.213,.603],[.302,.659],[.394,.736],[.562,.929],[.659,1]]]],L:[[[[.026,0],[.009,.073],[.015,.208],[0,.403],[.011,.856],[.019,.899],[.04,.937],[.111,.987],[.184,.994],[.714,.875]]],[[[.038,0],[.005,.131],[0,.206],[.018,.733],[.037,.852],[.055,.907],[.097,.946],[.151,.97],[.284,.995],[.404,1],[.479,.992],[.549,.969],[.581,.942],[.617,.894]]]],M:[[[[.222,.019],[.229,.123],[.19,.251],[.175,.477],[.122,.835],[.074,.959],[.043,.984],[0,1]],[[.24,.163],[.308,.192],[.343,.239],[.477,.612],[.552,.741],[.559,.846]],[[.931,.212],[.855,.26],[.824,.291],[.739,.501],[.68,.607],[.643,.654],[.561,.721]],[[.943,0],[.956,.18],[.989,.294],[1.003,.383],[1.016,.713],[1.044,.875],[1.087,.952]]],[[[.024,0],[.045,.222],[.02,.352],[0,1]],[[.073,.247],[.18,.328],[.264,.486],[.345,.594]],[[.731,.148],[.698,.265],[.678,.303],[.565,.4],[.475,.537],[.439,.561],[.355,.594]],[[.704,.317],[.776,.416],[.794,.505]],[[.731,.366],[.718,.514],[.746,.613],[.765,.806],[.824,.96]]]],N:[[[[.158,.09],[.129,.142],[.113,.199],[.066,.768],[.046,.855],[0,.959],[.004,.978],[.022,.99]],[[.168,.09],[.256,.149],[.305,.205],[.358,.297],[.547,.711],[.585,.755],[.646,.799]],[[.851,0],[.739,.702],[.715,.754],[.656,.799]]],[[[0,0],[.046,.22],[.049,1]],[[.849,.048],[.836,.151],[.854,.436],[.826,.795],[.809,.866],[.769,.929]],[[.066,.214],[.164,.254],[.223,.3],[.59,.841],[.634,.879],[.745,.929]]]],O:[[[[.333,.033],[.194,.123],[.123,.2],[.079,.278],[.014,.478],[0,.566],[.015,.685],[.043,.771],[.095,.861],[.145,.917],[.194,.951],[.261,.984],[.319,.997],[.875,.986],[.964,.972],[1.03,.94],[1.091,.874],[1.138,.781],[1.159,.709],[1.171,.574],[1.164,.516],[1.136,.446],[1.081,.34],[1.033,.283],[.734,.056],[.666,.026],[.578,.009],[.473,.011],[.327,.043],[.21,.111],[.144,.171]]],[[[.391,.023],[.28,.071],[.218,.111],[.038,.294],[0,.355],[0,.428],[.05,.617],[.145,.886],[.169,.924],[.211,.965],[.25,.987],[.307,.998],[.638,.992],[.725,.97],[.836,.925],[.894,.878],[1.005,.736],[1.028,.681],[1.062,.459],[1.044,.388],[1.004,.325],[.753,.065],[.705,.031],[.663,.017],[.529,.005],[.41,.022],[.27,.076],[.187,.139]]]],P:[[[[.054,.055],[.025,.172],[0,.761],[.003,.836],[.033,1]],[[.054,.055],[.276,.005],[.383,.001],[.442,.008],[.535,.053],[.606,.183]],[[.605,.207],[.562,.367],[.482,.456],[.422,.501],[.339,.537],[.249,.552],[.037,.533]]],[[[.01,0],[.003,.074],[.032,.251],[.018,.492],[.029,.642],[0,.896],[.011,1]],[[.045,.121],[.4,.063],[.455,.077],[.537,.139],[.565,.19],[.607,.319],[.618,.483],[.609,.525],[.574,.591],[.487,.67]],[[.049,.648],[.245,.689],[.476,.67]]]],Q:[[[[.197,.003],[.092,.11],[.017,.222],[0,.278],[.008,.367],[.044,.544],[.074,.613],[.114,.676],[.157,.716],[.21,.744],[.282,.765],[.324,.762],[.361,.741],[.587,.461],[.627,.349],[.633,.274],[.625,.216],[.596,.165],[.541,.116],[.378,.038],[.294,.008],[.235,.006],[.193,.019],[.091,.106]],[[.309,.401],[.316,.523],[.353,.654],[.363,.77],[.424,.852],[.504,1]]],[[[.216,.021],[.064,.117],[.03,.165],[.011,.221],[0,.325],[.002,.521],[.018,.609],[.056,.69],[.095,.735],[.144,.768],[.215,.793],[.303,.807],[.498,.806],[.659,.765],[.726,.735],[.768,.694],[.794,.641],[.806,.568],[.803,.493],[.787,.374],[.77,.316],[.715,.209],[.669,.152],[.504,.047],[.435,.019],[.376,.007],[.287,.012],[.214,.029],[.056,.116]],[[.597,.802],[.602,.908],[.615,.949],[.644,.978],[.692,.988],[.71,.964],[.705,.924],[.619,.802]]]],R:[[[[0,0],[.041,.033],[.061,.132],[.076,.553],[.1,.746],[.079,1]],[[.076,.103],[.316,.073],[.441,.031],[.509,.049],[.551,.107],[.604,.28],[.604,.415],[.595,.474],[.528,.59],[.399,.693],[.342,.763]],[[.356,.072],[.442,.133],[.547,.144]],[[.115,.763],[.297,.767],[.369,.784],[.586,.89],[.698,.99]]],[[[.035,.543],[.215,.538],[.327,.498],[.488,.46],[.565,.416],[.603,.373],[.619,.304],[.6,.25],[.528,.136],[.484,.096],[.384,.029],[.344,.013],[.269,.004],[.21,.006],[.154,.023],[.059,.068],[.02,.108],[.006,.179],[.016,.541],[0,.796],[.049,1]],[[.24,.564],[.291,.657],[.323,.687],[.632,.817],[.791,.958]]]],S:[[[[.288,0],[.154,.021],[.053,.081],[.021,.13],[0,.186],[.007,.289],[.043,.351],[.133,.403],[.191,.419],[.417,.444]],[[.297,0],[.377,.069],[.383,.096],[.378,.157]],[[.426,.444],[.522,.538],[.543,.577],[.552,.619],[.531,.75],[.511,.789],[.464,.847],[.31,.966],[.227,.994],[.168,.992],[.097,.975],[.063,.95],[.008,.88]]],[[[.351,.041],[.238,.009],[.168,.027],[.121,.061],[.013,.203],[0,.305],[.01,.377],[.078,.474],[.17,.549],[.411,.631],[.629,.731],[.673,.787],[.674,.857],[.643,.901],[.575,.928],[.235,.99],[.165,.984],[.135,.961],[.122,.934]]]],T:[[[[0,0],[.345,.045],[.677,.051],[.841,.071],[.93,.057]],[[.35,.057],[.333,.284],[.36,1]]],[[[0,.032],[.133,.062],[.316,.064],[.967,0]],[[.367,.075],[.352,.804],[.376,1]]]],U:[[[[.018,0],[0,.117],[.029,.325],[.051,.729],[.115,.879],[.175,.946],[.237,.985],[.323,.996],[.428,.988],[.47,.976],[.665,.838],[.719,.79],[.738,.751],[.777,.591],[.83,.452],[.831,.364],[.795,.284]],[[.783,.284],[.743,.379],[.771,.543]]],[[[0,.17],[.091,.673],[.146,.829],[.188,.889],[.274,.971],[.329,.989],[.416,.992],[.479,.957],[.541,.894],[.651,.599],[.66,.525],[.65,.21],[.67,0]]]],V:[[[[.795,0],[.767,.101],[.613,.363],[.547,.516],[.489,.602],[.483,.689]],[[0,.344],[.118,.573],[.258,.924],[.328,1]],[[.538,.546],[.537,.619],[.473,.733],[.425,.891],[.386,.953],[.328,1]]],[[[.034,.057],[0,.171],[.044,.377],[.212,.88],[.242,.932],[.302,1]],[[.912,0],[.828,.085],[.796,.23],[.778,.271],[.63,.463],[.535,.557],[.498,.655]],[[.923,0],[.9,.118],[.829,.196]],[[.6,.506],[.603,.566],[.593,.606],[.502,.699],[.405,.901],[.313,1]]]],W:[[[[0,.102],[.203,.588],[.264,.773],[.337,.867]],[[.655,.255],[.579,.346],[.443,.775],[.352,.889],[.306,1]],[[.64,.071],[.669,.217],[.749,.322],[.835,.513],[.887,.604],[.977,.704]],[[1.308,0],[1.093,.594],[1.063,.644],[.997,.704]]]],X:[[[[.499,0],[.446,.156],[.318,.394],[.244,.505],[.211,.617],[.148,.716],[.077,.897],[.03,.973]],[[.01,.144],[0,.216],[.019,.271],[.132,.448],[.206,.522]],[[.227,.631],[.321,.705],[.434,.847],[.552,.961],[.574,1]]],[[[0,0],[.08,.042],[.113,.07],[.257,.28],[.375,.416],[.396,.455],[.433,.583],[.466,.632],[.687,.878],[.734,.914],[.827,.963]],[[.864,0],[.774,.119],[.432,.457]],[[.407,.605],[.226,.785],[.086,1]]]],Y:[[[[0,.023],[.358,.417],[.552,.563]],[[.728,0],[.655,.324],[.641,.473],[.583,.607],[.591,.664],[.68,1]]],[[[0,.002],[.129,.164],[.21,.231],[.406,.367],[.551,.401]],[[.838,.027],[.673,.22],[.565,.433],[.547,.822],[.574,1]]]],Z:[[[[.602,.06],[.518,.22],[.239,.498],[.116,.651],[.042,.783],[0,.928]],[[.024,0],[.481,.001],[.626,.035],[.699,.024]],[[0,.928],[.214,.925],[.591,.883],[.673,.916],[.735,1]]],[[[.61,.012],[.545,.043],[.5,.117],[.476,.265],[.36,.592],[.337,.679],[.326,.769],[.34,.919]],[[0,0],[.481,.093]],[[.184,.907],[.437,.951],[.906,.965],[1.13,1]]]],a:[[[[.001,.442],[.036,.651],[.102,.803],[.129,.838],[.166,.861],[.252,.875],[.304,.853],[.344,.792],[.462,.53],[.472,.411]],[[.096,.316],[.05,.319],[.018,.343],[0,.432]],[[.099,.358],[.078,.436],[.026,.495]],[[.107,.316],[.228,.319],[.46,.4]],[[.491,.526],[.558,.56],[.595,.606],[.677,.833],[.704,.885],[.844,1]]],[[[.527,.537],[.338,.771],[.267,.821],[.179,.834],[.107,.828],[.043,.793],[.007,.751],[0,.695],[.01,.622],[.056,.528],[.1,.469],[.253,.327],[.323,.312],[.41,.318],[.445,.341],[.496,.396],[.551,.515],[.622,.605],[.631,.812],[.681,1]]]],b:[[[[.008,-.02],[0,.191],[.043,.745],[.086,.919],[.132,.974],[.185,1]],[[.037,.526],[.174,.517],[.302,.445],[.44,.443]],[[.451,.443],[.51,.531],[.526,.572],[.522,.693],[.501,.765],[.456,.844],[.361,.942],[.297,.981],[.209,1]]],[[[.066,-.02],[0,.335],[.006,.56],[.033,.753],[.056,.84],[.102,.934],[.153,.983],[.238,.995],[.322,.968],[.514,.802],[.573,.736],[.592,.68],[.606,.591],[.587,.413],[.559,.346],[.489,.293]],[[.351,.335],[.312,.4],[.228,.467],[.172,.487],[.019,.513]],[[.246,.356],[.207,.421],[.208,.481]],[[.256,.356],[.479,.293]]]],c:[[[[.425,.473],[.401,.498],[.371,.49],[.357,.47],[.325,.359],[.296,.33],[.27,.319],[.228,.319],[.186,.332],[.092,.404],[.043,.476],[0,.634],[.006,.692],[.054,.817],[.093,.86],[.214,.948],[.269,.972],[.356,.994],[.549,.98],[.698,.91]]],[[[.105,.4],[.072,.432],[.053,.468],[.037,.572],[0,.702],[.001,.792],[.037,.872],[.084,.905],[.293,.992],[.353,.996],[.565,.981]],[[.241,.353],[.066,.542]],[[.105,.4],[.21,.341],[.329,.319],[.387,.32],[.425,.339],[.457,.37],[.521,.507]]]],d:[[[[.414,-.02],[.414,.039],[.447,.154],[.477,.332],[.473,.467],[.313,.906],[.281,.956],[.233,.987],[.176,.989],[.095,.955],[.043,.902],[.011,.835],[0,.761],[.003,.566],[.03,.516],[.089,.47]],[[.099,.47],[.23,.513],[.352,.58],[.448,.655],[.534,.684]],[[.47,.5],[.532,.583],[.563,.758],[.638,.939]]],[[[.403,-.02],[.438,.127],[.442,.61],[.503,.727],[.533,.81],[.569,.857]],[[.421,.502],[.336,.473],[.278,.463],[.22,.472],[.171,.503],[.05,.657],[.013,.72],[0,.807],[.025,.891],[.062,.936],[.135,.986],[.192,.997],[.247,.987],[.278,.96],[.3,.922],[.367,.723],[.427,.659]],[[.358,.784],[.415,.799],[.504,.794]]]],e:[[[[.386,.379],[.33,.33],[.274,.313],[.201,.32],[.121,.358],[.059,.423],[.018,.503],[0,.575],[.006,.661],[.021,.683],[.09,.734],[.167,.86],[.303,.952],[.446,.994],[.655,.97]],[[.447,.549],[.427,.603],[.383,.638],[.107,.709]],[[.377,.399],[.391,.475],[.437,.539]],[[.397,.389],[.459,.454],[.466,.493],[.457,.539]]],[[[.254,.379],[.207,.436],[.087,.494],[.037,.546],[0,.675],[.003,.734],[.02,.774],[.087,.831],[.24,.895],[.353,.988],[.409,.992],[.605,.968]],[[.09,.465],[.135,.404],[.168,.379],[.344,.356],[.455,.321],[.482,.326],[.517,.35],[.567,.44]],[[.569,.465],[.592,.582],[.576,.639],[.548,.692],[.495,.744],[.345,.814],[.265,.882]],[[.388,.367],[.556,.452]]]],f:[[[[.425,-.02],[.249,.019],[.106,.1],[.05,.167],[.001,.324],[0,.397],[.08,.795],[.104,.849],[.203,1]],[[.014,.328],[.293,.339]],[[.135,.35],[.093,.435],[.032,.507]]],[[[.735,.041],[.529,-.011],[.457,.003],[.392,.039],[.318,.132],[.265,.321],[.201,.422],[.178,.494]],[[0,.473],[.018,.432],[.051,.412],[.17,.431]],[[.01,.483],[.128,.513],[.22,.516],[.278,.505],[.386,.453],[.506,.429],[.581,.424],[.687,.441]],[[.268,.357],[.338,.452]],[[.261,.536],[.292,.714],[.328,.813],[.407,.94],[.474,1]]]],g:[[[[.219,.4],[.332,.327],[.387,.316],[.429,.325],[.466,.346],[.519,.415],[.594,.704],[.562,.94],[.57,.999],[.615,1.139],[.601,1.302],[.578,1.356],[.531,1.412],[.494,1.433],[.422,1.447],[.275,1.423],[.071,1.329],[0,1.318]],[[.219,.4],[.141,.675],[.14,.765],[.155,.82],[.208,.869],[.262,.89],[.548,.897]]],[[[.539,.595],[.448,.517],[.337,.378],[.244,.333],[.173,.314],[.104,.332],[.049,.378],[0,.548],[0,.607],[.018,.694],[.059,.754],[.115,.8],[.171,.816],[.305,.833],[.511,.797]],[[.55,.605],[.524,.784],[.592,1.202],[.591,1.261],[.571,1.315],[.472,1.405],[.344,1.443],[.287,1.433],[.159,1.389],[.104,1.342]]]],h:[[[[.032,-.02],[.018,.359],[.051,.518],[0,1]],[[.073,.457],[.261,.328],[.303,.322],[.329,.33],[.368,.371]],[[.195,.39],[.298,.402],[.367,.381]],[[.377,.381],[.419,.838]]],[[[.007,-.02],[.032,.281],[.062,.397],[.049,.514],[.051,.589],[.071,.643],[.119,.701]],[[.026,.336],[0,.405],[.008,.444],[.031,.486]],[[.315,.354],[.256,.443],[.195,.615],[.12,.746],[.099,.912],[.12,1]],[[.265,.486],[.462,.476]],[[.408,.383],[.446,.407],[.47,.44],[.526,.625],[.54,.699],[.544,.878]]]],i:[[[[.081,.314],[.106,.6],[.091,.765],[.1,.916],[.112,.974],[.161,1.076],[.155,1.097],[.138,1.109],[.089,1.092]],[[0,-.013],[.08,.067]]],[[[.065,.41],[.068,.88],[.077,.923],[.108,.973]],[[0,.056],[.068,.136]]]],j:[[[[.119,.324],[.199,.404]],[[.17,.613],[.202,1.323],[.177,1.407],[.122,1.452]],[[0,1.358],[.079,1.438]]],[[[.353,.511],[.36,1.219]],[[0,1.332],[.06,1.416],[.125,1.443],[.208,1.418],[.27,1.354]],[[.255,1.185],[.325,1.265]],[[.28,.291],[.349,.371]]]],k:[[[[0,-.02],[.049,.052],[.097,.272],[.106,.571],[.132,.684],[.108,.799],[.107,.887],[.132,.933],[.231,1]],[[.134,.723],[.236,.658],[.564,.319]],[[.134,.723],[.265,.76],[.346,.799],[.549,.931],[.604,1]]],[[[.002,-.02],[.027,.31],[0,.639],[.045,.794],[.008,1]],[[.047,.723],[.188,.637],[.378,.384],[.424,.346],[.477,.319]],[[.047,.723],[.229,.793],[.396,.943],[.517,1]]]],l:[[[[.01,-.02],[.019,.537],[0,.898],[.02,1]]],[[[.003,-.02],[0,.877],[.021,.975],[.038,.991],[.08,1]]]],m:[[[[0,.309],[.038,.327],[.06,.361],[.074,.419],[.101,.673],[.119,.713],[.176,.783]],[[.385,.309],[.333,.362],[.312,.4],[.254,.663],[.18,.807],[.169,.941]],[[.395,.309],[.482,.368],[.535,.458],[.562,.623],[.612,.746],[.595,.911]],[[.874,.417],[.808,.519],[.624,.704]],[[.875,.407],[.916,.388],[.956,.383],[1.005,.409],[1.028,.444],[1.105,1]]],[[[0,.309],[.012,.583],[.057,.742],[.047,.894],[.058,1]],[[.317,.328],[.274,.44],[.2,.514],[.139,.617],[.067,.674]],[[.307,.318],[.251,.344],[.22,.378],[.199,.434],[.202,.481]],[[.326,.318],[.373,.316],[.412,.327],[.434,.345],[.456,.382],[.489,.546],[.524,.645],[.514,.779],[.529,.885]],[[.874,.328],[.779,.367],[.762,.388],[.729,.47],[.686,.531],[.538,.635]],[[.768,.443],[.932,.453]],[[.959,.356],[.945,.519],[.97,.808]]]],n:[[[[0,.312],[.052,.341],[.075,.374],[.096,.568],[.147,.689],[.115,.976]],[[.517,.324],[.437,.45],[.182,.662]],[[.519,.312],[.442,.323],[.378,.372]],[[.479,.433],[.614,.505]],[[.529,.324],[.601,.377],[.624,.411],[.639,.558],[.728,1]]],[[[.07,.309],[.062,.522],[.073,.672],[0,.921]],[[.499,.378],[.447,.361],[.364,.384],[.198,.555],[.094,.615]],[[.315,.447],[.407,.444],[.498,.388]],[[.508,.388],[.564,.56],[.594,.879],[.586,1]]]],o:[[[[.079,.331],[.045,.38],[.026,.436],[.004,.539],[0,.629],[.023,.731],[.103,.893],[.177,.966],[.217,.985],[.26,.99],[.39,.955],[.441,.924],[.498,.875],[.554,.788],[.575,.67],[.554,.568],[.501,.497],[.292,.35],[.209,.317],[.135,.32],[.081,.342],[.044,.385],[.025,.442]]],[[[.251,.321],[.143,.401],[.013,.585],[0,.628],[0,.687],[.034,.802],[.064,.854],[.106,.896],[.209,.958],[.278,.988],[.337,.994],[.396,.986],[.468,.964],[.535,.931],[.567,.901],[.598,.85],[.63,.75],[.626,.646],[.584,.568],[.445,.388],[.401,.348],[.362,.328],[.319,.318],[.26,.326],[.206,.35],[.144,.393]]]],p:[[[[.188,.355],[.089,.422],[.059,.454],[.014,.547],[0,.604],[.063,1.185],[.103,1.36],[.152,1.452]],[[.352,.396],[.422,.51],[.453,.624],[.436,.788],[.397,.9],[.347,.953],[.268,.99],[.179,.999],[.06,.985]],[[.188,.355],[.244,.33],[.284,.324],[.308,.334],[.351,.375]],[[.188,.355],[.247,.379],[.341,.385]]],[[[.013,.878],[.1,.895],[.234,.88],[.34,.825],[.409,.748],[.445,.634],[.44,.501],[.401,.439],[.295,.356],[.198,.318],[.144,.323],[.112,.35],[.067,.411],[.03,.49],[0,.926],[.052,1.452]]]],q:[[[[.172,.309],[.131,.327],[.101,.356],[.049,.43],[.027,.485],[0,.694],[.027,.827],[.049,.879],[.098,.899],[.17,.885],[.477,.721]],[[.106,.381],[.26,.381]],[[.193,.309],[.353,.422],[.464,.546],[.493,.596],[.498,.654],[.473,1.321],[.505,1.452]]],[[[.447,.723],[.308,.777],[.138,.921],[.083,.934],[.033,.917],[.009,.853],[0,.69],[.067,.429],[.111,.354],[.147,.332],[.204,.316],[.307,.32],[.388,.355],[.417,.386],[.437,.426],[.468,.572],[.465,.736],[.495,.989],[.487,1.333],[.502,1.452]]]],r:[[[[.022,.351],[0,.532],[.022,.881],[.035,.953],[.071,1]],[[.034,.34],[.168,.314],[.274,.331],[.341,.364],[.439,.456],[.479,.479]],[[.039,.883],[.093,.908],[.111,.926],[.113,.961],[.092,1]]],[[[.017,.309],[0,.49],[.041,.665],[.02,1]],[[.247,.344],[.162,.406],[.032,.555]],[[.483,.426],[.424,.435],[.336,.426],[.295,.431],[.191,.513],[.062,.59]],[[.259,.344],[.395,.349],[.436,.362],[.589,.508]]]],s:[[[[.044,.428],[.047,.458],[.088,.55],[.113,.636],[.135,.672],[.21,.716],[.414,.753],[.44,.782],[.446,.821],[.429,.858],[.4,.891],[.294,.944],[.104,.992],[0,.99]],[[.139,.388],[.124,.467],[.096,.526]],[[.141,.368],[.222,.331],[.34,.316],[.424,.343],[.483,.407]]],[[[.327,.462],[.311,.389],[.292,.351],[.259,.325],[.218,.316],[.16,.325],[.106,.347],[.05,.397],[.017,.445],[0,.516],[.02,.584],[.062,.623],[.245,.728],[.274,.76],[.294,.813],[.284,.868],[.245,.929],[.065,1]]]],t:[[[[.459,-.02],[.453,.677],[.468,.904],[.508,1]],[[0,.388],[.085,.359],[.128,.354],[.261,.373],[.531,.37],[.676,.404],[.719,.406],[1.06,.293]],[[.584,.361],[.672,.3],[.713,.285],[.803,.287],[.87,.32]]],[[[.117,-.02],[.146,.001],[.151,.039],[.092,.441],[.102,.772],[.143,.931],[.183,.988]],[[0,.312],[.292,.311],[.396,.286]],[[.142,.897],[.268,.94]]]],u:[[[[0,.309],[.091,.856],[.118,.907],[.157,.952],[.194,.975],[.25,.993],[.309,.993],[.364,.977],[.42,.93],[.455,.883],[.471,.827],[.54,.397]]],[[[.058,.309],[.014,.367],[0,.439],[.064,.824],[.103,.886],[.165,.95],[.233,.978],[.321,.996],[.395,.99],[.436,.976],[.497,.933],[.546,.877],[.774,.541],[.819,.321]]]],v:[[[[.725,.309],[.62,.417],[.45,.906],[.416,.953],[.357,1]],[[0,.404],[.027,.422],[.05,.453],[.097,.597],[.234,.888],[.269,.936],[.335,1]]],[[[0,.386],[.064,.421],[.09,.454],[.175,.693],[.297,.932],[.343,.965],[.441,.988],[.491,.966],[.539,.911],[.677,.595],[.79,.42],[.835,.309]]]],w:[[[[0,.335],[.053,.73],[.08,.817],[.122,.896],[.146,1]],[[.353,.515],[.305,.552],[.28,.588],[.201,.816],[.135,.875]],[[.35,.39],[.363,.493],[.453,.645],[.494,.683],[.533,.689],[.569,.671],[.595,.637],[.648,.513],[.695,.438],[.71,.367]],[[.791,.312],[.735,.326],[.669,.387],[.646,.424],[.643,.484]]],[[[.61,.309],[.586,.502],[.649,.653],[.686,.846],[.708,.882],[.73,.898],[.801,.903],[.867,.871],[1.034,.638],[1.127,.539]],[[0,.527],[.121,.9],[.147,.952],[.184,1]],[[.568,.551],[.457,.672],[.332,.91],[.288,.948],[.196,1]]]],x:[[[[.853,.309],[.77,.397],[.582,.553],[.388,.672]],[[.336,.754],[0,1]],[[.321,.454],[.392,.919],[.415,.956],[.45,.982],[.537,1]]],[[[0,.353],[.044,.355],[.091,.385],[.269,.632]],[[.602,.309],[.456,.482],[.312,.615],[.252,.734],[.15,.865],[.081,1]],[[.278,.722],[.42,.861],[.46,.875],[.521,.874]]]],y:[[[[.833,.361],[.468,.882],[.354,1.001],[.277,1.178],[.191,1.261],[.072,1.398],[0,1.452]],[[.275,.309],[.218,.395],[.204,.469],[.204,.529],[.268,.871],[.293,.924],[.343,.98]],[[.295,.309],[.368,.38],[.388,.466]],[[.326,1.022],[.236,1.121],[.224,1.161],[.223,1.221]]],[[[0,.343],[.021,.398],[.101,.504],[.218,.731],[.286,.827],[.324,.985],[.319,1.043],[.295,1.114],[.199,1.223],[.131,1.387],[.071,1.452]],[[.59,.309],[.493,.481],[.412,.709],[.375,.755],[.304,.812]]]],z:[[[[0,.354],[.062,.346],[.18,.314],[.222,.32],[.261,.345]],[[.27,.354],[.309,.413],[.301,.483],[.165,.716],[.108,.855],[.045,.958]],[[.099,.345],[.18,.381],[.22,.375],[.261,.354]],[[.045,.967],[.099,.992],[.141,.991],[.256,.922],[.478,.858]]],[[[.057,.313],[.095,.332],[.209,.427],[.246,.447],[.331,.439],[.464,.38],[.502,.39],[.524,.417],[.516,.453],[.463,.522],[.414,.615],[.247,.845],[.233,.944],[.251,.976],[.288,1]],[[0,.378],[.063,.41],[.15,.401]],[[.311,1],[.495,.996],[.888,.919]]]],0:[[[[.189,.053],[.095,.1],[.047,.155],[.002,.314],[0,.417],[.07,.648],[.17,.834],[.235,.916],[.292,.965],[.331,.982],[.387,.974],[.439,.946],[.472,.916],[.525,.809],[.591,.531],[.588,.444],[.55,.38],[.415,.218],[.284,.094],[.23,.07],[.172,.066],[.116,.086],[.057,.131]]],[[[.178,.073],[.032,.244],[0,.31],[.001,.399],[.059,.71],[.094,.791],[.233,.948],[.312,.987],[.356,.99],[.398,.98],[.434,.956],[.464,.907],[.511,.764],[.527,.676],[.545,.511],[.543,.376],[.532,.286],[.5,.171],[.476,.134],[.429,.102],[.328,.072],[.254,.062],[.211,.069],[.172,.089],[.069,.198]]]],1:[[[[0,.318],[.074,.327],[.133,.318]],[[.181,.053],[.153,.277],[.182,.44],[.19,.924]],[[.069,1],[.238,.936],[.54,.915]]],[[[.295,.223],[0,.34]],[[.337,.053],[.305,.215],[.302,.44],[.347,.98]],[[.155,.98],[.291,.997],[.642,.972],[.794,.98]]]],2:[[[[0,.076],[.164,.058],[.221,.071],[.272,.1],[.347,.191],[.417,.389],[.415,.477],[.391,.563],[.338,.654],[.208,.819],[.151,.989]],[[.163,1],[.417,.947],[.573,.884],[.647,.833]]],[[[0,.164],[.237,.069],[.311,.058],[.369,.061],[.421,.087],[.452,.117],[.512,.269],[.513,.418],[.464,.559],[.374,.679],[.23,.809],[.158,.924]],[[.158,.936],[.236,.98],[.357,.996],[.494,.978],[.609,.936]]]],3:[[[[0,.124],[.171,.064],[.23,.056],[.364,.071],[.449,.127],[.483,.191],[.486,.28],[.473,.338],[.432,.435],[.408,.537]],[[.411,.557],[.489,.602],[.533,.661],[.547,.734],[.531,.822],[.46,.938],[.417,.977],[.345,.995],[.254,.989]],[[.209,.557],[.321,.562],[.4,.547]]],[[[0,.121],[.085,.135],[.219,.073],[.306,.057],[.408,.074],[.469,.115],[.555,.198],[.583,.251],[.599,.307],[.593,.396],[.533,.566]],[[.109,.555],[.273,.542],[.481,.573],[.632,.636],[.665,.664],[.688,.701],[.709,.787],[.704,.86],[.674,.906],[.602,.959],[.489,.994],[.37,.997],[.307,.969],[.281,.92]]]],4:[[[[.053,.053],[0,.285],[.018,.372],[.066,.445],[.145,.483],[.216,.496],[.47,.411]],[[.483,.231],[.532,1]]],[[[.038,.053],[0,.213],[.037,.464],[.058,.501],[.092,.529],[.191,.558]],[[.644,.078],[.668,.467],[.638,.811],[.66,.927],[.71,1]],[[.632,.305],[.481,.371],[.331,.516],[.203,.558]]]],5:[[[[.141,.131],[.144,.436]],[[.141,.12],[.208,.085],[.251,.074],[.634,.053]],[[.144,.447],[.353,.478],[.502,.546],[.544,.588],[.564,.626],[.573,.684],[.568,.742],[.55,.782],[.522,.816],[.404,.909],[.353,.939],[.135,.994],[0,.989]]],[[[.027,.168],[.062,.405],[.083,.454],[.119,.471],[.37,.509],[.424,.529],[.483,.592],[.502,.691],[.473,.79],[.438,.855],[.328,.956],[.28,.988],[.223,.996],[.153,.981],[0,.862]],[[.026,.158],[.099,.105],[.17,.086],[.41,.056],[.575,.074]]]],6:[[[[.416,.053],[.358,.121],[.193,.252],[.069,.404],[.041,.472],[0,.694],[.009,.752],[.045,.851],[.117,.947],[.16,.985],[.215,.998],[.303,.991],[.353,.961],[.418,.9],[.437,.847],[.423,.76],[.394,.709],[.318,.637],[.235,.61],[.025,.628]]],[[[.624,.076],[.535,.058],[.447,.072],[.163,.273],[.126,.319],[.104,.39],[.1,.433],[.115,.491]],[[.22,.254],[.232,.311],[.213,.379],[.002,.687],[0,.788],[.023,.887],[.105,.971],[.145,.989],[.203,.997],[.456,.976],[.536,.937],[.594,.892],[.615,.841],[.613,.752],[.586,.685],[.539,.628],[.406,.562],[.128,.503]]]],7:[[[[0,.053],[.031,.212]],[[.044,.223],[.177,.262],[.237,.269],[.48,.223]],[[.495,.244],[.506,.574]],[[.316,.585],[.499,.595],[.735,.659]],[[.437,.606],[.431,.865],[.407,1]]],[[[0,.175],[.202,.237],[.52,.226]],[[.534,.053],[.544,.143],[.524,.279],[.525,.572]],[[.33,.613],[.767,.562]],[[.475,.623],[.496,1]]]],8:[[[[0,.112],[.047,.223],[.08,.272],[.323,.521],[.471,.619],[.569,.733],[.594,.784],[.59,.841],[.553,.904],[.505,.938],[.381,.991],[.292,.998],[.234,.991],[.197,.969],[.119,.898]],[[.001,.101],[.068,.067],[.11,.057],[.275,.068],[.387,.11],[.522,.204],[.556,.253],[.571,.294],[.578,.368],[.572,.411],[.54,.457],[.428,.558]],[[.354,.558],[.191,.755],[.12,.888]]],[[[.212,.571],[.185,.688],[.125,.841],[.117,.899],[.129,.967],[.149,.984],[.188,.994],[.276,.98],[.366,.931],[.451,.829],[.469,.773],[.471,.73],[.45,.677],[.409,.635],[.305,.577],[.205,.55],[.166,.53],[.102,.469],[.051,.395],[.011,.299],[0,.197],[.033,.101],[.091,.061],[.164,.057],[.264,.083],[.333,.139],[.376,.197],[.392,.269],[.385,.358],[.306,.552]]]],9:[[[[0,.293],[.008,.205],[.051,.13],[.155,.073],[.225,.061],[.325,.089],[.493,.187],[.535,.245],[.556,.347],[.545,.48],[.495,.605],[.458,.78],[.403,.886],[.348,.934],[.245,.991],[.067,.982]],[[.002,.314],[.024,.415],[.051,.45],[.099,.485],[.267,.556],[.478,.585]],[[.011,.303],[.095,.376],[.145,.491]]],[[[.365,.62],[.158,.584],[.096,.543],[.061,.497],[.007,.31],[0,.236],[.021,.136],[.085,.078],[.126,.063],[.184,.061],[.297,.102],[.362,.137],[.434,.23],[.456,.362],[.436,.541],[.377,.66],[.349,.777],[.325,.831],[.276,.907],[.234,.948],[.181,.975],[.094,.999]]]],".":[[[[0,.912],[.07,.992]]]],",":[[[[.17,1.059],[.128,1.172],[.047,1.281],[0,1.41]]]],":":[[[[.053,.37],[.123,.45]],[[0,.96],[.07,1.04]]]],";":[[[[.171,.303],[.139,.505]],[[.129,.846],[.064,.926],[.056,.969],[.064,1.055],[.047,1.085],[.026,1.091],[.002,1.071],[0,1.047],[.043,.973]]]],"-":[[[[0,.59],[.13,.635],[.19,.643],[.481,.643],[.617,.622]]]],"\u2013":[[[[0,.686],[.228,.684],[.469,.654],[.56,.657],[.692,.685],[.766,.676]]]],"\xB7":[[[[0,.444],[.07,.524]]]],"/":[[[[.479,-.346],[.124,.597],[0,.984]]]],"(":[[[[.282,.09],[.172,.131],[.047,.28],[.011,.377],[0,.557],[.067,.818],[.228,1.072],[.271,1.109],[.312,1.116],[.351,1.105],[.399,1.069]],[[.258,.136],[.328,.216]],[[.286,1.011],[.356,1.091]]]],")":[[[[0,-.026],[.222,.3],[.255,.398],[.172,.764],[.105,.915],[.096,.973]]]],"[":[[[[.279,.048],[.177,.02],[.119,.017],[.065,.036],[.033,.079],[.032,.136],[.081,.448],[.056,.579],[.054,.912],[.016,1.055],[.013,1.176]],[[0,.402],[.07,.482]],[[.023,1.186],[.204,1.199],[.438,1.133]],[[.015,1.061],[.085,1.141]],[[.055,.984],[.086,1.056],[.108,1.197]]]],"]":[[[[0,-.016],[.213,.014],[.298,.048]],[[.298,.069],[.288,.671],[.306,1.107],[.266,1.282]],[[.156,1.269],[.226,1.349]],[[.273,1.327],[.343,1.407]]]],"'":[[[[.043,-.112],[0,.175],[.022,.325]]]],'"':[[[[.043,.037],[0,.293]],[[.266,.112],[.259,.264],[.273,.366],[.26,.404],[.223,.452]],[[.176,.328],[.246,.408]]]],"!":[[[[.069,0],[0,.542],[.015,.644],[.069,.714]],[[.066,.899],[.136,.979]]]],"?":[[[[0,.127],[.106,.042],[.22,.007],[.28,.003],[.339,.012],[.378,.03],[.402,.061],[.399,.116],[.371,.184],[.167,.409],[.1,.509]],[[.06,.951],[.13,1.031]]]],"&":[[[[.226,.383],[.111,.265],[.09,.226],[.076,.169],[.078,.127],[.1,.073],[.141,.034],[.193,.011],[.248,.019],[.313,.051],[.342,.099],[.356,.155],[.35,.213],[.328,.284],[.236,.416],[.226,.564]],[[.226,.564],[.069,.648],[.028,.709],[.008,.765],[0,.854],[.02,.924],[.059,.966],[.141,1]],[[.226,.564],[.346,.632],[.45,.745]],[[.865,.457],[.471,.745]],[[.45,.851],[.336,.949],[.162,1]],[[.516,.87],[.586,.95]],[[.425,.758],[.495,.838]]]],"@":[[[[.588,0],[.46,.034],[.326,.152],[.286,.213],[.162,.486],[.037,.608],[.007,.706],[0,.84],[.03,.921],[.093,.98],[.135,.993],[.194,.996],[.268,.99],[.325,.973],[.486,.894],[.54,.843],[.573,.795],[.59,.74],[.59,.655],[.651,.544],[.692,.309],[.689,.159],[.677,.101],[.651,.05],[.596,0]],[[.161,.516],[.198,.599],[.23,.625],[.258,.63],[.3,.621],[.389,.564],[.459,.532]],[[.25,.339],[.353,.321],[.396,.328],[.432,.348],[.46,.397],[.491,.558],[.516,.592],[.564,.629]]]],"+":[[[[.393,-.026],[.373,.35],[.381,.727],[.355,1.026],[.362,1.07],[.393,1.154]],[[0,.59],[.653,.561],[.755,.58]]]],"\xD7":[[[[.149,.176],[.334,.453],[.447,.551],[.554,.679],[.695,.93],[.755,.995]],[[.883,.325],[.759,.371],[.658,.5],[.53,.605],[.161,.963],[.072,1.018],[0,1.037]],[[.351,.399],[.421,.479]],[[.742,.407],[.812,.487]]]],"#":[[[[.529,0],[.28,.451],[.239,.58]],[[.565,.297],[.498,.452],[.464,.601]],[[0,.717],[.413,.775]],[[.036,.536],[.242,.588],[.407,.605],[.725,.587]],[[.21,.587],[.19,.689],[.145,.781],[.12,.928],[.13,1]],[[.435,.616],[.432,.724],[.415,.831],[.42,.891]],[[.442,.754],[.566,.749],[.717,.717]]]],"%":[[[[.04,.342],[.111,.362],[.195,.344],[.224,.302],[.217,.247],[.189,.219],[.148,.209],[.107,.217],[.085,.233],[0,.387],[.005,.474]],[[.759,0],[.462,.342],[.005,1]],[[.641,.74],[.711,.82]]]],_:[[[[0,1.441],[.394,1.438],[.828,1.366],[.994,1.354],[1.096,1.325]]]],"=":[[[[0,.814],[.085,.842],[.282,.854],[.916,.778],[.96,.781],[1.032,.803]],[[.074,.41],[.143,.378],[.201,.367],[.925,.356]]]],"*":[[[[.234,-.08],[.266,-.046],[.285,-.009],[.291,.05],[.285,.109],[.245,.206],[.208,.351],[.074,.495]],[[.096,.069],[.257,.2],[.371,.213],[.497,.255],[.617,.261]],[[.396,.079],[.466,.159]],[[0,.293],[.106,.29],[.172,.323],[.267,.443],[.308,.559]]]],"<":[[[[0,.59],[.043,.651],[.091,.682],[.459,.81],[.688,.92],[.904,.984]],[[.585,.303],[.48,.303],[.38,.335],[.09,.499],[0,.58]]]],">":[[[[.872,.622],[.813,.689],[.735,.735],[0,1.016]],[[.149,.314],[.235,.34],[.423,.438],[.788,.541],[.905,.606],[1.037,.623],[1.149,.697]]]],"\u2026":[[[[0,.97],[.07,1.05]],[[.496,1.141],[.566,1.221]],[[.805,1.173],[.875,1.253]]]],"\u2192":[[[[.628,.229],[.823,.351],[.915,.473]],[[0,.601],[.06,.645],[.116,.652],[.233,.625],[.804,.547],[.956,.489],[1.152,.484],[1.223,.463]],[[1.032,.505],[1.028,.61],[1,.677],[.913,.758],[.819,.803]]]],"\u2190":[[[[0,.729],[.163,.75],[.258,.82],[.298,.834],[.448,.847],[.553,.835]],[[.489,.346],[.404,.452],[.341,.57],[.236,.652],[.192,.729]],[[.34,.59],[.405,.627],[.448,.635],[.735,.614],[.947,.622]]]],"\u2191":[[[[.287,-.09],[.247,.038],[.158,.158],[.087,.209],[0,.229]],[[.149,.197],[.174,.251],[.181,.293],[.162,.683],[.206,.964],[.202,1.037]],[[.32,.126],[.39,.206]]]],"\u2193":[[[[.372,-.08],[.368,-.005],[.303,.228],[.245,.741],[.202,.835]],[[0,.644],[.064,.762],[.196,.855],[.277,.963]],[[.596,.707],[.443,.912],[.404,.931],[.287,.963]]]],"\u2039":[[[[.267,.378],[.051,.542],[.011,.62],[0,.689],[.017,.727],[.049,.757],[.227,.836],[.363,.931]]]],"\u203A":[[[[0,.399],[.075,.41],[.131,.432],[.287,.527],[.351,.59]],[[.362,.601],[.326,.687],[.3,.724],[.117,.867]]]],"\u2197":[[[[.84,.176],[.818,.247],[.788,.298],[.414,.751],[.108,1.063],[.057,1.09],[0,1.09]],[[.436,.346],[.532,.301],[.62,.28],[.679,.28],[.766,.303]],[[.777,.335],[.822,.431],[.808,.601]]]],"\u2198":[[[[0,.282],[.154,.525],[.317,.682],[.457,.771],[.649,.814]],[[.521,.399],[.624,.634],[.681,.963]],[[.277,1.027],[.359,1.063],[.496,1.066],[.585,1.046],[.659,.995]],[[.72,.965],[.79,1.045]]]]},symbols:{"free-line":[[[3.062,.229],[2.622,.846]],[[3.813,.221],[3.314,.923]],[[5.736,.045],[5.539,.436]],[[5.713,.108],[5.739,.105]],[[5.729,.077],[5.786,.982]],[[5.739,.045],[6.005,.428]],[[.003,.46],[.243,.437],[.633,.461],[1.577,.457],[1.896,.42]],[[.091,.611],[.422,.619],[.65,.591],[1.05,.61],[1.219,.59],[1.93,.582]],[[3.168,.276],[2.752,.842]],[[3.383,.304],[2.902,.878]],[[3.612,.262],[3.095,.88]],[[3.955,.272],[3.498,.927]],[[4.111,.296],[3.889,.618],[3.709,.931]],[[4.312,.25],[3.908,.921]],[[4.456,.278],[4.328,.445],[4.062,.929]]],"cross-1":[[[.968,.02],[.218,.834],[.032,.97]],[[.045,.094],[.092,.129],[.14,.204],[.211,.274],[.418,.431],[.616,.643],[.811,.783],[.924,.923]]],"cross-2":[[[.813,.014],[.366,.517],[.031,.969]],[[.041,.159],[.123,.217],[.222,.367],[.605,.738],[.656,.812],[.702,.934]],[[.301,.453],[.32,.475],[.339,.484]]],"cross-3":[[[.013,.108],[.119,.183],[.24,.328],[.692,.676],[.816,.82],[.887,.874]],[[.955,.018],[.469,.482],[.09,.911],[.013,.975]]],"mouse-draw":[[[.141,.06],[.099,.083],[.083,.117],[.093,.382]],[[.19,.083],[.182,.223],[.171,.25],[.141,.29]],[[.147,.06],[.185,.063],[.24,.043],[.253,.051],[.264,.074],[.27,.224],[.258,.262],[.216,.353]],[[.19,.241],[.251,.264]],[[.328,.109],[.375,.117],[.4,.143],[.423,.362]],[[.093,.293],[.044,.343],[.03,.388],[.043,.527],[.048,.857],[.061,.903],[.087,.931]],[[.029,.402],[.079,.398],[.147,.404],[.217,.375],[.303,.384],[.423,.365]],[[.412,.672],[.347,.842],[.26,.939],[.217,.963],[.18,.971],[.09,.931]],[[.098,.29],[.148,.304],[.213,.339]],[[.414,.376],[.425,.528],[.414,.71]]],"mouse-pan":[[[.582,.076],[.536,.061],[.489,.072],[.454,.104],[.437,.15],[.403,.388],[.43,.78]],[[.585,.076],[.61,.151],[.618,.391]],[[.614,.109],[.655,.081],[.693,.077],[.737,.097],[.768,.134],[.832,.346],[.87,.584],[.849,.713],[.788,.862],[.762,.89],[.644,.967]],[[.065,.395],[.24,.388],[.299,.372]],[[.161,.286],[.106,.31],[.065,.391]],[[.404,.398],[.576,.409],[.838,.372]],[[.427,.73],[.46,.815],[.483,.847],[.574,.927],[.644,.967]],[[.947,.365],[1.026,.37],[1.184,.339]],[[1.111,.283],[1.159,.298],[1.193,.332]],[[1.187,.342],[1.167,.392],[1.121,.451]]],"mouse-zoom":[[[.31,.547],[.318,.377],[.3,.278],[.269,.216],[.248,.196],[.222,.187],[.167,.197],[.105,.186],[.05,.205],[.024,.243],[.016,.302],[.028,.583],[.052,.741],[.073,.774],[.114,.817],[.139,.829],[.166,.826],[.209,.802],[.239,.777],[.254,.742],[.299,.567]],[[.109,.08],[.134,.05],[.156,.038],[.177,.047],[.195,.08]],[[.157,.214],[.151,.407]],[[.023,.417],[.319,.409]],[[.093,.916],[.114,.951],[.146,.967],[.171,.957],[.213,.912]]],erase:[[[.948,.075],[.748,.378],[.628,.632],[.502,.814],[.458,.915]],[[1.255,.189],[.882,.896]],[[.953,.075],[1.255,.179]],[[.377,.594],[.353,.674],[.339,.699],[.314,.714],[.255,.731]],[[.632,.646],[1.019,.59]],[[.047,.957],[.132,.934],[.287,.965],[.483,.925],[.823,.909],[.873,.913],[.999,.941],[1.397,.899],[1.514,.92]]],"guide-loop":[[[.451,.365],[.801,.215],[1.222,.085],[1.478,.038],[1.748,.018],[2.088,.034],[2.313,.082],[2.494,.166],[2.513,.187],[2.542,.239],[2.561,.293],[2.549,.361],[2.489,.476],[2.316,.669],[2.07,.802],[1.78,.882],[1.275,.954],[.494,.978],[.316,.95],[.127,.887],[.039,.809],[.036,.776],[.061,.749]],[[.064,.749],[.087,.766]],[[.621,.397],[.444,.47],[.288,.561],[.064,.746]]],"free-icon":[[[.294,.046],[.275,.082],[.268,.13],[.256,.156],[.104,.278]],[[.297,.046],[.312,.166],[.343,.334],[.345,.434],[.358,.523],[.343,.662],[.353,.914],[.348,.984]],[[.013,.493],[.028,.508],[.052,.519],[.141,.519],[.2,.534]],[[.013,.491],[.076,.461],[.156,.448],[.264,.42]],[[.094,.577],[.162,.599],[.242,.607],[.284,.631]],[[.2,.534],[.094,.577]],[[.104,.281],[.173,.294],[.201,.31],[.197,.328],[.147,.367],[.146,.384],[.167,.394],[.264,.418]],[[.284,.631],[.284,.651],[.269,.673]],[[.348,.984],[.39,.989],[.453,.988]]],"cursor-pencil":[[[.725,.108],[.625,.173],[.164,.661],[.142,.704],[.084,.907]],[[.812,.193],[.492,.5],[.348,.654],[.229,.729],[.201,.737],[.141,.738]],[[.973,.19],[.94,.228],[.914,.281],[.889,.311],[.482,.688]],[[.725,.108],[.811,.18],[.926,.219]],[[.725,.097],[.774,.049],[.792,.044],[.82,.048],[.906,.1],[.973,.19]],[[.528,.656],[.361,.788],[.277,.816],[.175,.88],[.087,.907]],[[.252,.728],[.22,.774]],[[.202,.753],[.267,.807]]],"cursor-arrow":[[[.069,.134],[.061,.346],[.112,.797],[.124,.843],[.144,.857],[.169,.852],[.22,.784],[.27,.75]],[[.073,.13],[.166,.163],[.307,.29],[.347,.334],[.483,.519],[.499,.555],[.504,.592],[.496,.619],[.465,.669],[.458,.695],[.52,.862]],[[.27,.75],[.315,.774],[.338,.793],[.444,.933]],[[.52,.866],[.488,.907],[.444,.933]]],"cursor-point":[[[.034,.245],[.018,.317]],[[.03,.06],[.11,.06]],[[.572,.655],[.544,.602],[.452,.51],[.261,.276],[.222,.25],[.188,.253],[.177,.265],[.171,.292],[.176,.412],[.23,.811]],[[.194,.032],[.279,.032]],[[.331,.189],[.403,.189]],[[.572,.659],[.528,.727],[.519,.754],[.542,.838],[.54,.862],[.521,.88],[.459,.916]],[[.235,.815],[.381,.853],[.459,.916]],[[.251,.831],[.253,.922],[.279,.976]]],"cursor-rotate":[[[.329,.125],[.251,.147],[.199,.178],[.165,.214],[.073,.335],[.052,.391],[.028,.498],[.041,.53],[.075,.54]],[[.112,.044],[.193,.036],[.252,.05],[.304,.082],[.402,.173]],[[.402,.173],[.347,.287]],[[.354,.654],[.29,.783],[.286,.823],[.299,.871]],[[.557,.386],[.602,.422],[.634,.514],[.635,.634],[.612,.761],[.588,.788],[.537,.817],[.303,.871]],[[.303,.875],[.329,.93],[.368,.959],[.414,.956],[.428,.945],[.443,.919]]],"cursor-pan":[[[.431,.081],[.41,.126],[.404,.154],[.427,.28],[.447,.821],[.435,.9]],[[.435,.081],[.506,.127],[.549,.186]],[[.131,.443],[.08,.479],[.064,.5],[.069,.525],[.107,.557]],[[.154,.476],[.111,.552]],[[.135,.448],[.154,.471]],[[.159,.476],[.432,.483],[.725,.456],[.753,.448],[.797,.424]],[[.678,.319],[.756,.368],[.807,.433]],[[.807,.438],[.754,.538]],[[.607,.79],[.51,.898],[.474,.912],[.435,.905]]],"cursor-wait":[[[.111,.071],[.082,.168],[.077,.206],[.086,.244],[.127,.347],[.189,.412],[.365,.508],[.465,.646],[.474,.674],[.477,.713],[.438,.848]],[[.116,.066],[.31,.076]],[[.31,.076],[.345,.18],[.344,.26],[.191,.717],[.197,.817],[.229,.9]],[[.286,.744],[.338,.73]],[[.229,.9],[.585,.839]]],"project-symbol-1":[[[.196,.843],[.078,.669],[.03,.548],[.03,.399],[.05,.322],[.069,.276],[.183,.151],[.366,.048],[.404,.039],[.574,.028],[.623,.034],[.669,.05],[.696,.078],[.792,.206],[.863,.403],[.897,.661],[.856,.825],[.825,.863],[.771,.907],[.651,.955],[.603,.967],[.252,.97],[.225,.961],[.202,.946],[.185,.903]],[[.818,.232],[.96,.158],[1.095,.121],[1.154,.123],[1.32,.155],[1.352,.178],[1.386,.214],[1.468,.352],[1.482,.399],[1.515,.576],[1.498,.695],[1.447,.814],[1.409,.859],[1.314,.929],[1.275,.935],[1.055,.937],[1.017,.926],[.852,.854]],[[.811,.277],[.755,.319],[.692,.421],[.646,.555],[.649,.644]],[[.653,.648],[.683,.722],[.699,.747],[.822,.85]],[[.878,.513],[.653,.644]],[[.863,.412],[.676,.494]],[[.762,.779],[.874,.734]],[[.196,.843],[.185,.895]]],"project-symbol-2":[[[.045,.074],[.054,.224],[.041,.555],[.049,.736],[.042,.937]],[[.045,.074],[.082,.06],[.151,.053],[.267,.024],[.529,.036],[.709,.019],[.815,.044],[.895,.037]],[[.166,.171],[.265,.182],[.375,.175],[.805,.179]],[[.237,.237],[.22,.262],[.211,.288],[.192,.489],[.206,.813]],[[.807,.182],[.799,.605],[.81,.776],[.802,.806],[.768,.814],[.547,.824],[.427,.812],[.298,.826],[.208,.815]],[[.9,.037],[.918,.092],[.914,.281],[.933,.399],[.913,.597],[.919,.717],[.91,.937]],[[.092,.952],[.126,.974],[.153,.979],[.352,.951],[.472,.959],[.602,.944],[.723,.949],[.905,.939]]],"project-symbol-3":[[[.008,.015],[.156,.041],[.505,.076],[.642,.107],[.665,.12],[.674,.135],[.679,.233]],[[.065,.472],[.398,.367],[.679,.235]],[[.065,.472],[.051,.509],[.054,.536],[.068,.56],[.091,.576],[.384,.645],[.638,.691],[.667,.711],[.679,.748]],[[.493,.322],[.48,.32],[.463,.337]],[[.111,.979],[.361,.872],[.662,.79]],[[.679,.75],[.662,.79]]],"guide-arrow":[[[.766,.085],[.458,.276],[.219,.52],[.039,.822],[.019,.929],[.026,.955],[.043,.98]],[[.623,.022],[.807,.095]],[[.807,.099],[.762,.19],[.758,.249]]],"name-underline":[[[.14,.882],[3.439,.295],[6.654,.097],[6.714,.1],[7.337,.197]],[[6.64,.474],[7.337,.197]]],"free-sketch":[[[.185,.109],[.167,.125]],[[.17,.047],[.18,.066]],[[.228,.006],[.222,.027]],[[.226,.086],[.264,.262],[.281,.268],[.32,.241]],[[.226,.086],[.378,.172],[.38,.191],[.36,.229]],[[.322,.241],[.358,.281]],[[.36,.213],[.385,.258]],[[.007,.467],[.4,.547],[.442,.568]],[[.014,.679],[.027,.724],[.058,.742],[.26,.752],[.417,.784],[.435,.801],[.445,.849]],[[.015,.678],[.152,.645],[.242,.637],[.351,.619],[.45,.614]],[[.385,.259],[.359,.281]],[[.442,.569],[.45,.613]],[[.07,.993],[.41,.869],[.444,.85]]],"booklet-pdf":[[[-2.222,-1.183],[-1.871,-1.21],[-1.316,-1.303],[-.553,-1.352]],[[-1.405,-1.228],[-.709,-1.306],[-.372,-1.4],[-.273,-1.406],[-.19,-1.374]],[[-.644,-1.349],[-.607,-1.331]],[[-.533,-1.354],[-.233,-1.395]],[[-.483,-1.381],[-.479,-1.354]],[[-.445,-1.388],[-.433,-1.361]],[[-.395,-1.395],[-.395,-1.372]],[[-.273,-1.41],[-.266,-1.383]],[[-.206,-1.422],[-.226,-1.397]],[[-.205,-1.422],[-.088,-1.374]],[[-.174,-1.395],[-.198,-1.217],[-.173,-.928],[-.192,-.659],[-.095,1.581]],[[-.156,-1.393],[-.087,-1.355],[.236,-1.274],[.912,-.936]],[[-.032,-1.352],[-.029,-1.332]],[[-.027,-1.331],[.009,-1.332]],[[.043,-1.306],[.899,-.912]],[[.086,-1.316],[.072,-1.293]],[[-2.253,-1.121],[-2.231,-1.079]],[[-2.226,-1.06],[-2.237,-.972]],[[-2.237,-1.036],[-2.206,-1.038]],[[-2.229,-1.036],[-2.216,-.825],[-2.23,-.644],[-2.202,-.333]],[[-2.231,-1.112],[-2.222,-1.042]],[[-2.229,-.78],[-2.222,-.62]],[[-2.159,-1.174],[-2.199,-1.059],[-2.177,-.887]],[[-2.186,-.964],[-2.174,-.833],[-2.195,-.692]],[[-2.177,-.873],[-2.188,-.765]],[[-2.143,-1.148],[-2.057,-1.135]],[[-2.125,-1.18],[-2.122,-1.151]],[[-2.102,-1.144],[-1.867,-1.162]],[[-1.998,-1.146],[-1.366,-1.234]],[[-1.86,-1.162],[-1.831,-1.167]],[[-1.619,-1.2],[-1.488,-1.217]],[[-1.483,-1.217],[-1.457,-1.219]],[[-1.361,-1.234],[-1.339,-1.237]],[[.878,-.912],[.862,-.844],[.861,-.804],[.926,.463]],[[.912,-.936],[.896,-.823],[.924,-.681]],[[-2.22,-.602],[-2.194,-.403],[-2.199,-.232]],[[-2.192,-.272],[-2.167,.15]],[[-2.19,-.737],[-2.177,-.665]],[[-2.175,-.564],[-2.168,-.503]],[[-2.174,-.618],[-2.165,-.462]],[[-2.174,-.611],[-2.165,-.593]],[[-2.168,-.487],[-2.067,.673],[-2.007,1.847]],[[-2.163,-.447],[-2.161,-.39]],[[-2.156,-.37],[-2.145,-.297]],[[-2.145,-.284],[-2.149,-.263]],[[.921,-.701],[.944,-.277]],[[.941,-.329],[.973,.254]],[[-2.167,.134],[-2.127,.54]],[[-2.141,-.112],[-2.134,-.09]],[[.971,.22],[.951,.881],[1.002,1.309],[1.012,1.729],[1.046,2.078]],[[-2.149,.339],[-2.132,.41]],[[-2.149,.296],[-2.14,.326]],[[-2.131,.455],[-2.096,1.109]],[[-2.127,.556],[-2.118,.709]],[[.948,.558],[.912,.775],[.944,1.337],[.974,1.515],[.969,1.715]],[[.919,.445],[.95,.527]],[[-2.127,.816],[-2.105,1.053]],[[-2.105,1.062],[-2.071,1.645]],[[-2.096,1.136],[-2.089,1.516]],[[.921,.865],[.95,.868]],[[.93,.953],[.953,.951]],[[.955,.953],[.933,1.069]],[[.946,1.209],[.942,1.245]],[[-2.071,1.561],[-2.05,1.721],[-2.057,1.852]],[[-2.059,1.672],[-2.062,1.814]],[[-2.005,1.837],[-1.725,1.837],[-1.304,1.75],[-.806,1.705]],[[-.96,1.714],[-.937,1.71]],[[-.91,1.708],[-.883,1.707]],[[-.835,1.712],[-.732,1.683]],[[-.754,1.689],[-.37,1.653]],[[-.668,1.678],[-.648,1.687]],[[-.436,1.658],[-.248,1.622]],[[-.282,1.633],[-.09,1.602]],[[-.136,1.604],[-.163,1.62]],[[-.099,1.554],[-.088,1.601]],[[-.099,1.504],[-.095,1.539]],[[.016,1.628],[.086,1.645]],[[.052,1.637],[.223,1.73]],[[.129,1.674],[.377,1.798]],[[.948,1.31],[.955,1.333]],[[.957,1.416],[.955,1.462]],[[.962,1.679],[.987,1.767],[1.005,2.073]],[[.978,1.592],[.966,1.61]],[[-2.062,1.83],[-2.059,1.852]],[[-1.797,1.825],[-1.691,1.829]],[[-1.682,1.829],[-1.515,1.794]],[[.354,1.791],[.522,1.855],[.863,2.044]],[[.443,1.832],[.474,1.841]],[[.549,1.87],[.564,1.884]],[[.641,1.924],[.652,1.942]],[[.783,1.987],[.993,2.139]],[[.996,1.922],[.998,1.951]],[[1.007,2.074],[1.045,2.08]],[[1.05,1.952],[1.043,1.979]]],birds:[[[.048,.252],[.31,.324],[.42,.39],[.448,.4],[.475,.4],[.517,.377],[.545,.349],[.682,.115],[.713,.078],[.784,.042],[.96,0]],[[2.432,.05],[2.07,.143],[2.023,.16],[1.965,.2],[1.929,.235],[1.881,.299],[1.857,.355]],[[3.297,0],[3.385,.022],[3.427,.05],[3.49,.078],[3.558,.135]],[[3.57,.012],[3.578,.062],[3.561,.135]],[[1.514,.595],[1.425,.605],[1.308,.665],[1.119,.736],[1.088,.759],[1.069,.803]],[[1.579,.276],[1.637,.29],[1.7,.336],[1.746,.354],[1.795,.363],[1.855,.358]],[[2.593,.751],[2.939,.935],[2.965,.945],[2.982,.945],[3.086,.872],[3.19,.811],[3.304,.715],[3.389,.687],[3.51,.617],[3.588,.607]],[[.84,.765],[1.066,.807]]],"rotate-hint":[[[.071,.295],[.169,.209],[.362,.104],[.802,.014],[1.011,.025],[1.257,.069],[1.605,.222]],[[1.439,.073],[1.549,.124],[1.607,.22]],[[1.607,.222],[1.613,.261],[1.602,.287],[1.582,.304],[1.555,.303]],[[.246,.753],[.12,.818],[.03,.9]],[[.03,.9],[.095,.961],[.192,.983]],[[.057,.934],[.627,.986],[1.068,.948],[1.263,.904],[1.532,.768]]],tree:[[[.254,-2.803],[.193,-2.712],[.187,-2.684],[.193,-2.594],[.189,-2.566],[.128,-2.463],[.118,-2.436],[.137,-2.309]],[[.782,-2.769],[.706,-2.615],[.695,-2.578],[.702,-2.54],[.756,-2.378],[.752,-2.309]],[[-.307,-2.656],[-.299,-2.588],[-.241,-2.495],[-.202,-2.382],[.03,-2.092],[.229,-1.565]],[[.139,-2.329],[.15,-2.251],[.125,-2.125],[.13,-2.097],[.163,-2.004],[.157,-1.946]],[[.137,-2.305],[.152,-2.284]],[[.174,-2.53],[.156,-2.514]],[[.744,-2.39],[.733,-1.954]],[[.748,-2.297],[.748,-2.229]],[[1.154,-2.437],[1.108,-2.358],[1.082,-2.327],[.756,-2.052]],[[1.024,-2.297],[.939,-2.19]],[[1.156,-2.437],[1.141,-2.409]],[[.12,-2.082],[.123,-2.046]],[[.152,-2.209],[.125,-2.148]],[[.156,-1.946],[.137,-1.929]],[[.157,-1.944],[.139,-1.927]],[[.739,-1.992],[.67,-1.804],[.562,-1.647],[.541,-1.54]],[[.75,-2.052],[.779,-2.041]],[[.782,-2.052],[.784,-2.027]],[[.909,-2.167],[.884,-2.156]],[[.633,-1.739],[.601,-1.707]]],"booklet-interactive":[[[-1.445,-.95],[.027,-1.436],[.085,-1.45],[1.881,-1.159]],[[-1.404,-.899],[-.594,-1.172],[-.362,-1.291]],[[-.284,-1.314],[-.243,-1.303]],[[-.271,-1.304],[-.116,-1.335]],[[-.207,-1.31],[.024,-1.389],[.135,-1.4],[.244,-1.38]],[[.01,-1.388],[-.095,-1.338]],[[-.026,-1.431],[-.065,-1.41]],[[.014,-1.384],[.001,-.304]],[[.033,-1.44],[.02,-1.352]],[[.15,-1.399],[.186,-1.38]],[[.229,-1.608],[.233,-1.446]],[[.244,-1.435],[.289,-1.267],[.348,-1.172]],[[.257,-1.359],[.297,-1.359]],[[.273,-1.359],[.395,-1.357],[.461,-1.333]],[[.437,-1.327],[.324,-1.092],[.323,-1.054],[.346,-.874]],[[.39,-1.369],[.367,-1.357]],[[.408,-1.357],[.49,-1.315],[.528,-1.303],[.832,-1.285],[.92,-1.261]],[[.458,-1.389],[.493,-1.378]],[[.499,-1.376],[.463,-1.335]],[[.537,-1.569],[.545,-1.465],[.527,-1.384]],[[.544,-1.44],[.533,-1.416]],[[.78,-1.289],[1.066,-1.228],[1.288,-1.219]],[[-1.459,-.938],[-1.503,.412],[-1.472,.64]],[[-1.459,-.938],[-1.404,-.899]],[[-1.404,-.899],[-1.401,-.308],[-1.444,.471],[-1.44,1.101],[-1.417,1.289]],[[-1.364,-.953],[-1.358,-.919]],[[-1.306,-.931],[-1.328,-.921]],[[-1.039,-1.027],[-.836,-1.093]],[[-.79,-1.11],[-.767,-1.114]],[[-.707,-1.14],[-.681,-1.148]],[[-.624,-1.167],[-.647,-1.155]],[[-.515,-1.214],[-.618,-1.168]],[[.346,-.906],[.342,-.755],[.26,-.351],[.246,.093]],[[.318,-1.21],[.352,-1.184]],[[1.207,-1.219],[1.25,-1.229]],[[1.258,-1.229],[1.468,-1.187]],[[1.305,-1.208],[1.669,-1.167]],[[1.488,-1.182],[1.518,-1.168]],[[1.534,-1.167],[1.562,-1.174]],[[1.579,-1.17],[1.743,-1.142]],[[1.709,-1.157],[1.855,-1.123],[1.955,-1.129]],[[1.798,-1.144],[1.826,-1.123]],[[1.923,-1.125],[1.875,.194]],[[1.957,-1.129],[1.959,.051],[1.916,1.23],[1.943,1.689]],[[1.923,-1.033],[1.955,-1.044]],[[1.941,-1.086],[1.947,-1.044]],[[-1.464,-.519],[-1.462,-.476]],[[-1.398,-.345],[-1.398,-.283]],[[-.007,-.517],[-.005,-.495]],[[.016,-.44],[.004,-.172]],[[.301,-.589],[.292,-.461]],[[.331,-.708],[.303,-.6]],[[1.89,-.293],[1.896,-.181]],[[1.904,-.634],[1.89,-.479]],[[1.902,-.412],[1.898,-.385]],[[1.906,-.697],[1.904,-.655]],[[-.009,-.121],[-.02,.457]],[[-.005,.075],[-.014,.1]],[[.008,-.215],[.003,-.023]],[[.271,.108],[.223,.183]],[[.237,.177],[.248,.204]],[[.248,.094],[.271,.108]],[[.25,.041],[.271,.108]],[[1.873,.236],[1.879,.627]],[[1.879,.2],[1.875,.227]],[[1.879,.1],[1.887,.287]],[[1.894,-.023],[1.883,.049]],[[1.89,-.123],[1.888,-.083]],[[1.896,-.166],[1.896,-.142]],[[-1.483,.574],[-1.504,.815],[-1.494,1.308]],[[-.009,.459],[-.016,1.214]],[[-.007,.7],[-.014,.721]],[[1.879,.638],[1.862,1.871]],[[1.872,.555],[1.879,.659]],[[1.883,.325],[1.872,.344]],[[1.877,.413],[1.883,.447]],[[1.883,.468],[1.877,.547]],[[-1.421,1.246],[-1.424,1.901]],[[-.018,1.182],[-.003,1.607]],[[1.881,1.24],[1.913,1.235]],[[-1.492,1.274],[-1.511,1.919],[-1.487,2.058]],[[-1.498,1.712],[-1.492,1.74]],[[-1.496,1.542],[-1.492,1.595]],[[-1.487,1.637],[-1.49,1.689]],[[-1.417,1.408],[-1.428,1.431]],[[-1.423,1.469],[-1.419,1.499]],[[-1.417,1.297],[-1.419,1.359]],[[-.786,1.873],[-.556,1.77],[-.133,1.63],[-.003,1.61]],[[-.456,1.742],[-.481,1.756]],[[-.409,1.725],[-.36,1.707]],[[.031,1.599],[.995,1.711],[1.86,1.873]],[[.033,1.601],[.099,1.599]],[[.173,1.61],[.201,1.61]],[[.252,1.62],[.276,1.625]],[[1.957,1.669],[1.92,1.815],[1.905,1.839],[1.87,1.875]],[[-1.509,1.827],[-1.509,1.941]],[[-1.485,2.059],[-1.426,2.069],[-1.298,2.039]],[[-1.424,1.873],[-1.443,2.073]],[[-1.432,1.926],[-1.44,2.007]],[[-1.338,2.046],[-1.215,2.022]],[[-1.241,2.026],[-.813,1.884],[-.719,1.829]],[[-1.12,1.982],[-1.141,1.993]],[[-.981,1.935],[-.951,1.924]],[[-.828,1.875],[-.932,1.92]],[[-.69,1.818],[-.664,1.812]],[[-.528,1.761],[-.488,1.758]],[[1.683,1.85],[1.704,1.865]],[[1.707,1.865],[1.736,1.854]],[[1.826,1.856],[1.858,1.85]]],"cursor-better":[[[.065,.375],[0,.433]],[[.011,.149],[.047,.218]],[[.222,0],[.2,.076]],[[.215,.291],[.353,.931],[.415,.953],[.556,.855]],[[.215,.291],[.767,.604],[.775,.673],[.702,.811]],[[.564,.855],[.695,1]],[[.702,.753],[.793,.916]],[[.793,.92],[.698,1]]]}};var Ni=(i,t,e,n,s,r,o=14)=>{let a=[];for(let c=0;c<=o;c++){let l=(s+(r-s)*c/o)*Math.PI/180;a.push([i+e*Math.cos(l),t-n*Math.sin(l)])}return a},$f=[[0,1],[0,0],[.38,0],[.54,.12],[.54,.38],[.38,.5],[0,.5]],Zf=Ni(.32,.5,.32,.5,90,450,20),tu={A:[[[0,1],[.3,0],[.6,1]],[[.12,.62],[.48,.62]]],B:[[[0,1],[0,0],[.36,0],[.5,.1],[.5,.38],[.36,.48],[0,.48]],[[.36,.48],[.55,.6],[.55,.88],[.4,1],[0,1]]],C:[Ni(.33,.5,.31,.5,40,320)],D:[[[0,0],[0,1]],[[0,0],[.22,0],...Ni(.22,.5,.34,.5,90,-90).slice(1,-1),[.22,1],[0,1]]],E:[[[.52,0],[0,0],[0,1],[.54,1]],[[0,.5],[.42,.5]]],F:[[[.52,0],[0,0],[0,1]],[[0,.5],[.42,.5]]],G:[Ni(.33,.5,.31,.5,45,335),[[.64,.62],[.64,.5],[.38,.5]]],H:[[[0,0],[0,1]],[[.55,0],[.55,1]],[[0,.5],[.55,.5]]],I:[[[.08,0],[.48,0]],[[.28,0],[.28,1]],[[.08,1],[.48,1]]],J:[[[.5,0],[.5,.74],...Ni(.27,.74,.23,.26,0,-180).slice(1)]],K:[[[0,0],[0,1]],[[.55,0],[0,.62]],[[.18,.46],[.58,1]]],L:[[[0,0],[0,1],[.5,1]]],M:[[[0,1],[0,0],[.33,.62],[.66,0],[.66,1]]],N:[[[0,1],[0,0],[.55,1],[.55,0]]],O:[Zf],P:[$f],Q:[Zf,[[.38,.72],[.68,1.04]]],R:[$f,[[.28,.5],[.58,1]]],S:[[[.55,.13],[.42,0],[.15,0],[.02,.12],[.02,.36],[.15,.46],[.44,.53],[.58,.65],[.58,.88],[.44,1],[.14,1],[0,.88]]],T:[[[0,0],[.6,0]],[[.3,0],[.3,1]]],U:[[[0,0],[0,.7],...Ni(.28,.7,.28,.3,180,360).slice(1),[.56,0]]],V:[[[0,0],[.3,1],[.6,0]]],W:[[[0,0],[.18,1],[.36,.35],[.54,1],[.72,0]]],X:[[[0,0],[.56,1]],[[.56,0],[0,1]]],Y:[[[0,0],[.3,.5],[.6,0]],[[.3,.5],[.3,1]]],Z:[[[0,0],[.56,0],[0,1],[.58,1]]],0:[Ni(.29,.5,.29,.5,90,450,20)],1:[[[.08,.18],[.3,0],[.3,1]],[[.08,1],[.5,1]]],2:[[[.03,.2],[.12,.05],[.3,0],[.48,.06],[.56,.22],[.52,.4],[0,1],[.58,1]]],3:[[[.03,.08],[.2,0],[.42,0],[.55,.12],[.55,.32],[.4,.46],[.2,.47]],[[.4,.46],[.58,.6],[.58,.86],[.42,1],[.18,1],[.02,.9]]],4:[[[.45,1],[.45,0],[0,.7],[.62,.7]]],5:[[[.55,0],[.08,0],[.04,.45],[.2,.38],[.4,.38],[.56,.5],[.58,.8],[.42,1],[.15,1],[.02,.9]]],6:[[[.5,.04],[.32,0],[.12,.1],[.02,.4],[.02,.78],[.15,.98],[.38,1],[.54,.88],[.56,.66],[.42,.52],[.2,.52],[.04,.64]]],7:[[[0,0],[.58,0],[.22,1]]],8:[Ni(.29,.25,.24,.25,90,450,16),Ni(.29,.74,.29,.26,90,450,16)],9:[[[.08,.96],[.26,1],[.46,.9],[.56,.6],[.56,.22],[.43,.02],[.2,0],[.04,.12],[.02,.34],[.16,.48],[.38,.48],[.54,.36]]],"-":[[[.08,.55],[.42,.55]]],".":[[[.2,.94],[.24,1]]],",":[[[.24,.9],[.18,1.1]]],"[":[[[.32,-.06],[.1,-.06],[.1,1.06],[.32,1.06]]],"]":[[[.02,-.06],[.24,-.06],[.24,1.06],[.02,1.06]]],":":[[[.18,.3],[.21,.37]],[[.18,.9],[.21,.97]]],"\u2192":[[[0,.55],[.72,.55]],[[.46,.3],[.72,.55],[.46,.8]]],">":[[[.05,.2],[.5,.55],[.05,.9]]],"/":[[[.5,-.02],[.05,1.02]]],"'":[[[.2,0],[.18,.22]]],"(":[Ni(.42,.5,.32,.56,120,240,10)],")":[Ni(0,.5,.32,.56,60,-60,10)],"\xB7":[[[.16,.5],[.24,.56],[.18,.6],[.14,.53]]],"<":[[[.5,.2],[.05,.55],[.5,.9]]],"\u2190":[[[.72,.55],[0,.55]],[[.26,.3],[0,.55],[.26,.8]]],"@":[[[.46,.56],[.4,.36],[.24,.36],[.18,.56],[.26,.7],[.42,.66],[.46,.56],[.5,.74],[.62,.7],[.68,.48],[.6,.18],[.38,.06],[.14,.14],[.02,.44],[.08,.78],[.3,.96],[.56,.92]]],"&":[[[.58,1],[.1,.38],[.08,.14],[.22,0],[.38,.06],[.4,.24],[.04,.62],[.06,.88],[.24,1],[.44,.92],[.6,.66]]]},Q0=Ma.glyphs,eu=Ma.meta,nu=Math.min(1.8,Math.max(1,eu.weight/.066));function gv(i,t,e,n,{gap:s=.32,r=Math.random,w:o=.06}={}){let a=[],c=eu.gap*Math.min(1.6,Math.max(.8,s/.42)),l=t,h=0;for(let u of String(i)){let d=Q0[u]||Q0[u.toUpperCase()]||Q0[u.toLowerCase()];if(!d&&tu[u.toUpperCase()]&&(d=[tu[u.toUpperCase()]]),!d){l+=n*Math.min(eu.space,.62)*(.9+r()*.15);continue}let f=d[Math.floor(r()*d.length)%d.length],g=Math.max(...f.flat().map(v=>v[0]));h=h*.6+(r()-.5)*.03;let _=1+(r()-.5)*.04,m=(r()-.5)*.03,p=Math.cos(m),y=Math.sin(m),M=g/2,S=(v,E)=>{let x=(v-M)*_,T=(E-.5)*_;return[x,T]=[x*p-T*y,x*y+T*p],[l+(x+M)*n,e+(T+.5+h)*n]};for(let v of f){let E=[];for(let x=0;x<v.length;x++){let[T,U]=v[x];if(x){let[L,C]=v[x-1],k=Math.max(1,Math.round(Math.hypot(T-L,U-C)*8));for(let V=1;V<k;V++)E.push([L+(T-L)*V/k,C+(U-C)*V/k])}E.push([T,U])}a.push({pts:E.map(([x,T])=>S(x,T)),w:o*nu*(.92+r()*.16)})}l+=(g*_+c*(.85+r()*.3))*n}return{strokes:a,width:l-t-c*n}}function wn(i,t,e,n,s={}){return Ke?gv(i,t,e,n,s):_v(i,t,e,n,s)}function _v(i,t,e,n,{gap:s=.32,r=Math.random,w:o=.06,jitter:a=.035}={}){let c=[],l=t,h=0;for(let u of String(i).toUpperCase()){let d=tu[u];if(!d){l+=n*(.5+r()*.1);continue}let f=Math.max(...d.flat().map(T=>T[0]));h=h*.6+(r()-.5)*.08;let g=1+(r()-.5)*.1,_=g*(1+(r()-.5)*.08),m=(r()-.5)*.09,p=.03+(r()-.5)*.06,y=(r()-.5)*a*n,M=(r()-.5)*a*n+h*n,S=Math.cos(m),v=Math.sin(m),E=f/2,x=(T,U)=>{let L=(T-E)*_+p*(1-U),C=(U-.5)*g;return[L,C]=[L*S-C*v,L*v+C*S],[l+(L+E)*n+y,e+(C+.5)*n+M]};for(let T of d){let U=[];for(let F=0;F<T.length;F++){let[Y,W]=T[F];if(F){let[Q,X]=T[F-1],$=Math.max(1,Math.round(Math.hypot(Y-Q,W-X)*5));for(let Z=1;Z<$;Z++)U.push([Q+(Y-Q)*Z/$,X+(W-X)*Z/$])}U.push([Y,W])}if(U.length>1){let F=(Q,X,$)=>[Q[0]+(Q[0]-X[0])*$,Q[1]+(Q[1]-X[1])*$],Y=Math.hypot(U[0][0]-U[1][0],U[0][1]-U[1][1])||1,W=Math.hypot(U.at(-1)[0]-U.at(-2)[0],U.at(-1)[1]-U.at(-2)[1])||1;U[0]=F(U[0],U[1],r()*.05/Y),U[U.length-1]=F(U.at(-1),U.at(-2),(.02+r()*.06)/W)}let L=(r()-.5)*.05,C=r()*6.28,k=(r()-.5)*.025,V=(r()-.5)*.025,D=U.map(([F,Y],W)=>{let Q=U.length>1?W/(U.length-1):0,X=Math.sin(Q*Math.PI)*L,$=Math.sin(Q*9+C)*.006;return x(F+k+X*.6+$,Y+V+X+$)});c.push({pts:D,w:o*(.85+r()*.3)})}l+=(f*_+s*(.8+r()*.4))*n}return{strokes:c,width:l-t-s*n}}function Gc(i,t){let e=[],n="";for(let s of String(i).split(/\s+/))n&&(n+" "+s).length>t?(e.push(n),n=s):n=n?n+" "+s:s;return n&&e.push(n),e}var su={};Mh(su,{ICONS:()=>zs,arrowStrokes:()=>$i,sketchIcon:()=>iu,sketchSVG:()=>Yn,sketchText:()=>oe});var ri=Ma.symbols,Jf=i=>{let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let r of i)for(let[o,a]of r)o<t&&(t=o),a<e&&(e=a),o>n&&(n=o),a>s&&(s=a);return{x0:t,y0:e,x1:n,y1:s,w:n-t,h:s-e}};function Bn(i,t,e,n,s,r=ri[i]){if(!r||!r.length)return null;let o=Jf(r),a=Math.min(n/(o.w||1),s/(o.h||1)),c=t+(n-o.w*a)/2-o.x0*a,l=e+(s-o.h*a)/2-o.y0*a;return r.map(h=>h.map(([u,d])=>[c+u*a,l+d*a]))}function Kf(i,t,e,n,s,r=ri[i]){if(!r||!r.length)return null;let o=Jf(r);return r.map(a=>a.map(([c,l])=>[t+(c-o.x0)/(o.w||1)*n,e+(l-o.y0)/(o.h||1)*s]))}function xv(i,t,e,n,s){let r=e[0]-t[0],o=e[1]-t[1],a=s[0]-n[0],c=s[1]-n[1],l=r*r+o*o||1,h=(r*a+o*c)/l,u=(r*c-o*a)/l;return i.map(d=>d.map(([f,g])=>{let _=f-t[0],m=g-t[1];return[n[0]+h*_-u*m,n[1]+u*_+h*m]}))}function jf(i,t,e,n){let s=ri["guide-arrow"];if(!s)return null;let r=s.reduce((h,u)=>u.length>h.length?u:h,s[0]),o=s.filter(h=>h!==r),a=(h,u)=>Math.hypot(h[0]-u[0],h[1]-u[1]),c=r[0],l=r[r.length-1];return o.length&&Math.min(...o.flat().map(h=>a(h,c)))<Math.min(...o.flat().map(h=>a(h,l)))&&([c,l]=[l,c]),xv(s,c,l,[i,t],[e,n])}var Wc="http://www.w3.org/2000/svg";{let i=document.createElementNS(Wc,"svg");i.setAttribute("width",0),i.setAttribute("height",0),i.style.position="absolute",i.innerHTML=`<filter id="graphite" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="3" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.75" result="m"/>
    <feComposite in="SourceGraphic" in2="m" operator="in"/></filter>`,document.body.appendChild(i)}var yv=i=>"M"+i.map(([t,e])=>`${t.toFixed(2)} ${e.toFixed(2)}`).join("L");function Yn(i,{width:t,height:e,color:n="#2e2d30",weight:s=1.3,seed:r=1,pad:o=3,cls:a=""}={}){let c=pn(r),l=document.createElementNS(Wc,"svg");l.setAttribute("width",Math.ceil(t+o*2)),l.setAttribute("height",Math.ceil(e+o*2)),l.setAttribute("viewBox",`${-o} ${-o} ${t+o*2} ${e+o*2}`),l.setAttribute("class","sk "+a),l.setAttribute("aria-hidden","true");let h=document.createElementNS(Wc,"g");h.setAttribute("filter","url(#graphite)"),l.appendChild(h);let u=[];for(let g of i)for(let _=0;_<2;_++){let m=_?g.pts.map(([y,M])=>[y+(c()-.5)*s*.7,M+(c()-.5)*s*.7]):g.pts;if(m.length<2)continue;let p=document.createElementNS(Wc,"path");p.setAttribute("d",yv(m)),p.setAttribute("pathLength","1"),p.setAttribute("fill","none"),p.setAttribute("stroke",n),p.setAttribute("stroke-linecap","round"),p.setAttribute("stroke-linejoin","round"),p.setAttribute("stroke-width",((g.w||1)*s*(_?.6:1)).toFixed(2)),p.setAttribute("stroke-opacity",_?.45:.9),p.setAttribute("stroke-dasharray","1 1"),h.appendChild(p),u.push({p,pass:_})}let d=Math.max(1,u.length/2),f={svg:l,width:t,height:e,draw(g){return u.forEach(({p:_},m)=>{let p=Math.floor(m/2),y=Math.min(1,Math.max(0,g*d-p));_.setAttribute("stroke-dashoffset",(1-y).toFixed(3))}),f},ink(g){return l.style.opacity=g,f}};return f.draw(1)}function oe(i,t,e={}){let n=wn(i,0,0,t,{r:pn(e.seed||7),w:Ke?1/nu:1,gap:e.gap??.42,jitter:.03});return Yn(n.strokes,{width:n.width,height:t*(Ke?1.5:1.1),weight:e.weight??Math.max(1,t*.11),...e})}var so=(i,t)=>(i()-.5)*t;function vs(i,t,e=.5){return{pts:i.map(([n,s])=>[n+so(t,e),s+so(t,e)])}}var zs={mouse(i,t=3){let e=pn(t),n=[];if(n.push(vs([[7,1],[3.5,2],[2,6],[2,13],[3.5,17.5],[7,19],[10.5,17.5],[12,13],[12,6],[10.5,2],[7,1]],e,.35)),n.push(vs([[2.2,8],[11.8,8]],e,.3),vs([[7,1.2],[7,8]],e,.3)),i==="l")for(let s=0;s<4;s++)n.push(vs([[2.8+s*1.1,7.6],[3.4+s*1.1,2.6+s*.3]],e,.2));return(i==="m"||i==="w")&&n.push(vs([[6.2,3.5],[6.2,6.5],[7.8,6.5],[7.8,3.5],[6.2,3.5]],e,.2)),i==="w"&&n.push(vs([[5.5,-1.5],[7,-3],[8.5,-1.5]],e,.2)),{strokes:n,w:14,h:20}},eraser(i=5){let t=pn(i);return{strokes:[vs([[2,9.5],[8.5,3],[15.5,10],[12.5,13],[5.5,13],[2,9.5]],t,.35),vs([[5.6,6],[12.4,12.8]],t,.3),vs([[.5,13.6],[17.5,13.4]],t,.3)],w:18,h:14}}};if(Ke){let i=(e,n,s,r=0)=>({strokes:(Bn(e,-r,-r,n+r*2,s+r*2)||[]).map(o=>({pts:o})),w:n,h:s}),t={mouse:zs.mouse,eraser:zs.eraser};zs.mouse=(e,n)=>Bn("mouse-draw",0,0,1,1)?i({l:"mouse-draw",m:"mouse-pan",w:"mouse-zoom"}[e],e==="m"?22:14,20,1):t.mouse(e,n),zs.eraser=e=>Bn("erase",0,0,1,1)?i("erase",18,14,1):t.eraser(e)}function iu(i,t={}){return Yn(i.strokes,{width:i.w,height:i.h,weight:1.1,...t})}function $i(i,t,e,n,s=1){if(Ke){let v=jf(i,t,e,n);if(v)return v.map(E=>({pts:E}))}let r=pn(s),o=Math.hypot(e-i,n-t)||1,a=(e-i)/o,c=(n-t)/o,l=-c,h=a,u=(r()<.5?-1:1)*o*(.08+r()*.06),d=Math.max(8,Math.round(o/9)),f=[];for(let v=0;v<=d;v++){let E=v/d,x=Math.sin(E*Math.PI)*u,T=v&&v<d?so(r,2.4):0;f.push([i+(e-i)*E+l*(x+T),t+(n-t)*E+h*(x+T)])}let[g,_]=f[d-1],[m,p]=f[d],y=Math.atan2(p-_,m-g),M=13+r()*5,S=v=>{let E=y+Math.PI+v*(.42+so(r,.12)),x=M*(.85+r()*.3);return{pts:[[m+Math.cos(E)*x,p+Math.sin(E)*x],[m+so(r,1),p+so(r,1)]]}};return[{pts:f},S(1),S(-1)]}var Qf=new URLSearchParams(location.search).get("off"),Xc=new Set((window.SITE_OFF||[]).map(String));Qf&&Qf.split(",").forEach(i=>Xc.add(i.trim()==="17b"?"17.5":i.trim()));var _e=i=>!Xc.has("all")&&!Xc.has(String(i));function tp(){for(let i of Xc)document.body.classList.add("off-"+String(i).replace(".","-"))}var vv="#2f2f33",Mv="#f6f3ec",di=2.2,ui=3.1,ro=.05,Sv=ro*.8+.008,qc=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Mi=i=>Math.min(1,Math.max(0,i)),jn=(i,t,e)=>{let n=Mi((e-i)/(t-i));return n*n*(3-2*n)};function bv(i,t=.85){return new Ks(i,new Us({color:vv,transparent:!0,opacity:t}))}function Ev(i){let t=new Ye;t.add(new De(i,new Xi({color:Mv,roughness:.95,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})));let e=bv(new js(i,15));return e.userData.ink=.85,t.add(e),t}function ru(i={}){let t=new Wn({color:"#ffffff",toneMapped:!1,...i});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
float ph(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(ph(i), ph(i + vec2(1, 0)), f.x), mix(ph(i + vec2(0, 1)), ph(i + vec2(1, 1)), f.x), f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
          vec2 q = floor(vMapUv * vec2(723.0, 1024.0));
          float n = ph(q) * 0.6 + ph(floor(q * 0.5) + 7.0) * 0.4;
          float ink = 1.0 - dot(diffuseColor.rgb, vec3(0.333));
          diffuseColor.rgb *= vec3(0.955, 0.95, 0.94) * (0.93 + 0.1 * n) - ink * 0.06 * (n - 0.5);
          // on screen only: a little paper to look at, cloudy mottling and faint long fibres
          float mot = vn(vMapUv * vec2(9.0, 13.0)) * 0.5 + vn(vMapUv * vec2(38.0, 54.0)) * 0.3 + vn(vMapUv * vec2(150.0, 210.0)) * 0.2;
          float fib = smoothstep(0.82, 1.0, vn(vMapUv * vec2(260.0, 26.0) + vec2(ph(q * 0.01), 0.0)));
          diffuseColor.rgb *= (0.955 + 0.075 * mot) * (1.0 - fib * 0.035);
        #endif`)},t}function wv(){let i=new Ye,t={};for(let l of[-1,1]){let h=new Ye;for(let f=0;f<1;f++){let g=new Wi(di,ui,ro*1.6);g.translate(l*di/2,0,0);let _=Ev(g);_.rotation.y=-l*f*.09,_.position.z=-f*.07,_.userData.k=f,h.add(_)}let u=new vn(di,ui);u.translate(l*di/2,0,ro*.8+.004);let d=new De(u,ru({transparent:!0,opacity:0}));h.add(d),i.add(h),t[l]={pivot:h,plane:d}}let e=new Ye,n=new vn(di,ui);n.translate(di/2,0,0);let s=n.clone(),r=s.attributes.uv;for(let l=0;l<r.count;l++)r.setX(l,1-r.getX(l));let o=new De(n,ru({side:xi})),a=new De(s,ru({side:Mn}));e.add(o,a),e.visible=!1,i.add(e);let c=.62;return{group:i,sides:t,leaf:e,front:o,back:a,setOpen(l){c=l,t[-1].pivot.rotation.y=-l,t[1].pivot.rotation.y=l},get open(){return c},setStack(l){for(let h of[-1,1])t[h].pivot.children.forEach(u=>{u.userData.k&&(u.rotation.y=-h*u.userData.k*.09*l,u.position.z=-u.userData.k*(.02+.05*l))})},setInk(l){i.traverse(h=>{h.isLineSegments&&h.userData.ink!==void 0&&(h.material.opacity=h.userData.ink*l)})}}}function ep(i){let{anchor:t,camera:e,scene:n}=i,s=new Ye;s.position.copy(t);let r=!!i.isMobile?.(),o=()=>innerWidth/innerHeight<.9,a=.22;function c(I,A){let z=Ke&&ri[A>0?"booklet-pdf":"booklet-interactive"];if(z&&z.length)return z.map(Qt=>({pts:Qt,w:.065}));let j=pn(I),st=[],ot=.62,bt=ro*3,Et=new ti(-.12,A,0,"YXZ"),Nt=new $e().setFromEuler(Et),ee=(Qt,lt,It)=>{let Ct=new P(Qt,lt,It).applyQuaternion(Nt);return[Ct.x+Ct.z*.12,-(Ct.y+Ct.z*.22)]};for(let Qt of[-1,1]){let lt=Qt*ot,It=Math.cos(lt),Ct=Math.sin(lt),Ht=(Wt,zt,jt)=>ee(Wt*It+jt*Ct,zt,-Wt*Ct+jt*It);for(let[Wt,zt]of[[0,.075],[1,.045]]){let jt=-Wt*bt*1.6,Ue=jt-bt,ke=Qt*0,Ve=Qt*di,Se=[[ke,-ui/2,jt],[Ve,-ui/2,jt],[Ve,ui/2,jt],[ke,ui/2,jt]].map(([te,tn,en])=>Ht(te,tn,en));for(let te=0;te<4;te++){if(Wt&&te===3)continue;let[tn,en]=[Se[te],Se[(te+1)%4]];st.push({pts:vi(tn[0],tn[1],en[0],en[1],j,.12),w:zt})}if(!Wt){let te=[[Ve,-ui/2,Ue],[Ve,ui/2,Ue]].map(([tn,en,Zn])=>Ht(tn,en,Zn));st.push({pts:vi(Se[1][0],Se[1][1],te[0][0],te[0][1],j,.02),w:.04}),st.push({pts:vi(Se[2][0],Se[2][1],te[1][0],te[1][1],j,.02),w:.04}),st.push({pts:vi(te[0][0],te[0][1],te[1][0],te[1][1],j,.08),w:.04})}}}return st}function l(I){if(Ke&&ri.tree&&ri.tree.length)return ri.tree.map(j=>({pts:j,w:.07}));let A=pn(I),z=[];return(function j(st,ot,bt,Et,Nt){let ee=st+Math.sin(bt)*Et,Qt=ot-Math.cos(bt)*Et;if(z.push({pts:vi(st,ot,ee,Qt,A,.12),w:Math.max(.035,.12-Nt*.018)}),Nt>=5)return;let lt=Nt<1?2:2+(A()<.35?1:0);for(let It=0;It<lt;It++)j(ee,Qt,bt+(It-(lt-1)/2)*(.5+A()*.3)+(A()-.5)*.25,Et*(.66+A()*.12),Nt+1)})(.25,.2,.08,1.3,0),z}let h=(()=>{let I=document.createElement("canvas");I.width=I.height=128;let A=I.getContext("2d"),z=A.createRadialGradient(64,64,4,64,64,64);z.addColorStop(0,"rgba(70,62,52,0.16)"),z.addColorStop(.6,"rgba(70,62,52,0.07)"),z.addColorStop(1,"rgba(70,62,52,0)"),A.fillStyle=z,A.fillRect(0,0,128,128);let j=new us(I);return j.colorSpace=ln,j})(),u=[{id:"pdf",label:"PDF",x:-4.1,z:0},{id:"interactive",label:"INTERACTIVE",x:4.1,z:.9,tag:r?"[DESKTOP VERSION ONLY]":null}].map((I,A)=>{let z=new Ye;z.position.set(I.x,a,I.z);let j=wv();j.setOpen(.62);let st=new Ye;st.add(j.group),z.add(st),z.visible=!1;let ot=new Ye;ot.position.set(I.x,0,I.z);let bt=sn(c(11+A*7,A?-.28:.3),{seed:3+A,a:1});ot.add(bt.group);let Et=null;A===1&&(Et=sn(l(23),{seed:9,a:1}),ot.add(Et.group));let Nt=pn(51+A*9),Qt=wn(I.label,0,0,.34,{r:Nt,w:.045,gap:.6}),lt=Qt.strokes.map(zt=>({...zt,pts:zt.pts.map(([jt,Ue])=>[jt-Qt.width/2,Ue+ui/2+.75])})),It=sn(lt,{seed:31+A,a:1});ot.add(It.group);let Ct=null;if(I.tag){let zt=wn(I.tag,0,0,.26,{r:Nt,w:.035,gap:.45});Ct=sn(zt.strokes.map(jt=>({...jt,pts:jt.pts.map(([Ue,ke])=>[Ue-zt.width/2,ke+ui/2+1.45])})),{seed:41,a:1,color:"#be4632"}),ot.add(Ct.group)}let Ht=new De(new vn(di*2+2.2,(A?7.4:4.6)+1.2).rotateX(-Math.PI/2),new Wn({map:h,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Ht.position.set(0,.008,A?-1.1:.25),Ht.renderOrder=1,ot.add(Ht);let Wt=new De(new vn(di*2+.8,A?7.2:4.4).rotateX(-Math.PI/2),new Wn({visible:!1}));return Wt.position.set(0,.03,A?-1.2:.2),ot.add(Wt),s.add(z,ot),{...I,i:A,holder:z,spin:st,bk:j,sk:ot,book:bt,tree:Et,label:It,tag:Ct,wash:Ht,hit:Wt,k:0,jolt:0,baseY:a}}),d=u[0],f=u[1],g=0;function _(){let I=o();u.forEach((A,z)=>{let j=I?0:A.x,st=I?z?3.4:-5.4:A.z;A.holder.position.set(j+(A===d?g:0),a,st),A.sk.position.set(j+(z&&A.jolt?Math.sin(A.jolt*40)*.12*A.jolt:0),0,st)})}_();let m=(()=>{let I=Ke&&ri.birds&&ri.birds.reduce((bt,Et)=>Et.length>bt.length?Et:bt,ri.birds[0]);if(!I)return null;let A=I.map(bt=>bt[0]),z=I.map(bt=>bt[1]),j=Math.max(...A)-Math.min(...A)||1,st=(Math.max(...A)+Math.min(...A))/2,ot=Math.min(...z);return I.map(([bt,Et])=>[(bt-st)/j,(Et-ot)/j])})(),p=Ke&&ri.tree&&ri.tree.length?Math.min(...ri.tree.flat().map(I=>I[1]))-.7:-3.6,y=new nn,M=lr(.85),S=new De(y,M);S.renderOrder=2,S.frustumCulled=!1,f.sk.add(S);let v=r?.26:1;r&&(f.book.mats.forEach(I=>I.color.set("#3a3a40")),f.tree.mats.forEach(I=>I.color.set("#3a3a40")),M.color.set("#3a3a40"));let E=-1e9,x=-1e9,T=!1,U=i.project.booklet.order,L=Math.ceil(U.length/2),C=null,k={L:I=>I===0?null:U[2*I-1]??null,R:I=>U[2*I]??null,max:()=>L},V={L:I=>C?C.leftPage(I):k.L(I+1),R:()=>null,max:()=>C?C.count-1:L-1},D=k,F=I=>D.L(I),Y=I=>D.R(I),W=new Map;function Q(I,A=!1){if(!I||!mt(I))return null;let z=I;if(!W.has(z)){let j;j=new fs().load(window.THESIS_PAGES[I-1],st=>i.renderer.initTexture?.(st)),j.colorSpace=ln,j.anisotropy=8,W.set(z,j)}return W.get(z)}let X=new Ds(new Uint8Array([255,255,255,255]),1,1);X.needsUpdate=!0;let $=(I,A)=>{let z=I.material.map;I.material.map=A||X,I.material.color.set(A?"#ffffff":"#fffefb"),z||(I.material.needsUpdate=!0)},Z=0,ft=null,Ft=d,J=1;function ut(I){$(Ft.bk.sides[-1].plane,Q(F(I))),$(Ft.bk.sides[1].plane,Q(Y(I))),[F(I+1),Y(I+1),F(I-1<0?0:I-1),Y(I-1<0?0:I-1)].forEach(A=>Q(A))}let At=0,Bt=()=>o()&&Ft===d;function gt(I){let A=Math.tan(Ln.degToRad(e.fov/2)),z=A*e.aspect,j=Math.max(ui/2/.94/A,di/2/.96/z),st=q.clone().add(new P(I*di/2,0,0));return{pos:st.clone().add(new P(0,j,.002)),target:st}}function qt(I){At=I;let A=gt(I);i.flyTo(A.pos,A.target,.7,0)}function Ee(I){if(ft||ht.state!=="open")return;if(!Yt&&Bt()){if(I>0&&At<0&&Y(Z))return qt(1);if(I<0&&At>0&&F(Z))return qt(-1)}let A=Z+I;if(A<0||A>D.max())return;if(Yt)return Ws(A);Bt()&&qt(I>0?F(A)?-1:1:Y(A)?1:-1);let z=Ft.bk;I>0?($(z.front,Q(Y(Z))),$(z.back,Q(F(A),!0)),$(z.sides[1].plane,Q(Y(A)))):($(z.front,Q(Y(A))),$(z.back,Q(F(Z),!0)),$(z.sides[-1].plane,Q(F(A)))),z.leaf.visible=!0,ft={dir:I,to:A,start:performance.now()}}let ht={state:"idle",r:0};setInterval(()=>{if(ht.state!=="open"||Yt||ft)return;let I=F(Z),A=Y(Z),z=Ft.bk;(I&&z.sides[-1].plane.material.map===X&&mt(I)||A&&z.sides[1].plane.material.map===X&&mt(A))&&ut(Z)},400);let Yt=!1,Ae=0,ie=9,Re=ie*148/210,Be=new P(0,0,0),rn=.3,we=new ei({uniforms:{map:{value:null},reveal:{value:0},fade:{value:0},lines:{value:46}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`
      uniform sampler2D map; uniform float reveal, fade, lines; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec3 c = texture2D(map, vUv).rgb;
        float L = floor((1. - vUv.y) * lines);
        float p = reveal * lines - L;                        // how far along this line the pencil is
        float j = (h(vec2(L, floor(vUv.x * 40.))) - .5) * .03;
        float m = clamp((p - vUv.x + j) * 30., 0., 1.);
        float lum = dot(c, vec3(.299, .587, .114));
        float tooth = h(floor(vUv * vec2(900., 1280.)));
        vec3 ink = mix(c, vec3(1.), (1. - lum) * .16 * tooth); // graphite grain on the dark strokes
        gl_FragColor = vec4(mix(vec3(1.), ink, m * fade), 1.);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:ps,premultipliedAlpha:!0}),fi=new vn(Re,ie),ve=new De(fi,we);ve.rotation.x=-Math.PI/2,ve.position.copy(Be).add(new P(-Re/2,.012,0)),ve.visible=!1,ve.renderOrder=2,s.add(ve);let on=va(new Wn({opacity:0,depthTest:!1,side:In})),He=new De(new vn(.706,1),on);He.renderOrder=20,He.visible=!1,He.frustumCulled=!1,n.add(He);let me=null,B=!1,je=0,ue=0,Ne=new Map,wt=new ni,Qe=new Mt(9,9);addEventListener("pointermove",I=>Qe.set(I.clientX/innerWidth*2-1,-(I.clientY/innerHeight)*2+1));let $t=0,Zt=null,R=0,b=new P(0,1,0),H={v:0,to:0,p0:new P,p1:new P,t0:0,s0:.3,s1:.3},at=new yn,rt=new P,pt=new P;function _t(I){let A=1/0,z=-1/0,j=1/0,st=-1/0;for(let ot of I)rt.copy(ot).project(at),A=Math.min(A,rt.x),z=Math.max(z,rt.x),j=Math.min(j,rt.y),st=Math.max(st,rt.y);return{x0:A,x1:z,y0:j,y1:st,w:z-A,h:st-j,cx:(A+z)/2,cy:(j+st)/2}}function et(I,A,z,j){let st=I&&I.userData.box;if(!st)return rn;let ot=ct();at.fov=e.fov,at.aspect=e.aspect,at.near=e.near,at.far=e.far,at.updateProjectionMatrix(),at.position.copy(ot.pos),at.lookAt(ot.target),at.updateMatrixWorld(!0);let bt=s.position,Et=_t([[0,-1],[0,1],[Re,-1],[Re,1]].map(([zt,jt])=>Be.clone().add(new P(zt,0,jt*ie/2)).add(bt))),Nt={x0:Et.x0+Et.w*.42,x1:Math.min(Et.x1+Et.w*.5,.94),y0:Et.y0+Et.h*.16,y1:Et.y1-Et.h*.06};Nt.w=Nt.x1-Nt.x0,Nt.h=Nt.y1-Nt.y0,Nt.cx=(Nt.x0+Nt.x1)/2,Nt.cy=(Nt.y0+Nt.y1)/2;let ee=I.userData.p0||I.position,Qt=I.userData.pivot||Pt;pt.copy(ee).sub(Qt).applyQuaternion(j).add(Qt);let lt=[];for(let zt=0;zt<8;zt++)lt.push(new P(zt&1?st.max.x:st.min.x,zt&2?st.max.y:st.min.y,zt&4?st.max.z:st.min.z).multiply(I.scale).applyQuaternion(j));let It=Math.min(...lt.map(zt=>zt.y)),Ct=Math.max(0,.03-(pt.y+It));pt.y+=Ct,lt.forEach(zt=>zt.add(pt));let Ht=rn,Wt=()=>lt.map(zt=>zt.clone().multiplyScalar(Ht).applyAxisAngle(b,z).add(A).add(bt));for(let zt=0;zt<4;zt++){let jt=_t(Wt()),Ue=Math.min(Nt.w/jt.w,Nt.h/jt.h);Ht=Ln.clamp(Ht*Ue,rn*.15,rn*1.25),jt=_t(Wt()),A.x+=(Nt.cx-jt.cx)*(Re/Et.w),A.z-=(Nt.cy-jt.cy)*(ie/Et.h)}if(C.panelNudge){C.panelNudge.set(0,0,0);let zt=C.panelInfo&&C.panelInfo();if(zt&&zt.on){let jt=_t(Wt()),ke=(mi=>mi.clone().multiplyScalar(Ht).applyAxisAngle(b,z).add(A).add(bt))(zt.center),Ve=zt.size*.706/2*Ht,Se=zt.size/2*Ht,te=_t([[-1,-1],[1,-1],[1,1],[-1,1]].map(([mi,Pa])=>ke.clone().add(new P(mi*Ve,0,Pa*Se)))),tn=Et.w*.04,en=te.x1-(jt.x0-tn),Zn=te.x0-(Et.x0+Et.w*.02),kn=Math.min(Math.max(0,en),Math.max(0,Zn));kn>0&&C.panelNudge.set(-kn*(Re/Et.w)/Ht,0,0).applyAxisAngle(b,-z)}}return Ht}let nt=new be,yt=new be;function N(I,A){let z=new P().crossVectors(b,I);z.lengthSq()<1e-8&&z.set(1,0,0),z.normalize();let j=new P().crossVectors(I,z).normalize();return A.makeBasis(z,j,I)}function it(I,A){A.identity();let z=C.view(I),j=z.pos.clone().sub(z.target).normalize(),st=-Math.atan2(j.x,j.z),ot=ct(),bt=ot.pos.clone().sub(ot.target).normalize().applyAxisAngle(b,-st);return Tt.right.crossVectors(b,bt).normalize(),z.fromRhino?(N(j,nt),N(bt,yt),A.setFromRotationMatrix(yt.multiply(nt.transpose()))):A}let tt=.6,vt=new $e,dt=new $e;function xt(){vt.setFromAxisAngle(b,Tt.yaw),dt.setFromAxisAngle(Tt.right,Tt.pitch),Tt.want.copy(dt).multiply(Tt.base).multiply(vt)}function Gt(I,A){let z=C.view(I),j=z.pos.clone().sub(z.target),st=-Math.atan2(j.x,j.z),ot=z.target.clone();ot.y=0,ot.applyAxisAngle(b,st).multiplyScalar(rn);let bt=Be.clone().add(new P(Re*.95,.01,-ie*.04)).sub(ot),Et=et(mr,bt,st,Tt.want);H.s0=C.group.scale.x,H.s1=Et;let Nt=st-C.group.rotation.y;Nt=Math.atan2(Math.sin(Nt),Math.cos(Nt)),Object.assign(H,{v:C.group.rotation.y,to:C.group.rotation.y+Nt,t0:performance.now(),dur:A?0:900}),H.p0.copy(C.group.position),H.p1.copy(bt)}function ae(I,A,z,j){let st=Be.clone().add(new P(I,0,A)).add(s.position),ot=z/(2*Math.tan(Ln.degToRad(e.fov)/2)),bt=Ln.degToRad(j);return{pos:st.clone().add(new P(0,Math.sin(bt)*ot,Math.cos(bt)*ot)),target:st}}function ct(){let I=ie/.9,A=I*e.aspect,z=-Re-.05*A+A/2;return ae(z,0,I,86)}function Xt(){let I=Math.max(ie/.94,2*Re/.94/e.aspect);return ae(0,0,I,89.9)}let Tt={q:new $e,want:new $e,base:new $e,right:new P(1,0,0),yaw:0,pitch:0,drag:null,holders:[]},Pt=new P(0,4.5,0);i.renderer.domElement.addEventListener("pointerdown",I=>{Yt&&ht.state==="open"&&!ue&&(Tt.drag={x:I.clientX,y:I.clientY,moved:!1})}),addEventListener("pointermove",I=>{if(!Tt.drag)return;let A=I.clientX-Tt.drag.x,z=I.clientY-Tt.drag.y;Tt.drag.x=I.clientX,Tt.drag.y=I.clientY,Math.abs(A)+Math.abs(z)>0&&(Tt.drag.moved=!0),!(!A&&!z)&&(Tt.yaw+=A*.008,Tt.pitch=Ln.clamp(Tt.pitch+z*.006,-tt,tt),xt())}),addEventListener("pointerup",()=>{Tt.drag&&(Tt.drag=null)});let an=new P;function Bi(I){Tt.q.slerp(Tt.want,Math.min(1,I*10));for(let A of Tt.holders){A.userData.p0||(A.userData.p0=A.position.clone());let z=A.userData.pivot||Pt;A.position.copy(A.userData.p0).sub(z).applyQuaternion(Tt.q).add(z);let j=A.userData.box;if(j){let st=1/0;for(let Et=0;Et<8;Et++)an.set(Et&1?j.max.x:j.min.x,Et&2?j.max.y:j.min.y,Et&4?j.max.z:j.min.z).multiply(A.scale).applyQuaternion(Tt.q),st=Math.min(st,an.y);let ot=Math.max(0,.03-(A.position.y+st)),bt=A.userData.lift||0;A.userData.lift=Math.max(ot,bt+(ot-bt)*.25),A.position.y+=A.userData.lift}A.quaternion.copy(Tt.q)}}let mo=0,Gs=(()=>{let I=pn(77),A=Ht=>(I()-.5)*Ht,z=[],j=wn("PRESS",0,0,.17,{r:I,w:Ke?.022:.03,gap:.45});z.push(...j.strokes);let st=.21,ot=.17,bt=.03,Et=.022,Nt=.3,ee=j.width/2-(3*st+2*bt)/2,Qt=(Ht,Wt,zt)=>{let jt=[[Ht+Et,Wt],[Ht+st-Et,Wt],[Ht+st,Wt+Et],[Ht+st,Wt+ot-Et],[Ht+st-Et,Wt+ot],[Ht+Et,Wt+ot],[Ht,Wt+ot-Et],[Ht,Wt+Et]],Ue=[];for(let ke=0;ke<4;ke++){let Ve=jt[ke*2],Se=jt[ke*2+1],te=jt[(ke*2+2)%8];for(let tn=0;tn<5;tn++){let en=tn/5;Ue.push([Ve[0]+(Se[0]-Ve[0])*en+A(.004),Ve[1]+(Se[1]-Ve[1])*en+A(.004)])}Ue.push([Se[0]+(te[0]-Se[0])*.5,Se[1]+(te[1]-Se[1])*.5])}Ue.push([Ht+Et+.02,Wt-.003]),z.push({pts:Ue,w:zt})},lt=(Ht,Wt,zt,jt,Ue)=>{let ke=Ht+st/2,Ve=Wt+ot/2,Se=.05,te=.028,tn=-jt,en=zt,Zn=ke+zt*Se,kn=Ve+jt*Se;z.push({pts:[[ke-zt*Se,Ve-jt*Se],[Zn,kn]],w:Ue},{pts:[[Zn-zt*te+tn*te,kn-jt*te+en*te],[Zn,kn],[Zn-zt*te-tn*te,kn-jt*te-en*te]],w:Ue})},It=Nt+ot+bt;Qt(ee+st+bt,Nt,.014),lt(ee+st+bt,Nt,0,-1,.012),Qt(ee,It,.014),lt(ee,It,-1,0,.012),Qt(ee+st+bt,It,.014),lt(ee+st+bt,It,0,1,.012);let Ct=ee+2*(st+bt);Qt(Ct,It,.024),lt(Ct,It,1,0,.02);for(let Ht=1;Ht<=5;Ht++){let Wt=Ht/6,zt=.018,jt=Ct+zt+(st-2*zt)*Math.max(0,Wt*2-1),Ue=It+zt+(ot-2*zt)*Math.min(1,Wt*2),ke=Ct+zt+(st-2*zt)*Math.min(1,Wt*2),Ve=It+zt+(ot-2*zt)*Math.max(0,Wt*2-1);z.push({pts:[[jt+A(.006),Ue],[ke,Ve+A(.006)]],w:.009})}return{strokes:z,width:j.width}})(),ki=sn(Gs.strokes.map(I=>({...I,pts:I.pts.map(([A,z])=>[A+Re*.96-Gs.width,z+ie/2-.9])})),{seed:78,a:1,color:"#be4632"});ki.group.position.copy(Be),ki.group.position.y+=.012,ki.group.visible=!1,s.add(ki.group);let pi={t0:-1,ink:0};function Ra(I,A){let z=Yt&&ht.state==="open"&&Z===0&&!ue;z&&pi.t0<0&&(pi.t0=I+2600),pi.ink+=((z?1:0)-pi.ink)*Math.min(1,A*(z?6:3)),z?ki.draw(jn(0,1,(I-pi.t0)/1300)):pi.ink<.01&&(pi.t0=-1,ki.draw(0)),ki.ink(pi.ink),ki.group.visible=pi.ink>.01}let Ki=(()=>{let A=[],z=wn("ROTATE.",0,0,.3,{r:pn(91),w:.053,gap:.45});z.strokes.forEach(lt=>A.push({...lt,pts:lt.pts.map(([It,Ct])=>[It-z.width/2,Ct-.15])}));let j=lt=>{let It=[];for(let en=0;en<=14;en++){let Zn=en/14,kn=Zn*Math.PI*.55;It.push([lt*(.78+Math.sin(kn)*.7),.3+lt*(1-Math.cos(kn))*.55+Math.sin(Zn*9)*.006])}let[Ct,Ht]=It[It.length-1],[Wt,zt]=It[It.length-3],jt=Ct-Wt,Ue=Ht-zt,ke=Math.hypot(jt,Ue),Ve=jt/ke,Se=Ue/ke,te=.16,tn=[[Ct-Ve*te-Se*te*.6,Ht-Se*te+Ve*te*.6],[Ct,Ht],[Ct-Ve*te+Se*te*.6,Ht-Se*te-Ve*te*.6]];A.push({pts:It,w:.055},{pts:tn,w:.055})},st=.2,ot=.72,bt=1.36,Et=Ke&&Bn("rotate-hint",-1.4,-.52,2.8,1.1),Nt=Ke&&Bn("mouse-draw",-st,ot,2*st,bt-ot);if(Et?Et.forEach(lt=>A.push({pts:lt,w:.055})):(j(-1),j(1)),Nt)Nt.forEach(lt=>A.push({pts:lt,w:.055}));else{for(let lt of[-1,1]){let It=[];for(let Ct=0;Ct<=16;Ct++){let Ht=-Math.PI/2+lt*(Ct/16)*Math.PI,Wt=Math.cos(Ht),zt=Math.sin(Ht),jt=zt<0?ot+st:bt-st;It.push([Wt*st*-lt*-1*lt,jt+zt*st])}A.push({pts:It,w:.055})}A.push({pts:[[0,ot],[0,ot+.22]],w:.055*.8},{pts:[[-st,ot+.24],[st,ot+.24]],w:.055*.8});for(let lt=0;lt<4;lt++)A.push({pts:[[-st+.03+lt*.035,ot+.2],[-.02,ot+.04+lt*.03]],w:.025})}let ee=sn(A,{seed:93,a:.95,color:"#be4632"}),Qt=.17/.3;return ee.group.scale.setScalar(Qt),ee.group.position.copy(Be).add(new P(Re*.96-Gs.width/2,.014,ie/2-.9-.17-.4-1.36*Qt)),ee.group.visible=!1,s.add(ee.group),{sk:ee,seen:!1,on:!1,t0:-1,ink:0}})();function go(I,A){let z=Ki;Tt.drag&&Tt.drag.moved&&(z.seen=!0);let j=!z.seen&&Yt&&ht.state==="open"&&Z===0&&!ue;j&&!z.on&&(z.on=!0,z.t0=I+2600),j||(z.on=!1),z.ink+=((z.on&&I>z.t0?1:0)-z.ink)*Math.min(1,A*(z.on?6:1.6)),z.on&&z.sk.draw(jn(0,1,(I-z.t0)/1800)),z.sk.ink(z.ink*.9),z.sk.group.visible=z.ink>.01}let _o=new Map,mr=null,ji=1,xo=0;function Ws(I){if(Z=I,it(I,Tt.base),Tt.yaw=0,Tt.pitch=0,xt(),ue){ue=0,je=0,He.visible=!1,me&&(me.visible=!0);let j=ct();i.flyTo(j.pos,j.target,1,0)}Zt=C.leftPage(I),R=performance.now(),C.group.visible||C.update(mo);let A=new Set(Tt.holders.filter(j=>j.visible));C.setSpread(I);let z=Tt.holders.find(j=>j.visible&&!A.has(j));z&&_o.set(I,z),mr=_o.get(I)||z||mr,Gt(I,!C.group.visible),C.group.visible=!0}let Nn=document.createElement("div");Nn.id="reading-ui",Nn.innerHTML='<button class="prev" aria-label="previous"></button><button class="next" aria-label="next"></button>',Nn.querySelector(".prev").appendChild(oe("<",26,{seed:31,weight:1.8}).svg),Nn.querySelector(".next").appendChild(oe(">",26,{seed:37,weight:1.8}).svg),document.body.appendChild(Nn),Nn.querySelector(".prev").addEventListener("click",()=>Ee(-1)),Nn.querySelector(".next").addEventListener("click",()=>Ee(1));let _h=[["concept",null],["name vs nature",1],["public buildings as enclosed public spaces",3],["agents of experience",5],["senseless requisites",7],["inclusion through indifference",9],["thresdoesn\u2019thold",11],["cities for who?",13],["accessibility vs relevancy",17],["\u201Cperekhadnoi\u201D",21],["bellinzona bathhouse",23],["bundle space",25],["project",null],["sakanela street library",29],["swing, swept",31],["in remembrance",33],["new path unlocked",35],["masterplan",37],["pulling the curtains",39],["hill climb",41],["program breakdown",43],["section 1-1",45],["bibliography",47]],Qi=()=>Math.max(.74,Math.min(1,innerHeight/960)),ws=document.createElement("nav");ws.className="bs-bar",ws.setAttribute("aria-label","pages"),Nn.appendChild(ws);let yo=(I,A,z,j,st)=>{let ot=document.createElement("button");return ot.type="button",ot.className=z,ot.setAttribute("aria-label",j),ot.appendChild(oe(I,A,{seed:st}).svg),ws.appendChild(ot),ot},xh=yo("\u2190 back",Math.round(15*Qi()),"bs-prev","previous page",141),vo=document.createElement("div");vo.className="bs-tally",ws.appendChild(vo);let Ca=yo("next \u2192",Math.round(15*Qi()),"bs-next","next page",143),w=yo("contents",Math.round(12*Qi()),"bs-tocb","contents",145),O=document.createElement("div");O.className="bs-toc",O.setAttribute("aria-label","contents"),Nn.appendChild(O);let K=null;_h.forEach(([I,A],z)=>{if(A===null){K=document.createElement("ol"),O.appendChild(K);let ot=document.createElement("li");ot.className="hd",ot.appendChild(oe(I,Math.round(11*Qi()),{seed:150+z,color:"#8a847a"}).svg),K.appendChild(ot);return}let j=document.createElement("li"),st=document.createElement("button");st.type="button",st.className="ch",st.setAttribute("aria-label",`${I}, page ${A}`),st.appendChild(oe(`${I}  ${A}`,Math.round(12*Qi()),{seed:160+z}).svg),st.addEventListener("click",()=>{if(O.classList.remove("on"),ht.state==="open")if(Yt){let ot=_n(A+3);ot!==null&&ot!==Z&&Ws(ot)}else{let ot=Ie(A+3);ot!==null&&Ze(ot)}}),j.appendChild(st),K.appendChild(j)}),xh.addEventListener("click",()=>Ee(-1)),Ca.addEventListener("click",()=>Ee(1)),w.addEventListener("click",()=>O.classList.toggle("on")),addEventListener("pointerdown",I=>{O.classList.contains("on")&&!O.contains(I.target)&&!w.contains(I.target)&&O.classList.remove("on")});let G=null;i.renderer.domElement.addEventListener("pointerdown",I=>{I.pointerType!=="mouse"&&ht.state==="open"&&!Yt&&(G={x:I.clientX,y:I.clientY,t:performance.now()})}),i.renderer.domElement.addEventListener("pointerup",I=>{if(!G)return;let A=I.clientX-G.x,z=I.clientY-G.y,j=performance.now()-G.t<600;G=null,Math.abs(A)>40&&Math.abs(A)>Math.abs(z)?Ee(A<0?1:-1):Math.hypot(A,z)<12&&j&&Ee(I.clientX>innerWidth/2?1:-1)}),addEventListener("keydown",I=>{ht.state==="open"&&(I.key==="ArrowRight"&&Ee(1),I.key==="ArrowLeft"&&Ee(-1))});let q=new P;function St(){return C||!window.ThesisSpreads||(C=window.ThesisSpreads.createSpreadDeck(ys,{fov:e.fov,aspect:e.aspect}),C.group.scale.setScalar(rn),C.group.visible=!1,s.add(C.group),C.group.traverse(I=>{I.isMesh&&I.geometry.parameters&&Math.abs(I.geometry.parameters.width-.706)<1e-4&&(me=I)}),me&&va(me.material),Tt.holders=C.group.children.filter(I=>I.isGroup&&I!==(me&&me.parent))),C}let Ot=i.project.pageCount||52,mt=I=>!!(window.THESIS_PAGES&&window.THESIS_PAGES[I-1]),Dt=()=>{let I=0;for(let A=1;A<=Ot;A++)mt(A)&&I++;return I},Vt=()=>[1,3,4,5,6].every(mt),Kt=null,pe=I=>new Promise(A=>{Kt=i.waiting(),(function z(){if(ht.state==="cancel"){Kt.close(),A(!1);return}if(I()){Kt.ready().then(A);return}let j=i.downloads.status(),st=ot=>(ot/1e6).toFixed(1);if(j.failed){Kt.fail(()=>{i.downloads.retry(),z()});return}Kt.count(`${st(j.got)} / ${st(j.total)} mb`),setTimeout(z,150)})()});async function kt(I){if(ht.state!=="idle")return;if(r&&I===f){I.jolt=1;return}i.downloads.first();let A=()=>I===f?Dt()===Ot&&i.downloads.status().done&&!!window.ThesisSpreads:Vt();if(!A()){ht.state="wait";let j=await pe(A);if(ht.state="idle",!j||!A())return}if(Ft=I,D=I===f?V:k,document.body.classList.add("reading"),I===f&&St()){ht.state="in",Z=0,Yt=!0;let j=ct();await i.flyTo(j.pos,j.target,2.6,3),ht.state="open",Ws(0);return}ht.state="in",Z=0,ut(0),U.forEach((j,st)=>j&&setTimeout(()=>Q(j),120+st*40)),I.holder.updateMatrixWorld(!0),I.holder.getWorldPosition(q),q.y=t.y+a,I===d&&(q.x-=g*s.getWorldScale(new P).x);let z=fe();await i.flyTo(z.pos,z.target,1.5,0),ht.state="open",Bt()&&qt(F(0)?-1:1)}function fe(){let I=Math.tan(Ln.degToRad(e.fov/2)),A=Math.max(ui/2/.9/I,di/.92/(I*e.aspect));return{pos:q.clone().add(new P(0,A,.002)),target:q.clone()}}function Ze(I){if(ft||ht.state!=="open"||Yt||I===Z)return;let A=I>Z?1:-1,z=Ft.bk;A>0?($(z.front,Q(Y(Z))),$(z.back,Q(F(I),!0)),$(z.sides[1].plane,Q(Y(I)))):($(z.front,Q(Y(I))),$(z.back,Q(F(Z),!0)),$(z.sides[-1].plane,Q(F(I)))),Bt()&&qt(F(I)?-1:1),z.leaf.visible=!0,ft={dir:A,to:I,start:performance.now()}}let Pe=[[89.5,1],[108.5,3],[127.5,5],[146.5,7],[165.5,9],[184.5,11],[203.5,13],[222.5,17],[241.5,21],[260.5,23],[279.5,25],[323.2,29],[342.2,31],[361.2,33],[380.2,35],[399.2,37],[418.2,39],[437.2,41],[456.2,43],[475.2,45],[512,47]].map(([I,A])=>({f:(I+5)/595.28,pdf:A+3})),Ie=I=>{let A=U.indexOf(I);return A<0?null:A%2?(A+1)/2:A/2},_n=I=>{let A=null;for(let z=0;z<=D.max();z++){let j=F(z);if(j===I)return z;j&&j<I&&(A=z)}return A},Rt=null,We=document.createElement("div");We.id="toc-line",document.body.appendChild(We);let ge=document.createElement("div");ge.id="page-tally",vo.appendChild(ge);function zi(I){if(Rt=null,!_e(37)||ht.state!=="open"||ft)return null;if(Yt){if(ue||Zt!==null||!ve.visible||we.uniforms.reveal.value<.6||F(Z)!==3)return null;let A=I.intersectObject(ve)[0];if(!A||!A.uv)return null;let z=1-A.uv.y,j=Pe.find(st=>Math.abs(st.f-z)<.017);return j&&A.uv.x>.08&&A.uv.x<.95&&(Rt={e:j,pl:ve,sd:0}),Rt}for(let A of[1,-1]){let z=Ft.bk.sides[A].plane;if((A>0?Y(Z):F(Z))!==3)continue;let st=I.intersectObject(z)[0];if(!st||!st.uv)continue;let ot=1-st.uv.y,bt=Pe.find(Et=>Math.abs(Et.f-ot)<.017);bt&&st.uv.x>.08&&st.uv.x<.95&&(Rt={e:bt,pl:z,sd:A})}return Rt}function Rn(){if(!Rt){We.classList.remove("show");return}let I=Rt.pl,A=I.geometry.parameters,z=(.5-Rt.e.f)*A.height-.004*A.height,j=Rt.sd*A.width/2,st=I===ve?.002:ro*.8+.006,ot=new P(j-.42*A.width,z,st),bt=new P(j+.44*A.width,z,st);I.localToWorld(ot),I.localToWorld(bt),ot.project(e),bt.project(e);let Et=(ot.x*.5+.5)*innerWidth,Nt=(-ot.y*.5+.5)*innerHeight,ee=(bt.x*.5+.5)*innerWidth,Qt=Math.round(Math.abs(ee-Et));if(We.dataset.w!==String(Qt)){We.dataset.w=Qt,We.textContent="";let lt=[];for(let It=0;It<=14;It++)lt.push([It/14*Qt,Math.sin(It*1.7)*1.2+It/14*1.5]);We.appendChild(Yn([{pts:lt},{pts:lt.slice(8).map(([It,Ct])=>[It,Ct+2.2])}],{width:Qt,height:6,weight:1.3,color:"#be4632",seed:5}).svg)}We.style.transform=`translate(${Math.min(Et,ee).toFixed(1)}px, ${Nt.toFixed(1)}px)`,We.classList.add("show")}let gr=(()=>{let I=document.createElement("div");I.id="toc-click",document.body.appendChild(I);let A=200,z=74,j=4,st=document.createElement("div"),ot=oe("click!",22,{seed:73,weight:2.1,color:"#be4632"});ot.svg.style.left="0px",ot.svg.style.top=`${j}px`,st.appendChild(ot.svg);let bt=Yn($i(ot.width+12,j+18,A-4,z-10,77),{width:A,height:z,pad:0,weight:1.7,color:"#be4632",seed:79});st.appendChild(bt.svg);let Et=document.createElement("div"),Nt=oe("jump",22,{seed:73,weight:2.1,color:"#be4632"});Nt.svg.style.left=`${A-Nt.width}px`,Nt.svg.style.top=`${j}px`,Et.appendChild(Nt.svg);let ee=Yn($i(A-Nt.width-12,j+18,4,z-10,77),{width:A,height:z,pad:0,weight:1.7,color:"#be4632",seed:79});Et.appendChild(ee.svg),I.append(st,Et);let Qt=document.createElement("div");Qt.id="next-note",document.body.appendChild(Qt);let lt=oe("next",22,{seed:75,weight:2.1,color:"#be4632"}),It=150,Ct=130;lt.svg.style.left="0px",lt.svg.style.top=`${Ct-34}px`,Qt.appendChild(lt.svg);let Ht=Yn($i(lt.width*.75,Ct-40,It-8,6,83),{width:It,height:Ct,pad:0,weight:1.7,color:"#be4632",seed:85});return Qt.appendChild(Ht.svg),Qt.style.width=`${It}px`,Qt.style.height=`${Ct}px`,I.style.width=`${A}px`,I.style.height=`${z}px`,{el:I,L:st,Rt:Et,v:{L:[ot,bt],R:[Nt,ee]},BW:A,BH:z,t0:0,on:!1,nx:Qt,nv:[lt,Ht],NW:It,NH:Ct}})();function Hi(I){let A=gr,z=!Bt()&&Ft===d&&!Yt&&!ft&&Y(Z)===3,j=Yt&&!ue&&Zt===null&&ve.visible&&F(Z)===3&&we.uniforms.reveal.value>.6,st=_e(37)&&!r&&ht.state==="open"&&(z||j);if(st&&!A.on&&(A.on=!0,A.t0=I+350,A.inter=j,A.L.style.display=j?"none":"",A.Rt.style.display=j?"":"none"),!st&&A.on&&(A.on=!1),!A.on){A.el.style.opacity!=="0"&&(A.el.style.opacity="0"),A.nx.style.opacity!=="0"&&(A.nx.style.opacity="0");return}if(A.inter){let Se=Nn.querySelector(".next").getBoundingClientRect(),te=(I-A.t0)/1e3-.9;A.nv[0].draw(Mi(te/.5)),A.nv[1].draw(Mi((te-.4)/.45)),A.nx.style.opacity=te>0?"0.85":"0",A.nx.style.transform=`translate(${(Se.left+Se.width/2-A.NW+4).toFixed(1)}px, ${(Se.bottom+14).toFixed(1)}px)`}else A.nx.style.opacity!=="0"&&(A.nx.style.opacity="0");let ot=(I-A.t0)/1e3,[bt,Et]=A.inter?A.v.R:A.v.L;bt.draw(Mi(ot/.6)),Et.draw(Mi((ot-.45)/.45)),A.el.style.opacity=ot>0?"0.85":"0";let Nt=A.inter?ve:Ft.bk.sides[1].plane,ee=Nt.geometry.parameters,Qt=Pe[2],lt=A.inter?.002:ro*.8+.006,It=A.inter?0:ee.width/2,Ct=A.inter?1:-1,Ht=new P(It+Ct*.47*ee.width,(.5-Qt.f)*ee.height-.004*ee.height,lt),Wt=new P(It-Ct*.47*ee.width,Ht.y,lt);Nt.localToWorld(Ht),Nt.localToWorld(Wt),Ht.project(e),Wt.project(e);let zt=(Ht.x*.5+.5)*innerWidth,jt=(-Ht.y*.5+.5)*innerHeight,Ue=(Wt.x*.5+.5)*innerWidth,ke=Math.max(.6,Math.min(1.6,Math.abs(Ue-zt)/400)),Ve=A.inter?zt:zt-A.BW*ke;A.el.style.transform=`translate(${Ve.toFixed(1)}px, ${(jt-(A.BH-10)*ke).toFixed(1)}px) scale(${ke.toFixed(3)})`}let ts=(I,A,z,j)=>I.some(st=>st.some((ot,bt)=>{let Et=st[bt-1];if(!Et)return Math.hypot(ot[0]-A,ot[1]-z)<j;let Nt=ot[0]-Et[0],ee=ot[1]-Et[1],Qt=Nt*Nt+ee*ee||1,lt=Math.max(0,Math.min(1,((A-Et[0])*Nt+(z-Et[1])*ee)/Qt));return Math.hypot(Et[0]+Nt*lt-A,Et[1]+ee*lt-z)<j})),Me=(()=>{let I=document.createElement("div");I.id="hover-note",document.body.appendChild(I);let A=300,z=210,j=oe("hover",30,{seed:87,weight:2.1,color:"#be4632"});j.svg.style.left="0px",j.svg.style.top=`${z-52}px`,I.appendChild(j.svg);let st=$i(j.width*.72,z-52,A-6,6,89),ot=st.map(Nt=>Nt.pts),bt=Yn(st,{width:A,height:z,pad:0,weight:1.9,color:"#be4632",seed:91});I.appendChild(bt.svg),I.style.width=`${A}px`,I.style.height=`${z}px`;let Et={el:I,word:j,ar:bt,W:A,H:z,on:!1,t0:0,seen:!1,first:-1};return addEventListener("pointermove",Nt=>{if(!Et.on||Et.seen)return;let ee=I.getBoundingClientRect(),Qt=ee.width/A,lt=(Nt.clientX-ee.left)/Qt,It=(Nt.clientY-ee.top)/Qt,Ct=j.svg.getBoundingClientRect();(Nt.clientX>Ct.left-6&&Nt.clientX<Ct.right+6&&Nt.clientY>Ct.top-6&&Nt.clientY<Ct.bottom+6||ts(ot,lt,It,12/Qt))&&(Et.seen=!0)},{passive:!0}),Et})();function xn(I){let A=Me;ue&&Yt&&(A.seen=!0);let z=Yt&&ht.state==="open"&&!ft&&!!Du();z&&A.first<0&&(A.first=Z);let j=_e(37)&&!r&&!A.seen&&z&&!ue&&Z===A.first;if(j&&!A.on&&(A.on=!0,A.t0=I+500),!j&&A.on&&(A.on=!1),!A.on){A.el.style.opacity!=="0"&&(A.el.style.opacity="0");return}let st=(I-A.t0)/1e3;A.word.draw(Mi(st/.6)),A.ar.draw(Mi((st-.45)/.45)),A.el.style.opacity=st>0?"0.9":"0";let ot=me.geometry.parameters,bt=new P(-ot.width*.56,-ot.height*.56,.002),Et=new P(-ot.width*.56,ot.height*.56,.002);me.localToWorld(bt),me.localToWorld(Et),bt.project(e),Et.project(e);let Nt=(bt.x*.5+.5)*innerWidth,ee=(-bt.y*.5+.5)*innerHeight,Qt=(-Et.y*.5+.5)*innerHeight,lt=Math.max(.55,Math.min(1.25,Math.abs(ee-Qt)/260));A.el.style.transform=`translate(${(Nt-(A.W-6)*lt).toFixed(1)}px, ${(ee-6*lt).toFixed(1)}px) scale(${lt.toFixed(3)})`}let Qn="";function Xe(){let I=_e(37)&&ht.state==="open",A="";if(I)if(Yt)A=`${Z+1} / ${D.max()+1}`;else{let z=F(Z),j=Y(Z);A=`${(At<0?z:At>0?j:j||z)||1} / ${Ot}`}A!==Qn&&(Qn=A,ge.textContent="",A&&ge.appendChild(oe(A,Math.round(13*Qi()),{seed:43,color:"#6d685f"}).svg)),ge.classList.toggle("show",!!A)}function un(){C&&(C.group.visible=!1),Yt=!1,Zt=null,ve.visible=!1,B=!1,je=0,ue=0,He.visible=!1}async function wi(){ht.state="out",At=0,un(),document.body.classList.remove("reading"),Ft.bk.leaf.visible=!1,ft=null,await i.flyTo(Mo.pos,Mo.target,1.5,0),ht.state="idle"}let dn=null,Mo={lift:0,dur:1.7,get target(){return t.clone().add(new P(0,0,o()?-.2:-.3))},get pos(){let I=Math.tan(Ln.degToRad(e.fov/2)),A=I*e.aspect,z=o()?Math.max(10.2/I,3.9/A):Math.max(5.4/I,8.6/A);return this.target.add(new P(0,z,z*.02))}},Cu=performance.now(),yh=0,Pu=new P,Iu=new $e,vh=new P,Gp=new $e().setFromEuler(new ti(-Math.PI/2,0,0)),Lu=new P;function Du(){return me&&me.parent.visible&&me.material.opacity>.6&&me.material.map}function Wp(I){Yt&&ht.state==="open"&&!(Tt.drag&&Tt.drag.moved)?(wt.setFromCamera(Qe,e),ue?B=je<.95||He.visible&&wt.intersectObject(He).length>0:B=je<.05&&!!Du()&&wt.intersectObject(me).length>0):B=!1;let A=B?1:0;if(je+=(A-je)*Math.min(1,I*2.5),A!==ue){ue=A;let st=A?Xt():ct();i.flyTo(st.pos,st.target,1,0)}let z=1-jn(.05,.6,je);if(z<.999)for(let st of C.group.children)st.traverse(ot=>{if(!(ot===me||!ot.material))for(let bt of Array.isArray(ot.material)?ot.material:[ot.material])Ne.has(bt)||(Ne.set(bt,bt.opacity),bt.transparent||(bt.transparent=!0,bt.needsUpdate=!0),bt.opacity*=z)});if(je<.003||!me){He.visible=!1,me&&(me.visible=!0);return}me.updateMatrixWorld(!0),me.matrixWorld.decompose(Pu,Iu,vh),Lu.copy(Be).add(new P(Re/2,.05,0)).applyMatrix4(s.matrixWorld);let j=qc(je);He.position.lerpVectors(Pu,Lu,j),He.quaternion.slerpQuaternions(Iu,Gp,j),He.scale.setScalar(vh.y+(ie-vh.y)*j),on.map=me.material.map,on.opacity=me.material.opacity,on.needsUpdate=on.userData.m!==on.map,on.userData.m=on.map,He.visible=!0,me.visible=!1}return{object:s,view:Mo,onPaper:!0,cursor(){return!Yt||ht.state!=="open"?null:Tt.drag?"rotate":B||ue||dn==="toc"?null:"rotate"},busy:()=>performance.now()-x<1200,resize(){if(_e(28))if(_(),ht.state==="open")if(Yt){let I=ue?Xt():ct();i.flyTo(I.pos,I.target,.35,0)}else if(Bt())qt(At||(F(Z)?-1:1));else{At=0;let I=fe();i.flyTo(I.pos,I.target,.35,0)}else ht.state==="idle"&&i.flyTo(Mo.pos,Mo.target,.35,0)},enter(){E=performance.now(),T=!0},leave(){x=performance.now(),T=!1},back(){return ht.state==="wait"?(ht.state="cancel",Kt?.close(),!1):ht.state==="open"?(wi(),!0):ht.state!=="idle"&&ht.state!=="cancel"},hover(I){if(dn=null,ht.state==="open"&&Yt)return!B&&zi(I)?(dn="toc",!0):B;if(ht.state==="open")return zi(I)?(dn="toc",!0):(I.intersectObject(Ft.bk.sides[1].plane).length?dn="next":I.intersectObject(Ft.bk.sides[-1].plane).length&&(dn="prev"),!!dn);if(ht.state!=="idle"||!T||performance.now()-E<1600)return!1;for(let A of u)!(r&&A===f)&&I.intersectObject(A.hit).length&&(dn=A);return!!dn},click(I){if(this.hover(I),Yt&&dn==="toc"&&Rt&&!r){let A=_n(Rt.e.pdf);Rt=null,A!==null&&A!==Z&&Ws(A);return}if(!(Yt||r&&ht.state==="open")){if(r&&ht.state==="idle"&&I.intersectObject(f.hit).length){f.jolt=1;return}if(dn==="toc"&&Rt){let A=Ie(Rt.e.pdf);if(Rt=null,A!==null)return Ze(A)}if(dn==="next")return Ee(1);if(dn==="prev")return Ee(-1);if(dn===d||dn===f)return kt(dn)}},update(I,A,z){let j=Math.min(.1,(A-Cu)/1e3);Cu=A,mo=I;let st=ht.state==="in"||ht.state==="open"?1:0;ht.r+=(st-ht.r)*Math.min(1,j*2.2);let ot=ht.r;if(Ae+=((Yt?1:0)-Ae)*Math.min(1,j*3),Yt&&Zt!==null){let lt=ve.visible?Mi((A-R)/400):1;we.uniforms.fade.value=1-lt,lt>=1&&(we.uniforms.map.value=Q(Zt),Zt=null,$t=A+250,we.uniforms.fade.value=1,ve.visible=!0)}if(ve.visible&&Zt===null&&(we.uniforms.reveal.value=Mi((A-$t)/3200)),Yt||(ve.visible=!1),Ra(A,j),go(A,j),C&&C.group.visible){let lt=H.dur?qc(Mi((A-H.t0)/H.dur)):1;C.group.rotation.y=H.v+(H.to-H.v)*lt,C.group.position.lerpVectors(H.p0,H.p1,lt),C.group.scale.setScalar(H.s0+(H.s1-H.s0)*lt)}let bt=(A-E)/1e3,Et=(A-x)/1e3,Nt=1-jn(0,.55,ot);if(T){let lt=jn(.15,.75,bt),It=1-.25*Math.abs(Math.sin(bt*47))*(lt>0&&lt<1?1:0);i.markInk?.((1-lt)*It,1-lt),u.forEach((Ct,Ht)=>{let Wt=.85+Ht*.35,zt=z.hovered&&dn===Ct?1:0;Ct.k+=(zt-Ct.k)*.1;let jt=(.78+.22*Ct.k)*(Ht?v:1);Ct.book.draw(jn(Wt,Wt+1.1,bt)*Nt),Ct.book.ink(jt),Ct.tree?.draw(jn(Wt+.9,Wt+1.9,bt)*Nt),Ct.tree?.ink(jt),Ct.label.draw(jn(Wt+.8,Wt+1.5,bt)*Nt),Ct.label.ink(jt),Ct.tag?.draw(jn(Wt+1.3,Wt+1.9,bt)*Nt),Ct.wash.material.opacity=Ct.k*Nt,Ct.sk.scale.setScalar(1+.015*Ct.k),Ct.jolt=Math.max(0,Ct.jolt-j*2.2)}),M.opacity=.85*jn(2.9,3.5,bt)*Nt*v}else{let lt=jn(0,.45,Et);i.markInk?.(jn(.35,.8,Et),jn(.35,1.1,Et)),u.forEach(It=>{It.book.draw(1-lt),It.tree?.draw(1-lt),It.label.draw(1-lt),It.tag?.draw(1-lt),It.wash.material.opacity=0}),M.opacity*=.8}let ee=Ft===d&&!Bt()&&(ft?ft.to===0:Z===0)?1:0;J=ht.state==="open"?J+(ee-J)*Math.min(1,j*5):ee;let Qt=qc(Mi(J));g=-di/2*Qt;for(let lt of u){let It=lt===Ft&&Ft!==f?ot:0,Ct=lt===d?Qt:0;lt.holder.position.set(0,a,o()?-1:0),lt.holder.rotation.x=-Math.PI/2,lt.spin.rotation.set(0,0,0),lt.bk.setOpen(.015),lt.bk.setStack(0),lt.bk.setInk(.15*jn(.4,1,It));let Ht=lt===Ft&&ft&&(Z===0||ft.to===0)&&lt===d&&!Bt();for(let Wt of[-1,1])lt.bk.sides[Wt].plane.material.opacity=jn(.45,1,It)*(Wt<0?Ht?0:1-Ct:1);lt.bk.sides[-1].pivot.visible=Ct<.98,lt.holder.scale.setScalar(1),lt.holder.visible=It>.4}yh+=j;{let lt=[],It=[];for(let Ct=0;Ct<3;Ct++){let Ht=.5+Ct*.12,Wt=yh*Ht+Ct*2.1,zt=.7+Ct*.35,jt=.3+Math.sin(Wt)*zt*1.3,Ue=p+Math.cos(Wt)*zt*.7,ke=Math.cos(Wt),Ve=-Math.sin(Wt)*.55,Se=Math.hypot(ke,Ve),te=ke/Se,tn=Ve/Se,en=-tn,Zn=te,kn=.1+Math.sin(yh*(8+Ct)+Ct)*.08,mi=.22;m?ya(m.map(([Pa,Xp])=>{let Nu=Xp*kn/.1;return[jt+en*Pa*2*mi-te*Nu*mi*2,Ue+Zn*Pa*2*mi-tn*Nu*mi*2]}),.05,.02,lt,It,!1):ya([[jt+en*mi-te*kn,Ue+Zn*mi-tn*kn],[jt,Ue],[jt-en*mi-te*kn,Ue-Zn*mi-tn*kn]],.05,.02,lt,It,!1)}y.setAttribute("position",new Oe(lt,3)),y.setAttribute("grain",new Oe(It,2))}if(_(),Nn.classList.toggle("show",ht.state==="open"),ht.state!=="open"&&O.classList.remove("on"),ht.state!=="open"&&(Rt=null),Rn(),Xe(),Hi(A),xn(A),ft){let lt=Ft.bk,It=Mi((A-ft.start)/750),Ct=qc(It),Ht=lt.open,Wt=ft.dir>0?Ht:-Math.PI-Ht,zt=ft.dir>0?-Math.PI-Ht:Ht;lt.leaf.rotation.y=Wt+(zt-Wt)*Ct,lt.leaf.position.z=Sv+Math.sin(Math.PI*Ct)*.05,It>=1&&(Z=ft.to,ut(Z),lt.leaf.visible=!1,ft=null)}if(C&&C.group.visible){Bi(j),Ne.forEach((It,Ct)=>{Ct.opacity=It}),Ne.clear(),C.update(I,e,{width:innerWidth,height:innerHeight});let lt=Tt.drag&&Tt.drag.moved||Tt.q.angleTo(Tt.want)>.01;if(lt&&(xo=A),ji+=((lt||A-xo<350?0:1)-ji)*Math.min(1,j*(lt?8:1.5)),ji<.999)for(let It of C.group.children)!It.isGroup&&It.material&&(It.material.opacity*=ji);Wp(j)}}}}var np="#2e2d30",ou="#f6f3ec";function hr(i,t=32,e=32){let n=`<svg xmlns='http://www.w3.org/2000/svg' width='${t}' height='${e}' viewBox='0 0 ${t} ${e}'><g fill='none' stroke='${np}' stroke-linecap='round' stroke-linejoin='round'>${i}</g></svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(n)}`}var Ms=(i,t=1.4)=>`<path d='${i}' stroke-width='${t}'/><path d='${i}' stroke-width='${(t*.55).toFixed(2)}' stroke-opacity='.5' transform='translate(.6 -.4)'/>`,Tv=hr(`<path d='M7.9 24.1 L5.8 21.9 L19.3 8.5 L23.5 12.7 L10.1 26.2 Z' fill='${ou}' stroke='none'/>`+Ms("M3 29 L5.8 21.9 M3 29 L10.1 26.2 M5.8 21.9 L19.3 8.5 M10.1 26.2 L23.5 12.7 M5.8 21.9 L10.1 26.2 M19.3 8.5 L23.5 12.7 L26.4 9.9 L22.1 5.7 L19.3 8.5 M8 23.9 L21.4 10.6")+`<path d='M3 29 L4.6 25.8 L6.2 27.4 Z' fill='${np}' stroke-width='.8'/>`),Yc="M5 3 L5.4 24 L10 19.2 L13.6 27.6 L17 26.2 L13.4 17.8 L19.8 17.6 Z",Av=hr(`<path d='${Yc}' fill='${ou}' stroke='none'/>`+Ms(Yc)),Rv=hr(`<path d='${Yc}' fill='${ou}' stroke='none'/>`+Ms(Yc)+Ms("M2.2 4.6 L2.4 7 M5.6 0.6 L7.4 1.2 M1 1.4 L2.6 2.6",1.1),32,32),Cv=hr(Ms("M8.5 21.5 A9 9 0 0 1 16 7 M13.4 4.6 L16 7 L13 9.2")+Ms("M23.5 10.5 A9 9 0 0 1 16 25 M18.6 27.4 L16 25 L19 22.8")+"<path d='M15 15.2 L17 16.8 M17 15.2 L15 16.8' stroke-width='1'/>"),Zi={pencil:[Tv,3,29,"crosshair"],arrow:[Av,5,3,"default"],click:[Rv,5,3,"pointer"],rotate:[Cv,16,16,"grab"]};if(Ke){let i=o=>o.map(a=>"M"+a.map(([c,l])=>`${c.toFixed(1)} ${l.toFixed(1)}`).join(" L")).join(" "),t=(o,a,c)=>{let l=Bn(o,2.5,2.5,27,27);if(!l)return c;let h=l.reduce((d,f)=>f.length>d.length?f:d,l[0]),u=h.reduce((d,f)=>a(f)>a(d)?f:d,h[0]);return[hr(Ms(i(l),1.5)),Math.round(u[0]),Math.round(u[1])]},e=t("cursor-pencil",([o,a])=>a-o,null),n=t("cursor-better",([o,a])=>-(o+a),null)||t("cursor-arrow",([o,a])=>-(o+a),null);e&&(Zi.pencil=[e[0],e[1],e[2],"crosshair"]),n&&(Zi.click=[n[0],n[1],n[2],"pointer"]);let s=(()=>{let o=Bn("cursor-better",2.5,2.5,27,27);if(!o)return null;let a=o.reduce((h,u)=>u.length>h.length?u:h,o[0]),c=a.reduce((h,u)=>-(u[0]+u[1])>-(h[0]+h[1])?u:h,a[0]),l=o.filter(h=>{let u=h.map(f=>f[0]),d=h.map(f=>f[1]);return!(Math.max(...u)-Math.min(...u)<5&&Math.max(...d)-Math.min(...d)<5&&(Math.max(...u)<c[0]+1||Math.max(...d)<c[1]+1))});return[hr(Ms(i(l),1.5)),Math.round(c[0]),Math.round(c[1])]})();s?Zi.arrow=[s[0],s[1],s[2],"default"]:n&&(Zi.arrow=[n[0],n[1],n[2],"default"]);let r=Bn("cursor-rotate",3,3,26,26);r&&(Zi.rotate=[hr(Ms(i(r),1.5)),16,16,"grab"])}var Ji={};for(let i in Zi){let[t,e,n,s]=Zi[i];Ji[i]=`url("${t}") ${e} ${n}, ${s}`}function ip(i){let t=Object.keys(Zi).length;for(let e in Zi){let[n,s,r,o]=Zi[e],a=new Image;a.onload=()=>{try{let c=document.createElement("canvas");c.width=c.height=32,c.getContext("2d").drawImage(a,0,0,32,32),Ji[e]=`url("${c.toDataURL("image/png")}") ${s} ${r}, ${o}`}catch{}--t===0&&i()},a.onerror=()=>{--t===0&&i()},a.src=n}}var lu={};Mh(lu,{button:()=>op,closeEnlarged:()=>oo,drawOn:()=>rp,el:()=>Si,enlarge:()=>Uv,heading:()=>Pv,line:()=>Jc,on:()=>_e,para:()=>Iv,print:()=>Lv,rnd:()=>pn,strokes:()=>Dv,wobbleLine:()=>Nv});var Si=(i,t,e,n)=>{let s=document.createElement(i);if(t&&(s.className=t),n)for(let r in n)s.setAttribute(r,n[r]);return e&&e.appendChild(s),s},sp=(i,t,e="span")=>{let n=Si(e,"vh",t);return n.textContent=i,n},au="IntersectionObserver"in window?new IntersectionObserver(i=>i.forEach(t=>{if(!t.isIntersecting)return;au.unobserve(t.target);let e=t.target.__sk;if(!e)return;let n=performance.now(),s=t.target.__dur||700,r=o=>{let a=Math.min(1,(o-n)/s);e.draw(a),a<1&&requestAnimationFrame(r)};requestAnimationFrame(r)}),{threshold:.2}):null;function rp(i,t=700){return!au||document.body.classList.contains("calm")||(i.draw(0),i.svg.__sk=i,i.svg.__dur=t,au.observe(i.svg)),i}var Zc=300;function Jc(i,t,e,n={}){let s=Si(n.tag||"div","ln "+(n.cls||""),e),r=oe(i,t,{seed:n.seed||++Zc,color:n.color,weight:n.weight});return s.appendChild(r.svg),sp(i,s),n.draw!==!1&&rp(r,n.dur||Math.min(1400,250+i.length*30)),s}var Pv=(i,t,e,n="")=>Jc(i,t,e,{tag:"h2",cls:"hd "+n,weight:Math.max(1.4,t*.12)});function Iv(i,t,e,n={}){let s=Si("div","para "+(n.cls||""),e),r=n.width||Math.min(640,(e.clientWidth||innerWidth)-32),o=Math.max(16,Math.floor(r/(t*.78)));return Gc(i,o).forEach(c=>{Jc(c,t,s,{color:n.color,cls:"pl"}).querySelector(".vh")?.remove()}),sp(i,s,"p"),s}function Lv(i,t,e,n=""){let s=Si("figure","print "+n,e),r=Si("img","",s,{src:i,alt:t,loading:"lazy",decoding:"async",draggable:"false"});return{f:s,img:r}}function op(i,t,e,n="",s){let r=Si("button","skb "+n,e,{type:"button","aria-label":s||i}),o=oe(i,t,{seed:++Zc});return r.appendChild(o.svg),r}function Dv(i,t,e,n={}){return Yn(i.map(s=>({pts:s})),{width:t,height:e,seed:++Zc,...n})}function Nv(i,t,e,n,s=pn(++Zc),r=8,o=1.2){let a=[];for(let c=0;c<=r;c++){let l=c/r;a.push([i+(e-i)*l+(s()-.5)*o,t+(n-t)*l+(s()-.5)*o])}return a}var $c=null;function Uv(i,t,e){oo();let n=Si("div","lightbox",document.body,{role:"dialog","aria-label":t}),s=Si("img","",n,{src:i,alt:t});e&&Jc(e,18,n,{cls:"cap"});let r=op("close",20,n,"lb-close"),o=()=>oo();return n.addEventListener("click",o),r.addEventListener("click",o),requestAnimationFrame(()=>n.classList.add("on")),$c=n,s}function oo(){if(!$c)return!1;let i=$c;return $c=null,i.classList.remove("on"),setTimeout(()=>i.remove(),250),!0}var Sa=(document.currentScript&&document.currentScript.src.match(/[?&]v=([^&]+)/)||[])[1],jc=(i,t)=>`projects/${i}/${t}${Sa?`?v=${Sa}`:""}`,Kc={};function ap(i){return Kc[i]||(Kc[i]=new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=()=>{n.remove(),t()},n.onerror=()=>{n.remove(),delete Kc[i],e(new Error(`could not load ${i}`))},document.head.appendChild(n)})),Kc[i]}var Qc=i=>ap(jc(i.id,"picture.js")).then(()=>(window.PROJECT_PICTURES||{})[i.id],()=>{}),ba=i=>ap(jc(i,"page.js")).then(()=>window.PROJECT_PAGES[i]);window.PAGE_KIT={kit:lu,"sketch-ui":su};var cu=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function lp(i){let{THREE:t,anchor:e,project:n}=i,s=new t.Group,r=-1e9,o=-1e9,a=!1,c=null,l=0,h=null,u=document.getElementById("sheet");u||(u=Si("div","",document.body,{id:"sheet",role:"main",tabindex:"-1"}));let d={lift:0,dur:1.5,get target(){return e.clone()},get pos(){return e.clone().add(new t.Vector3(0,9,.002))}};async function f(){let _=r,m=()=>a&&r===_;h=h||i.waiting();let p;try{p=await ba(n.id)}catch{m()&&h.fail(f);return}if(!m())return;u.textContent="",u.scrollTop=0;let y=Si("div","sheet-in",u),M=typeof i.isMobile=="function"?i.isMobile():!!i.isMobile;c=p(y,{project:n,calm:i.calm,isMobile:M}),u.classList.add("on"),document.body.classList.add("sheet-on"),u.setAttribute("aria-label",n.fullTitle||n.title),await new Promise(v=>setTimeout(v,50));let S=[...u.querySelectorAll("img")].filter(v=>{let E=v.getBoundingClientRect();return v.getAttribute("src")&&v.offsetParent&&E.top<innerHeight&&E.bottom>=0});for(;m()&&S.some(v=>!v.complete);)await new Promise(v=>setTimeout(v,120));!m()||!await h.ready()||u.focus({preventScroll:!0})}function g(){clearTimeout(l),h?.close(),h=null,oo(),c?.dispose?.(),c=null,u.classList.remove("on"),document.body.classList.remove("sheet-on"),setTimeout(()=>{u.classList.contains("on")||(u.textContent="")},400)}return{object:s,view:d,onPaper:!0,busy:()=>performance.now()-o<1300||a&&performance.now()-r<1300,enter(){r=performance.now(),a=!0,ba(n.id).catch(()=>{}),clearTimeout(l),l=setTimeout(f,i.calm?300:1e3)},leave(){o=performance.now(),a=!1,g()},back(){return!!(oo()||c?.back?.())},resize(){c?.resize?.()},update(_,m){let p=(m-r)/1e3,y=(m-o)/1e3;if(a){let M=cu(.1,.7,p),S=1-.25*Math.abs(Math.sin(p*47))*(M>0&&M<1?1:0);i.markInk?.((1-M)*S,1-M)}else i.markInk?.(cu(.35,.8,y),cu(.35,1.1,y))}}}function cp(i){let{THREE:t,scene:e,camera:n,PROJECTS:s,nameMark:r}=i,o=new t.Vector3,a=(_,m)=>(o.set(_,0,m).project(n),[(o.x*.5+.5)*innerWidth,(-o.y*.5+.5)*innerHeight]),c={},l=null,h=s.find(_=>_.id==="bundle-space"),u=s.find(_=>_.id==="golden-tooth");if(_e(7)&&!_e(38)&&h&&u){let _=pn(1207),m=[h.pos[0]+9.9,h.pos[1]+2.3],p=[u.pos[0]+.4,u.pos[1]-6.7],y=[p[0],m[1]+(p[0]-m[0])*1.2],M=F=>[(1-F)**2*m[0]+2*(1-F)*F*y[0]+F*F*p[0],(1-F)**2*m[1]+2*(1-F)*F*y[1]+F*F*p[1]],S=[],v=0,E=(()=>{let F=0,Y=M(0);for(let W=1;W<=200;W++){let Q=M(W/200);F+=Math.hypot(Q[0]-Y[0],Q[1]-Y[1]),Y=Q}return F})();for(;v<1;){let F=Math.min(1,v+.7/E),Y=[];for(let W=0;W<=4;W++){let[Q,X]=M(v+(F-v)*W/4);Y.push([Q+(_()-.5)*.05,X+(_()-.5)*.05])}S.push({pts:Y,w:.085}),v=F+.55/E}let[x,T]=M(1),[U,L]=M(.97),C=Math.atan2(T-L,x-U);for(let F of[1,-1])S.push({pts:[[x+Math.cos(C+Math.PI+F*.5)*.7,T+Math.sin(C+Math.PI+F*.5)*.7],[x,T]],w:.085});let[k,V]=M(.62),D=wn("same hill, a year later",k+.9,V+.2,.42,{r:_,w:.045,gap:.42});l={line:sn(S,{seed:1209,a:.55}),note:sn(D.strokes,{seed:1211,a:.9,color:"#8a847a"}),t0:performance.now()},l.line.draw(0),l.note.draw(0),e.add(l.line.group,l.note.group)}if(_e(24)){let _=document.createElement("button");_.id="next-project",_.type="button",document.body.appendChild(_),c.next=_,_.addEventListener("click",()=>i.nextProject())}let d=null,f=null;if(_e(27)&&(d=document.createElement("button"),d.id="mail-hit",d.type="button",d.setAttribute("aria-label",`copy e-mail address ${i.EMAIL}`),document.body.appendChild(d),d.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.EMAIL)}catch{let M=document.createElement("textarea");M.value=i.EMAIL,document.body.appendChild(M),M.select(),document.execCommand("copy"),M.remove()}f?.el.remove();let _=document.createElement("div");_.className="copied";let m=oe("copied",14,{seed:61,color:"#be4632",weight:1.6});_.appendChild(m.svg),document.body.appendChild(_);let p=d.getBoundingClientRect();_.style.left=`${p.right+10}px`,_.style.top=`${p.top+p.height/2-12}px`,f={el:_,t:m,t0:performance.now(),w:m.width}})),_e(29)){let _=document.createElement("div");_.id="plain",_.className="vh";let m=p=>String(p).replace(/[&<>"]/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[y]);_.innerHTML=`<h1>Erekle Chkhikvadze, architect, Tbilisi</h1>
      <h2>Projects</h2><ul>${s.map(p=>`<li><button type="button" data-id="${m(p.id)}">${m(p.fullTitle||p.title)}</button>, ${m(p.kind)}, ${m(p.year)}${p.school?", "+m(p.school):""}. ${m(p.blurb)}${p.credits?" "+m(p.credits)+".":""}</li>`).join("")}</ul>
      <h2>CV</h2><p>Experience: 2025 to now, VI Studio, architect: restoration of heritage buildings, from research and scanning to design, in a Revit, Grasshopper and Rhino workflow. 2023 to 2025, AB5, architect: residential private houses, BIM in ArchiCAD. 2023 to 2025, Mozaika, 3D designer: events, showrooms and pop-ups.</p>
      <p>Education: 2019 to 2025, Free University of Tbilisi, VA[A]DS, bachelor of architecture.</p>
      <p>Main tools: Rhino, Revit, Grasshopper. Also: Agisoft Metashape, CloudCompare, Autodesk ReCap, AutoCAD, ArchiCAD, BIM, sketching, V-Ray, Lumion, SketchUp, Illustrator, Photoshop, InDesign.</p>
      <p>Languages: Georgian (native), English (fluent), Russian (fluent), German (entry).</p>
      <p>Contact: <a href="mailto:${i.EMAIL}">${i.EMAIL}</a></p>`,document.body.appendChild(_),_.querySelectorAll("button[data-id]").forEach(p=>p.addEventListener("click",()=>{let y=s.find(M=>M.id===p.dataset.id);y&&i.openProject(y)}))}if(_e(33)){let _=document.createElement("button");_.id="list-btn",_.type="button",_.setAttribute("aria-label","all projects as a list"),_.appendChild(oe("list",10,{seed:51}).svg),document.body.appendChild(_);let m=document.createElement("div");m.id="list-view",m.setAttribute("aria-hidden","true");let p=document.createElement("button");p.type="button",p.className="close",p.append(oe("\u2190",16,{seed:4,weight:1.5}).svg,oe("back to map",10,{seed:9}).svg),m.appendChild(p);let y=document.createElement("div");y.className="items",m.appendChild(y),s.forEach((v,E)=>{let x=document.createElement("button");if(x.type="button",x.className="item",v.picture){let V=new Image;V.alt="",x.appendChild(V),Qc(v).then(D=>{D&&(V.src=D)})}else x.appendChild(document.createElement("span"));let T=document.createElement("div");T.className="tx",T.append(oe(v.title,20,{seed:70+E,weight:1.8}).svg,oe(`${v.kind} \xB7 ${v.year}${v.school?" \xB7 "+v.school:""}`,9,{seed:80+E,color:"#77726a"}).svg);let U=v.blurb.split(" "),L="",C=[];U.forEach(V=>{(L+" "+V).trim().length>44?(C.push(L.trim()),L=V):L+=" "+V}),L.trim()&&C.push(L.trim()),C.forEach((V,D)=>T.appendChild(oe(V,11,{seed:90+E*7+D,color:"#3a3a3e"}).svg));let k=oe("open \u2192",10,{seed:99+E});k.svg.classList.add("go"),T.appendChild(k.svg),x.appendChild(T),x.setAttribute("aria-label",`${v.fullTitle||v.title}, ${v.kind}, ${v.year}`),x.addEventListener("click",()=>{S(),setTimeout(()=>i.openProject(v),250)}),y.appendChild(x)}),document.body.appendChild(m);let M=()=>{i.getMode()==="map"&&(m.classList.add("show"),m.setAttribute("aria-hidden","false"),document.body.classList.add("in-list"))},S=()=>{m.classList.remove("show"),m.setAttribute("aria-hidden","true"),document.body.classList.remove("in-list")};_.addEventListener("click",M),p.addEventListener("click",S),addEventListener("keydown",v=>{v.key==="Escape"&&m.classList.contains("show")&&S()}),c.list={btn:_,ov:m}}if(_e(35)){let _=document.getElementById("legend"),m=document.createElement("button");m.type="button",m.className="help",m.setAttribute("aria-label","show the welcome guide again"),m.title="what can I do here?",m.appendChild(oe("?",16,{seed:71,weight:1.6}).svg),(_||document.body).prepend(m),m.addEventListener("click",()=>{i.getMode()==="map"&&i.replayGuide()})}_e(2)&&i.canvas.addEventListener("pointerdown",_=>{_.pointerType!=="mouse"&&i.closeNote()});let g="";return{busy(_){return!!(l&&(_-l.t0<9e3||l.ink!==l.wantInk))||!!f},update(_){let m=i.getMode();if(l){let p=(_-l.t0)/1e3-(i.calm?-20:4.2),y=Math.min(1,Math.max(0,p/1.6));l.line.draw(y),l.note.draw(Math.min(1,Math.max(0,(p-1.2)/1)));let M=m==="map"||m==="cv"?i.markDim():0;l.wantInk=M,l.ink=l.ink==null?M:l.ink+(M-l.ink)*.12,Math.abs(l.ink-M)<.01&&(l.ink=M),l.line.ink(l.ink),l.note.ink(l.ink),l.line.group.visible=l.note.group.visible=l.ink>.001}if(c.next){let p=document.body.classList,y=i.getCurrent(),M=m==="project"&&y&&!p.contains("reading")&&!(p.contains("gt-deck")&&!p.contains("gt-last"))?`next project \xB7 ${i.nextTitle(y)}  \u2192`:"";M!==g&&(g=M,M&&(c.next.textContent="",c.next.appendChild(oe(M,11,{seed:57}).svg),c.next.setAttribute("aria-label",`next project: ${i.nextTitle(y)}`)),c.next.classList.toggle("show",!!M))}if(c.list&&c.list.btn.classList.toggle("hide",m!=="map"),d){let p=m==="cv";if(d.style.display=p?"block":"none",p){let y=r.group.position,M=i.emailZ(),S=i.emailX(),[v,E]=a(y.x+S+7.8,y.z+M-.25),[x,T]=a(y.x+S+7.8+15.5,y.z+M+1.9);Object.assign(d.style,{left:`${v}px`,top:`${E}px`,width:`${x-v}px`,height:`${T-E}px`})}}if(f){let p=(_-f.t0)/1e3;if(f.t.draw(Math.min(1,p/.35)),p>1.6){let y=Math.min(1,(p-1.6)/.6),M=y*(f.w+20)-10;f.el.style.clipPath=`polygon(${M}px -20px, ${f.w+40}px -20px, ${f.w+40}px 60px, ${M+6}px 60px, ${M-4}px 30px, ${M+5}px 10px)`,(y>=1||m!=="cv")&&(f.el.remove(),f=null)}}}}}var Ov="chkh",dp=i=>"project-unlocked:"+i.id,hu=i=>{if(!i.locked)return!1;try{return localStorage.getItem(dp(i))!=="1"}catch{return!0}};function hp(i,t,e,n){let s=document.createElement("div"),r=[],o=l=>oe(l,t,{seed:1,...n}).width+8,a="";for(let l of i.split(/\s+/)){let h=a?a+" "+l:l;a&&o(h)>e?(r.push(a),a=l):a=h}a&&r.push(a),s.setAttribute("aria-label",i);let c=r.map((l,h)=>{let u=oe(l,t,{seed:(n.seed||3)+h*11,...n});return u.svg.style.display="block",s.appendChild(u.svg),u});return{el:s,sks:c}}function Fv(i,t){let e=pn(t),n=[];for(let r=0;r<=24;r++)n.push([r/24*i,3+Math.sin(r*.7+t)*.7+(e()-.5)*.9]);let s=n.map(([r,o])=>[r+(e()-.5),o+1.2+(e()-.5)*.8]).slice(2,-3);return Yn([{pts:n},{pts:s,w:.6}],{width:i,height:6,weight:1.4,color:"#3a3a3e",seed:t})}function up(i,t){i.forEach(r=>r.draw(0));let e=performance.now(),n=i.length,s=r=>{let o=Math.min(1,(r-e)/t);i.forEach((a,c)=>a.draw(Math.min(1,Math.max(0,o*n-c)))),o<1&&requestAnimationFrame(s)};requestAnimationFrame(s)}function uu(i){return new Promise(t=>{let e=Math.min(320,innerWidth-56),n=document.createElement("div");n.className="plock";let s=document.createElement("div");s.className="plock-box",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),n.appendChild(s);let r=[],o=hp(`${i.fullTitle||i.title} is private for now.`,22,e,{seed:5,weight:1.7});o.el.className="plock-title",r.push(...o.sks);let a=hp("Enter the passcode to open it.",12,e,{seed:17,color:"#6f6a62",weight:1.05});a.el.className="plock-sub",r.push(...a.sks);let c=document.createElement("form");c.className="plock-form",c.autocomplete="off";let l=document.createElement("input");l.type="password",l.setAttribute("aria-label","passcode"),l.autocapitalize="off",l.spellcheck=!1;let h=oe("passcode",13,{seed:29,color:"#a39d92",weight:1});h.svg.classList.add("plock-ph"),r.push(h);let u=document.createElement("button");u.type="submit",u.setAttribute("aria-label","open");let d=oe("open",14,{seed:31,weight:1.3}),f=Yn($i(2,8,30,8,7),{width:32,height:16,weight:1.3,seed:7});u.append(d.svg,f.svg),r.push(d,f),c.append(l,h.svg,u);let g=Fv(e,13);g.svg.classList.add("plock-rule"),r.push(g);let _=document.createElement("div");_.className="plock-err";let m=document.createElement("button");m.type="button",m.className="plock-close",m.setAttribute("aria-label","back to map");let p=oe("\u2190 back to map",11,{seed:41,color:"#55524c",weight:1.1});m.appendChild(p.svg),r.push(p),s.append(o.el,a.el,c,g.svg,_,m),document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("on")),up(r,1300),setTimeout(()=>l.focus({preventScroll:!0}),60),l.addEventListener("input",()=>{h.svg.style.visibility=l.value?"hidden":"visible"});let y=!1,M=S=>{y||(y=!0,n.classList.remove("on"),setTimeout(()=>n.remove(),350),t(S))};n.addEventListener("keydown",S=>{S.stopPropagation(),S.key==="Escape"&&M(!1)}),["pointerdown","wheel","click"].forEach(S=>n.addEventListener(S,v=>v.stopPropagation())),n.addEventListener("click",S=>{S.target===n&&M(!1)}),m.addEventListener("click",()=>M(!1)),c.addEventListener("submit",S=>{if(S.preventDefault(),l.value.trim().toLowerCase()===Ov){try{localStorage.setItem(dp(i),"1")}catch{}l.blur(),M(!0)}else{l.value="",h.svg.style.visibility="visible",_.textContent="";let v=oe("wrong passcode, try again",12,{seed:Math.random()*99|0,color:"#be4632",weight:1.2});_.appendChild(v.svg),up([v],450)}})})}var Bv=900,kv=1100,zv="#2e2e34",fp="#6f6a62",ao=null;function Hv(i){if(!ao){ao=document.createElement("canvas"),ao.width=ao.height=64;let t=ao.getContext("2d"),e=t.createImageData(64,64);for(let n=0;n<e.data.length;n+=4){let s=Math.random();e.data.set([46,46,52,255*(s<.22?.25:.7+.3*s)],n)}t.putImageData(e,0,0)}return i.createPattern(ao,"repeat")}function Vv(i,t){let e=i.getContext("2d"),n=[],s=null,r=null,o=1,a=(h,u)=>{let d=h.pts[u-1],f=h.pts[u];[[0,2.3,.75],[1,1.5,.35]].forEach(([g,_,m])=>{let p=(y,M)=>g*Math.sin(h.seed+M*.7+y)*.9;e.globalAlpha=m,e.lineWidth=_*(.8+.4*Math.abs(Math.sin(u*.37+h.seed))),e.beginPath(),e.moveTo(d[0]+p(1,u-1),d[1]+p(2,u-1)),e.lineTo(f[0]+p(1,u),f[1]+p(2,u)),e.stroke()})},c=()=>{o=Math.min(2,devicePixelRatio||1),i.width=innerWidth*o,i.height=innerHeight*o,e.setTransform(o,0,0,o,0,0),e.lineCap=e.lineJoin="round",r=Hv(e),e.strokeStyle=r||zv,n.forEach(h=>{for(let u=1;u<h.pts.length;u++)a(h,u)})};c(),addEventListener("resize",c),i.addEventListener("pointerdown",h=>{h.button!==0||s||(h.preventDefault(),i.setPointerCapture?.(h.pointerId),s={id:h.pointerId,seed:Math.random()*100,pts:[[h.clientX,h.clientY]]},n.push(s))}),i.addEventListener("pointermove",h=>{if(!(!s||h.pointerId!==s.id))for(let u of h.getCoalescedEvents?.().length?h.getCoalescedEvents():[h]){let d=s.pts[s.pts.length-1];Math.hypot(u.clientX-d[0],u.clientY-d[1])<2||(s.pts.push([u.clientX,u.clientY]),a(s,s.pts.length-1),t())}});let l=h=>{s&&h.pointerId===s.id&&(s=null)};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),()=>removeEventListener("resize",c)}function th(){let i=null,t=null,e=null,n=0,s=!1,r=!1,o=null,a=0,c=null,l="",h=(p,y,M,S)=>{p.textContent="",p.setAttribute("aria-label",y);let v=oe(y,M,S);return p.appendChild(v.svg),v},u=p=>{p.key.startsWith("Arrow")&&p.stopImmediatePropagation()};function d(){i=document.createElement("div"),i.id="waiting",i.setAttribute("role","status");let p=document.createElement("canvas");p.className="pencil-zone",i.appendChild(p),t=document.createElement("div"),t.className="say",i.appendChild(t),f(),document.body.appendChild(i),document.body.classList.add("waiting"),c=Vv(p,()=>{s=!0}),addEventListener("keydown",u,!0),n=performance.now(),requestAnimationFrame(()=>i&&i.classList.add("on"))}function f(){clearInterval(a),t.textContent="";let p=document.createElement("div");p.className="big",t.appendChild(p);let y=innerWidth<760?17:24,M=h(p,"project is loading",y,{seed:5,weight:1.9}),S=oe("...",y,{seed:8,weight:2.4});if(p.appendChild(S.svg),!document.body.classList.contains("calm")){let v=performance.now();M.draw(0),S.draw(0),(function x(){let T=Math.min(1,(performance.now()-v)/700);M.draw(T),T<1&&!r&&requestAnimationFrame(x)})();let E=0;a=setInterval(()=>{E=(E+1)%4,S.draw(E/3)},450)}if(h(t.appendChild(document.createElement("div")),"sketch while you wait",13,{seed:17,color:fp,weight:1.2}),e=t.appendChild(document.createElement("div")),e.className="count",l){let v=l;l="",m.count(v)}}function g(p,y,M){clearInterval(a),t.textContent="",e=null,h(t.appendChild(document.createElement("div")),p,innerWidth<760?17:24,{seed:6,weight:1.9});let S=document.createElement("button");S.type="button",h(S,y,16,{seed:31,weight:1.5}),t.appendChild(S),S.addEventListener("click",M)}let _=setTimeout(d,Bv),m={get shown(){return!!i},count(p){p!==l&&(l=p,e&&h(e,p,9,{seed:41,color:fp}))},async ready(){if(clearTimeout(_),r)return!1;if(i){let p=kv-(performance.now()-n);if(p>0&&await new Promise(y=>setTimeout(y,p)),r||s&&!await new Promise(M=>{o=M,g("it's ready","open the project \u2192",()=>M(!0))}))return!1}return m.close(),!0},fail(p){clearTimeout(_),!r&&(i||d(),g("this project did not load","try again \u2192",()=>{f(),p()}))},close(){if(r)return;r=!0,clearTimeout(_),clearInterval(a),c?.(),removeEventListener("keydown",u,!0),o?.(!1),document.body.classList.remove("waiting");let p=i;p&&(p.classList.remove("on"),setTimeout(()=>p.remove(),450))}};return m}var du={"bundle-space":1,"golden-tooth":14};function fu({version:i,cursors:t,leave:e,open:n,path:s="story",title:r="Bundle Space, the hill and Golden Tooth, one story in 19 scenes"}){let o=null,a=null,c=0,l=null,h=0,u=!1;addEventListener("message",g=>{let _=g.data;!a||g.source!==a.contentWindow||!_||!_.story||(_.ready?d():_.close?e():_.open&&n(_.open,_.scene))});async function d(){u=!0,clearTimeout(h);let g=a,_=l,m=_?.shown;if(!(_&&!await _.ready())&&a===g){if(m)try{let p=g.contentWindow.STORY;p.i>=0&&p.go(p.i)}catch{}o.classList.remove("wait"),g.focus()}}function f(){try{let g=a.contentDocument,_=t(),m=g.createElement("style");m.textContent=`* { cursor: ${_.arrow} !important; } button:not(:disabled), button:not(:disabled) *, #stage, #stage * { cursor: ${_.click} !important; } #stage.turn, #stage.turn * { cursor: ${_.rotate} !important; }`,g.head.appendChild(m)}catch{}}return{open(g,_){clearTimeout(c),o||(o=document.createElement("div"),o.id="story",document.body.appendChild(o)),o.textContent="",o.classList.add("wait"),a=document.createElement("iframe"),a.title=r,a.addEventListener("load",f),a.addEventListener("load",()=>{let p=a,y=l;clearTimeout(h),h=setTimeout(()=>{a===p&&!u&&y?.fail(()=>{p.src=p.src})},4e3)});let m=()=>{u=!1,l=th(),a.src=`${s}/index.html?v=${i||1}${_?`&scene=${g}`:g>1?`&from=${g}`:""}`,o.appendChild(a),document.body.classList.add("story-on")};_?m():c=setTimeout(m,850)},close(){clearTimeout(c),clearTimeout(h),l?.close(),l=null,document.body.classList.remove("story-on");let g=a;a=null,setTimeout(()=>g?.remove(),520)}}}var pp=/^https?:$/.test(location.protocol),eh=new URLSearchParams(location.search),nh=eh.get("open");eh.delete("open");var Gv=eh.toString()?`?${eh}`:"",Wv=location.pathname.replace(/[^/]*$/,""),Xv=document.title;function mp({titleOf:i,follow:t}){let e={d:0,a:""},n=0,s=!1,r=0,o=Promise.resolve(),a=h=>Wv+h+Gv,c=()=>history.state||{d:0,a:"",f:0};function l(){if(!pp||n||s)return;let h=c(),{d:u,a:d}=e;document.title=d?`${i(d)} \xB7 Erekle Chkhikvadze`:Xv,!(u===h.d&&d===h.a)&&(u>h.d?history.pushState({...e,f:h.f},"",a(d)):u===h.d||u<h.f?history.replaceState({...e,f:Math.min(h.f,u)},"",a(d)):(s=!0,history.go(u-h.d)))}if(pp){let h=nh||"",u=h?1:0;history.replaceState({d:u,a:h,f:u},"",a(h)),addEventListener("popstate",d=>{if(s){s=!1,l();return}let f=d.state||{d:0,a:""},g=++r;o=o.then(async()=>{if(g===r){n++;try{await t(f,e)}finally{n--,l()}}})})}return{place(h,u="",d={}){e={d:h,a:u,...d},l()},async as1(h){n++;try{await h()}finally{n--,l()}},sync:l}}tp();window.THREE=ys;addEventListener("contextmenu",i=>i.preventDefault());var $n=(window.PORTFOLIO_PROJECTS||[]).map(i=>({...i,blurb:i.description||"",pos:i.position||[0,0]})),Ea=_e(38)&&$n.some(i=>i.id==="golden-tooth")&&$n.find(i=>i.id==="bundle-space");Ea&&(Ea.pos=[15,-2.5]);var dr=Ea?[{...Ea,title:"Diploma Project",fullTitle:"Diploma project: Bundle Space and Golden Tooth",kind:"Bachelor diploma",year:"2024-2025",symbol:"diploma",credits:"mentors: Jesse Vogler, Giorgi Meladze",blurb:"Bundle Space, the idea, and Golden Tooth, the building it became. One story, from a street down to a river."},...$n.filter(i=>i.id!=="bundle-space"&&i.id!=="golden-tooth")]:$n,po=_e(36)&&matchMedia("(prefers-reduced-motion: reduce)").matches;po&&document.body.classList.add("calm");var ah=$n.find(i=>i.id==="bundle-space");ah&&(ah.booklet={order:[1,null,...Array.from({length:50},(i,t)=>t+3)]});var co=(()=>{let i=window.PORTFOLIO_FILES||{},t=$n.map(a=>a.id).filter(a=>i[a]&&i[a].length),e={};for(let a of t)e[a]={files:i[a].map(([c,l])=>({path:c,bytes:l,state:0})),got:0};let n=0,s=!1;function r(){for(let a of t){let c=e[a].files.find(l=>l.state===0);if(c)return[a,c]}return null}function o(){for(;s&&n<3;){let a=r();if(!a)return;let[c,l]=a,h=document.createElement("script");l.state=1,n++,h.src=jc(c,l.path),h.onload=()=>{h.remove(),l.state=2,e[c].got+=l.bytes,n--,o()},h.onerror=()=>{h.remove(),l.tries=(l.tries||0)+1,l.state=l.tries<3?0:3,n--,setTimeout(o,800)},document.head.appendChild(h)}}return{start(){s||(s=!0,o())},first(a){let c=t.indexOf(a);c>0&&(t.splice(c,1),t.unshift(a)),this.start()},retry(a){e[a]?.files.forEach(c=>{c.state===3&&(c.state=0,c.tries=0)}),this.first(a)},status(a){let c=e[a];if(!c)return{got:0,total:0,done:!0};let l=c.files.reduce((h,u)=>h+u.bytes,0);return{got:c.got,total:l,done:c.files.every(h=>h.state===2),failed:c.files.some(h=>h.state===3)&&!c.files.some(h=>h.state<2)}}}})();setTimeout(()=>{$n.filter(i=>i.sheet).forEach(i=>ba(i.id).catch(()=>{})),_e(30)&&matchMedia("(pointer: coarse)").matches||co.start()},1200);var gp=240;function qv(){return 0}function Ep(){return 0}function ho(i){let t=i*9301+49297;return()=>(t=(t*9301+49297)%233280,t/233280)}function Yv(){let e=document.createElement("canvas");e.width=e.height=2048;let n=e.getContext("2d");n.scale(2048/4096,2048/4096),n.fillStyle="#f3f0e8",n.fillRect(0,0,4096,4096);for(let o=0;o<300;o++){let a=Math.random()*4096,c=Math.random()*4096,l=100+Math.random()*500,h=n.createRadialGradient(a,c,0,a,c,l),u=Math.random()*.04;h.addColorStop(0,Math.random()<.5?`rgba(150,140,120,${u})`:`rgba(255,255,252,${u*2.5})`),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.fillRect(a-l,c-l,2*l,2*l)}for(let o=0;o<9e3;o++){let a=Math.random()*4096,c=Math.random()*4096,l=4+Math.random()*14,h=Math.random()*Math.PI;n.strokeStyle=`rgba(120,110,95,${.03+Math.random()*.05})`,n.lineWidth=.8,n.beginPath(),n.moveTo(a,c),n.quadraticCurveTo(a+Math.cos(h)*l*.5+2,c+Math.sin(h)*l*.5,a+Math.cos(h)*l,c+Math.sin(h)*l),n.stroke()}let s=document.createElement("canvas");s.width=s.height=256;{let o=s.getContext("2d"),a=o.createImageData(256,256);for(let c=0;c<a.data.length;c+=4){let l=120+Math.random()*135;a.data[c]=a.data[c+1]=a.data[c+2]=l,a.data[c+3]=14}o.putImageData(a,0,0)}{let o=document.createElement("canvas");o.width=o.height=512;let a=o.getContext("2d");a.imageSmoothingEnabled=!0,a.drawImage(s,0,0,512,512),n.fillStyle=n.createPattern(o,"repeat"),n.fillRect(0,0,4096,4096)}let r=new us(e);return r.colorSpace=ln,r.anisotropy=4,r}var yu=document.getElementById("scene"),An=new eo({canvas:yu,antialias:!0,powerPreference:"low-power",precision:"highp",stencil:!1}),$v=37e5,rh=1;function vu(){let i=Math.sqrt($v/Math.max(1,innerWidth*innerHeight));return Math.max(.75,Math.min(devicePixelRatio||1,1.75,i)*rh)}An.setPixelRatio(vu());An.setSize(innerWidth,innerHeight);yu.addEventListener("webglcontextlost",i=>{i.preventDefault()},!1);yu.addEventListener("webglcontextrestored",()=>{hn.traverse(i=>{[].concat(i.material||[]).forEach(t=>{t.needsUpdate=!0,Object.values(t).forEach(e=>{e&&e.isTexture&&(e.needsUpdate=!0)})})}),pr()},!1);An.toneMapping=sr;An.toneMappingExposure=1.4;var hn=new Js,wp=new le("#f1eee7");hn.background=wp;hn.fog=new Zs(wp,120,260);var ce=new yn(34,innerWidth/innerHeight,.1,800),Tp=matchMedia("(pointer: coarse)").matches,wa=()=>Tp||!_e(28)&&innerWidth<760,Dn={pos:new P(0,82,74),target:new P(0,0,4)},Ta=.02;function Ap(){let i=innerWidth/innerHeight<.9;ce.fov=i?46:34,ce.aspect=innerWidth/innerHeight,ce.updateProjectionMatrix(),Dn.target.set(i?7:0,0,6);let t=Math.tan(Ln.degToRad(ce.fov/2)),e=t*ce.aspect,n=i?27/e:Math.max(48/e,30/t);Dn.pos.copy(Dn.target).add(new P(0,Math.cos(Ta)*n,Math.sin(Ta)*n)),hn.fog.near=n+40,hn.fog.far=n*3,document.body.classList.toggle("mobile",wa())}Ap();ce.position.set(0,170,40);var Zv=_e(31)&&Tp&&innerWidth/innerHeight<.9;Zv&&[...dr].sort((t,e)=>t.pos[1]-e.pos[1]).forEach((t,e)=>{t.pos=[e%2?9:-1,-10+e*15]});hn.add(new tr("#fffdf7","#c9c1b2",1.6));var Rp=new er("#fff6e8",2);Rp.position.set(-40,60,25);hn.add(Rp);var Cp=new De(new vn(gp,gp).rotateX(-Math.PI/2),new Xi({color:"#ffffff",roughness:.95}));hn.add(Cp);var Pp=new De(new vn(3e3,3e3).rotateX(-Math.PI/2),new Xi({color:"#f3f0e8",roughness:.95}));Pp.position.y=-.02;hn.add(Pp);Cp.material.map=Yv();var Ip=document.getElementById("markers"),bs=[],_p=(i,t,e,n,s,r,o,a=40)=>{let c=[];for(let l=0;l<=a;l++){let h=l/a,u=s+h*Math.PI*2*r,d=1+o(.05)+(h>.85?(h-.85)*.25:0);c.push([i+Math.cos(u)*e*d,t+Math.sin(u)*n*d])}return c},xp=(i,t,e,n,s)=>{let r=[[i,t],[e,t+s(.08)],[e+s(.08),n],[i+s(.08),n+s(.06)],[i+s(.05),t-.12]],o=[];for(let a=1;a<r.length;a++)for(let c=0;c<6;c++){let l=c/6;o.push([r[a-1][0]+(r[a][0]-r[a-1][0])*l+s(.03),r[a-1][1]+(r[a][1]-r[a-1][1])*l+s(.03)])}return o.push(r[r.length-1]),o},pu={"bundle-space":i=>[_p(-.5,.05,1,.78,2.6,1.06,i),_p(.48,-.05,.85,.82,3.6,1.04,i)],"project-2":i=>[xp(-1.05,-1.25,1.05,1.25,i),xp(-.62,-.85,.6,.88,i)],"project-3":i=>{let t=[];for(let e=0;e<=80;e++){let n=e/80,s=Math.cos(n*Math.PI*4);t.push([-.95*Math.sign(s)*Math.pow(Math.abs(s),.55)+i(.04),-1.4+2.8*n+i(.03)])}return t.unshift([t[0][0]-.1,t[0][1]-.15]),[t]}},yp={"bundle-space":"project-symbol-1","project-2":"project-symbol-2","project-3":"project-symbol-3"};function Jv(i,t){let e=ho(i),n=u=>(e()-.5)*u,s=new Ye,r=1.25,o=[lr(.92),lr(.45)];s.userData.mats=o;let a=t==="diploma"&&Ke&&[Bn("project-symbol-1",-4.6,-1.25,3,2.5),Bn("project-symbol-3",-1.2,-1.25,2.4,2.5)],c=a?a[0]&&a[1]&&[...a[0],...a[1]]:Ke&&yp[t]&&Bn(yp[t],-1.5,-1.25,3,2.5),l=Ke&&Bn("cross-"+(1+i%3),-r,-r,2*r,2*r);if(c||Ke&&!pu[t]&&l){let d=c||l,f;if(c){let g=d.flat(),_=Math.max(...g.map(E=>E[0])),m=Math.max(...g.map(E=>E[1])),p=.05-_*1.45,y=.25-m*1.45,M=.28,S=.55+n(.1),v=.75+n(.1);f=d.map(E=>E.map(([x,T])=>[p+x*1.45,y+T*1.45])),f.push(...(Bn("cross-"+(1+i%3),S-M,v-M,2*M,2*M)||[]).map(E=>Object.assign(E,{small:!0})))}else f=d;for(let g of f){s.add(cr(g,g.small?.11:.22,o[0],.012));let _=[n(.1),n(.1)];s.add(cr(g.map(([m,p])=>[m+_[0]*(g.small?.3:1)+n(.02),p+_[1]*(g.small?.3:1)+n(.02)]),g.small?.07:.14,o[1],.014))}return s.userData.drawK=1,s}if(pu[t]){let d=pu[t](n),f=d.flat(),g=Math.max(...f.map(E=>E[0])),_=Math.max(...f.map(E=>E[1])),m=.05-g*1.45,p=.25-_*1.45,y=d.map(E=>E.map(([x,T])=>[m+x*1.45,p+T*1.45])),M=.55+n(.1),S=.75+n(.1),v=.28;y.push([[M-v,S-v+n(.05)],[M+v,S+v]],[[M+v*.9,S-v],[M-v,S+v*.9]]);for(let E of y){s.add(cr(E,E.length>2?.25:.16,o[0],.012));let x=[n(.1),n(.1)];s.add(cr(E.map(([T,U])=>[T+x[0]+n(.04),U+x[1]+n(.04)]),.15,o[1],.014))}return s.userData.drawK=1,s}let h=(u,d,f,g,_)=>{let m=n(.35),p=[];for(let y=0;y<=12;y++){let M=y/12,S=-(g-d),v=f-u,E=Math.hypot(S,v),x=Math.sin(Math.PI*M)*m+n(.04);p.push([u+(f-u)*M+S/E*x+_[0],d+(g-d)*M+v/E*x+_[1]])}return p};for(let[u,d,f,g]of[[-r,-r,r,r],[r,-r,-r,r]]){let _=[n(.2),n(.2)],m=[n(.2),n(.2)];s.add(cr(h(u+_[0],d+_[1],f+m[0],g+m[1],[0,0]),.24,o[0],.012)),s.add(cr(h(u+n(.3),d+n(.3),f+n(.3),g+n(.3),[n(.12),n(.12)]),.13,o[1],.014))}return s.userData.drawK=1,s}function Lp(i,t){if(i.userData.drawK===t)return;i.userData.drawK=t;let e=i.children,n=e.length;e.forEach((s,r)=>{let o=s.geometry.attributes.position.count,a=Math.min(1,Math.max(0,t*n-r));s.geometry.setDrawRange(0,Math.floor(a*o/3)*3)})}var Kv=new fs;function jv(i,t){let e=ho(301+t*11),n=[],s=[],r=0;n.push({pts:vi(0,r,5.6,r+.06,e,.15),w:.05}),r+=.7,s.push(...wn(i.kind,0,r,.36,{r:e,w:.045,gap:.42}).strokes),r+=.36+.75;let o=5.6;for(let d of Gc(i.blurb,25)){let f=wn(d,0,r,.46,{r:e,w:.055,gap:.3});n.push(...f.strokes),o=Math.max(o,f.width),r+=.46*1.8}r+=.4;let a=new Ye,c=sn(n,{seed:61+t,a:.95}),l=sn(s,{seed:71+t,a:.95,color:"#77726a"});a.add(c.group,l.group);let h=null;if(i.picture){let f=4.521315468940316;h=new De(new vn(f,6.4).rotateX(-Math.PI/2),va(new Wn({opacity:0}))),h.visible=!1,Qc(i).then(g=>g&&Kv.load(g,_=>{_.colorSpace=ln,_.anisotropy=4,h.material.map=_,h.material.needsUpdate=!0,h.geometry.dispose();let m=_.image.width/_.image.height;h.geometry=new vn(6.4*m,6.4).rotateX(-Math.PI/2),h.geometry.translate(6.4*m/2,.01,6.4/2),h.visible=!0,pr()})),h.geometry.translate(f/2,.01,6.4/2),h.position.z=r,h.renderOrder=1,a.add(h),r+=6.4+.55}let u=sn(wn(i.ready?"enter \u2192":"not drawn yet",0,r,.38,{r:e,w:.05,gap:.45}).strokes,{seed:81+t,a:.95,color:i.ready?void 0:"#77726a"});return a.add(u.group),r+=.38,[c,l,u].forEach(d=>d.draw(0)),a.visible=!1,hn.add(a),{group:a,text:c,kind:l,cta:u,pic:h,W:o,H:r}}dr.forEach((i,t)=>{let e=Jv(31+t*13,i.symbol||i.id);e.position.set(i.pos[0],0,i.pos[1]),hn.add(e);let n=ho(101+t*17),s=wn(i.title,1.9,.75,.82,{r:n,w:.075}),r=wn(_e(25)&&i.school?`${i.year} \xB7 ${i.school}`:i.year,1.9,.75+.82+.45,.6,{r:n,w:.06}),o=sn([...s.strokes,...r.strokes],{seed:7+t,a:.95});o.draw(0),Lp(e,0),o.group.position.copy(e.position),hn.add(o.group),e.userData.words=o;let a=document.createElement("button");a.className="marker"+(i.ready?" ready":"")+(i.symbol==="diploma"?" two":""),_e(29)&&a.setAttribute("aria-label",`${i.fullTitle||i.title}, ${i.kind}, ${i.year}. ${i.blurb}`),a.innerHTML=`
    <span class="hit"></span><span class="hit sym"></span>
    <span class="tag"><span class="t">${i.title}</span><span class="y">${i.year}</span></span>
    <span class="notes-hit"></span>`,Ip.appendChild(a);let c={p:i,el:a,ground:new P(i.pos[0],0,i.pos[1]),cross:[e],notes:jv(i,t),on:0,t:-1e9,tOff:-1e9},l="mouse";a.addEventListener("pointerdown",h=>{l=h.pointerType}),a.addEventListener("click",()=>{if(_e(2)&&l!=="mouse"&&Fe!==c&&Ut==="map"){mu(c,!0);return}Aa(i)}),_e(29)&&(a.addEventListener("focus",()=>{a.matches(":focus-visible")&&mu(c)}),a.addEventListener("blur",()=>vp(c))),a.addEventListener("pointerenter",h=>{h.pointerType==="mouse"&&mu(c)}),a.addEventListener("pointerleave",h=>{h.pointerType==="mouse"&&vp(c)}),bs.push(c)});var Fe=null,lh=null,uo=0;function mu(i,t){Ut!=="map"||Tu.drawing||(clearTimeout(uo),Fe!==i&&(co.first(i.p.id),Fe&&(Fe.el.classList.remove("on"),Fe.on=0,Fe.tOff=performance.now()),Fe=i,i.el.classList.add("on"),i.on=1,i.t=performance.now()))}function vp(i){clearTimeout(uo),uo=setTimeout(()=>{Fe===i&&(i.el.classList.remove("on"),Fe=null,i.on=0,i.tOff=performance.now())},280)}var Mu=(()=>{let i=document.createElement("div");i.id="legend";let t=[],e=(s,r,o=document.createElement("span"))=>{let a=iu(s,{color:"#55524c"}),c=oe(r,9,{color:"#55524c",seed:r.length*7});return o.append(a.svg,c.svg),t.push(a,c),o};[["l","draw"],["m","pan"],["w","zoom"]].forEach(([s,r],o)=>i.appendChild(e(zs.mouse(s,3+o),r)));let n=document.createElement("button");return n.type="button",n.className="erase",n.title="clear the paper",i.appendChild(e(zs.eraser(),"erase",n)),document.body.appendChild(i),n.addEventListener("click",()=>Tu.clear()),{el:i,draw:s=>t.forEach((r,o)=>r.draw(Math.min(1,Math.max(0,s*t.length-o))))}})();Mu.draw(0);var fo=()=>{};function gu(i,t,e,n){i.textContent="";let s=oe(t,e,n);return i.appendChild(s.svg),s}{let i=document.getElementById("back");i.innerHTML="";let t=oe("\u2190",16,{seed:4,weight:1.5}),e=oe("back",10,{seed:9});t.svg.classList.add("arrow"),e.svg.classList.add("t"),i.append(t.svg,e.svg),fo=r=>{let o=oe(r,10,{seed:9});o.svg.classList.add("t"),i.querySelector(".t").replaceWith(o.svg),i.setAttribute("aria-label",r)},gu(document.getElementById("save-pdf"),"save pdf",9,{seed:13}),_e(29)&&(i.setAttribute("aria-label","back"),document.getElementById("save-pdf").setAttribute("aria-label","save the PDF"));let n=document.querySelector(".desk-note");n&&gu(n,"[better on desktop]",9,{seed:17,color:"#be4632"}),document.querySelector(".brand").querySelectorAll(".name, .role").forEach(r=>r.remove())}function Qv(i){let t=document.getElementById("project-label");t.textContent="";let e=_e(25)?[i.kind,i.year+(i.school?` \xB7 ${i.school}`:""),i.where].filter(Boolean).join(" \xB7 "):`${i.kind} \xB7 ${i.year}`,n=oe(e,9,{seed:21,color:"#55524c"}),s=oe(i.fullTitle||i.title,_e(23)?22:30,{seed:23,weight:2});if(n.svg.classList.add("k"),t.append(n.svg,s.svg),_e(25)&&i.credits){let o=oe(i.credits,8.5,{seed:27,color:"#77726a"});o.svg.classList.add("c"),t.appendChild(o.svg)}let r=document.getElementById("save-pdf");i.pdf&&r.setAttribute("href",i.pdf),r.classList.toggle("none",!i.pdf)}function t2(i){gu(document.getElementById("soon"),i,11,{seed:25})}var _u=[22.4,1.2],ih=2.1,Dp="chkhikvadze.erekle@gmail.com",Np=0,Up=0,ze=(()=>{let i=ho(911),t=new Ye,e=wn("Erekle Chkhikvadze",0,0,ih,{r:i,w:.21,gap:.36}),n=wn("architect \xB7 tbilisi",.05,ih+.8,.7,{r:i,w:.065,gap:.55}),s=e.strokes.flatMap(p=>{let y=(i()-.5)*.07,M=(i()-.5)*.07;return[p,{pts:p.pts.map(([S,v])=>[S+y+(i()-.5)*.025,v+M+(i()-.5)*.025]),w:p.w*.85}]}),r=sn(s,{seed:913,a:.82}),o=sn(n.strokes,{seed:917,a:.95,color:"#77726a"}),a=(()=>{let p=[],v=Math.cos(-.17),E=Math.sin(-.17),x=(X,$)=>[-2.15+X*v-$*E,-2.65+X*E+$*v],T=X=>p.push({pts:X.map(([$,Z])=>x($+(i()-.5)*.04,Z+(i()-.5)*.04)),w:.085}),U=(X,$,Z,ft,Ft=0)=>{let J=[];for(let ut=0;ut<=10;ut++){let At=ut/10;J.push([X+(Z-X)*At,$+(ft-$)*At+Math.sin(At*Math.PI*3)*Ft])}return J},L=1.15,C=1.6;T([...U(-L,-C,L,-C,.09),...U(L,-C,L,C).slice(1),...U(L,C,-L,C).slice(1),...U(-L,C,-L,-C-.1).slice(1)]),[[-.72,.06,.7],[-.7,.45,.45],[-.74,.84,.72],[-.7,1.23,.15]].forEach(([X,$,Z])=>T(U(X,$,Z,$,.05)));let k=-.75,V=-.55,D=.24;p.push({pts:[[k-D,V-D],[k+D,V+D]],w:.075},{pts:[[k+D,V-D],[k-D,V+D]],w:.075});let F=sn(p,{seed:923,a:.9});F.draw(0);let Q=wn("CV",0,0,.82,{r:ho(929),w:.135,gap:.3}).strokes.map(X=>({...X,pts:X.pts.map(([$,Z])=>x($-.64,Z-1.24))}));return F.note=sn(Q,{seed:927,a:.95,color:"#be4632",y:.02}),F.note.draw(0),F})();t.add(a.group,a.note.group);let c=ih+.14,l=e.width,h=Ke&&Kf("name-underline",-.1,c,l+.3,.28),u=sn(h?h.map(p=>({pts:p,w:.09})):[{pts:vi(-.1,c,l+.2,c+.06,i,.12),w:.09},{pts:vi(l+.1,c+.1,l*.55,c+.2,i,.15),w:.07}],{seed:919,a:.85});t.add(r.group,o.group,u.group),r.draw(0),o.draw(0),u.draw(0),hn.add(t);let d=Math.max(e.width,n.width),f=ih+.8+.7,g=(()=>{let p=[],y=[],M=ho(931),S=f+3.2,v=S,E=0,x=0,T=(F,Y,W,Q,X,$,Z)=>{let ft=wn(Y,W,Q,X,{r:M,w:$,gap:Z});return F.push(...ft.strokes),x=Math.max(x,W+ft.width),ft},U=F=>{T(p,F,E,v,.78,.075,.42),p.push({pts:vi(E,v+1.15,E+7.5,v+1.18,M,.1),w:.04}),v+=2},L=(F,...Y)=>{F&&T(y,F,E,v,.52,.05,.42),Y.forEach((W,Q)=>{T(Q?y:p,W,E+8,v,Q?.48:.56,Q?.045:.055,.36),v+=(Q?.48:.56)*1.75}),v+=.5};U("experience"),L("2025 - now","VI Studio, architect","restoration of heritage buildings,","from research and scanning to design","in a Revit / Grasshopper / Rhino workflow"),L("2023 - 2025","AB5, architect","residential private houses, BIM in ArchiCAD"),L("2023 - 2025","Mozaika, 3D designer","events, showrooms and pop-ups: 3D, renders, drawings"),v+=.6,U("education"),L("2019 - 2025","Free University of Tbilisi, VA[A]DS","bachelor of architecture"),v+=.6,U("languages"),L("","Georgian, English, Russian","native / fluent / fluent, German (entry)");let C=v;E=x+4,v=S,U("main tools");let k=T(p,"Rhino \xB7 Revit \xB7 Grasshopper",E,v+.1,1,.09,.4);p.push({pts:vi(E-.1,v+1.45,E+k.width+.2,v+1.5,M,.12),w:.07}),v+=2.6,v+=.6,U("other tools"),L("scanning","Agisoft Metashape, CloudCompare, ReCap"),L("drawing","AutoCAD, ArchiCAD, BIM, sketching"),L("visuals","V-Ray, Lumion, SketchUp","Illustrator, Photoshop, InDesign"),v+=.6,U("contact"),Np=v,Up=E,L("",_e(27)?Dp:"[to add]",_e(27)?"click to copy":"");let V=sn(p,{seed:941,a:.95}),D=sn(y,{seed:947,a:.95,color:"#77726a"});return t.add(V.group,D.group),V.draw(0),D.draw(0),{a:V,b:D,H:Math.max(C,v),W:x,t0:-1,on:!1,k:0}})(),_=document.createElement("button");_.id="name-hit",_.type="button",_.setAttribute("aria-label","Erekle Chkhikvadze, CV"),document.body.appendChild(_);let m={on:!1,k:0};return _.addEventListener("pointerenter",()=>{m.on=!0}),_.addEventListener("pointerleave",()=>{m.on=!1}),{group:t,name:r,role:o,under:u,icon:a,hov:m,cv:g,W:d,H:f,hit:_}})();function e2(i,t){let e=ce.clone();e.position.copy(Dn.pos),e.lookAt(Dn.target),e.updateMatrixWorld();let n=new ni;n.setFromCamera(new Mt(i,t),e);let s=new P;return n.ray.intersectPlane(new cn(new P(0,1,0),0),s),s}function Op(){let i=e2(wa()?-.76:-.86,wa()?.82:.72);ze.group.position.set(i.x,0,i.z)}Op();var Ui={},n2=i=>({THREE:ys,scene:hn,camera:ce,renderer:An,project:i,anchor:new P(i.pos[0],Ep(i),i.pos[1]),heightAt:qv,getControls:()=>he,markInk:(t,e=1)=>{let n=bs.find(s=>s.p.id===i.id);n&&n.cross.forEach(s=>{s.userData.mats.forEach((r,o)=>{r.opacity=(o?.45:.92)*t}),s.userData.words.ink(t),s.userData.words.draw(e)})},isMobile:wa,downloads:{first:()=>co.first(i.id),status:()=>co.status(i.id),retry:()=>co.retry(i.id)},waiting:()=>th(),flyTo:(t,e,n,s)=>fr(t,e,n,s),flyAlong:(t,e)=>i2(t,e),calm:po,next:()=>Fp(),nextTitle:()=>wu(i)?.title});window.Portfolio={projects:$n,THREE:ys,registerEnvironment(i,t){let e=$n.find(s=>s.id===i);if(!e)return console.warn("No project with id",i);Ui[i]&&(hn.remove(Ui[i].object),Ui[i].dispose?.());let n=t(n2(e));return n.showK=0,n.object.scale.setScalar(.001),hn.add(n.object),Ui[i]=n,n}};ah&&window.Portfolio.registerEnvironment("bundle-space",ep);$n.filter(i=>i.sheet).forEach(i=>window.Portfolio.registerEnvironment(i.id,lp));var he=new Vc(ce,An.domElement);he.enableDamping=!0;he.dampingFactor=.08;he.screenSpacePanning=!1;he.minDistance=26;he.maxDistance=Math.max(150,Dn.pos.distanceTo(Dn.target)*1.25);he.minPolarAngle=he.maxPolarAngle=Ta;he.enableRotate=!1;he.touches={ONE:Xn.PAN,TWO:Xn.DOLLY_PAN};he.target.copy(Dn.target);he.enabled=!1;he.mouseButtons={LEFT:null,MIDDLE:Fn.PAN,RIGHT:Fn.PAN};An.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});he.addEventListener("start",()=>{lh=null});he.addEventListener("change",()=>{let i=he.target,t=60,e=Ln.clamp(i.x,-t,t)-i.x,n=Ln.clamp(i.z,-t,t)-i.z;(e||n)&&(i.x+=e,i.z+=n,ce.position.x+=e,ce.position.z+=n)});var Mp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,mn=null;function fr(i,t,e=2.2,n=10){return po&&(e=Math.min(e,.45),n=0),pr(),new Promise(s=>{mn={p0:ce.position.clone(),t0:he.target.clone(),p1:i.clone(),t1:t.clone(),start:performance.now(),dur:e*1e3,lift:n,resolve:s}})}function i2(i,t){return po&&(t=Math.min(t,.45)),pr(),new Promise(e=>{mn={path:i,start:performance.now(),dur:t*1e3,resolve:e}})}function s2(i){if(!mn)return;if(mn.path){let n=Math.min(1,(i-mn.start)/mn.dur),s=mn.path(Mp(n));if(ce.position.copy(s.pos),he.target.copy(s.target),ce.lookAt(he.target),n>=1){let r=mn.resolve;mn=null,r()}return}let t=Math.min(1,(i-mn.start)/mn.dur),e=Mp(t);if(ce.position.lerpVectors(mn.p0,mn.p1,e),ce.position.y+=Math.sin(Math.PI*e)*mn.lift,he.target.lerpVectors(mn.t0,mn.t1,e),ce.lookAt(he.target),t>=1){let n=mn.resolve;mn=null,n()}}var fh={back:document.getElementById("back"),label:document.getElementById("project-label"),hint:document.getElementById("hint"),soon:document.getElementById("soon")},Ut="intro",Su=i=>dr.find(t=>t.address===i)||$n.find(t=>t.address===i),Es=mp({titleOf:i=>{let t=Su(i);return t?t.fullTitle||t.title:i},follow:o2}),Tn=null,Oi=null;async function Hs(i){if(Ut!=="map"&&Ut!=="intro")return;if(hu(i)){if(Hs.asking)return;Hs.asking=!0;let r=await uu(i);if(Hs.asking=!1,!r||Ut!=="map"&&Ut!=="intro")return}let t=Ut==="intro";Ut="flying",Ei?Es.place(2,i.address,{id:i.id,scene:Ei}):Es.place(1,i.address),Tn=i,co.first(i.id),Oi=t?{pos:Dn.pos.clone(),target:Dn.target.clone()}:lh||{pos:ce.position.clone(),target:he.target.clone()},lh=null,clearTimeout(uo),Fe&&(Fe.el.classList.remove("on"),Fe.on=0,Fe.tOff=performance.now()),Fe=null,he.enabled=!1,document.body.classList.add("in-project"),Qv(i);let e=Ui[i.id],n=Ep(i),s=e?e.view:{pos:new P(i.pos[0]+2,n+9,i.pos[1]+14),target:new P(i.pos[0],n+1.5,i.pos[1])};e?.enter?.(),await fr(s.pos,s.target,s.dur??2.4,s.lift??9),Ut="project",e||(t2("this project page is still being prepared."),fh.soon.classList.add("show"))}var Ei=0,Aa=i=>_e(38)&&du[i.id]?ph(i.id,du[i.id]):_e(39)&&i.id==="preserving-free-spaces"?r2(i):Hs(i),bu=fu({version:Sa,cursors:()=>Ji,leave:()=>Vs(),open:(i,t)=>{let e=$n.find(n=>n.id===i);e&&Vs(e,t)}}),Eu=fu({version:Sa,cursors:()=>Ji,path:"pfs-story",title:"Preserving Free Spaces, one story in 15 scenes",leave:()=>Vs(),open:(i,t)=>{let e=$n.find(n=>n.id===i);e&&Vs(e,t)}}),ch=bu,hh=null;async function r2(i){if(!(Ut!=="map"&&Ut!=="intro")){if(hu(i)){if(Hs.asking)return;Hs.asking=!0;let t=await uu(i);if(Hs.asking=!1,!t)return}return Ut==="intro"&&(Ut="map"),ph(i.id,1,!1,Eu)}}async function ph(i,t,e,n=bu){if(Ut!=="map")return;ch=n,Ut="flying",Es.place(1,(n===Eu?$n.find(o=>o.id==="preserving-free-spaces"):ah)?.address),Fe&&(Fe.el.classList.remove("on"),Fe.on=0,Fe.tOff=performance.now()),clearTimeout(uo),Fe=null,Oi={pos:ce.position.clone(),target:he.target.clone()},he.enabled=!1,document.body.classList.add("in-project","in-story"),fo("back to map"),ch.open(t,e);let s=$n.find(o=>o.id===i),r=s?new P(s.pos[0],0,s.pos[1]):new P(_u[0],0,_u[1]);e||await fr(r.clone().add(new P(0,16,.002)),r,1.3,0),Ut="story"}async function Vs(i,t){if(Ut==="story"){if(ch.close(),document.body.classList.remove("in-project","in-story"),fo("back"),i){ce.position.copy(Oi.pos),he.target.copy(Oi.target),ce.lookAt(he.target),Ut="map",Ei=t,hh=ch,fo("back to the story"),Hs(i);return}Ut="flying",Es.place(0),await fr(Oi.pos,Oi.target,1.4,0),Ut="map",he.enabled=!0}}async function mh(){if(Ut==="project"&&!(Tn&&Ui[Tn.id]?.back?.())&&(Ut="flying",Ei||Es.place(0),fh.soon.classList.remove("show"),document.body.classList.remove("in-project"),Tn&&Ui[Tn.id]?.leave?.(),await fr(Oi.pos,Oi.target,Ei?.7:2,Ei?0:8),Tn=null,Ut="map",he.enabled=!0,Ei)){let i=Ei,t=hh||bu;Ei=0,hh=null,ph(t===Eu?"preserving-free-spaces":null,i,!0,t)}}fh.back.addEventListener("click",()=>Ut==="cv"?gh():Ut==="story"?Vs():mh());var wu=i=>{if(!i)return null;let t=Ea&&i.id==="golden-tooth"?0:dr.findIndex(e=>e.id===i.id);return dr[(t+1)%dr.length]};async function Fp(){if(Ut!=="project"||!Tn)return;let i=wu(Tn);await Es.as1(async()=>{Ei=0,fo("back");for(let t=0;t<3&&Ut==="project";t++)await mh();for(;Ut==="flying";)await new Promise(t=>setTimeout(t,50));Ut==="map"&&await Aa(i)})}async function o2(i,t){document.querySelector(".plock-close")?.click();let e=r=>new Promise(o=>setTimeout(o,r)),n=async()=>{for(;Ut==="flying";)await e(50)},s=async r=>{for(let o=0;o<60&&(r?Ut!=="map":Ut==="project");o++)Ut==="story"?await Vs():Ut==="cv"?await gh():await mh(),await n(),Ut==="project"&&await e(100)};if(await n(),!i.d||i.a!==t.a){Ei=0,hh=null,await s(!0),fo("back");let r=i.d&&Su(i.a);r&&await Aa(r)}else if(i.d===1&&Ei)await s(!1);else if(i.d===2&&Ut==="story"){let r=$n.find(o=>o.id===i.id);r&&await Vs(r,i.scene||1)}await n()}addEventListener("keydown",i=>{i.key==="Escape"&&(Ut==="cv"?gh():Ut==="story"?Vs():mh())});var Ss=1,ur=1;async function Bp(){if(Ut!=="map")return;Ut="flying",lh=null,clearTimeout(uo),Fe&&(Fe.el.classList.remove("on"),Fe.on=0,Fe.tOff=performance.now()),Fe=null,Oi={pos:ce.position.clone(),target:he.target.clone()},he.enabled=!1,document.body.classList.add("in-cv"),ur=.04;let i=ze.group.position,t=Math.max(ze.W,ze.cv.W,26),e=ze.cv.H,n=new P(i.x+t/2,0,i.z+e/2),s=Math.tan(Ln.degToRad(ce.fov/2)),r=Math.max(e/2/.86/s,t/2/.8/(s*ce.aspect));ze.cv.on=!0,ze.cv.t0=performance.now()+700,await fr(n.clone().add(new P(0,Math.cos(Ta)*r,Math.sin(Ta)*r)),n,1.6,0),Ut="cv"}async function gh(){Ut==="cv"&&(Ut="flying",ze.cv.on=!1,ze.cv.tOff=performance.now(),document.body.classList.remove("in-cv"),ur=1,await fr(Oi.pos,Oi.target,1.5,0),Ut="map",he.enabled=!0)}ze.hit.addEventListener("click",()=>Ut==="cv"?gh():Bp());var Fi={t0:performance.now()-(po?2e4:0),done:!1,touched:!1},ye={el:null,t0:-1,parts:[],items:[],out:-1,rush:!1,wa:null,wb:null};["pointerdown","wheel","keydown"].forEach(i=>addEventListener(i,t=>{t.target?.closest?.(".help")||(Fi.touched=!0,ye.el&&performance.now()-ye.t0>600&&(ye.rush=!0))},{passive:!0}));function a2(i){let t=(i-Fi.t0)/1e3,e=s=>Math.min(1,Math.max(0,s));ze.name.draw(e((t-.5)/1.8)),ze.icon.draw(e((t-1.6)/1)),ze.icon.note.draw(e((t-2.7)/.6)),ze.role.draw(e((t-2)/.8));let n=Ut!=="intro"&&Ut!=="map";bs.forEach((s,r)=>{let o=s.cross[0];n&&Tn?.id===s.p.id||(Lp(o,e((t-2.2-r*.35)/.6)),o.userData.words.draw(e((t-2.6-r*.35)/.9)))}),Mu.draw(e((t-3.6)/1.2)),t>5&&(Fi.done=!0)}function kp(){if(Fi.touched||Ut!=="map")return;let i=innerWidth,t=innerHeight,e=new On().setFromObject(ze.name.group).union(new On().setFromObject(ze.role.group)),n=v=>{let E=1e9,x=1e9,T=-1e9,U=-1e9;for(let L of v){gn.copy(L).project(ce);let C=(gn.x*.5+.5)*i,k=(-gn.y*.5+.5)*t;E=Math.min(E,C),T=Math.max(T,C),x=Math.min(x,k),U=Math.max(U,k)}return{x0:E,y0:x,x1:T,y1:U}},s=n([e.min,e.max,new P(e.min.x,0,e.max.z),new P(e.max.x,0,e.min.z)]),r=[];bs.forEach(v=>{let E=new On().setFromObject(v.cross[0]).union(new On().setFromObject(v.cross[0].userData.words.group));r.push(E.min,E.max)});let o=n(r),a=Mu.el.getBoundingClientRect(),c="#be4632",l=6,h=document.createElement("div");h.id="guide",document.body.appendChild(h);let u=(v,E)=>({x0:v.x0-E,y0:v.y0-E,x1:v.x1+E,y1:v.y1+E}),d=(v,E)=>v.x0<E.x1&&v.x1>E.x0&&v.y0<E.y1&&v.y1>E.y0,f=bs.map(v=>n([new On().setFromObject(v.cross[0]).union(new On().setFromObject(v.cross[0].userData.words.group))].flatMap(E=>[E.min,E.max,new P(E.min.x,0,E.max.z),new P(E.max.x,0,E.min.z)]))),g={x0:a.left,y0:a.top,x1:a.right,y1:a.bottom},_=[s,...f,g].map(v=>u(v,16)),m=v=>[(v.x0+v.x1)/2,(v.y0+v.y1)/2],p=f.length?f.reduce((v,E)=>Math.hypot(m(E)[0]-i*.45,m(E)[1]-t*.5)<Math.hypot(m(v)[0]-i*.45,m(v)[1]-t*.5)?E:v):o,y=Math.PI/180;(wa()?[["cv",[[s.x0+2,s.y1+8]],[70,55,100,120]],["projects",f.map(v=>[m(v)[0]-10,v.y1+10]),null,[i*.36,Math.min(t-150,Math.max(...f.map(v=>v.y1))+170)]]]:[["cv",[[s.x1+12,m(s)[1]+4]],[30,55,10,80,120]],["projects",[[p.x0-6,m(p)[1]-4]],[150,200,120,230,100,260]],["controls",[[g.x0+(g.x1-g.x0)*.42,g.y0-6]],null,[g.x0+(g.x1-g.x0)*.5,g.y0-120]]]).forEach(([v,E,x,T],U)=>{let[L,C]=E[0],k=oe(v,22,{seed:71+U,weight:2.1,color:c}),V=k.width,D=26,F=null;if(T){let J=Math.max(l+V/2,Math.min(i-20-V/2,T[0]));F={x0:J-V/2,y0:T[1]-D/2,x1:J+V/2,y1:T[1]+D/2}}else t:for(let J of[120,160,210,90])for(let ut of x){let At=L+Math.cos(ut*y)*J,Bt=C+Math.sin(ut*y)*J,gt={x0:At-V/2,y0:Bt-D/2,x1:At+V/2,y1:Bt+D/2};if(!(gt.x0<l||gt.y0<l||gt.x1>i-20||gt.y1>t-20||_.some(qt=>d(gt,qt)))){F=gt;break t}}if(!F)return;_.push(u(F,18));let Y=document.createElement("div");Y.className="gi",h.appendChild(Y),k.svg.style.left=`${F.x0}px`,k.svg.style.top=`${F.y0}px`,k.svg.classList.add("word"),Y.appendChild(k.svg);let[W,Q]=m(F),X=[],$={...F};E.forEach(([J,ut],At)=>{let Bt=ut<F.y0&&J>=F.x0-40&&J<=F.x1+40,gt=Bt?Math.max(F.x0+8,Math.min(F.x1-8,J)):J<F.x0?F.x0-10:J>F.x1?F.x1+10:W,qt=Bt?F.y0-8:gt===W?ut<Q?F.y0-8:F.y1+8:Q;X.push(...$i(gt,qt,J,ut,51+U*7+At*3)),$.x0=Math.min($.x0,gt,J),$.y0=Math.min($.y0,qt,ut),$.x1=Math.max($.x1,gt,J),$.y1=Math.max($.y1,qt,ut)});let Z=Yn(X,{width:i,height:t,pad:0,weight:1.7,color:c,seed:61+U});Z.svg.classList.add("loop"),Y.appendChild(Z.svg),ye.parts.push(k.draw(0),Z.draw(0));let ft=[],Ft=(()=>{let J=91+U*13;return()=>(J=J*16807%2147483647)/2147483647})();for(let J=0;J<=24;J++)ft.push((Ft()-.5)*26);ye.items.push({el:Y,zig:ft,box:u($,24)})}),ye.el=h,ye.t0=performance.now();let S=(v,E)=>{let x=new ni;x.setFromCamera(new Mt(v/i*2-1,-E/t*2+1),ce);let T=new P;return x.ray.intersectPlane(new cn(new P(0,1,0),0),T),T};ye.wa=S(0,0),ye.wb=S(i,t),ye.W=i,ye.H=t}function l2(i){if(!ye.el)return;let t=(i-ye.t0)/1e3,e=h=>Math.min(1,Math.max(0,h));if(ye.out<0)ye.parts.forEach((h,u)=>h.draw(ye.rush?1:e((t-Math.floor(u/2)*.9-u%2*.45)/.8))),(t>7.5||ye.rush)&&(ye.out=i);else if(ye.items.forEach((h,u)=>{let d=e(((i-ye.out)/1e3-u*.35)/.75);if(d<=0||h.done)return;let f=h.box,g=f.x0+d*(f.x1-f.x0),_=h.zig.length-1,m=[];for(let y=0;y<=_;y++){let M=f.y0+(f.y1-f.y0)*y/_;m.push(`${(g+h.zig[y]*(.4+.6*Math.sin(d*Math.PI))).toFixed(1)}px ${M.toFixed(1)}px`)}let p=ye.W+60;h.el.style.clipPath=`polygon(${m.join(",")}, ${p}px ${f.y1}px, ${p}px ${f.y0}px)`,d>=1&&(h.el.remove(),h.done=!0)}),ye.items.every(h=>h.done)){ye.el.remove(),ye.el=null;return}let n=gn.copy(ye.wa).project(ce),s=(n.x*.5+.5)*innerWidth,r=(-n.y*.5+.5)*innerHeight,o=gn.copy(ye.wb).project(ce),a=(o.x*.5+.5)*innerWidth,c=(-o.y*.5+.5)*innerHeight;ye.el.style.transform=`matrix(${((a-s)/ye.W).toFixed(4)},0,0,${((c-r)/ye.H).toFixed(4)},${s.toFixed(1)},${r.toFixed(1)})`;let l=Ut==="map"&&!document.body.classList.contains("in-cv")?"1":"0";ye.el.style.opacity!==l&&(ye.el.style.opacity=l)}var Tu=(()=>{let i=y=>{let M=new Wn({color:"#2e2e34",side:In,transparent:!0,opacity:y,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return M.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 grain; varying vec2 vGrain;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain = grain;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vGrain; float gh(vec2 p){ return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
float gt = gh(vGrain * 60.0); diffuseColor.a *= gt < 0.22 ? 0.25 : 0.7 + 0.3 * gt;`)},M},t=[{m:i(.62),off:0,w:.13},{m:i(.3),off:.035,w:.09}],e=2400,n=.004,s=2.6,r=new cn(new P(0,1,0),0),o=new P,a=new ni,c=new Mt,l=null,h=1,u=[];function d(){return t.map(y=>{let M=new Float32Array(e*18),S=new Float32Array(e*12),v=new nn;v.setAttribute("position",new Vn(M,3)),v.setAttribute("grain",new Vn(S,2)),v.setDrawRange(0,0);let E=new De(v,y.m);return E.frustumCulled=!1,E.renderOrder=1,hn.add(E),u.push(E),{ps:y,g:v,pos:M,uv:S,n:0,last:null}})}let f=(y,M)=>{let S=M.x-y.x,v=M.z-y.z,E=Math.hypot(S,v)||1;return[-v/E,S/E]};function g(y){for(let M of l.parts){let S=E=>Math.sin(h*12.9+l.count*.7+E)*M.ps.off,v={x:y.x+S(1),z:y.z+S(2),w:M.ps.w*(.8+.4*Math.abs(Math.sin(l.count*.37+h)))};if(M.last&&M.n<e){let E=M.last,[x,T]=f(E,v),U=[[E.x+x*E.w/2,E.z+T*E.w/2],[E.x-x*E.w/2,E.z-T*E.w/2],[v.x+x*v.w/2,v.z+T*v.w/2],[v.x-x*v.w/2,v.z-T*v.w/2]];[0,1,2,2,1,3].forEach((C,k)=>{M.pos.set([U[C][0],n,U[C][1]],M.n*18+k*3),M.uv.set([U[C][0]*s,U[C][1]*s],M.n*12+k*2)}),M.n++,M.g.setDrawRange(0,M.n*6),M.g.attributes.position.needsUpdate=M.g.attributes.grain.needsUpdate=!0}M.last=v}l.count++}function _(y){return c.set(y.clientX/innerWidth*2-1,-(y.clientY/innerHeight)*2+1),a.setFromCamera(c,ce),a.ray.intersectPlane(r,o)?o.clone():null}An.domElement.addEventListener("pointerdown",y=>{if(y.button!==0||Ut!=="map"||y.pointerType!=="mouse")return;let M=_(y);M&&(h=Math.random()*100,l={parts:d(),count:0,prev:M},g(M),An.domElement.setPointerCapture?.(y.pointerId))}),An.domElement.addEventListener("pointermove",y=>{if(!l)return;let M=_(y);if(!M)return;let S=Math.max(.12,ce.position.distanceTo(M)*.004);if(!(M.distanceTo(l.prev)<S)&&(l.prev=M,g(M),l.parts[0].n>=e-1)){let v=M;l={parts:d(),count:0,prev:v},g(v)}});let m=()=>{l=null};addEventListener("pointerup",m),addEventListener("pointercancel",m);function p(){l=null;let y=u.splice(0),M=performance.now();if(!y.length)return;let S=1/0,v=-1/0;if(y.forEach(L=>{let C=L.geometry.attributes.position.array,k=L.geometry.drawRange.count*3;for(let V=0;V<k;V+=3)S=Math.min(S,C[V]),v=Math.max(v,C[V])}),!isFinite(S)){y.forEach(L=>{hn.remove(L),L.geometry.dispose()});return}let E={value:S-3},x=t.map(L=>L.m),T=x.map(L=>{let C=L.clone();return C.onBeforeCompile=k=>{L.onBeforeCompile(k),k.uniforms.cut=E,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
uniform float cut; varying vec3 vW;`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
            float edge = cut + sin(vW.z * 2.3) * 0.9 + sin(vW.z * 6.1 + 1.3) * 0.45 + sin(vW.z * 13.7) * 0.2;
            if (vW.x < edge) discard;
            diffuseColor.a *= mix(0.45, 1.0, smoothstep(edge, edge + 1.2, vW.x));   // half rubbed right at the edge`)},C.customProgramCacheKey=()=>"pencil-rub",C});y.forEach(L=>{L.material=T[x.indexOf(L.material)]});let U=Math.min(1400,500+(v-S)*12);(function L(){let C=Math.min(1,(performance.now()-M)/U),k=C*C*(3-2*C);E.value=S-3+(v-S+6)*k,C<1?requestAnimationFrame(L):(y.forEach(V=>{hn.remove(V),V.geometry.dispose()}),T.forEach(V=>V.dispose()))})()}return{get drawing(){return!!l},clear:p}})(),uh=new ni,dh=new Mt,oh=!1;An.domElement.addEventListener("pointermove",i=>{dh.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1);let t=Tn&&Ui[Tn.id];Ut==="project"&&t?.hover?(uh.setFromCamera(dh,ce),oh=!!t.hover(uh)):oh=!1,Ru(Ut==="project"||Ut==="flying"&&Tn?t?.cursor?.()||(oh?"click":"arrow"):Ut==="map"?Fe?"click":"pencil":"arrow")});var Au=!1;he.addEventListener("start",()=>{Au=!0});he.addEventListener("end",()=>{Au=!1});var c2=document.head.appendChild(document.createElement("style")),xu="";function Ru(i,t){if(xu===i&&!t)return;xu=i;let e=Ji[i]||Ji.arrow,n=Uu.split(", ").flatMap(s=>[s,s+" *"]).join(", ");c2.textContent=`*, *::before, *::after { cursor: ${Ji.arrow} !important; } ${n} { cursor: ${Ji.click} !important; } #scene { cursor: ${e} !important; } #sheet .pencil-zone, #waiting .pencil-zone { cursor: ${Ji.pencil||e} !important; }`}Ru("pencil");ip(()=>Ru(xu,!0));An.domElement.addEventListener("click",i=>{dh.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1);let t=Tn&&Ui[Tn.id];Ut==="project"&&t?.click&&(uh.setFromCamera(dh,ce),t.click(uh))});var gn=new P,Sp=i=>!_e(30)||mn||!Fi.done||ye.el||Tu.drawing||Au||Ut==="project"||Ut==="flying"||i-zp<2500||bs.some(t=>t.on||t.notes.group.visible)||Ss!==ur||Hp(i);function lo(i){if(requestAnimationFrame(lo),document.hidden||lo.resting&&!Sp(i)){bi.last=0;return}let t=Math.min(.05,(i-(lo.last||i))/1e3);lo.last=i,s2(i),(Ut==="map"||Ut==="intro")&&he.update(),Fi.done?Fi.guided||(Fi.guided=!0,kp()):a2(i),l2(i),Vp.update(i);{{let o=ze.hov,a=o.on&&Ut==="map"&&Fi.done?1:0;o.k+=(a-o.k)*Math.min(1,t*(a?6:4)),(Math.abs(a-o.k)>.001||o.k>.001)&&(ze.under.draw(o.k),ze.name.ink(1+o.k*.25),ze.role.ink(1+o.k*.6))}let r=ze.cv;if(r.on){let o=(i-r.t0)/1e3;r.a.draw(Math.min(1,Math.max(0,o/3.2))),r.b.draw(Math.min(1,Math.max(0,(o-.4)/3.2))),r.k=1}else r.k>0&&(r.k=Math.max(0,1-(i-r.tOff)/600));r.a.ink(r.on?1:r.k),r.b.ink(r.on?1:r.k),!r.on&&r.k<=0&&(r.a.draw(0),r.b.draw(0))}Ss!==ur&&(Ss+=(ur-Ss)*.08,Math.abs(Ss-ur)<.01&&(Ss=ur),bs.forEach(r=>r.cross.forEach(o=>{o.userData.mats.forEach((a,c)=>{a.opacity=(c?.45:.92)*Ss}),o.userData.words.ink(Ss)})));{let r=ze.group.position,o=ze.icon.group.visible;gn.set(r.x-(o?3.6:0),0,r.z-(o?4.6:0)).project(ce);let a=(gn.x*.5+.5)*innerWidth,c=(-gn.y*.5+.5)*innerHeight;gn.set(r.x+ze.W,0,r.z+ze.H).project(ce);let l=(gn.x*.5+.5)*innerWidth,h=(-gn.y*.5+.5)*innerHeight;Object.assign(ze.hit.style,{left:`${a-8}px`,top:`${c-8}px`,width:`${l-a+16}px`,height:`${h-c+16}px`})}for(let r of bs){gn.copy(r.ground).project(ce);let o=(gn.x*.5+.5)*innerWidth,a=(-gn.y*.5+.5)*innerHeight;r.el.style.transform=`translate(${o.toFixed(1)}px, ${a.toFixed(1)}px)`,gn.copy(r.ground).x+=1.3,gn.project(ce),r.el.style.setProperty("--r",`${Math.abs((gn.x*.5+.5)*innerWidth-o).toFixed(1)}px`);let c=r.notes,l=performance.now();if(r.on&&l-r.t<30&&(r.side={flip:!1,up:!1},c.group.position.set(r.ground.x+1.9,0,r.ground.z+3.35)),r.on){let h=(l-r.t)/1e3;c.group.visible=!0,c.text.draw(Math.min(1,Math.max(0,(h-.35)/1.3))),c.kind.draw(Math.min(1,Math.max(0,(h-.25)/.5))),c.cta.draw(Math.min(1,Math.max(0,(h-1.9)/.4))),[c.text,c.kind,c.cta].forEach(u=>u.ink(1)),c.pic&&(c.pic.material.opacity=Math.min(1,Math.max(0,(h-1.3)/.8)))}else if(c.group.visible){let h=1-Math.min(1,(l-r.tOff)/500);[c.text,c.kind,c.cta].forEach(u=>u.ink(h)),c.pic&&(c.pic.material.opacity=Math.min(c.pic.material.opacity,h)),h<=0&&(c.group.visible=!1,[c.text,c.kind,c.cta].forEach(u=>u.draw(0)))}if(r.side){gn.copy(c.group.position).project(ce);let h=(gn.x*.5+.5)*innerWidth-o,u=(-gn.y*.5+.5)*innerHeight-a,d=parseFloat(r.el.style.getPropertyValue("--r"))/1.3;r.el.style.setProperty("--nx",`${h.toFixed(1)}px`),r.el.style.setProperty("--ny",`${u.toFixed(1)}px`),r.el.style.setProperty("--nw",`${(c.W*d).toFixed(1)}px`),r.el.style.setProperty("--nh",`${(c.H*d).toFixed(1)}px`)}}let e=i/1e3;for(let[r,o]of Object.entries(Ui)){let a=Tn?.id===r&&Ut!=="intro"?1:0;if(o.showK+=(a-o.showK)*.06,o.onPaper)o.object.scale.setScalar(1),o.object.visible=o.showK>.01||!!o.busy?.();else{o.object.scale.setScalar(Math.max(.001,o.showK)),o.object.visible=o.showK>.01;let c=bs.find(l=>l.p.id===r);c&&c.cross.forEach(l=>l.visible=o.showK<.5)}o.object.visible&&o.update?.(e,i,{hovered:Tn?.id===r&&oh})}let n=Sp(i),s=document.body.classList.contains("sheet-on")||document.body.classList.contains("story-on");s&&!sh?sh=i:s||(sh=0),n&&!(s&&i-sh>800)&&!document.hidden?(An.render(hn,ce),h2(i)):bi.last=0,lo.resting=!n}var bi={last:0,sum:0,n:0};function h2(i){if(bi.last){let e=i-bi.last;e<250&&(bi.sum+=e,bi.n++)}if(bi.last=i,bi.n<90)return;let t=bi.sum/bi.n;bi.sum=0,bi.n=0,t>30&&rh>.5&&(rh=Math.max(.5,rh*.75),An.setPixelRatio(vu()),An.setSize(innerWidth,innerHeight))}var zp=performance.now(),sh=0;function pr(){zp=performance.now()}["pointermove","pointerdown","wheel","keydown","touchstart","resize"].forEach(i=>addEventListener(i,pr,{passive:!0}));var Hp=()=>!1;requestAnimationFrame(lo);addEventListener("resize",()=>{Ap(),he.maxDistance=Math.max(150,Dn.pos.distanceTo(Dn.target)*1.25),An.setPixelRatio(vu()),An.setSize(innerWidth,innerHeight),_e(28)&&(clearTimeout(bp),bp=setTimeout(()=>{Op(),Ut==="map"?(mn=null,ce.position.copy(Dn.pos),he.target.copy(Dn.target),ce.lookAt(Dn.target),he.update()):Ut==="project"&&Tn?Ui[Tn.id]?.resize?.():Ut==="cv"&&(Ut="map",Bp()),pr()},120))});var bp=0;ce.position.copy(Dn.pos);he.target.copy(Dn.target);ce.lookAt(Dn.target);he.update();document.body.classList.add("loaded");Ut="map";he.enabled=!0;fh.hint?.classList.add("show");Ip.addEventListener("wheel",i=>{i.preventDefault(),An.domElement.dispatchEvent(new WheelEvent("wheel",i))},{passive:!1});var Vp=cp({THREE:ys,scene:hn,camera:ce,PROJECTS:dr,nameMark:ze,EMAIL:Dp,calm:po,canvas:An.domElement,getMode:()=>Ut,getCurrent:()=>Tn,emailZ:()=>Np,emailX:()=>Up,markDim:()=>Ss,openProject:Aa,openStory:ph,HILL:_u,hovering:()=>!!Fe,nextProject:Fp,nextTitle:i=>wu(i)?.title,closeNote:()=>{if(Fe&&Ut==="map"){let i=Fe;i.el.classList.remove("on"),Fe=null,i.on=0,i.tOff=performance.now()}},replayGuide:()=>{ye.el&&(ye.el.remove(),ye.el=null),Object.assign(ye,{t0:-1,parts:[],items:[],out:-1,rush:!1}),Fi.touched=!1,kp(),pr()}});Hp=i=>Vp.busy(i);{let i=nh&&Su(nh);i?(Fi.touched=!0,Es.place(1,i.address),Aa(i).then(()=>{Ut==="map"&&Es.place(0)})):Es.place(0)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
