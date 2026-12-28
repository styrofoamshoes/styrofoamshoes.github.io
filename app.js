(()=>{var Up=Object.defineProperty;var ch=(i,t)=>{for(var e in t)Up(i,e,{get:t[e],enumerable:!0})};var Fp=EventTarget.prototype.addEventListener;EventTarget.prototype.addEventListener=function(i,t,e){return i==="click"&&this instanceof Element&&this.tagName!=="CANVAS"&&this!==document.body&&this!==document.documentElement&&!this.matches(".plock, .lightbox, #sheet, .reader, .rd-pages")&&!this.hasAttribute("data-noclk")&&this.setAttribute("data-clk",""),Fp.call(this,i,t,e)};var Tu='a[href], button:not(:disabled), [role="button"], label[for], select, summary, input[type="submit"], input[type="button"], [data-clk], .clk-on';var xs={};ch(xs,{ACESFilmicToneMapping:()=>er,BackSide:()=>Sn,Box3:()=>Fn,BoxGeometry:()=>Vi,BufferAttribute:()=>Hn,BufferGeometry:()=>nn,CanvasTexture:()=>hs,CatmullRomCurve3:()=>Hr,Color:()=>le,DataTexture:()=>Is,DirectionalLight:()=>js,DoubleSide:()=>In,EdgesGeometry:()=>Zs,Euler:()=>ti,Float32BufferAttribute:()=>Fe,Fog:()=>qs,FrontSide:()=>xi,Group:()=>$e,HemisphereLight:()=>Ks,InstancedBufferGeometry:()=>Qo,InstancedInterleavedBuffer:()=>ta,InterleavedBufferAttribute:()=>Uo,Line3:()=>ea,LineBasicMaterial:()=>Ds,LineSegments:()=>$s,MOUSE:()=>On,MathUtils:()=>Ln,Matrix4:()=>we,Mesh:()=>De,MeshBasicMaterial:()=>Gn,MeshStandardMaterial:()=>Gi,MultiplyBlending:()=>fs,PerspectiveCamera:()=>vn,Plane:()=>cn,PlaneGeometry:()=>Mn,Quaternion:()=>Ze,Raycaster:()=>ni,SRGBColorSpace:()=>ln,Scene:()=>Ys,ShaderLib:()=>yi,ShaderMaterial:()=>ei,Shape:()=>Vr,ShapeGeometry:()=>Yo,ShapeUtils:()=>Cs,Sphere:()=>ls,TOUCH:()=>Wn,TextureLoader:()=>ds,UniformsLib:()=>Dt,UniformsUtils:()=>Cc,Vector2:()=>wt,Vector3:()=>P,Vector4:()=>We,WebGLRenderer:()=>jr,WireframeGeometry:()=>$o});var On={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pd=0,Yh=1,md=2;var ia=1,gd=2,Yr=3,xi=0,Sn=1,In=2,Qs=0,$r=1,$h=2,Zh=3,fs=4,_d=5;var tr=100,xd=101,yd=102,vd=103,Md=104,Sd=200,bd=201,Ed=202,wd=203,Jh=204,Kh=205,Td=206,Ad=207,Rd=208,Cd=209,Pd=210,Id=211,Ld=212,Dd=213,Nd=214,sl=0,rl=1,ol=2,Lr=3,al=4,ll=5,cl=6,hl=7,jh=0,Ud=1,Fd=2,Wi=0,Qh=1,t0=2,e0=3,er=4,n0=5,i0=6,s0=7;var r0=300,nr=301,Zr=302,Vl=303,Gl=304,ul=1e3,Hi=1001,dl=1002,Pn=1003,Od=1004;var sa=1005;var Zn=1006,Wl=1007;var ps=1008;var ii=1009,o0=1010,a0=1011,Jr=1012,Xl=1013,Ci=1014,Pi=1015,Ii=1016,ql=1017,Yl=1018,ir=1020,l0=35902,c0=35899,h0=1021,u0=1022,Li=1023,as=1026,ms=1027,d0=1028,$l=1029,Os=1030,Zl=1031;var Jl=1033,ra=33776,oa=33777,aa=33778,la=33779,Kl=35840,jl=35841,Ql=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37488,rc=37489,ca=37490,oc=37491,ac=37808,lc=37809,cc=37810,hc=37811,uc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,_c=37818,xc=37819,yc=37820,vc=37821,Mc=36492,Sc=36494,bc=36495,Ec=36283,wc=36284,ha=36285,Tc=36286;var Ro=2300,fl=2301,el=2302,Fh=2303,Oh=2400,Bh=2401,kh=2402;var Bd=3200;var Ac=0,kd=1,gs="",ln="srgb",Co="srgb-linear",Po="linear",Le="srgb";var nl=7680;var zd=519,Hd=512,Vd=513,Gd=514,f0=515,Wd=516,Xd=517,p0=518,m0=519,g0=35044;var _0="300 es",_i=2e3,Dr=2001;function Op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=Nr("canvas");return i.style.display="block",i}var Au={},Ur=null;function Io(...i){let t="THREE."+i.shift();Ur?Ur("log",t,...i):console.log(t,...i)}function Yd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Yd(i);let t="THREE."+i.shift();if(Ur)Ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=Yd(i);let t="THREE."+i.shift();if(Ur)Ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Eo(...i){let t=i.join(" ");t in Au||(Au[t]=!0,Kt(...i))}function $d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zd={[sl]:sl,[ol]:cl,[al]:al,[Lr]:ll,[rl]:rl,[cl]:ol,[hl]:hl,[ll]:Lr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=1234567,Pr=Math.PI/180,Fr=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function x0(i,t){return(i%t+t)%t}function kp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zp(i,t,e){return i!==t?(e-i)/(t-i):0}function wo(i,t,e){return(1-e)*i+e*t}function Hp(i,t,e,n){return wo(i,t,1-Math.exp(-e*n))}function Vp(i,t=1){return t-Math.abs(x0(i,t*2)-t)}function Gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qp(i,t){return i+Math.random()*(t-i)}function Yp(i){return i*(.5-Math.random())}function $p(i){i!==void 0&&(Ru=i);let t=Ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zp(i){return i*Pr}function Jp(i){return i*Fr}function Kp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function y0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function v0(i,t){if(t.constructor===Float32Array)return i;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function M0(i,t){if(t.constructor===Float32Array)return i;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ln={DEG2RAD:Pr,RAD2DEG:Fr,generateUUID:_s,clamp:se,euclideanModulo:x0,mapLinear:kp,inverseLerp:zp,lerp:wo,damp:Hp,pingpong:Vp,smoothstep:Gp,smootherstep:Wp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:$p,degToRad:Zp,radToDeg:Jp,isPowerOfTwo:Kp,ceilPowerOfTwo:jp,floorPowerOfTwo:y0,setQuaternionFromProperEuler:Qp,normalize:M0,denormalize:v0},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(u!==y||c!==d||l!==f||h!==g){let p=c*d+l*f+h*g+u*y;p<0&&(d=-d,f=-f,g=-g,y=-y,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),b=Math.sin(x);m=Math.sin(m*x)/b,a=Math.sin(a*x)/b,c=c*m+d*a,l=l*m+f*a,h=h*m+g*a,u=u*m+y*a}else{c=c*m+d*a,l=l*m+f*a,h=h*m+g*a,u=u*m+y*a;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new P,Cu=new Ze,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],x=s[1],b=s[4],v=s[7],M=s[2],E=s[5],_=s[8];return r[0]=o*y+a*x+c*M,r[3]=o*p+a*b+c*E,r[6]=o*m+a*v+c*_,r[1]=l*y+h*x+u*M,r[4]=l*p+h*b+u*E,r[7]=l*m+h*v+u*_,r[2]=d*y+f*x+g*M,r[5]=d*p+f*b+g*E,r[8]=d*m+f*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return Eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return Eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uh=new re,Pu=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let i={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Co]:{primaries:t,whitePoint:n,transfer:Po,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var ye=tm();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pr===void 0&&(pr=Nr("canvas")),pr.width=t.width,pr.height=t.height;let s=pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(os(e[n]/255)*255):e[n]=os(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dh(s[o].image)):r.push(dh(s[o]))}else r=dh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var nm=0,fh=new P,Vn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Zn,o=ps,a=Li,c=ii,l=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=_s(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==r0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ul:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ul:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=r0;Vn.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(f+1)/2,M=(m+1)/2,E=(h+d)/4,_=(u+y)/4,T=(g+p)/4;return b>v&&b>M?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=_/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=_/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lo=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var we=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,y,p)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),o=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-y*l,e[9]=-a*c,e[2]=y-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,y=l*u;e[0]=d+y*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=y+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,y=l*u;e[0]=d-y*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Es.crossVectors(n,oi),Es.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Es.crossVectors(n,oi)),Es.normalize(),Aa.crossVectors(oi,Es),s[0]=Es.x,s[4]=Aa.x,s[8]=oi.x,s[1]=Es.y,s[5]=Aa.y,s[9]=oi.y,s[2]=Es.z,s[6]=Aa.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],x=n[3],b=n[7],v=n[11],M=n[15],E=s[0],_=s[4],T=s[8],N=s[12],L=s[1],C=s[5],z=s[9],Y=s[13],D=s[2],O=s[6],V=s[10],X=s[14],j=s[3],W=s[7],Z=s[11],J=s[15];return r[0]=o*E+a*L+c*D+l*j,r[4]=o*_+a*C+c*O+l*W,r[8]=o*T+a*z+c*V+l*Z,r[12]=o*N+a*Y+c*X+l*J,r[1]=h*E+u*L+d*D+f*j,r[5]=h*_+u*C+d*O+f*W,r[9]=h*T+u*z+d*V+f*Z,r[13]=h*N+u*Y+d*X+f*J,r[2]=g*E+y*L+p*D+m*j,r[6]=g*_+y*C+p*O+m*W,r[10]=g*T+y*z+p*V+m*Z,r[14]=g*N+y*Y+p*X+m*J,r[3]=x*E+b*L+v*D+M*j,r[7]=x*_+b*C+v*O+M*W,r[11]=x*T+b*z+v*V+M*Z,r[15]=x*N+b*Y+v*X+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],p=t[11],m=t[15],x=c*f-l*d,b=a*f-l*u,v=a*d-c*u,M=o*f-l*h,E=o*d-c*h,_=o*u-a*h;return e*(y*x-p*b+m*v)-n*(g*x-p*M+m*E)+s*(g*b-y*M+m*_)-r*(g*v-y*E+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],p=t[14],m=t[15],x=e*a-n*o,b=e*c-s*o,v=e*l-r*o,M=n*c-s*a,E=n*l-r*a,_=s*l-r*c,T=h*y-u*g,N=h*p-d*g,L=h*m-f*g,C=u*p-d*y,z=u*m-f*y,Y=d*m-f*p,D=x*Y-b*z+v*C+M*L-E*N+_*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(a*Y-c*z+l*C)*O,t[1]=(s*z-n*Y-r*C)*O,t[2]=(y*_-p*E+m*M)*O,t[3]=(d*E-u*_-f*M)*O,t[4]=(c*L-o*Y-l*N)*O,t[5]=(e*Y-s*L+r*N)*O,t[6]=(p*v-g*_-m*b)*O,t[7]=(h*_-d*v+f*b)*O,t[8]=(o*z-a*L+l*T)*O,t[9]=(n*L-e*z-r*T)*O,t[10]=(g*E-y*v+m*x)*O,t[11]=(u*v-h*E-f*x)*O,t[12]=(a*N-o*C-c*T)*O,t[13]=(e*C-n*N+s*T)*O,t[14]=(y*b-g*M-p*x)*O,t[15]=(h*M-u*b+d*x)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,y=o*h,p=o*u,m=a*u,x=c*l,b=c*h,v=c*u,M=n.x,E=n.y,_=n.z;return s[0]=(1-(y+m))*M,s[1]=(f+v)*M,s[2]=(g-b)*M,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+m))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(g+b)*_,s[9]=(p-x)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=mr.set(s[0],s[1],s[2]).length(),a=mr.set(s[4],s[5],s[6]).length(),c=mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wi.copy(this);let l=1/o,h=1/a,u=1/c;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===_i)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Dr)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===_i)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Dr)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mr=new P,wi=new we,im=new P(0,0,0),sm=new P(1,1,1),Es=new P,Aa=new P,oi=new P,Lu=new we,Du=new Ze,ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,Nu=new P,gr=new Ze,ts=new we,Ra=new P,xo=new P,om=new P,am=new Ze,Uu=new P(1,0,0),Fu=new P(0,1,0),Ou=new P(0,0,1),Bu={type:"added"},lm={type:"removed"},_r={type:"childadded",child:null},ph={type:"childremoved",child:null},Un=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new ti,n=new Ze,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new re}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Nu.copy(t).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(xo,Ra,this.up):ts.lookAt(Ra,xo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(ts),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),_r.child=t,this.dispatchEvent(_r),_r.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new P(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=x0(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mh(o,r,t+1/3),this.g=mh(o,r,t),this.b=mh(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ye.workingToColorSpace(zn.copy(this),t),Math.round(se(zn.r*255,0,255))*65536+Math.round(se(zn.g*255,0,255))*256+Math.round(se(zn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=ln){ye.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(Ca);let n=wo(ws.h,Ca.h,e),s=wo(ws.s,Ca.s,e),r=wo(ws.l,Ca.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new le;le.NAMES=Jd;var qs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new P,es=new P,gh=new P,ns=new P,xr=new P,yr=new P,ku=new P,_h=new P,xh=new P,yh=new P,vh=new We,Mh=new We,Sh=new We,rs=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),es.subVectors(n,e),gh.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(es),c=Ti.dot(gh),l=es.dot(es),h=es.dot(gh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ns.x),c.addScaledVector(o,ns.y),c.addScaledVector(a,ns.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return vh.setScalar(0),Mh.setScalar(0),Sh.setScalar(0),vh.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,n),Sh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vh,r.x),o.addScaledVector(Mh,r.y),o.addScaledVector(Sh,r.z),o}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),es.subVectors(t,e),Ti.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ti.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),yr.subVectors(r,n),_h.subVectors(t,n);let c=xr.dot(_h),l=yr.dot(_h);if(c<=0&&l<=0)return e.copy(n);xh.subVectors(t,s);let h=xr.dot(xh),u=yr.dot(xh);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(xr,o);yh.subVectors(t,r);let f=xr.dot(yh),g=yr.dot(yh);if(g>=0&&f<=g)return e.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(yr,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return ku.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(ku,a);let m=1/(p+y+d);return o=y*m,a=d*m,e.copy(n).addScaledVector(xr,o).addScaledVector(yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),Ia.subVectors(this.max,yo),vr.subVectors(t.a,yo),Mr.subVectors(t.b,yo),Sr.subVectors(t.c,yo),Ts.subVectors(Mr,vr),As.subVectors(Sr,Mr),Vs.subVectors(vr,Sr);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-Vs.z,Vs.y,Ts.z,0,-Ts.x,As.z,0,-As.x,Vs.z,0,-Vs.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-Vs.y,Vs.x,0];return!bh(e,vr,Mr,Sr,Ia)||(e=[1,0,0,0,1,0,0,0,1],!bh(e,vr,Mr,Sr,Ia))?!1:(La.crossVectors(Ts,As),e=[La.x,La.y,La.z],bh(e,vr,Mr,Sr,Ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new P,new P,new P,new P,new P,new P,new P,new P],Ai=new P,Pa=new Fn,vr=new P,Mr=new P,Sr=new P,Ts=new P,As=new P,Vs=new P,yo=new P,Ia=new P,La=new P,Gs=new P;function bh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=t.dot(Gs),l=e.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var pn=new P,Da=new wt,hm=0,Hn=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=g0,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=t!==void 0?Rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):v0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):M0(t,this.array)}};var Do=class extends Hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var No=class extends Hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Fe=class extends Hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},um=new Fn,vo=new P,Eh=new P,ls=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(Eh)),this.expandByPoint(vo.copy(t.center).sub(Eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dm=0,gi=new we,wh=new Un,br=new P,ai=new Fn,Mo=new Fn,Cn=new P,nn=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?No:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(ai.min,Mo.min),ai.expandByPoint(Cn),Cn.addVectors(ai.max,Mo.max),ai.expandByPoint(Cn)):(ai.expandByPoint(Mo.min),ai.expandByPoint(Mo.max))}ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Cn.fromBufferAttribute(a,l),c&&(br.fromBufferAttribute(t,l),Cn.add(br)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new P,c[N]=new P;let h=new P,u=new P,d=new P,f=new wt,g=new wt,y=new wt,p=new P,m=new P;function x(N,L,C){l[N]=l[L]=l[C]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,L),y.fromBufferAttribute(r,C),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let z=1/(g.x*y.y-y.x*g.y);isFinite(z)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(z),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(z),a[N].add(p),a[L].add(p),a[C].add(p),c[N].add(m),c[L].add(m),c[C].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,L=b.length;N<L;++N){let C=b[N],z=C.start,Y=C.count;for(let D=z,O=z+Y;D<O;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new P,M=new P,E=new P,_=new P;function T(N){E.fromBufferAttribute(s,N),_.copy(E);let L=a[N];v.copy(L),v.sub(E.multiplyScalar(E.dot(L))).normalize(),M.crossVectors(_,L);let z=M.dot(c[N])<0?-1:1;o.setXYZW(N,v.x,v.y,v.z,z)}for(let N=0,L=n.count;N<L;++N)l[N]&&T(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Hn(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=g0,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $n=new P,Uo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Rc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):v0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):M0(t,this.data.array)}},Th=new P,fm=new P,pm=new re,cn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Th.subVectors(n,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pm.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,cs=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=$r,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Kh,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ss=new P,Ah=new P,Na=new P,Ua=new P,Ps=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ah.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Na),a=Ua.dot(this.direction),c=-Ua.dot(Na),l=Ua.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ah).addScaledVector(Na,d),f}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,y=e.y-o.y,p=e.z-o.z,m=n.x-o.x,x=n.y-o.y,b=n.z-o.z,v=Math.abs(c),M=Math.abs(l),E=Math.abs(h),_,T,N,L,C,z,Y,D,O,V,X,j;if(v>=M&&v>=E?(N=c,z=u,O=g,j=m,c>=0?(_=l,T=h,L=d,C=f,Y=y,D=p,V=x,X=b):(_=h,T=l,L=f,C=d,Y=p,D=y,V=b,X=x)):M>=E?(N=l,z=d,O=y,j=x,l>=0?(_=h,T=c,L=f,C=u,Y=p,D=g,V=b,X=m):(_=c,T=h,L=u,C=f,Y=g,D=p,V=m,X=b)):(N=h,z=f,O=p,j=b,h>=0?(_=c,T=l,L=u,C=d,Y=g,D=y,V=m,X=x):(_=l,T=c,L=d,C=u,Y=y,D=g,V=x,X=m)),N===0)return null;let W=_/N,Z=T/N,J=1/N,mt=L-W*z,Ut=C-Z*z,B=Y-W*O,ot=D-Z*O,ct=V-W*j,pt=X-Z*j,ft=ct*ot-pt*B,Bt=mt*pt-Ut*ct,pe=B*Ut-ot*mt;if(s){if(ft<0||Bt<0||pe<0)return null}else if((ft<0||Bt<0||pe<0)&&(ft>0||Bt>0||pe>0))return null;let at=ft+Bt+pe;if(at===0)return null;let Wt=J*(ft*z+Bt*O+pe*j);return(at>0?Wt<0:Wt>0)?null:this.at(Wt/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new we,Ws=new Ps,Fa=new ls,Vu=new P,Oa=new P,Ba=new P,ka=new P,Rh=new P,za=new P,Gu=new P,Ha=new P,De=class extends Un{constructor(t=new nn,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){za.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Rh.fromBufferAttribute(u,t),o?za.addScaledVector(Rh,h):za.addScaledVector(Rh.sub(e),h))}e.add(za)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(Fa.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Fa,Vu)===null||Ws.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(Hu.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,M=b;v<M;v+=3){let E=a.getX(v),_=a.getX(v+1),T=a.getX(v+2);s=Va(this,m,t,n,l,h,u,E,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=a.getX(p),b=a.getX(p+1),v=a.getX(p+2);s=Va(this,o,t,n,l,h,u,x,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),b=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,M=b;v<M;v+=3){let E=v,_=v+1,T=v+2;s=Va(this,m,t,n,l,h,u,E,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=p,b=p+1,v=p+2;s=Va(this,o,t,n,l,h,u,x,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function gm(i,t,e,n,s,r,o,a){let c;if(t.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===xi,a),c===null)return null;Ha.copy(a),Ha.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ha);return l<e.near||l>e.far?null:{distance:l,point:Ha.clone(),object:i}}function Va(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Oa),i.getVertexPosition(c,Ba),i.getVertexPosition(l,ka);let h=gm(i,t,e,n,Oa,Ba,ka,Gu);if(h){let u=new P;rs.getBarycoord(Gu,Oa,Ba,ka,u),s&&(h.uv=rs.getInterpolatedAttribute(s,a,c,l,u,new wt)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,c,l,u,new wt)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};rs.getNormal(Oa,Ba,ka,d.normal),h.face=d,h.barycoord=u}return h}var Is=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Pn,h=Pn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=new ls,_m=new wt(.5,.5),Ga=new P,Ls=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],x=r[12],b=r[13],v=r[14],M=r[15];if(s[0].setComponents(l-o,f-h,m-g,M-x).normalize(),s[1].setComponents(l+o,f+h,m+g,M+x).normalize(),s[2].setComponents(l+a,f+u,m+y,M+b).normalize(),s[3].setComponents(l-a,f-u,m-y,M-b).normalize(),n)s[4].setComponents(c,d,p,v).normalize(),s[5].setComponents(l-c,f-d,m-p,M-v).normalize();else if(s[4].setComponents(l-c,f-d,m-p,M-v).normalize(),e===_i)s[5].setComponents(l+c,f+d,m+p,M+v).normalize();else if(e===Dr)s[5].setComponents(c,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=_m.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wu=new we,xl=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ls),n[s].setFromProjectionMatrix(Wu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ls),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ds=class extends cs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yl=new P,vl=new P,Xu=new we,So=new Ps,Wa=new ls,Ch=new P,qu=new P,Ml=class extends Un{constructor(t=new nn,e=new Ds){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yl.fromBufferAttribute(e,s-1),vl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yl.distanceTo(vl);t.setAttribute("lineDistance",new Fe(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,t.ray.intersectsSphere(Wa)===!1)return;Xu.copy(s).invert(),So.copy(t.ray).applyMatrix4(Xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=l){let m=h.getX(y),x=h.getX(y+1),b=Xa(this,t,So,c,m,x,y);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=Xa(this,t,So,c,y,p,g-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=l){let m=Xa(this,t,So,c,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=Xa(this,t,So,c,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(yl.fromBufferAttribute(a,s),vl.fromBufferAttribute(a,r),e.distanceSqToSegment(yl,vl,Ch,qu)>n)return;Ch.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ch);if(!(l<t.near||l>t.far))return{distance:l,point:qu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Yu=new P,$u=new P,$s=class extends Ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yu.fromBufferAttribute(e,s),$u.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yu.distanceTo($u);t.setAttribute("lineDistance",new Fe(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fo=class extends Vn{constructor(t=[],e=nr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends Vn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Vn{constructor(t,e,n=Ci,s,r,o,a=Pn,c=Pn,l,h=as,u=1){if(h!==as&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oo=class extends us{constructor(t,e=Ci,n=nr,s,r,o=Pn,a=Pn,c,l=as){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Bo=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vi=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function g(y,p,m,x,b,v,M,E,_,T,N){let L=v/_,C=M/T,z=v/2,Y=M/2,D=E/2,O=_+1,V=T+1,X=0,j=0,W=new P;for(let Z=0;Z<V;Z++){let J=Z*C-Y;for(let mt=0;mt<O;mt++){let Ut=mt*L-z;W[y]=Ut*x,W[p]=J*b,W[m]=D,l.push(W.x,W.y,W.z),W[y]=0,W[p]=0,W[m]=E>0?1:-1,h.push(W.x,W.y,W.z),u.push(mt/_),u.push(1-Z/T),X+=1}}for(let Z=0;Z<T;Z++)for(let J=0;J<_;J++){let mt=d+J+O*Z,Ut=d+J+O*(Z+1),B=d+(J+1)+O*(Z+1),ot=d+(J+1)+O*Z;c.push(mt,Ut,ot),c.push(Ut,B,ot),j+=6}a.addGroup(f,j,N),f+=j,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qa=new P,Ya=new P,Ph=new P,$a=new rs,Zs=class extends nn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Pr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:p,c:m}=$a;if(y.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),$a.getNormal(Ph),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let b=(x+1)%3,v=u[x],M=u[b],E=$a[h[x]],_=$a[h[b]],T=`${v}_${M}`,N=`${M}_${v}`,L=d.get(N);L?(Ph.dot(L.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(_.x,_.y,_.z)),d.set(N,null)):d.has(T)||d.set(T,{index0:l[x],index1:l[b],normal:Ph.clone()})}}for(let g of d.values())if(g){let{index0:y,index1:p}=g;qa.fromBufferAttribute(a,y),Ya.fromBufferAttribute(a,p),f.push(qa.x,qa.y,qa.z),f.push(Ya.x,Ya.y,Ya.z)}this.setAttribute("position",new Fe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new wt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new we;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function S0(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Zu=new P,Ju=new P,Ih=new S0,Lh=new S0,Dh=new S0,Hr=class extends ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ju.subVectors(s[0],s[1]).add(s[0]),l=Ju);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),Ih.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,y,p),Lh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,y,p),Dh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Lh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Dh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ih.calc(c),Lh.calc(c),Dh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function xm(i,t){let e=1-i;return e*e*t}function ym(i,t){return 2*(1-i)*i*t}function vm(i,t){return i*i*t}function To(i,t,e,n){return xm(i,t)+ym(i,e)+vm(i,n)}function Mm(i,t){let e=1-i;return e*e*e*t}function Sm(i,t){let e=1-i;return 3*e*e*i*t}function bm(i,t){return 3*(1-i)*i*i*t}function Em(i,t){return i*i*i*t}function Ao(i,t,e,n,s){return Mm(i,t)+Sm(i,e)+bm(i,n)+Em(i,s)}var ko=class extends ci{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bl=class extends ci{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y),Ao(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends ci{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends ci{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends ci{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(To(t,s.x,r.x,o.x),To(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends ci{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(To(t,s.x,r.x,o.x),To(t,s.y,r.y,o.y),To(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ku(a,c.x,l.x,h.x,u.x),Ku(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},ju=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:Hr,CubicBezierCurve:ko,CubicBezierCurve3:bl,EllipseCurve:zr,LineCurve:zo,LineCurve3:El,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:wl,SplineCurve:Vo}),Tl=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ju[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ju[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Go=class extends Tl{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new zo(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ho(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ko(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new zr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vr=class extends Go{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Go().fromJSON(s))}return this}};function wm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Pm(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Wo(r,o,e,a,c,l,0),o}function Kd(i,t,e,n,s){let r;if(s===Hm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Qu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Qu(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(qo(r),r=r.next),r}function Js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Um(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Am(i,n,s,r):Tm(i)){t.push(c.i,i.i,l.i),qo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Rm(Js(i),t),Wo(i,t,e,n,s,r,2)):o===2&&Cm(i,t,e,n,s,r):Wo(Js(i),t,e,n,s,r,1);break}}}function Tm(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&bo(s,a,r,c,o,l,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Am(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),y=Math.max(a,c,l),p=Math.max(h,u,d),m=zh(f,g,t,e,n),x=zh(y,p,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=m&&v&&v.z<=x;){if(b.x>=f&&b.x<=y&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&bo(a,h,c,u,l,d,b.x,b.y)&&Ke(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&bo(a,h,c,u,l,d,v.x,v.y)&&Ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=y&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&bo(a,h,c,u,l,d,b.x,b.y)&&Ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&bo(a,h,c,u,l,d,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Rm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gr(n,s)&&Qd(n,e,e.next,s)&&Xo(n,s)&&Xo(s,n)&&(t.push(n.i,e.i,s.i),qo(e),qo(e.next),e=i=s),e=e.next}while(e!==i);return Js(e)}function Cm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bm(o,a)){let c=tf(o,a);o=Js(o,o.next),c=Js(c,c.next),Wo(o,t,e,n,s,r,0),Wo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Kd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Om(l))}s.sort(Im);for(let r=0;r<s.length;r++)e=Lm(s[r],e);return e}function Im(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Lm(i,t){let e=Dm(i,t);if(!e)return t;let n=tf(e,i);return Js(n,n.next),Js(e,e.next)}function Dm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,e))return e;do{if(Gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&jd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Xo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Nm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Nm(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function Um(i,t,e,n){let s=i;do s.z===0&&(s.z=zh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fm(s)}function Fm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function zh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function bo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&jd(i,t,e,n,s,r,o,a)}function Bm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!km(i,t)&&(Xo(i,t)&&Xo(t,i)&&zm(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||Gr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gr(i,t){return i.x===t.x&&i.y===t.y}function Qd(i,t,e,n){let s=Ja(Ke(i,t,e)),r=Ja(Ke(i,t,n)),o=Ja(Ke(e,n,i)),a=Ja(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Za(i,e,t)||r===0&&Za(i,n,t)||o===0&&Za(e,i,n)||a===0&&Za(e,t,n))}function Za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ja(i){return i>0?1:i<0?-1:0}function km(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xo(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function zm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function tf(i,t){let e=Hh(i.i,i.x,i.y),n=Hh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qu(i,t,e,n){let s=Hh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vh=class{static triangulate(t,e,n=2){return wm(t,e,n)}},Cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];td(t),ed(n,t);let o=t.length;e.forEach(td);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ed(n,e[c]);let a=Vh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function td(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ed(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Mn=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let x=m*d-o;for(let b=0;b<l;b++){let v=b*u-r;g.push(v,-x,0),y.push(0,0,1),p.push(b/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let b=x+l*m,v=x+l*(m+1),M=x+1+l*(m+1),E=x+1+l*m;f.push(b,v,E),f.push(v,M,E)}this.setIndex(f),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(y,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Yo=class i extends nn{constructor(t=new Vr([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Cs.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Cs.isClockWise(x)===!0&&(g[p]=x.reverse())}let y=Cs.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=y.length;p<m;p++){let x=y[p],b=x[0]+u,v=x[1]+u,M=x[2]+u;n.push(b,v,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Vm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var $o=class extends nn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new P,r=new P;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let g=d,y=d+f;g<y;g+=3)for(let p=0;p<3;p++){let m=a.getX(g+p),x=a.getX(g+(p+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,x),nd(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),nd(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Fe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function nd(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(id(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xn(i){let t={};for(let e=0;e<i.length;e++){let n=sr(i[e]);for(let s in n)t[s]=n[s]}return t}function id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function b0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Cc={clone:sr,merge:Xn},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=Gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Al=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gi=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rl=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,a=2*e-n;break;case kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bh:o=t,c=2*n-e;break;case kh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,b=(-1-f)*p+(1.5+f)*y+.5*g,v=f*p-f*y;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+x*o[l+M]+b*o[c+M]+v*o[u+M];return r}},Il=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ll=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dl=class extends Ns{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*y+o[c+p]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let y=o[l+g],p=o[c+g],m=f*d+g*2,x=u[m],b=u[m+1],v=t*d+g*2,M=h[v],E=h[v+1],_=Ym(n,e,x,M,s);r[g]=ef(_,y,b,E,p)}return r}};function ef(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ym(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ef(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=qm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ka(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case el:e=this.InterpolantFactoryMethodSmooth;break;case Fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ka(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ka(this.settings)&&(rd(this.settings.inTangents,t),rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ie("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ie("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Bp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ie("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=fl;var Us=class extends hi{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Ro;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="color";var Ul=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="number";var Fl=class extends Ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ze.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zo=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends hi{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Ro;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="vector";var il={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(od(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!od(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function od(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new Bl,Wr=class{constructor(t){this.manager=t!==void 0?t:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=new WeakMap,kl=class extends Wr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=il.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=wr.get(o);u===void 0&&(u=[],wr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Nr("img");function c(){h(),e&&e(this);let u=wr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}wr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),il.remove(`image:${t}`);let d=wr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}wr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),il.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ds=class extends Wr{constructor(t){super(t)}load(t,e,n,s){let r=new Vn,o=new kl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Jo=class extends Un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ks=class extends Jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nh=new we,ad=new P,ld=new P,zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(ad),ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ld),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ja=new P,Qa=new Ze,zi=new P,Ko=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ja,Qa,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ja,Qa,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new P,cd=new wt,hd=new wt,vn=class extends Ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,cd,hd),e.subVectors(hd,cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var jo=class extends Ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends zl{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qo=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Tr=-90,Ar=1,Xr=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Tr,Ar,t,e);s.layers=this.layers,this.add(s);let r=new vn(Tr,Ar,t,e);r.layers=this.layers,this.add(r);let o=new vn(Tr,Ar,t,e);o.layers=this.layers,this.add(o);let a=new vn(Tr,Ar,t,e);a.layers=this.layers,this.add(a);let c=new vn(Tr,Ar,t,e);c.layers=this.layers,this.add(c);let l=new vn(Tr,Ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var E0="\\[\\]\\.:\\/",$m=new RegExp("["+E0+"]","g"),w0="[^"+E0+"]",Zm="[^"+E0.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",w0),Km=/(WCOD+)?/.source.replace("WCOD",Zm),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",w0),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",w0),tg=new RegExp("^"+Jm+Km+jm+Qm+"$"),eg=["material","materials","bones","map"],Wh=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($m,"")}static parseTrackName(t){let e=tg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Wh;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yv=new Float32Array(1);var ta=class extends _l{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ud=new we,ni=class{constructor(t,e,n=0,s=1/0){this.ray=new Ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ud.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ud),this}intersectObject(t,e=!0,n=[]){return Xh(t,this,n,e),n.sort(dd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xh(t[s],this,n,e);return n.sort(dd),n}};function dd(i,t){return i.distance-t.distance}function Xh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xh(r[o],t,e,!0)}}var qr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var fd=new P,tl=new P,Rr=new P,Cr=new P,Uh=new P,ng=new P,ig=new P,ea=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){fd.subVectors(t,this.start),tl.subVectors(this.end,this.start);let n=tl.dot(tl);if(n===0)return 0;let r=tl.dot(fd)/n;return e&&(r=se(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=ng,n=ig){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,h=t.end;Rr.subVectors(l,a),Cr.subVectors(h,c),Uh.subVectors(a,c);let u=Rr.dot(Rr),d=Cr.dot(Cr),f=Cr.dot(Uh);if(u<=s&&d<=s)return e.copy(a),n.copy(c),e.distanceToSquared(n);if(u<=s)r=0,o=f/d,o=se(o,0,1);else{let g=Rr.dot(Uh);if(d<=s)o=0,r=se(-g/u,0,1);else{let y=Rr.dot(Cr),p=u*d-y*y;p!==0?r=se((y*f-g*d)/p,0,1):r=0,o=(y*r+f)/d,o<0?(o=0,r=se(-g/u,0,1)):o>1&&(o=1,r=se((y-g)/u,0,1))}}return e.copy(a).addScaledVector(Rr,r),n.copy(c).addScaledVector(Cr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var na=class extends Ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function T0(i,t,e,n){let s=sg(n);switch(e){case h0:return i*t;case d0:return i*t/s.components*s.byteLength;case $l:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case u0:return i*t*3/s.components*s.byteLength;case Li:return i*t*4/s.components*s.byteLength;case Jl:return i*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Kl:case Ql:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:case sc:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:case ca:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mc:case Sc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ec:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(i){switch(i){case ii:case o0:return{byteLength:1,components:1};case Jr:case a0:case Ii:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case Ci:case Xl:case Pi:return{byteLength:4,components:1};case l0:case c0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function og(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,s1=`uniform sampler2D dfgLUT;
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
}`,r1=`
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,_1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v1=`#if defined( USE_MORPHCOLORS )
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
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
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
}`,y_=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,E_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,A_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,C_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,D_=`#define TOON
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
}`,N_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,k_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:ag,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:_g,beginnormal_vertex:xg,bsdfs:yg,iridescence_fragment:vg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:wg,color_fragment:Tg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Ug,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:kg,envmap_pars_fragment:zg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:jg,envmap_vertex:Vg,fog_vertex:Gg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:$g,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Kg,lights_toon_fragment:Qg,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:o1,lights_fragment_end:a1,lightprobes_pars_fragment:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:u1,logdepthbuf_vertex:d1,map_fragment:f1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:_1,metalnessmap_pars_fragment:x1,morphinstance_vertex:y1,morphcolor_vertex:v1,morphnormal_vertex:M1,morphtarget_pars_vertex:S1,morphtarget_vertex:b1,normal_fragment_begin:E1,normal_fragment_maps:w1,normal_pars_fragment:T1,normal_pars_vertex:A1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:D1,opaque_fragment:N1,packing:U1,premultiplied_alpha_fragment:F1,project_vertex:O1,dithering_fragment:B1,dithering_pars_fragment:k1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:G1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:$1,skinnormal_vertex:Z1,specularmap_fragment:J1,specularmap_pars_fragment:K1,tonemapping_fragment:j1,tonemapping_pars_fragment:Q1,transmission_fragment:t_,transmission_pars_fragment:e_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:o_,background_frag:a_,backgroundCube_vert:l_,backgroundCube_frag:c_,cube_vert:h_,cube_frag:u_,depth_vert:d_,depth_frag:f_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:__,linedashed_vert:x_,linedashed_frag:y_,meshbasic_vert:v_,meshbasic_frag:M_,meshlambert_vert:S_,meshlambert_frag:b_,meshmatcap_vert:E_,meshmatcap_frag:w_,meshnormal_vert:T_,meshnormal_frag:A_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:L_,meshtoon_frag:D_,points_vert:N_,points_frag:U_,shadow_vert:F_,shadow_frag:O_,sprite_vert:B_,sprite_frag:k_},Dt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},yi={basic:{uniforms:Xn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Xn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Xn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Xn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Xn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Xn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Xn([Dt.points,Dt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Xn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Xn([Dt.common,Dt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Xn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Xn([Dt.sprite,Dt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Xn([Dt.common,Dt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Xn([Dt.lights,Dt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};yi.physical={uniforms:Xn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Pc={r:0,b:0,g:0},z_=new we,Tf=new re;Tf.set(-1,0,0,0,1,0,0,0,1);function H_(i,t,e,n,s,r){let o=new le(0),a=s===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let v=x.backgroundBlurriness>0;b=t.get(b,v)}return b}function g(x){let b=!1,v=f(x);v===null?p(o,a):v&&v.isColor&&(p(v,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,b){let v=f(b);v&&v.isCubeTexture?(l===void 0&&(l=new De(new Vi(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:sr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tf),l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Le,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new De(new Mn(2,2),new ei({name:"BackgroundMaterial",uniforms:sr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Le,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,b){x.getRGB(Pc,b0(i)),e.buffers.color.setClear(Pc.r,Pc.g,Pc.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:y,dispose:m}}function V_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,z,Y,D,O){let V=!1,X=u(C,D,Y,z);r!==X&&(r=X,l(r.object)),V=f(C,D,Y,O),V&&g(C,D,Y,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(C,z,Y,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,z,Y,D){let O=D.wireframe===!0,V=n[z.id];V===void 0&&(V={},n[z.id]=V);let X=C.isInstancedMesh===!0?C.id:0,j=V[X];j===void 0&&(j={},V[X]=j);let W=j[Y.id];W===void 0&&(W={},j[Y.id]=W);let Z=W[O];return Z===void 0&&(Z=d(c()),W[O]=Z),Z}function d(C){let z=[],Y=[],D=[];for(let O=0;O<e;O++)z[O]=0,Y[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Y,attributeDivisors:D,object:C,attributes:{},index:null}}function f(C,z,Y,D){let O=r.attributes,V=z.attributes,X=0,j=Y.getAttributes();for(let W in j)if(j[W].location>=0){let J=O[W],mt=V[W];if(mt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(mt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(mt=C.instanceColor)),J===void 0||J.attribute!==mt||mt&&J.data!==mt.data)return!0;X++}return r.attributesNum!==X||r.index!==D}function g(C,z,Y,D){let O={},V=z.attributes,X=0,j=Y.getAttributes();for(let W in j)if(j[W].location>=0){let J=V[W];J===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let mt={};mt.attribute=J,J&&J.data&&(mt.data=J.data),O[W]=mt,X++}r.attributes=O,r.attributesNum=X,r.index=D}function y(){let C=r.newAttributes;for(let z=0,Y=C.length;z<Y;z++)C[z]=0}function p(C){m(C,0)}function m(C,z){let Y=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;Y[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),O[C]!==z&&(i.vertexAttribDivisor(C,z),O[C]=z)}function x(){let C=r.newAttributes,z=r.enabledAttributes;for(let Y=0,D=z.length;Y<D;Y++)z[Y]!==C[Y]&&(i.disableVertexAttribArray(Y),z[Y]=0)}function b(C,z,Y,D,O,V,X){X===!0?i.vertexAttribIPointer(C,z,Y,O,V):i.vertexAttribPointer(C,z,Y,D,O,V)}function v(C,z,Y,D){y();let O=D.attributes,V=Y.getAttributes(),X=z.defaultAttributeValues;for(let j in V){let W=V[j];if(W.location>=0){let Z=O[j];if(Z===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let J=Z.normalized,mt=Z.itemSize,Ut=t.get(Z);if(Ut===void 0)continue;let B=Ut.buffer,ot=Ut.type,ct=Ut.bytesPerElement,pt=ot===i.INT||ot===i.UNSIGNED_INT||Z.gpuType===Xl;if(Z.isInterleavedBufferAttribute){let ft=Z.data,Bt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,pe=Z.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)m(W.location+at,ft.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let at=0;at<W.locationSize;at++)p(W.location+at);i.bindBuffer(i.ARRAY_BUFFER,B);for(let at=0;at<W.locationSize;at++)b(W.location+at,mt/W.locationSize,ot,J,Bt*ct,(pe+mt/W.locationSize*at)*ct,pt)}else{if(Z.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)m(W.location+ft,Z.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ft=0;ft<W.locationSize;ft++)p(W.location+ft);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ft=0;ft<W.locationSize;ft++)b(W.location+ft,mt/W.locationSize,ot,J,mt*ct,mt/W.locationSize*ft*ct,pt)}}else if(X!==void 0){let J=X[j];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(W.location,J);break;case 3:i.vertexAttrib3fv(W.location,J);break;case 4:i.vertexAttrib4fv(W.location,J);break;default:i.vertexAttrib1fv(W.location,J)}}}}x()}function M(){N();for(let C in n){let z=n[C];for(let Y in z){let D=z[Y];for(let O in D){let V=D[O];for(let X in V)h(V[X].object),delete V[X];delete D[O]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let z=n[C.id];for(let Y in z){let D=z[Y];for(let O in D){let V=D[O];for(let X in V)h(V[X].object),delete V[X];delete D[O]}}delete n[C.id]}function _(C){for(let z in n){let Y=n[z];for(let D in Y){let O=Y[D];if(O[C.id]===void 0)continue;let V=O[C.id];for(let X in V)h(V[X].object),delete V[X];delete O[C.id]}}}function T(C){for(let z in n){let Y=n[z],D=C.isInstancedMesh===!0?C.id:0,O=Y[D];if(O!==void 0){for(let V in O){let X=O[V];for(let j in X)h(X[j].object),delete X[j];delete O[V]}delete Y[D],Object.keys(Y).length===0&&delete n[z]}}}function N(){L(),o=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:L,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function G_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function W_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Li&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ii&&_!==Pi&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,maxSamples:M,samples:E}}function X_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let x=r?0:n,b=x*4,v=m.clippingState||null;c.value=v,v=h(g,d,b,f);for(let M=0;M!==b;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=f+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,v=f;b!==y;++b,v+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var fa=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Qs});r.uniforms.tEquirect.value=e;let o=new De(s,r),a=e.minFilter;return e.minFilter===ps&&(e.minFilter=Zn),new Xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sf=256,q_=3,Y_=20,Af=256,Rf=16,$_=3,Z_=new P,J_=new le,Lc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new De(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Z_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(J_));let p=new Xr(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sf,y0(t))}_fromTexture(t,e){t.mapping===nr||t.mapping===Zr?this._setSize(t.image.length===0?sf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rf(t,!1,!1),n=Math.log2(t)-q_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===nr||t.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=K_(),this._integrationMaterial=j_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function rf(i,t,e){return new fa(i,{minFilter:ps,generateMipmaps:t,type:Ii,colorSpace:Co,depthBuffer:e})}function pa(i,t,e){return new ei({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Sn,blending:Qs,depthTest:!1,depthWrite:!1})}function K_(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Af}u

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
	`)}function j_(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rf}},`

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
	`)}function Q_(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y_}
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
	`)}function of(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function af(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vl||f===Gl)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new fa(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",l),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Vl||f===Gl,y=f===nr||f===Zr;if(g||y){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Lc(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||y&&x&&c(x)?(n===null&&(n=new Lc(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===Vl?d.mapping=nr:f===Gl&&(d.mapping=Zr),d}function c(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ex(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Eo("WebGLRenderer: "+n+" extension not supported."),s}}}function nx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function u(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=y!==null?y.array.length:p.array.length/3-1,b=p.count>=65535?No:Do,v=new b(Math.ceil(x/3)*6,1),M=v.array;if(y!==null){let _=y.array;m=y.version;for(let T=0,N=0;T<x;T+=3){let L=_[T+0],C=_[T+1],z=_[T+2];M[N++]=L,M[N++]=C,M[N++]=C,M[N++]=z,M[N++]=z,M[N++]=L}}else{m=p.version;for(let _=0,T=0;_<x;_+=3){let N=_+0,L=_+1,C=_+2;M[T++]=N,M[T++]=L,M[T++]=L,M[T++]=C,M[T++]=C,M[T++]=N}}v.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,v)}function d(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function ix(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function sx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rx(i,t,e){let n=new WeakMap,s=new We;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let N=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let v=a.attributes.position.count*b,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*M*4*u),_=new Lo(E,v,M,u);_.type=Pi,_.needsUpdate=!0;let T=b*4;for(let L=0;L<u;L++){let C=p[L],z=m[L],Y=x[L],D=v*M*4*L;for(let O=0;O<C.count;O++){let V=O*T;f===!0&&(s.fromBufferAttribute(C,O),E[D+V+0]=s.x,E[D+V+1]=s.y,E[D+V+2]=s.z,E[D+V+3]=0),g===!0&&(s.fromBufferAttribute(z,O),E[D+V+4]=s.x,E[D+V+5]=s.y,E[D+V+6]=s.z,E[D+V+7]=0),y===!0&&(s.fromBufferAttribute(Y,O),E[D+V+8]=s.x,E[D+V+9]=s.y,E[D+V+10]=s.z,E[D+V+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new wt(v,M)},n.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ox(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ax={[Qh]:"LINEAR_TONE_MAPPING",[t0]:"REINHARD_TONE_MAPPING",[e0]:"CINEON_TONE_MAPPING",[er]:"ACES_FILMIC_TONE_MAPPING",[i0]:"AGX_TONE_MAPPING",[s0]:"NEUTRAL_TONE_MAPPING",[n0]:"CUSTOM_TONE_MAPPING"};function lx(i,t,e,n,s,r){let o=new li(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new nn;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new Al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new De(h,u),f=new jo(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,x=null,b=[],v=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),c!==null&&c.setSize(M,E);for(let _=0;_<b.length;_++){let T=b[_];T.setSize&&T.setSize(M,E)}},this.setEffects=function(M){b=M,v=b.length>0&&b[0].isRenderPass===!0;let E=o.width,_=o.height;b.length>0&&a===null&&(a=new li(E,_,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new li(E,_,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(N=>N.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new us(E,_),r===!0&&(l.format=ms,l.type=ir)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let N=0;N<b.length;N++){let L=b[N];L.setSize&&L.setSize(E,_),T&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(M,E){if(p||M.toneMapping===Wi&&b.length===0)return!1;if(x=E,E!==null){let _=E.width,T=E.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return v===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Wi,!0},this.hasRenderPass=function(){return v},this.end=function(M,E){M.toneMapping=m,p=!0;let _=o,T=a;for(let N=0;N<b.length;N++){let L=b[N];L.enabled!==!1&&(L.render(M,T,_,E),L.needsSwap!==!1&&(_=T,T=T===a?c:a))}if(g!==M.outputColorSpace||y!==M.toneMapping){g=M.outputColorSpace,y=M.toneMapping,u.defines={},ye.getTransfer(g)===Le&&(u.defines.SRGB_TRANSFER="");let N=ax[y];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(x),M.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Cf=new Vn,Pf=new us(1,1),If=new Oo(1),Lf=new Lo,Df=new gl,Nf=new Fo,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),df=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function En(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dc(i,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),En(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),En(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),En(e,t)}}function fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(bn(e,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),En(e,n)}}function px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(bn(e,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),En(e,n)}}function mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(bn(e,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),En(e,n)}}function gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),En(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),En(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),En(e,t)}}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),En(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),En(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),En(e,t)}}function Nc(i){return i.version===0&&(i.compareFunction=m0,i.needsUpdate=!0),i}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nc(Pf):r=Cf,e.setTexture2D(t||r,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Df,s)}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nc(If):r=Nf,e.setTextureCube(t||r,s)}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lf,s)}function Rx(i){switch(i){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return dx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return _x;case 35668:case 35672:return xx;case 35669:case 35673:return yx;case 5125:return vx;case 36294:return Mx;case 36295:return Sx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}function Cx(i,t){i.uniform1fv(this.addr,t)}function Px(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ix(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function Lx(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function Dx(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nx(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ux(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fx(i,t){i.uniform1iv(this.addr,t)}function Ox(i,t){i.uniform2iv(this.addr,t)}function Bx(i,t){i.uniform3iv(this.addr,t)}function kx(i,t){i.uniform4iv(this.addr,t)}function zx(i,t){i.uniform1uiv(this.addr,t)}function Hx(i,t){i.uniform2uiv(this.addr,t)}function Vx(i,t){i.uniform3uiv(this.addr,t)}function Gx(i,t){i.uniform4uiv(this.addr,t)}function Wx(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nc(Pf):o=Cf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Xx(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Df,r[o])}function qx(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nc(If):o=Nf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Yx(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lf,r[o])}function $x(i){switch(i){case 5126:return Cx;case 35664:return Px;case 35665:return Ix;case 35666:return Lx;case 35674:return Dx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return kx;case 5125:return zx;case 36294:return Hx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}var C0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rx(e.type)}},P0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}},I0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},A0=/(\w+)(\])?(\[|\.)?/g;function ff(i,t){i.seq.push(t),i.map[t.id]=t}function Zx(i,t,e){let n=i.name,s=n.length;for(A0.lastIndex=0;;){let r=A0.exec(n),o=A0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ff(e,l===void 0?new C0(a,i,t):new P0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new I0(a),ff(e,u)),e=u}}}var Kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Zx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jx=37297,Kx=0;function jx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mf=new re;function Qx(i){ye._getMatrix(mf,ye.workingColorSpace,i);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Po:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+jx(i.getShaderSource(t),a)}else return r}function ty(i,t){let e=Qx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ey={[Qh]:"Linear",[t0]:"Reinhard",[e0]:"Cineon",[er]:"ACESFilmic",[i0]:"AgX",[s0]:"Neutral",[n0]:"Custom"};function ny(i,t){let e=ey[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new P;function iy(){ye.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function ry(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function oy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function da(i){return i!==""}function _f(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function L0(i){return i.replace(ay,ly)}function ly(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return L0(e)}var cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace(cy,hy)}function hy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var uy={[ia]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function dy(i){return uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fy={[Zr]:"ENVMAP_MODE_REFRACTION"};function py(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var my={[jh]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[Fd]:"ENVMAP_BLENDING_ADD"};function gy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":my[i.combine]||"ENVMAP_BLENDING_NONE"}function _y(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=dy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=py(e),u=gy(e),d=sy(e),f=ry(r),g=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(da).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(da).join(`
`),p.length>0&&(p+=`
`)):(y=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?de.tonemapping_pars_fragment:"",e.toneMapping!==Wi?ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,ty("linearToOutputTexel",e.outputColorSpace),iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),o=L0(o),o=_f(o,e),o=xf(o,e),a=L0(a),a=_f(a,e),a=xf(a,e),o=yf(o),a=yf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===_0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+y+o,b=m+p+a,v=pf(s,s.VERTEX_SHADER,x),M=pf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,v),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(L){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(v)||"",Y=s.getShaderInfoLog(M)||"",D=C.trim(),O=z.trim(),V=Y.trim(),X=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,M);else{let W=gf(s,v,"vertex"),Z=gf(s,M,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+W+`
`+Z)}else D!==""?Kt("WebGLProgram: Program Info Log:",D):(O===""||V==="")&&(j=!1);j&&(L.diagnostics={runnable:X,programLog:D,vertexShader:{log:O,prefix:y},fragmentShader:{log:V,prefix:p}})}s.deleteShader(v),s.deleteShader(M),_=new Kr(s,g),T=oy(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,Jx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=M,this}var xy=0,D0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new N0(t),e.set(t,n)),n}},N0=class{constructor(t){this.id=xy++,this.code=t,this.usedTimes=0}};function yy(i){return i===Os||i===ca||i===ha}function vy(i,t,e,n,s,r){let o=new Br,a=new D0,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,T,N,L,C,z){let Y=L.fog,D=C.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||O,V),j=d[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=Z!==void 0?Z.length:0,mt=0;D.morphAttributes.position!==void 0&&(mt=1),D.morphAttributes.normal!==void 0&&(mt=2),D.morphAttributes.color!==void 0&&(mt=3);let Ut,B,ot,ct;if(j){let It=yi[j];Ut=It.vertexShader,B=It.fragmentShader}else{Ut=_.vertexShader,B=_.fragmentShader;let It=a.getVertexShaderStage(_),Ce=a.getFragmentShaderStage(_);a.update(_,It,Ce),ot=It.id,ct=Ce.id}let pt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Bt=C.isInstancedMesh===!0,pe=C.isBatchedMesh===!0,at=!!_.map,Wt=!!_.matcap,be=!!X,jt=be&&X.isPMREMTexture===!0,Re=!!_.aoMap,Be=!!_.lightMap,rn=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,fi=!!_.displacementMap,Me=!!_.emissiveMap,on=!!_.metalnessMap,Ve=!!_.roughnessMap,ge=_.anisotropy>0,k=_.clearcoat>0,je=_.diffuseRoughness>0,ue=_.dispersion>0,Ne=_.retroreflectivity>0,At=_.iridescence>0,Qe=_.sheen>0,$t=_.transmission>0,Zt=ge&&!!_.anisotropyMap,R=k&&!!_.clearcoatMap,S=k&&!!_.clearcoatNormalMap,G=k&&!!_.clearcoatRoughnessMap,ht=je&&!!_.diffuseRoughnessMap,rt=At&&!!_.iridescenceMap,_t=At&&!!_.iridescenceThicknessMap,yt=Qe&&!!_.sheenColorMap,et=Qe&&!!_.sheenRoughnessMap,nt=!!_.specularMap,St=!!_.specularColorMap,U=!!_.specularIntensityMap,it=$t&&!!_.transmissionMap,tt=$t&&!!_.thicknessMap,bt=!!_.gradientMap,gt=!!_.alphaMap,vt=_.alphaTest>0,Xt=!!_.alphaHash,ae=!!_.extensions,dt=Wi;_.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Yt=jt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Rt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Ut,fragmentShader:B,defines:_.defines,customVertexShaderID:ot,customFragmentShaderID:ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:pe,batchingColor:pe&&C._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&C.instanceColor!==null,instancingMorph:Bt&&C.morphTexture!==null,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:at,matcap:Wt,envMap:be,envMapMode:be&&X.mapping,envMapPMREM:jt,envMapMaxLod:jt?Yt.length-1:null,envMapSize:jt?Yt[0].width:null,aoMap:Re,lightMap:Be,bumpMap:rn,normalMap:Te,displacementMap:fi,emissiveMap:Me,normalMapObjectSpace:Te&&_.normalMapType===kd,normalMapTangentSpace:Te&&_.normalMapType===Ac,packedNormalMap:Te&&_.normalMapType===Ac&&yy(_.normalMap.format),metalnessMap:on,roughnessMap:Ve,anisotropy:ge,anisotropyMap:Zt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:je,diffuseRoughnessMap:ht,dispersion:ue,retroreflection:Ne,iridescence:At,iridescenceMap:rt,iridescenceThicknessMap:_t,sheen:Qe,sheenColorMap:yt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:St,specularIntensityMap:U,transmission:$t,transmissionMap:it,thicknessMap:tt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===$r&&_.alphaToCoverage===!1,alphaMap:gt,alphaTest:vt,alphaHash:Xt,combine:_.combine,mapUv:at&&f(_.map.channel),aoMapUv:Re&&f(_.aoMap.channel),lightMapUv:Be&&f(_.lightMap.channel),bumpMapUv:rn&&f(_.bumpMap.channel),normalMapUv:Te&&f(_.normalMap.channel),displacementMapUv:fi&&f(_.displacementMap.channel),emissiveMapUv:Me&&f(_.emissiveMap.channel),metalnessMapUv:on&&f(_.metalnessMap.channel),roughnessMapUv:Ve&&f(_.roughnessMap.channel),anisotropyMapUv:Zt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(_.sheenRoughnessMap.channel),specularMapUv:nt&&f(_.specularMap.channel),specularColorMapUv:St&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:it&&f(_.transmissionMap.channel),thicknessMapUv:tt&&f(_.thicknessMap.channel),alphaMapUv:gt&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Te||ge),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(at||gt),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:z.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:at&&_.map.isVideoTexture===!0&&ye.getTransfer(_.map.colorSpace)===Le,decodeVideoTextureEmissive:Me&&_.emissiveMap.isVideoTexture===!0&&ye.getTransfer(_.emissiveMap.colorSpace)===Le,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function y(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)T.push(N),T.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(p(T,_),m(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let T=d[_.type],N;if(T){let L=yi[T];N=Cc.clone(L.uniforms)}else N=_.uniforms;return N}function b(_,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new _y(i,T,_,s),l.push(N),h.set(T,N)),N}function v(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:b,releaseProgram:v,releaseShaderCache:M,programs:l,dispose:E}}function My(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,y,p,m){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=o(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=p,x.group=m),t++,x}function c(d,f,g,y,p,m,x){x.reversedDepth===!0&&(p=-p);let b=a(d,f,g,y,p,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function l(d,f,g,y,p,m){let x=a(d,f,g,y,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||Sy),n.length>1&&n.sort(f||Mf),s.length>1&&s.sort(f||Mf)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function by(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Sf,i.set(n,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ey(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new le};break;case"SpotLight":e={position:new P,direction:new P,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ty=0;function Ay(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ry(i){let t=new Ey,e=wy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new we,o=new we;function a(l){let h=0,u=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,x=0,b=0,v=0,M=0,E=0,_=0,T=0,N=0,L=0;l.sort(Ay);for(let z=0,Y=l.length;z<Y;z++){let D=l[z],O=D.color,V=D.intensity,X=D.distance,j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Os?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*V,u+=O.g*V,d+=O.b*V;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],V);L++}else if(D.isSunLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,J=e.get(D);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=j;let mt=Z.getViewportCount();for(let Ut=0;Ut<mt;Ut++)n.sunShadowMatrix[y+Ut]=Z.getMatrix(Ut),n.sunShadowCascade[y+Ut]=Z._cascadeData[Ut];y+=mt,g++}n.sun[f]=W,f++}else if(D.isDirectionalLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,J=e.get(D);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=W,p++}else if(D.isSpotLight){let W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(O).multiplyScalar(V),W.distance=X,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[x]=W;let Z=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,Z.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[x]=Z.matrix,D.castShadow){let J=e.get(D);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=j,_++}x++}else if(D.isRectAreaLight){let W=t.get(D);W.color.copy(O).multiplyScalar(V),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=W,b++}else if(D.isPointLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let Z=D.shadow,J=e.get(D);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,J.shadowCameraNear=Z.camera.near,J.shadowCameraFar=Z.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=D.shadow.matrix,E++}n.point[m]=W,m++}else if(D.isHemisphereLight){let W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(V),W.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[v]=W,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==b||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==M||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,C.sunLength=f,C.directionalLength=p,C.pointLength=m,C.spotLength=x,C.rectAreaLength=b,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=M,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=L,n.version=Ty++)}function c(l,h){let u=0,d=0,f=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let x=0,b=l.length;x<b;x++){let v=l[x];if(v.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(v.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let M=n.rectArea[y];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function bf(i){let t=new Ry(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Cy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bf(i),t.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`,Ly=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Dy=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Ef=new we,ua=new P,R0=new P;function Ny(i,t,e){let n=new Ls,s=new wt,r=new wt,o=new We,a=new Rl,c=new Cl,l={},h=e.maxTextureSize,u={[xi]:Sn,[Sn]:xi,[In]:In},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Py,fragmentShader:Iy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new De(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let m=this.type;this.render=function(E,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===gd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let N=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Qs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Y=m!==this.type;Y&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=E.length;D<O;D++){let V=E[D],X=V.shadow;if(X===void 0){Kt("WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let j=X.getFrameExtents();s.multiply(j),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,X.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=W,X.map===null||Y===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Yr){if(V.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new li(s.x,s.y,{format:Os,type:Ii,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),X.map.texture.name=V.name+".shadowMap",X.map.depthTexture=new us(s.x,s.y,Pi),X.map.depthTexture.name=V.name+".shadowMapDepth",X.map.depthTexture.format=as,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pn,X.map.depthTexture.magFilter=Pn}else V.isPointLight?(X.map=new fa(s.x),X.map.depthTexture=new Oo(s.x,Ci)):(X.map=new li(s.x,s.y),X.map.depthTexture=new us(s.x,s.y,Ci)),X.map.depthTexture.name=V.name+".shadowMap",X.map.depthTexture.format=as,this.type===ia?(X.map.depthTexture.compareFunction=W?p0:f0,X.map.depthTexture.minFilter=Zn,X.map.depthTexture.magFilter=Zn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pn,X.map.depthTexture.magFilter=Pn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Z=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();V.isPointLight!==!0&&X.updateMatrices(V,T);let J=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let mt=0;mt<Z;mt++){let Ut=X.getCamera(mt);if(V.isPointLight){let B=X.camera,ot=X.matrix,ct=V.distance||B.far;ct!==B.far&&(B.far=ct,B.updateProjectionMatrix()),ua.setFromMatrixPosition(V.matrixWorld),B.position.copy(ua),R0.copy(B.position),R0.add(Ly[mt]),B.up.copy(Dy[mt]),B.lookAt(R0),B.updateMatrixWorld(),ot.makeTranslation(-ua.x,-ua.y,-ua.z),Ef.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ef,B.coordinateSystem,B.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(X.map),i.clear());let B=X.getViewport(mt);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),z.viewport(o)}n=X.getFrustum(mt),v(_,T,Ut,V,J,this.type)}X.isPointLightShadow!==!0&&this.type===Yr&&x(X,T),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(N,L,C)};function x(E,_){let T=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new li(s.x,s.y,{format:Os,type:Ii}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,T,f,y,null)}function b(E,_,T,N){let L=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)L=C;else if(L=T.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=L.uuid,Y=_.uuid,D=l[z];D===void 0&&(D={},l[z]=D);let O=D[Y];O===void 0&&(O=L.clone(),D[Y]=O,_.addEventListener("dispose",M)),L=O}if(L.visible=_.visible,L.wireframe=_.wireframe,N===Yr?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:u[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=i.properties.get(L);z.light=T}return L}function v(E,_,T,N,L,C){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Yr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=t.update(E),O=E.material;if(Array.isArray(O)){let V=D.groups;for(let X=0,j=V.length;X<j;X++){let W=V[X],Z=O[W.materialIndex];if(Z&&Z.visible){let J=b(E,Z,N,C);E.onBeforeShadow(i,E,_,T,D,J,W),i.renderBufferDirect(T,null,D,J,E,W),E.onAfterShadow(i,E,_,T,D,J,W)}}}else if(O.visible){let V=b(E,O,N,C);E.onBeforeShadow(i,E,_,T,D,V,null),i.renderBufferDirect(T,null,D,V,E,null),E.onAfterShadow(i,E,_,T,D,V,null)}}let Y=E.children;for(let D=0,O=Y.length;D<O;D++)v(Y[D],_,T,N,L,C)}function M(E){E.target.removeEventListener("dispose",M);for(let T in l){let N=l[T],L=E.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function Uy(i,t){function e(){let U=!1,it=new We,tt=null,bt=new We(0,0,0,0);return{setMask:function(gt){tt!==gt&&!U&&(i.colorMask(gt,gt,gt,gt),tt=gt)},setLocked:function(gt){U=gt},setClear:function(gt,vt,Xt,ae,dt){dt===!0&&(gt*=ae,vt*=ae,Xt*=ae),it.set(gt,vt,Xt,ae),bt.equals(it)===!1&&(i.clearColor(gt,vt,Xt,ae),bt.copy(it))},reset:function(){U=!1,tt=null,bt.set(-1,0,0,0)}}}function n(){let U=!1,it=!1,tt=null,bt=null,gt=null;return{setReversed:function(vt){if(it!==vt){let Xt=t.get("EXT_clip_control");vt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),it=vt;let ae=gt;gt=null,this.setClear(ae)}},getReversed:function(){return it},setTest:function(vt){vt?ft(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(vt){tt!==vt&&!U&&(i.depthMask(vt),tt=vt)},setFunc:function(vt){if(it&&(vt=Zd[vt]),bt!==vt){switch(vt){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=vt}},setLocked:function(vt){U=vt},setClear:function(vt){gt!==vt&&(gt=vt,it&&(vt=1-vt),i.clearDepth(vt))},reset:function(){U=!1,tt=null,bt=null,gt=null,it=!1}}}function s(){let U=!1,it=null,tt=null,bt=null,gt=null,vt=null,Xt=null,ae=null,dt=null;return{setTest:function(Yt){U||(Yt?ft(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!U&&(i.stencilMask(Yt),it=Yt)},setFunc:function(Yt,Rt,It){(tt!==Yt||bt!==Rt||gt!==It)&&(i.stencilFunc(Yt,Rt,It),tt=Yt,bt=Rt,gt=It)},setOp:function(Yt,Rt,It){(vt!==Yt||Xt!==Rt||ae!==It)&&(i.stencilOp(Yt,Rt,It),vt=Yt,Xt=Rt,ae=It)},setLocked:function(Yt){U=Yt},setClear:function(Yt){dt!==Yt&&(i.clearStencil(Yt),dt=Yt)},reset:function(){U=!1,it=null,tt=null,bt=null,gt=null,vt=null,Xt=null,ae=null,dt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,p=!1,m=null,x=null,b=null,v=null,M=null,E=null,_=null,T=new le(0,0,0),N=0,L=!1,C=null,z=null,Y=null,D=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=j>=2);let Z=null,J={},mt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),B=new We().fromArray(mt),ot=new We().fromArray(Ut);function ct(U,it,tt,bt){let gt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(U,vt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<tt;Xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(it+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return vt}let pt={};pt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(Lr),rn(!1),Te(Yh),ft(i.CULL_FACE),Re(Qs);function ft(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Bt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function pe(U,it){return d[U]!==it?(i.bindFramebuffer(U,it),d[U]=it,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function at(U,it){let tt=g,bt=!1;if(U){tt=f.get(it),tt===void 0&&(tt=[],f.set(it,tt));let gt=U.textures;if(tt.length!==gt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Xt=gt.length;vt<Xt;vt++)tt[vt]=i.COLOR_ATTACHMENT0+vt;tt.length=gt.length,bt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(tt)}function Wt(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let be={[tr]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};be[vd]=i.MIN,be[Md]=i.MAX;let jt={[Sd]:i.ZERO,[bd]:i.ONE,[Ed]:i.SRC_COLOR,[Jh]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Td]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[Kh]:i.ONE_MINUS_SRC_ALPHA,[Cd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Id]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(U,it,tt,bt,gt,vt,Xt,ae,dt,Yt){if(U===Qs){p===!0&&(Bt(i.BLEND),p=!1);return}if(p===!1&&(ft(i.BLEND),p=!0),U!==_d){if(U!==m||Yt!==L){if((x!==tr||M!==tr)&&(i.blendEquation(i.FUNC_ADD),x=tr,M=tr),Yt)switch(U){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fs:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",U);break}else switch(U){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fs:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",U);break}b=null,v=null,E=null,_=null,T.set(0,0,0),N=0,m=U,L=Yt}return}gt=gt||it,vt=vt||tt,Xt=Xt||bt,(it!==x||gt!==M)&&(i.blendEquationSeparate(be[it],be[gt]),x=it,M=gt),(tt!==b||bt!==v||vt!==E||Xt!==_)&&(i.blendFuncSeparate(jt[tt],jt[bt],jt[vt],jt[Xt]),b=tt,v=bt,E=vt,_=Xt),(ae.equals(T)===!1||dt!==N)&&(i.blendColor(ae.r,ae.g,ae.b,dt),T.copy(ae),N=dt),m=U,L=!1}function Be(U,it){U.side===In?Bt(i.CULL_FACE):ft(i.CULL_FACE);let tt=U.side===Sn;it&&(tt=!tt),rn(tt),U.blending===$r&&U.transparent===!1?Re(Qs):Re(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let bt=U.stencilWrite;a.setTest(bt),bt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Me(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rn(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function Te(U){U!==pd?(ft(i.CULL_FACE),U!==z&&(U===Yh?i.cullFace(i.BACK):U===md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),z=U}function fi(U){U!==Y&&(X&&i.lineWidth(U),Y=U)}function Me(U,it,tt){U?(ft(i.POLYGON_OFFSET_FILL),(D!==it||O!==tt)&&(D=it,O=tt,o.getReversed()&&(it=-it,tt=-tt),i.polygonOffset(it,tt))):Bt(i.POLYGON_OFFSET_FILL)}function on(U){U?ft(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=i.TEXTURE0+V-1),Z!==U&&(i.activeTexture(U),Z=U)}function ge(U,it,tt){tt===void 0&&(Z===null?tt=i.TEXTURE0+V-1:tt=Z);let bt=J[tt];bt===void 0&&(bt={type:void 0,texture:void 0},J[tt]=bt),(bt.type!==U||bt.texture!==it)&&(Z!==tt&&(i.activeTexture(tt),Z=tt),i.bindTexture(U,it||pt[U]),bt.type=U,bt.texture=it)}function k(){let U=J[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function At(){try{i.texSubImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function Zt(){try{i.texStorage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function R(){try{i.texStorage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function S(){try{i.texImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function G(){try{i.texImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function ht(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function rt(U,it){u[U]!==it&&(i.pixelStorei(U,it),u[U]=it)}function _t(U){B.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),B.copy(U))}function yt(U){ot.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function et(U,it){let tt=l.get(it);tt===void 0&&(tt=new WeakMap,l.set(it,tt));let bt=tt.get(U);bt===void 0&&(bt=i.getUniformBlockIndex(it,U.name),i.uniformBlockBinding(it,bt,bt),tt.set(U,bt))}function nt(U,it,tt){let gt=l.get(it).get(U);c[gt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,tt),c[gt]=tt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,J={},d={},c={},f=new WeakMap,g=[],y=null,p=!1,m=null,x=null,b=null,v=null,M=null,E=null,_=null,T=new le(0,0,0),N=0,L=!1,C=null,z=null,Y=null,D=null,O=null,B.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Bt,bindFramebuffer:pe,drawBuffers:at,useProgram:Wt,setBlending:Re,setMaterial:Be,setFlipSided:rn,setCullFace:Te,setLineWidth:fi,setPolygonOffset:Me,setScissorTest:on,activeTexture:Ve,bindTexture:ge,unbindTexture:k,compressedTexImage2D:je,compressedTexImage3D:ue,texImage2D:S,texImage3D:G,pixelStorei:rt,getParameter:ht,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Zt,texStorage3D:R,texSubImage2D:Ne,texSubImage3D:At,compressedTexSubImage2D:Qe,compressedTexSubImage3D:$t,scissor:_t,viewport:yt,reset:St}}function Fy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):Nr("canvas")}function x(R,S,G){let ht=1,rt=Zt(R);if((rt.width>G||rt.height>G)&&(ht=G/Math.max(rt.width,rt.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _t=Math.floor(ht*rt.width),yt=Math.floor(ht*rt.height);d===void 0&&(d=m(_t,yt));let et=S?m(_t,yt):d;return et.width=_t,et.height=yt,et.getContext("2d").drawImage(R,0,0,_t,yt),Kt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+_t+"x"+yt+")."),et}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function b(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,S,G,ht,rt,_t=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;ht&&(yt=t.get("EXT_texture_norm16"),yt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=S;if(S===i.RED&&(G===i.FLOAT&&(et=i.R32F),G===i.HALF_FLOAT&&(et=i.R16F),G===i.UNSIGNED_BYTE&&(et=i.R8),G===i.UNSIGNED_SHORT&&yt&&(et=yt.R16_EXT),G===i.SHORT&&yt&&(et=yt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.R8UI),G===i.UNSIGNED_SHORT&&(et=i.R16UI),G===i.UNSIGNED_INT&&(et=i.R32UI),G===i.BYTE&&(et=i.R8I),G===i.SHORT&&(et=i.R16I),G===i.INT&&(et=i.R32I)),S===i.RG&&(G===i.FLOAT&&(et=i.RG32F),G===i.HALF_FLOAT&&(et=i.RG16F),G===i.UNSIGNED_BYTE&&(et=i.RG8),G===i.UNSIGNED_SHORT&&yt&&(et=yt.RG16_EXT),G===i.SHORT&&yt&&(et=yt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RG8UI),G===i.UNSIGNED_SHORT&&(et=i.RG16UI),G===i.UNSIGNED_INT&&(et=i.RG32UI),G===i.BYTE&&(et=i.RG8I),G===i.SHORT&&(et=i.RG16I),G===i.INT&&(et=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGB8UI),G===i.UNSIGNED_SHORT&&(et=i.RGB16UI),G===i.UNSIGNED_INT&&(et=i.RGB32UI),G===i.BYTE&&(et=i.RGB8I),G===i.SHORT&&(et=i.RGB16I),G===i.INT&&(et=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),G===i.UNSIGNED_INT&&(et=i.RGBA32UI),G===i.BYTE&&(et=i.RGBA8I),G===i.SHORT&&(et=i.RGBA16I),G===i.INT&&(et=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_SHORT&&yt&&(et=yt.RGB16_EXT),G===i.SHORT&&yt&&(et=yt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),S===i.RGBA){let nt=_t?Po:ye.getTransfer(rt);G===i.FLOAT&&(et=i.RGBA32F),G===i.HALF_FLOAT&&(et=i.RGBA16F),G===i.UNSIGNED_BYTE&&(et=nt===Le?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&yt&&(et=yt.RGBA16_EXT),G===i.SHORT&&yt&&(et=yt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(R,S){let G;return R?S===null||S===Ci||S===ir?G=i.DEPTH24_STENCIL8:S===Pi?G=i.DEPTH32F_STENCIL8:S===Jr&&(G=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===ir?G=i.DEPTH_COMPONENT24:S===Pi?G=i.DEPTH_COMPONENT32F:S===Jr&&(G=i.DEPTH_COMPONENT16),G}function T(R,S){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==Zn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function N(R){let S=new WeakRef(R);n.get(R).__ref=S,g.add(S),y.register(R,S,S)}function L(R){let S=n.get(R).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function C(R){Y(R.target)}function z(R){D(R.target)}function Y(R){R.removeEventListener("dispose",C),L(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",z),L(R),j(R)}function O(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):Y(S))}g.clear(),u.clear()}function V(R){let S=n.get(R);if(S.__webglInit===void 0)return;let G=R.source,ht=f.get(G);if(ht){let rt=ht[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&X(R),Object.keys(ht).length===0&&f.delete(G)}n.remove(R)}function X(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let G=R.source,ht=f.get(G);delete ht[S.__cacheKey],o.memory.textures--}function j(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&Y(G),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let _t=0;_t<S.__webglFramebuffer[rt].length;_t++)i.deleteFramebuffer(S.__webglFramebuffer[rt][_t]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ht=R.textures;for(let rt=0,_t=ht.length;rt<_t;rt++){let yt=n.get(ht[rt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(ht[rt])}n.remove(R)}let W=0;function Z(){W=0}function J(){return W}function mt(R){W=R}function Ut(){let R=W;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function B(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ot(R,S){let G=n.get(R);if(R.isVideoTexture&&Qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ht=R.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function ct(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Be(G,R,S);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function pt(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Be(G,R,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function ft(R,S){let G=n.get(R);if(R.version>0&&G.__version!==R.version){rn(G,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let Bt={[ul]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},pe={[Pn]:i.NEAREST,[Od]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[Wl]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},at={[Hd]:i.NEVER,[m0]:i.ALWAYS,[Vd]:i.LESS,[f0]:i.LEQUAL,[Gd]:i.EQUAL,[p0]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function Wt(R,S){if(S.type===Pi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Zn||S.magFilter===Wl||S.magFilter===sa||S.magFilter===ps||S.minFilter===Zn||S.minFilter===Wl||S.minFilter===sa||S.minFilter===ps)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Bt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Bt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Bt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,pe[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,pe[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Pn||S.minFilter!==sa&&S.minFilter!==ps||S.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function be(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C),N(S));let ht=S.source,rt=f.get(ht);rt===void 0&&(rt={},f.set(ht,rt));let _t=B(S);if(_t!==R.__cacheKey){rt[_t]===void 0&&(rt[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[_t].usedTimes++;let yt=rt[R.__cacheKey];yt!==void 0&&(rt[R.__cacheKey].usedTimes--,yt.usedTimes===0&&X(S)),R.__cacheKey=_t,R.__webglTexture=rt[_t].texture}return G}function jt(R,S,G){return Math.floor(Math.floor(R/G)/S)}function Re(R,S,G,ht){let _t=R.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,ht,S.data);else{_t.sort((U,it)=>U.start-it.start);let yt=0;for(let U=1;U<_t.length;U++){let it=_t[yt],tt=_t[U],bt=it.start+it.count,gt=jt(tt.start,S.width,4),vt=jt(it.start,S.width,4);tt.start<=bt+1&&gt===vt&&jt(tt.start+tt.count-1,S.width,4)===gt?it.count=Math.max(it.count,tt.start+tt.count-it.start):(++yt,_t[yt]=tt)}_t.length=yt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let U=0,it=_t.length;U<it;U++){let tt=_t[U],bt=Math.floor(tt.start/4),gt=Math.ceil(tt.count/4),vt=bt%S.width,Xt=Math.floor(bt/S.width),ae=gt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Xt,ae,dt,G,ht,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function Be(R,S,G){let ht=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=i.TEXTURE_3D);let rt=be(R,S),_t=S.source;e.bindTexture(ht,R.__webglTexture,i.TEXTURE0+G);let yt=n.get(_t);if(_t.version!==yt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let dt=ye.getPrimaries(ye.workingColorSpace),Yt=S.colorSpace===gs?null:ye.getPrimaries(S.colorSpace),Rt=S.colorSpace===gs||dt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=x(S.image,!1,s.maxTextureSize);nt=$t(S,nt);let St=r.convert(S.format,S.colorSpace),U=r.convert(S.type),it=E(S.internalFormat,St,U,S.normalized,S.colorSpace,S.isVideoTexture);Wt(ht,S);let tt,bt=S.mipmaps,gt=S.isVideoTexture!==!0,vt=yt.__version===void 0||rt===!0,Xt=_t.dataReady,ae=T(S,nt);if(S.isDepthTexture)it=_(S.format===ms,S.type),vt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,St,U,null));else if(S.isDataTexture)if(bt.length>0){gt&&vt&&e.texStorage2D(i.TEXTURE_2D,ae,it,bt[0].width,bt[0].height);for(let dt=0,Yt=bt.length;dt<Yt;dt++)tt=bt[dt],gt?Xt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,St,U,tt.data):e.texImage2D(i.TEXTURE_2D,dt,it,tt.width,tt.height,0,St,U,tt.data);S.generateMipmaps=!1}else gt?(vt&&e.texStorage2D(i.TEXTURE_2D,ae,it,nt.width,nt.height),Xt&&Re(S,nt,St,U)):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,St,U,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){gt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,it,bt[0].width,bt[0].height,nt.depth);for(let dt=0,Yt=bt.length;dt<Yt;dt++)if(tt=bt[dt],S.format!==Li)if(St!==null)if(gt){if(Xt)if(S.layerUpdates.size>0){let Rt=T0(tt.width,tt.height,S.format,S.type);for(let It of S.layerUpdates){let Ce=tt.data.subarray(It*Rt/tt.data.BYTES_PER_ELEMENT,(It+1)*Rt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,It,tt.width,tt.height,1,St,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,nt.depth,St,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,it,tt.width,tt.height,nt.depth,0,tt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,nt.depth,St,U,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,it,tt.width,tt.height,nt.depth,0,St,U,tt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{gt&&vt&&e.texStorage2D(i.TEXTURE_2D,ae,it,bt[0].width,bt[0].height);for(let dt=0,Yt=bt.length;dt<Yt;dt++)tt=bt[dt],S.format!==Li?St!==null?gt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,St,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,it,tt.width,tt.height,0,tt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Xt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,St,U,tt.data):e.texImage2D(i.TEXTURE_2D,dt,it,tt.width,tt.height,0,St,U,tt.data)}else if(S.isDataArrayTexture)if(gt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,it,nt.width,nt.height,nt.depth),Xt)if(S.layerUpdates.size>0){let dt=T0(nt.width,nt.height,S.format,S.type);for(let Yt of S.layerUpdates){let Rt=nt.data.subarray(Yt*dt/nt.data.BYTES_PER_ELEMENT,(Yt+1)*dt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,nt.width,nt.height,1,St,U,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,St,U,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,St,U,nt.data);else if(S.isData3DTexture)gt?(vt&&e.texStorage3D(i.TEXTURE_3D,ae,it,nt.width,nt.height,nt.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,St,U,nt.data)):e.texImage3D(i.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,St,U,nt.data);else if(S.isFramebufferTexture){if(vt)if(gt)e.texStorage2D(i.TEXTURE_2D,ae,it,nt.width,nt.height);else{let dt=nt.width,Yt=nt.height;for(let Rt=0;Rt<ae;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,it,dt,Yt,0,St,U,null),dt>>=1,Yt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),nt.parentNode!==dt){dt.appendChild(nt),u.add(S),dt.onpaint=Yt=>{let Rt=Yt.changedElements;for(let It of u)Rt.includes(It.image)&&(It.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Rt=i.RGBA,It=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Rt,It,Ce,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(gt&&vt){let dt=Zt(bt[0]);e.texStorage2D(i.TEXTURE_2D,ae,it,dt.width,dt.height)}for(let dt=0,Yt=bt.length;dt<Yt;dt++)tt=bt[dt],gt?Xt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St,U,tt):e.texImage2D(i.TEXTURE_2D,dt,it,St,U,tt);S.generateMipmaps=!1}else if(gt){if(vt){let dt=Zt(nt);e.texStorage2D(i.TEXTURE_2D,ae,it,dt.width,dt.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,U,nt)}else e.texImage2D(i.TEXTURE_2D,0,it,St,U,nt);b(S)&&S.mipmapsAutoUpdate===!0&&v(ht),yt.__version=_t.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function rn(R,S,G){if(S.image.length!==6)return;let ht=be(R,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let _t=n.get(rt);if(rt.version!==_t.__version||ht===!0){e.activeTexture(i.TEXTURE0+G);let yt=ye.getPrimaries(ye.workingColorSpace),et=S.colorSpace===gs?null:ye.getPrimaries(S.colorSpace),nt=S.colorSpace===gs||yt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,it=[];for(let It=0;It<6;It++)!St&&!U?it[It]=x(S.image[It],!0,s.maxCubemapSize):it[It]=U?S.image[It].image:S.image[It],it[It]=$t(S,it[It]);let tt=it[0],bt=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),vt=E(S.internalFormat,bt,gt,S.normalized,S.colorSpace),Xt=S.isVideoTexture!==!0,ae=_t.__version===void 0||ht===!0,dt=rt.dataReady,Yt=T(S,tt);Wt(i.TEXTURE_CUBE_MAP,S);let Rt;if(S.isDepthTexture){if(vt=_(S.format===ms,S.type),ae)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,tt.width,tt.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,vt,tt.width,tt.height,0,bt,gt,null)}else if(St){Xt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,vt,tt.width,tt.height);for(let It=0;It<6;It++){Rt=it[It].mipmaps;for(let Ce=0;Ce<Rt.length;Ce++){let an=Rt[Ce];S.format!==Li?bt!==null?Xt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce,0,0,an.width,an.height,bt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce,vt,an.width,an.height,0,an.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce,0,0,an.width,an.height,bt,gt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce,vt,an.width,an.height,0,bt,gt,an.data)}}}else{if(Rt=S.mipmaps,Xt&&ae){Rt.length>0&&Yt++;let It=Zt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,vt,It.width,It.height)}for(let It=0;It<6;It++)if(U){Xt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,it[It].width,it[It].height,bt,gt,it[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,vt,it[It].width,it[It].height,0,bt,gt,it[It].data);for(let Ce=0;Ce<Rt.length;Ce++){let Fi=Rt[Ce].image[It].image;Xt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce+1,0,0,Fi.width,Fi.height,bt,gt,Fi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce+1,vt,Fi.width,Fi.height,0,bt,gt,Fi.data)}}else{Xt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,bt,gt,it[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,vt,bt,gt,it[It]);for(let Ce=0;Ce<Rt.length;Ce++){let an=Rt[Ce];Xt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce+1,0,0,bt,gt,an.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Ce+1,vt,bt,gt,an.image[It])}}}b(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),_t.__version=rt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Te(R,S,G,ht,rt,_t){let yt=r.convert(G.format,G.colorSpace),et=r.convert(G.type),nt=E(G.internalFormat,yt,et,G.normalized,G.colorSpace),St=n.get(S),U=n.get(G);if(U.__renderTarget=S,!St.__hasExternalTextures){let it=Math.max(1,S.width>>_t),tt=Math.max(1,S.height>>_t);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,_t,nt,it,tt,S.depth,0,yt,et,null):e.texImage2D(rt,_t,nt,it,tt,0,yt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,rt,U.__webglTexture,0,Ne(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,rt,U.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fi(R,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ht=S.depthTexture,rt=ht&&ht.isDepthTexture?ht.type:null,_t=_(S.stencilBuffer,rt),yt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(S),_t,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(S),_t,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_t,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{let ht=S.textures;for(let rt=0;rt<ht.length;rt++){let _t=ht[rt],yt=r.convert(_t.format,_t.colorSpace),et=r.convert(_t.type),nt=E(_t.internalFormat,yt,et,_t.normalized,_t.colorSpace);At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(S),nt,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(S),nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(R,S,G){let ht=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(S.depthTexture);rt.__renderTarget=S;let _t=ht?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||_t.width!==S.width||_t.height!==S.height)&&(_t.width=S.width,_t.height=S.height,S.depthTexture.needsUpdate=!0),ht?ft(S.depthTexture,0):ot(S.depthTexture,0);let yt=rt.__webglTexture,et=Ne(S),nt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,St=S.depthTexture.format===ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===as)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,nt,yt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,St,nt,yt,0);else if(S.depthTexture.format===ms)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,nt,yt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,St,nt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(R){let S=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",rt)};ht.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=ht}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let ht=0;ht<6;ht++)Me(S.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?Me(S.__webglFramebuffer[0],R,0):Me(S.__webglFramebuffer,R,0);else if(G){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=i.createRenderbuffer(),fi(S.__webglDepthbuffer[ht],R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=S.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,_t)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),fi(S.__webglDepthbuffer,R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(R,S,G){let ht=n.get(R);S!==void 0&&Te(ht.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&on(R)}function ge(R){let S=R.texture,G=n.get(R),ht=n.get(S);R.addEventListener("dispose",z),N(R);let rt=R.textures,_t=R.isWebGLCubeRenderTarget===!0,yt=rt.length>1;if(yt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=S.version,o.memory.textures++),_t){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let nt=0;nt<S.mipmaps.length;nt++)G.__webglFramebuffer[et][nt]=i.createFramebuffer()}else G.__webglFramebuffer[et]=i.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)G.__webglFramebuffer[et]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(yt)for(let et=0,nt=rt.length;et<nt;et++){let St=n.get(rt[et]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&At(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){let nt=rt[et];G.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let St=r.convert(nt.format,nt.colorSpace),U=r.convert(nt.type),it=E(nt.internalFormat,St,U,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),tt=Ne(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,it,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,G.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),fi(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)Te(G.__webglFramebuffer[et][nt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Te(G.__webglFramebuffer[et],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);b(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let et=0,nt=rt.length;et<nt;et++){let St=rt[et],U=n.get(St),it=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,U.__webglTexture),Wt(it,St),Te(G.__webglFramebuffer,R,St,i.COLOR_ATTACHMENT0+et,it,0),b(St)&&v(it)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),Wt(et,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)Te(G.__webglFramebuffer[nt],R,S,i.COLOR_ATTACHMENT0,et,nt);else Te(G.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,et,0);b(S)?v(et):S.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&on(R)}function k(R){let S=R.textures;for(let G=0,ht=S.length;G<ht;G++){let rt=S[G];if(b(rt)&&rt.mipmapsAutoUpdate===!0){let _t=M(R),yt=n.get(rt).__webglTexture;e.bindTexture(_t,yt),v(_t),e.unbindTexture()}}}let je=[];function ue(R){if(R.samples>0){if(At(R)===!1){let S=R.textures,G=R.width,ht=R.height,rt=i.COLOR_BUFFER_BIT,_t=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),et=S.length>1;if(et)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let St=0;St<S.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[St]);let U=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,G,ht,0,0,G,ht,rt,i.NEAREST),c===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&je.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,yt.__webglColorRenderbuffer[St]);let U=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ne(R){return Math.min(s.maxSamples,R.samples)}function At(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qe(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function $t(R,S){let G=R.colorSpace,ht=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Co&&G!==gs&&(ye.getTransfer(G)===Le?(ht!==Li||rt!==ii)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",G)),S}function Zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=Z,this.getTextureUnits=J,this.setTextureUnits=mt,this.setTexture2D=ot,this.setTexture2DArray=ct,this.setTexture3D=pt,this.setTextureCube=ft,this.rebindTextures=Ve,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=At,this.dispose=O}function Oy(i,t){function e(n,s=gs){let r,o=ye.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===l0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===c0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===o0)return i.BYTE;if(n===a0)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Pi)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===h0)return i.ALPHA;if(n===u0)return i.RGB;if(n===Li)return i.RGBA;if(n===as)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===d0)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===la)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===ca||n===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return r.COMPRESSED_R11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===wc||n===ha||n===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`,U0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ei({vertexShader:By,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},F0=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new U0,m={},x=e.getContextAttributes(),b=null,v=null,M=[],E=[],_=new wt,T=null,N=null,L=new vn;L.viewport=new We;let C=new vn;C.viewport=new We;let z=[L,C],Y=new Hl,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ot=M[B];return ot===void 0&&(ot=new kr,M[B]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(B){let ot=M[B];return ot===void 0&&(ot=new kr,M[B]=ot),ot.getGripSpace()},this.getHand=function(B){let ot=M[B];return ot===void 0&&(ot=new kr,M[B]=ot),ot.getHandSpace()};function V(B){let ot=E.indexOf(B.inputSource);if(ot===-1)return;let ct=M[ot];ct!==void 0&&(ct.update(B.inputSource,B.frame,l||o),ct.dispatchEvent({type:B.type,data:B.inputSource}))}function X(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let B=0;B<M.length;B++){let ot=E[B];ot!==null&&(E[B]=null,M[B].disconnect(ot))}D=null,O=null,p.reset();for(let B in m)delete m[B];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,v=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),N!==null){let B=N.camera;B.fov=N.fov,B.zoom=N.zoom,B.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,pt=null,ft=null;x.depth&&(ft=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=x.stencil?ms:as,pt=x.stencil?ir:Ci);let Bt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new li(d.textureWidth,d.textureHeight,{format:Li,type:ii,depthTexture:new us(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new li(f.framebufferWidth,f.framebufferHeight,{format:Li,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(B){for(let ot=0;ot<B.removed.length;ot++){let ct=B.removed[ot],pt=E.indexOf(ct);pt>=0&&(E[pt]=null,M[pt].disconnect(ct))}for(let ot=0;ot<B.added.length;ot++){let ct=B.added[ot],pt=E.indexOf(ct);if(pt===-1){for(let Bt=0;Bt<M.length;Bt++)if(Bt>=E.length){E.push(ct),pt=Bt;break}else if(E[Bt]===null){E[Bt]=ct,pt=Bt;break}if(pt===-1)break}let ft=M[pt];ft&&ft.connect(ct)}}function W(B,ot){ot===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ot.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let ot=B.near,ct=B.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(ct=p.depthFar)),Y.near=C.near=L.near=ot,Y.far=C.far=L.far=ct,(D!==Y.near||O!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),D=Y.near,O=Y.far),Y.layers.mask=B.layers.mask|6,L.layers.mask=Y.layers.mask&-5,C.layers.mask=Y.layers.mask&-3;let pt=B.parent,ft=Y.cameras;W(Y,pt);for(let Bt=0;Bt<ft.length;Bt++)W(ft[Bt],pt);Y.projectionMatrix.copy(L.projectionMatrix),Y.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&B.isPerspectiveCamera&&(N={camera:B,fov:B.fov,zoom:B.zoom}),Z(B,Y,pt)};function Z(B,ot,ct){ct===null?B.matrix.copy(ot.matrixWorld):(B.matrix.copy(ct.matrixWorld),B.matrix.invert(),B.matrix.multiply(ot.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ot.projectionMatrix),B.projectionMatrixInverse.copy(ot.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Fr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(B){return m[B]};let J=null;function mt(B,ot){if(h=ot.getViewerPose(l||o),g=ot,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let pt=!1;ct.length!==Y.cameras.length&&(Y.cameras.length=0,pt=!0);for(let at=0;at<ct.length;at++){let Wt=ct[at],be=null;if(f!==null)be=f.getViewport(Wt);else{let Re=u.getViewSubImage(d,Wt);be=Re.viewport,at===0&&(t.setRenderTargetTextures(v,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(v))}let jt=z[at];jt===void 0&&(jt=new vn,jt.layers.enable(at),jt.viewport=new We,z[at]=jt),jt.matrix.fromArray(Wt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Wt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(be.x,be.y,be.width,be.height),at===0&&(Y.matrix.copy(jt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),pt===!0&&Y.cameras.push(jt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let at=u.getDepthInformation(ct[0]);at&&at.isValid&&at.texture&&p.init(at,s.renderState)}if(ft&&ft.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let at=0;at<ct.length;at++){let Wt=ct[at].camera;if(Wt){let be=m[Wt];be||(be=new Bo,m[Wt]=be);let jt=u.getCameraImage(Wt);be.sourceTexture=jt}}}}for(let ct=0;ct<M.length;ct++){let pt=E[ct],ft=M[ct];pt!==null&&ft!==void 0&&ft.update(pt,ot,l||o)}J&&J(B,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let Ut=new wf;Ut.setAnimationLoop(mt),this.setAnimationLoop=function(B){J=B},this.dispose=function(){}}},zy=new we,Uf=new re;Uf.set(-1,0,0,0,1,0,0,0,1);function Hy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,b0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,b,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),b=x.envMap,v=x.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Uf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vy(i,t,e,n){let s={},r={};function o(x,b){let v=b.program;n.uniformBlockBinding(x,v,s[x.id])}function a(x,b){let v=s[x.id];v===void 0&&(g(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",p));let M=b.program;n.updateUBOMapping(x,M);let E=t.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){let b=i.createBuffer(),v=x.__size,M=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,M),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(x){let b=s[x.id],v=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,_=v.length;E<_;E++){let T=v[E];if(Array.isArray(T))for(let N=0,L=T.length;N<L;N++)h(T[N],E,N,M);else h(T,E,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,v,M){if(d(x,b,v,M)===!0){let E=x.__offset,_=x.value;if(Array.isArray(_)){let T=0;for(let N=0;N<_.length;N++){let L=_[N],C=y(L,!0);u(L,x.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function u(x,b,v){typeof x=="number"||typeof x=="boolean"?b[v]=x:x.isMatrix3?(b[v]=x.elements[0],b[v+1]=x.elements[1],b[v+2]=x.elements[2],b[v+3]=0,b[v+4]=x.elements[3],b[v+5]=x.elements[4],b[v+6]=x.elements[5],b[v+7]=0,b[v+8]=x.elements[6],b[v+9]=x.elements[7],b[v+10]=x.elements[8],b[v+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-v),v):x.toArray(b,v)}function d(x,b,v,M){let E=x.value,_=b+"_"+v;if(Array.isArray(E)){M[_]===void 0&&(M[_]=[]);let T=M[_],N=!1;for(let L=0;L<E.length;L++)f(E[L],T,L)===!0&&(N=!0);return N}return f(E,M,_)}function f(x,b,v){if(b[v]===void 0)return typeof x=="number"||typeof x=="boolean"?b[v]=x:ArrayBuffer.isView(x)?b[v]=x.slice():b[v]=x.clone(),!0;{let M=b[v];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return b[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function g(x){let b=x.uniforms,v=0,M=16;for(let _=0,T=b.length;_<T;_++){let N=Array.isArray(b[_])?b[_]:[b[_]];for(let L=0,C=N.length;L<C;L++){let z=N[L],Y=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(b[_])||Array.isArray(z.value),O=v;for(let X=0,j=Y.length;X<j;X++){let W=Y[X],Z=y(W,D),J=v%M,mt=J%Z.boundary,Ut=J+mt;v+=mt,Ut!==0&&M-Ut<Z.storage&&(v+=M-Ut),X===0&&(O=v),v+=Z.storage}let V=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new V((v-O)/Float32Array.BYTES_PER_ELEMENT),z.__offset=O}}let E=v%M;return E>0&&(v+=M-E),x.__size=v,x.__cache={},this}function y(x,b){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let b=x.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var Gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function Wy(){return Xi===null&&(Xi=new Is(Gy,16,16,Os,Ii),Xi.name="DFG_LUT",Xi.minFilter=Zn,Xi.magFilter=Zn,Xi.wrapS=Hi,Xi.wrapT=Hi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var jr=class{constructor(t={}){let{canvas:e=qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=f,p=new Set([Jl,Zl,$l]),m=new Set([ii,Ci,Jr,ir,ql,Yl]),x=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,E=null,_=[],T=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,C=!1,z=null,Y=null,D=null,O=null;this._outputColorSpace=ln;let V=0,X=0,j=null,W=-1,Z=null,J=new We,mt=new We,Ut=null,B=new le(0),ot=0,ct=e.width,pt=e.height,ft=1,Bt=null,pe=null,at=new We(0,0,ct,pt),Wt=new We(0,0,ct,pt),be=!1,jt=new Ls,Re=new xl,Be=!1,rn=!1,Te=new we,fi=new P,Me=new We,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ge(){return j===null?ft:1}let k=n;function je(w,F){return e.getContext(w,F)}let ue,Ne,At,Qe,$t,Zt,R,S,G,ht,rt,_t,yt,et,nt,St,U,it,tt,bt,gt,vt,Xt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",It,!1),k===null){let F="webgl2";if(k=je(F,w),k===null)throw je(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(w){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ie("WebGLRenderer: "+w.message),w}function ae(){ue=new ex(k),ue.init(),gt=new Oy(k,ue),Ne=new W_(k,ue,t,gt),At=new Uy(k,ue),Ne.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),Y=k.createFramebuffer(),D=k.createFramebuffer(),O=k.createFramebuffer(),Qe=new sx(k),$t=new My,Zt=new Fy(k,ue,At,$t,Ne,gt,Qe),R=new tx(L),S=new og(k),vt=new V_(k,S),G=new nx(k,S,Qe,vt),ht=new ox(k,G,S,vt,Qe),it=new rx(k,Ne,Zt),nt=new X_($t),rt=new vy(L,R,ue,Ne,vt,nt),_t=new Hy(L,$t),yt=new by,et=new Cy(ue),U=new H_(L,R,At,ht,g,c),St=new Ny(L,ht,Ne),Xt=new Vy(k,Qe,Ne,At),tt=new G_(k,ue,Qe),bt=new ix(k,ue,Qe),Qe.programs=rt.programs,L.capabilities=Ne,L.extensions=ue,L.properties=$t,L.renderLists=yt,L.shadowMap=St,L.state=At,L.info=Qe}y!==ii&&(N=new lx(y,e.width,e.height,a,s,r));let dt=new F0(L,k);this.xr=dt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=ue.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ue.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(w){w!==void 0&&(ft=w,this.setSize(ct,pt,!1))},this.getSize=function(w){return w.set(ct,pt)},this.setSize=function(w,F,K=!0){if(dt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=w,pt=F,e.width=Math.floor(w*ft),e.height=Math.floor(F*ft),K===!0&&(e.style.width=w+"px",e.style.height=F+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(ct*ft,pt*ft).floor()},this.setDrawingBufferSize=function(w,F,K){ct=w,pt=F,ft=K,e.width=Math.floor(w*K),e.height=Math.floor(F*K),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(y===ii){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(at)},this.setViewport=function(w,F,K,q){w.isVector4?at.set(w.x,w.y,w.z,w.w):at.set(w,F,K,q),At.viewport(J.copy(at).multiplyScalar(ge()).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,F,K,q){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,F,K,q),At.scissor(mt.copy(Wt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(w){At.setScissorTest(be=w)},this.setOpaqueSort=function(w){Bt=w},this.setTransparentSort=function(w){pe=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,K=!0){let q=0;if(w){let $=!1;if(j!==null){let Tt=j.texture.format;$=p.has(Tt)}if($){let Tt=j.texture.type,Ot=m.has(Tt),xt=U.getClearColor(),Nt=U.getClearAlpha(),Vt=xt.r,Jt=xt.g,me=xt.b;Ot?(x[0]=Vt,x[1]=Jt,x[2]=me,x[3]=Nt,k.clearBufferuiv(k.COLOR,0,x)):(b[0]=Vt,b[1]=Jt,b[2]=me,b[3]=Nt,k.clearBufferiv(k.COLOR,0,b))}else q|=k.COLOR_BUFFER_BIT}F&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),U.dispose(),yt.dispose(),et.dispose(),Zt.dispose(),$t.dispose(),R.dispose(),ht.dispose(),G.dispose(),vt.dispose(),Xt.dispose(),rt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",pi),dt.removeEventListener("sessionend",Ea),Ji.stop()};function Yt(w){w.preventDefault(),Io("WebGLRenderer: Context Lost."),C=!0}function Rt(){Io("WebGLRenderer: Context Restored."),C=!1;let w=Qe.autoReset,F=St.enabled,K=St.autoUpdate,q=St.needsUpdate,$=St.type;ae(),Qe.autoReset=w,St.enabled=F,St.autoUpdate=K,St.needsUpdate=q,St.type=$}function It(w){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ce(w){let F=w.target;F.removeEventListener("dispose",Ce),an(F)}function an(w){Fi(w),$t.remove(w)}function Fi(w){let F=$t.get(w).programs;F!==void 0&&(F.forEach(function(K){rt.releaseProgram(K)}),w.isShaderMaterial&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,K,q,$,Tt){F===null&&(F=on);let Ot=$.isMesh&&$.matrixWorld.determinantAffine()<0,xt=mo(w,F,K,q,$);At.setMaterial(q,Ot);let Nt=K.index,Vt=1;if(q.wireframe===!0){if(Nt=G.getWireframeAttribute(K),Nt===void 0)return;Vt=2}let Jt=K.drawRange,me=K.attributes.position,kt=Jt.start*Vt,fe=(Jt.start+Jt.count)*Vt;Tt!==null&&(kt=Math.max(kt,Tt.start*Vt),fe=Math.min(fe,(Tt.start+Tt.count)*Vt)),Nt!==null?(kt=Math.max(kt,0),fe=Math.min(fe,Nt.count)):me!=null&&(kt=Math.max(kt,0),fe=Math.min(fe,me.count));let Je=fe-kt;if(Je<0||Je===1/0)return;vt.setup($,q,xt,K,Nt);let Pe,Ie=tt;if(Nt!==null&&(Pe=S.get(Nt),Ie=bt,Ie.setIndex(Pe)),$.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*ge()),Ie.setMode(k.LINES)):Ie.setMode(k.TRIANGLES);else if($.isLine){let xn=q.linewidth;xn===void 0&&(xn=1),At.setLineWidth(xn*ge()),$.isLineSegments?Ie.setMode(k.LINES):$.isLineLoop?Ie.setMode(k.LINE_LOOP):Ie.setMode(k.LINE_STRIP)}else $.isPoints?Ie.setMode(k.POINTS):$.isSprite&&Ie.setMode(k.TRIANGLES);if($.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let xn=$._multiDrawStarts,Ct=$._multiDrawCounts,Xe=$._multiDrawCount,_e=Nt?S.get(Nt).bytesPerElement:1,Bi=$t.get(q).currentProgram.getUniforms();for(let Rn=0;Rn<Xe;Rn++)Bi.setValue(k,"_gl_DrawID",Rn),Ie.render(xn[Rn]/_e,Ct[Rn])}else if($.isInstancedMesh)Ie.renderInstances(kt,Je,$.count);else if(K.isInstancedBufferGeometry){let xn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ct=Math.min(K.instanceCount,xn);Ie.renderInstances(kt,Je,Ct)}else Ie.render(kt,Je)};function ho(w,F,K,q){z!==null&&w.isNodeMaterial&&z.setObject(q,w),Be===!0&&nt.setState(w,K,!1),w.transparent===!0&&w.side===In&&w.forceSinglePass===!1?(w.side=Sn,w.needsUpdate=!0,Nn(w,F,q),w.side=xi,w.needsUpdate=!0,Nn(w,F,q),w.side=In):Nn(w,F,q)}this.compile=function(w,F,K=null){K===null&&(K=w),z!==null&&z.renderStart(w,F,K),E=et.get(K),E.init(F),T.push(E),K.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),w!==K&&w.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),rn=this.localClippingEnabled,Be=nt.init(this.clippingPlanes,rn),Be===!0&&nt.setGlobalState(this.clippingPlanes,F),z!==null&&St.render(E.state.shadowsArray,K,F);let q=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Tt=$.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){let xt=Tt[Ot];ho(xt,K,F,$),q.add(xt)}else ho(Tt,K,F,$),q.add(Tt)}),E=T.pop(),z!==null&&z.renderEnd(),q},this.compileAsync=function(w,F,K=null){let q=this.compile(w,F,K);return new Promise($=>{function Tt(){if(q.forEach(function(Ot){let Nt=$t.get(Ot).currentProgram;(Nt===void 0||Nt.isReady())&&q.delete(Ot)}),q.size===0){$(w);return}setTimeout(Tt,10)}ue.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let zs=null;function Oi(w){zs&&zs(w)}function pi(){Ji.stop()}function Ea(){Ji.start()}let Ji=new wf;Ji.setAnimationLoop(Oi),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(w){zs=w,dt.setAnimationLoop(w),w===null?Ji.stop():Ji.start()},dt.addEventListener("sessionstart",pi),dt.addEventListener("sessionend",Ea),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;z!==null&&z.renderStart(w,F);let K=dt.enabled===!0&&dt.isPresenting===!0,q=N!==null&&(j===null||K)&&N.begin(L,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(F),F=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,F,j),E=et.get(w,T.length),E.init(F),E.state.textureUnits=Zt.getTextureUnits(),T.push(E),Te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Re.setFromArrayCamera(F):jt.setFromProjectionMatrix(Te,_i,F.reversedDepth),rn=this.localClippingEnabled,Be=nt.init(this.clippingPlanes,rn),M=yt.get(w,_.length),M.init(),_.push(M),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ot=L.xr.getDepthSensingMesh();Ot!==null&&uo(Ot,F,-1/0,L.sortObjects)}uo(w,F,0,L.sortObjects),M.finish(),z!==null&&z.updateLights(E.state.lightsArray),L.sortObjects===!0&&M.sort(Bt,pe),Ve=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ve&&U.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),Be===!0&&nt.beginShadows();let $=E.state.shadowsArray;if(St.render($,w,F),Be===!0&&nt.endShadows(),(q&&N.hasRenderPass())===!1){let Ot=M.opaque,xt=M.transmissive;if(E.setupLights(),F.isArrayCamera){let Nt=F.cameras;if(xt.length>0)for(let Vt=0,Jt=Nt.length;Vt<Jt;Vt++){let me=Nt[Vt];dr(Ot,xt,w,me)}Ve&&U.render(w);for(let Vt=0,Jt=Nt.length;Vt<Jt;Vt++){let me=Nt[Vt];fo(M,w,me,me.viewport)}}else xt.length>0&&dr(Ot,xt,w,F),Ve&&U.render(w),fo(M,w,F)}j!==null&&X===0&&(Zt.updateMultisampleRenderTarget(j),Zt.updateRenderTargetMipmap(j)),q&&N.end(L),w.isScene===!0&&w.onAfterRender(L,w,F),vt.resetDefaultState(),W=-1,Z=null,T.pop(),T.length>0?(E=T[T.length-1],Zt.setTextureUnits(E.state.textureUnits),Be===!0&&nt.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,z!==null&&z.renderEnd()};function uo(w,F,K,q){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ot=F.isArrayCamera?Re:jt;if(!w.frustumCulled||w.intersectsFrustum(Ot)){q&&Me.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);let xt=ht.update(w),Nt=w.material;Nt.visible&&M.push(w,xt,Nt,K,Me.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ot=F.isArrayCamera?Re:jt;if(!w.frustumCulled||w.intersectsFrustum(Ot)){let xt=ht.update(w),Nt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Me.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Me.copy(xt.boundingSphere.center)),Me.applyMatrix4(w.matrixWorld).applyMatrix4(Te)),Array.isArray(Nt)){let Vt=xt.groups;for(let Jt=0,me=Vt.length;Jt<me;Jt++){let kt=Vt[Jt],fe=Nt[kt.materialIndex];fe&&fe.visible&&M.push(w,xt,fe,K,Me.z,kt,F)}}else Nt.visible&&M.push(w,xt,Nt,K,Me.z,null,F)}}}let Tt=w.children;for(let Ot=0,xt=Tt.length;Ot<xt;Ot++)uo(Tt[Ot],F,K,q)}function fo(w,F,K,q){let{opaque:$,transmissive:Tt,transparent:Ot}=w;E.setupLightsView(K),Be===!0&&nt.setGlobalState(L.clippingPlanes,K),q&&At.viewport(J.copy(q)),$.length>0&&Ki($,F,K),Tt.length>0&&Ki(Tt,F,K),Ot.length>0&&Ki(Ot,F,K),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function dr(w,F,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let kt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new li(1,1,{generateMipmaps:!0,type:kt?Ii:ii,minFilter:ps,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Tt=E.state.transmissionRenderTarget[q.id],Ot=q.viewport||J;Tt.setSize(Ot.z*L.transmissionResolutionScale,Ot.w*L.transmissionResolutionScale);let xt=L.getRenderTarget(),Nt=L.getActiveCubeFace(),Vt=L.getActiveMipmapLevel();L.setRenderTarget(Tt),L.getClearColor(B),ot=L.getClearAlpha(),ot<1&&L.setClearColor(16777215,.5),L.clear(),Ve&&U.render(K);let Jt=L.toneMapping;L.toneMapping=Wi;let me=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),Be===!0&&nt.setGlobalState(L.clippingPlanes,q),Ki(w,K,q),Zt.updateMultisampleRenderTarget(Tt),Zt.updateRenderTargetMipmap(Tt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let fe=0,Je=F.length;fe<Je;fe++){let Pe=F[fe],{object:Ie,geometry:xn,material:Ct,group:Xe}=Pe;if(Ct.side===In&&Ie.layers.test(q.layers)){let _e=Ct.side;Ct.side=Sn,Ct.needsUpdate=!0,po(Ie,K,q,xn,Ct,Xe),Ct.side=_e,Ct.needsUpdate=!0,kt=!0}}kt===!0&&(Zt.updateMultisampleRenderTarget(Tt),Zt.updateRenderTargetMipmap(Tt))}L.setRenderTarget(xt,Nt,Vt),L.setClearColor(B,ot),me!==void 0&&(q.viewport=me),L.toneMapping=Jt}function Ki(w,F,K){let q=F.isScene===!0?F.overrideMaterial:null;for(let $=0,Tt=w.length;$<Tt;$++){let Ot=w[$],{object:xt,geometry:Nt,group:Vt}=Ot,Jt=Ot.material;Jt.allowOverride===!0&&q!==null&&(Jt=q),xt.layers.test(K.layers)&&po(xt,F,K,Nt,Jt,Vt)}}function po(w,F,K,q,$,Tt){z!==null&&$.isNodeMaterial&&z.setObject(w,$),w.onBeforeRender(L,F,K,q,$,Tt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(L,F,K,q,w,Tt),$.transparent===!0&&$.side===In&&$.forceSinglePass===!1?($.side=Sn,$.needsUpdate=!0,L.renderBufferDirect(K,F,q,$,w,Tt),$.side=xi,$.needsUpdate=!0,L.renderBufferDirect(K,F,q,$,w,Tt),$.side=In):L.renderBufferDirect(K,F,q,$,w,Tt),w.onAfterRender(L,F,K,q,$,Tt)}function Hs(w){let F=0;for(let K of w)K.texture!==null&&F++;return F}function Nn(w,F,K){F.isScene!==!0&&(F=on);let q=$t.get(w),$=E.state.lights,Tt=E.state.shadowsArray,Ot=$.state.version,xt=rt.getParameters(w,$.state,Tt,F,K,E.state.lightProbeGridArray),Nt=rt.getProgramCacheKey(xt),Vt=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let Jt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=R.get(w.envMap||q.environment,Jt),q.envMapRotation=q.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",Ce),Vt=new Map,q.programs=Vt,q.programVariants=new Map);let me=Vt.get(Nt);if(me!==void 0){if(q.currentProgram===me&&q.lightsStateVersion===Ot)return bs(w,xt),me}else xt.uniforms=rt.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,K,xt),w.onBeforeCompile(xt,L),me=rt.acquireProgram(xt,Nt),Vt.set(Nt,me),q.uniforms=xt.uniforms;let kt=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=nt.uniform),bs(w,xt),q.needsLights=go(w),q.lightsStateVersion=Ot,q.needsLights&&(kt.ambientLightColor.value=$.state.ambient,kt.lightProbe.value=$.state.probe,kt.sunLights.value=$.state.sun,kt.sunLightShadows.value=$.state.sunShadow,kt.directionalLights.value=$.state.directional,kt.directionalLightShadows.value=$.state.directionalShadow,kt.spotLights.value=$.state.spot,kt.spotLightShadows.value=$.state.spotShadow,kt.rectAreaLights.value=$.state.rectArea,kt.ltc_1.value=$.state.rectAreaLTC1,kt.ltc_2.value=$.state.rectAreaLTC2,kt.pointLights.value=$.state.point,kt.pointLightShadows.value=$.state.pointShadow,kt.hemisphereLights.value=$.state.hemi,kt.sunShadowMatrix.value=$.state.sunShadowMatrix,kt.sunShadowCascade.value=$.state.sunShadowCascade,kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,kt.spotLightMatrix.value=$.state.spotLightMatrix,kt.spotLightMap.value=$.state.spotLightMap,kt.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=Hs(E.state.lightProbeGridArray),q.currentProgram=me,q.uniformsList=null,me}function rh(w,F,K,q,$){let Tt=$t.get(w),Ot=Tt.currentProgram.id+","+q+","+$,xt=Tt.programVariants.get(Ot);return xt===void 0?(xt=Nn(w,F,K),Tt.programVariants.set(Ot,xt)):(Tt.currentProgram=xt,Tt.uniformsList=null,Tt.outputColorSpace=q,Tt.toneMapping=$),xt}function ji(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Kr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function bs(w,F){let K=$t.get(w);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function mo(w,F,K,q,$){F.isScene!==!0&&(F=on),Zt.resetTextureUnits();let Tt=F.fog,Ot=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,xt=j===null?L.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ye.workingColorSpace,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Vt=R.get(q.envMap||Ot,Nt),Jt=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,me=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),kt=!!K.morphAttributes.position,fe=!!K.morphAttributes.normal,Je=!!K.morphAttributes.color,Pe=Wi;q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pe=L.toneMapping);let Ie=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xn=Ie!==void 0?Ie.length:0,Ct=$t.get(q),Xe=E.state.lights;if(Be===!0&&(rn===!0||w!==Z)){let qe=w===Z&&q.id===W;nt.setState(q,w,qe)}let _e=!1,Bi=!1;q.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Xe.state.version||$.isBatchedMesh&&Ct.batching===!1||!$.isBatchedMesh&&Ct.batching===!0||$.isBatchedMesh&&Ct.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ct.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ct.instancing===!1||!$.isInstancedMesh&&Ct.instancing===!0||$.isSkinnedMesh&&Ct.skinning===!1||!$.isSkinnedMesh&&Ct.skinning===!0||$.isInstancedMesh&&Ct.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ct.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ct.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ct.instancingMorph===!1&&$.morphTexture!==null||Ct.envMap!==Vt||q.fog===!0&&Ct.fog!==Tt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==nt.numPlanes||Ct.numIntersection!==nt.numIntersection)||Ct.vertexAlphas!==Jt||Ct.vertexTangents!==me||Ct.morphTargets!==kt||Ct.morphNormals!==fe||Ct.morphColors!==Je||Ct.morphTargetsCount!==xn||Ct.numLightProbeGrids!==Hs(E.state.lightProbeGridArray)?_e=!0:(Ct.outputColorSpace!==xt||Ct.toneMapping!==Pe)&&(Bi=!0):(_e=!0,Ct.__version=q.version);let Rn=Ct.currentProgram;(_e===!0||Bi===!0)&&(Rn=Bi===!0?rh(q,F,$,xt,Pe):Nn(q,F,$),z&&q.isNodeMaterial&&z.onUpdateProgram(q,Rn,Ct));let fr=!1,ki=!1,Qi=!1,Se=Rn.getUniforms(),yn=Ct.uniforms;if(At.useProgram(Rn.program)&&(fr=!0,ki=!0,Qi=!0),q.id!==W&&(W=q.id,ki=!0),fr||Z!==w){At.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Se.setValue(k,"projectionMatrix",w.projectionMatrix),Se.setValue(k,"viewMatrix",w.matrixWorldInverse);let dn=Se.map.cameraPosition;dn!==void 0&&dn.setValue(k,fi.setFromMatrixPosition(w.matrixWorld)),Ne.logarithmicDepthBuffer&&Se.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Se.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,ki=!0,Qi=!0)}if(Ct.needsLights&&(Xe.state.sunShadowMap.length>0&&Se.setValue(k,"sunShadowMap",Xe.state.sunShadowMap,Zt),Xe.state.directionalShadowMap.length>0&&Se.setValue(k,"directionalShadowMap",Xe.state.directionalShadowMap,Zt),Xe.state.spotShadowMap.length>0&&Se.setValue(k,"spotShadowMap",Xe.state.spotShadowMap,Zt),Xe.state.pointShadowMap.length>0&&Se.setValue(k,"pointShadowMap",Xe.state.pointShadowMap,Zt)),$.isSkinnedMesh){Se.setOptional(k,$,"bindMatrix"),Se.setOptional(k,$,"bindMatrixInverse");let qe=$.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Se.setValue(k,"boneTexture",qe.boneTexture,Zt))}$.isBatchedMesh&&(Se.setOptional(k,$,"batchingTexture"),Se.setValue(k,"batchingTexture",$._matricesTexture,Zt),Se.setOptional(k,$,"batchingIdTexture"),Se.setValue(k,"batchingIdTexture",$._indirectTexture,Zt),Se.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&Se.setValue(k,"batchingColorTexture",$._colorsTexture,Zt));let Qn=K.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&it.update($,K,Rn),(ki||Ct.receiveShadow!==$.receiveShadow)&&(Ct.receiveShadow=$.receiveShadow,Se.setValue(k,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(yn.envMapIntensity.value=F.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Wy()),ki){if(Se.setValue(k,"toneMappingExposure",L.toneMappingExposure),Ct.needsLights&&oh(yn,Qi),Tt&&q.fog===!0&&_t.refreshFogUniforms(yn,Tt),_t.refreshMaterialUniforms(yn,q,ft,pt,E.state.transmissionRenderTarget[w.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let qe=v,dn=0;for(let Ei of E.state.lightProbeGridArray)Ei.texture!==null&&(qe.textures[dn]=Ei.texture,qe.min[dn]=Ei.boundingBox.min,qe.max[dn]=Ei.boundingBox.max,qe.resolution[dn]=Ei.resolution,dn++);for(let Ei in qe)qe[Ei].length=dn;yn.probesSH.value=qe.textures,yn.probesMin.value=qe.min,yn.probesMax.value=qe.max,yn.probesResolution.value=qe.resolution}Kr.upload(k,ji(Ct),yn,Zt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Kr.upload(k,ji(Ct),yn,Zt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Se.setValue(k,"center",$.center),Se.setValue(k,"modelViewMatrix",$.modelViewMatrix),Se.setValue(k,"normalMatrix",$.normalMatrix),Se.setValue(k,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let qe=q.uniformsGroups;for(let dn=0,Ei=qe.length;dn<Ei;dn++){let fn=qe[dn];Xt.update(fn,Rn),Xt.bind(fn,Rn)}}return Rn}function oh(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function go(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,F,K){let q=$t.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),$t.get(w.texture).__webglTexture=F,$t.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let K=$t.get(w);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,K=0){j=w,V=F,X=K;let q=null,$=!1,Tt=!1;if(w){let xt=$t.get(w);if(xt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(k.FRAMEBUFFER,xt.__webglFramebuffer),J.copy(w.viewport),mt.copy(w.scissor),Ut=w.scissorTest,At.viewport(J),At.scissor(mt),At.setScissorTest(Ut),W=-1;return}else if(xt.__webglFramebuffer===void 0)Zt.setupRenderTarget(w);else if(xt.__hasExternalTextures)Zt.rebindTextures(w,$t.get(w.texture).__webglTexture,$t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Jt=w.depthTexture;if(xt.__boundDepthTexture!==Jt){if(Jt!==null&&$t.has(Jt)&&(w.width!==Jt.image.width||w.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(w)}}let Nt=w.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let Vt=$t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[F])?q=Vt[F][K]:q=Vt[F],$=!0):w.samples>0&&Zt.useMultisampledRTT(w)===!1?q=$t.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?q=Vt[K]:q=Vt,J.copy(w.viewport),mt.copy(w.scissor),Ut=w.scissorTest}else J.copy(at).multiplyScalar(ft).floor(),mt.copy(Wt).multiplyScalar(ft).floor(),Ut=be;if(K!==0&&(q=Y),At.bindFramebuffer(k.FRAMEBUFFER,q)&&At.drawBuffers(w,q),At.viewport(J),At.scissor(mt),At.setScissorTest(Ut),$){let xt=$t.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,K)}else if(Tt){let xt=F;for(let Nt=0;Nt<w.textures.length;Nt++){let Vt=$t.get(w.textures[Nt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Nt,Vt.__webglTexture,K,xt)}}else if(w!==null&&K!==0){let xt=$t.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xt.__webglTexture,K)}W=-1};function wa(w){let F=$t.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Ne.textureFormatReadable(w.format),F.__typeReadable=Ne.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,K,q,$,Tt,Ot,xt=0){if(!(w&&w.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){At.bindFramebuffer(k.FRAMEBUFFER,Nt);try{let Vt=w.textures[xt],Jt=Vt.format,me=Vt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let kt=wa(Vt);if(kt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-q&&K>=0&&K<=w.height-$&&k.readPixels(F,K,q,$,gt.convert(Jt),gt.convert(me),Tt)}finally{let Vt=j!==null?$t.get(j).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(w,F,K,q,$,Tt,Ot,xt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(F>=0&&F<=w.width-q&&K>=0&&K<=w.height-$){At.bindFramebuffer(k.FRAMEBUFFER,Nt);let Vt=w.textures[xt],Jt=Vt.format,me=Vt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let kt=wa(Vt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.bufferData(k.PIXEL_PACK_BUFFER,Tt.byteLength,k.STREAM_READ),k.readPixels(F,K,q,$,gt.convert(Jt),gt.convert(me),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Je=j!==null?$t.get(j).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,Je);let Pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await $d(k,Pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Tt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(fe),k.deleteSync(Pe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,K=0){let q=Math.pow(2,-K),$=Math.floor(w.image.width*q),Tt=Math.floor(w.image.height*q),Ot=F!==null?F.x:0,xt=F!==null?F.y:0;Zt.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Ot,xt,$,Tt),At.unbindTexture()},this.copyTextureToTexture=function(w,F,K=null,q=null,$=0,Tt=0){let Ot,xt,Nt,Vt,Jt,me,kt,fe,Je,Pe=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(K!==null)Ot=K.max.x-K.min.x,xt=K.max.y-K.min.y,Nt=K.isBox3?K.max.z-K.min.z:1,Vt=K.min.x,Jt=K.min.y,me=K.isBox3?K.min.z:0;else{let Se=Math.pow(2,-$);Ot=Math.floor(Pe.width*Se),xt=Math.floor(Pe.height*Se),w.isDataArrayTexture?Nt=Pe.depth:w.isData3DTexture?Nt=Math.floor(Pe.depth*Se):Nt=1,Vt=0,Jt=0,me=0}q!==null?(kt=q.x,fe=q.y,Je=q.z):(kt=0,fe=0,Je=0);let Ie=gt.convert(F.format),xn=gt.convert(F.type),Ct;F.isData3DTexture?(Zt.setTexture3D(F,0),Ct=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Zt.setTexture2DArray(F,0),Ct=k.TEXTURE_2D_ARRAY):(Zt.setTexture2D(F,0),Ct=k.TEXTURE_2D),At.activeTexture(k.TEXTURE0),At.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),At.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),At.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Xe=At.getParameter(k.UNPACK_ROW_LENGTH),_e=At.getParameter(k.UNPACK_IMAGE_HEIGHT),Bi=At.getParameter(k.UNPACK_SKIP_PIXELS),Rn=At.getParameter(k.UNPACK_SKIP_ROWS),fr=At.getParameter(k.UNPACK_SKIP_IMAGES);At.pixelStorei(k.UNPACK_ROW_LENGTH,Pe.width),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pe.height),At.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),At.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),At.pixelStorei(k.UNPACK_SKIP_IMAGES,me);let ki=w.isDataArrayTexture||w.isData3DTexture,Qi=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Se=$t.get(w),yn=$t.get(F),Qn=$t.get(Se.__renderTarget),qe=$t.get(yn.__renderTarget);At.bindFramebuffer(k.READ_FRAMEBUFFER,Qn.__webglFramebuffer),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let dn=0;dn<Nt;dn++)ki&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$t.get(w).__webglTexture,$,me+dn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$t.get(F).__webglTexture,Tt,Je+dn)),k.blitFramebuffer(Vt,Jt,Vt+Ot,Jt+xt,kt,fe,kt+Ot,fe+xt,k.DEPTH_BUFFER_BIT,k.NEAREST);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||$t.has(w)){let Se=$t.get(w),yn=$t.get(F);At.bindFramebuffer(k.READ_FRAMEBUFFER,D),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let Qn=0;Qn<Nt;Qn++)ki?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.__webglTexture,$,me+Qn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Se.__webglTexture,$),Qi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,yn.__webglTexture,Tt,Je+Qn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yn.__webglTexture,Tt),$!==0?k.blitFramebuffer(Vt,Jt,Vt+Ot,Jt+xt,kt,fe,kt+Ot,fe+xt,k.COLOR_BUFFER_BIT,k.NEAREST):Qi?k.copyTexSubImage3D(Ct,Tt,kt,fe,Je+Qn,Vt,Jt,Ot,xt):k.copyTexSubImage2D(Ct,Tt,kt,fe,Vt,Jt,Ot,xt);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Qi?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Ct,Tt,kt,fe,Je,Ot,xt,Nt,Ie,xn,Pe.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Ct,Tt,kt,fe,Je,Ot,xt,Nt,Ie,Pe.data):k.texSubImage3D(Ct,Tt,kt,fe,Je,Ot,xt,Nt,Ie,xn,Pe):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Tt,kt,fe,Ot,xt,Ie,xn,Pe.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Tt,kt,fe,Pe.width,Pe.height,Ie,Pe.data):k.texSubImage2D(k.TEXTURE_2D,Tt,kt,fe,Ot,xt,Ie,xn,Pe);At.pixelStorei(k.UNPACK_ROW_LENGTH,Xe),At.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_e),At.pixelStorei(k.UNPACK_SKIP_PIXELS,Bi),At.pixelStorei(k.UNPACK_SKIP_ROWS,Rn),At.pixelStorei(k.UNPACK_SKIP_IMAGES,fr),Tt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Ct),At.unbindTexture()},this.initRenderTarget=function(w){$t.get(w).__webglFramebuffer===void 0&&Zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Zt.setTextureCube(w,0):w.isData3DTexture?Zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Zt.setTexture2DArray(w,0):Zt.setTexture2D(w,0),At.unbindTexture()},this.resetState=function(){V=0,X=0,j=null,At.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Ff={type:"change"},B0={type:"start"},Bf={type:"end"},Uc=new Ps,Of=new cn,Xy=Math.cos(70*Ln.DEG2RAD),wn=new P,si=2*Math.PI,Ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},O0=1e-6,Fc=class extends na{constructor(t,e=null){super(t,e),this.state=Ae.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:On.ROTATE,MIDDLE:On.DOLLY,RIGHT:On.PAN},this.touches={ONE:Wn.ROTATE,TWO:Wn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Ze,this._lastTargetPosition=new P,this._quat=new Ze().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new P,this._rotateStart=new wt,this._rotateEnd=new wt,this._rotateDelta=new wt,this._panStart=new wt,this._panEnd=new wt,this._panDelta=new wt,this._dollyStart=new wt,this._dollyEnd=new wt,this._dollyDelta=new wt,this._dollyDirection=new P,this._mouse=new wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yy.bind(this),this._onPointerDown=qy.bind(this),this._onPointerUp=$y.bind(this),this._onContextMenu=ev.bind(this),this._onMouseWheel=Ky.bind(this),this._onKeyDown=jy.bind(this),this._onTouchStart=Qy.bind(this),this._onTouchMove=tv.bind(this),this._onMouseDown=Zy.bind(this),this._onMouseMove=Jy.bind(this),this._interceptControlDown=nv.bind(this),this._interceptControlUp=iv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ae.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ff),this.update(),this.state=Ae.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;wn.copy(e).sub(this.target),wn.applyQuaternion(this._quat),this._spherical.setFromVector3(wn),this.autoRotate&&this.state===Ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=si:n>Math.PI&&(n-=si),s<-Math.PI?s+=si:s>Math.PI&&(s-=si),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(wn.setFromSpherical(this._spherical),wn.applyQuaternion(this._quatInverse),e.copy(this.target).add(wn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=wn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=wn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Uc.origin.copy(this.object.position),Uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uc.direction))<Xy?this.object.lookAt(this.target):(Of.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uc.intersectPlane(Of,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>O0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>O0||this._lastTargetPosition.distanceToSquared(this.target)>O0?(this.dispatchEvent(Ff),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?si/60*this.autoRotateSpeed*t:si/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){wn.setFromMatrixColumn(e,0),wn.multiplyScalar(-t),this._panOffset.add(wn)}_panUp(t,e){this.screenSpacePanning===!0?wn.setFromMatrixColumn(e,1):(wn.setFromMatrixColumn(e,0),wn.crossVectors(this.object.up,wn)),wn.multiplyScalar(t),this._panOffset.add(wn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;wn.copy(s).sub(this.target);let r=wn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(si*this._rotateDelta.x/e.clientHeight),this._rotateUp(si*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(si*this._rotateDelta.x/e.clientHeight),this._rotateUp(si*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function qy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Yy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $y(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bf),this.state=Ae.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case On.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ae.DOLLY;break;case On.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ae.ROTATE}break;case On.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ae.PAN}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(B0)}function Jy(i){switch(this.state){case Ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ky(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ae.NONE||(i.preventDefault(),this.dispatchEvent(B0),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bf))}function jy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Qy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wn.ROTATE:if(this.enableRotate===!1){this.state=Ae.NONE;break}this._handleTouchStartRotate(i),this.state=Ae.TOUCH_ROTATE;break;case Wn.PAN:if(this.enablePan===!1){this.state=Ae.NONE;break}this._handleTouchStartPan(i),this.state=Ae.TOUCH_PAN;break;default:this.state=Ae.NONE}break;case 2:switch(this.touches.TWO){case Wn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ae.TOUCH_DOLLY_PAN;break;case Wn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ae.TOUCH_DOLLY_ROTATE;break;default:this.state=Ae.NONE}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(B0)}function tv(i){switch(this._trackPointer(i),this.state){case Ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ae.NONE}}function ev(i){this.enabled!==!1&&i.preventDefault()}function nv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var k0=new cn,Oc=new ni,to=new wt,z0=new P,Bc=class extends Fc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:On.PAN,MIDDLE:On.DOLLY,RIGHT:On.ROTATE},this.touches={ONE:Wn.PAN,TWO:Wn.DOLLY_ROTATE},this._panWorldStart=new P}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;k0.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();to.x=(t.clientX-n.left)/n.width*2-1,to.y=-((t.clientY-n.top)/n.height)*2+1,Oc.setFromCamera(to,this.object),Oc.ray.intersectPlane(k0,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();to.x=(t.clientX-n.left)/n.width*2-1,to.y=-((t.clientY-n.top)/n.height)*2+1,Oc.setFromCamera(to,this.object),Oc.ray.intersectPlane(k0,z0)&&(z0.sub(this._panWorldStart),this._panOffset.copy(z0).negate(),this.update())}};function hn(i){let t=i*9301+49297;return()=>(t=(t*9301+49297)%233280,t/233280)}function rr(i,t="#232328"){let e=new Gn({color:t,side:In,transparent:!0,opacity:i,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});return e.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 grain; varying vec2 vGrain;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain = grain;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vGrain; float gh(vec2 p){ return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
float gt = gh(vGrain * 5.0); diffuseColor.a *= gt < 0.1 ? 0.75 : 0.9 + 0.1 * gt;`)},e}function ma(i,t,e,n,s,r=!0){let o=i.map(([a,c],l)=>({x:a,z:c,w:r?t*(.55+.45*Math.sin(Math.PI*Math.min(1,(l+.6)/(i.length-.4)))):t}));for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a],h=l.x-c.x,u=l.z-c.z,d=Math.hypot(h,u)||1,f=-u/d,g=h/d,y=[[c.x+f*c.w/2,c.z+g*c.w/2],[c.x-f*c.w/2,c.z-g*c.w/2],[l.x+f*l.w/2,l.z+g*l.w/2],[l.x-f*l.w/2,l.z-g*l.w/2]];for(let p of[0,1,2,2,1,3])n.push(y[p][0],e,y[p][1]),s.push(y[p][0]*2.6,y[p][1]*2.6)}}function or(i,t,e,n){let s=[],r=[];ma(i,t,n,s,r);let o=new nn;o.setAttribute("position",new Fe(s,3)),o.setAttribute("grain",new Fe(r,2));let a=new De(o,e);return a.renderOrder=2,a}function vi(i,t,e,n,s,r=.25,o=0){let a=f=>(s()-.5)*f,c=Math.hypot(e-i,n-t);o=o||Math.max(4,Math.round(c*5));let l=a(r*Math.min(1,c/3)),h=-(n-t)/(c||1),u=(e-i)/(c||1),d=[];for(let f=0;f<=o;f++){let g=f/o,y=Math.sin(Math.PI*g)*l+a(.02);d.push([i+(e-i)*g+h*y,t+(n-t)*g+u*y])}return d}function ze(i,{seed:t=1,y:e=.015,color:n,a:s=.88}={}){let r=hn(t),o=[rr(s,n),rr(s*.45,n)],a=new $e,c=[];for(let h=0;h<2;h++){let u=[],d=[],f=[];for(let p of i){let m=h?p.pts.map(([x,b])=>[x+(r()-.5)*.05,b+(r()-.5)*.05]):p.pts;ma(m,(p.w||.09)*.72*(h?.6:1),e+h*.002,u,d),f.push(u.length/3)}let g=new nn;g.setAttribute("position",new Fe(u,3)),g.setAttribute("grain",new Fe(d,2)),g.setDrawRange(0,0);let y=new De(g,o[h]);y.renderOrder=2,y.frustumCulled=!1,a.add(y),c.push({g,total:u.length/3})}let l=o.map(h=>h.opacity);return{group:a,mats:o,draw(h){for(let u of c)u.g.setDrawRange(0,Math.floor(sv(h)*u.total/3)*3)},ink(h){o.forEach((u,d)=>{u.opacity=l[d]*h})}}}var sv=i=>Math.min(1,Math.max(0,i));function ga(i){return Object.assign(i,{toneMapped:!1,transparent:!0,blending:fs,premultipliedAlpha:!0,depthWrite:!1}),i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
float pp(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
          float lum = dot(diffuseColor.rgb, vec3(.299, .587, .114));
          float tooth = pp(floor(vMapUv * vec2(900., 1280.)));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), (1. - lum) * .16 * tooth);
        #endif`).replace("#include <premultiplied_alpha_fragment>",`#include <premultiplied_alpha_fragment>
gl_FragColor = vec4(gl_FragColor.rgb + (1.0 - gl_FragColor.a), 1.0);`)},i.needsUpdate=!0,i}var sn=!0;var _a={meta:{capHeight:1,xHeight:.691,ascender:1.02,descender:.452,lean:.011,leanMeasured:.018,gap:.223,space:1,weight:.1074,weightBold:.1489,weightLight:.0659,capWidths:{A:.697,B:.69,C:.757,D:.733,E:.56,F:.704,G:.894,H:.825,I:.128,J:.323,K:.693,L:.682,M:.964,N:.851,O:1.149,P:.621,Q:.739,R:.818,S:.598,T:.94,U:.768,V:.851,W:1.354,X:.72,Y:.829,Z:.821}},glyphs:{A:[[[[0,.99],[.045,.935],[.098,.763],[.155,.661],[.185,.53],[.271,.273],[.3,.222],[.355,.157],[.365,.048],[.379,.027],[.399,.018],[.418,.024],[.429,.045],[.418,.154],[.459,.262],[.608,.845],[.653,.938],[.717,1]],[[.172,.675],[.545,.665]]],[[[.376,0],[.354,.133],[.286,.247],[.202,.475],[.165,.665],[.102,.74],[.063,.897],[0,.98]],[[.378,.147],[.44,.21],[.491,.336],[.545,.635],[.597,.741],[.624,.874],[.677,1]],[[.191,.696],[.534,.686]]]],B:[[[[.423,.345],[.477,.143],[.471,.101],[.439,.055],[.402,.033],[.345,.017],[.135,.004],[.079,.012],[.034,.047],[.004,.128],[0,.383],[.023,.607],[.089,.805],[.1,1]],[[.029,.418],[.305,.381],[.423,.345]],[[.423,.345],[.549,.426],[.595,.482],[.609,.598],[.579,.696],[.536,.731],[.423,.768],[.107,.771]]],[[[.539,.44],[.649,.194],[.648,.152],[.617,.106],[.468,.036],[.275,.005],[.079,.008],[.037,.018],[.007,.043],[0,.112],[.048,.562],[.101,.829],[.139,.941],[.138,1]],[[.054,.476],[.31,.486],[.534,.467],[.723,.514],[.769,.549],[.788,.585],[.783,.657],[.762,.71],[.699,.773],[.65,.807],[.498,.871],[.158,.94]]]],C:[[[[.663,.11],[.593,.032],[.545,.005],[.396,.005],[.31,.03],[.172,.09],[.103,.145],[.028,.291],[0,.375],[.019,.569],[.039,.657],[.103,.842],[.172,.938],[.279,.989],[.382,.995],[.496,.961],[.585,.882]]],[[[.682,.122],[.676,.083],[.637,.045],[.583,.022],[.479,.007],[.376,.014],[.26,.047],[.209,.076],[.123,.159],[.039,.3],[0,.507],[.013,.64],[.044,.706],[.148,.814],[.197,.847],[.373,.932],[.759,.996],[.832,.989],[.896,.953]]]],D:[[[[.043,0],[.222,.02],[.431,.103],[.619,.227],[.71,.326],[.776,.46],[.785,.624],[.75,.784],[.705,.862],[.666,.904],[.528,.96],[.44,.977],[.14,.996],[.098,.988],[.068,.962],[.042,.893],[.027,.82],[0,.264],[.002,.189],[.031,.011]]]],E:[[[[0,0],[.224,.029],[.435,.027],[.624,.077]],[[.021,.033],[.043,.485],[.036,.95],[.06,.981],[.113,.998],[.445,1]],[[.063,.484],[.526,.461]]],[[[.03,.01],[0,.173],[0,.61],[.041,1]],[[.04,0],[.392,.001],[.509,.031]],[[.02,.408],[.356,.419],[.452,.376],[.52,.296]],[[.051,1],[.409,.909],[.49,.867]]]],F:[[[[0,.02],[.051,.441],[.01,1]],[[.011,.01],[.433,.002],[.52,.02]],[[.069,.43],[.384,.412],[.562,.425],[.691,.39]]],[[[.01,0],[0,.104],[.016,.254],[.014,.389],[.037,.52],[.018,.744],[.017,1]],[[.017,.147],[.348,.087],[.531,.083]],[[.059,.505],[.272,.504],[.421,.482],[.558,.483],[.643,.459]],[[.364,.422],[.306,.448],[.254,.486]],[[.532,.404],[.487,.415],[.423,.459]]]],G:[[[[.889,.153],[.814,.061],[.721,.016],[.572,.005],[.382,.045],[.307,.092],[.103,.269],[.031,.364],[0,.478],[.03,.731],[.064,.83],[.136,.903],[.299,.979],[.372,.993],[.431,.993],[.59,.949],[.749,.866],[.863,.747]],[[.515,.505],[.682,.504],[.779,.541],[.847,.618],[.859,.66],[.864,.736]]],[[[.761,.161],[.673,.081],[.527,.006],[.409,.006],[.314,.047],[.13,.201],[.032,.351],[0,.497],[.004,.677],[.026,.794],[.08,.9],[.142,.963],[.182,.981],[.241,.992],[.345,.992],[.536,.953],[.694,.868],[.79,.774]],[[.577,.473],[.716,.475],[.882,.437]],[[.73,.497],[.805,.75]]]],H:[[[[0,0],[.036,.066],[.047,.109],[.085,.454]],[[.73,.019],[.701,.529],[.719,.889]],[[.045,.5],[.094,.467],[.15,.451],[.524,.417],[.729,.379],[.83,.398]],[[.045,.5],[.034,1]]],[[[.014,.071],[.026,.175],[0,.494],[.021,.627],[.021,.763],[.078,.95],[.102,.982],[.128,1]],[[.715,0],[.681,.114],[.641,.715],[.641,.804],[.66,.877]],[[.032,.596],[.42,.535]]]],I:[[[[.024,0],[.051,.147],[0,.869],[.029,1]]],[[[.038,0],[0,.531],[.048,1]]]],J:[[[[.091,.049],[.297,.008],[.337,.018],[.363,.047],[.375,.405],[.406,.797],[.392,.854],[.363,.904],[.251,.976],[.163,.992],[.104,.992],[0,.937]]],[[[.117,0],[.115,.121],[.173,.555],[.176,.782],[.146,.898],[.119,.95],[.073,.982],[0,1]]]],K:[[[[0,0],[.041,.16],[.066,.506],[.086,.624],[.079,1]],[[.095,.55],[.369,.268],[.51,.109],[.625,.01]],[[.095,.55],[.286,.746],[.665,1]]],[[[.055,0],[.037,.088],[.03,.328],[.044,.459],[.017,.553],[0,.778],[.003,.898],[.026,1]],[[.056,.55],[.168,.501],[.228,.457],[.508,.155],[.619,.01]],[[.056,.55],[.213,.603],[.302,.659],[.394,.736],[.562,.929],[.659,1]]]],L:[[[[.026,0],[.009,.073],[.015,.208],[0,.403],[.011,.856],[.019,.899],[.04,.937],[.111,.987],[.184,.994],[.714,.875]]],[[[.038,0],[.005,.131],[0,.206],[.018,.733],[.037,.852],[.055,.907],[.097,.946],[.151,.97],[.284,.995],[.404,1],[.479,.992],[.549,.969],[.581,.942],[.617,.894]]]],M:[[[[.222,.019],[.229,.123],[.19,.251],[.175,.477],[.122,.835],[.074,.959],[.043,.984],[0,1]],[[.24,.163],[.308,.192],[.343,.239],[.477,.612],[.552,.741],[.559,.846]],[[.931,.212],[.855,.26],[.824,.291],[.739,.501],[.68,.607],[.643,.654],[.561,.721]],[[.943,0],[.956,.18],[.989,.294],[1.003,.383],[1.016,.713],[1.044,.875],[1.087,.952]]],[[[.024,0],[.045,.222],[.02,.352],[0,1]],[[.073,.247],[.18,.328],[.264,.486],[.345,.594]],[[.731,.148],[.698,.265],[.678,.303],[.565,.4],[.475,.537],[.439,.561],[.355,.594]],[[.704,.317],[.776,.416],[.794,.505]],[[.731,.366],[.718,.514],[.746,.613],[.765,.806],[.824,.96]]]],N:[[[[.158,.09],[.129,.142],[.113,.199],[.066,.768],[.046,.855],[0,.959],[.004,.978],[.022,.99]],[[.168,.09],[.256,.149],[.305,.205],[.358,.297],[.547,.711],[.585,.755],[.646,.799]],[[.851,0],[.739,.702],[.715,.754],[.656,.799]]],[[[0,0],[.046,.22],[.049,1]],[[.849,.048],[.836,.151],[.854,.436],[.826,.795],[.809,.866],[.769,.929]],[[.066,.214],[.164,.254],[.223,.3],[.59,.841],[.634,.879],[.745,.929]]]],O:[[[[.333,.033],[.194,.123],[.123,.2],[.079,.278],[.014,.478],[0,.566],[.015,.685],[.043,.771],[.095,.861],[.145,.917],[.194,.951],[.261,.984],[.319,.997],[.875,.986],[.964,.972],[1.03,.94],[1.091,.874],[1.138,.781],[1.159,.709],[1.171,.574],[1.164,.516],[1.136,.446],[1.081,.34],[1.033,.283],[.734,.056],[.666,.026],[.578,.009],[.473,.011],[.327,.043],[.21,.111],[.144,.171]]],[[[.391,.023],[.28,.071],[.218,.111],[.038,.294],[0,.355],[0,.428],[.05,.617],[.145,.886],[.169,.924],[.211,.965],[.25,.987],[.307,.998],[.638,.992],[.725,.97],[.836,.925],[.894,.878],[1.005,.736],[1.028,.681],[1.062,.459],[1.044,.388],[1.004,.325],[.753,.065],[.705,.031],[.663,.017],[.529,.005],[.41,.022],[.27,.076],[.187,.139]]]],P:[[[[.054,.055],[.025,.172],[0,.761],[.003,.836],[.033,1]],[[.054,.055],[.276,.005],[.383,.001],[.442,.008],[.535,.053],[.606,.183]],[[.605,.207],[.562,.367],[.482,.456],[.422,.501],[.339,.537],[.249,.552],[.037,.533]]],[[[.01,0],[.003,.074],[.032,.251],[.018,.492],[.029,.642],[0,.896],[.011,1]],[[.045,.121],[.4,.063],[.455,.077],[.537,.139],[.565,.19],[.607,.319],[.618,.483],[.609,.525],[.574,.591],[.487,.67]],[[.049,.648],[.245,.689],[.476,.67]]]],Q:[[[[.197,.003],[.092,.11],[.017,.222],[0,.278],[.008,.367],[.044,.544],[.074,.613],[.114,.676],[.157,.716],[.21,.744],[.282,.765],[.324,.762],[.361,.741],[.587,.461],[.627,.349],[.633,.274],[.625,.216],[.596,.165],[.541,.116],[.378,.038],[.294,.008],[.235,.006],[.193,.019],[.091,.106]],[[.309,.401],[.316,.523],[.353,.654],[.363,.77],[.424,.852],[.504,1]]],[[[.216,.021],[.064,.117],[.03,.165],[.011,.221],[0,.325],[.002,.521],[.018,.609],[.056,.69],[.095,.735],[.144,.768],[.215,.793],[.303,.807],[.498,.806],[.659,.765],[.726,.735],[.768,.694],[.794,.641],[.806,.568],[.803,.493],[.787,.374],[.77,.316],[.715,.209],[.669,.152],[.504,.047],[.435,.019],[.376,.007],[.287,.012],[.214,.029],[.056,.116]],[[.597,.802],[.602,.908],[.615,.949],[.644,.978],[.692,.988],[.71,.964],[.705,.924],[.619,.802]]]],R:[[[[0,0],[.041,.033],[.061,.132],[.076,.553],[.1,.746],[.079,1]],[[.076,.103],[.316,.073],[.441,.031],[.509,.049],[.551,.107],[.604,.28],[.604,.415],[.595,.474],[.528,.59],[.399,.693],[.342,.763]],[[.356,.072],[.442,.133],[.547,.144]],[[.115,.763],[.297,.767],[.369,.784],[.586,.89],[.698,.99]]],[[[.035,.543],[.215,.538],[.327,.498],[.488,.46],[.565,.416],[.603,.373],[.619,.304],[.6,.25],[.528,.136],[.484,.096],[.384,.029],[.344,.013],[.269,.004],[.21,.006],[.154,.023],[.059,.068],[.02,.108],[.006,.179],[.016,.541],[0,.796],[.049,1]],[[.24,.564],[.291,.657],[.323,.687],[.632,.817],[.791,.958]]]],S:[[[[.288,0],[.154,.021],[.053,.081],[.021,.13],[0,.186],[.007,.289],[.043,.351],[.133,.403],[.191,.419],[.417,.444]],[[.297,0],[.377,.069],[.383,.096],[.378,.157]],[[.426,.444],[.522,.538],[.543,.577],[.552,.619],[.531,.75],[.511,.789],[.464,.847],[.31,.966],[.227,.994],[.168,.992],[.097,.975],[.063,.95],[.008,.88]]],[[[.351,.041],[.238,.009],[.168,.027],[.121,.061],[.013,.203],[0,.305],[.01,.377],[.078,.474],[.17,.549],[.411,.631],[.629,.731],[.673,.787],[.674,.857],[.643,.901],[.575,.928],[.235,.99],[.165,.984],[.135,.961],[.122,.934]]]],T:[[[[0,0],[.345,.045],[.677,.051],[.841,.071],[.93,.057]],[[.35,.057],[.333,.284],[.36,1]]],[[[0,.032],[.133,.062],[.316,.064],[.967,0]],[[.367,.075],[.352,.804],[.376,1]]]],U:[[[[.018,0],[0,.117],[.029,.325],[.051,.729],[.115,.879],[.175,.946],[.237,.985],[.323,.996],[.428,.988],[.47,.976],[.665,.838],[.719,.79],[.738,.751],[.777,.591],[.83,.452],[.831,.364],[.795,.284]],[[.783,.284],[.743,.379],[.771,.543]]],[[[0,.17],[.091,.673],[.146,.829],[.188,.889],[.274,.971],[.329,.989],[.416,.992],[.479,.957],[.541,.894],[.651,.599],[.66,.525],[.65,.21],[.67,0]]]],V:[[[[.795,0],[.767,.101],[.613,.363],[.547,.516],[.489,.602],[.483,.689]],[[0,.344],[.118,.573],[.258,.924],[.328,1]],[[.538,.546],[.537,.619],[.473,.733],[.425,.891],[.386,.953],[.328,1]]],[[[.034,.057],[0,.171],[.044,.377],[.212,.88],[.242,.932],[.302,1]],[[.912,0],[.828,.085],[.796,.23],[.778,.271],[.63,.463],[.535,.557],[.498,.655]],[[.923,0],[.9,.118],[.829,.196]],[[.6,.506],[.603,.566],[.593,.606],[.502,.699],[.405,.901],[.313,1]]]],W:[[[[0,.102],[.203,.588],[.264,.773],[.337,.867]],[[.655,.255],[.579,.346],[.443,.775],[.352,.889],[.306,1]],[[.64,.071],[.669,.217],[.749,.322],[.835,.513],[.887,.604],[.977,.704]],[[1.308,0],[1.093,.594],[1.063,.644],[.997,.704]]]],X:[[[[.499,0],[.446,.156],[.318,.394],[.244,.505],[.211,.617],[.148,.716],[.077,.897],[.03,.973]],[[.01,.144],[0,.216],[.019,.271],[.132,.448],[.206,.522]],[[.227,.631],[.321,.705],[.434,.847],[.552,.961],[.574,1]]],[[[0,0],[.08,.042],[.113,.07],[.257,.28],[.375,.416],[.396,.455],[.433,.583],[.466,.632],[.687,.878],[.734,.914],[.827,.963]],[[.864,0],[.774,.119],[.432,.457]],[[.407,.605],[.226,.785],[.086,1]]]],Y:[[[[0,.023],[.358,.417],[.552,.563]],[[.728,0],[.655,.324],[.641,.473],[.583,.607],[.591,.664],[.68,1]]],[[[0,.002],[.129,.164],[.21,.231],[.406,.367],[.551,.401]],[[.838,.027],[.673,.22],[.565,.433],[.547,.822],[.574,1]]]],Z:[[[[.602,.06],[.518,.22],[.239,.498],[.116,.651],[.042,.783],[0,.928]],[[.024,0],[.481,.001],[.626,.035],[.699,.024]],[[0,.928],[.214,.925],[.591,.883],[.673,.916],[.735,1]]],[[[.61,.012],[.545,.043],[.5,.117],[.476,.265],[.36,.592],[.337,.679],[.326,.769],[.34,.919]],[[0,0],[.481,.093]],[[.184,.907],[.437,.951],[.906,.965],[1.13,1]]]],a:[[[[.001,.442],[.036,.651],[.102,.803],[.129,.838],[.166,.861],[.252,.875],[.304,.853],[.344,.792],[.462,.53],[.472,.411]],[[.096,.316],[.05,.319],[.018,.343],[0,.432]],[[.099,.358],[.078,.436],[.026,.495]],[[.107,.316],[.228,.319],[.46,.4]],[[.491,.526],[.558,.56],[.595,.606],[.677,.833],[.704,.885],[.844,1]]],[[[.527,.537],[.338,.771],[.267,.821],[.179,.834],[.107,.828],[.043,.793],[.007,.751],[0,.695],[.01,.622],[.056,.528],[.1,.469],[.253,.327],[.323,.312],[.41,.318],[.445,.341],[.496,.396],[.551,.515],[.622,.605],[.631,.812],[.681,1]]]],b:[[[[.008,-.02],[0,.191],[.043,.745],[.086,.919],[.132,.974],[.185,1]],[[.037,.526],[.174,.517],[.302,.445],[.44,.443]],[[.451,.443],[.51,.531],[.526,.572],[.522,.693],[.501,.765],[.456,.844],[.361,.942],[.297,.981],[.209,1]]],[[[.066,-.02],[0,.335],[.006,.56],[.033,.753],[.056,.84],[.102,.934],[.153,.983],[.238,.995],[.322,.968],[.514,.802],[.573,.736],[.592,.68],[.606,.591],[.587,.413],[.559,.346],[.489,.293]],[[.351,.335],[.312,.4],[.228,.467],[.172,.487],[.019,.513]],[[.246,.356],[.207,.421],[.208,.481]],[[.256,.356],[.479,.293]]]],c:[[[[.425,.473],[.401,.498],[.371,.49],[.357,.47],[.325,.359],[.296,.33],[.27,.319],[.228,.319],[.186,.332],[.092,.404],[.043,.476],[0,.634],[.006,.692],[.054,.817],[.093,.86],[.214,.948],[.269,.972],[.356,.994],[.549,.98],[.698,.91]]],[[[.105,.4],[.072,.432],[.053,.468],[.037,.572],[0,.702],[.001,.792],[.037,.872],[.084,.905],[.293,.992],[.353,.996],[.565,.981]],[[.241,.353],[.066,.542]],[[.105,.4],[.21,.341],[.329,.319],[.387,.32],[.425,.339],[.457,.37],[.521,.507]]]],d:[[[[.414,-.02],[.414,.039],[.447,.154],[.477,.332],[.473,.467],[.313,.906],[.281,.956],[.233,.987],[.176,.989],[.095,.955],[.043,.902],[.011,.835],[0,.761],[.003,.566],[.03,.516],[.089,.47]],[[.099,.47],[.23,.513],[.352,.58],[.448,.655],[.534,.684]],[[.47,.5],[.532,.583],[.563,.758],[.638,.939]]],[[[.403,-.02],[.438,.127],[.442,.61],[.503,.727],[.533,.81],[.569,.857]],[[.421,.502],[.336,.473],[.278,.463],[.22,.472],[.171,.503],[.05,.657],[.013,.72],[0,.807],[.025,.891],[.062,.936],[.135,.986],[.192,.997],[.247,.987],[.278,.96],[.3,.922],[.367,.723],[.427,.659]],[[.358,.784],[.415,.799],[.504,.794]]]],e:[[[[.386,.379],[.33,.33],[.274,.313],[.201,.32],[.121,.358],[.059,.423],[.018,.503],[0,.575],[.006,.661],[.021,.683],[.09,.734],[.167,.86],[.303,.952],[.446,.994],[.655,.97]],[[.447,.549],[.427,.603],[.383,.638],[.107,.709]],[[.377,.399],[.391,.475],[.437,.539]],[[.397,.389],[.459,.454],[.466,.493],[.457,.539]]],[[[.254,.379],[.207,.436],[.087,.494],[.037,.546],[0,.675],[.003,.734],[.02,.774],[.087,.831],[.24,.895],[.353,.988],[.409,.992],[.605,.968]],[[.09,.465],[.135,.404],[.168,.379],[.344,.356],[.455,.321],[.482,.326],[.517,.35],[.567,.44]],[[.569,.465],[.592,.582],[.576,.639],[.548,.692],[.495,.744],[.345,.814],[.265,.882]],[[.388,.367],[.556,.452]]]],f:[[[[.425,-.02],[.249,.019],[.106,.1],[.05,.167],[.001,.324],[0,.397],[.08,.795],[.104,.849],[.203,1]],[[.014,.328],[.293,.339]],[[.135,.35],[.093,.435],[.032,.507]]],[[[.735,.041],[.529,-.011],[.457,.003],[.392,.039],[.318,.132],[.265,.321],[.201,.422],[.178,.494]],[[0,.473],[.018,.432],[.051,.412],[.17,.431]],[[.01,.483],[.128,.513],[.22,.516],[.278,.505],[.386,.453],[.506,.429],[.581,.424],[.687,.441]],[[.268,.357],[.338,.452]],[[.261,.536],[.292,.714],[.328,.813],[.407,.94],[.474,1]]]],g:[[[[.219,.4],[.332,.327],[.387,.316],[.429,.325],[.466,.346],[.519,.415],[.594,.704],[.562,.94],[.57,.999],[.615,1.139],[.601,1.302],[.578,1.356],[.531,1.412],[.494,1.433],[.422,1.447],[.275,1.423],[.071,1.329],[0,1.318]],[[.219,.4],[.141,.675],[.14,.765],[.155,.82],[.208,.869],[.262,.89],[.548,.897]]],[[[.539,.595],[.448,.517],[.337,.378],[.244,.333],[.173,.314],[.104,.332],[.049,.378],[0,.548],[0,.607],[.018,.694],[.059,.754],[.115,.8],[.171,.816],[.305,.833],[.511,.797]],[[.55,.605],[.524,.784],[.592,1.202],[.591,1.261],[.571,1.315],[.472,1.405],[.344,1.443],[.287,1.433],[.159,1.389],[.104,1.342]]]],h:[[[[.032,-.02],[.018,.359],[.051,.518],[0,1]],[[.073,.457],[.261,.328],[.303,.322],[.329,.33],[.368,.371]],[[.195,.39],[.298,.402],[.367,.381]],[[.377,.381],[.419,.838]]],[[[.007,-.02],[.032,.281],[.062,.397],[.049,.514],[.051,.589],[.071,.643],[.119,.701]],[[.026,.336],[0,.405],[.008,.444],[.031,.486]],[[.315,.354],[.256,.443],[.195,.615],[.12,.746],[.099,.912],[.12,1]],[[.265,.486],[.462,.476]],[[.408,.383],[.446,.407],[.47,.44],[.526,.625],[.54,.699],[.544,.878]]]],i:[[[[.081,.314],[.106,.6],[.091,.765],[.1,.916],[.112,.974],[.161,1.076],[.155,1.097],[.138,1.109],[.089,1.092]],[[0,-.013],[.08,.067]]],[[[.065,.41],[.068,.88],[.077,.923],[.108,.973]],[[0,.056],[.068,.136]]]],j:[[[[.119,.324],[.199,.404]],[[.17,.613],[.202,1.323],[.177,1.407],[.122,1.452]],[[0,1.358],[.079,1.438]]],[[[.353,.511],[.36,1.219]],[[0,1.332],[.06,1.416],[.125,1.443],[.208,1.418],[.27,1.354]],[[.255,1.185],[.325,1.265]],[[.28,.291],[.349,.371]]]],k:[[[[0,-.02],[.049,.052],[.097,.272],[.106,.571],[.132,.684],[.108,.799],[.107,.887],[.132,.933],[.231,1]],[[.134,.723],[.236,.658],[.564,.319]],[[.134,.723],[.265,.76],[.346,.799],[.549,.931],[.604,1]]],[[[.002,-.02],[.027,.31],[0,.639],[.045,.794],[.008,1]],[[.047,.723],[.188,.637],[.378,.384],[.424,.346],[.477,.319]],[[.047,.723],[.229,.793],[.396,.943],[.517,1]]]],l:[[[[.01,-.02],[.019,.537],[0,.898],[.02,1]]],[[[.003,-.02],[0,.877],[.021,.975],[.038,.991],[.08,1]]]],m:[[[[0,.309],[.038,.327],[.06,.361],[.074,.419],[.101,.673],[.119,.713],[.176,.783]],[[.385,.309],[.333,.362],[.312,.4],[.254,.663],[.18,.807],[.169,.941]],[[.395,.309],[.482,.368],[.535,.458],[.562,.623],[.612,.746],[.595,.911]],[[.874,.417],[.808,.519],[.624,.704]],[[.875,.407],[.916,.388],[.956,.383],[1.005,.409],[1.028,.444],[1.105,1]]],[[[0,.309],[.012,.583],[.057,.742],[.047,.894],[.058,1]],[[.317,.328],[.274,.44],[.2,.514],[.139,.617],[.067,.674]],[[.307,.318],[.251,.344],[.22,.378],[.199,.434],[.202,.481]],[[.326,.318],[.373,.316],[.412,.327],[.434,.345],[.456,.382],[.489,.546],[.524,.645],[.514,.779],[.529,.885]],[[.874,.328],[.779,.367],[.762,.388],[.729,.47],[.686,.531],[.538,.635]],[[.768,.443],[.932,.453]],[[.959,.356],[.945,.519],[.97,.808]]]],n:[[[[0,.312],[.052,.341],[.075,.374],[.096,.568],[.147,.689],[.115,.976]],[[.517,.324],[.437,.45],[.182,.662]],[[.519,.312],[.442,.323],[.378,.372]],[[.479,.433],[.614,.505]],[[.529,.324],[.601,.377],[.624,.411],[.639,.558],[.728,1]]],[[[.07,.309],[.062,.522],[.073,.672],[0,.921]],[[.499,.378],[.447,.361],[.364,.384],[.198,.555],[.094,.615]],[[.315,.447],[.407,.444],[.498,.388]],[[.508,.388],[.564,.56],[.594,.879],[.586,1]]]],o:[[[[.079,.331],[.045,.38],[.026,.436],[.004,.539],[0,.629],[.023,.731],[.103,.893],[.177,.966],[.217,.985],[.26,.99],[.39,.955],[.441,.924],[.498,.875],[.554,.788],[.575,.67],[.554,.568],[.501,.497],[.292,.35],[.209,.317],[.135,.32],[.081,.342],[.044,.385],[.025,.442]]],[[[.251,.321],[.143,.401],[.013,.585],[0,.628],[0,.687],[.034,.802],[.064,.854],[.106,.896],[.209,.958],[.278,.988],[.337,.994],[.396,.986],[.468,.964],[.535,.931],[.567,.901],[.598,.85],[.63,.75],[.626,.646],[.584,.568],[.445,.388],[.401,.348],[.362,.328],[.319,.318],[.26,.326],[.206,.35],[.144,.393]]]],p:[[[[.188,.355],[.089,.422],[.059,.454],[.014,.547],[0,.604],[.063,1.185],[.103,1.36],[.152,1.452]],[[.352,.396],[.422,.51],[.453,.624],[.436,.788],[.397,.9],[.347,.953],[.268,.99],[.179,.999],[.06,.985]],[[.188,.355],[.244,.33],[.284,.324],[.308,.334],[.351,.375]],[[.188,.355],[.247,.379],[.341,.385]]],[[[.013,.878],[.1,.895],[.234,.88],[.34,.825],[.409,.748],[.445,.634],[.44,.501],[.401,.439],[.295,.356],[.198,.318],[.144,.323],[.112,.35],[.067,.411],[.03,.49],[0,.926],[.052,1.452]]]],q:[[[[.172,.309],[.131,.327],[.101,.356],[.049,.43],[.027,.485],[0,.694],[.027,.827],[.049,.879],[.098,.899],[.17,.885],[.477,.721]],[[.106,.381],[.26,.381]],[[.193,.309],[.353,.422],[.464,.546],[.493,.596],[.498,.654],[.473,1.321],[.505,1.452]]],[[[.447,.723],[.308,.777],[.138,.921],[.083,.934],[.033,.917],[.009,.853],[0,.69],[.067,.429],[.111,.354],[.147,.332],[.204,.316],[.307,.32],[.388,.355],[.417,.386],[.437,.426],[.468,.572],[.465,.736],[.495,.989],[.487,1.333],[.502,1.452]]]],r:[[[[.022,.351],[0,.532],[.022,.881],[.035,.953],[.071,1]],[[.034,.34],[.168,.314],[.274,.331],[.341,.364],[.439,.456],[.479,.479]],[[.039,.883],[.093,.908],[.111,.926],[.113,.961],[.092,1]]],[[[.017,.309],[0,.49],[.041,.665],[.02,1]],[[.247,.344],[.162,.406],[.032,.555]],[[.483,.426],[.424,.435],[.336,.426],[.295,.431],[.191,.513],[.062,.59]],[[.259,.344],[.395,.349],[.436,.362],[.589,.508]]]],s:[[[[.044,.428],[.047,.458],[.088,.55],[.113,.636],[.135,.672],[.21,.716],[.414,.753],[.44,.782],[.446,.821],[.429,.858],[.4,.891],[.294,.944],[.104,.992],[0,.99]],[[.139,.388],[.124,.467],[.096,.526]],[[.141,.368],[.222,.331],[.34,.316],[.424,.343],[.483,.407]]],[[[.327,.462],[.311,.389],[.292,.351],[.259,.325],[.218,.316],[.16,.325],[.106,.347],[.05,.397],[.017,.445],[0,.516],[.02,.584],[.062,.623],[.245,.728],[.274,.76],[.294,.813],[.284,.868],[.245,.929],[.065,1]]]],t:[[[[.459,-.02],[.453,.677],[.468,.904],[.508,1]],[[0,.388],[.085,.359],[.128,.354],[.261,.373],[.531,.37],[.676,.404],[.719,.406],[1.06,.293]],[[.584,.361],[.672,.3],[.713,.285],[.803,.287],[.87,.32]]],[[[.117,-.02],[.146,.001],[.151,.039],[.092,.441],[.102,.772],[.143,.931],[.183,.988]],[[0,.312],[.292,.311],[.396,.286]],[[.142,.897],[.268,.94]]]],u:[[[[0,.309],[.091,.856],[.118,.907],[.157,.952],[.194,.975],[.25,.993],[.309,.993],[.364,.977],[.42,.93],[.455,.883],[.471,.827],[.54,.397]]],[[[.058,.309],[.014,.367],[0,.439],[.064,.824],[.103,.886],[.165,.95],[.233,.978],[.321,.996],[.395,.99],[.436,.976],[.497,.933],[.546,.877],[.774,.541],[.819,.321]]]],v:[[[[.725,.309],[.62,.417],[.45,.906],[.416,.953],[.357,1]],[[0,.404],[.027,.422],[.05,.453],[.097,.597],[.234,.888],[.269,.936],[.335,1]]],[[[0,.386],[.064,.421],[.09,.454],[.175,.693],[.297,.932],[.343,.965],[.441,.988],[.491,.966],[.539,.911],[.677,.595],[.79,.42],[.835,.309]]]],w:[[[[0,.335],[.053,.73],[.08,.817],[.122,.896],[.146,1]],[[.353,.515],[.305,.552],[.28,.588],[.201,.816],[.135,.875]],[[.35,.39],[.363,.493],[.453,.645],[.494,.683],[.533,.689],[.569,.671],[.595,.637],[.648,.513],[.695,.438],[.71,.367]],[[.791,.312],[.735,.326],[.669,.387],[.646,.424],[.643,.484]]],[[[.61,.309],[.586,.502],[.649,.653],[.686,.846],[.708,.882],[.73,.898],[.801,.903],[.867,.871],[1.034,.638],[1.127,.539]],[[0,.527],[.121,.9],[.147,.952],[.184,1]],[[.568,.551],[.457,.672],[.332,.91],[.288,.948],[.196,1]]]],x:[[[[.853,.309],[.77,.397],[.582,.553],[.388,.672]],[[.336,.754],[0,1]],[[.321,.454],[.392,.919],[.415,.956],[.45,.982],[.537,1]]],[[[0,.353],[.044,.355],[.091,.385],[.269,.632]],[[.602,.309],[.456,.482],[.312,.615],[.252,.734],[.15,.865],[.081,1]],[[.278,.722],[.42,.861],[.46,.875],[.521,.874]]]],y:[[[[.833,.361],[.468,.882],[.354,1.001],[.277,1.178],[.191,1.261],[.072,1.398],[0,1.452]],[[.275,.309],[.218,.395],[.204,.469],[.204,.529],[.268,.871],[.293,.924],[.343,.98]],[[.295,.309],[.368,.38],[.388,.466]],[[.326,1.022],[.236,1.121],[.224,1.161],[.223,1.221]]],[[[0,.343],[.021,.398],[.101,.504],[.218,.731],[.286,.827],[.324,.985],[.319,1.043],[.295,1.114],[.199,1.223],[.131,1.387],[.071,1.452]],[[.59,.309],[.493,.481],[.412,.709],[.375,.755],[.304,.812]]]],z:[[[[0,.354],[.062,.346],[.18,.314],[.222,.32],[.261,.345]],[[.27,.354],[.309,.413],[.301,.483],[.165,.716],[.108,.855],[.045,.958]],[[.099,.345],[.18,.381],[.22,.375],[.261,.354]],[[.045,.967],[.099,.992],[.141,.991],[.256,.922],[.478,.858]]],[[[.057,.313],[.095,.332],[.209,.427],[.246,.447],[.331,.439],[.464,.38],[.502,.39],[.524,.417],[.516,.453],[.463,.522],[.414,.615],[.247,.845],[.233,.944],[.251,.976],[.288,1]],[[0,.378],[.063,.41],[.15,.401]],[[.311,1],[.495,.996],[.888,.919]]]],0:[[[[.189,.053],[.095,.1],[.047,.155],[.002,.314],[0,.417],[.07,.648],[.17,.834],[.235,.916],[.292,.965],[.331,.982],[.387,.974],[.439,.946],[.472,.916],[.525,.809],[.591,.531],[.588,.444],[.55,.38],[.415,.218],[.284,.094],[.23,.07],[.172,.066],[.116,.086],[.057,.131]]],[[[.178,.073],[.032,.244],[0,.31],[.001,.399],[.059,.71],[.094,.791],[.233,.948],[.312,.987],[.356,.99],[.398,.98],[.434,.956],[.464,.907],[.511,.764],[.527,.676],[.545,.511],[.543,.376],[.532,.286],[.5,.171],[.476,.134],[.429,.102],[.328,.072],[.254,.062],[.211,.069],[.172,.089],[.069,.198]]]],1:[[[[0,.318],[.074,.327],[.133,.318]],[[.181,.053],[.153,.277],[.182,.44],[.19,.924]],[[.069,1],[.238,.936],[.54,.915]]],[[[.295,.223],[0,.34]],[[.337,.053],[.305,.215],[.302,.44],[.347,.98]],[[.155,.98],[.291,.997],[.642,.972],[.794,.98]]]],2:[[[[0,.076],[.164,.058],[.221,.071],[.272,.1],[.347,.191],[.417,.389],[.415,.477],[.391,.563],[.338,.654],[.208,.819],[.151,.989]],[[.163,1],[.417,.947],[.573,.884],[.647,.833]]],[[[0,.164],[.237,.069],[.311,.058],[.369,.061],[.421,.087],[.452,.117],[.512,.269],[.513,.418],[.464,.559],[.374,.679],[.23,.809],[.158,.924]],[[.158,.936],[.236,.98],[.357,.996],[.494,.978],[.609,.936]]]],3:[[[[0,.124],[.171,.064],[.23,.056],[.364,.071],[.449,.127],[.483,.191],[.486,.28],[.473,.338],[.432,.435],[.408,.537]],[[.411,.557],[.489,.602],[.533,.661],[.547,.734],[.531,.822],[.46,.938],[.417,.977],[.345,.995],[.254,.989]],[[.209,.557],[.321,.562],[.4,.547]]],[[[0,.121],[.085,.135],[.219,.073],[.306,.057],[.408,.074],[.469,.115],[.555,.198],[.583,.251],[.599,.307],[.593,.396],[.533,.566]],[[.109,.555],[.273,.542],[.481,.573],[.632,.636],[.665,.664],[.688,.701],[.709,.787],[.704,.86],[.674,.906],[.602,.959],[.489,.994],[.37,.997],[.307,.969],[.281,.92]]]],4:[[[[.053,.053],[0,.285],[.018,.372],[.066,.445],[.145,.483],[.216,.496],[.47,.411]],[[.483,.231],[.532,1]]],[[[.038,.053],[0,.213],[.037,.464],[.058,.501],[.092,.529],[.191,.558]],[[.644,.078],[.668,.467],[.638,.811],[.66,.927],[.71,1]],[[.632,.305],[.481,.371],[.331,.516],[.203,.558]]]],5:[[[[.141,.131],[.144,.436]],[[.141,.12],[.208,.085],[.251,.074],[.634,.053]],[[.144,.447],[.353,.478],[.502,.546],[.544,.588],[.564,.626],[.573,.684],[.568,.742],[.55,.782],[.522,.816],[.404,.909],[.353,.939],[.135,.994],[0,.989]]],[[[.027,.168],[.062,.405],[.083,.454],[.119,.471],[.37,.509],[.424,.529],[.483,.592],[.502,.691],[.473,.79],[.438,.855],[.328,.956],[.28,.988],[.223,.996],[.153,.981],[0,.862]],[[.026,.158],[.099,.105],[.17,.086],[.41,.056],[.575,.074]]]],6:[[[[.416,.053],[.358,.121],[.193,.252],[.069,.404],[.041,.472],[0,.694],[.009,.752],[.045,.851],[.117,.947],[.16,.985],[.215,.998],[.303,.991],[.353,.961],[.418,.9],[.437,.847],[.423,.76],[.394,.709],[.318,.637],[.235,.61],[.025,.628]]],[[[.624,.076],[.535,.058],[.447,.072],[.163,.273],[.126,.319],[.104,.39],[.1,.433],[.115,.491]],[[.22,.254],[.232,.311],[.213,.379],[.002,.687],[0,.788],[.023,.887],[.105,.971],[.145,.989],[.203,.997],[.456,.976],[.536,.937],[.594,.892],[.615,.841],[.613,.752],[.586,.685],[.539,.628],[.406,.562],[.128,.503]]]],7:[[[[0,.053],[.031,.212]],[[.044,.223],[.177,.262],[.237,.269],[.48,.223]],[[.495,.244],[.506,.574]],[[.316,.585],[.499,.595],[.735,.659]],[[.437,.606],[.431,.865],[.407,1]]],[[[0,.175],[.202,.237],[.52,.226]],[[.534,.053],[.544,.143],[.524,.279],[.525,.572]],[[.33,.613],[.767,.562]],[[.475,.623],[.496,1]]]],8:[[[[0,.112],[.047,.223],[.08,.272],[.323,.521],[.471,.619],[.569,.733],[.594,.784],[.59,.841],[.553,.904],[.505,.938],[.381,.991],[.292,.998],[.234,.991],[.197,.969],[.119,.898]],[[.001,.101],[.068,.067],[.11,.057],[.275,.068],[.387,.11],[.522,.204],[.556,.253],[.571,.294],[.578,.368],[.572,.411],[.54,.457],[.428,.558]],[[.354,.558],[.191,.755],[.12,.888]]],[[[.212,.571],[.185,.688],[.125,.841],[.117,.899],[.129,.967],[.149,.984],[.188,.994],[.276,.98],[.366,.931],[.451,.829],[.469,.773],[.471,.73],[.45,.677],[.409,.635],[.305,.577],[.205,.55],[.166,.53],[.102,.469],[.051,.395],[.011,.299],[0,.197],[.033,.101],[.091,.061],[.164,.057],[.264,.083],[.333,.139],[.376,.197],[.392,.269],[.385,.358],[.306,.552]]]],9:[[[[0,.293],[.008,.205],[.051,.13],[.155,.073],[.225,.061],[.325,.089],[.493,.187],[.535,.245],[.556,.347],[.545,.48],[.495,.605],[.458,.78],[.403,.886],[.348,.934],[.245,.991],[.067,.982]],[[.002,.314],[.024,.415],[.051,.45],[.099,.485],[.267,.556],[.478,.585]],[[.011,.303],[.095,.376],[.145,.491]]],[[[.365,.62],[.158,.584],[.096,.543],[.061,.497],[.007,.31],[0,.236],[.021,.136],[.085,.078],[.126,.063],[.184,.061],[.297,.102],[.362,.137],[.434,.23],[.456,.362],[.436,.541],[.377,.66],[.349,.777],[.325,.831],[.276,.907],[.234,.948],[.181,.975],[.094,.999]]]],".":[[[[0,.912],[.07,.992]]]],",":[[[[.17,1.059],[.128,1.172],[.047,1.281],[0,1.41]]]],":":[[[[.053,.37],[.123,.45]],[[0,.96],[.07,1.04]]]],";":[[[[.171,.303],[.139,.505]],[[.129,.846],[.064,.926],[.056,.969],[.064,1.055],[.047,1.085],[.026,1.091],[.002,1.071],[0,1.047],[.043,.973]]]],"-":[[[[0,.59],[.13,.635],[.19,.643],[.481,.643],[.617,.622]]]],"\u2013":[[[[0,.686],[.228,.684],[.469,.654],[.56,.657],[.692,.685],[.766,.676]]]],"\xB7":[[[[0,.444],[.07,.524]]]],"/":[[[[.479,-.346],[.124,.597],[0,.984]]]],"(":[[[[.282,.09],[.172,.131],[.047,.28],[.011,.377],[0,.557],[.067,.818],[.228,1.072],[.271,1.109],[.312,1.116],[.351,1.105],[.399,1.069]],[[.258,.136],[.328,.216]],[[.286,1.011],[.356,1.091]]]],")":[[[[0,-.026],[.222,.3],[.255,.398],[.172,.764],[.105,.915],[.096,.973]]]],"[":[[[[.279,.048],[.177,.02],[.119,.017],[.065,.036],[.033,.079],[.032,.136],[.081,.448],[.056,.579],[.054,.912],[.016,1.055],[.013,1.176]],[[0,.402],[.07,.482]],[[.023,1.186],[.204,1.199],[.438,1.133]],[[.015,1.061],[.085,1.141]],[[.055,.984],[.086,1.056],[.108,1.197]]]],"]":[[[[0,-.016],[.213,.014],[.298,.048]],[[.298,.069],[.288,.671],[.306,1.107],[.266,1.282]],[[.156,1.269],[.226,1.349]],[[.273,1.327],[.343,1.407]]]],"'":[[[[.043,-.112],[0,.175],[.022,.325]]]],'"':[[[[.043,.037],[0,.293]],[[.266,.112],[.259,.264],[.273,.366],[.26,.404],[.223,.452]],[[.176,.328],[.246,.408]]]],"!":[[[[.069,0],[0,.542],[.015,.644],[.069,.714]],[[.066,.899],[.136,.979]]]],"?":[[[[0,.127],[.106,.042],[.22,.007],[.28,.003],[.339,.012],[.378,.03],[.402,.061],[.399,.116],[.371,.184],[.167,.409],[.1,.509]],[[.06,.951],[.13,1.031]]]],"&":[[[[.226,.383],[.111,.265],[.09,.226],[.076,.169],[.078,.127],[.1,.073],[.141,.034],[.193,.011],[.248,.019],[.313,.051],[.342,.099],[.356,.155],[.35,.213],[.328,.284],[.236,.416],[.226,.564]],[[.226,.564],[.069,.648],[.028,.709],[.008,.765],[0,.854],[.02,.924],[.059,.966],[.141,1]],[[.226,.564],[.346,.632],[.45,.745]],[[.865,.457],[.471,.745]],[[.45,.851],[.336,.949],[.162,1]],[[.516,.87],[.586,.95]],[[.425,.758],[.495,.838]]]],"@":[[[[.588,0],[.46,.034],[.326,.152],[.286,.213],[.162,.486],[.037,.608],[.007,.706],[0,.84],[.03,.921],[.093,.98],[.135,.993],[.194,.996],[.268,.99],[.325,.973],[.486,.894],[.54,.843],[.573,.795],[.59,.74],[.59,.655],[.651,.544],[.692,.309],[.689,.159],[.677,.101],[.651,.05],[.596,0]],[[.161,.516],[.198,.599],[.23,.625],[.258,.63],[.3,.621],[.389,.564],[.459,.532]],[[.25,.339],[.353,.321],[.396,.328],[.432,.348],[.46,.397],[.491,.558],[.516,.592],[.564,.629]]]],"+":[[[[.393,-.026],[.373,.35],[.381,.727],[.355,1.026],[.362,1.07],[.393,1.154]],[[0,.59],[.653,.561],[.755,.58]]]],"\xD7":[[[[.149,.176],[.334,.453],[.447,.551],[.554,.679],[.695,.93],[.755,.995]],[[.883,.325],[.759,.371],[.658,.5],[.53,.605],[.161,.963],[.072,1.018],[0,1.037]],[[.351,.399],[.421,.479]],[[.742,.407],[.812,.487]]]],"#":[[[[.529,0],[.28,.451],[.239,.58]],[[.565,.297],[.498,.452],[.464,.601]],[[0,.717],[.413,.775]],[[.036,.536],[.242,.588],[.407,.605],[.725,.587]],[[.21,.587],[.19,.689],[.145,.781],[.12,.928],[.13,1]],[[.435,.616],[.432,.724],[.415,.831],[.42,.891]],[[.442,.754],[.566,.749],[.717,.717]]]],"%":[[[[.04,.342],[.111,.362],[.195,.344],[.224,.302],[.217,.247],[.189,.219],[.148,.209],[.107,.217],[.085,.233],[0,.387],[.005,.474]],[[.759,0],[.462,.342],[.005,1]],[[.641,.74],[.711,.82]]]],_:[[[[0,1.441],[.394,1.438],[.828,1.366],[.994,1.354],[1.096,1.325]]]],"=":[[[[0,.814],[.085,.842],[.282,.854],[.916,.778],[.96,.781],[1.032,.803]],[[.074,.41],[.143,.378],[.201,.367],[.925,.356]]]],"*":[[[[.234,-.08],[.266,-.046],[.285,-.009],[.291,.05],[.285,.109],[.245,.206],[.208,.351],[.074,.495]],[[.096,.069],[.257,.2],[.371,.213],[.497,.255],[.617,.261]],[[.396,.079],[.466,.159]],[[0,.293],[.106,.29],[.172,.323],[.267,.443],[.308,.559]]]],"<":[[[[0,.59],[.043,.651],[.091,.682],[.459,.81],[.688,.92],[.904,.984]],[[.585,.303],[.48,.303],[.38,.335],[.09,.499],[0,.58]]]],">":[[[[.872,.622],[.813,.689],[.735,.735],[0,1.016]],[[.149,.314],[.235,.34],[.423,.438],[.788,.541],[.905,.606],[1.037,.623],[1.149,.697]]]],"\u2026":[[[[0,.97],[.07,1.05]],[[.496,1.141],[.566,1.221]],[[.805,1.173],[.875,1.253]]]],"\u2192":[[[[.628,.229],[.823,.351],[.915,.473]],[[0,.601],[.06,.645],[.116,.652],[.233,.625],[.804,.547],[.956,.489],[1.152,.484],[1.223,.463]],[[1.032,.505],[1.028,.61],[1,.677],[.913,.758],[.819,.803]]]],"\u2190":[[[[0,.729],[.163,.75],[.258,.82],[.298,.834],[.448,.847],[.553,.835]],[[.489,.346],[.404,.452],[.341,.57],[.236,.652],[.192,.729]],[[.34,.59],[.405,.627],[.448,.635],[.735,.614],[.947,.622]]]],"\u2191":[[[[.287,-.09],[.247,.038],[.158,.158],[.087,.209],[0,.229]],[[.149,.197],[.174,.251],[.181,.293],[.162,.683],[.206,.964],[.202,1.037]],[[.32,.126],[.39,.206]]]],"\u2193":[[[[.372,-.08],[.368,-.005],[.303,.228],[.245,.741],[.202,.835]],[[0,.644],[.064,.762],[.196,.855],[.277,.963]],[[.596,.707],[.443,.912],[.404,.931],[.287,.963]]]],"\u2039":[[[[.267,.378],[.051,.542],[.011,.62],[0,.689],[.017,.727],[.049,.757],[.227,.836],[.363,.931]]]],"\u203A":[[[[0,.399],[.075,.41],[.131,.432],[.287,.527],[.351,.59]],[[.362,.601],[.326,.687],[.3,.724],[.117,.867]]]],"\u2197":[[[[.84,.176],[.818,.247],[.788,.298],[.414,.751],[.108,1.063],[.057,1.09],[0,1.09]],[[.436,.346],[.532,.301],[.62,.28],[.679,.28],[.766,.303]],[[.777,.335],[.822,.431],[.808,.601]]]],"\u2198":[[[[0,.282],[.154,.525],[.317,.682],[.457,.771],[.649,.814]],[[.521,.399],[.624,.634],[.681,.963]],[[.277,1.027],[.359,1.063],[.496,1.066],[.585,1.046],[.659,.995]],[[.72,.965],[.79,1.045]]]]},symbols:{"free-line":[[[3.062,.229],[2.622,.846]],[[3.813,.221],[3.314,.923]],[[5.736,.045],[5.539,.436]],[[5.713,.108],[5.739,.105]],[[5.729,.077],[5.786,.982]],[[5.739,.045],[6.005,.428]],[[.003,.46],[.243,.437],[.633,.461],[1.577,.457],[1.896,.42]],[[.091,.611],[.422,.619],[.65,.591],[1.05,.61],[1.219,.59],[1.93,.582]],[[3.168,.276],[2.752,.842]],[[3.383,.304],[2.902,.878]],[[3.612,.262],[3.095,.88]],[[3.955,.272],[3.498,.927]],[[4.111,.296],[3.889,.618],[3.709,.931]],[[4.312,.25],[3.908,.921]],[[4.456,.278],[4.328,.445],[4.062,.929]]],"cross-1":[[[.968,.02],[.218,.834],[.032,.97]],[[.045,.094],[.092,.129],[.14,.204],[.211,.274],[.418,.431],[.616,.643],[.811,.783],[.924,.923]]],"cross-2":[[[.813,.014],[.366,.517],[.031,.969]],[[.041,.159],[.123,.217],[.222,.367],[.605,.738],[.656,.812],[.702,.934]],[[.301,.453],[.32,.475],[.339,.484]]],"cross-3":[[[.013,.108],[.119,.183],[.24,.328],[.692,.676],[.816,.82],[.887,.874]],[[.955,.018],[.469,.482],[.09,.911],[.013,.975]]],"mouse-draw":[[[.141,.06],[.099,.083],[.083,.117],[.093,.382]],[[.19,.083],[.182,.223],[.171,.25],[.141,.29]],[[.147,.06],[.185,.063],[.24,.043],[.253,.051],[.264,.074],[.27,.224],[.258,.262],[.216,.353]],[[.19,.241],[.251,.264]],[[.328,.109],[.375,.117],[.4,.143],[.423,.362]],[[.093,.293],[.044,.343],[.03,.388],[.043,.527],[.048,.857],[.061,.903],[.087,.931]],[[.029,.402],[.079,.398],[.147,.404],[.217,.375],[.303,.384],[.423,.365]],[[.412,.672],[.347,.842],[.26,.939],[.217,.963],[.18,.971],[.09,.931]],[[.098,.29],[.148,.304],[.213,.339]],[[.414,.376],[.425,.528],[.414,.71]]],"mouse-pan":[[[.582,.076],[.536,.061],[.489,.072],[.454,.104],[.437,.15],[.403,.388],[.43,.78]],[[.585,.076],[.61,.151],[.618,.391]],[[.614,.109],[.655,.081],[.693,.077],[.737,.097],[.768,.134],[.832,.346],[.87,.584],[.849,.713],[.788,.862],[.762,.89],[.644,.967]],[[.065,.395],[.24,.388],[.299,.372]],[[.161,.286],[.106,.31],[.065,.391]],[[.404,.398],[.576,.409],[.838,.372]],[[.427,.73],[.46,.815],[.483,.847],[.574,.927],[.644,.967]],[[.947,.365],[1.026,.37],[1.184,.339]],[[1.111,.283],[1.159,.298],[1.193,.332]],[[1.187,.342],[1.167,.392],[1.121,.451]]],"mouse-zoom":[[[.31,.547],[.318,.377],[.3,.278],[.269,.216],[.248,.196],[.222,.187],[.167,.197],[.105,.186],[.05,.205],[.024,.243],[.016,.302],[.028,.583],[.052,.741],[.073,.774],[.114,.817],[.139,.829],[.166,.826],[.209,.802],[.239,.777],[.254,.742],[.299,.567]],[[.109,.08],[.134,.05],[.156,.038],[.177,.047],[.195,.08]],[[.157,.214],[.151,.407]],[[.023,.417],[.319,.409]],[[.093,.916],[.114,.951],[.146,.967],[.171,.957],[.213,.912]]],erase:[[[.948,.075],[.748,.378],[.628,.632],[.502,.814],[.458,.915]],[[1.255,.189],[.882,.896]],[[.953,.075],[1.255,.179]],[[.377,.594],[.353,.674],[.339,.699],[.314,.714],[.255,.731]],[[.632,.646],[1.019,.59]],[[.047,.957],[.132,.934],[.287,.965],[.483,.925],[.823,.909],[.873,.913],[.999,.941],[1.397,.899],[1.514,.92]]],"guide-loop":[[[.451,.365],[.801,.215],[1.222,.085],[1.478,.038],[1.748,.018],[2.088,.034],[2.313,.082],[2.494,.166],[2.513,.187],[2.542,.239],[2.561,.293],[2.549,.361],[2.489,.476],[2.316,.669],[2.07,.802],[1.78,.882],[1.275,.954],[.494,.978],[.316,.95],[.127,.887],[.039,.809],[.036,.776],[.061,.749]],[[.064,.749],[.087,.766]],[[.621,.397],[.444,.47],[.288,.561],[.064,.746]]],"free-icon":[[[.294,.046],[.275,.082],[.268,.13],[.256,.156],[.104,.278]],[[.297,.046],[.312,.166],[.343,.334],[.345,.434],[.358,.523],[.343,.662],[.353,.914],[.348,.984]],[[.013,.493],[.028,.508],[.052,.519],[.141,.519],[.2,.534]],[[.013,.491],[.076,.461],[.156,.448],[.264,.42]],[[.094,.577],[.162,.599],[.242,.607],[.284,.631]],[[.2,.534],[.094,.577]],[[.104,.281],[.173,.294],[.201,.31],[.197,.328],[.147,.367],[.146,.384],[.167,.394],[.264,.418]],[[.284,.631],[.284,.651],[.269,.673]],[[.348,.984],[.39,.989],[.453,.988]]],"cursor-pencil":[[[.725,.108],[.625,.173],[.164,.661],[.142,.704],[.084,.907]],[[.812,.193],[.492,.5],[.348,.654],[.229,.729],[.201,.737],[.141,.738]],[[.973,.19],[.94,.228],[.914,.281],[.889,.311],[.482,.688]],[[.725,.108],[.811,.18],[.926,.219]],[[.725,.097],[.774,.049],[.792,.044],[.82,.048],[.906,.1],[.973,.19]],[[.528,.656],[.361,.788],[.277,.816],[.175,.88],[.087,.907]],[[.252,.728],[.22,.774]],[[.202,.753],[.267,.807]]],"cursor-arrow":[[[.069,.134],[.061,.346],[.112,.797],[.124,.843],[.144,.857],[.169,.852],[.22,.784],[.27,.75]],[[.073,.13],[.166,.163],[.307,.29],[.347,.334],[.483,.519],[.499,.555],[.504,.592],[.496,.619],[.465,.669],[.458,.695],[.52,.862]],[[.27,.75],[.315,.774],[.338,.793],[.444,.933]],[[.52,.866],[.488,.907],[.444,.933]]],"cursor-point":[[[.034,.245],[.018,.317]],[[.03,.06],[.11,.06]],[[.572,.655],[.544,.602],[.452,.51],[.261,.276],[.222,.25],[.188,.253],[.177,.265],[.171,.292],[.176,.412],[.23,.811]],[[.194,.032],[.279,.032]],[[.331,.189],[.403,.189]],[[.572,.659],[.528,.727],[.519,.754],[.542,.838],[.54,.862],[.521,.88],[.459,.916]],[[.235,.815],[.381,.853],[.459,.916]],[[.251,.831],[.253,.922],[.279,.976]]],"cursor-rotate":[[[.329,.125],[.251,.147],[.199,.178],[.165,.214],[.073,.335],[.052,.391],[.028,.498],[.041,.53],[.075,.54]],[[.112,.044],[.193,.036],[.252,.05],[.304,.082],[.402,.173]],[[.402,.173],[.347,.287]],[[.354,.654],[.29,.783],[.286,.823],[.299,.871]],[[.557,.386],[.602,.422],[.634,.514],[.635,.634],[.612,.761],[.588,.788],[.537,.817],[.303,.871]],[[.303,.875],[.329,.93],[.368,.959],[.414,.956],[.428,.945],[.443,.919]]],"cursor-pan":[[[.431,.081],[.41,.126],[.404,.154],[.427,.28],[.447,.821],[.435,.9]],[[.435,.081],[.506,.127],[.549,.186]],[[.131,.443],[.08,.479],[.064,.5],[.069,.525],[.107,.557]],[[.154,.476],[.111,.552]],[[.135,.448],[.154,.471]],[[.159,.476],[.432,.483],[.725,.456],[.753,.448],[.797,.424]],[[.678,.319],[.756,.368],[.807,.433]],[[.807,.438],[.754,.538]],[[.607,.79],[.51,.898],[.474,.912],[.435,.905]]],"cursor-wait":[[[.111,.071],[.082,.168],[.077,.206],[.086,.244],[.127,.347],[.189,.412],[.365,.508],[.465,.646],[.474,.674],[.477,.713],[.438,.848]],[[.116,.066],[.31,.076]],[[.31,.076],[.345,.18],[.344,.26],[.191,.717],[.197,.817],[.229,.9]],[[.286,.744],[.338,.73]],[[.229,.9],[.585,.839]]],"project-symbol-1":[[[.196,.843],[.078,.669],[.03,.548],[.03,.399],[.05,.322],[.069,.276],[.183,.151],[.366,.048],[.404,.039],[.574,.028],[.623,.034],[.669,.05],[.696,.078],[.792,.206],[.863,.403],[.897,.661],[.856,.825],[.825,.863],[.771,.907],[.651,.955],[.603,.967],[.252,.97],[.225,.961],[.202,.946],[.185,.903]],[[.818,.232],[.96,.158],[1.095,.121],[1.154,.123],[1.32,.155],[1.352,.178],[1.386,.214],[1.468,.352],[1.482,.399],[1.515,.576],[1.498,.695],[1.447,.814],[1.409,.859],[1.314,.929],[1.275,.935],[1.055,.937],[1.017,.926],[.852,.854]],[[.811,.277],[.755,.319],[.692,.421],[.646,.555],[.649,.644]],[[.653,.648],[.683,.722],[.699,.747],[.822,.85]],[[.878,.513],[.653,.644]],[[.863,.412],[.676,.494]],[[.762,.779],[.874,.734]],[[.196,.843],[.185,.895]]],"project-symbol-2":[[[.045,.074],[.054,.224],[.041,.555],[.049,.736],[.042,.937]],[[.045,.074],[.082,.06],[.151,.053],[.267,.024],[.529,.036],[.709,.019],[.815,.044],[.895,.037]],[[.166,.171],[.265,.182],[.375,.175],[.805,.179]],[[.237,.237],[.22,.262],[.211,.288],[.192,.489],[.206,.813]],[[.807,.182],[.799,.605],[.81,.776],[.802,.806],[.768,.814],[.547,.824],[.427,.812],[.298,.826],[.208,.815]],[[.9,.037],[.918,.092],[.914,.281],[.933,.399],[.913,.597],[.919,.717],[.91,.937]],[[.092,.952],[.126,.974],[.153,.979],[.352,.951],[.472,.959],[.602,.944],[.723,.949],[.905,.939]]],"project-symbol-3":[[[.008,.015],[.156,.041],[.505,.076],[.642,.107],[.665,.12],[.674,.135],[.679,.233]],[[.065,.472],[.398,.367],[.679,.235]],[[.065,.472],[.051,.509],[.054,.536],[.068,.56],[.091,.576],[.384,.645],[.638,.691],[.667,.711],[.679,.748]],[[.493,.322],[.48,.32],[.463,.337]],[[.111,.979],[.361,.872],[.662,.79]],[[.679,.75],[.662,.79]]],"guide-arrow":[[[.766,.085],[.458,.276],[.219,.52],[.039,.822],[.019,.929],[.026,.955],[.043,.98]],[[.623,.022],[.807,.095]],[[.807,.099],[.762,.19],[.758,.249]]],"name-underline":[[[.14,.882],[3.439,.295],[6.654,.097],[6.714,.1],[7.337,.197]],[[6.64,.474],[7.337,.197]]],"free-sketch":[[[.185,.109],[.167,.125]],[[.17,.047],[.18,.066]],[[.228,.006],[.222,.027]],[[.226,.086],[.264,.262],[.281,.268],[.32,.241]],[[.226,.086],[.378,.172],[.38,.191],[.36,.229]],[[.322,.241],[.358,.281]],[[.36,.213],[.385,.258]],[[.007,.467],[.4,.547],[.442,.568]],[[.014,.679],[.027,.724],[.058,.742],[.26,.752],[.417,.784],[.435,.801],[.445,.849]],[[.015,.678],[.152,.645],[.242,.637],[.351,.619],[.45,.614]],[[.385,.259],[.359,.281]],[[.442,.569],[.45,.613]],[[.07,.993],[.41,.869],[.444,.85]]],"booklet-pdf":[[[-2.222,-1.183],[-1.871,-1.21],[-1.316,-1.303],[-.553,-1.352]],[[-1.405,-1.228],[-.709,-1.306],[-.372,-1.4],[-.273,-1.406],[-.19,-1.374]],[[-.644,-1.349],[-.607,-1.331]],[[-.533,-1.354],[-.233,-1.395]],[[-.483,-1.381],[-.479,-1.354]],[[-.445,-1.388],[-.433,-1.361]],[[-.395,-1.395],[-.395,-1.372]],[[-.273,-1.41],[-.266,-1.383]],[[-.206,-1.422],[-.226,-1.397]],[[-.205,-1.422],[-.088,-1.374]],[[-.174,-1.395],[-.198,-1.217],[-.173,-.928],[-.192,-.659],[-.095,1.581]],[[-.156,-1.393],[-.087,-1.355],[.236,-1.274],[.912,-.936]],[[-.032,-1.352],[-.029,-1.332]],[[-.027,-1.331],[.009,-1.332]],[[.043,-1.306],[.899,-.912]],[[.086,-1.316],[.072,-1.293]],[[-2.253,-1.121],[-2.231,-1.079]],[[-2.226,-1.06],[-2.237,-.972]],[[-2.237,-1.036],[-2.206,-1.038]],[[-2.229,-1.036],[-2.216,-.825],[-2.23,-.644],[-2.202,-.333]],[[-2.231,-1.112],[-2.222,-1.042]],[[-2.229,-.78],[-2.222,-.62]],[[-2.159,-1.174],[-2.199,-1.059],[-2.177,-.887]],[[-2.186,-.964],[-2.174,-.833],[-2.195,-.692]],[[-2.177,-.873],[-2.188,-.765]],[[-2.143,-1.148],[-2.057,-1.135]],[[-2.125,-1.18],[-2.122,-1.151]],[[-2.102,-1.144],[-1.867,-1.162]],[[-1.998,-1.146],[-1.366,-1.234]],[[-1.86,-1.162],[-1.831,-1.167]],[[-1.619,-1.2],[-1.488,-1.217]],[[-1.483,-1.217],[-1.457,-1.219]],[[-1.361,-1.234],[-1.339,-1.237]],[[.878,-.912],[.862,-.844],[.861,-.804],[.926,.463]],[[.912,-.936],[.896,-.823],[.924,-.681]],[[-2.22,-.602],[-2.194,-.403],[-2.199,-.232]],[[-2.192,-.272],[-2.167,.15]],[[-2.19,-.737],[-2.177,-.665]],[[-2.175,-.564],[-2.168,-.503]],[[-2.174,-.618],[-2.165,-.462]],[[-2.174,-.611],[-2.165,-.593]],[[-2.168,-.487],[-2.067,.673],[-2.007,1.847]],[[-2.163,-.447],[-2.161,-.39]],[[-2.156,-.37],[-2.145,-.297]],[[-2.145,-.284],[-2.149,-.263]],[[.921,-.701],[.944,-.277]],[[.941,-.329],[.973,.254]],[[-2.167,.134],[-2.127,.54]],[[-2.141,-.112],[-2.134,-.09]],[[.971,.22],[.951,.881],[1.002,1.309],[1.012,1.729],[1.046,2.078]],[[-2.149,.339],[-2.132,.41]],[[-2.149,.296],[-2.14,.326]],[[-2.131,.455],[-2.096,1.109]],[[-2.127,.556],[-2.118,.709]],[[.948,.558],[.912,.775],[.944,1.337],[.974,1.515],[.969,1.715]],[[.919,.445],[.95,.527]],[[-2.127,.816],[-2.105,1.053]],[[-2.105,1.062],[-2.071,1.645]],[[-2.096,1.136],[-2.089,1.516]],[[.921,.865],[.95,.868]],[[.93,.953],[.953,.951]],[[.955,.953],[.933,1.069]],[[.946,1.209],[.942,1.245]],[[-2.071,1.561],[-2.05,1.721],[-2.057,1.852]],[[-2.059,1.672],[-2.062,1.814]],[[-2.005,1.837],[-1.725,1.837],[-1.304,1.75],[-.806,1.705]],[[-.96,1.714],[-.937,1.71]],[[-.91,1.708],[-.883,1.707]],[[-.835,1.712],[-.732,1.683]],[[-.754,1.689],[-.37,1.653]],[[-.668,1.678],[-.648,1.687]],[[-.436,1.658],[-.248,1.622]],[[-.282,1.633],[-.09,1.602]],[[-.136,1.604],[-.163,1.62]],[[-.099,1.554],[-.088,1.601]],[[-.099,1.504],[-.095,1.539]],[[.016,1.628],[.086,1.645]],[[.052,1.637],[.223,1.73]],[[.129,1.674],[.377,1.798]],[[.948,1.31],[.955,1.333]],[[.957,1.416],[.955,1.462]],[[.962,1.679],[.987,1.767],[1.005,2.073]],[[.978,1.592],[.966,1.61]],[[-2.062,1.83],[-2.059,1.852]],[[-1.797,1.825],[-1.691,1.829]],[[-1.682,1.829],[-1.515,1.794]],[[.354,1.791],[.522,1.855],[.863,2.044]],[[.443,1.832],[.474,1.841]],[[.549,1.87],[.564,1.884]],[[.641,1.924],[.652,1.942]],[[.783,1.987],[.993,2.139]],[[.996,1.922],[.998,1.951]],[[1.007,2.074],[1.045,2.08]],[[1.05,1.952],[1.043,1.979]]],birds:[[[.048,.252],[.31,.324],[.42,.39],[.448,.4],[.475,.4],[.517,.377],[.545,.349],[.682,.115],[.713,.078],[.784,.042],[.96,0]],[[2.432,.05],[2.07,.143],[2.023,.16],[1.965,.2],[1.929,.235],[1.881,.299],[1.857,.355]],[[3.297,0],[3.385,.022],[3.427,.05],[3.49,.078],[3.558,.135]],[[3.57,.012],[3.578,.062],[3.561,.135]],[[1.514,.595],[1.425,.605],[1.308,.665],[1.119,.736],[1.088,.759],[1.069,.803]],[[1.579,.276],[1.637,.29],[1.7,.336],[1.746,.354],[1.795,.363],[1.855,.358]],[[2.593,.751],[2.939,.935],[2.965,.945],[2.982,.945],[3.086,.872],[3.19,.811],[3.304,.715],[3.389,.687],[3.51,.617],[3.588,.607]],[[.84,.765],[1.066,.807]]],"rotate-hint":[[[.071,.295],[.169,.209],[.362,.104],[.802,.014],[1.011,.025],[1.257,.069],[1.605,.222]],[[1.439,.073],[1.549,.124],[1.607,.22]],[[1.607,.222],[1.613,.261],[1.602,.287],[1.582,.304],[1.555,.303]],[[.246,.753],[.12,.818],[.03,.9]],[[.03,.9],[.095,.961],[.192,.983]],[[.057,.934],[.627,.986],[1.068,.948],[1.263,.904],[1.532,.768]]],tree:[[[.254,-2.803],[.193,-2.712],[.187,-2.684],[.193,-2.594],[.189,-2.566],[.128,-2.463],[.118,-2.436],[.137,-2.309]],[[.782,-2.769],[.706,-2.615],[.695,-2.578],[.702,-2.54],[.756,-2.378],[.752,-2.309]],[[-.307,-2.656],[-.299,-2.588],[-.241,-2.495],[-.202,-2.382],[.03,-2.092],[.229,-1.565]],[[.139,-2.329],[.15,-2.251],[.125,-2.125],[.13,-2.097],[.163,-2.004],[.157,-1.946]],[[.137,-2.305],[.152,-2.284]],[[.174,-2.53],[.156,-2.514]],[[.744,-2.39],[.733,-1.954]],[[.748,-2.297],[.748,-2.229]],[[1.154,-2.437],[1.108,-2.358],[1.082,-2.327],[.756,-2.052]],[[1.024,-2.297],[.939,-2.19]],[[1.156,-2.437],[1.141,-2.409]],[[.12,-2.082],[.123,-2.046]],[[.152,-2.209],[.125,-2.148]],[[.156,-1.946],[.137,-1.929]],[[.157,-1.944],[.139,-1.927]],[[.739,-1.992],[.67,-1.804],[.562,-1.647],[.541,-1.54]],[[.75,-2.052],[.779,-2.041]],[[.782,-2.052],[.784,-2.027]],[[.909,-2.167],[.884,-2.156]],[[.633,-1.739],[.601,-1.707]]],"booklet-interactive":[[[-1.445,-.95],[.027,-1.436],[.085,-1.45],[1.881,-1.159]],[[-1.404,-.899],[-.594,-1.172],[-.362,-1.291]],[[-.284,-1.314],[-.243,-1.303]],[[-.271,-1.304],[-.116,-1.335]],[[-.207,-1.31],[.024,-1.389],[.135,-1.4],[.244,-1.38]],[[.01,-1.388],[-.095,-1.338]],[[-.026,-1.431],[-.065,-1.41]],[[.014,-1.384],[.001,-.304]],[[.033,-1.44],[.02,-1.352]],[[.15,-1.399],[.186,-1.38]],[[.229,-1.608],[.233,-1.446]],[[.244,-1.435],[.289,-1.267],[.348,-1.172]],[[.257,-1.359],[.297,-1.359]],[[.273,-1.359],[.395,-1.357],[.461,-1.333]],[[.437,-1.327],[.324,-1.092],[.323,-1.054],[.346,-.874]],[[.39,-1.369],[.367,-1.357]],[[.408,-1.357],[.49,-1.315],[.528,-1.303],[.832,-1.285],[.92,-1.261]],[[.458,-1.389],[.493,-1.378]],[[.499,-1.376],[.463,-1.335]],[[.537,-1.569],[.545,-1.465],[.527,-1.384]],[[.544,-1.44],[.533,-1.416]],[[.78,-1.289],[1.066,-1.228],[1.288,-1.219]],[[-1.459,-.938],[-1.503,.412],[-1.472,.64]],[[-1.459,-.938],[-1.404,-.899]],[[-1.404,-.899],[-1.401,-.308],[-1.444,.471],[-1.44,1.101],[-1.417,1.289]],[[-1.364,-.953],[-1.358,-.919]],[[-1.306,-.931],[-1.328,-.921]],[[-1.039,-1.027],[-.836,-1.093]],[[-.79,-1.11],[-.767,-1.114]],[[-.707,-1.14],[-.681,-1.148]],[[-.624,-1.167],[-.647,-1.155]],[[-.515,-1.214],[-.618,-1.168]],[[.346,-.906],[.342,-.755],[.26,-.351],[.246,.093]],[[.318,-1.21],[.352,-1.184]],[[1.207,-1.219],[1.25,-1.229]],[[1.258,-1.229],[1.468,-1.187]],[[1.305,-1.208],[1.669,-1.167]],[[1.488,-1.182],[1.518,-1.168]],[[1.534,-1.167],[1.562,-1.174]],[[1.579,-1.17],[1.743,-1.142]],[[1.709,-1.157],[1.855,-1.123],[1.955,-1.129]],[[1.798,-1.144],[1.826,-1.123]],[[1.923,-1.125],[1.875,.194]],[[1.957,-1.129],[1.959,.051],[1.916,1.23],[1.943,1.689]],[[1.923,-1.033],[1.955,-1.044]],[[1.941,-1.086],[1.947,-1.044]],[[-1.464,-.519],[-1.462,-.476]],[[-1.398,-.345],[-1.398,-.283]],[[-.007,-.517],[-.005,-.495]],[[.016,-.44],[.004,-.172]],[[.301,-.589],[.292,-.461]],[[.331,-.708],[.303,-.6]],[[1.89,-.293],[1.896,-.181]],[[1.904,-.634],[1.89,-.479]],[[1.902,-.412],[1.898,-.385]],[[1.906,-.697],[1.904,-.655]],[[-.009,-.121],[-.02,.457]],[[-.005,.075],[-.014,.1]],[[.008,-.215],[.003,-.023]],[[.271,.108],[.223,.183]],[[.237,.177],[.248,.204]],[[.248,.094],[.271,.108]],[[.25,.041],[.271,.108]],[[1.873,.236],[1.879,.627]],[[1.879,.2],[1.875,.227]],[[1.879,.1],[1.887,.287]],[[1.894,-.023],[1.883,.049]],[[1.89,-.123],[1.888,-.083]],[[1.896,-.166],[1.896,-.142]],[[-1.483,.574],[-1.504,.815],[-1.494,1.308]],[[-.009,.459],[-.016,1.214]],[[-.007,.7],[-.014,.721]],[[1.879,.638],[1.862,1.871]],[[1.872,.555],[1.879,.659]],[[1.883,.325],[1.872,.344]],[[1.877,.413],[1.883,.447]],[[1.883,.468],[1.877,.547]],[[-1.421,1.246],[-1.424,1.901]],[[-.018,1.182],[-.003,1.607]],[[1.881,1.24],[1.913,1.235]],[[-1.492,1.274],[-1.511,1.919],[-1.487,2.058]],[[-1.498,1.712],[-1.492,1.74]],[[-1.496,1.542],[-1.492,1.595]],[[-1.487,1.637],[-1.49,1.689]],[[-1.417,1.408],[-1.428,1.431]],[[-1.423,1.469],[-1.419,1.499]],[[-1.417,1.297],[-1.419,1.359]],[[-.786,1.873],[-.556,1.77],[-.133,1.63],[-.003,1.61]],[[-.456,1.742],[-.481,1.756]],[[-.409,1.725],[-.36,1.707]],[[.031,1.599],[.995,1.711],[1.86,1.873]],[[.033,1.601],[.099,1.599]],[[.173,1.61],[.201,1.61]],[[.252,1.62],[.276,1.625]],[[1.957,1.669],[1.92,1.815],[1.905,1.839],[1.87,1.875]],[[-1.509,1.827],[-1.509,1.941]],[[-1.485,2.059],[-1.426,2.069],[-1.298,2.039]],[[-1.424,1.873],[-1.443,2.073]],[[-1.432,1.926],[-1.44,2.007]],[[-1.338,2.046],[-1.215,2.022]],[[-1.241,2.026],[-.813,1.884],[-.719,1.829]],[[-1.12,1.982],[-1.141,1.993]],[[-.981,1.935],[-.951,1.924]],[[-.828,1.875],[-.932,1.92]],[[-.69,1.818],[-.664,1.812]],[[-.528,1.761],[-.488,1.758]],[[1.683,1.85],[1.704,1.865]],[[1.707,1.865],[1.736,1.854]],[[1.826,1.856],[1.858,1.85]]],"cursor-better":[[[.065,.375],[0,.433]],[[.011,.149],[.047,.218]],[[.222,0],[.2,.076]],[[.215,.291],[.353,.931],[.415,.953],[.556,.855]],[[.215,.291],[.767,.604],[.775,.673],[.702,.811]],[[.564,.855],[.695,1]],[[.702,.753],[.793,.916]],[[.793,.92],[.698,1]]]}};var Di=(i,t,e,n,s,r,o=14)=>{let a=[];for(let c=0;c<=o;c++){let l=(s+(r-s)*c/o)*Math.PI/180;a.push([i+e*Math.cos(l),t-n*Math.sin(l)])}return a},kf=[[0,1],[0,0],[.38,0],[.54,.12],[.54,.38],[.38,.5],[0,.5]],zf=Di(.32,.5,.32,.5,90,450,20),V0={A:[[[0,1],[.3,0],[.6,1]],[[.12,.62],[.48,.62]]],B:[[[0,1],[0,0],[.36,0],[.5,.1],[.5,.38],[.36,.48],[0,.48]],[[.36,.48],[.55,.6],[.55,.88],[.4,1],[0,1]]],C:[Di(.33,.5,.31,.5,40,320)],D:[[[0,0],[0,1]],[[0,0],[.22,0],...Di(.22,.5,.34,.5,90,-90).slice(1,-1),[.22,1],[0,1]]],E:[[[.52,0],[0,0],[0,1],[.54,1]],[[0,.5],[.42,.5]]],F:[[[.52,0],[0,0],[0,1]],[[0,.5],[.42,.5]]],G:[Di(.33,.5,.31,.5,45,335),[[.64,.62],[.64,.5],[.38,.5]]],H:[[[0,0],[0,1]],[[.55,0],[.55,1]],[[0,.5],[.55,.5]]],I:[[[.08,0],[.48,0]],[[.28,0],[.28,1]],[[.08,1],[.48,1]]],J:[[[.5,0],[.5,.74],...Di(.27,.74,.23,.26,0,-180).slice(1)]],K:[[[0,0],[0,1]],[[.55,0],[0,.62]],[[.18,.46],[.58,1]]],L:[[[0,0],[0,1],[.5,1]]],M:[[[0,1],[0,0],[.33,.62],[.66,0],[.66,1]]],N:[[[0,1],[0,0],[.55,1],[.55,0]]],O:[zf],P:[kf],Q:[zf,[[.38,.72],[.68,1.04]]],R:[kf,[[.28,.5],[.58,1]]],S:[[[.55,.13],[.42,0],[.15,0],[.02,.12],[.02,.36],[.15,.46],[.44,.53],[.58,.65],[.58,.88],[.44,1],[.14,1],[0,.88]]],T:[[[0,0],[.6,0]],[[.3,0],[.3,1]]],U:[[[0,0],[0,.7],...Di(.28,.7,.28,.3,180,360).slice(1),[.56,0]]],V:[[[0,0],[.3,1],[.6,0]]],W:[[[0,0],[.18,1],[.36,.35],[.54,1],[.72,0]]],X:[[[0,0],[.56,1]],[[.56,0],[0,1]]],Y:[[[0,0],[.3,.5],[.6,0]],[[.3,.5],[.3,1]]],Z:[[[0,0],[.56,0],[0,1],[.58,1]]],0:[Di(.29,.5,.29,.5,90,450,20)],1:[[[.08,.18],[.3,0],[.3,1]],[[.08,1],[.5,1]]],2:[[[.03,.2],[.12,.05],[.3,0],[.48,.06],[.56,.22],[.52,.4],[0,1],[.58,1]]],3:[[[.03,.08],[.2,0],[.42,0],[.55,.12],[.55,.32],[.4,.46],[.2,.47]],[[.4,.46],[.58,.6],[.58,.86],[.42,1],[.18,1],[.02,.9]]],4:[[[.45,1],[.45,0],[0,.7],[.62,.7]]],5:[[[.55,0],[.08,0],[.04,.45],[.2,.38],[.4,.38],[.56,.5],[.58,.8],[.42,1],[.15,1],[.02,.9]]],6:[[[.5,.04],[.32,0],[.12,.1],[.02,.4],[.02,.78],[.15,.98],[.38,1],[.54,.88],[.56,.66],[.42,.52],[.2,.52],[.04,.64]]],7:[[[0,0],[.58,0],[.22,1]]],8:[Di(.29,.25,.24,.25,90,450,16),Di(.29,.74,.29,.26,90,450,16)],9:[[[.08,.96],[.26,1],[.46,.9],[.56,.6],[.56,.22],[.43,.02],[.2,0],[.04,.12],[.02,.34],[.16,.48],[.38,.48],[.54,.36]]],"-":[[[.08,.55],[.42,.55]]],".":[[[.2,.94],[.24,1]]],",":[[[.24,.9],[.18,1.1]]],"[":[[[.32,-.06],[.1,-.06],[.1,1.06],[.32,1.06]]],"]":[[[.02,-.06],[.24,-.06],[.24,1.06],[.02,1.06]]],":":[[[.18,.3],[.21,.37]],[[.18,.9],[.21,.97]]],"\u2192":[[[0,.55],[.72,.55]],[[.46,.3],[.72,.55],[.46,.8]]],">":[[[.05,.2],[.5,.55],[.05,.9]]],"/":[[[.5,-.02],[.05,1.02]]],"'":[[[.2,0],[.18,.22]]],"(":[Di(.42,.5,.32,.56,120,240,10)],")":[Di(0,.5,.32,.56,60,-60,10)],"\xB7":[[[.16,.5],[.24,.56],[.18,.6],[.14,.53]]],"<":[[[.5,.2],[.05,.55],[.5,.9]]],"\u2190":[[[.72,.55],[0,.55]],[[.26,.3],[0,.55],[.26,.8]]],"@":[[[.46,.56],[.4,.36],[.24,.36],[.18,.56],[.26,.7],[.42,.66],[.46,.56],[.5,.74],[.62,.7],[.68,.48],[.6,.18],[.38,.06],[.14,.14],[.02,.44],[.08,.78],[.3,.96],[.56,.92]]],"&":[[[.58,1],[.1,.38],[.08,.14],[.22,0],[.38,.06],[.4,.24],[.04,.62],[.06,.88],[.24,1],[.44,.92],[.6,.66]]]},H0=_a.glyphs,G0=_a.meta,W0=Math.min(1.8,Math.max(1,G0.weight/.066));function rv(i,t,e,n,{gap:s=.32,r=Math.random,w:o=.06}={}){let a=[],c=G0.gap*Math.min(1.6,Math.max(.8,s/.42)),l=t,h=0;for(let u of String(i)){let d=H0[u]||H0[u.toUpperCase()]||H0[u.toLowerCase()];if(!d&&V0[u.toUpperCase()]&&(d=[V0[u.toUpperCase()]]),!d){l+=n*Math.min(G0.space,.62)*(.9+r()*.15);continue}let f=d[Math.floor(r()*d.length)%d.length],g=Math.max(...f.flat().map(M=>M[0]));h=h*.6+(r()-.5)*.03;let y=1+(r()-.5)*.04,p=(r()-.5)*.03,m=Math.cos(p),x=Math.sin(p),b=g/2,v=(M,E)=>{let _=(M-b)*y,T=(E-.5)*y;return[_,T]=[_*m-T*x,_*x+T*m],[l+(_+b)*n,e+(T+.5+h)*n]};for(let M of f){let E=[];for(let _=0;_<M.length;_++){let[T,N]=M[_];if(_){let[L,C]=M[_-1],z=Math.max(1,Math.round(Math.hypot(T-L,N-C)*8));for(let Y=1;Y<z;Y++)E.push([L+(T-L)*Y/z,C+(N-C)*Y/z])}E.push([T,N])}a.push({pts:E.map(([_,T])=>v(_,T)),w:o*W0*(.92+r()*.16)})}l+=(g*y+c*(.85+r()*.3))*n}return{strokes:a,width:l-t-c*n}}function mn(i,t,e,n,s={}){return sn?rv(i,t,e,n,s):ov(i,t,e,n,s)}function ov(i,t,e,n,{gap:s=.32,r=Math.random,w:o=.06,jitter:a=.035}={}){let c=[],l=t,h=0;for(let u of String(i).toUpperCase()){let d=V0[u];if(!d){l+=n*(.5+r()*.1);continue}let f=Math.max(...d.flat().map(T=>T[0]));h=h*.6+(r()-.5)*.08;let g=1+(r()-.5)*.1,y=g*(1+(r()-.5)*.08),p=(r()-.5)*.09,m=.03+(r()-.5)*.06,x=(r()-.5)*a*n,b=(r()-.5)*a*n+h*n,v=Math.cos(p),M=Math.sin(p),E=f/2,_=(T,N)=>{let L=(T-E)*y+m*(1-N),C=(N-.5)*g;return[L,C]=[L*v-C*M,L*M+C*v],[l+(L+E)*n+x,e+(C+.5)*n+b]};for(let T of d){let N=[];for(let O=0;O<T.length;O++){let[V,X]=T[O];if(O){let[j,W]=T[O-1],Z=Math.max(1,Math.round(Math.hypot(V-j,X-W)*5));for(let J=1;J<Z;J++)N.push([j+(V-j)*J/Z,W+(X-W)*J/Z])}N.push([V,X])}if(N.length>1){let O=(j,W,Z)=>[j[0]+(j[0]-W[0])*Z,j[1]+(j[1]-W[1])*Z],V=Math.hypot(N[0][0]-N[1][0],N[0][1]-N[1][1])||1,X=Math.hypot(N.at(-1)[0]-N.at(-2)[0],N.at(-1)[1]-N.at(-2)[1])||1;N[0]=O(N[0],N[1],r()*.05/V),N[N.length-1]=O(N.at(-1),N.at(-2),(.02+r()*.06)/X)}let L=(r()-.5)*.05,C=r()*6.28,z=(r()-.5)*.025,Y=(r()-.5)*.025,D=N.map(([O,V],X)=>{let j=N.length>1?X/(N.length-1):0,W=Math.sin(j*Math.PI)*L,Z=Math.sin(j*9+C)*.006;return _(O+z+W*.6+Z,V+Y+W+Z)});c.push({pts:D,w:o*(.85+r()*.3)})}l+=(f*y+s*(.8+r()*.4))*n}return{strokes:c,width:l-t-s*n}}function kc(i,t){let e=[],n="";for(let s of String(i).split(/\s+/))n&&(n+" "+s).length>t?(e.push(n),n=s):n=n?n+" "+s:s;return n&&e.push(n),e}var q0={};ch(q0,{ICONS:()=>Bs,arrowStrokes:()=>qi,sketchIcon:()=>X0,sketchSVG:()=>qn,sketchText:()=>oe});var ri=_a.symbols,Hf=i=>{let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let r of i)for(let[o,a]of r)o<t&&(t=o),a<e&&(e=a),o>n&&(n=o),a>s&&(s=a);return{x0:t,y0:e,x1:n,y1:s,w:n-t,h:s-e}};function Jn(i,t,e,n,s,r=ri[i]){if(!r||!r.length)return null;let o=Hf(r),a=Math.min(n/(o.w||1),s/(o.h||1)),c=t+(n-o.w*a)/2-o.x0*a,l=e+(s-o.h*a)/2-o.y0*a;return r.map(h=>h.map(([u,d])=>[c+u*a,l+d*a]))}function Vf(i,t,e,n,s,r=ri[i]){if(!r||!r.length)return null;let o=Hf(r);return r.map(a=>a.map(([c,l])=>[t+(c-o.x0)/(o.w||1)*n,e+(l-o.y0)/(o.h||1)*s]))}function av(i,t,e,n,s){let r=e[0]-t[0],o=e[1]-t[1],a=s[0]-n[0],c=s[1]-n[1],l=r*r+o*o||1,h=(r*a+o*c)/l,u=(r*c-o*a)/l;return i.map(d=>d.map(([f,g])=>{let y=f-t[0],p=g-t[1];return[n[0]+h*y-u*p,n[1]+u*y+h*p]}))}function Gf(i,t,e,n){let s=ri["guide-arrow"];if(!s)return null;let r=s.reduce((h,u)=>u.length>h.length?u:h,s[0]),o=s.filter(h=>h!==r),a=(h,u)=>Math.hypot(h[0]-u[0],h[1]-u[1]),c=r[0],l=r[r.length-1];return o.length&&Math.min(...o.flat().map(h=>a(h,c)))<Math.min(...o.flat().map(h=>a(h,l)))&&([c,l]=[l,c]),av(s,c,l,[i,t],[e,n])}var zc="http://www.w3.org/2000/svg";{let i=document.createElementNS(zc,"svg");i.setAttribute("width",0),i.setAttribute("height",0),i.style.position="absolute",i.innerHTML=`<filter id="graphite" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="3" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.75" result="m"/>
    <feComposite in="SourceGraphic" in2="m" operator="in"/></filter>`,document.body.appendChild(i)}var lv=i=>"M"+i.map(([t,e])=>`${t.toFixed(2)} ${e.toFixed(2)}`).join("L");function qn(i,{width:t,height:e,color:n="#2e2d30",weight:s=1.3,seed:r=1,pad:o=3,cls:a=""}={}){let c=hn(r),l=document.createElementNS(zc,"svg");l.setAttribute("width",Math.ceil(t+o*2)),l.setAttribute("height",Math.ceil(e+o*2)),l.setAttribute("viewBox",`${-o} ${-o} ${t+o*2} ${e+o*2}`),l.setAttribute("class","sk "+a),l.setAttribute("aria-hidden","true");let h=document.createElementNS(zc,"g");h.setAttribute("filter","url(#graphite)"),l.appendChild(h);let u=[];for(let g of i)for(let y=0;y<2;y++){let p=y?g.pts.map(([x,b])=>[x+(c()-.5)*s*.7,b+(c()-.5)*s*.7]):g.pts;if(p.length<2)continue;let m=document.createElementNS(zc,"path");m.setAttribute("d",lv(p)),m.setAttribute("pathLength","1"),m.setAttribute("fill","none"),m.setAttribute("stroke",n),m.setAttribute("stroke-linecap","round"),m.setAttribute("stroke-linejoin","round"),m.setAttribute("stroke-width",((g.w||1)*s*(y?.6:1)).toFixed(2)),m.setAttribute("stroke-opacity",y?.45:.9),m.setAttribute("stroke-dasharray","1 1"),h.appendChild(m),u.push({p:m,pass:y})}let d=Math.max(1,u.length/2),f={svg:l,width:t,height:e,draw(g){return u.forEach(({p:y},p)=>{let m=Math.floor(p/2),x=Math.min(1,Math.max(0,g*d-m));y.setAttribute("stroke-dashoffset",(1-x).toFixed(3))}),f},ink(g){return l.style.opacity=g,f}};return f.draw(1)}function oe(i,t,e={}){let n=mn(i,0,0,t,{r:hn(e.seed||7),w:sn?1/W0:1,gap:e.gap??.42,jitter:.03});return qn(n.strokes,{width:n.width,height:t*(sn?1.5:1.1),weight:e.weight??Math.max(1,t*.11),...e})}var eo=(i,t)=>(i()-.5)*t;function ys(i,t,e=.5){return{pts:i.map(([n,s])=>[n+eo(t,e),s+eo(t,e)])}}var Bs={mouse(i,t=3){let e=hn(t),n=[];if(n.push(ys([[7,1],[3.5,2],[2,6],[2,13],[3.5,17.5],[7,19],[10.5,17.5],[12,13],[12,6],[10.5,2],[7,1]],e,.35)),n.push(ys([[2.2,8],[11.8,8]],e,.3),ys([[7,1.2],[7,8]],e,.3)),i==="l")for(let s=0;s<4;s++)n.push(ys([[2.8+s*1.1,7.6],[3.4+s*1.1,2.6+s*.3]],e,.2));return(i==="m"||i==="w")&&n.push(ys([[6.2,3.5],[6.2,6.5],[7.8,6.5],[7.8,3.5],[6.2,3.5]],e,.2)),i==="w"&&n.push(ys([[5.5,-1.5],[7,-3],[8.5,-1.5]],e,.2)),{strokes:n,w:14,h:20}},eraser(i=5){let t=hn(i);return{strokes:[ys([[2,9.5],[8.5,3],[15.5,10],[12.5,13],[5.5,13],[2,9.5]],t,.35),ys([[5.6,6],[12.4,12.8]],t,.3),ys([[.5,13.6],[17.5,13.4]],t,.3)],w:18,h:14}}};if(sn){let i=(e,n,s,r=0)=>({strokes:(Jn(e,-r,-r,n+r*2,s+r*2)||[]).map(o=>({pts:o})),w:n,h:s}),t={mouse:Bs.mouse,eraser:Bs.eraser};Bs.mouse=(e,n)=>Jn("mouse-draw",0,0,1,1)?i({l:"mouse-draw",m:"mouse-pan",w:"mouse-zoom"}[e],e==="m"?22:14,20,1):t.mouse(e,n),Bs.eraser=e=>Jn("erase",0,0,1,1)?i("erase",18,14,1):t.eraser(e)}function X0(i,t={}){return qn(i.strokes,{width:i.w,height:i.h,weight:1.1,...t})}function qi(i,t,e,n,s=1){if(sn){let M=Gf(i,t,e,n);if(M)return M.map(E=>({pts:E}))}let r=hn(s),o=Math.hypot(e-i,n-t)||1,a=(e-i)/o,c=(n-t)/o,l=-c,h=a,u=(r()<.5?-1:1)*o*(.08+r()*.06),d=Math.max(8,Math.round(o/9)),f=[];for(let M=0;M<=d;M++){let E=M/d,_=Math.sin(E*Math.PI)*u,T=M&&M<d?eo(r,2.4):0;f.push([i+(e-i)*E+l*(_+T),t+(n-t)*E+h*(_+T)])}let[g,y]=f[d-1],[p,m]=f[d],x=Math.atan2(m-y,p-g),b=13+r()*5,v=M=>{let E=x+Math.PI+M*(.42+eo(r,.12)),_=b*(.85+r()*.3);return{pts:[[p+Math.cos(E)*_,m+Math.sin(E)*_],[p+eo(r,1),m+eo(r,1)]]}};return[{pts:f},v(1),v(-1)]}var Wf=new URLSearchParams(location.search).get("off"),Hc=new Set((window.SITE_OFF||[]).map(String));Wf&&Wf.split(",").forEach(i=>Hc.add(i.trim()==="17b"?"17.5":i.trim()));var xe=i=>!Hc.has("all")&&!Hc.has(String(i));function Xf(){for(let i of Hc)document.body.classList.add("off-"+String(i).replace(".","-"))}var cv="#2f2f33",hv="#f6f3ec",di=2.2,ui=3.1,no=.05,uv=no*.8+.008,Vc=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Mi=i=>Math.min(1,Math.max(0,i)),Kn=(i,t,e)=>{let n=Mi((e-i)/(t-i));return n*n*(3-2*n)};function dv(i,t=.85){return new $s(i,new Ds({color:cv,transparent:!0,opacity:t}))}function fv(i){let t=new $e;t.add(new De(i,new Gi({color:hv,roughness:.95,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})));let e=dv(new Zs(i,15));return e.userData.ink=.85,t.add(e),t}function Y0(i={}){let t=new Gn({color:"#ffffff",toneMapped:!1,...i});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},t}function pv(){let i=new $e,t={};for(let l of[-1,1]){let h=new $e;for(let f=0;f<1;f++){let g=new Vi(di,ui,no*1.6);g.translate(l*di/2,0,0);let y=fv(g);y.rotation.y=-l*f*.09,y.position.z=-f*.07,y.userData.k=f,h.add(y)}let u=new Mn(di,ui);u.translate(l*di/2,0,no*.8+.004);let d=new De(u,Y0({transparent:!0,opacity:0}));h.add(d),i.add(h),t[l]={pivot:h,plane:d}}let e=new $e,n=new Mn(di,ui);n.translate(di/2,0,0);let s=n.clone(),r=s.attributes.uv;for(let l=0;l<r.count;l++)r.setX(l,1-r.getX(l));let o=new De(n,Y0({side:xi})),a=new De(s,Y0({side:Sn}));e.add(o,a),e.visible=!1,i.add(e);let c=.62;return{group:i,sides:t,leaf:e,front:o,back:a,setOpen(l){c=l,t[-1].pivot.rotation.y=-l,t[1].pivot.rotation.y=l},get open(){return c},setStack(l){for(let h of[-1,1])t[h].pivot.children.forEach(u=>{u.userData.k&&(u.rotation.y=-h*u.userData.k*.09*l,u.position.z=-u.userData.k*(.02+.05*l))})},setInk(l){i.traverse(h=>{h.isLineSegments&&h.userData.ink!==void 0&&(h.material.opacity=h.userData.ink*l)})}}}function qf(i){let{anchor:t,camera:e,scene:n}=i,s=new $e;s.position.copy(t);let r=!!i.isMobile?.(),o=()=>innerWidth/innerHeight<.9,a=.22;function c(I,A){let H=sn&&ri[A>0?"booklet-pdf":"booklet-interactive"];if(H&&H.length)return H.map(te=>({pts:te,w:.065}));let Q=hn(I),st=[],lt=.62,Mt=no*3,Et=new ti(-.12,A,0,"YXZ"),Ft=new Ze().setFromEuler(Et),ne=(te,ut,Lt)=>{let Pt=new P(te,ut,Lt).applyQuaternion(Ft);return[Pt.x+Pt.z*.12,-(Pt.y+Pt.z*.22)]};for(let te of[-1,1]){let ut=te*lt,Lt=Math.cos(ut),Pt=Math.sin(ut),Ht=(qt,zt,Qt)=>ne(qt*Lt+Qt*Pt,zt,-qt*Pt+Qt*Lt);for(let[qt,zt]of[[0,.075],[1,.045]]){let Qt=-qt*Mt*1.6,Ue=Qt-Mt,ke=te*0,Ge=te*di,Ee=[[ke,-ui/2,Qt],[Ge,-ui/2,Qt],[Ge,ui/2,Qt],[ke,ui/2,Qt]].map(([ee,tn,en])=>Ht(ee,tn,en));for(let ee=0;ee<4;ee++){if(qt&&ee===3)continue;let[tn,en]=[Ee[ee],Ee[(ee+1)%4]];st.push({pts:vi(tn[0],tn[1],en[0],en[1],Q,.12),w:zt})}if(!qt){let ee=[[Ge,-ui/2,Ue],[Ge,ui/2,Ue]].map(([tn,en,Yn])=>Ht(tn,en,Yn));st.push({pts:vi(Ee[1][0],Ee[1][1],ee[0][0],ee[0][1],Q,.02),w:.04}),st.push({pts:vi(Ee[2][0],Ee[2][1],ee[1][0],ee[1][1],Q,.02),w:.04}),st.push({pts:vi(ee[0][0],ee[0][1],ee[1][0],ee[1][1],Q,.08),w:.04})}}}return st}function l(I){if(sn&&ri.tree&&ri.tree.length)return ri.tree.map(Q=>({pts:Q,w:.07}));let A=hn(I),H=[];return(function Q(st,lt,Mt,Et,Ft){let ne=st+Math.sin(Mt)*Et,te=lt-Math.cos(Mt)*Et;if(H.push({pts:vi(st,lt,ne,te,A,.12),w:Math.max(.035,.12-Ft*.018)}),Ft>=5)return;let ut=Ft<1?2:2+(A()<.35?1:0);for(let Lt=0;Lt<ut;Lt++)Q(ne,te,Mt+(Lt-(ut-1)/2)*(.5+A()*.3)+(A()-.5)*.25,Et*(.66+A()*.12),Ft+1)})(.25,.2,.08,1.3,0),H}let h=(()=>{let I=document.createElement("canvas");I.width=I.height=128;let A=I.getContext("2d"),H=A.createRadialGradient(64,64,4,64,64,64);H.addColorStop(0,"rgba(70,62,52,0.16)"),H.addColorStop(.6,"rgba(70,62,52,0.07)"),H.addColorStop(1,"rgba(70,62,52,0)"),A.fillStyle=H,A.fillRect(0,0,128,128);let Q=new hs(I);return Q.colorSpace=ln,Q})(),u=[{id:"pdf",label:"PDF",x:-4.1,z:0},{id:"interactive",label:"INTERACTIVE",x:4.1,z:.9,tag:r?"[DESKTOP VERSION ONLY]":null}].map((I,A)=>{let H=new $e;H.position.set(I.x,a,I.z);let Q=pv();Q.setOpen(.62);let st=new $e;st.add(Q.group),H.add(st),H.visible=!1;let lt=new $e;lt.position.set(I.x,0,I.z);let Mt=ze(c(11+A*7,A?-.28:.3),{seed:3+A,a:1});lt.add(Mt.group);let Et=null;A===1&&(Et=ze(l(23),{seed:9,a:1}),lt.add(Et.group));let Ft=hn(51+A*9),te=mn(I.label,0,0,.34,{r:Ft,w:.045,gap:.6}),ut=te.strokes.map(zt=>({...zt,pts:zt.pts.map(([Qt,Ue])=>[Qt-te.width/2,Ue+ui/2+.75])})),Lt=ze(ut,{seed:31+A,a:1});lt.add(Lt.group);let Pt=null;if(I.tag){let zt=mn(I.tag,0,0,.26,{r:Ft,w:.035,gap:.45});Pt=ze(zt.strokes.map(Qt=>({...Qt,pts:Qt.pts.map(([Ue,ke])=>[Ue-zt.width/2,ke+ui/2+1.45])})),{seed:41,a:1,color:"#be4632"}),lt.add(Pt.group)}let Ht=new De(new Mn(di*2+2.2,(A?7.4:4.6)+1.2).rotateX(-Math.PI/2),new Gn({map:h,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Ht.position.set(0,.008,A?-1.1:.25),Ht.renderOrder=1,lt.add(Ht);let qt=new De(new Mn(di*2+.8,A?7.2:4.4).rotateX(-Math.PI/2),new Gn({visible:!1}));return qt.position.set(0,.03,A?-1.2:.2),lt.add(qt),s.add(H,lt),{...I,i:A,holder:H,spin:st,bk:Q,sk:lt,book:Mt,tree:Et,label:Lt,tag:Pt,wash:Ht,hit:qt,k:0,jolt:0,baseY:a}}),d=u[0],f=u[1],g=0;function y(){let I=o();u.forEach((A,H)=>{let Q=I?0:A.x,st=I?H?3.4:-5.4:A.z;A.holder.position.set(Q+(A===d?g:0),a,st),A.sk.position.set(Q+(H&&A.jolt?Math.sin(A.jolt*40)*.12*A.jolt:0),0,st)})}y();let p=(()=>{let I=sn&&ri.birds&&ri.birds.reduce((Mt,Et)=>Et.length>Mt.length?Et:Mt,ri.birds[0]);if(!I)return null;let A=I.map(Mt=>Mt[0]),H=I.map(Mt=>Mt[1]),Q=Math.max(...A)-Math.min(...A)||1,st=(Math.max(...A)+Math.min(...A))/2,lt=Math.min(...H);return I.map(([Mt,Et])=>[(Mt-st)/Q,(Et-lt)/Q])})(),m=sn&&ri.tree&&ri.tree.length?Math.min(...ri.tree.flat().map(I=>I[1]))-.7:-3.6,x=new nn,b=rr(.85),v=new De(x,b);v.renderOrder=2,v.frustumCulled=!1,f.sk.add(v);let M=r?.26:1;r&&(f.book.mats.forEach(I=>I.color.set("#3a3a40")),f.tree.mats.forEach(I=>I.color.set("#3a3a40")),b.color.set("#3a3a40"));let E=-1e9,_=-1e9,T=!1,N=i.project.booklet.order,L=Math.ceil(N.length/2),C=null,z={L:I=>I===0?null:N[2*I-1]??null,R:I=>N[2*I]??null,max:()=>L},Y={L:I=>C?C.leftPage(I):z.L(I+1),R:()=>null,max:()=>C?C.count-1:L-1},D=z,O=I=>D.L(I),V=I=>D.R(I),X=new Map;function j(I,A=!1){if(!I||!xt(I))return null;let H=I;if(!X.has(H)){let Q;Q=new ds().load(window.THESIS_PAGES[I-1],st=>i.renderer.initTexture?.(st)),Q.colorSpace=ln,Q.anisotropy=8,X.set(H,Q)}return X.get(H)}let W=new Is(new Uint8Array([255,255,255,255]),1,1);W.needsUpdate=!0;let Z=(I,A)=>{let H=I.material.map;I.material.map=A||W,I.material.color.set(A?"#ffffff":"#fffefb"),H||(I.material.needsUpdate=!0)},J=0,mt=null,Ut=d,B=1;function ot(I){Z(Ut.bk.sides[-1].plane,j(O(I))),Z(Ut.bk.sides[1].plane,j(V(I))),[O(I+1),V(I+1),O(I-1<0?0:I-1),V(I-1<0?0:I-1)].forEach(A=>j(A))}let ct=0,pt=()=>o()&&Ut===d;function ft(I){let A=Math.tan(Ln.degToRad(e.fov/2)),H=A*e.aspect,Q=Math.max(ui/2/.94/A,di/2/.96/H),st=$.clone().add(new P(I*di/2,0,0));return{pos:st.clone().add(new P(0,Q,.002)),target:st}}function Bt(I){ct=I;let A=ft(I);i.flyTo(A.pos,A.target,.7,0)}function pe(I){if(mt||at.state!=="open")return;if(!Wt&&pt()){if(I>0&&ct<0&&V(J))return Bt(1);if(I<0&&ct>0&&O(J))return Bt(-1)}let A=J+I;if(A<0||A>D.max())return;if(Wt)return Hs(A);pt()&&Bt(I>0?O(A)?-1:1:V(A)?1:-1);let H=Ut.bk;I>0?(Z(H.front,j(V(J))),Z(H.back,j(O(A),!0)),Z(H.sides[1].plane,j(V(A)))):(Z(H.front,j(V(A))),Z(H.back,j(O(J),!0)),Z(H.sides[-1].plane,j(O(A)))),H.leaf.visible=!0,mt={dir:I,to:A,start:performance.now()}}let at={state:"idle",r:0};setInterval(()=>{if(at.state!=="open"||Wt||mt)return;let I=O(J),A=V(J),H=Ut.bk;(I&&H.sides[-1].plane.material.map===W&&xt(I)||A&&H.sides[1].plane.material.map===W&&xt(A))&&ot(J)},400);let Wt=!1,be=0,jt=9,Re=jt*148/210,Be=new P(0,0,0),rn=.3,Te=new ei({uniforms:{map:{value:null},reveal:{value:0},fade:{value:0},lines:{value:46}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`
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
      }`,transparent:!0,depthWrite:!1,blending:fs,premultipliedAlpha:!0}),fi=new Mn(Re,jt),Me=new De(fi,Te);Me.rotation.x=-Math.PI/2,Me.position.copy(Be).add(new P(-Re/2,.012,0)),Me.visible=!1,Me.renderOrder=2,s.add(Me);let on=ga(new Gn({opacity:0,depthTest:!1,side:In})),Ve=new De(new Mn(.706,1),on);Ve.renderOrder=20,Ve.visible=!1,Ve.frustumCulled=!1,n.add(Ve);let ge=null,k=!1,je=0,ue=0,Ne=new Map,At=new ni,Qe=new wt(9,9);addEventListener("pointermove",I=>Qe.set(I.clientX/innerWidth*2-1,-(I.clientY/innerHeight)*2+1));let $t=0,Zt=null,R=0,S=new P(0,1,0),G={v:0,to:0,p0:new P,p1:new P,t0:0,s0:.3,s1:.3},ht=new vn,rt=new P,_t=new P;function yt(I){let A=1/0,H=-1/0,Q=1/0,st=-1/0;for(let lt of I)rt.copy(lt).project(ht),A=Math.min(A,rt.x),H=Math.max(H,rt.x),Q=Math.min(Q,rt.y),st=Math.max(st,rt.y);return{x0:A,x1:H,y0:Q,y1:st,w:H-A,h:st-Q,cx:(A+H)/2,cy:(Q+st)/2}}function et(I,A,H,Q){let st=I&&I.userData.box;if(!st)return rn;let lt=dt();ht.fov=e.fov,ht.aspect=e.aspect,ht.near=e.near,ht.far=e.far,ht.updateProjectionMatrix(),ht.position.copy(lt.pos),ht.lookAt(lt.target),ht.updateMatrixWorld(!0);let Mt=s.position,Et=yt([[0,-1],[0,1],[Re,-1],[Re,1]].map(([zt,Qt])=>Be.clone().add(new P(zt,0,Qt*jt/2)).add(Mt))),Ft={x0:Et.x0+Et.w*.42,x1:Math.min(Et.x1+Et.w*.5,.94),y0:Et.y0+Et.h*.16,y1:Et.y1-Et.h*.06};Ft.w=Ft.x1-Ft.x0,Ft.h=Ft.y1-Ft.y0,Ft.cx=(Ft.x0+Ft.x1)/2,Ft.cy=(Ft.y0+Ft.y1)/2;let ne=I.userData.p0||I.position,te=I.userData.pivot||It;_t.copy(ne).sub(te).applyQuaternion(Q).add(te);let ut=[];for(let zt=0;zt<8;zt++)ut.push(new P(zt&1?st.max.x:st.min.x,zt&2?st.max.y:st.min.y,zt&4?st.max.z:st.min.z).multiply(I.scale).applyQuaternion(Q));let Lt=Math.min(...ut.map(zt=>zt.y)),Pt=Math.max(0,.03-(_t.y+Lt));_t.y+=Pt,ut.forEach(zt=>zt.add(_t));let Ht=rn,qt=()=>ut.map(zt=>zt.clone().multiplyScalar(Ht).applyAxisAngle(S,H).add(A).add(Mt));for(let zt=0;zt<4;zt++){let Qt=yt(qt()),Ue=Math.min(Ft.w/Qt.w,Ft.h/Qt.h);Ht=Ln.clamp(Ht*Ue,rn*.15,rn*1.25),Qt=yt(qt()),A.x+=(Ft.cx-Qt.cx)*(Re/Et.w),A.z-=(Ft.cy-Qt.cy)*(jt/Et.h)}if(C.panelNudge){C.panelNudge.set(0,0,0);let zt=C.panelInfo&&C.panelInfo();if(zt&&zt.on){let Qt=yt(qt()),ke=(mi=>mi.clone().multiplyScalar(Ht).applyAxisAngle(S,H).add(A).add(Mt))(zt.center),Ge=zt.size*.706/2*Ht,Ee=zt.size/2*Ht,ee=yt([[-1,-1],[1,-1],[1,1],[-1,1]].map(([mi,Ta])=>ke.clone().add(new P(mi*Ge,0,Ta*Ee)))),tn=Et.w*.04,en=ee.x1-(Qt.x0-tn),Yn=ee.x0-(Et.x0+Et.w*.02),Bn=Math.min(Math.max(0,en),Math.max(0,Yn));Bn>0&&C.panelNudge.set(-Bn*(Re/Et.w)/Ht,0,0).applyAxisAngle(S,-H)}}return Ht}let nt=new we,St=new we;function U(I,A){let H=new P().crossVectors(S,I);H.lengthSq()<1e-8&&H.set(1,0,0),H.normalize();let Q=new P().crossVectors(I,H).normalize();return A.makeBasis(H,Q,I)}function it(I,A){A.identity();let H=C.view(I),Q=H.pos.clone().sub(H.target).normalize(),st=-Math.atan2(Q.x,Q.z),lt=dt(),Mt=lt.pos.clone().sub(lt.target).normalize().applyAxisAngle(S,-st);return Rt.right.crossVectors(S,Mt).normalize(),H.fromRhino?(U(Q,nt),U(Mt,St),A.setFromRotationMatrix(St.multiply(nt.transpose()))):A}let tt=.6,bt=new Ze,gt=new Ze;function vt(){bt.setFromAxisAngle(S,Rt.yaw),gt.setFromAxisAngle(Rt.right,Rt.pitch),Rt.want.copy(gt).multiply(Rt.base).multiply(bt)}function Xt(I,A){let H=C.view(I),Q=H.pos.clone().sub(H.target),st=-Math.atan2(Q.x,Q.z),lt=H.target.clone();lt.y=0,lt.applyAxisAngle(S,st).multiplyScalar(rn);let Mt=Be.clone().add(new P(Re*.95,.01,-jt*.04)).sub(lt),Et=et(dr,Mt,st,Rt.want);G.s0=C.group.scale.x,G.s1=Et;let Ft=st-C.group.rotation.y;Ft=Math.atan2(Math.sin(Ft),Math.cos(Ft)),Object.assign(G,{v:C.group.rotation.y,to:C.group.rotation.y+Ft,t0:performance.now(),dur:A?0:900}),G.p0.copy(C.group.position),G.p1.copy(Mt)}function ae(I,A,H,Q){let st=Be.clone().add(new P(I,0,A)).add(s.position),lt=H/(2*Math.tan(Ln.degToRad(e.fov)/2)),Mt=Ln.degToRad(Q);return{pos:st.clone().add(new P(0,Math.sin(Mt)*lt,Math.cos(Mt)*lt)),target:st}}function dt(){let I=jt/.9,A=I*e.aspect,H=-Re-.05*A+A/2;return ae(H,0,I,86)}function Yt(){let I=Math.max(jt/.94,2*Re/.94/e.aspect);return ae(0,0,I,89.9)}let Rt={q:new Ze,want:new Ze,base:new Ze,right:new P(1,0,0),yaw:0,pitch:0,drag:null,holders:[]},It=new P(0,4.5,0);i.renderer.domElement.addEventListener("pointerdown",I=>{Wt&&at.state==="open"&&!ue&&(Rt.drag={x:I.clientX,y:I.clientY,moved:!1})}),addEventListener("pointermove",I=>{if(!Rt.drag)return;let A=I.clientX-Rt.drag.x,H=I.clientY-Rt.drag.y;Rt.drag.x=I.clientX,Rt.drag.y=I.clientY,Math.abs(A)+Math.abs(H)>0&&(Rt.drag.moved=!0),!(!A&&!H)&&(Rt.yaw+=A*.008,Rt.pitch=Ln.clamp(Rt.pitch+H*.006,-tt,tt),vt())}),addEventListener("pointerup",()=>{Rt.drag&&(Rt.drag=null)});let an=new P;function Fi(I){Rt.q.slerp(Rt.want,Math.min(1,I*10));for(let A of Rt.holders){A.userData.p0||(A.userData.p0=A.position.clone());let H=A.userData.pivot||It;A.position.copy(A.userData.p0).sub(H).applyQuaternion(Rt.q).add(H);let Q=A.userData.box;if(Q){let st=1/0;for(let Et=0;Et<8;Et++)an.set(Et&1?Q.max.x:Q.min.x,Et&2?Q.max.y:Q.min.y,Et&4?Q.max.z:Q.min.z).multiply(A.scale).applyQuaternion(Rt.q),st=Math.min(st,an.y);let lt=Math.max(0,.03-(A.position.y+st)),Mt=A.userData.lift||0;A.userData.lift=Math.max(lt,Mt+(lt-Mt)*.25),A.position.y+=A.userData.lift}A.quaternion.copy(Rt.q)}}let ho=0,zs=(()=>{let I=hn(77),A=Ht=>(I()-.5)*Ht,H=[],Q=mn("PRESS",0,0,.17,{r:I,w:sn?.022:.03,gap:.45});H.push(...Q.strokes);let st=.21,lt=.17,Mt=.03,Et=.022,Ft=.3,ne=Q.width/2-(3*st+2*Mt)/2,te=(Ht,qt,zt)=>{let Qt=[[Ht+Et,qt],[Ht+st-Et,qt],[Ht+st,qt+Et],[Ht+st,qt+lt-Et],[Ht+st-Et,qt+lt],[Ht+Et,qt+lt],[Ht,qt+lt-Et],[Ht,qt+Et]],Ue=[];for(let ke=0;ke<4;ke++){let Ge=Qt[ke*2],Ee=Qt[ke*2+1],ee=Qt[(ke*2+2)%8];for(let tn=0;tn<5;tn++){let en=tn/5;Ue.push([Ge[0]+(Ee[0]-Ge[0])*en+A(.004),Ge[1]+(Ee[1]-Ge[1])*en+A(.004)])}Ue.push([Ee[0]+(ee[0]-Ee[0])*.5,Ee[1]+(ee[1]-Ee[1])*.5])}Ue.push([Ht+Et+.02,qt-.003]),H.push({pts:Ue,w:zt})},ut=(Ht,qt,zt,Qt,Ue)=>{let ke=Ht+st/2,Ge=qt+lt/2,Ee=.05,ee=.028,tn=-Qt,en=zt,Yn=ke+zt*Ee,Bn=Ge+Qt*Ee;H.push({pts:[[ke-zt*Ee,Ge-Qt*Ee],[Yn,Bn]],w:Ue},{pts:[[Yn-zt*ee+tn*ee,Bn-Qt*ee+en*ee],[Yn,Bn],[Yn-zt*ee-tn*ee,Bn-Qt*ee-en*ee]],w:Ue})},Lt=Ft+lt+Mt;te(ne+st+Mt,Ft,.014),ut(ne+st+Mt,Ft,0,-1,.012),te(ne,Lt,.014),ut(ne,Lt,-1,0,.012),te(ne+st+Mt,Lt,.014),ut(ne+st+Mt,Lt,0,1,.012);let Pt=ne+2*(st+Mt);te(Pt,Lt,.024),ut(Pt,Lt,1,0,.02);for(let Ht=1;Ht<=5;Ht++){let qt=Ht/6,zt=.018,Qt=Pt+zt+(st-2*zt)*Math.max(0,qt*2-1),Ue=Lt+zt+(lt-2*zt)*Math.min(1,qt*2),ke=Pt+zt+(st-2*zt)*Math.min(1,qt*2),Ge=Lt+zt+(lt-2*zt)*Math.max(0,qt*2-1);H.push({pts:[[Qt+A(.006),Ue],[ke,Ge+A(.006)]],w:.009})}return{strokes:H,width:Q.width}})(),Oi=ze(zs.strokes.map(I=>({...I,pts:I.pts.map(([A,H])=>[A+Re*.96-zs.width,H+jt/2-.9])})),{seed:78,a:1,color:"#be4632"});Oi.group.position.copy(Be),Oi.group.position.y+=.012,Oi.group.visible=!1,s.add(Oi.group);let pi={t0:-1,ink:0};function Ea(I,A){let H=Wt&&at.state==="open"&&J===0&&!ue;H&&pi.t0<0&&(pi.t0=I+2600),pi.ink+=((H?1:0)-pi.ink)*Math.min(1,A*(H?6:3)),H?Oi.draw(Kn(0,1,(I-pi.t0)/1300)):pi.ink<.01&&(pi.t0=-1,Oi.draw(0)),Oi.ink(pi.ink),Oi.group.visible=pi.ink>.01}let Ji=(()=>{let A=[],H=mn("ROTATE.",0,0,.3,{r:hn(91),w:.053,gap:.45});H.strokes.forEach(ut=>A.push({...ut,pts:ut.pts.map(([Lt,Pt])=>[Lt-H.width/2,Pt-.15])}));let Q=ut=>{let Lt=[];for(let en=0;en<=14;en++){let Yn=en/14,Bn=Yn*Math.PI*.55;Lt.push([ut*(.78+Math.sin(Bn)*.7),.3+ut*(1-Math.cos(Bn))*.55+Math.sin(Yn*9)*.006])}let[Pt,Ht]=Lt[Lt.length-1],[qt,zt]=Lt[Lt.length-3],Qt=Pt-qt,Ue=Ht-zt,ke=Math.hypot(Qt,Ue),Ge=Qt/ke,Ee=Ue/ke,ee=.16,tn=[[Pt-Ge*ee-Ee*ee*.6,Ht-Ee*ee+Ge*ee*.6],[Pt,Ht],[Pt-Ge*ee+Ee*ee*.6,Ht-Ee*ee-Ge*ee*.6]];A.push({pts:Lt,w:.055},{pts:tn,w:.055})},st=.2,lt=.72,Mt=1.36,Et=sn&&Jn("rotate-hint",-1.4,-.52,2.8,1.1),Ft=sn&&Jn("mouse-draw",-st,lt,2*st,Mt-lt);if(Et?Et.forEach(ut=>A.push({pts:ut,w:.055})):(Q(-1),Q(1)),Ft)Ft.forEach(ut=>A.push({pts:ut,w:.055}));else{for(let ut of[-1,1]){let Lt=[];for(let Pt=0;Pt<=16;Pt++){let Ht=-Math.PI/2+ut*(Pt/16)*Math.PI,qt=Math.cos(Ht),zt=Math.sin(Ht),Qt=zt<0?lt+st:Mt-st;Lt.push([qt*st*-ut*-1*ut,Qt+zt*st])}A.push({pts:Lt,w:.055})}A.push({pts:[[0,lt],[0,lt+.22]],w:.055*.8},{pts:[[-st,lt+.24],[st,lt+.24]],w:.055*.8});for(let ut=0;ut<4;ut++)A.push({pts:[[-st+.03+ut*.035,lt+.2],[-.02,lt+.04+ut*.03]],w:.025})}let ne=ze(A,{seed:93,a:.95,color:"#be4632"}),te=.17/.3;return ne.group.scale.setScalar(te),ne.group.position.copy(Be).add(new P(Re*.96-zs.width/2,.014,jt/2-.9-.17-.4-1.36*te)),ne.group.visible=!1,s.add(ne.group),{sk:ne,seen:!1,on:!1,t0:-1,ink:0}})();function uo(I,A){let H=Ji;Rt.drag&&Rt.drag.moved&&(H.seen=!0);let Q=!H.seen&&Wt&&at.state==="open"&&J===0&&!ue;Q&&!H.on&&(H.on=!0,H.t0=I+2600),Q||(H.on=!1),H.ink+=((H.on&&I>H.t0?1:0)-H.ink)*Math.min(1,A*(H.on?6:1.6)),H.on&&H.sk.draw(Kn(0,1,(I-H.t0)/1800)),H.sk.ink(H.ink*.9),H.sk.group.visible=H.ink>.01}let fo=new Map,dr=null,Ki=1,po=0;function Hs(I){if(J=I,it(I,Rt.base),Rt.yaw=0,Rt.pitch=0,vt(),ue){ue=0,je=0,Ve.visible=!1,ge&&(ge.visible=!0);let Q=dt();i.flyTo(Q.pos,Q.target,1,0)}Zt=C.leftPage(I),R=performance.now(),C.group.visible||C.update(ho);let A=new Set(Rt.holders.filter(Q=>Q.visible));C.setSpread(I);let H=Rt.holders.find(Q=>Q.visible&&!A.has(Q));H&&fo.set(I,H),dr=fo.get(I)||H||dr,Xt(I,!C.group.visible),C.group.visible=!0}let Nn=document.createElement("div");Nn.id="reading-ui",Nn.innerHTML='<button class="prev" aria-label="previous"></button><button class="next" aria-label="next"></button>',Nn.querySelector(".prev").appendChild(oe("<",26,{seed:31,weight:1.8}).svg),Nn.querySelector(".next").appendChild(oe(">",26,{seed:37,weight:1.8}).svg),document.body.appendChild(Nn),Nn.querySelector(".prev").addEventListener("click",()=>pe(-1)),Nn.querySelector(".next").addEventListener("click",()=>pe(1));let rh=[["concept",null],["name vs nature",1],["public buildings as enclosed public spaces",3],["agents of experience",5],["senseless requisites",7],["inclusion through indifference",9],["thresdoesn\u2019thold",11],["cities for who?",13],["accessibility vs relevancy",17],["\u201Cperekhadnoi\u201D",21],["bellinzona bathhouse",23],["bundle space",25],["project",null],["sakanela street library",29],["swing, swept",31],["in remembrance",33],["new path unlocked",35],["masterplan",37],["pulling the curtains",39],["hill climb",41],["program breakdown",43],["section 1-1",45],["bibliography",47]],ji=()=>Math.max(.74,Math.min(1,innerHeight/960)),bs=document.createElement("nav");bs.className="bs-bar",bs.setAttribute("aria-label","pages"),Nn.appendChild(bs);let mo=(I,A,H,Q,st)=>{let lt=document.createElement("button");return lt.type="button",lt.className=H,lt.setAttribute("aria-label",Q),lt.appendChild(oe(I,A,{seed:st}).svg),bs.appendChild(lt),lt},oh=mo("\u2190 back",Math.round(15*ji()),"bs-prev","previous page",141),go=document.createElement("div");go.className="bs-tally",bs.appendChild(go);let wa=mo("next \u2192",Math.round(15*ji()),"bs-next","next page",143),w=mo("contents",Math.round(12*ji()),"bs-tocb","contents",145),F=document.createElement("div");F.className="bs-toc",F.setAttribute("aria-label","contents"),Nn.appendChild(F);let K=null;rh.forEach(([I,A],H)=>{if(A===null){K=document.createElement("ol"),F.appendChild(K);let lt=document.createElement("li");lt.className="hd",lt.appendChild(oe(I,Math.round(11*ji()),{seed:150+H,color:"#8a847a"}).svg),K.appendChild(lt);return}let Q=document.createElement("li"),st=document.createElement("button");st.type="button",st.className="ch",st.setAttribute("aria-label",`${I}, page ${A}`),st.appendChild(oe(`${I}  ${A}`,Math.round(12*ji()),{seed:160+H}).svg),st.addEventListener("click",()=>{if(F.classList.remove("on"),at.state==="open")if(Wt){let lt=xn(A+3);lt!==null&&lt!==J&&Hs(lt)}else{let lt=Ie(A+3);lt!==null&&Je(lt)}}),Q.appendChild(st),K.appendChild(Q)}),oh.addEventListener("click",()=>pe(-1)),wa.addEventListener("click",()=>pe(1)),w.addEventListener("click",()=>F.classList.toggle("on")),addEventListener("pointerdown",I=>{F.classList.contains("on")&&!F.contains(I.target)&&!w.contains(I.target)&&F.classList.remove("on")});let q=null;i.renderer.domElement.addEventListener("pointerdown",I=>{I.pointerType!=="mouse"&&at.state==="open"&&!Wt&&(q={x:I.clientX,y:I.clientY,t:performance.now()})}),i.renderer.domElement.addEventListener("pointerup",I=>{if(!q)return;let A=I.clientX-q.x,H=I.clientY-q.y,Q=performance.now()-q.t<600;q=null,Math.abs(A)>40&&Math.abs(A)>Math.abs(H)?pe(A<0?1:-1):Math.hypot(A,H)<12&&Q&&pe(I.clientX>innerWidth/2?1:-1)}),addEventListener("keydown",I=>{at.state==="open"&&(I.key==="ArrowRight"&&pe(1),I.key==="ArrowLeft"&&pe(-1))});let $=new P;function Tt(){return C||!window.ThesisSpreads||(C=window.ThesisSpreads.createSpreadDeck(xs,{fov:e.fov,aspect:e.aspect}),C.group.scale.setScalar(rn),C.group.visible=!1,s.add(C.group),C.group.traverse(I=>{I.isMesh&&I.geometry.parameters&&Math.abs(I.geometry.parameters.width-.706)<1e-4&&(ge=I)}),ge&&ga(ge.material),Rt.holders=C.group.children.filter(I=>I.isGroup&&I!==(ge&&ge.parent))),C}let Ot=i.project.pageCount||52,xt=I=>!!(window.THESIS_PAGES&&window.THESIS_PAGES[I-1]),Nt=()=>{let I=0;for(let A=1;A<=Ot;A++)xt(A)&&I++;return I},Vt=()=>[1,3,4,5,6].every(xt),Jt=document.createElement("div");Jt.id="load-note",document.body.appendChild(Jt);let me=(I,A)=>new Promise(H=>{(function Q(){if(I()||at.state==="cancel"){Jt.classList.remove("show"),H();return}let st=i.downloads.status(),lt=Et=>(Et/1e6).toFixed(1),Mt=`loading ${A} \xB7 ${lt(st.got)} / ${lt(st.total)} mb`;Jt.dataset.t!==Mt&&(Jt.dataset.t=Mt,Jt.textContent="",Jt.appendChild(oe(Mt,9,{seed:41,color:"#55524c"}).svg)),Jt.classList.add("show"),setTimeout(Q,150)})()});async function kt(I){if(at.state!=="idle")return;if(r&&I===f){I.jolt=1;return}i.downloads.first();let A=()=>I===f?Nt()===Ot&&i.downloads.status().done&&!!window.ThesisSpreads:Vt();if(!A()){at.state="wait",await me(A,I===f?"interactive":"pdf");let Q=at.state==="cancel";if(at.state="idle",Q||!A())return}if(Ut=I,D=I===f?Y:z,document.body.classList.add("reading"),I===f&&Tt()){at.state="in",J=0,Wt=!0;let Q=dt();await i.flyTo(Q.pos,Q.target,2.6,3),at.state="open",Hs(0);return}at.state="in",J=0,ot(0),N.forEach((Q,st)=>Q&&setTimeout(()=>j(Q),120+st*40)),I.holder.updateMatrixWorld(!0),I.holder.getWorldPosition($),$.y=t.y+a,I===d&&($.x-=g*s.getWorldScale(new P).x);let H=fe();await i.flyTo(H.pos,H.target,1.5,0),at.state="open",pt()&&Bt(O(0)?-1:1)}function fe(){let I=Math.tan(Ln.degToRad(e.fov/2)),A=Math.max(ui/2/.9/I,di/.92/(I*e.aspect));return{pos:$.clone().add(new P(0,A,.002)),target:$.clone()}}function Je(I){if(mt||at.state!=="open"||Wt||I===J)return;let A=I>J?1:-1,H=Ut.bk;A>0?(Z(H.front,j(V(J))),Z(H.back,j(O(I),!0)),Z(H.sides[1].plane,j(V(I)))):(Z(H.front,j(V(I))),Z(H.back,j(O(J),!0)),Z(H.sides[-1].plane,j(O(I)))),pt()&&Bt(O(I)?-1:1),H.leaf.visible=!0,mt={dir:A,to:I,start:performance.now()}}let Pe=[[89.5,1],[108.5,3],[127.5,5],[146.5,7],[165.5,9],[184.5,11],[203.5,13],[222.5,17],[241.5,21],[260.5,23],[279.5,25],[323.2,29],[342.2,31],[361.2,33],[380.2,35],[399.2,37],[418.2,39],[437.2,41],[456.2,43],[475.2,45],[512,47]].map(([I,A])=>({f:(I+5)/595.28,pdf:A+3})),Ie=I=>{let A=N.indexOf(I);return A<0?null:A%2?(A+1)/2:A/2},xn=I=>{let A=null;for(let H=0;H<=D.max();H++){let Q=O(H);if(Q===I)return H;Q&&Q<I&&(A=H)}return A},Ct=null,Xe=document.createElement("div");Xe.id="toc-line",document.body.appendChild(Xe);let _e=document.createElement("div");_e.id="page-tally",go.appendChild(_e);function Bi(I){if(Ct=null,!xe(37)||at.state!=="open"||mt)return null;if(Wt){if(ue||Zt!==null||!Me.visible||Te.uniforms.reveal.value<.6||O(J)!==3)return null;let A=I.intersectObject(Me)[0];if(!A||!A.uv)return null;let H=1-A.uv.y,Q=Pe.find(st=>Math.abs(st.f-H)<.017);return Q&&A.uv.x>.08&&A.uv.x<.95&&(Ct={e:Q,pl:Me,sd:0}),Ct}for(let A of[1,-1]){let H=Ut.bk.sides[A].plane;if((A>0?V(J):O(J))!==3)continue;let st=I.intersectObject(H)[0];if(!st||!st.uv)continue;let lt=1-st.uv.y,Mt=Pe.find(Et=>Math.abs(Et.f-lt)<.017);Mt&&st.uv.x>.08&&st.uv.x<.95&&(Ct={e:Mt,pl:H,sd:A})}return Ct}function Rn(){if(!Ct){Xe.classList.remove("show");return}let I=Ct.pl,A=I.geometry.parameters,H=(.5-Ct.e.f)*A.height-.004*A.height,Q=Ct.sd*A.width/2,st=I===Me?.002:no*.8+.006,lt=new P(Q-.42*A.width,H,st),Mt=new P(Q+.44*A.width,H,st);I.localToWorld(lt),I.localToWorld(Mt),lt.project(e),Mt.project(e);let Et=(lt.x*.5+.5)*innerWidth,Ft=(-lt.y*.5+.5)*innerHeight,ne=(Mt.x*.5+.5)*innerWidth,te=Math.round(Math.abs(ne-Et));if(Xe.dataset.w!==String(te)){Xe.dataset.w=te,Xe.textContent="";let ut=[];for(let Lt=0;Lt<=14;Lt++)ut.push([Lt/14*te,Math.sin(Lt*1.7)*1.2+Lt/14*1.5]);Xe.appendChild(qn([{pts:ut},{pts:ut.slice(8).map(([Lt,Pt])=>[Lt,Pt+2.2])}],{width:te,height:6,weight:1.3,color:"#be4632",seed:5}).svg)}Xe.style.transform=`translate(${Math.min(Et,ne).toFixed(1)}px, ${Ft.toFixed(1)}px)`,Xe.classList.add("show")}let fr=(()=>{let I=document.createElement("div");I.id="toc-click",document.body.appendChild(I);let A=200,H=74,Q=4,st=document.createElement("div"),lt=oe("click!",22,{seed:73,weight:2.1,color:"#be4632"});lt.svg.style.left="0px",lt.svg.style.top=`${Q}px`,st.appendChild(lt.svg);let Mt=qn(qi(lt.width+12,Q+18,A-4,H-10,77),{width:A,height:H,pad:0,weight:1.7,color:"#be4632",seed:79});st.appendChild(Mt.svg);let Et=document.createElement("div"),Ft=oe("jump",22,{seed:73,weight:2.1,color:"#be4632"});Ft.svg.style.left=`${A-Ft.width}px`,Ft.svg.style.top=`${Q}px`,Et.appendChild(Ft.svg);let ne=qn(qi(A-Ft.width-12,Q+18,4,H-10,77),{width:A,height:H,pad:0,weight:1.7,color:"#be4632",seed:79});Et.appendChild(ne.svg),I.append(st,Et);let te=document.createElement("div");te.id="next-note",document.body.appendChild(te);let ut=oe("next",22,{seed:75,weight:2.1,color:"#be4632"}),Lt=150,Pt=130;ut.svg.style.left="0px",ut.svg.style.top=`${Pt-34}px`,te.appendChild(ut.svg);let Ht=qn(qi(ut.width*.75,Pt-40,Lt-8,6,83),{width:Lt,height:Pt,pad:0,weight:1.7,color:"#be4632",seed:85});return te.appendChild(Ht.svg),te.style.width=`${Lt}px`,te.style.height=`${Pt}px`,I.style.width=`${A}px`,I.style.height=`${H}px`,{el:I,L:st,Rt:Et,v:{L:[lt,Mt],R:[Ft,ne]},BW:A,BH:H,t0:0,on:!1,nx:te,nv:[ut,Ht],NW:Lt,NH:Pt}})();function ki(I){let A=fr,H=!pt()&&Ut===d&&!Wt&&!mt&&V(J)===3,Q=Wt&&!ue&&Zt===null&&Me.visible&&O(J)===3&&Te.uniforms.reveal.value>.6,st=xe(37)&&!r&&at.state==="open"&&(H||Q);if(st&&!A.on&&(A.on=!0,A.t0=I+350,A.inter=Q,A.L.style.display=Q?"none":"",A.Rt.style.display=Q?"":"none"),!st&&A.on&&(A.on=!1),!A.on){A.el.style.opacity!=="0"&&(A.el.style.opacity="0"),A.nx.style.opacity!=="0"&&(A.nx.style.opacity="0");return}if(A.inter){let Ee=Nn.querySelector(".next").getBoundingClientRect(),ee=(I-A.t0)/1e3-.9;A.nv[0].draw(Mi(ee/.5)),A.nv[1].draw(Mi((ee-.4)/.45)),A.nx.style.opacity=ee>0?"0.85":"0",A.nx.style.transform=`translate(${(Ee.left+Ee.width/2-A.NW+4).toFixed(1)}px, ${(Ee.bottom+14).toFixed(1)}px)`}else A.nx.style.opacity!=="0"&&(A.nx.style.opacity="0");let lt=(I-A.t0)/1e3,[Mt,Et]=A.inter?A.v.R:A.v.L;Mt.draw(Mi(lt/.6)),Et.draw(Mi((lt-.45)/.45)),A.el.style.opacity=lt>0?"0.85":"0";let Ft=A.inter?Me:Ut.bk.sides[1].plane,ne=Ft.geometry.parameters,te=Pe[2],ut=A.inter?.002:no*.8+.006,Lt=A.inter?0:ne.width/2,Pt=A.inter?1:-1,Ht=new P(Lt+Pt*.47*ne.width,(.5-te.f)*ne.height-.004*ne.height,ut),qt=new P(Lt-Pt*.47*ne.width,Ht.y,ut);Ft.localToWorld(Ht),Ft.localToWorld(qt),Ht.project(e),qt.project(e);let zt=(Ht.x*.5+.5)*innerWidth,Qt=(-Ht.y*.5+.5)*innerHeight,Ue=(qt.x*.5+.5)*innerWidth,ke=Math.max(.6,Math.min(1.6,Math.abs(Ue-zt)/400)),Ge=A.inter?zt:zt-A.BW*ke;A.el.style.transform=`translate(${Ge.toFixed(1)}px, ${(Qt-(A.BH-10)*ke).toFixed(1)}px) scale(${ke.toFixed(3)})`}let Qi=(I,A,H,Q)=>I.some(st=>st.some((lt,Mt)=>{let Et=st[Mt-1];if(!Et)return Math.hypot(lt[0]-A,lt[1]-H)<Q;let Ft=lt[0]-Et[0],ne=lt[1]-Et[1],te=Ft*Ft+ne*ne||1,ut=Math.max(0,Math.min(1,((A-Et[0])*Ft+(H-Et[1])*ne)/te));return Math.hypot(Et[0]+Ft*ut-A,Et[1]+ne*ut-H)<Q})),Se=(()=>{let I=document.createElement("div");I.id="hover-note",document.body.appendChild(I);let A=300,H=210,Q=oe("hover",30,{seed:87,weight:2.1,color:"#be4632"});Q.svg.style.left="0px",Q.svg.style.top=`${H-52}px`,I.appendChild(Q.svg);let st=qi(Q.width*.72,H-52,A-6,6,89),lt=st.map(Ft=>Ft.pts),Mt=qn(st,{width:A,height:H,pad:0,weight:1.9,color:"#be4632",seed:91});I.appendChild(Mt.svg),I.style.width=`${A}px`,I.style.height=`${H}px`;let Et={el:I,word:Q,ar:Mt,W:A,H,on:!1,t0:0,seen:!1,first:-1};return addEventListener("pointermove",Ft=>{if(!Et.on||Et.seen)return;let ne=I.getBoundingClientRect(),te=ne.width/A,ut=(Ft.clientX-ne.left)/te,Lt=(Ft.clientY-ne.top)/te,Pt=Q.svg.getBoundingClientRect();(Ft.clientX>Pt.left-6&&Ft.clientX<Pt.right+6&&Ft.clientY>Pt.top-6&&Ft.clientY<Pt.bottom+6||Qi(lt,ut,Lt,12/te))&&(Et.seen=!0)},{passive:!0}),Et})();function yn(I){let A=Se;ue&&Wt&&(A.seen=!0);let H=Wt&&at.state==="open"&&!mt&&!!Eu();H&&A.first<0&&(A.first=J);let Q=xe(37)&&!r&&!A.seen&&H&&!ue&&J===A.first;if(Q&&!A.on&&(A.on=!0,A.t0=I+500),!Q&&A.on&&(A.on=!1),!A.on){A.el.style.opacity!=="0"&&(A.el.style.opacity="0");return}let st=(I-A.t0)/1e3;A.word.draw(Mi(st/.6)),A.ar.draw(Mi((st-.45)/.45)),A.el.style.opacity=st>0?"0.9":"0";let lt=ge.geometry.parameters,Mt=new P(-lt.width*.56,-lt.height*.56,.002),Et=new P(-lt.width*.56,lt.height*.56,.002);ge.localToWorld(Mt),ge.localToWorld(Et),Mt.project(e),Et.project(e);let Ft=(Mt.x*.5+.5)*innerWidth,ne=(-Mt.y*.5+.5)*innerHeight,te=(-Et.y*.5+.5)*innerHeight,ut=Math.max(.55,Math.min(1.25,Math.abs(ne-te)/260));A.el.style.transform=`translate(${(Ft-(A.W-6)*ut).toFixed(1)}px, ${(ne-6*ut).toFixed(1)}px) scale(${ut.toFixed(3)})`}let Qn="";function qe(){let I=xe(37)&&at.state==="open",A="";if(I)if(Wt)A=`${J+1} / ${D.max()+1}`;else{let H=O(J),Q=V(J);A=`${(ct<0?H:ct>0?Q:Q||H)||1} / ${Ot}`}A!==Qn&&(Qn=A,_e.textContent="",A&&_e.appendChild(oe(A,Math.round(13*ji()),{seed:43,color:"#6d685f"}).svg)),_e.classList.toggle("show",!!A)}function dn(){C&&(C.group.visible=!1),Wt=!1,Zt=null,Me.visible=!1,k=!1,je=0,ue=0,Ve.visible=!1}async function Ei(){at.state="out",ct=0,dn(),document.body.classList.remove("reading"),Ut.bk.leaf.visible=!1,mt=null,await i.flyTo(_o.pos,_o.target,1.5,0),at.state="idle"}let fn=null,_o={lift:0,dur:1.7,get target(){return t.clone().add(new P(0,0,o()?-.2:-.3))},get pos(){let I=Math.tan(Ln.degToRad(e.fov/2)),A=I*e.aspect,H=o()?Math.max(10.2/I,3.9/A):Math.max(5.4/I,8.6/A);return this.target.add(new P(0,H,H*.02))}},vu=performance.now(),ah=0,Mu=new P,Su=new Ze,lh=new P,Lp=new Ze().setFromEuler(new ti(-Math.PI/2,0,0)),bu=new P;function Eu(){return ge&&ge.parent.visible&&ge.material.opacity>.6&&ge.material.map}function Dp(I){Wt&&at.state==="open"&&!(Rt.drag&&Rt.drag.moved)?(At.setFromCamera(Qe,e),ue?k=je<.95||Ve.visible&&At.intersectObject(Ve).length>0:k=je<.05&&!!Eu()&&At.intersectObject(ge).length>0):k=!1;let A=k?1:0;if(je+=(A-je)*Math.min(1,I*2.5),A!==ue){ue=A;let st=A?Yt():dt();i.flyTo(st.pos,st.target,1,0)}let H=1-Kn(.05,.6,je);if(H<.999)for(let st of C.group.children)st.traverse(lt=>{if(!(lt===ge||!lt.material))for(let Mt of Array.isArray(lt.material)?lt.material:[lt.material])Ne.has(Mt)||(Ne.set(Mt,Mt.opacity),Mt.transparent||(Mt.transparent=!0,Mt.needsUpdate=!0),Mt.opacity*=H)});if(je<.003||!ge){Ve.visible=!1,ge&&(ge.visible=!0);return}ge.updateMatrixWorld(!0),ge.matrixWorld.decompose(Mu,Su,lh),bu.copy(Be).add(new P(Re/2,.05,0)).applyMatrix4(s.matrixWorld);let Q=Vc(je);Ve.position.lerpVectors(Mu,bu,Q),Ve.quaternion.slerpQuaternions(Su,Lp,Q),Ve.scale.setScalar(lh.y+(jt-lh.y)*Q),on.map=ge.material.map,on.opacity=ge.material.opacity,on.needsUpdate=on.userData.m!==on.map,on.userData.m=on.map,Ve.visible=!0,ge.visible=!1}return{object:s,view:_o,onPaper:!0,cursor(){return!Wt||at.state!=="open"?null:Rt.drag?"rotate":k||ue||fn==="toc"?null:"rotate"},busy:()=>performance.now()-_<1200,resize(){if(xe(28))if(y(),at.state==="open")if(Wt){let I=ue?Yt():dt();i.flyTo(I.pos,I.target,.35,0)}else if(pt())Bt(ct||(O(J)?-1:1));else{ct=0;let I=fe();i.flyTo(I.pos,I.target,.35,0)}else at.state==="idle"&&i.flyTo(_o.pos,_o.target,.35,0)},enter(){E=performance.now(),T=!0},leave(){_=performance.now(),T=!1},back(){return at.state==="wait"?(at.state="cancel",!1):at.state==="open"?(Ei(),!0):at.state!=="idle"&&at.state!=="cancel"},hover(I){if(fn=null,at.state==="open"&&Wt)return!k&&Bi(I)?(fn="toc",!0):k;if(at.state==="open")return Bi(I)?(fn="toc",!0):(I.intersectObject(Ut.bk.sides[1].plane).length?fn="next":I.intersectObject(Ut.bk.sides[-1].plane).length&&(fn="prev"),!!fn);if(at.state!=="idle"||!T||performance.now()-E<1600)return!1;for(let A of u)!(r&&A===f)&&I.intersectObject(A.hit).length&&(fn=A);return!!fn},click(I){if(this.hover(I),Wt&&fn==="toc"&&Ct&&!r){let A=xn(Ct.e.pdf);Ct=null,A!==null&&A!==J&&Hs(A);return}if(!(Wt||r&&at.state==="open")){if(r&&at.state==="idle"&&I.intersectObject(f.hit).length){f.jolt=1;return}if(fn==="toc"&&Ct){let A=Ie(Ct.e.pdf);if(Ct=null,A!==null)return Je(A)}if(fn==="next")return pe(1);if(fn==="prev")return pe(-1);if(fn===d||fn===f)return kt(fn)}},update(I,A,H){let Q=Math.min(.1,(A-vu)/1e3);vu=A,ho=I;let st=at.state==="in"||at.state==="open"?1:0;at.r+=(st-at.r)*Math.min(1,Q*2.2);let lt=at.r;if(be+=((Wt?1:0)-be)*Math.min(1,Q*3),Wt&&Zt!==null){let ut=Me.visible?Mi((A-R)/400):1;Te.uniforms.fade.value=1-ut,ut>=1&&(Te.uniforms.map.value=j(Zt),Zt=null,$t=A+250,Te.uniforms.fade.value=1,Me.visible=!0)}if(Me.visible&&Zt===null&&(Te.uniforms.reveal.value=Mi((A-$t)/3200)),Wt||(Me.visible=!1),Ea(A,Q),uo(A,Q),C&&C.group.visible){let ut=G.dur?Vc(Mi((A-G.t0)/G.dur)):1;C.group.rotation.y=G.v+(G.to-G.v)*ut,C.group.position.lerpVectors(G.p0,G.p1,ut),C.group.scale.setScalar(G.s0+(G.s1-G.s0)*ut)}let Mt=(A-E)/1e3,Et=(A-_)/1e3,Ft=1-Kn(0,.55,lt);if(T){let ut=Kn(.15,.75,Mt),Lt=1-.25*Math.abs(Math.sin(Mt*47))*(ut>0&&ut<1?1:0);i.markInk?.((1-ut)*Lt,1-ut),u.forEach((Pt,Ht)=>{let qt=.85+Ht*.35,zt=H.hovered&&fn===Pt?1:0;Pt.k+=(zt-Pt.k)*.1;let Qt=(.78+.22*Pt.k)*(Ht?M:1);Pt.book.draw(Kn(qt,qt+1.1,Mt)*Ft),Pt.book.ink(Qt),Pt.tree?.draw(Kn(qt+.9,qt+1.9,Mt)*Ft),Pt.tree?.ink(Qt),Pt.label.draw(Kn(qt+.8,qt+1.5,Mt)*Ft),Pt.label.ink(Qt),Pt.tag?.draw(Kn(qt+1.3,qt+1.9,Mt)*Ft),Pt.wash.material.opacity=Pt.k*Ft,Pt.sk.scale.setScalar(1+.015*Pt.k),Pt.jolt=Math.max(0,Pt.jolt-Q*2.2)}),b.opacity=.85*Kn(2.9,3.5,Mt)*Ft*M}else{let ut=Kn(0,.45,Et);i.markInk?.(Kn(.35,.8,Et),Kn(.35,1.1,Et)),u.forEach(Lt=>{Lt.book.draw(1-ut),Lt.tree?.draw(1-ut),Lt.label.draw(1-ut),Lt.tag?.draw(1-ut),Lt.wash.material.opacity=0}),b.opacity*=.8}let ne=Ut===d&&!pt()&&(mt?mt.to===0:J===0)?1:0;B=at.state==="open"?B+(ne-B)*Math.min(1,Q*5):ne;let te=Vc(Mi(B));g=-di/2*te;for(let ut of u){let Lt=ut===Ut&&Ut!==f?lt:0,Pt=ut===d?te:0;ut.holder.position.set(0,a,o()?-1:0),ut.holder.rotation.x=-Math.PI/2,ut.spin.rotation.set(0,0,0),ut.bk.setOpen(.015),ut.bk.setStack(0),ut.bk.setInk(.15*Kn(.4,1,Lt));let Ht=ut===Ut&&mt&&(J===0||mt.to===0)&&ut===d&&!pt();for(let qt of[-1,1])ut.bk.sides[qt].plane.material.opacity=Kn(.45,1,Lt)*(qt<0?Ht?0:1-Pt:1);ut.bk.sides[-1].pivot.visible=Pt<.98,ut.holder.scale.setScalar(1),ut.holder.visible=Lt>.4}ah+=Q;{let ut=[],Lt=[];for(let Pt=0;Pt<3;Pt++){let Ht=.5+Pt*.12,qt=ah*Ht+Pt*2.1,zt=.7+Pt*.35,Qt=.3+Math.sin(qt)*zt*1.3,Ue=m+Math.cos(qt)*zt*.7,ke=Math.cos(qt),Ge=-Math.sin(qt)*.55,Ee=Math.hypot(ke,Ge),ee=ke/Ee,tn=Ge/Ee,en=-tn,Yn=ee,Bn=.1+Math.sin(ah*(8+Pt)+Pt)*.08,mi=.22;p?ma(p.map(([Ta,Np])=>{let wu=Np*Bn/.1;return[Qt+en*Ta*2*mi-ee*wu*mi*2,Ue+Yn*Ta*2*mi-tn*wu*mi*2]}),.05,.02,ut,Lt,!1):ma([[Qt+en*mi-ee*Bn,Ue+Yn*mi-tn*Bn],[Qt,Ue],[Qt-en*mi-ee*Bn,Ue-Yn*mi-tn*Bn]],.05,.02,ut,Lt,!1)}x.setAttribute("position",new Fe(ut,3)),x.setAttribute("grain",new Fe(Lt,2))}if(y(),Nn.classList.toggle("show",at.state==="open"),at.state!=="open"&&F.classList.remove("on"),at.state!=="open"&&(Ct=null),Rn(),qe(),ki(A),yn(A),mt){let ut=Ut.bk,Lt=Mi((A-mt.start)/750),Pt=Vc(Lt),Ht=ut.open,qt=mt.dir>0?Ht:-Math.PI-Ht,zt=mt.dir>0?-Math.PI-Ht:Ht;ut.leaf.rotation.y=qt+(zt-qt)*Pt,ut.leaf.position.z=uv+Math.sin(Math.PI*Pt)*.05,Lt>=1&&(J=mt.to,ot(J),ut.leaf.visible=!1,mt=null)}if(C&&C.group.visible){Fi(Q),Ne.forEach((Lt,Pt)=>{Pt.opacity=Lt}),Ne.clear(),C.update(I,e,{width:innerWidth,height:innerHeight});let ut=Rt.drag&&Rt.drag.moved||Rt.q.angleTo(Rt.want)>.01;if(ut&&(po=A),Ki+=((ut||A-po<350?0:1)-Ki)*Math.min(1,Q*(ut?8:1.5)),Ki<.999)for(let Lt of C.group.children)!Lt.isGroup&&Lt.material&&(Lt.material.opacity*=Ki);Dp(Q)}}}}var Yf="#2e2d30",$0="#f6f3ec";function ar(i,t=32,e=32){let n=`<svg xmlns='http://www.w3.org/2000/svg' width='${t}' height='${e}' viewBox='0 0 ${t} ${e}'><g fill='none' stroke='${Yf}' stroke-linecap='round' stroke-linejoin='round'>${i}</g></svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(n)}`}var vs=(i,t=1.4)=>`<path d='${i}' stroke-width='${t}'/><path d='${i}' stroke-width='${(t*.55).toFixed(2)}' stroke-opacity='.5' transform='translate(.6 -.4)'/>`,mv=ar(`<path d='M7.9 24.1 L5.8 21.9 L19.3 8.5 L23.5 12.7 L10.1 26.2 Z' fill='${$0}' stroke='none'/>`+vs("M3 29 L5.8 21.9 M3 29 L10.1 26.2 M5.8 21.9 L19.3 8.5 M10.1 26.2 L23.5 12.7 M5.8 21.9 L10.1 26.2 M19.3 8.5 L23.5 12.7 L26.4 9.9 L22.1 5.7 L19.3 8.5 M8 23.9 L21.4 10.6")+`<path d='M3 29 L4.6 25.8 L6.2 27.4 Z' fill='${Yf}' stroke-width='.8'/>`),Gc="M5 3 L5.4 24 L10 19.2 L13.6 27.6 L17 26.2 L13.4 17.8 L19.8 17.6 Z",gv=ar(`<path d='${Gc}' fill='${$0}' stroke='none'/>`+vs(Gc)),_v=ar(`<path d='${Gc}' fill='${$0}' stroke='none'/>`+vs(Gc)+vs("M2.2 4.6 L2.4 7 M5.6 0.6 L7.4 1.2 M1 1.4 L2.6 2.6",1.1),32,32),xv=ar(vs("M8.5 21.5 A9 9 0 0 1 16 7 M13.4 4.6 L16 7 L13 9.2")+vs("M23.5 10.5 A9 9 0 0 1 16 25 M18.6 27.4 L16 25 L19 22.8")+"<path d='M15 15.2 L17 16.8 M17 15.2 L15 16.8' stroke-width='1'/>"),Yi={pencil:[mv,3,29,"crosshair"],arrow:[gv,5,3,"default"],click:[_v,5,3,"pointer"],rotate:[xv,16,16,"grab"]};if(sn){let i=o=>o.map(a=>"M"+a.map(([c,l])=>`${c.toFixed(1)} ${l.toFixed(1)}`).join(" L")).join(" "),t=(o,a,c)=>{let l=Jn(o,2.5,2.5,27,27);if(!l)return c;let h=l.reduce((d,f)=>f.length>d.length?f:d,l[0]),u=h.reduce((d,f)=>a(f)>a(d)?f:d,h[0]);return[ar(vs(i(l),1.5)),Math.round(u[0]),Math.round(u[1])]},e=t("cursor-pencil",([o,a])=>a-o,null),n=t("cursor-better",([o,a])=>-(o+a),null)||t("cursor-arrow",([o,a])=>-(o+a),null);e&&(Yi.pencil=[e[0],e[1],e[2],"crosshair"]),n&&(Yi.click=[n[0],n[1],n[2],"pointer"]);let s=(()=>{let o=Jn("cursor-better",2.5,2.5,27,27);if(!o)return null;let a=o.reduce((h,u)=>u.length>h.length?u:h,o[0]),c=a.reduce((h,u)=>-(u[0]+u[1])>-(h[0]+h[1])?u:h,a[0]),l=o.filter(h=>{let u=h.map(f=>f[0]),d=h.map(f=>f[1]);return!(Math.max(...u)-Math.min(...u)<5&&Math.max(...d)-Math.min(...d)<5&&(Math.max(...u)<c[0]+1||Math.max(...d)<c[1]+1))});return[ar(vs(i(l),1.5)),Math.round(c[0]),Math.round(c[1])]})();s?Yi.arrow=[s[0],s[1],s[2],"default"]:n&&(Yi.arrow=[n[0],n[1],n[2],"default"]);let r=Jn("cursor-rotate",3,3,26,26);r&&(Yi.rotate=[ar(vs(i(r),1.5)),16,16,"grab"])}var $i={};for(let i in Yi){let[t,e,n,s]=Yi[i];$i[i]=`url("${t}") ${e} ${n}, ${s}`}function $f(i){let t=Object.keys(Yi).length;for(let e in Yi){let[n,s,r,o]=Yi[e],a=new Image;a.onload=()=>{try{let c=document.createElement("canvas");c.width=c.height=32,c.getContext("2d").drawImage(a,0,0,32,32),$i[e]=`url("${c.toDataURL("image/png")}") ${s} ${r}, ${o}`}catch{}--t===0&&i()},a.onerror=()=>{--t===0&&i()},a.src=n}}var J0={};ch(J0,{button:()=>Kf,closeEnlarged:()=>io,drawOn:()=>Jf,el:()=>Si,enlarge:()=>Ev,heading:()=>yv,line:()=>so,on:()=>xe,para:()=>vv,print:()=>Mv,rnd:()=>hn,strokes:()=>Sv,wobbleLine:()=>bv});var Si=(i,t,e,n)=>{let s=document.createElement(i);if(t&&(s.className=t),n)for(let r in n)s.setAttribute(r,n[r]);return e&&e.appendChild(s),s},Zf=(i,t,e="span")=>{let n=Si(e,"vh",t);return n.textContent=i,n},Z0="IntersectionObserver"in window?new IntersectionObserver(i=>i.forEach(t=>{if(!t.isIntersecting)return;Z0.unobserve(t.target);let e=t.target.__sk;if(!e)return;let n=performance.now(),s=t.target.__dur||700,r=o=>{let a=Math.min(1,(o-n)/s);e.draw(a),a<1&&requestAnimationFrame(r)};requestAnimationFrame(r)}),{threshold:.2}):null;function Jf(i,t=700){return!Z0||document.body.classList.contains("calm")||(i.draw(0),i.svg.__sk=i,i.svg.__dur=t,Z0.observe(i.svg)),i}var Xc=300;function so(i,t,e,n={}){let s=Si(n.tag||"div","ln "+(n.cls||""),e),r=oe(i,t,{seed:n.seed||++Xc,color:n.color,weight:n.weight});return s.appendChild(r.svg),Zf(i,s),n.draw!==!1&&Jf(r,n.dur||Math.min(1400,250+i.length*30)),s}var yv=(i,t,e,n="")=>so(i,t,e,{tag:"h2",cls:"hd "+n,weight:Math.max(1.4,t*.12)});function vv(i,t,e,n={}){let s=Si("div","para "+(n.cls||""),e),r=n.width||Math.min(640,(e.clientWidth||innerWidth)-32),o=Math.max(16,Math.floor(r/(t*.78)));return kc(i,o).forEach(c=>{so(c,t,s,{color:n.color,cls:"pl"}).querySelector(".vh")?.remove()}),Zf(i,s,"p"),s}function Mv(i,t,e,n=""){let s=Si("figure","print "+n,e),r=Si("img","",s,{src:i,alt:t,loading:"lazy",decoding:"async",draggable:"false"});return{f:s,img:r}}function Kf(i,t,e,n="",s){let r=Si("button","skb "+n,e,{type:"button","aria-label":s||i}),o=oe(i,t,{seed:++Xc});return r.appendChild(o.svg),r}function Sv(i,t,e,n={}){return qn(i.map(s=>({pts:s})),{width:t,height:e,seed:++Xc,...n})}function bv(i,t,e,n,s=hn(++Xc),r=8,o=1.2){let a=[];for(let c=0;c<=r;c++){let l=c/r;a.push([i+(e-i)*l+(s()-.5)*o,t+(n-t)*l+(s()-.5)*o])}return a}var Wc=null;function Ev(i,t,e){io();let n=Si("div","lightbox",document.body,{role:"dialog","aria-label":t}),s=Si("img","",n,{src:i,alt:t});e&&so(e,18,n,{cls:"cap"});let r=Kf("close",20,n,"lb-close"),o=()=>io();return n.addEventListener("click",o),r.addEventListener("click",o),requestAnimationFrame(()=>n.classList.add("on")),Wc=n,s}function io(){if(!Wc)return!1;let i=Wc;return Wc=null,i.classList.remove("on"),setTimeout(()=>i.remove(),250),!0}var xa=(document.currentScript&&document.currentScript.src.match(/[?&]v=([^&]+)/)||[])[1],Yc=(i,t)=>`projects/${i}/${t}${xa?`?v=${xa}`:""}`,qc={};function jf(i){return qc[i]||(qc[i]=new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=()=>{n.remove(),t()},n.onerror=()=>{n.remove(),delete qc[i],e(new Error(`could not load ${i}`))},document.head.appendChild(n)})),qc[i]}var $c=i=>jf(Yc(i.id,"picture.js")).then(()=>(window.PROJECT_PICTURES||{})[i.id],()=>{}),ya=i=>jf(Yc(i,"page.js")).then(()=>window.PROJECT_PAGES[i]);window.PAGE_KIT={kit:J0,"sketch-ui":q0};var K0=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Qf(i){let{THREE:t,anchor:e,project:n}=i,s=new t.Group,r=-1e9,o=-1e9,a=!1,c=null,l=0,h=document.getElementById("sheet");h||(h=Si("div","",document.body,{id:"sheet",role:"main",tabindex:"-1"}));let u={lift:0,dur:1.5,get target(){return e.clone()},get pos(){return e.clone().add(new t.Vector3(0,9,.002))}};async function d(){let g=r,y;try{y=await ya(n.id)}catch{y=b=>{so("this page could not load. go back and try again.",14,b)}}if(!a||r!==g)return;h.textContent="",h.scrollTop=0;let p=Si("div","sheet-in",h),m=typeof i.isMobile=="function"?i.isMobile():!!i.isMobile;c=y(p,{project:n,calm:i.calm,isMobile:m}),h.classList.add("on"),document.body.classList.add("sheet-on"),h.setAttribute("aria-label",n.fullTitle||n.title),setTimeout(()=>h.focus({preventScroll:!0}),50)}function f(){clearTimeout(l),io(),c?.dispose?.(),c=null,h.classList.remove("on"),document.body.classList.remove("sheet-on"),setTimeout(()=>{h.classList.contains("on")||(h.textContent="")},400)}return{object:s,view:u,onPaper:!0,busy:()=>performance.now()-o<1300||a&&performance.now()-r<1300,enter(){r=performance.now(),a=!0,ya(n.id).catch(()=>{}),clearTimeout(l),l=setTimeout(d,i.calm?300:1e3)},leave(){o=performance.now(),a=!1,f()},back(){return!!(io()||c?.back?.())},resize(){c?.resize?.()},update(g,y){let p=(y-r)/1e3,m=(y-o)/1e3;if(a){let x=K0(.1,.7,p),b=1-.25*Math.abs(Math.sin(p*47))*(x>0&&x<1?1:0);i.markInk?.((1-x)*b,1-x)}else i.markInk?.(K0(.35,.8,m),K0(.35,1.1,m))}}}function tp(i){let{THREE:t,scene:e,camera:n,PROJECTS:s,nameMark:r}=i,o=new t.Vector3,a=(p,m)=>(o.set(p,0,m).project(n),[(o.x*.5+.5)*innerWidth,(-o.y*.5+.5)*innerHeight]),c={},l=null,h=s.find(p=>p.id==="bundle-space"),u=s.find(p=>p.id==="golden-tooth"),d=null;if(xe(38)&&h&&u){let p=hn(3817),m=B=>(p()-.5)*B,[x,b]=i.HILL,v=[[1.2,-9.6],[6.5,-13.2],[14.5,-12.4],[22.5,-8.2],[30.6,-2.4],[35.4,6.5],[36.6,14.8],[31.5,19.4],[22.5,19.6],[16.4,16.2],[13.4,9.6],[8.6,2.6],[2.6,-3.6]],M=v.length,E=B=>{let ot=Math.floor(B),ct=B-ot,[pt,ft,Bt,pe]=[-1,0,1,2].map(at=>v[(ot+at+M)%M]);return[0,1].map(at=>.5*(2*ft[at]+(Bt[at]-pt[at])*ct+(2*pt[at]-5*ft[at]+4*Bt[at]-pe[at])*ct*ct+(3*ft[at]-pt[at]-3*Bt[at]+pe[at])*ct**3))},_=[],T=[0];for(let B=0;B<=M*60;B++)_.push(E(B/60%M)),B&&T.push(T[B-1]+Math.hypot(_[B][0]-_[B-1][0],_[B][1]-_[B-1][1]));let N=B=>{let ot=1;for(;ot<T.length-1&&T[ot]<B;)ot++;let ct=(B-T[ot-1])/(T[ot]-T[ot-1]||1);return[0,1].map(pt=>_[ot-1][pt]+(_[ot][pt]-_[ot-1][pt])*ct)},L=[],C=0,z=T[T.length-1]-1;for(;C<z;){let B=1.5+m(.4),ot=[];for(let ft=0;ft<=6;ft++){let[Bt,pe]=N(Math.min(z,C+B*ft/6));ot.push([Bt+m(.05),pe+m(.05)])}L.push({pts:ot,w:.1}),C+=B+.5;let[ct,pt]=N(Math.min(z,C));L.push({pts:[[ct-.07,pt],[ct+.07,pt+.05]],w:.13}),C+=.62}let Y=[],D=(B,ot,ct,pt,ft)=>{let Bt=[],pe=p()*6,at=Math.hypot(ct-B,pt-ot),Wt=Math.round(at*3);for(let be=0;be<=Wt;be++){let jt=be/Wt;Bt.push([x+B+(ct-B)*jt,b+ot+(pt-ot)*jt+Math.sin(jt*7+pe)*ft*Math.sin(Math.PI*Math.min(1,jt*1.6))+m(.03)])}return Bt};Y.push({pts:D(-5.2,-3.1,4.6,-1.9,.04),w:.1},{pts:D(-5.1,-2.65,4.5,-1.45,.04),w:.07});for(let B=0;B<6;B++)Y.push({pts:D(-4.9+B*.35+m(.6),-1.7+B*.72,4.5-m(.8),-.5+B*.78,.16),w:.055});let O=([B,ot])=>{let ct=B-x+.9,pt=ot-b+1.1;return ct>-1.1&&ct<1.35&&pt>-2.7&&pt<(ct<0?.65+ct*.55:.65-ct*.52)+.05},V=Y.flatMap(({pts:B,w:ot})=>{let ct=[[]];return B.forEach(pt=>O(pt)?ct[ct.length-1].length&&ct.push([]):ct[ct.length-1].push(pt)),ct.filter(pt=>pt.length>1).map(pt=>({pts:pt,w:ot}))}),[X,j]=[x-.9,b-1.1],W=(B,ot=.1)=>Z.push({pts:B.map(([ct,pt])=>[X+ct+m(.05),j+pt+m(.05)]),w:ot}),Z=[];W([[-1,-1.5],[-1,.1],[0,.65],[0,-.95],[-1,-1.5]]),W([[0,-.95],[1.25,-1.6],[1.25,0],[0,.65]]),W([[-1,-1.5],[-.56,-1.95],[0,-.95]]),W([[-.56,-1.95],[.69,-2.6],[1.25,-1.6]]);let J=[];for(let B=0;B<7;B++)J.push({pts:[[X+.12+B*.16,j+.48-B*.083],[X+.16+B*.16,j-.9-B*.083]].map(([ot,ct])=>[ot+m(.05),ct+m(.05)]),w:.13});let mt=mn("the hill",x-1.5,b+4.1,.75,{r:p,w:.07});d={parts:[[ze(L,{seed:3821,a:.6}),3.6,2.6],[ze(V,{seed:3823,a:.8}),3.2,1.2],[ze(J,{seed:3825,a:.85,color:"#d9ab2c"}),4.4,.5],[ze(Z,{seed:3827,a:.95}),4,.6],[ze(mt.strokes,{seed:3829,a:.95}),4.2,.6]],t0:performance.now(),ink:1,want:1},d.parts.forEach(([B])=>{B.draw(0),e.add(B.group)});let Ut=document.createElement("button");Ut.id="hill-hit",Ut.type="button",Ut.setAttribute("aria-label","the hill, the middle of the story"),document.body.appendChild(Ut),d.hit=Ut,Ut.addEventListener("click",()=>i.openStory("hill",6))}if(xe(7)&&!xe(38)&&h&&u){let p=hn(1207),m=[h.pos[0]+9.9,h.pos[1]+2.3],x=[u.pos[0]+.4,u.pos[1]-6.7],b=[x[0],m[1]+(x[0]-m[0])*1.2],v=V=>[(1-V)**2*m[0]+2*(1-V)*V*b[0]+V*V*x[0],(1-V)**2*m[1]+2*(1-V)*V*b[1]+V*V*x[1]],M=[],E=0,_=(()=>{let V=0,X=v(0);for(let j=1;j<=200;j++){let W=v(j/200);V+=Math.hypot(W[0]-X[0],W[1]-X[1]),X=W}return V})();for(;E<1;){let V=Math.min(1,E+.7/_),X=[];for(let j=0;j<=4;j++){let[W,Z]=v(E+(V-E)*j/4);X.push([W+(p()-.5)*.05,Z+(p()-.5)*.05])}M.push({pts:X,w:.085}),E=V+.55/_}let[T,N]=v(1),[L,C]=v(.97),z=Math.atan2(N-C,T-L);for(let V of[1,-1])M.push({pts:[[T+Math.cos(z+Math.PI+V*.5)*.7,N+Math.sin(z+Math.PI+V*.5)*.7],[T,N]],w:.085});let[Y,D]=v(.62),O=mn("same hill, a year later",Y+.9,D+.2,.42,{r:p,w:.045,gap:.42});l={line:ze(M,{seed:1209,a:.55}),note:ze(O.strokes,{seed:1211,a:.9,color:"#8a847a"}),t0:performance.now()},l.line.draw(0),l.note.draw(0),e.add(l.line.group,l.note.group)}if(xe(24)){let p=document.createElement("button");p.id="next-project",p.type="button",document.body.appendChild(p),c.next=p,p.addEventListener("click",()=>i.nextProject())}let f=null,g=null;if(xe(27)&&(f=document.createElement("button"),f.id="mail-hit",f.type="button",f.setAttribute("aria-label",`copy e-mail address ${i.EMAIL}`),document.body.appendChild(f),f.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(i.EMAIL)}catch{let v=document.createElement("textarea");v.value=i.EMAIL,document.body.appendChild(v),v.select(),document.execCommand("copy"),v.remove()}g?.el.remove();let p=document.createElement("div");p.className="copied";let m=oe("copied",14,{seed:61,color:"#be4632",weight:1.6});p.appendChild(m.svg),document.body.appendChild(p);let x=f.getBoundingClientRect();p.style.left=`${x.right+10}px`,p.style.top=`${x.top+x.height/2-12}px`,g={el:p,t:m,t0:performance.now(),w:m.width}})),xe(29)){let p=document.createElement("div");p.id="plain",p.className="vh";let m=x=>String(x).replace(/[&<>"]/g,b=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[b]);p.innerHTML=`<h1>Erekle Chkhikvadze, architect, Tbilisi</h1>
      <h2>Projects</h2><ul>${s.map(x=>`<li><button type="button" data-id="${m(x.id)}">${m(x.fullTitle||x.title)}</button>, ${m(x.kind)}, ${m(x.year)}${x.school?", "+m(x.school):""}. ${m(x.blurb)}${x.credits?" "+m(x.credits)+".":""}</li>`).join("")}</ul>
      <h2>CV</h2><p>Experience: 2025 to now, VI Studio, architect: restoration of heritage buildings, from research and scanning to design, in a Revit, Grasshopper and Rhino workflow. 2023 to 2025, AB5, architect: residential private houses, BIM in ArchiCAD. 2023 to 2025, Mozaika, 3D designer: events, showrooms and pop-ups.</p>
      <p>Education: 2019 to 2025, Free University of Tbilisi, VA[A]DS, bachelor of architecture.</p>
      <p>Main tools: Rhino, Revit, Grasshopper. Also: Agisoft Metashape, CloudCompare, Autodesk ReCap, AutoCAD, ArchiCAD, BIM, sketching, V-Ray, Lumion, SketchUp, Illustrator, Photoshop, InDesign.</p>
      <p>Languages: Georgian (native), English (fluent), Russian (fluent), German (entry).</p>
      <p>Contact: <a href="mailto:${i.EMAIL}">${i.EMAIL}</a></p>`,document.body.appendChild(p),p.querySelectorAll("button[data-id]").forEach(x=>x.addEventListener("click",()=>{let b=s.find(v=>v.id===x.dataset.id);b&&i.openProject(b)}))}if(xe(33)){let p=document.createElement("button");p.id="list-btn",p.type="button",p.setAttribute("aria-label","all projects as a list"),p.appendChild(oe("list",10,{seed:51}).svg),document.body.appendChild(p);let m=document.createElement("div");m.id="list-view",m.setAttribute("aria-hidden","true");let x=document.createElement("button");x.type="button",x.className="close",x.append(oe("\u2190",16,{seed:4,weight:1.5}).svg,oe("back to map",10,{seed:9}).svg),m.appendChild(x);let b=document.createElement("div");b.className="items",m.appendChild(b),s.forEach((E,_)=>{let T=document.createElement("button");if(T.type="button",T.className="item",E.picture){let D=new Image;D.alt="",T.appendChild(D),$c(E).then(O=>{O&&(D.src=O)})}else T.appendChild(document.createElement("span"));let N=document.createElement("div");N.className="tx",N.append(oe(E.title,20,{seed:70+_,weight:1.8}).svg,oe(`${E.kind} \xB7 ${E.year}${E.school?" \xB7 "+E.school:""}`,9,{seed:80+_,color:"#77726a"}).svg);let L=E.blurb.split(" "),C="",z=[];L.forEach(D=>{(C+" "+D).trim().length>44?(z.push(C.trim()),C=D):C+=" "+D}),C.trim()&&z.push(C.trim()),z.forEach((D,O)=>N.appendChild(oe(D,11,{seed:90+_*7+O,color:"#3a3a3e"}).svg));let Y=oe("open \u2192",10,{seed:99+_});Y.svg.classList.add("go"),N.appendChild(Y.svg),T.appendChild(N),T.setAttribute("aria-label",`${E.fullTitle||E.title}, ${E.kind}, ${E.year}`),T.addEventListener("click",()=>{M(),setTimeout(()=>i.openProject(E),250)}),b.appendChild(T)}),document.body.appendChild(m);let v=()=>{i.getMode()==="map"&&(m.classList.add("show"),m.setAttribute("aria-hidden","false"),document.body.classList.add("in-list"))},M=()=>{m.classList.remove("show"),m.setAttribute("aria-hidden","true"),document.body.classList.remove("in-list")};p.addEventListener("click",v),x.addEventListener("click",M),addEventListener("keydown",E=>{E.key==="Escape"&&m.classList.contains("show")&&M()}),c.list={btn:p,ov:m}}if(xe(35)){let p=document.getElementById("legend"),m=document.createElement("button");m.type="button",m.className="help",m.setAttribute("aria-label","show the welcome guide again"),m.title="what can I do here?",m.appendChild(oe("?",16,{seed:71,weight:1.6}).svg),(p||document.body).prepend(m),m.addEventListener("click",()=>{i.getMode()==="map"&&i.replayGuide()})}xe(2)&&i.canvas.addEventListener("pointerdown",p=>{p.pointerType!=="mouse"&&i.closeNote()});let y="";return{busy(p){return!!(d&&(p-d.t0<7500||d.ink!==d.want))||!!(l&&(p-l.t0<9e3||l.ink!==l.wantInk))||!!g},update(p){let m=i.getMode();if(d){let x=(p-d.t0)/1e3+(i.calm?20:0);d.parts.forEach(([N,L,C])=>N.draw(Math.min(1,Math.max(0,(x-L)/C)))),d.want=m==="map"?i.hovering()?.16:1:m==="cv"?i.markDim():0,d.ink+=(d.want-d.ink)*.14,Math.abs(d.ink-d.want)<.01&&(d.ink=d.want),d.parts.forEach(([N])=>{N.ink(d.ink),N.group.visible=d.ink>.001});let[b,v]=i.HILL,[M,E]=a(b-5,v-4.2),[_,T]=a(b+4.6,v+5.2);d.hit.style.display=m==="map"&&!i.hovering()?"block":"none",Object.assign(d.hit.style,{left:`${M}px`,top:`${E}px`,width:`${_-M}px`,height:`${T-E}px`})}if(l){let x=(p-l.t0)/1e3-(i.calm?-20:4.2),b=Math.min(1,Math.max(0,x/1.6));l.line.draw(b),l.note.draw(Math.min(1,Math.max(0,(x-1.2)/1)));let v=m==="map"||m==="cv"?i.markDim():0;l.wantInk=v,l.ink=l.ink==null?v:l.ink+(v-l.ink)*.12,Math.abs(l.ink-v)<.01&&(l.ink=v),l.line.ink(l.ink),l.note.ink(l.ink),l.line.group.visible=l.note.group.visible=l.ink>.001}if(c.next){let x=document.body.classList,b=i.getCurrent(),v=m==="project"&&b&&!x.contains("reading")&&!(x.contains("gt-deck")&&!x.contains("gt-last"))?`next project \xB7 ${i.nextTitle(b)}  \u2192`:"";v!==y&&(y=v,v&&(c.next.textContent="",c.next.appendChild(oe(v,11,{seed:57}).svg),c.next.setAttribute("aria-label",`next project: ${i.nextTitle(b)}`)),c.next.classList.toggle("show",!!v))}if(c.list&&c.list.btn.classList.toggle("hide",m!=="map"),f){let x=m==="cv";if(f.style.display=x?"block":"none",x){let b=r.group.position,v=i.emailZ(),M=i.emailX(),[E,_]=a(b.x+M+7.8,b.z+v-.25),[T,N]=a(b.x+M+7.8+15.5,b.z+v+1.9);Object.assign(f.style,{left:`${E}px`,top:`${_}px`,width:`${T-E}px`,height:`${N-_}px`})}}if(g){let x=(p-g.t0)/1e3;if(g.t.draw(Math.min(1,x/.35)),x>1.6){let b=Math.min(1,(x-1.6)/.6),v=b*(g.w+20)-10;g.el.style.clipPath=`polygon(${v}px -20px, ${g.w+40}px -20px, ${g.w+40}px 60px, ${v+6}px 60px, ${v-4}px 30px, ${v+5}px 10px)`,(b>=1||m!=="cv")&&(g.el.remove(),g=null)}}}}}var wv="chkh",ip=i=>"project-unlocked:"+i.id,j0=i=>{if(!i.locked)return!1;try{return localStorage.getItem(ip(i))!=="1"}catch{return!0}};function ep(i,t,e,n){let s=document.createElement("div"),r=[],o=l=>oe(l,t,{seed:1,...n}).width+8,a="";for(let l of i.split(/\s+/)){let h=a?a+" "+l:l;a&&o(h)>e?(r.push(a),a=l):a=h}a&&r.push(a),s.setAttribute("aria-label",i);let c=r.map((l,h)=>{let u=oe(l,t,{seed:(n.seed||3)+h*11,...n});return u.svg.style.display="block",s.appendChild(u.svg),u});return{el:s,sks:c}}function Tv(i,t){let e=hn(t),n=[];for(let r=0;r<=24;r++)n.push([r/24*i,3+Math.sin(r*.7+t)*.7+(e()-.5)*.9]);let s=n.map(([r,o])=>[r+(e()-.5),o+1.2+(e()-.5)*.8]).slice(2,-3);return qn([{pts:n},{pts:s,w:.6}],{width:i,height:6,weight:1.4,color:"#3a3a3e",seed:t})}function np(i,t){i.forEach(r=>r.draw(0));let e=performance.now(),n=i.length,s=r=>{let o=Math.min(1,(r-e)/t);i.forEach((a,c)=>a.draw(Math.min(1,Math.max(0,o*n-c)))),o<1&&requestAnimationFrame(s)};requestAnimationFrame(s)}function Q0(i){return new Promise(t=>{let e=Math.min(320,innerWidth-56),n=document.createElement("div");n.className="plock";let s=document.createElement("div");s.className="plock-box",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),n.appendChild(s);let r=[],o=ep(`${i.fullTitle||i.title} is private for now.`,22,e,{seed:5,weight:1.7});o.el.className="plock-title",r.push(...o.sks);let a=ep("Enter the passcode to open it.",12,e,{seed:17,color:"#6f6a62",weight:1.05});a.el.className="plock-sub",r.push(...a.sks);let c=document.createElement("form");c.className="plock-form",c.autocomplete="off";let l=document.createElement("input");l.type="password",l.setAttribute("aria-label","passcode"),l.autocapitalize="off",l.spellcheck=!1;let h=oe("passcode",13,{seed:29,color:"#a39d92",weight:1});h.svg.classList.add("plock-ph"),r.push(h);let u=document.createElement("button");u.type="submit",u.setAttribute("aria-label","open");let d=oe("open",14,{seed:31,weight:1.3}),f=qn(qi(2,8,30,8,7),{width:32,height:16,weight:1.3,seed:7});u.append(d.svg,f.svg),r.push(d,f),c.append(l,h.svg,u);let g=Tv(e,13);g.svg.classList.add("plock-rule"),r.push(g);let y=document.createElement("div");y.className="plock-err";let p=document.createElement("button");p.type="button",p.className="plock-close",p.setAttribute("aria-label","back to map");let m=oe("\u2190 back to map",11,{seed:41,color:"#55524c",weight:1.1});p.appendChild(m.svg),r.push(m),s.append(o.el,a.el,c,g.svg,y,p),document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("on")),np(r,1300),setTimeout(()=>l.focus({preventScroll:!0}),60),l.addEventListener("input",()=>{h.svg.style.visibility=l.value?"hidden":"visible"});let x=!1,b=v=>{x||(x=!0,n.classList.remove("on"),setTimeout(()=>n.remove(),350),t(v))};n.addEventListener("keydown",v=>{v.stopPropagation(),v.key==="Escape"&&b(!1)}),["pointerdown","wheel","click"].forEach(v=>n.addEventListener(v,M=>M.stopPropagation())),n.addEventListener("click",v=>{v.target===n&&b(!1)}),p.addEventListener("click",()=>b(!1)),c.addEventListener("submit",v=>{if(v.preventDefault(),l.value.trim().toLowerCase()===wv){try{localStorage.setItem(ip(i),"1")}catch{}l.blur(),b(!0)}else{l.value="",h.svg.style.visibility="visible",y.textContent="";let M=oe("wrong passcode, try again",12,{seed:Math.random()*99|0,color:"#be4632",weight:1.2});y.appendChild(M.svg),np([M],450)}})})}var tu={"bundle-space":1,"golden-tooth":13};function eu({version:i,cursors:t,leave:e,open:n,path:s="story",title:r="Bundle Space, the hill and Golden Tooth, one story in 19 scenes"}){let o=null,a=null,c=0;addEventListener("message",h=>{let u=h.data;!a||h.source!==a.contentWindow||!u||!u.story||(u.ready?(o.classList.remove("wait"),a.focus()):u.close?e():u.open&&n(u.open,u.scene))});function l(){try{let h=a.contentDocument,u=t(),d=h.createElement("style");d.textContent=`* { cursor: ${u.arrow} !important; } button:not(:disabled), button:not(:disabled) *, #stage, #stage * { cursor: ${u.click} !important; } #stage.turn, #stage.turn * { cursor: ${u.rotate} !important; }`,h.head.appendChild(d)}catch{}}return{open(h,u){clearTimeout(c),o||(o=document.createElement("div"),o.id="story",document.body.appendChild(o)),o.textContent="",o.classList.add("wait"),a=document.createElement("iframe"),a.title=r,a.addEventListener("load",l);let d=()=>{a.src=`${s}/index.html?v=${i||1}${u?`&scene=${h}`:h>1?`&from=${h}`:""}`,o.appendChild(a),document.body.classList.add("story-on")};u?d():c=setTimeout(d,850)},close(){clearTimeout(c),document.body.classList.remove("story-on");let h=a;a=null,setTimeout(()=>h?.remove(),520)}}}Xf();window.THREE=xs;addEventListener("contextmenu",i=>i.preventDefault());var jn=(window.PORTFOLIO_PROJECTS||[]).map(i=>({...i,blurb:i.description||"",pos:i.position||[0,0]})),co=xe(36)&&matchMedia("(prefers-reduced-motion: reduce)").matches;co&&document.body.classList.add("calm");var su=jn.find(i=>i.id==="bundle-space");su&&(su.booklet={order:[1,null,...Array.from({length:50},(i,t)=>t+3)]});var va=(()=>{let i=window.PORTFOLIO_FILES||{},t=jn.map(a=>a.id).filter(a=>i[a]&&i[a].length),e={};for(let a of t)e[a]={files:i[a].map(([c,l])=>({path:c,bytes:l,state:0})),got:0};let n=0,s=!1;function r(){for(let a of t){let c=e[a].files.find(l=>l.state===0);if(c)return[a,c]}return null}function o(){for(;s&&n<3;){let a=r();if(!a)return;let[c,l]=a,h=document.createElement("script");l.state=1,n++,h.src=Yc(c,l.path),h.onload=h.onerror=()=>{h.remove(),l.state=2,e[c].got+=l.bytes,n--,o()},document.head.appendChild(h)}}return{start(){s||(s=!0,o())},first(a){let c=t.indexOf(a);c>0&&(t.splice(c,1),t.unshift(a)),this.start()},status(a){let c=e[a];if(!c)return{got:0,total:0,done:!0};let l=c.files.reduce((h,u)=>h+u.bytes,0);return{got:c.got,total:l,done:c.files.every(h=>h.state===2)}}}})();setTimeout(()=>{jn.filter(i=>i.sheet).forEach(i=>ya(i.id).catch(()=>{})),xe(30)&&matchMedia("(pointer: coarse)").matches||va.start()},1200);var sp=240;function Av(){return 0}function dp(){return 0}function oo(i){let t=i*9301+49297;return()=>(t=(t*9301+49297)%233280,t/233280)}function Rv(){let e=document.createElement("canvas");e.width=e.height=2048;let n=e.getContext("2d");n.scale(2048/4096,2048/4096),n.fillStyle="#f3f0e8",n.fillRect(0,0,4096,4096);for(let o=0;o<300;o++){let a=Math.random()*4096,c=Math.random()*4096,l=100+Math.random()*500,h=n.createRadialGradient(a,c,0,a,c,l),u=Math.random()*.04;h.addColorStop(0,Math.random()<.5?`rgba(150,140,120,${u})`:`rgba(255,255,252,${u*2.5})`),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.fillRect(a-l,c-l,2*l,2*l)}for(let o=0;o<9e3;o++){let a=Math.random()*4096,c=Math.random()*4096,l=4+Math.random()*14,h=Math.random()*Math.PI;n.strokeStyle=`rgba(120,110,95,${.03+Math.random()*.05})`,n.lineWidth=.8,n.beginPath(),n.moveTo(a,c),n.quadraticCurveTo(a+Math.cos(h)*l*.5+2,c+Math.sin(h)*l*.5,a+Math.cos(h)*l,c+Math.sin(h)*l),n.stroke()}let s=document.createElement("canvas");s.width=s.height=256;{let o=s.getContext("2d"),a=o.createImageData(256,256);for(let c=0;c<a.data.length;c+=4){let l=120+Math.random()*135;a.data[c]=a.data[c+1]=a.data[c+2]=l,a.data[c+3]=14}o.putImageData(a,0,0)}{let o=document.createElement("canvas");o.width=o.height=512;let a=o.getContext("2d");a.imageSmoothingEnabled=!0,a.drawImage(s,0,0,512,512),n.fillStyle=n.createPattern(o,"repeat"),n.fillRect(0,0,4096,4096)}let r=new hs(e);return r.colorSpace=ln,r.anisotropy=4,r}var cu=document.getElementById("scene"),An=new jr({canvas:cu,antialias:!0,powerPreference:"low-power",precision:"highp",stencil:!1}),Cv=37e5,Kc=1;function hu(){let i=Math.sqrt(Cv/Math.max(1,innerWidth*innerHeight));return Math.max(.75,Math.min(devicePixelRatio||1,1.75,i)*Kc)}An.setPixelRatio(hu());An.setSize(innerWidth,innerHeight);cu.addEventListener("webglcontextlost",i=>{i.preventDefault()},!1);cu.addEventListener("webglcontextrestored",()=>{un.traverse(i=>{[].concat(i.material||[]).forEach(t=>{t.needsUpdate=!0,Object.values(t).forEach(e=>{e&&e.isTexture&&(e.needsUpdate=!0)})})}),ur()},!1);An.toneMapping=er;An.toneMappingExposure=1.4;var un=new Ys,fp=new le("#f1eee7");un.background=fp;un.fog=new qs(fp,120,260);var ce=new vn(34,innerWidth/innerHeight,.1,800),pp=matchMedia("(pointer: coarse)").matches,Ma=()=>pp||!xe(28)&&innerWidth<760,Dn={pos:new P(0,82,74),target:new P(0,0,4)},Sa=.02;function mp(){let i=innerWidth/innerHeight<.9;ce.fov=i?46:34,ce.aspect=innerWidth/innerHeight,ce.updateProjectionMatrix(),Dn.target.set(i?7:0,0,6);let t=Math.tan(Ln.degToRad(ce.fov/2)),e=t*ce.aspect,n=i?27/e:Math.max(48/e,30/t);Dn.pos.copy(Dn.target).add(new P(0,Math.cos(Sa)*n,Math.sin(Sa)*n)),un.fog.near=n+40,un.fog.far=n*3,document.body.classList.toggle("mobile",Ma())}mp();ce.position.set(0,170,40);var Pv=xe(31)&&pp&&innerWidth/innerHeight<.9;Pv&&[...jn].sort((t,e)=>t.pos[1]-e.pos[1]).forEach((t,e)=>{t.pos=[e%2?9:-1,-10+e*15]});un.add(new Ks("#fffdf7","#c9c1b2",1.6));var gp=new js("#fff6e8",2);gp.position.set(-40,60,25);un.add(gp);var _p=new De(new Mn(sp,sp).rotateX(-Math.PI/2),new Gi({color:"#ffffff",roughness:.95}));un.add(_p);var xp=new De(new Mn(3e3,3e3).rotateX(-Math.PI/2),new Gi({color:"#f3f0e8",roughness:.95}));xp.position.y=-.02;un.add(xp);_p.material.map=Rv();var yp=document.getElementById("markers"),Ss=[],rp=(i,t,e,n,s,r,o,a=40)=>{let c=[];for(let l=0;l<=a;l++){let h=l/a,u=s+h*Math.PI*2*r,d=1+o(.05)+(h>.85?(h-.85)*.25:0);c.push([i+Math.cos(u)*e*d,t+Math.sin(u)*n*d])}return c},op=(i,t,e,n,s)=>{let r=[[i,t],[e,t+s(.08)],[e+s(.08),n],[i+s(.08),n+s(.06)],[i+s(.05),t-.12]],o=[];for(let a=1;a<r.length;a++)for(let c=0;c<6;c++){let l=c/6;o.push([r[a-1][0]+(r[a][0]-r[a-1][0])*l+s(.03),r[a-1][1]+(r[a][1]-r[a-1][1])*l+s(.03)])}return o.push(r[r.length-1]),o},nu={"bundle-space":i=>[rp(-.5,.05,1,.78,2.6,1.06,i),rp(.48,-.05,.85,.82,3.6,1.04,i)],"project-2":i=>[op(-1.05,-1.25,1.05,1.25,i),op(-.62,-.85,.6,.88,i)],"project-3":i=>{let t=[];for(let e=0;e<=80;e++){let n=e/80,s=Math.cos(n*Math.PI*4);t.push([-.95*Math.sign(s)*Math.pow(Math.abs(s),.55)+i(.04),-1.4+2.8*n+i(.03)])}return t.unshift([t[0][0]-.1,t[0][1]-.15]),[t]}},ap={"bundle-space":"project-symbol-1","project-2":"project-symbol-2","project-3":"project-symbol-3"};function Iv(i,t){let e=oo(i),n=h=>(e()-.5)*h,s=new $e,r=1.25,o=[rr(.92),rr(.45)];s.userData.mats=o;let a=sn&&ap[t]&&Jn(ap[t],-1.5,-1.25,3,2.5),c=sn&&Jn("cross-"+(1+i%3),-r,-r,2*r,2*r);if(a||sn&&!nu[t]&&c){let u=a||c,d;if(a){let f=u.flat(),g=Math.max(...f.map(M=>M[0])),y=Math.max(...f.map(M=>M[1])),p=.05-g*1.45,m=.25-y*1.45,x=.28,b=.55+n(.1),v=.75+n(.1);d=u.map(M=>M.map(([E,_])=>[p+E*1.45,m+_*1.45])),d.push(...(Jn("cross-"+(1+i%3),b-x,v-x,2*x,2*x)||[]).map(M=>Object.assign(M,{small:!0})))}else d=u;for(let f of d){s.add(or(f,f.small?.11:.22,o[0],.012));let g=[n(.1),n(.1)];s.add(or(f.map(([y,p])=>[y+g[0]*(f.small?.3:1)+n(.02),p+g[1]*(f.small?.3:1)+n(.02)]),f.small?.07:.14,o[1],.014))}return s.userData.drawK=1,s}if(nu[t]){let u=nu[t](n),d=u.flat(),f=Math.max(...d.map(M=>M[0])),g=Math.max(...d.map(M=>M[1])),y=.05-f*1.45,p=.25-g*1.45,m=u.map(M=>M.map(([E,_])=>[y+E*1.45,p+_*1.45])),x=.55+n(.1),b=.75+n(.1),v=.28;m.push([[x-v,b-v+n(.05)],[x+v,b+v]],[[x+v*.9,b-v],[x-v,b+v*.9]]);for(let M of m){s.add(or(M,M.length>2?.25:.16,o[0],.012));let E=[n(.1),n(.1)];s.add(or(M.map(([_,T])=>[_+E[0]+n(.04),T+E[1]+n(.04)]),.15,o[1],.014))}return s.userData.drawK=1,s}let l=(h,u,d,f,g)=>{let y=n(.35),p=[];for(let m=0;m<=12;m++){let x=m/12,b=-(f-u),v=d-h,M=Math.hypot(b,v),E=Math.sin(Math.PI*x)*y+n(.04);p.push([h+(d-h)*x+b/M*E+g[0],u+(f-u)*x+v/M*E+g[1]])}return p};for(let[h,u,d,f]of[[-r,-r,r,r],[r,-r,-r,r]]){let g=[n(.2),n(.2)],y=[n(.2),n(.2)];s.add(or(l(h+g[0],u+g[1],d+y[0],f+y[1],[0,0]),.24,o[0],.012)),s.add(or(l(h+n(.3),u+n(.3),d+n(.3),f+n(.3),[n(.12),n(.12)]),.13,o[1],.014))}return s.userData.drawK=1,s}function vp(i,t){if(i.userData.drawK===t)return;i.userData.drawK=t;let e=i.children,n=e.length;e.forEach((s,r)=>{let o=s.geometry.attributes.position.count,a=Math.min(1,Math.max(0,t*n-r));s.geometry.setDrawRange(0,Math.floor(a*o/3)*3)})}var Lv=new ds;function Dv(i,t){let e=oo(301+t*11),n=[],s=[],r=0;n.push({pts:vi(0,r,5.6,r+.06,e,.15),w:.05}),r+=.7,s.push(...mn(i.kind,0,r,.36,{r:e,w:.045,gap:.42}).strokes),r+=.36+.75;let o=5.6;for(let d of kc(i.blurb,25)){let f=mn(d,0,r,.46,{r:e,w:.055,gap:.3});n.push(...f.strokes),o=Math.max(o,f.width),r+=.46*1.8}r+=.4;let a=new $e,c=ze(n,{seed:61+t,a:.95}),l=ze(s,{seed:71+t,a:.95,color:"#77726a"});a.add(c.group,l.group);let h=null;if(i.picture){let f=4.521315468940316;h=new De(new Mn(f,6.4).rotateX(-Math.PI/2),ga(new Gn({opacity:0}))),h.visible=!1,$c(i).then(g=>g&&Lv.load(g,y=>{y.colorSpace=ln,y.anisotropy=4,h.material.map=y,h.material.needsUpdate=!0,h.geometry.dispose();let p=y.image.width/y.image.height;h.geometry=new Mn(6.4*p,6.4).rotateX(-Math.PI/2),h.geometry.translate(6.4*p/2,.01,6.4/2),h.visible=!0,ur()})),h.geometry.translate(f/2,.01,6.4/2),h.position.z=r,h.renderOrder=1,a.add(h),r+=6.4+.55}let u=ze(mn(i.ready?"enter \u2192":"not drawn yet",0,r,.38,{r:e,w:.05,gap:.45}).strokes,{seed:81+t,a:.95,color:i.ready?void 0:"#77726a"});return a.add(u.group),r+=.38,[c,l,u].forEach(d=>d.draw(0)),a.visible=!1,un.add(a),{group:a,text:c,kind:l,cta:u,pic:h,W:o,H:r}}jn.forEach((i,t)=>{let e=Iv(31+t*13,i.symbol||i.id);e.position.set(i.pos[0],0,i.pos[1]),un.add(e);let n=oo(101+t*17),s=mn(i.title,1.9,.75,.82,{r:n,w:.075}),r=mn(xe(25)&&i.school?`${i.year} \xB7 ${i.school}`:i.year,1.9,.75+.82+.45,.6,{r:n,w:.06}),o=ze([...s.strokes,...r.strokes],{seed:7+t,a:.95});o.draw(0),vp(e,0),o.group.position.copy(e.position),un.add(o.group),e.userData.words=o;let a=document.createElement("button");a.className="marker"+(i.ready?" ready":""),xe(29)&&a.setAttribute("aria-label",`${i.fullTitle||i.title}, ${i.kind}, ${i.year}. ${i.blurb}`),a.innerHTML=`
    <span class="hit"></span><span class="hit sym"></span>
    <span class="tag"><span class="t">${i.title}</span><span class="y">${i.year}</span></span>
    <span class="notes-hit"></span>`,yp.appendChild(a);let c={p:i,el:a,ground:new P(i.pos[0],0,i.pos[1]),cross:[e],notes:Dv(i,t),on:0,t:-1e9,tOff:-1e9},l="mouse";a.addEventListener("pointerdown",h=>{l=h.pointerType}),a.addEventListener("click",()=>{if(xe(2)&&l!=="mouse"&&Oe!==c&&Gt==="map"){iu(c,!0);return}du(i)}),xe(29)&&(a.addEventListener("focus",()=>{a.matches(":focus-visible")&&iu(c)}),a.addEventListener("blur",()=>lp(c))),a.addEventListener("pointerenter",h=>{h.pointerType==="mouse"&&iu(c)}),a.addEventListener("pointerleave",h=>{h.pointerType==="mouse"&&lp(c)}),Ss.push(c)});var Oe=null,Qc=null,ao=0;function iu(i,t){Gt!=="map"||_u.drawing||(clearTimeout(ao),Oe!==i&&(va.first(i.p.id),Oe&&(Oe.el.classList.remove("on"),Oe.on=0,Oe.tOff=performance.now()),Oe=i,i.el.classList.add("on"),i.on=1,i.t=performance.now()))}function lp(i){clearTimeout(ao),ao=setTimeout(()=>{Oe===i&&(i.el.classList.remove("on"),Oe=null,i.on=0,i.tOff=performance.now())},280)}var uu=(()=>{let i=document.createElement("div");i.id="legend";let t=[],e=(s,r,o=document.createElement("span"))=>{let a=X0(s,{color:"#55524c"}),c=oe(r,9,{color:"#55524c",seed:r.length*7});return o.append(a.svg,c.svg),t.push(a,c),o};[["l","draw"],["m","pan"],["w","zoom"]].forEach(([s,r],o)=>i.appendChild(e(Bs.mouse(s,3+o),r)));let n=document.createElement("button");return n.type="button",n.className="erase",n.title="clear the paper",i.appendChild(e(Bs.eraser(),"erase",n)),document.body.appendChild(i),n.addEventListener("click",()=>_u.clear()),{el:i,draw:s=>t.forEach((r,o)=>r.draw(Math.min(1,Math.max(0,s*t.length-o))))}})();uu.draw(0);var ba=()=>{};function ru(i,t,e,n){i.textContent="";let s=oe(t,e,n);return i.appendChild(s.svg),s}{let i=document.getElementById("back");i.innerHTML="";let t=oe("\u2190",16,{seed:4,weight:1.5}),e=oe("back",10,{seed:9});t.svg.classList.add("arrow"),e.svg.classList.add("t"),i.append(t.svg,e.svg),ba=r=>{let o=oe(r,10,{seed:9});o.svg.classList.add("t"),i.querySelector(".t").replaceWith(o.svg),i.setAttribute("aria-label",r)},ru(document.getElementById("save-pdf"),"save pdf",9,{seed:13}),xe(29)&&(i.setAttribute("aria-label","back"),document.getElementById("save-pdf").setAttribute("aria-label","save the PDF"));let n=document.querySelector(".desk-note");n&&ru(n,"[better on desktop]",9,{seed:17,color:"#be4632"}),document.querySelector(".brand").querySelectorAll(".name, .role").forEach(r=>r.remove())}function Nv(i){let t=document.getElementById("project-label");t.textContent="";let e=xe(25)?[i.kind,i.year+(i.school?` \xB7 ${i.school}`:""),i.where].filter(Boolean).join(" \xB7 "):`${i.kind} \xB7 ${i.year}`,n=oe(e,9,{seed:21,color:"#55524c"}),s=oe(i.fullTitle||i.title,xe(23)?22:30,{seed:23,weight:2});if(n.svg.classList.add("k"),t.append(n.svg,s.svg),xe(25)&&i.credits){let o=oe(i.credits,8.5,{seed:27,color:"#77726a"});o.svg.classList.add("c"),t.appendChild(o.svg)}let r=document.getElementById("save-pdf");i.pdf&&r.setAttribute("href",i.pdf),r.classList.toggle("none",!i.pdf)}function Uv(i){ru(document.getElementById("soon"),i,11,{seed:25})}var ou=[22.4,1.2],Zc=2.1,Mp="chkhikvadze.erekle@gmail.com",Sp=0,bp=0,He=(()=>{let i=oo(911),t=new $e,e=mn("Erekle Chkhikvadze",0,0,Zc,{r:i,w:.21,gap:.36}),n=mn("architect \xB7 tbilisi",.05,Zc+.8,.7,{r:i,w:.065,gap:.55}),s=e.strokes.flatMap(m=>{let x=(i()-.5)*.07,b=(i()-.5)*.07;return[m,{pts:m.pts.map(([v,M])=>[v+x+(i()-.5)*.025,M+b+(i()-.5)*.025]),w:m.w*.85}]}),r=ze(s,{seed:913,a:.82}),o=ze(n.strokes,{seed:917,a:.95,color:"#77726a"}),a=(()=>{let m=[],M=Math.cos(-.17),E=Math.sin(-.17),_=(W,Z)=>[-2.15+W*M-Z*E,-2.65+W*E+Z*M],T=W=>m.push({pts:W.map(([Z,J])=>_(Z+(i()-.5)*.04,J+(i()-.5)*.04)),w:.085}),N=(W,Z,J,mt,Ut=0)=>{let B=[];for(let ot=0;ot<=10;ot++){let ct=ot/10;B.push([W+(J-W)*ct,Z+(mt-Z)*ct+Math.sin(ct*Math.PI*3)*Ut])}return B},L=1.15,C=1.6;T([...N(-L,-C,L,-C,.09),...N(L,-C,L,C).slice(1),...N(L,C,-L,C).slice(1),...N(-L,C,-L,-C-.1).slice(1)]),[[-.72,.06,.7],[-.7,.45,.45],[-.74,.84,.72],[-.7,1.23,.15]].forEach(([W,Z,J])=>T(N(W,Z,J,Z,.05)));let z=-.75,Y=-.55,D=.24;m.push({pts:[[z-D,Y-D],[z+D,Y+D]],w:.075},{pts:[[z+D,Y-D],[z-D,Y+D]],w:.075});let O=ze(m,{seed:923,a:.9});O.draw(0);let j=mn("CV",0,0,.82,{r:oo(929),w:.135,gap:.3}).strokes.map(W=>({...W,pts:W.pts.map(([Z,J])=>_(Z-.64,J-1.24))}));return O.note=ze(j,{seed:927,a:.95,color:"#be4632",y:.02}),O.note.draw(0),O})();t.add(a.group,a.note.group);let c=Zc+.14,l=e.width,h=sn&&Vf("name-underline",-.1,c,l+.3,.28),u=ze(h?h.map(m=>({pts:m,w:.09})):[{pts:vi(-.1,c,l+.2,c+.06,i,.12),w:.09},{pts:vi(l+.1,c+.1,l*.55,c+.2,i,.15),w:.07}],{seed:919,a:.85});t.add(r.group,o.group,u.group),r.draw(0),o.draw(0),u.draw(0),un.add(t);let d=Math.max(e.width,n.width),f=Zc+.8+.7,g=(()=>{let m=[],x=[],b=oo(931),v=f+3.2,M=v,E=0,_=0,T=(O,V,X,j,W,Z,J)=>{let mt=mn(V,X,j,W,{r:b,w:Z,gap:J});return O.push(...mt.strokes),_=Math.max(_,X+mt.width),mt},N=O=>{T(m,O,E,M,.78,.075,.42),m.push({pts:vi(E,M+1.15,E+7.5,M+1.18,b,.1),w:.04}),M+=2},L=(O,...V)=>{O&&T(x,O,E,M,.52,.05,.42),V.forEach((X,j)=>{T(j?x:m,X,E+8,M,j?.48:.56,j?.045:.055,.36),M+=(j?.48:.56)*1.75}),M+=.5};N("experience"),L("2025 - now","VI Studio, architect","restoration of heritage buildings,","from research and scanning to design","in a Revit / Grasshopper / Rhino workflow"),L("2023 - 2025","AB5, architect","residential private houses, BIM in ArchiCAD"),L("2023 - 2025","Mozaika, 3D designer","events, showrooms and pop-ups: 3D, renders, drawings"),M+=.6,N("education"),L("2019 - 2025","Free University of Tbilisi, VA[A]DS","bachelor of architecture"),M+=.6,N("languages"),L("","Georgian, English, Russian","native / fluent / fluent, German (entry)");let C=M;E=_+4,M=v,N("main tools");let z=T(m,"Rhino \xB7 Revit \xB7 Grasshopper",E,M+.1,1,.09,.4);m.push({pts:vi(E-.1,M+1.45,E+z.width+.2,M+1.5,b,.12),w:.07}),M+=2.6,M+=.6,N("other tools"),L("scanning","Agisoft Metashape, CloudCompare, ReCap"),L("drawing","AutoCAD, ArchiCAD, BIM, sketching"),L("visuals","V-Ray, Lumion, SketchUp","Illustrator, Photoshop, InDesign"),M+=.6,N("contact"),Sp=M,bp=E,L("",xe(27)?Mp:"[to add]",xe(27)?"click to copy":"");let Y=ze(m,{seed:941,a:.95}),D=ze(x,{seed:947,a:.95,color:"#77726a"});return t.add(Y.group,D.group),Y.draw(0),D.draw(0),{a:Y,b:D,H:Math.max(C,M),W:_,t0:-1,on:!1,k:0}})(),y=document.createElement("button");y.id="name-hit",y.type="button",y.setAttribute("aria-label","Erekle Chkhikvadze, CV"),document.body.appendChild(y);let p={on:!1,k:0};return y.addEventListener("pointerenter",()=>{p.on=!0}),y.addEventListener("pointerleave",()=>{p.on=!1}),{group:t,name:r,role:o,under:u,icon:a,hov:p,cv:g,W:d,H:f,hit:y}})();function Fv(i,t){let e=ce.clone();e.position.copy(Dn.pos),e.lookAt(Dn.target),e.updateMatrixWorld();let n=new ni;n.setFromCamera(new wt(i,t),e);let s=new P;return n.ray.intersectPlane(new cn(new P(0,1,0),0),s),s}function Ep(){let i=Fv(Ma()?-.76:-.86,Ma()?.82:.72);He.group.position.set(i.x,0,i.z)}Ep();var Ni={},Ov=i=>({THREE:xs,scene:un,camera:ce,renderer:An,project:i,anchor:new P(i.pos[0],dp(i),i.pos[1]),heightAt:Av,getControls:()=>he,markInk:(t,e=1)=>{let n=Ss.find(s=>s.p.id===i.id);n&&n.cross.forEach(s=>{s.userData.mats.forEach((r,o)=>{r.opacity=(o?.45:.92)*t}),s.userData.words.ink(t),s.userData.words.draw(e)})},isMobile:Ma,downloads:{first:()=>va.first(i.id),status:()=>va.status(i.id)},flyTo:(t,e,n,s)=>hr(t,e,n,s),flyAlong:(t,e)=>Bv(t,e),calm:co,next:()=>Tp(),nextTitle:()=>mu(i)?.title});window.Portfolio={projects:jn,THREE:xs,registerEnvironment(i,t){let e=jn.find(s=>s.id===i);if(!e)return console.warn("No project with id",i);Ni[i]&&(un.remove(Ni[i].object),Ni[i].dispose?.());let n=t(Ov(e));return n.showK=0,n.object.scale.setScalar(.001),un.add(n.object),Ni[i]=n,n}};su&&window.Portfolio.registerEnvironment("bundle-space",qf);jn.filter(i=>i.sheet).forEach(i=>window.Portfolio.registerEnvironment(i.id,Qf));var he=new Bc(ce,An.domElement);he.enableDamping=!0;he.dampingFactor=.08;he.screenSpacePanning=!1;he.minDistance=26;he.maxDistance=Math.max(150,Dn.pos.distanceTo(Dn.target)*1.25);he.minPolarAngle=he.maxPolarAngle=Sa;he.enableRotate=!1;he.touches={ONE:Wn.PAN,TWO:Wn.DOLLY_PAN};he.target.copy(Dn.target);he.enabled=!1;he.mouseButtons={LEFT:null,MIDDLE:On.PAN,RIGHT:On.PAN};An.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});he.addEventListener("start",()=>{Qc=null});he.addEventListener("change",()=>{let i=he.target,t=60,e=Ln.clamp(i.x,-t,t)-i.x,n=Ln.clamp(i.z,-t,t)-i.z;(e||n)&&(i.x+=e,i.z+=n,ce.position.x+=e,ce.position.z+=n)});var cp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,gn=null;function hr(i,t,e=2.2,n=10){return co&&(e=Math.min(e,.45),n=0),ur(),new Promise(s=>{gn={p0:ce.position.clone(),t0:he.target.clone(),p1:i.clone(),t1:t.clone(),start:performance.now(),dur:e*1e3,lift:n,resolve:s}})}function Bv(i,t){return co&&(t=Math.min(t,.45)),ur(),new Promise(e=>{gn={path:i,start:performance.now(),dur:t*1e3,resolve:e}})}function kv(i){if(!gn)return;if(gn.path){let n=Math.min(1,(i-gn.start)/gn.dur),s=gn.path(cp(n));if(ce.position.copy(s.pos),he.target.copy(s.target),ce.lookAt(he.target),n>=1){let r=gn.resolve;gn=null,r()}return}let t=Math.min(1,(i-gn.start)/gn.dur),e=cp(t);if(ce.position.lerpVectors(gn.p0,gn.p1,e),ce.position.y+=Math.sin(Math.PI*e)*gn.lift,he.target.lerpVectors(gn.t0,gn.t1,e),ce.lookAt(he.target),t>=1){let n=gn.resolve;gn=null,n()}}var ih={back:document.getElementById("back"),label:document.getElementById("project-label"),hint:document.getElementById("hint"),soon:document.getElementById("soon")},Gt="intro",Tn=null,Ui=null;async function ks(i){if(Gt!=="map"&&Gt!=="intro")return;if(j0(i)){if(ks.asking)return;ks.asking=!0;let r=await Q0(i);if(ks.asking=!1,!r||Gt!=="map"&&Gt!=="intro")return}let t=Gt==="intro";Gt="flying",Tn=i,va.first(i.id),Ui=t?{pos:Dn.pos.clone(),target:Dn.target.clone()}:Qc||{pos:ce.position.clone(),target:he.target.clone()},Qc=null,clearTimeout(ao),Oe&&(Oe.el.classList.remove("on"),Oe.on=0,Oe.tOff=performance.now()),Oe=null,he.enabled=!1,document.body.classList.add("in-project"),Nv(i);let e=Ni[i.id],n=dp(i),s=e?e.view:{pos:new P(i.pos[0]+2,n+9,i.pos[1]+14),target:new P(i.pos[0],n+1.5,i.pos[1])};e?.enter?.(),await hr(s.pos,s.target,s.dur??2.4,s.lift??9),Gt="project",e||(Uv("this project page is still being prepared."),ih.soon.classList.add("show"))}var lr=0,du=i=>xe(38)&&tu[i.id]?sh(i.id,tu[i.id]):xe(39)&&i.id==="preserving-free-spaces"?zv(i):ks(i),fu=eu({version:xa,cursors:()=>$i,leave:()=>lo(),open:(i,t)=>{let e=jn.find(n=>n.id===i);e&&lo(e,t)}}),wp=eu({version:xa,cursors:()=>$i,path:"pfs-story",title:"Preserving Free Spaces, one story in 15 scenes",leave:()=>lo(),open:(i,t)=>{let e=jn.find(n=>n.id===i);e&&lo(e,t)}}),th=fu,au=null;async function zv(i){if(!(Gt!=="map"&&Gt!=="intro")){if(j0(i)){if(ks.asking)return;ks.asking=!0;let t=await Q0(i);if(ks.asking=!1,!t)return}Gt==="intro"&&(Gt="map"),sh(i.id,1,!1,wp)}}async function sh(i,t,e,n=fu){if(Gt!=="map")return;th=n,Gt="flying",Oe&&(Oe.el.classList.remove("on"),Oe.on=0,Oe.tOff=performance.now()),clearTimeout(ao),Oe=null,Ui={pos:ce.position.clone(),target:he.target.clone()},he.enabled=!1,document.body.classList.add("in-project","in-story"),ba("back to map"),th.open(t,e);let s=jn.find(o=>o.id===i),r=s?new P(s.pos[0],0,s.pos[1]):new P(ou[0],0,ou[1]);e||await hr(r.clone().add(new P(0,16,.002)),r,1.3,0),Gt="story"}async function lo(i,t){if(Gt==="story"){if(th.close(),document.body.classList.remove("in-project","in-story"),ba("back"),i){ce.position.copy(Ui.pos),he.target.copy(Ui.target),ce.lookAt(he.target),Gt="map",lr=t,au=th,ba("back to the story"),ks(i);return}Gt="flying",await hr(Ui.pos,Ui.target,1.4,0),Gt="map",he.enabled=!0}}async function pu(){if(Gt==="project"&&!(Tn&&Ni[Tn.id]?.back?.())&&(Gt="flying",ih.soon.classList.remove("show"),document.body.classList.remove("in-project"),Tn&&Ni[Tn.id]?.leave?.(),await hr(Ui.pos,Ui.target,lr?.7:2,lr?0:8),Tn=null,Gt="map",he.enabled=!0,lr)){let i=lr,t=au||fu;lr=0,au=null,sh(t===wp?"preserving-free-spaces":null,i,!0,t)}}ih.back.addEventListener("click",()=>Gt==="cv"?gu():Gt==="story"?lo():pu());var mu=i=>{if(!i)return null;let t=jn.indexOf(i);return jn[(t+1)%jn.length]};async function Tp(){if(Gt!=="project"||!Tn)return;let i=mu(Tn);lr=0,ba("back");for(let t=0;t<3&&Gt==="project";t++)await pu();for(;Gt==="flying";)await new Promise(t=>setTimeout(t,50));Gt==="map"&&du(i)}addEventListener("keydown",i=>{i.key==="Escape"&&(Gt==="cv"?gu():Gt==="story"?lo():pu())});var Ms=1,cr=1;async function Ap(){if(Gt!=="map")return;Gt="flying",Qc=null,clearTimeout(ao),Oe&&(Oe.el.classList.remove("on"),Oe.on=0,Oe.tOff=performance.now()),Oe=null,Ui={pos:ce.position.clone(),target:he.target.clone()},he.enabled=!1,document.body.classList.add("in-cv"),cr=.04;let i=He.group.position,t=Math.max(He.W,He.cv.W,26),e=He.cv.H,n=new P(i.x+t/2,0,i.z+e/2),s=Math.tan(Ln.degToRad(ce.fov/2)),r=Math.max(e/2/.86/s,t/2/.8/(s*ce.aspect));He.cv.on=!0,He.cv.t0=performance.now()+700,await hr(n.clone().add(new P(0,Math.cos(Sa)*r,Math.sin(Sa)*r)),n,1.6,0),Gt="cv"}async function gu(){Gt==="cv"&&(Gt="flying",He.cv.on=!1,He.cv.tOff=performance.now(),document.body.classList.remove("in-cv"),cr=1,await hr(Ui.pos,Ui.target,1.5,0),Gt="map",he.enabled=!0)}He.hit.addEventListener("click",()=>Gt==="cv"?gu():Ap());var Zi={t0:performance.now()-(co?2e4:0),done:!1,touched:!1},ve={el:null,t0:-1,parts:[],items:[],out:-1,rush:!1,wa:null,wb:null};["pointerdown","wheel","keydown"].forEach(i=>addEventListener(i,t=>{t.target?.closest?.(".help")||(Zi.touched=!0,ve.el&&performance.now()-ve.t0>600&&(ve.rush=!0))},{passive:!0}));function Hv(i){let t=(i-Zi.t0)/1e3,e=s=>Math.min(1,Math.max(0,s));He.name.draw(e((t-.5)/1.8)),He.icon.draw(e((t-1.6)/1)),He.icon.note.draw(e((t-2.7)/.6)),He.role.draw(e((t-2)/.8));let n=Gt!=="intro"&&Gt!=="map";Ss.forEach((s,r)=>{let o=s.cross[0];n&&Tn?.id===s.p.id||(vp(o,e((t-2.2-r*.35)/.6)),o.userData.words.draw(e((t-2.6-r*.35)/.9)))}),uu.draw(e((t-3.6)/1.2)),t>5&&(Zi.done=!0)}function Rp(){if(Zi.touched||Gt!=="map")return;let i=innerWidth,t=innerHeight,e=new Fn().setFromObject(He.name.group).union(new Fn().setFromObject(He.role.group)),n=M=>{let E=1e9,_=1e9,T=-1e9,N=-1e9;for(let L of M){_n.copy(L).project(ce);let C=(_n.x*.5+.5)*i,z=(-_n.y*.5+.5)*t;E=Math.min(E,C),T=Math.max(T,C),_=Math.min(_,z),N=Math.max(N,z)}return{x0:E,y0:_,x1:T,y1:N}},s=n([e.min,e.max,new P(e.min.x,0,e.max.z),new P(e.max.x,0,e.min.z)]),r=[];Ss.forEach(M=>{let E=new Fn().setFromObject(M.cross[0]).union(new Fn().setFromObject(M.cross[0].userData.words.group));r.push(E.min,E.max)});let o=n(r),a=uu.el.getBoundingClientRect(),c="#be4632",l=6,h=document.createElement("div");h.id="guide",document.body.appendChild(h);let u=(M,E)=>({x0:M.x0-E,y0:M.y0-E,x1:M.x1+E,y1:M.y1+E}),d=(M,E)=>M.x0<E.x1&&M.x1>E.x0&&M.y0<E.y1&&M.y1>E.y0,f=Ss.map(M=>n([new Fn().setFromObject(M.cross[0]).union(new Fn().setFromObject(M.cross[0].userData.words.group))].flatMap(E=>[E.min,E.max,new P(E.min.x,0,E.max.z),new P(E.max.x,0,E.min.z)]))),g={x0:a.left,y0:a.top,x1:a.right,y1:a.bottom},y=[s,...f,g].map(M=>u(M,16)),p=M=>[(M.x0+M.x1)/2,(M.y0+M.y1)/2],m=f.length?f.reduce((M,E)=>Math.hypot(p(E)[0]-i*.45,p(E)[1]-t*.5)<Math.hypot(p(M)[0]-i*.45,p(M)[1]-t*.5)?E:M):o,x=Math.PI/180;(Ma()?[["cv",[[s.x0+2,s.y1+8]],[70,55,100,120]],["projects",f.map(M=>[p(M)[0]-10,M.y1+10]),null,[i*.36,Math.min(t-150,Math.max(...f.map(M=>M.y1))+170)]]]:[["cv",[[s.x1+12,p(s)[1]+4]],[30,55,10,80,120]],["projects",[[m.x0-6,p(m)[1]-4]],[150,200,120,230,100,260]],["controls",[[g.x0+(g.x1-g.x0)*.42,g.y0-6]],null,[g.x0+(g.x1-g.x0)*.5,g.y0-120]]]).forEach(([M,E,_,T],N)=>{let[L,C]=E[0],z=oe(M,22,{seed:71+N,weight:2.1,color:c}),Y=z.width,D=26,O=null;if(T){let B=Math.max(l+Y/2,Math.min(i-20-Y/2,T[0]));O={x0:B-Y/2,y0:T[1]-D/2,x1:B+Y/2,y1:T[1]+D/2}}else t:for(let B of[120,160,210,90])for(let ot of _){let ct=L+Math.cos(ot*x)*B,pt=C+Math.sin(ot*x)*B,ft={x0:ct-Y/2,y0:pt-D/2,x1:ct+Y/2,y1:pt+D/2};if(!(ft.x0<l||ft.y0<l||ft.x1>i-20||ft.y1>t-20||y.some(Bt=>d(ft,Bt)))){O=ft;break t}}if(!O)return;y.push(u(O,18));let V=document.createElement("div");V.className="gi",h.appendChild(V),z.svg.style.left=`${O.x0}px`,z.svg.style.top=`${O.y0}px`,z.svg.classList.add("word"),V.appendChild(z.svg);let[X,j]=p(O),W=[],Z={...O};E.forEach(([B,ot],ct)=>{let pt=ot<O.y0&&B>=O.x0-40&&B<=O.x1+40,ft=pt?Math.max(O.x0+8,Math.min(O.x1-8,B)):B<O.x0?O.x0-10:B>O.x1?O.x1+10:X,Bt=pt?O.y0-8:ft===X?ot<j?O.y0-8:O.y1+8:j;W.push(...qi(ft,Bt,B,ot,51+N*7+ct*3)),Z.x0=Math.min(Z.x0,ft,B),Z.y0=Math.min(Z.y0,Bt,ot),Z.x1=Math.max(Z.x1,ft,B),Z.y1=Math.max(Z.y1,Bt,ot)});let J=qn(W,{width:i,height:t,pad:0,weight:1.7,color:c,seed:61+N});J.svg.classList.add("loop"),V.appendChild(J.svg),ve.parts.push(z.draw(0),J.draw(0));let mt=[],Ut=(()=>{let B=91+N*13;return()=>(B=B*16807%2147483647)/2147483647})();for(let B=0;B<=24;B++)mt.push((Ut()-.5)*26);ve.items.push({el:V,zig:mt,box:u(Z,24)})}),ve.el=h,ve.t0=performance.now();let v=(M,E)=>{let _=new ni;_.setFromCamera(new wt(M/i*2-1,-E/t*2+1),ce);let T=new P;return _.ray.intersectPlane(new cn(new P(0,1,0),0),T),T};ve.wa=v(0,0),ve.wb=v(i,t),ve.W=i,ve.H=t}function Vv(i){if(!ve.el)return;let t=(i-ve.t0)/1e3,e=h=>Math.min(1,Math.max(0,h));if(ve.out<0)ve.parts.forEach((h,u)=>h.draw(ve.rush?1:e((t-Math.floor(u/2)*.9-u%2*.45)/.8))),(t>7.5||ve.rush)&&(ve.out=i);else if(ve.items.forEach((h,u)=>{let d=e(((i-ve.out)/1e3-u*.35)/.75);if(d<=0||h.done)return;let f=h.box,g=f.x0+d*(f.x1-f.x0),y=h.zig.length-1,p=[];for(let x=0;x<=y;x++){let b=f.y0+(f.y1-f.y0)*x/y;p.push(`${(g+h.zig[x]*(.4+.6*Math.sin(d*Math.PI))).toFixed(1)}px ${b.toFixed(1)}px`)}let m=ve.W+60;h.el.style.clipPath=`polygon(${p.join(",")}, ${m}px ${f.y1}px, ${m}px ${f.y0}px)`,d>=1&&(h.el.remove(),h.done=!0)}),ve.items.every(h=>h.done)){ve.el.remove(),ve.el=null;return}let n=_n.copy(ve.wa).project(ce),s=(n.x*.5+.5)*innerWidth,r=(-n.y*.5+.5)*innerHeight,o=_n.copy(ve.wb).project(ce),a=(o.x*.5+.5)*innerWidth,c=(-o.y*.5+.5)*innerHeight;ve.el.style.transform=`matrix(${((a-s)/ve.W).toFixed(4)},0,0,${((c-r)/ve.H).toFixed(4)},${s.toFixed(1)},${r.toFixed(1)})`;let l=Gt==="map"&&!document.body.classList.contains("in-cv")?"1":"0";ve.el.style.opacity!==l&&(ve.el.style.opacity=l)}var _u=(()=>{let i=x=>{let b=new Gn({color:"#2e2e34",side:In,transparent:!0,opacity:x,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return b.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 grain; varying vec2 vGrain;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain = grain;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vGrain; float gh(vec2 p){ return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
float gt = gh(vGrain * 60.0); diffuseColor.a *= gt < 0.22 ? 0.25 : 0.7 + 0.3 * gt;`)},b},t=[{m:i(.62),off:0,w:.13},{m:i(.3),off:.035,w:.09}],e=2400,n=.004,s=2.6,r=new cn(new P(0,1,0),0),o=new P,a=new ni,c=new wt,l=null,h=1,u=[];function d(){return t.map(x=>{let b=new Float32Array(e*18),v=new Float32Array(e*12),M=new nn;M.setAttribute("position",new Hn(b,3)),M.setAttribute("grain",new Hn(v,2)),M.setDrawRange(0,0);let E=new De(M,x.m);return E.frustumCulled=!1,E.renderOrder=1,un.add(E),u.push(E),{ps:x,g:M,pos:b,uv:v,n:0,last:null}})}let f=(x,b)=>{let v=b.x-x.x,M=b.z-x.z,E=Math.hypot(v,M)||1;return[-M/E,v/E]};function g(x){for(let b of l.parts){let v=E=>Math.sin(h*12.9+l.count*.7+E)*b.ps.off,M={x:x.x+v(1),z:x.z+v(2),w:b.ps.w*(.8+.4*Math.abs(Math.sin(l.count*.37+h)))};if(b.last&&b.n<e){let E=b.last,[_,T]=f(E,M),N=[[E.x+_*E.w/2,E.z+T*E.w/2],[E.x-_*E.w/2,E.z-T*E.w/2],[M.x+_*M.w/2,M.z+T*M.w/2],[M.x-_*M.w/2,M.z-T*M.w/2]];[0,1,2,2,1,3].forEach((C,z)=>{b.pos.set([N[C][0],n,N[C][1]],b.n*18+z*3),b.uv.set([N[C][0]*s,N[C][1]*s],b.n*12+z*2)}),b.n++,b.g.setDrawRange(0,b.n*6),b.g.attributes.position.needsUpdate=b.g.attributes.grain.needsUpdate=!0}b.last=M}l.count++}function y(x){return c.set(x.clientX/innerWidth*2-1,-(x.clientY/innerHeight)*2+1),a.setFromCamera(c,ce),a.ray.intersectPlane(r,o)?o.clone():null}An.domElement.addEventListener("pointerdown",x=>{if(x.button!==0||Gt!=="map"||x.pointerType!=="mouse")return;let b=y(x);b&&(h=Math.random()*100,l={parts:d(),count:0,prev:b},g(b),An.domElement.setPointerCapture?.(x.pointerId))}),An.domElement.addEventListener("pointermove",x=>{if(!l)return;let b=y(x);if(!b)return;let v=Math.max(.12,ce.position.distanceTo(b)*.004);if(!(b.distanceTo(l.prev)<v)&&(l.prev=b,g(b),l.parts[0].n>=e-1)){let M=b;l={parts:d(),count:0,prev:M},g(M)}});let p=()=>{l=null};addEventListener("pointerup",p),addEventListener("pointercancel",p);function m(){l=null;let x=u.splice(0),b=performance.now();if(!x.length)return;let v=1/0,M=-1/0;if(x.forEach(L=>{let C=L.geometry.attributes.position.array,z=L.geometry.drawRange.count*3;for(let Y=0;Y<z;Y+=3)v=Math.min(v,C[Y]),M=Math.max(M,C[Y])}),!isFinite(v)){x.forEach(L=>{un.remove(L),L.geometry.dispose()});return}let E={value:v-3},_=t.map(L=>L.m),T=_.map(L=>{let C=L.clone();return C.onBeforeCompile=z=>{L.onBeforeCompile(z),z.uniforms.cut=E,z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
uniform float cut; varying vec3 vW;`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
            float edge = cut + sin(vW.z * 2.3) * 0.9 + sin(vW.z * 6.1 + 1.3) * 0.45 + sin(vW.z * 13.7) * 0.2;
            if (vW.x < edge) discard;
            diffuseColor.a *= mix(0.45, 1.0, smoothstep(edge, edge + 1.2, vW.x));   // half rubbed right at the edge`)},C.customProgramCacheKey=()=>"pencil-rub",C});x.forEach(L=>{L.material=T[_.indexOf(L.material)]});let N=Math.min(1400,500+(M-v)*12);(function L(){let C=Math.min(1,(performance.now()-b)/N),z=C*C*(3-2*C);E.value=v-3+(M-v+6)*z,C<1?requestAnimationFrame(L):(x.forEach(Y=>{un.remove(Y),Y.geometry.dispose()}),T.forEach(Y=>Y.dispose()))})()}return{get drawing(){return!!l},clear:m}})(),eh=new ni,nh=new wt,jc=!1;An.domElement.addEventListener("pointermove",i=>{nh.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1);let t=Tn&&Ni[Tn.id];Gt==="project"&&t?.hover?(eh.setFromCamera(nh,ce),jc=!!t.hover(eh)):jc=!1,yu(Gt==="project"||Gt==="flying"&&Tn?t?.cursor?.()||(jc?"click":"arrow"):Gt==="map"?Oe?"click":"pencil":"arrow")});var xu=!1;he.addEventListener("start",()=>{xu=!0});he.addEventListener("end",()=>{xu=!1});var Gv=document.head.appendChild(document.createElement("style")),lu="";function yu(i,t){if(lu===i&&!t)return;lu=i;let e=$i[i]||$i.arrow,n=Tu.split(", ").flatMap(s=>[s,s+" *"]).join(", ");Gv.textContent=`*, *::before, *::after { cursor: ${$i.arrow} !important; } ${n} { cursor: ${$i.click} !important; } #scene { cursor: ${e} !important; } #sheet .pencil-zone { cursor: ${$i.pencil||e} !important; }`}yu("pencil");$f(()=>yu(lu,!0));An.domElement.addEventListener("click",i=>{nh.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1);let t=Tn&&Ni[Tn.id];Gt==="project"&&t?.click&&(eh.setFromCamera(nh,ce),t.click(eh))});var _n=new P,hp=i=>!xe(30)||gn||!Zi.done||ve.el||_u.drawing||xu||Gt==="project"||Gt==="flying"||i-Cp<2500||Ss.some(t=>t.on||t.notes.group.visible)||Ms!==cr||Pp(i);function ro(i){if(requestAnimationFrame(ro),document.hidden||ro.resting&&!hp(i)){bi.last=0;return}let t=Math.min(.05,(i-(ro.last||i))/1e3);ro.last=i,kv(i),(Gt==="map"||Gt==="intro")&&he.update(),Zi.done?Zi.guided||(Zi.guided=!0,Rp()):Hv(i),Vv(i),Ip.update(i);{{let o=He.hov,a=o.on&&Gt==="map"&&Zi.done?1:0;o.k+=(a-o.k)*Math.min(1,t*(a?6:4)),(Math.abs(a-o.k)>.001||o.k>.001)&&(He.under.draw(o.k),He.name.ink(1+o.k*.25),He.role.ink(1+o.k*.6))}let r=He.cv;if(r.on){let o=(i-r.t0)/1e3;r.a.draw(Math.min(1,Math.max(0,o/3.2))),r.b.draw(Math.min(1,Math.max(0,(o-.4)/3.2))),r.k=1}else r.k>0&&(r.k=Math.max(0,1-(i-r.tOff)/600));r.a.ink(r.on?1:r.k),r.b.ink(r.on?1:r.k),!r.on&&r.k<=0&&(r.a.draw(0),r.b.draw(0))}Ms!==cr&&(Ms+=(cr-Ms)*.08,Math.abs(Ms-cr)<.01&&(Ms=cr),Ss.forEach(r=>r.cross.forEach(o=>{o.userData.mats.forEach((a,c)=>{a.opacity=(c?.45:.92)*Ms}),o.userData.words.ink(Ms)})));{let r=He.group.position,o=He.icon.group.visible;_n.set(r.x-(o?3.6:0),0,r.z-(o?4.6:0)).project(ce);let a=(_n.x*.5+.5)*innerWidth,c=(-_n.y*.5+.5)*innerHeight;_n.set(r.x+He.W,0,r.z+He.H).project(ce);let l=(_n.x*.5+.5)*innerWidth,h=(-_n.y*.5+.5)*innerHeight;Object.assign(He.hit.style,{left:`${a-8}px`,top:`${c-8}px`,width:`${l-a+16}px`,height:`${h-c+16}px`})}for(let r of Ss){_n.copy(r.ground).project(ce);let o=(_n.x*.5+.5)*innerWidth,a=(-_n.y*.5+.5)*innerHeight;r.el.style.transform=`translate(${o.toFixed(1)}px, ${a.toFixed(1)}px)`,_n.copy(r.ground).x+=1.3,_n.project(ce),r.el.style.setProperty("--r",`${Math.abs((_n.x*.5+.5)*innerWidth-o).toFixed(1)}px`);let c=r.notes,l=performance.now();if(r.on&&l-r.t<30&&(r.side={flip:!1,up:!1},c.group.position.set(r.ground.x+1.9,0,r.ground.z+3.35)),r.on){let h=(l-r.t)/1e3;c.group.visible=!0,c.text.draw(Math.min(1,Math.max(0,(h-.35)/1.3))),c.kind.draw(Math.min(1,Math.max(0,(h-.25)/.5))),c.cta.draw(Math.min(1,Math.max(0,(h-1.9)/.4))),[c.text,c.kind,c.cta].forEach(u=>u.ink(1)),c.pic&&(c.pic.material.opacity=Math.min(1,Math.max(0,(h-1.3)/.8)))}else if(c.group.visible){let h=1-Math.min(1,(l-r.tOff)/500);[c.text,c.kind,c.cta].forEach(u=>u.ink(h)),c.pic&&(c.pic.material.opacity=Math.min(c.pic.material.opacity,h)),h<=0&&(c.group.visible=!1,[c.text,c.kind,c.cta].forEach(u=>u.draw(0)))}if(r.side){_n.copy(c.group.position).project(ce);let h=(_n.x*.5+.5)*innerWidth-o,u=(-_n.y*.5+.5)*innerHeight-a,d=parseFloat(r.el.style.getPropertyValue("--r"))/1.3;r.el.style.setProperty("--nx",`${h.toFixed(1)}px`),r.el.style.setProperty("--ny",`${u.toFixed(1)}px`),r.el.style.setProperty("--nw",`${(c.W*d).toFixed(1)}px`),r.el.style.setProperty("--nh",`${(c.H*d).toFixed(1)}px`)}}let e=i/1e3;for(let[r,o]of Object.entries(Ni)){let a=Tn?.id===r&&Gt!=="intro"?1:0;if(o.showK+=(a-o.showK)*.06,o.onPaper)o.object.scale.setScalar(1),o.object.visible=o.showK>.01||!!o.busy?.();else{o.object.scale.setScalar(Math.max(.001,o.showK)),o.object.visible=o.showK>.01;let c=Ss.find(l=>l.p.id===r);c&&c.cross.forEach(l=>l.visible=o.showK<.5)}o.object.visible&&o.update?.(e,i,{hovered:Tn?.id===r&&jc})}let n=hp(i),s=document.body.classList.contains("sheet-on")||document.body.classList.contains("story-on");s&&!Jc?Jc=i:s||(Jc=0),n&&!(s&&i-Jc>800)&&!document.hidden?(An.render(un,ce),Wv(i)):bi.last=0,ro.resting=!n}var bi={last:0,sum:0,n:0};function Wv(i){if(bi.last){let e=i-bi.last;e<250&&(bi.sum+=e,bi.n++)}if(bi.last=i,bi.n<90)return;let t=bi.sum/bi.n;bi.sum=0,bi.n=0,t>30&&Kc>.5&&(Kc=Math.max(.5,Kc*.75),An.setPixelRatio(hu()),An.setSize(innerWidth,innerHeight))}var Cp=performance.now(),Jc=0;function ur(){Cp=performance.now()}["pointermove","pointerdown","wheel","keydown","touchstart","resize"].forEach(i=>addEventListener(i,ur,{passive:!0}));var Pp=()=>!1;requestAnimationFrame(ro);addEventListener("resize",()=>{mp(),he.maxDistance=Math.max(150,Dn.pos.distanceTo(Dn.target)*1.25),An.setPixelRatio(hu()),An.setSize(innerWidth,innerHeight),xe(28)&&(clearTimeout(up),up=setTimeout(()=>{Ep(),Gt==="map"?(gn=null,ce.position.copy(Dn.pos),he.target.copy(Dn.target),ce.lookAt(Dn.target),he.update()):Gt==="project"&&Tn?Ni[Tn.id]?.resize?.():Gt==="cv"&&(Gt="map",Ap()),ur()},120))});var up=0;ce.position.copy(Dn.pos);he.target.copy(Dn.target);ce.lookAt(Dn.target);he.update();document.body.classList.add("loaded");Gt="map";he.enabled=!0;ih.hint?.classList.add("show");yp.addEventListener("wheel",i=>{i.preventDefault(),An.domElement.dispatchEvent(new WheelEvent("wheel",i))},{passive:!1});var Ip=tp({THREE:xs,scene:un,camera:ce,PROJECTS:jn,nameMark:He,EMAIL:Mp,calm:co,canvas:An.domElement,getMode:()=>Gt,getCurrent:()=>Tn,emailZ:()=>Sp,emailX:()=>bp,markDim:()=>Ms,openProject:du,openStory:sh,HILL:ou,hovering:()=>!!Oe,nextProject:Tp,nextTitle:i=>mu(i)?.title,closeNote:()=>{if(Oe&&Gt==="map"){let i=Oe;i.el.classList.remove("on"),Oe=null,i.on=0,i.tOff=performance.now()}},replayGuide:()=>{ve.el&&(ve.el.remove(),ve.el=null),Object.assign(ve,{t0:-1,parts:[],items:[],out:-1,rush:!1}),Zi.touched=!1,Rp(),ur()}});Pp=i=>Ip.busy(i);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
