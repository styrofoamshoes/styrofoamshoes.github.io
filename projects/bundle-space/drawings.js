/* ThesisSpreads: Bundle Space booklet drawings for the landing deck. window.ThesisSpreads.createSpreadDeck(THREE, opts) */
(function(){
var impl = null, bound = null;
function load(__HOST_THREE__){
var __TS=(()=>{var Tt=Object.create;var We=Object.defineProperty;var Rt=Object.getOwnPropertyDescriptor;var Ht=Object.getOwnPropertyNames;var Dt=Object.getPrototypeOf,At=Object.prototype.hasOwnProperty;var _t=(c,n)=>()=>{try{return n||c((n={exports:{}}).exports,n),n.exports}catch(e){throw n=0,e}},Bt=(c,n)=>{for(var e in n)We(c,e,{get:n[e],enumerable:!0})},st=(c,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let s of Ht(n))!At.call(c,s)&&s!==e&&We(c,s,{get:()=>n[s],enumerable:!(t=Rt(n,s))||t.enumerable});return c};var Me=(c,n,e)=>(e=c!=null?Tt(Dt(c)):{},st(n||!c||!c.__esModule?We(e,"default",{value:c,enumerable:!0}):e,c)),Pt=c=>st(We({},"__esModule",{value:!0}),c);var be=_t((Yt,ot)=>{ot.exports=__HOST_THREE__});var qt={};Bt(qt,{createSpreadDeck:()=>Et});var S=Me(be());var H=Me(be(),1);var V=Me(be(),1),it=new V.Box3,Ge=new V.Vector3,ne=class extends V.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let n=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],t=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(t),this.setAttribute("position",new V.Float32BufferAttribute(n,3)),this.setAttribute("uv",new V.Float32BufferAttribute(e,2))}applyMatrix4(n){let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(n),t.applyMatrix4(n),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(n){let e;n instanceof Float32Array?e=n:Array.isArray(n)&&(e=new Float32Array(n));let t=new V.InstancedInterleavedBuffer(e,6,1);return this.setAttribute("instanceStart",new V.InterleavedBufferAttribute(t,3,0)),this.setAttribute("instanceEnd",new V.InterleavedBufferAttribute(t,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(n){let e;n instanceof Float32Array?e=n:Array.isArray(n)&&(e=new Float32Array(n));let t=new V.InstancedInterleavedBuffer(e,6,1);return this.setAttribute("instanceColorStart",new V.InterleavedBufferAttribute(t,3,0)),this.setAttribute("instanceColorEnd",new V.InterleavedBufferAttribute(t,3,3)),this}fromWireframeGeometry(n){return this.setPositions(n.attributes.position.array),this}fromEdgesGeometry(n){return this.setPositions(n.attributes.position.array),this}fromMesh(n){return this.fromWireframeGeometry(new V.WireframeGeometry(n.geometry)),this}fromLineSegments(n){let e=n.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new V.Box3);let n=this.attributes.instanceStart,e=this.attributes.instanceEnd;n!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(n),it.setFromBufferAttribute(e),this.boundingBox.union(it))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new V.Sphere),this.boundingBox===null&&this.computeBoundingBox();let n=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(n!==void 0&&e!==void 0){let t=this.boundingSphere.center;this.boundingBox.getCenter(t);let s=0;for(let r=0,o=n.count;r<o;r++)Ge.fromBufferAttribute(n,r),s=Math.max(s,t.distanceToSquared(Ge)),Ge.fromBufferAttribute(e,r),s=Math.max(s,t.distanceToSquared(Ge));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};var F=Me(be(),1);F.UniformsLib.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new F.Vector2},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};F.ShaderLib.line={uniforms:F.UniformsUtils.merge([F.UniformsLib.common,F.UniformsLib.fog,F.UniformsLib.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Ee=class extends F.ShaderMaterial{constructor(n){super({type:"LineMaterial",uniforms:F.UniformsUtils.clone(F.ShaderLib.line.uniforms),vertexShader:F.ShaderLib.line.vertexShader,fragmentShader:F.ShaderLib.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(n)}get color(){return this.uniforms.diffuse.value}set color(n){this.uniforms.diffuse.value=n}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(n){n===!0!==this.worldUnits&&(this.needsUpdate=!0),n===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(n){this.uniforms.linewidth&&(this.uniforms.linewidth.value=n)}get dashed(){return"USE_DASH"in this.defines}set dashed(n){n===!0!==this.dashed&&(this.needsUpdate=!0),n===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(n){this.uniforms.dashScale.value=n}get dashSize(){return this.uniforms.dashSize.value}set dashSize(n){this.uniforms.dashSize.value=n}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(n){this.uniforms.dashOffset.value=n}get gapSize(){return this.uniforms.gapSize.value}set gapSize(n){this.uniforms.gapSize.value=n}get opacity(){return this.uniforms.opacity.value}set opacity(n){this.uniforms&&(this.uniforms.opacity.value=n)}get resolution(){return this.uniforms.resolution.value}set resolution(n){this.uniforms.resolution.value.copy(n)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(n){this.defines&&(n===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),n===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Je=new H.Vector4,rt=new H.Vector3,at=new H.Vector3,N=new H.Vector4,Z=new H.Vector4,ue=new H.Vector4,Qe=new H.Vector3,Ke=new H.Matrix4,q=new H.Line3,lt=new H.Vector3,Fe=new H.Box3,Ne=new H.Sphere,he=new H.Vector4,ge,ke;function ct(c,n,e){return he.set(0,0,-n,1).applyMatrix4(c.projectionMatrix),he.multiplyScalar(1/he.w),he.x=ke/e.width,he.y=ke/e.height,he.applyMatrix4(c.projectionMatrixInverse),he.multiplyScalar(1/he.w),Math.abs(Math.max(he.x,he.y))}function Vt(c,n){let e=c.matrixWorld,t=c.geometry,s=t.attributes.instanceStart,r=t.attributes.instanceEnd,o=Math.min(t.instanceCount,s.count);for(let i=0,a=o;i<a;i++){q.start.fromBufferAttribute(s,i),q.end.fromBufferAttribute(r,i),q.applyMatrix4(e);let l=new H.Vector3,f=new H.Vector3;ge.distanceSqToSegment(q.start,q.end,f,l),f.distanceTo(l)<ke*.5&&n.push({point:f,pointOnLine:l,distance:ge.origin.distanceTo(f),object:c,face:null,faceIndex:i,uv:null,uv1:null})}}function Ut(c,n,e){let t=n.projectionMatrix,r=c.material.resolution,o=c.matrixWorld,i=c.geometry,a=i.attributes.instanceStart,l=i.attributes.instanceEnd,f=Math.min(i.instanceCount,a.count),p=-n.near;ge.at(1,ue),ue.w=1,ue.applyMatrix4(n.matrixWorldInverse),ue.applyMatrix4(t),ue.multiplyScalar(1/ue.w),ue.x*=r.x/2,ue.y*=r.y/2,ue.z=0,Qe.copy(ue),Ke.multiplyMatrices(n.matrixWorldInverse,o);for(let u=0,x=f;u<x;u++){if(N.fromBufferAttribute(a,u),Z.fromBufferAttribute(l,u),N.w=1,Z.w=1,N.applyMatrix4(Ke),Z.applyMatrix4(Ke),N.z>p&&Z.z>p)continue;if(N.z>p){let b=N.z-Z.z,d=(N.z-p)/b;N.lerp(Z,d)}else if(Z.z>p){let b=Z.z-N.z,d=(Z.z-p)/b;Z.lerp(N,d)}N.applyMatrix4(t),Z.applyMatrix4(t),N.multiplyScalar(1/N.w),Z.multiplyScalar(1/Z.w),N.x*=r.x/2,N.y*=r.y/2,Z.x*=r.x/2,Z.y*=r.y/2,q.start.copy(N),q.start.z=0,q.end.copy(Z),q.end.z=0;let y=q.closestPointToPointParameter(Qe,!0);q.at(y,lt);let g=H.MathUtils.lerp(N.z,Z.z,y),v=g>=-1&&g<=1,M=Qe.distanceTo(lt)<ke*.5;if(v&&M){q.start.fromBufferAttribute(a,u),q.end.fromBufferAttribute(l,u),q.start.applyMatrix4(o),q.end.applyMatrix4(o);let b=new H.Vector3,d=new H.Vector3;ge.distanceSqToSegment(q.start,q.end,d,b),e.push({point:d,pointOnLine:b,distance:ge.origin.distanceTo(d),object:c,face:null,faceIndex:u,uv:null,uv1:null})}}}var we=class extends H.Mesh{constructor(n=new ne,e=new Ee({color:Math.random()*16777215})){super(n,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let n=this.geometry,e=n.attributes.instanceStart,t=n.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,i=0,a=e.count;o<a;o++,i+=2)rt.fromBufferAttribute(e,o),at.fromBufferAttribute(t,o),s[i]=i===0?0:s[i-1],s[i+1]=s[i]+rt.distanceTo(at);let r=new H.InstancedInterleavedBuffer(s,2,1);return n.setAttribute("instanceDistanceStart",new H.InterleavedBufferAttribute(r,1,0)),n.setAttribute("instanceDistanceEnd",new H.InterleavedBufferAttribute(r,1,1)),this}raycast(n,e){let t=this.material.worldUnits,s=n.camera;if(s===null&&!t&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),t===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=n.params.Line2!==void 0&&n.params.Line2.threshold||0;ge=n.ray;let o=this.matrixWorld,i=this.geometry,a=this.material;ke=a.linewidth+r,i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere).applyMatrix4(o);let l;if(t)l=ke*.5;else{let p=Math.max(s.near,Ne.distanceToPoint(ge.origin));l=ct(s,p,a.resolution)}if(Ne.radius+=l,ge.intersectsSphere(Ne)===!1)return;i.boundingBox===null&&i.computeBoundingBox(),Fe.copy(i.boundingBox).applyMatrix4(o);let f;if(t)f=ke*.5;else{let p=Math.max(s.near,Fe.distanceToPoint(ge.origin));f=ct(s,p,a.resolution)}Fe.expandByScalar(f),ge.intersectsBox(Fe)!==!1&&(t?Vt(this,e):Ut(this,s,e))}onBeforeRender(n){let e=this.material.uniforms;e&&e.resolution&&(n.getViewport(Je),this.material.uniforms.resolution.value.set(Je.z,Je.w))}};var R=Me(be());var m={ink:1315860,ghost:9407364,green:3126555,yellow:11850764,red:14755372,pink:15634082,purple:9063632,paper:15987180},Lt={ink:{c:m.ink,w:1.6},bold:{c:m.ink,w:2.6},thin:{c:m.ink,w:1,o:.55},dash:{c:m.ink,w:1.2,d:!0,o:.75},ghost:{c:m.ghost,w:1,d:!0,o:.75,ds:.25,gs:.18},faint:{c:m.ghost,w:.8,o:.5},contour:{c:m.ink,w:.8,o:.35},contourMajor:{c:m.ink,w:1.1,o:.6},green:{c:m.green,w:2.8},greenThin:{c:m.green,w:1.4},greenDash:{c:m.green,w:2,d:!0,ds:.3,gs:.2},yellowDash:{c:m.yellow,w:2,d:!0,ds:.3,gs:.2},red:{c:m.red,w:2.4},redDash:{c:m.red,w:2,d:!0,ds:.25,gs:.18},pink:{c:m.pink,w:1.6,d:!0,ds:.4,gs:.3},purple:{c:m.purple,w:3}},De=new Set;function pt(c,n){for(let e of De)e.resolution.set(c,n)}var Ot={stand:[[-.09,0],[-.03,0],[0,.44],[.03,0],[.09,0],[.08,.5],[.12,.47],[.135,.76],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.135,.76],[-.12,.47],[-.08,.5]],walk:[[-.2,0],[-.13,0],[0,.42],[.11,0],[.18,0],[.08,.5],[.15,.5],[.12,.62],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.15,.6],[-.08,.53]],sit:[[-.09,.22],[.12,.22],[.12,0],[.19,0],[.19,.3],[.07,.33],[.09,.52],[.08,.6],[.03,.62],[-.03,.62],[-.08,.6],[-.1,.4]],talk:[[-.09,0],[-.03,0],[0,.44],[.03,0],[.09,0],[.08,.5],[.1,.55],[.26,.68],[.24,.73],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.135,.76],[-.12,.47],[-.08,.5]]},$e={};function jt(c){if($e[c])return $e[c];let n=new R.Shape(Ot[c].map(([t,s])=>new R.Vector2(t,s))),e=new R.Shape;return e.absarc(0,c==="sit"?.7:.93,.075,0,Math.PI*2,!1),$e[c]=new R.ShapeGeometry([n,e],10)}var ft=11,Ae=()=>((ft=ft*16807%2147483647)-1)/2147483646,J=(c,n)=>c+(n-c)*Ae(),Ze=class{constructor(n){this.id=n,this.group=new R.Group,this.mats=[],this.labels=[],this.figures=[],this.ticks=[],this.view={pos:new R.Vector3(16,10,18),target:new R.Vector3(0,2,0)},this.k=0}setView(n,e){return this.view={pos:new R.Vector3(...n),target:new R.Vector3(...e)},this}mat(n){let e=typeof n=="string"?Lt[n]:n,t=new Ee({color:e.c,linewidth:e.w,transparent:!0,opacity:e.o??1,dashed:!!e.d,dashSize:e.ds??.18,gapSize:e.gs??.13,worldUnits:!1,depthWrite:!1});return t.userData.base=e.o??1,this.mats.push(t),De.add(t),t}segs(n,e="ink",t=this.group){if(!n.length)return null;let s=new ne;s.setPositions(n);let r=new we(s,this.mat(e));return r.computeLineDistances(),t.add(r),r}poly(n,e="ink",t=!1,s=this.group){let r=[];for(let o=0;o<n.length-1;o++)r.push(...n[o],...n[o+1]);return t&&r.push(...n[n.length-1],...n[0]),this.segs(r,e,s)}box(n,e,t,s=[0,0,0],r="ink",o=0,i={}){let a=new R.Group;a.position.set(...s),a.rotation.y=o,this.group.add(a);let l=n/2,f=t/2,p=[[-l,0,-f],[l,0,-f],[l,0,f],[-l,0,f]],u=[];for(let x=0;x<4;x++){let h=p[x],y=p[(x+1)%4];i.noBottom||u.push(h[0],0,h[2],y[0],0,y[2]),u.push(h[0],e,h[2],y[0],e,y[2]),u.push(h[0],0,h[2],h[0],e,h[2])}if(this.segs(u,r,a),i.fill&&this.fillBox(n,e,t,[0,0,0],i.fill,i.fillOpacity??.08,a),i.floors){let x=[];for(let h=i.floors;h<e-.01;h+=i.floors)for(let y=0;y<4;y++){let g=p[y],v=p[(y+1)%4];x.push(g[0],h,g[2],v[0],h,v[2])}this.segs(x,i.floorStyle||"thin",a)}return a}fillBox(n,e,t,s,r,o=.08,i=this.group){let a=new R.MeshBasicMaterial({color:r,transparent:!0,opacity:o,depthWrite:!1,side:R.DoubleSide});a.userData.base=o,this.mats.push(a);let l=new R.Mesh(new R.BoxGeometry(n,e,t),a);return l.position.set(s[0],s[1]+e/2,s[2]),i.add(l),l}fill(n,e,t=.1,s="xz",r=0,o=this.group,i=!1){let a=new R.Shape(n.map(([u,x])=>new R.Vector2(u,x))),l=new R.ShapeGeometry(a),f=new R.MeshBasicMaterial({color:e,transparent:!i,opacity:t,depthWrite:i,side:R.DoubleSide});f.userData.base=t,this.mats.push(f);let p=new R.Mesh(l,f);return s==="xz"?(p.rotation.x=Math.PI/2,p.position.y=r):s==="yz"?(p.rotation.y=-Math.PI/2,p.position.x=r):p.position.z=r,o.add(p),p}circle(n,e=[0,0,0],t="ink",s="xz",r=72,o=0,i=Math.PI*2){let a=[];for(let l=0;l<=r;l++){let f=o+(i-o)*(l/r),p=Math.cos(f)*n,u=Math.sin(f)*n;a.push(s==="xz"?[e[0]+p,e[1],e[2]+u]:s==="xy"?[e[0]+p,e[1]+u,e[2]]:[e[0],e[1]+u,e[2]+p])}return this.poly(a,t)}grid(n,e,t,s="faint",r=0,o=0,i=0){let a=[];for(let l=-n/2;l<=n/2+1e-6;l+=t)a.push(o+l,r,i-e/2,o+l,r,i+e/2);for(let l=-e/2;l<=e/2+1e-6;l+=t)a.push(o-n/2,r,i+l,o+n/2,r,i+l);return this.segs(a,s)}dots(n,e,t,s=0){let r=[];for(let o=-n/2;o<=n/2;o+=t)for(let i=-e/2;i<=e/2;i+=t)r.push(o-.04,s,i,o+.04,s,i);return this.segs(r,{c:m.ink,w:1.4,o:.25})}stairs(n,e,t,s,r,o,i,a="green",l=-1){let f=[],p=e,u=t;for(let x=0;x<r;x++)f.push(n-s/2,p,u,n+s/2,p,u),f.push(n-s/2,p,u,n-s/2,p+o,u,n+s/2,p,u,n+s/2,p+o,u),p+=o,f.push(n-s/2,p,u,n+s/2,p,u),f.push(n-s/2,p,u,n-s/2,p,u+l*i,n+s/2,p,u,n+s/2,p,u+l*i),u+=l*i;return this.segs(f,a)}shelf(n,e,t,s=0,r="thin",o=4,i=null){let a=new R.Group;a.position.set(...t),a.rotation.y=s,this.group.add(a);let l=[],f=[],p=e/o;for(let u=0;u<=o;u++)l.push(-n/2,u*p,0,n/2,u*p,0);l.push(-n/2,0,0,-n/2,e,0,n/2,0,0,n/2,e,0);for(let u=0;u<o;u++){let x=-n/2+.05;for(;x<n/2-.05;){let h=p*J(.55,.85);Ae()>.1&&f.push(x,u*p,0,x,u*p+h,0),x+=J(.06,.16)}}return this.segs(l,r,a),this.segs(f,i||{c:m.ink,w:.8,o:.35},a),a}contours(n,e,t,s,r,o,i,a="contour",l=0,f=0){let p=[],u=[],x=(t-e)/o,h=(r-s)/o,y=[];for(let g=0;g<=o;g++){y.push([]);for(let v=0;v<=o;v++)y[g].push(n(e+v*x,s+g*h))}i.forEach((g,v)=>{let M=l&&v%l===0?u:p;for(let b=0;b<o;b++)for(let d=0;d<o;d++){let E=[[d,b],[d+1,b],[d+1,b+1],[d,b+1]],k=E.map(([z,L])=>y[L][z]),T=[];for(let z=0;z<4;z++){let L=k[z],I=k[(z+1)%4];if(L<g!=I<g){let O=(g-L)/(I-L),[Y,W]=E[z],[U,ee]=E[(z+1)%4];T.push([e+(Y+(U-Y)*O)*x,g+f,s+(W+(ee-W)*O)*h])}}T.length>=2&&M.push(...T[0],...T[1]),T.length===4&&M.push(...T[2],...T[3])}}),this.segs(p,a),u.length&&this.segs(u,"contourMajor")}person(n,e,t="green",s={}){let r=t==="green"?m.green:t==="yellow"?m.yellow:t==="red"?m.red:t==="ink"?m.ink:m.ghost,o=new R.MeshBasicMaterial({color:r,transparent:!0,opacity:1,side:R.DoubleSide,depthWrite:!0});o.userData.base=t==="ghost"?.6:1,this.mats.push(o);let i=new R.Group;i.position.set(...e),this.group.add(i);let a=new R.Mesh(jt(n),o),l=(s.h||1.75)/.98;if(a.scale.setScalar(l*J(.94,1.06)),i.add(a),s.ring===!0&&t!=="ghost"){let f=[],p=s.ringR||.45;for(let u=0;u<40;u++){let x=u/40*Math.PI*2,h=(u+1)/40*Math.PI*2;f.push(Math.cos(x)*p,.01,Math.sin(x)*p,Math.cos(h)*p,.01,Math.sin(h)*p)}this.segs(f,t==="red"?"redDash":t==="green"?"greenThin":"thin",i)}return this.figures.push({g:i,mesh:a,fixed:s.yaw}),i}label(n,e,t=""){return this.labels.push({text:n,pos:new R.Vector3(...e),cls:t}),this}tick(n){return this.ticks.push(n),this}setK(n){this.k=n;for(let e of this.mats)e.opacity=e.userData.base*n;this.group.visible=n>.002}};var Xe=Me(be());var It=(c,n,e)=>{let t=Math.min(1,Math.max(0,(e-c)/(n-c)));return t*t*(3-2*t)},ve=(c,n,e)=>c+(n-c)*e,qe=(c,n)=>{let e=Math.sin(c*127.1+n*311.7)*43758.5453;return e-Math.floor(e)},ut=(c,n)=>{let e=Math.floor(c),t=Math.floor(n),s=c-e,r=n-t,o=s*s*(3-2*s),i=r*r*(3-2*r),a=qe(e,t),l=qe(e+1,t),f=qe(e,t+1),p=qe(e+1,t+1);return a+(l-a)*o+(f-a)*i+(a-l-f+p)*o*i},se={half:20,up:8,upZ0:-18,upZ1:-13,lowZ0:12.5,lowZ1:17.5},w={x0:1.7,x1:7.9,z0:-5.4,z1:4.3,floor:3.6,tier:2.2};function C(c,n){let{up:e,upZ1:t,lowZ0:s}=se;if(n<=t)return e;if(n>=s)return 0;let r=(n-t)/(s-t),o=e*(1-(.55*r+.45*It(.15,.95,r)));return o+=(ut(c*.19+3,n*.19)-.5)*2.4*Math.sin(Math.PI*r),o}function Ue(c){let{up:n,upZ1:e,lowZ0:t}=se;return c<=e?n:c<w.z0?ve(n,w.floor,(c-e)/(w.z0-e)):c<=w.z1?w.floor:c<t?ve(w.floor,0,(c-w.z1)/(t-w.z1)):0}var ht=(c=.5)=>{let n=[];for(let e=.25;e<se.up;e+=c)n.push(e);return n};function _e(c,n={}){let{half:e,up:t,upZ0:s,upZ1:r,lowZ0:o,lowZ1:i}=se;(l=>{let f=[];for(let u of[-e,e]){for(let x=0;x<60;x++){let h=-e+x/60*2*e,y=-e+(x+1)/60*2*e;f.push(u,C(u,h),h,u,C(u,y),y)}f.push(u,-1.2,-e,u,-1.2,e,u,-1.2,-e,u,t,-e,u,-1.2,e,u,0,e)}f.push(-e,-1.2,-e,e,-1.2,-e,-e,t,-e,e,t,-e,-e,-1.2,e,e,-1.2,e,-e,0,e,e,0,e),c.segs(f,l)})(n.edge||"thin"),c.contours(C,-e,e,r,o,90,ht(.5),"contour",4);for(let[l,f,p]of[[s,r,t],[o,i,0]])c.segs([-e,p,l,e,p,l,-e,p,f,e,p,f],"thin"),c.segs([-e,p,(l+f)/2,e,p,(l+f)/2],"ghost");if(c.label("Javakhishvili st.",[-14,t+.6,(s+r)/2],"small"),c.label("Sakanela st. \xB7 embankment",[-12,.6,(o+i)/2],"small"),c.label("\u2192 Mtkvari",[14,.4,e+1.5],"small"),n.context!==!1){let l=[[13.4,6.8,3.6,3,7,.25],[-13.2,6.2,3.1,3.4,5,-.3],[15.5,-6.6,3.4,3.2,13,.12],[-17,-2.8,2.6,2.8,7,.5],[7.4,9.8,2.3,2,5,-.6]];for(let[d,E,k,T,z,L]of l){let I=C(d,E)-.3,O=n.ruins==="bold"?"ink":"ghost";c.box(k,z*.65,T,[d,I,E],O,L,{noBottom:!0,floors:2.4,floorStyle:n.ruins==="bold"?"thin":"faint"}),c.box(k,z*.35,T,[d,I+z*.65,E],n.ruins==="bold"?"dash":"faint",L,{noBottom:!0})}let f=-9.7,p=-9.6,u=C(f,p)-.2,x=n.museum==="bold"?"bold":"thin";c.box(3.7,2.4,2.7,[f,u,p],x,.05);let h=(d,E,k)=>[f+d,u+E,p+k];c.poly([h(-1.85,2.4,-1.35),h(0,3.6,0),h(1.85,2.4,1.35)],x),c.poly([h(1.85,2.4,-1.35),h(0,3.6,0),h(-1.85,2.4,1.35)],x);for(let[d,E,k]of[[16,3.7,21],[11,2.6,15],[-5,4.5,6],[-10.5,2.8,4]])c.box(E,k,2.2,[d,t+.3,-19],"faint");let y=17.4,g=2.3,v=C(y,g),M=18,b=[];for(let d=0;d<M;d+=1.1)b.push(y-.3,v+d,g,y+.3,v+d+1.1,g,y+.3,v+d,g,y-.3,v+d+1.1,g);b.push(y-.3,v,g,y-.3,v+M,g,y+.3,v,g,y+.3,v+M,g),b.push(y+3,v+M,g,y-15,v+M,g,y,v+M+2,g,y-15,v+M,g,y,v+M+2,g,y+3,v+M,g),b.push(y-10,v+M,g,y-10,v+M-6,g),c.segs(b,"faint")}}function Ct(c,n={}){let{up:e,upZ1:t,lowZ0:s}=se,r=w.floor,o=r+w.tier,i=o+w.tier;for(let f of n.sides||[-1,1]){let p=f*w.x0,u=f*w.x1,x=(p+u)/2,h=w.x1-w.x0,y=w.z1-w.z0,g=(w.z0+w.z1)/2;c.box(h,i-r,y,[x,r,g],"ink",0,{floors:w.tier,floorStyle:"ink",fill:m.ink,fillOpacity:n.fillOpacity??.035});let v=[];for(let M=w.z0+1;M<w.z1;M+=1)v.push(p,r,M,p,i,M);if(c.segs(v,"thin"),n.shelves!==!1)for(let M of[r,o])for(let b=w.z0+1.3;b<w.z1-.8;b+=1.6)c.shelf(h*.55,1.5,[u-f*(.5+h*.275),M,b],0,"greenThin",4,{c:m.green,w:.8,o:.5})}c.box(w.x0*2,w.tier,3,[0,o,-.5],"ink",0,{fill:m.green,fillOpacity:.06});let a=[],l=(f,p,u,x)=>{let h=Math.max(1,Math.round((p-f)/.45)),y=(p-f)/h,g=(u-x)/h;for(let v=0;v<h;v++){let M=f+y*v,b=u-g*v;a.push(-1.3,b,M,1.3,b,M,-1.3,b,M,-1.3,b-g,M,1.3,b,M,1.3,b-g,M,-1.3,b-g,M,1.3,b-g,M),a.push(-1.3,b-g,M,-1.3,b-g,M+y,1.3,b-g,M,1.3,b-g,M+y)}};l(t,w.z0,e,w.floor),l(w.z1,s,w.floor,0),c.segs(a,"green"),c.fill([[-1.3,w.z0],[1.3,w.z0],[1.3,w.z1],[-1.3,w.z1]],m.green,.16,"xz",w.floor+.01),c.poly([[-1.3,w.floor,w.z0],[-1.3,w.floor,w.z1]],"green"),c.poly([[1.3,w.floor,w.z0],[1.3,w.floor,w.z1]],"green"),c.box(w.x1-w.x0-1.5,.01,w.z0-t,[(w.x0+w.x1)/2,e,(t+w.z0)/2],"greenThin")}function dt(c,n=6){let e=[];for(let t=0;t<n;t++){let s=c.person(t%3?"walk":"stand",[J(-.8,.8),0,0],"green",{ringR:.5});e.push({g:s,ph:t/n,sp:J(.012,.02),dir:t%2?1:-1})}c.tick(t=>{for(let s of e){let r=(s.ph+t*s.sp)%1;s.dir<0&&(r=1-r);let o=ve(se.upZ1-1,se.lowZ0+1,r);s.g.position.set(s.g.position.x,Ue(o),o)}})}function gt(){let c={},n=e=>c[e]=new Ze(e);{let e=n("cover"),t=6,s=8.5,r=a=>{let l=[[0,0,-s/2],[a*t,.6,-s/2],[a*t,.6,s/2],[0,0,s/2]];e.poly(l,"ink",!0);let f=[];for(let p=0;p<16;p++){let u=-s/2+1+p*.42,x=J(.5,1)*(t-1.2);a<0&&f.push(-.6,.06,u,-.6-x,.06+.6*(x/t),u)}e.segs(f,"faint")};r(-1),r(1),e.segs([0,0,-s/2,0,0,s/2],"bold");let o=(a,l)=>3.2*Math.exp(-((a-3.2)**2+(l+.3)**2)/5)+.6;e.contours(o,.4,5.8,-3.8,3.8,50,[.9,1.3,1.7,2.1,2.5,2.9,3.3],"contour");let i=[];for(let a=0;a<=40;a++){let l=a/40,f=ve(1,5.2,l),p=Math.sin(l*5)*1.2;i.push([f,o(f,p)+.05,p])}e.poly(i,"green"),e.person("walk",[3,o(3,.2),.2],"green",{h:.9,ringR:.3}),e.person("stand",[-3.4,.4,1.5],"green",{h:.9,ringR:.3}),e.person("stand",[-1.8,.2,-2.4],"red",{h:.9,ringR:.3}),e.label("BUNDLE SPACE",[-3,.5,-s/2-.8],"title"),e.setView([7,9,11],[.4,.6,0])}{let e=n("name"),t=22,s=13;e.box(.6,s,t,[-4,0,-t/2+4],"ink",0,{fill:m.ink,fillOpacity:.022});let r=[];for(let o=4;o<s-1;o+=2.2)for(let i=-16;i<2;i+=3.2)r.push([i,o]);for(let[o,i]of r.filter(()=>Ae()<.45))e.poly([[-3.65,i,o],[-3.65,i,o+1.8],[-3.65,i+1.2,o+1.8],[-3.65,i+1.2,o]],"greenThin",!0);e.box(.6,s+4,t,[4,0,-t/2+4],"pink",0,{fill:m.pink,fillOpacity:.12}),e.fill([[-3.7,-14],[0,-14],[0,4],[-3.7,4]],m.green,.12,"xz",.01),e.poly([[0,0,-14],[0,0,4]],"dash"),e.segs([-3.7,0,4,3.7,0,4],"thin"),e.person("stand",[-2,0,1.5],"green"),e.person("walk",[2.2,0,-1],"red"),e.label("public in nature",[-2,2.6,1.5],"green"),e.label("public in name",[2.2,2.6,-1],"red"),e.setView([1,3.2,17],[0,5,-6])}{let e=n("enclosed");e.dots(36,14,1.5),e.box(7,9,7,[-13,0,0],"ink",0,{floors:3,fill:m.ink,fillOpacity:.022}),e.poly([[-11.6,0,3.52],[-11.6,2.4,3.52],[-10.4,2.4,3.52],[-10.4,0,3.52]],"red"),e.person("stand",[-11,0,6],"red"),e.box(9,6,8,[0,4.2,0],"ink",0,{floors:3,fill:m.ink,fillOpacity:.022});for(let[t,s]of[[-4,-3.5],[4,-3.5],[-4,3.5],[4,3.5]])e.segs([t,0,s,t,4.2,s],"ink");e.fill([[-6,-5],[6,-5],[6,5],[-6,5]],m.green,.14,"xz",.01),e.poly([[-17,.02,0],[17,.02,0]],"greenDash"),e.person("walk",[-2,0,1],"green"),e.person("sit",[1.5,0,-1.5],"green"),e.person("stand",[3,0,2],"green"),e.person("walk",[.5,0,3.5],"green"),e.poly([[9,0,-5],[17,0,-5],[17,0,5],[9,0,5]],"dash",!0),e.person("stand",[12,0,1],"green"),e.person("walk",[14.5,0,-2],"green"),e.label("building",[-13,10.2,0]),e.label("intermediate model",[0,11.4,0],"green"),e.label("public space",[13,.6,5.5]),e.setView([6,14,34],[0,3.5,0])}{let e=n("agents");e.box(16,11,.6,[0,0,-3],"ink",0,{fill:m.ink,fillOpacity:.022}),e.circle(3.2,[3,6.5,-2.65],"ink","xy"),e.circle(3.2,[3,6.5,-2.65],{c:m.pink,w:4,o:.5},"xy",72,-.6,1.2),e.fill(Array.from({length:48},(t,s)=>[3+Math.cos(s/48*6.283)*3.2,6.5+Math.sin(s/48*6.283)*3.2]),m.pink,.16,"xy",-2.66),e.poly([[2.3,3.3,-2.64],[2.3,5.6,-2.64],[3.5,5.6,-2.64],[3.5,3.3,-2.64]],"ink",!0);for(let t=0;t<4;t++)e.box(16,.45,1.1,[0,t*.45,1.6-t*1.1],t===3?"green":"greenThin",0,{noBottom:t>0});e.person("sit",[-5,.45,2.05],"green"),e.person("sit",[-3.8,.9,.95],"green"),e.person("sit",[-1.5,1.35,-.15],"green"),e.person("sit",[4.2,.9,.95],"green"),e.person("stand",[6.2,0,3.6],"green"),e.person("walk",[-6.5,0,4],"green"),e.label("sit on its edge",[-3.8,3.8,1]),e.label("a pathway",[-6.5,2.6,4.5]),e.label("a play inside",[3,10.4,-2.6],"red"),e.setView([-6,6,22],[0,4,0])}{let e=n("requisites");e.dots(20,26,1.5),e.box(8,8,8,[0,2.2,-6],"ink",0,{fill:m.ink,fillOpacity:.022}),e.segs([-2,0,-2,-2,2.2,-2,2,0,-2,2,2.2,-2],"ink"),e.fill([[-2,4.2],[2,4.2],[2,8.2],[-2,8.2]],m.pink,.35,"xy",-1.98),e.poly([[-2,4.2,-1.98],[2,4.2,-1.98],[2,8.2,-1.98],[-2,8.2,-1.98]],"red",!0),[["knowledge",7.5],["interest",4.5],["belonging",1.5]].forEach(([s,r],o)=>{let i=4.2-o*.6,a=3.6-o*.3;e.poly([[-i/2,0,r],[-i/2,a,r],[i/2,a,r],[i/2,0,r]],o===2?"redDash":"dash"),e.label(s,[i/2+.4,a,r],o===2?"red small":"small")}),e.person("stand",[0,0,10],"red"),e.person("walk",[-.4,0,3],"ink",{ring:!1}),e.person("stand",[-6,0,9],"ghost"),e.person("walk",[6.5,0,7],"ghost"),e.label("logical",[-5.5,4.6,6.5],"small"),e.label("sensual",[-5.5,3.6,1.5],"small"),e.setView([13,7,19],[0,3,0])}{let e=n("inclusion");for(let t of[-1,1])e.box(6,12,10,[t*7.5,0,0],"ink",0,{floors:4,floorStyle:"ink",fill:m.green,fillOpacity:.07}),e.shelf(4.2,2,[t*7.5,4,-4.9],0,"greenThin",3,{c:m.green,w:.8,o:.5});e.box(9,.5,10,[0,4,0],"ink"),e.fill([[-4.5,-5],[4.5,-5],[4.5,5],[-4.5,5]],m.green,.12,"xz",4.51);for(let t of[-2.2,2.2])for(let s of[-3.5,0,3.5])e.segs([t,0,s,t,4,s],"thin");e.segs([-4.5,0,-12,-4.5,0,12,4.5,0,-12,4.5,0,12],"thin"),e.segs([0,0,-12,0,0,12],"ghost"),e.fill([[-4.5,-12],[4.5,-12],[4.5,12],[-4.5,12]],m.ink,.05,"xz",0),[[-1,4.5,1,"stand"],[1.5,4.5,-2,"walk"],[3,4.5,2,"stand"],[-1.5,0,4,"walk"],[1.2,0,7,"walk"],[-7,0,3,"stand"],[-8.5,4,2,"sit"],[7.5,8,2,"stand"],[8,0,2.5,"walk"],[6.5,4,3,"sit"],[-7.5,12,1,"walk"],[7,12,-1,"stand"]].forEach(([t,s,r,o])=>e.person(o,[t,s,r],"green")),e.label("no line between building and street",[0,13.6,0],"green"),e.setView([3,9,30],[0,5,0])}{let e=n("threshold");e.box(8,9,8,[0,0,-2],"bold",.5,{fill:m.ink,fillOpacity:.04}),e.box(8,9,8,[0,-9,-2],{c:m.ink,w:1,o:.18,d:!0},.5);let t=[];for(let[i,a]of[[-4,-4],[4,-4],[4,4],[-4,4]]){let l=Math.cos(.5),f=Math.sin(.5),p=i*l+a*f,u=-i*f+a*l-2;t.push(p,9,u,p,34,u)}e.segs(t,"pink"),e.fillBox(8,25,8,[0,9,-2],m.pink,.1).rotation.y=.5;let s=[],r=Math.cos(.5),o=Math.sin(.5);for(let[i,a]of[[-5.5,-5.5],[5.5,-5.5],[5.5,5.5],[-5.5,5.5],[-5.5,-5.5]])s.push([i*r+a*o,.02,-i*o+a*r-2]);e.poly(s,"redDash"),e.person("stand",[.8,0,6.5],"red",{yaw:Math.PI}),e.label("museum",[1,9.8,2],"big"),e.label("visual consumption only",[-6,1.2,6],"red small"),e.setView([-3,2.2,21],[0,6.5,-2])}{let e=n("cities");e.grid(30,14,1,"faint"),e.box(18,.45,.7,[0,0,-3],"ink"),e.box(18,5,.3,[0,0,-4.2],"thin",0,{fill:m.ink,fillOpacity:.022});for(let s=0;s<11;s++)e.person("sit",[-8+s*1.6,.45,-3.1],"yellow",{ring:!1});[["walk","walk"],["stand","stand"],["sit","sit"],["stand","watch"],["stand","listen"],["talk","talk"]].forEach(([s,r],o)=>{let i=-11+o*4.4;e.person(s,[i,0,2.5],"yellow"),s==="sit"&&e.box(1,.45,.6,[i,0,2.5],"thin"),r==="talk"&&e.person("stand",[i+.9,0,2.5],"yellow",{ring:!1}),r==="watch"&&e.poly([[i,1.6,2.5],[i+3,1.2,8]],"yellowDash"),e.label(r,[i,-.1,4.2],"small")}),e.label("5 km/h",[12,.6,7],"big"),e.poly([[-14,.02,6.5],[10,.02,6.5]],"dash"),e.segs([10,.02,6.5,9.3,.02,6.1,10,.02,6.5,9.3,.02,6.9],"ink"),e.setView([4,7,21],[0,1.6,0])}{let e=n("access");e.dots(26,20,1.5),e.box(10,4,6,[0,0,-4],"ink",0,{fill:m.ink,fillOpacity:.022}),e.box(11,4.5,9,[-.5,4,-2.5],"ink",0,{fill:m.ink,fillOpacity:.022}),e.box(4.5,4,5.5,[2.2,8.5,-4],"thin");for(let t of[-5.8,4.8])e.segs([t,0,1.9,t,4,1.9],"ink");e.fill([[-5.8,-1],[4.8,-1],[4.8,2],[-5.8,2]],m.green,.22,"xz",.01),e.poly([[-5.8,.02,-1],[4.8,.02,-1],[4.8,.02,2],[-5.8,.02,2]],"greenDash",!0),e.box(9,.45,.6,[-.5,0,-.6],"greenThin"),[-4,-3,-2.2,-1,.3,1.2].forEach(t=>e.person("sit",[t,.45,-.7],"green",{ring:!1})),e.person("stand",[2.8,0,1],"green"),e.person("stand",[3.5,0,1.2],"green"),e.person("walk",[-8,0,6],"ghost"),e.person("walk",[7,0,7],"ghost"),e.label("public",[-9,.4,7]),e.label("in-between",[-.5,.4,2.8],"green"),e.label("public",[9,.4,7]),e.setView([9,6,20],[0,3.5,0])}{let e=n("tube"),t=34,s=6,r=2.4,o=2.1,i=[],a=[];for(let h=-t/2;h<=t/2+.01;h+=1.7){let y=Math.abs(Math.abs(h)-t/2)<.9?a:i;for(let g=0;g<48;g++){let v=g/48*Math.PI*2,M=(g+1)/48*Math.PI*2;y.push(h,s+r+Math.sin(v)*r,Math.cos(v)*o,h,s+r+Math.sin(M)*r,Math.cos(M)*o)}}e.segs(i,{c:m.ink,w:1,o:.4}),e.segs(a,"ink");let l=[];for(let h of[.35,1.2,1.95,2.8,Math.PI+.35,Math.PI+2.8])l.push(-t/2,s+r+Math.sin(h)*r,Math.cos(h)*o,t/2,s+r+Math.sin(h)*r,Math.cos(h)*o);e.segs(l,"thin"),e.segs([-t/2,s,-1.6,t/2,s,-1.6,-t/2,s,1.6,t/2,s,1.6],"ink"),e.fill([[-t/2,-1.6],[t/2,-1.6],[t/2,1.6],[-t/2,1.6]],m.green,.12,"xz",s+.01);for(let h=-t/2+1.5;h<t/2-1;h+=1.6)for(let y of[-1.2,1.2])Ae()<.8&&e.box(1.1,J(.9,1.6),.7,[h,s,y],{c:m.ink,w:.9,o:.6});let f=[];for(let h=0;h<6;h++){let y=-9+h*3.6;f.push(y-.5,0,-14,y-.5,0,14,y+.5,0,-14,y+.5,0,14)}e.segs(f,"thin");let p=[];for(let h=-14;h<=14;h+=.9)p.push(-10.5,0,h,10.5,0,h);e.segs(p,"faint");let u=[];for(let h of[-1,1]){let g=s/14,v=.5;for(let M=0;M<14;M++){let b=h*(t/2+M*v),d=s-M*g;u.push(b,d,-1.2,b,d,1.2,b,d,-1.2,b,d-g,-1.2,b,d,1.2,b,d-g,1.2,b,d-g,-1.2,b+h*v,d-g,-1.2,b,d-g,1.2,b+h*v,d-g,1.2,b,d-g,-1.2,b,d-g,1.2)}}e.segs(u,"ink");let x=[];for(let h=0;h<9;h++)x.push({g:e.person(h%2?"walk":"stand",[0,s,J(-.5,.5)],"green",{ringR:.4}),ph:Ae(),sp:J(.01,.02)*(h%2?1:-1)});e.tick(h=>{for(let y of x)y.g.position.x=-t/2+1+((y.ph+h*y.sp)%1+1)%1*(t-2)}),e.label("station square",[-t/2-6,.6,3],"small"),e.label("nadzaladevi",[t/2+6,.6,3],"small"),e.label("177 m",[0,s+r*2+1.6,0],"big"),e.segs([-t/2,s+r*2+.8,0,t/2,s+r*2+.8,0,-t/2,s+r*2+.4,0,-t/2,s+r*2+1.2,0,t/2,s+r*2+.4,0,t/2,s+r*2+1.2,0],"dash"),e.setView([10,14,34],[0,4.5,0])}{let e=n("bellinzona"),t=(l,f)=>Math.max(0,9*Math.exp(-((f+16)**2)/50)+3*ut(l*.15,f*.15)+.25*(l-6)*(l>6?1:0));e.contours(t,-6,30,-30,10,80,[.8,1.6,2.4,3.2,4,4.8,5.6,6.4,7.2,8,8.8,9.6],"contour",3);for(let[l,f,p,u,x]of[[-14,-6,4,5,9],[-19,-1,4,4,13],[-13,4,4,4,7],[-20,7,4,5,10],[-18,-10,4,4,6]])e.box(p,x,u,[l,0,f],"faint");let s=3.2,r=-11,o=24;e.box(o-r,.3,2.4,[(r+o)/2,s,0],"ink"),e.fill([[r,-1.2],[o,-1.2],[o,1.2],[r,1.2]],m.green,.16,"xz",s+.31);let i=[];for(let l=r;l<=o;l+=2.5)i.push(l,s+.3,-1.2,l,s+3,-1.2,l,s+3,-1.2,l,s+3,1.2,l,s+.3,1.2,l,s+3,1.2,l,0,0,l,s,0);i.push(r,s+3,-1.2,o,s+3,-1.2,r,s+3,1.2,o,s+3,1.2),e.segs(i,"greenThin");let a=[];for(let l=0;l<5;l++)a.push({g:e.person("walk",[0,s+.3,J(-.5,.5)],"green",{ringR:.4}),ph:l/5,sp:.012*(l%2?1:-1)});e.tick(l=>{for(let f of a)f.g.position.x=r+1+((f.ph+l*f.sp)%1+1)%1*(o-r-2)}),e.label("city",[-17,14,0]),e.label("Ticino valley",[24,1,6]),e.label("the walkway",[6,7.6,0],"green"),e.setView([4,18,34],[3,2,-3])}{let e=n("bundle");for(let s of[-1,1])for(let r=-26;r<6;r+=4)e.shelf(4,9,[s*2.2,0,r],s*Math.PI/2,"thin",9,{c:m.ink,w:.7,o:.22});e.fill([[-1.5,-28],[1.5,-28],[1.5,6],[-1.5,6]],m.green,.2,"xz",.01),e.poly([[-1.5,.02,-28],[-1.5,.02,6]],"green"),e.poly([[1.5,.02,-28],[1.5,.02,6]],"green");for(let[s,r,o]of[[-8,3,16],[-5,2.5,22],[6,3,18],[9,3,12],[-11,3,11],[12,3,20]])e.box(r,o,3,[s,0,-40],"faint");e.circle(7,[-3.2,.03,0],"dash"),e.circle(7,[3.2,.03,0],"dash"),e.label("public building",[-7,.4,7.5],"small"),e.label("infrastructure",[7,.4,7.5],"small"),e.label("bundle space",[0,.4,4.5],"green");let t=e.person("walk",[0,0,-4],"green");e.tick(s=>{t.position.z=4-s*.9%30}),e.person("stand",[.4,0,-14],"green"),e.setView([-7,5,15],[0,4.5,-9]),e.fit=.42}{let e=n("site");_e(e),e.label("the void in the centre",[0,6,0],"small"),e.setView([30,26,40],[0,2,0]),e.fit=.66}{let e=n("swing");_e(e,{ruins:"bold"}),e.label("demolished since 1952 \xB7 stopped 2008",[14,12,6],"red small"),e.person("stand",[9,C(9,4),4],"ghost"),e.person("walk",[-6,C(-6,2),2],"ghost"),e.setView([36,14,26],[2,3,0]),e.fit=.66}{let e=n("remembrance");_e(e,{museum:"bold"}),e.label("Mikheil Javakhishvili house-museum \xB7 1900\u20131937",[-9.7,C(-9.7,-9.6)+5,-9.6]),e.person("stand",[-7.4,C(-7.4,-8),-8],"green"),e.setView([-20,13,10],[-9,5,-9]),e.fit=.5}{let e=n("newpath");_e(e);let t=[[0,se.up+.15,-15.5],[0,Ue(-13)+.15,-13]];for(let s=-12;s<=12.5;s+=.5)t.push([0,Ue(s)+.15,s]);t.push([0,.15,15],[9,.15,15]),e.poly(t,"green"),e.poly(t.map(([s,r,o])=>[s,r+.02,o]),{c:m.green,w:8,o:.18}),dt(e,5),e.label("new convenient axis",[1.5,9.5,-10],"green"),e.setView([24,20,30],[0,3,0]),e.fit=.66}{let e=n("masterplan");_e(e,{context:!0});let t=[[-8.5,-13],[8.5,-13],[8.5,12.5],[-8.5,12.5]].map(([o,i])=>[o,C(o,i)+.1,i]),s=[];for(let o=0;o<4;o++){let[i,,a]=t[o],[l,,f]=t[(o+1)%4];for(let p=0;p<20;p++){let u=p/20,x=(p+1)/20,h=ve(i,l,u),y=ve(a,f,u),g=ve(i,l,x),v=ve(a,f,x);s.push(h,C(h,y)+.1,y,g,C(g,v)+.1,v)}}e.segs(s,"redDash"),e.label("the plot \xB7 2500 m\xB2",[8.5,7,-13],"red");let r=[];for(let o=-15.5;o<=15;o+=.5)r.push([0,Math.max(Ue(o),C(0,o))+.15,o]);e.poly(r,"green"),e.setView([.01,62,6],[0,0,0])}{let e=n("curtains"),t=34,s=[],r=[],o=[];for(let i=-t/2;i<=t/2;i+=1.6)s.push(i,0,0,i,2.6,0,i,0,2.2,i,2.8,2.2),r.push(i,2.6,-.2,i,2.85,2.4);r.push(-t/2,2.6,-.2,t/2,2.6,-.2,-t/2,2.85,2.4,t/2,2.85,2.4,-t/2,2.72,1.1,t/2,2.72,1.1),e.segs(s,"ink"),e.segs(r,"thin");for(let i=-t/2;i<t/2;i+=J(.9,1.5)){let a=J(.6,1.1),l=J(.8,1.4),f=J(.6,1.1);o.push(i,f,2.2,i+a,f,2.2,i+a,f,2.2,i+a,f+l,2.2,i+a,f+l,2.2,i,f+l,2.2,i,f+l,2.2,i,f,2.2)}e.segs(o,{c:m.ink,w:.8,o:.4}),e.fill([[-t/2,0],[t/2,0],[t/2,2.2],[-t/2,2.2]],m.ink,.05,"xz",.01),e.segs([-t/2,0,-3.5,t/2,0,-3.5,-t/2,0,-1,t/2,0,-1],"ghost"),e.person("walk",[3,0,1.1],"green"),e.person("walk",[-6,0,1.2],"ghost"),e.fill([[8.5,0],[t/2,0],[t/2,2.2],[8.5,2.2]],m.green,.2,"xz",.02),e.label("\u201Ctemporary\u201D cover",[-10,3.6,1]),e.label("rekindled",[13,.5,3.4],"green"),e.setView([-19,2.1,-1.5],[6,1.4,1.3]),e.fit=.2}{let e=n("hill");_e(e);let t=i=>{let a=new Xe.CatmullRomCurve3(i.map(([f,p])=>new Xe.Vector3(f,0,p))),l=a.getPoints(120).map(f=>[f.x,C(f.x,f.z)+.12,f.z]);return e.poly(l,"purple"),a},s=t([[10.3,12.2],[9.4,9.1],[11.7,4.6],[9.7,.6],[11.1,-4.6],[9.4,-9.7],[10.3,-12.9]]),r=t([[-5.7,12.2],[-7.4,8.6],[-9.4,4.9],[-7.4,.6],[-8.9,-4],[-6.9,-7.4],[-4.6,-12.9]]);t([[11.1,-4.6],[14.3,-1.7],[18.3,-2.6]]);let o=[[s,.1],[s,.55],[r,.3],[r,.8]].map(([i,a],l)=>({g:e.person(l%2?"walk":"stand",[0,0,0],"green",{ringR:.5}),c:i,ph:a}));e.tick(i=>{for(let a of o){let l=a.c.getPoint((a.ph+i*.012)%1);a.g.position.set(l.x,C(l.x,l.z),l.z)}}),e.label("footstep-carved paths",[11,7,-4],"small"),e.setView([32,16,30],[2,3,0]),e.fit=.66}{let e=n("program");[["served","green",[["lobby",5,4],["book library",7,5],["reading",5,4],["media room",3.5,3],["kids area",3.5,3],["terrace",5,3]]],["servant","ink",[["reception",3,2.5],["wardrobe",2.5,2.5],["offices",4,3],["archive",4,3],["storage",3,2.5]]],["service","ghost",[["HVAC",3,3],["generator",3,3]]]].forEach(([s,r,o],i)=>{let a=(2-i)*4.6,l=-12;o.forEach(([f,p,u],x)=>{let h=x%2*1.5-.75;e.box(p,2,u,[l+p/2,a,h],r==="green"?"green":r,0,r==="green"?{fill:m.green,fillOpacity:.1}:{}),e.label(f,[l+p/2,a+2.6,h],r==="green"?"green small":"small"),l+=p+.8}),e.label(s,[-15.5,a+1,0],"big"),e.segs([-13,a,0,-14.5,a,0],"thin")}),e.person("stand",[-8.5,9.2,.5],"green"),e.person("sit",[3,9.2,-.3],"green"),e.person("walk",[10,9.2,.5],"green"),e.setView([4,14,30],[0,5,0]),e.fit=1.1}{let e=n("section"),t=[];for(let s=-20;s<=20;s+=.5)t.push([s,Math.min(C(0,s),s>se.upZ1&&s<se.lowZ0?Ue(s):99)]);e.fill([...t,[20,-3],[-20,-3]],m.ink,.92,"yz",.01,e.group,!0),e.poly(t.map(([s,r])=>[0,r,s]),"bold"),e.contours(C,1.4,20,-20,20,70,ht(1),"contour"),Ct(e,{shelves:!0,fillOpacity:.02,sides:[1]}),dt(e,6);for(let[s,r,o,i]of[[4.5,w.floor+w.tier,-2,"sit"],[5.5,w.floor,2,"stand"],[4,w.floor,-1,"sit"],[-.3,w.floor+w.tier,-.5,"stand"],[5,w.floor+2*w.tier,0,"sit"]])e.person(i,[s,r,o],"green");e.label("Javakhishvili st.",[0,se.up+1.2,-17],"small"),e.label("embankment",[0,1,16],"small"),e.label("library over and under the path",[0,w.floor+w.tier*2+1.6,-.5],"green"),e.setView([-34,9,4],[0,4,0])}return c}var Wt=[5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49],Le={};for(let c of Wt)Object.defineProperty(Le,c,{enumerable:!0,get:()=>(window.THESIS_PAGES||[])[c-1]||"data:,"});var oe=[{pdf:1,scene:"cover",title:"Bundle Space"},{pdf:3,scene:"cover",title:"Table of content"},{pdf:4,scene:"name",title:"Name vs Nature",page:1},{pdf:6,scene:"enclosed",title:"Public buildings as enclosed public spaces",page:3},{pdf:8,scene:"agents",title:"Agents of experience",page:5},{pdf:10,scene:"requisites",title:"Senseless requisites",page:7},{pdf:12,scene:"inclusion",title:"Inclusion through indifference",page:9},{pdf:14,scene:"threshold",title:"Thresdoesn\u2019thold",page:11},{pdf:16,scene:"cities",title:"Cities for who?",page:13},{pdf:18,scene:"cities",title:"Cities for who?",page:15},{pdf:20,scene:"access",title:"Accessibility vs relevancy",page:17},{pdf:22,scene:"access",title:"Accessibility vs relevancy",page:19},{pdf:24,scene:"tube",title:"\u201CPerekhadnoi\u201D",page:21},{pdf:26,scene:"bellinzona",title:"Bellinzona bathhouse",page:23},{pdf:28,scene:"bundle",title:"Bundle space",page:25},{pdf:30,scene:"bundle",title:"Bundle space",page:27},{pdf:32,scene:"site",title:"Project \xB7 Sakanela street library",page:29},{pdf:34,scene:"swing",title:"Swing, swept",page:31},{pdf:36,scene:"remembrance",title:"In remembrance",page:33},{pdf:38,scene:"newpath",title:"New path unlocked",page:35},{pdf:40,scene:"masterplan",title:"Masterplan \xB7 1:1000",page:37},{pdf:42,scene:"curtains",title:"Pulling the curtains",page:39},{pdf:44,scene:"hill",title:"Hill climb",page:41},{pdf:46,scene:"program",title:"Program breakdown",page:43},{pdf:48,scene:"section",title:"Section 1-1 \xB7 1:500",page:45},{pdf:50,scene:"cover",title:"Bibliography",page:47}];for(let c of oe)Le[c.pdf+1]&&(c.img=c.pdf+1);var _=Me(be());function Gt(c){let n=new Map(c.figures.map((o,i)=>[o.mesh,o])),e=new Set(c.figures.map(o=>o.g)),t={L:[],F:[],P:[],G:[]};c.group.traverse(o=>{o!==c.group&&(o.isLineSegments2?t.L.push(o):o.isMesh&&n.has(o)?t.P.push(n.get(o)):o.isMesh?t.F.push(o):o.isGroup&&!e.has(o)&&t.G.push(o))});let s=(o,i)=>o+String(i+1).padStart(3,"0"),r=[];for(let o of["L","F","P","G"])t[o].forEach((i,a)=>{r.push({kind:o,name:s(o,a),obj:i})});return r}function Ft(c){let n=c.geometry.attributes.instanceStart,e=c.geometry.attributes.instanceEnd,t=[];for(let s=0;s<n.count;s++)t.push(n.getX(s),n.getY(s),n.getZ(s),e.getX(s),e.getY(s),e.getZ(s));return t}function mt(c){let n=2166136261;for(let e=0;e<c.length;e++)n^=Math.round(c[e]*100)|0,n=Math.imul(n,16777619)>>>0;return c.length+":"+n.toString(36)}function Nt(c){let n=c.geometry,e=n.attributes.position,t=n.index,s=[],r=t?t.count:e.count;for(let o=0;o<r;o++){let i=t?t.getX(o):o;s.push(e.getX(i),e.getY(i),e.getZ(i))}return s}function yt(c){let n=[];for(let e of c){let t=e.map(a=>new _.Vector3(...a));if(t.length>3&&t[0].distanceTo(t[t.length-1])<1e-6&&t.pop(),t.length<3)continue;let s=new _.Vector3;for(let a=0;a<t.length;a++){let l=t[a],f=t[(a+1)%t.length];s.x+=(l.y-f.y)*(l.z+f.z),s.y+=(l.z-f.z)*(l.x+f.x),s.z+=(l.x-f.x)*(l.y+f.y)}s.normalize();let r=new _.Vector3().crossVectors(Math.abs(s.y)<.9?new _.Vector3(0,1,0):new _.Vector3(1,0,0),s).normalize(),o=new _.Vector3().crossVectors(s,r),i=t.map(a=>new _.Vector2(a.dot(r),a.dot(o)));for(let[a,l,f]of _.ShapeUtils.triangulateShape(i,[]))n.push(...t[a].toArray(),...t[l].toArray(),...t[f].toArray())}return n}var wt=(c,n,e)=>{c.updateWorldMatrix(!0,!1),n.updateWorldMatrix(!0,!1);let t=new _.Matrix4().copy(n.matrixWorld).invert().multiply(c.matrixWorld).invert(),s=new _.Vector3,r=new Array(e.length);for(let o=0;o<e.length;o+=3)s.set(e[o],e[o+1],e[o+2]).applyMatrix4(t),r[o]=s.x,r[o+1]=s.y,r[o+2]=s.z;return r};function xt(c,n){if(n)for(let[e,t]of Object.entries(n)){let s=c[e];if(!s)continue;t.view&&(s.setView(t.view.pos,t.view.target),s.view.fromRhino=!0);let r=new Map(Gt(s).map(o=>[o.name,o]));for(let[o,i]of Object.entries(t.objects||{})){let a=r.get(o);if(!a){console.warn("rhino edit: no",e,o);continue}if(i.fp){let l=a.kind==="L"?mt(Ft(a.obj)):a.kind==="F"?mt(Nt(a.obj)):null;if(l&&l!==i.fp){console.warn("rhino edit skipped, the drawing code changed since the export:",e,o);continue}}if(i.hide){a.kind==="P"?(a.obj.g.visible=!1,a.obj.g.removeFromParent(),s.figures.splice(s.figures.indexOf(a.obj),1)):a.obj.removeFromParent();continue}if(a.kind==="L"){if(i.pos&&(a.obj.geometry.setPositions(wt(a.obj,s.group,i.pos)),a.obj.computeLineDistances()),i.style){let l=s.mat(t.styles[i.style]);a.obj.material=l}}else if(a.kind==="F"){if(i.loops&&(i.tri=yt(i.loops)),i.tri){let l=new _.BufferGeometry;l.setAttribute("position",new _.Float32BufferAttribute(wt(a.obj,s.group,i.tri),3)),a.obj.geometry=l}if(i.fill){let l=t.styles[i.fill];a.obj.material.color.setHex(l.c),a.obj.material.opacity=a.obj.material.userData.base=l.o}}else if(a.kind==="P"){let l=a.obj;if(i.move){let f=new _.Vector3(...i.move);l.g.parent.updateWorldMatrix(!0,!1),s.group.updateWorldMatrix(!0,!1),f.applyMatrix4(s.group.matrixWorld).applyMatrix4(new _.Matrix4().copy(l.g.parent.matrixWorld).invert()),l.g.position.copy(f)}i.scale&&l.mesh.scale.multiplyScalar(i.scale),i.tone&&l.mesh.material.color.setHex(m[i.tone]??m.ink)}}for(let o of t.add||[])if(o.kind==="L")s.segs(o.pos,t.styles[o.style]);else if(o.kind==="F"){let i=t.styles[o.fill],a=new _.MeshBasicMaterial({color:i.c,transparent:!0,opacity:i.o,depthWrite:!1,side:_.DoubleSide});a.userData.base=i.o,s.mats.push(a);let l=new _.BufferGeometry;l.setAttribute("position",new _.Float32BufferAttribute(o.loops?yt(o.loops):o.tri,3)),s.group.add(new _.Mesh(l,a))}else o.kind==="P"&&(s.person(o.pose,o.at,o.tone),s.figures[s.figures.length-1].mesh.scale.setScalar(o.sc),s.figures[s.figures.length-1].s0=o.sc)}}var bt={name:{objects:{L003:{pos:[-3.65,4,-3.2,-3.65,4,-1.4,-3.65,4,-1.4,-3.65,5.2,-1.4,-3.65,5.2,-1.4,-3.65,5.2,-3.2,-3.65,5.2,-3.2,-3.65,4,-3.2,-3.7,-.0019,-3.4098,-3.7,-.0019,1.1335,-3.7,-.0019,1.1335,-3.7,2.444,1.1335,-3.7,2.444,1.1335,-3.7,2.444,-3.4098,-3.7,2.444,-3.4098,-3.7,-.0019,-3.4098,-3.7,.0015,-13.4109,-3.7,.0015,-8.8677,-3.7,.0015,-8.8677,-3.7,2.4475,-8.8677,-3.7,2.4475,-8.8677,-3.7,2.4475,-13.4109,-3.7,2.4475,-13.4109,-3.7,.0015,-13.4109],fp:"24:1xm46jh"},F003:{loops:[[[-3.7,-.0022,4],[0,-.0022,4],[0,0,-18],[-3.7,0,-18],[-3.7,-.0022,4]]],fp:"18:1c5hez"}},add:[],styles:{"fill green 12%":{c:3126555,o:.12},pink:{c:15634082,w:1.6,d:!0,ds:.4,gs:.3},dash:{c:1315860,w:1.2,d:!0,o:.75},greenThin:{c:3126555,w:1.4},ink:{c:1315860,w:1.6},thin:{c:1315860,w:1,o:.55},"fill ink 2%":{c:1315860,o:.02},"fill pink 12%":{c:15634082,o:.12}},view:{pos:[1,19.8197,17],target:[0,5,-6]}}};var ie=10,ze=c=>Math.min(1,Math.max(0,c)),Oe=c=>c<.5?4*c*c*c:1-Math.pow(-2*c+2,3)/2,Zt=c=>1+(1.7+1)*Math.pow(c-1,3)+1.7*Math.pow(c-1,2),$={frame:[0,.9],image:[.55,1.6],lines:[.9,3.6],fills:[2.8,3.9],people:[3.1,4.2],rays:[3.5,4.7],out:.6},Be=(c,[n,e])=>ze((c-n)/(e-n));function Et(c={}){let n=c.fov??30,e=c.aspect??1.6,t=new S.Group;t.name="ThesisSpreads";let s=gt();xt(s,bt);let r=new S.Box3,o=new S.Sphere,i={};for(let[d,E]of Object.entries(s)){let k=new S.Group;k.add(E.group),E.group.updateMatrixWorld(!0),r.makeEmpty(),E.group.traverse(P=>{if(P.geometry){P.geometry.computeBoundingBox();let ae=P.geometry.boundingBox.clone().applyMatrix4(P.matrixWorld);isFinite(ae.min.x)&&r.union(ae)}}),r.getBoundingSphere(o);let T=ie/o.radius;k.scale.setScalar(T),k.position.set(-o.center.x*T,-r.min.y*T+.02,-o.center.z*T),k.updateMatrix(),k.userData.pivot=new S.Vector3(0,(o.center.y-r.min.y)*T+.02,0),k.userData.box=r.clone(),k.visible=!1,t.add(k);let z=k.matrix,L=E.view.target.clone().applyMatrix4(z),I=E.view.pos.clone().applyMatrix4(z),O=o.center.clone().applyMatrix4(z),Y=r.clone().applyMatrix4(z),W=I.clone().sub(L),U=W.length();W.normalize();let ee=S.MathUtils.degToRad(n)/2,re=Math.atan(Math.tan(ee)*e),K=L.clone().lerp(O,.35),Pe=(ie+O.distanceTo(K)*.5)*(E.fit??.82)/Math.sin(Math.min(ee,re)),Se={pos:K.clone().addScaledVector(W,Math.max(U*.6,Pe)),target:K,center:O,box:Y};E.view.fromRhino&&(Se.pos=I.clone(),Se.target=L.clone());let Te=[],xe=[];E.group.traverse(P=>{if(P.isLineSegments2){let ae=P.geometry.attributes.instanceStart.count;P.userData.n=ae,Te.push(P)}else P.isMesh&&!E.figures.some(ae=>ae.mesh===P)&&xe.push(P)});for(let P of E.figures)P.s0=P.mesh.scale.x;i[d]={id:d,sk:E,holder:k,view:Se,lines:Te,fills:xe,scale:T,state:"off",t0:0,k:0}}let a={},l=new S.TextureLoader,f=(()=>{let d=new S.Group;t.add(d);let E=new S.MeshBasicMaterial({transparent:!0,opacity:0,side:S.DoubleSide,depthWrite:!1}),k=new S.Mesh(new S.PlaneGeometry(.706,1),E);d.add(k);let T=(A,le,Q)=>{let B=new Ee({color:A,linewidth:le,transparent:!0,opacity:0,dashed:Q,dashSize:.5,gapSize:.35,depthWrite:!1});return De.add(B),B},z=T(1315860,1.4,!1),L=T(1315860,.8,!1),I=T(3126555,1.3,!0),O=T(1315860,.8,!0),Y=.353,W=.5,U=[],ee=[],re=[[-Y,W],[Y,W],[Y,-W],[-Y,-W]],K=(A,le)=>Math.sin(A*1.7+le)*.004+Math.sin(A*.31+le*2)*.006;for(let A=0;A<2;A++){let le=A?ee:U,Q=A?.012:0;for(let B=0;B<4;B++){let[te,ce]=re[B],[me,ye]=re[(B+1)%4],fe=24,pe=A?.03:.015;for(let G=0;G<fe;G++){let de=G/fe*(1+2*pe)-pe,X=(G+1)/fe*(1+2*pe)-pe;le.push(te+(me-te)*de+K(G,B+A)+Q,ce+(ye-ce)*de+K(G+3,B)-Q,.002,te+(me-te)*X+K(G+1,B+A)+Q,ce+(ye-ce)*X+K(G+4,B)-Q,.002)}}}let je=new ne;je.setPositions(U);let Pe=new ne;Pe.setPositions(ee);let Se=new we(je,z),Te=new we(Pe,L);d.add(Se,Te);let xe=new we(new ne,I),P=new we(new ne,O);xe.frustumCulled=P.frustumCulled=Se.frustumCulled=Te.frustumCulled=!1,t.add(P);let ae=new S.MeshBasicMaterial({color:3126555,transparent:!0,opacity:0,side:S.DoubleSide,depthWrite:!1}),Ie=new S.Mesh(new S.BufferGeometry,ae);Ie.frustumCulled=!1;let D={img:null,t0:-1e9,out:-1,k:0,size:1,center:new S.Vector3,targets:[],extra:[]},Re=[0,0,0,0].map(()=>new S.Vector3),vt=new S.Vector3,et=new S.Quaternion,tt=new S.Quaternion;function St(A,le,Q){if(D.img=A.img||null,D.t0=Q,D.out=-1,!D.img)return;a[D.img]||(a[D.img]=l.load(Le[D.img]),a[D.img].colorSpace=S.SRGBColorSpace),E.map=a[D.img],E.needsUpdate=!0;let B=le.view,te=new S.Vector3(0,1,0),ce=B.pos.clone().sub(B.target).normalize(),me=new S.Vector3().crossVectors(te,ce).normalize(),ye=new S.Vector3().crossVectors(me,te).normalize();D.size=ie*.46,D.center.copy(B.target).addScaledVector(me,-ie*.64).addScaledVector(te,ie*.3).addScaledVector(ce,ie*.32),D.center.y=Math.max(D.center.y,D.size*.62);let fe=B.center.clone();fe.y=Math.min(fe.y,B.box.min.y+(B.box.max.y-B.box.min.y)*.35),D.targets=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([de,X])=>fe.clone().addScaledVector(me,de*ie*.5).addScaledVector(ye,X*ie*.35)),D.extra=[];let pe=A.pdf*977,G=()=>(pe=pe*16807%2147483647)/2147483647;for(let de=0;de<4;de++){let X=B.box;D.extra.push([G()-.5,G()-.5,new S.Vector3(S.MathUtils.lerp(X.min.x,X.max.x,G()),S.MathUtils.lerp(X.min.y,X.min.y+(X.max.y-X.min.y)*.5,G()),S.MathUtils.lerp(X.min.z,X.max.z,G())),G()*.5])}}function Mt(A){D.out<0&&(D.out=A)}function kt(A,le){let Q=A-D.t0,B=D.out<0?1:1-ze((A-D.out)/$.out),te=D.img&&B>0;if(d.visible=xe.visible=P.visible=Ie.visible=!!te,!te)return;d.position.copy(D.center),d.position.y+=Math.sin(A*.8)*D.size*.03,t.getWorldQuaternion(tt),le.getWorldQuaternion(et),d.quaternion.copy(tt.invert().multiply(et)),d.rotateY(Math.sin(A*.4)*.08),d.scale.setScalar(D.size),d.updateMatrix();let ce=Be(Q,$.frame),me=Oe(Be(Q,$.image)),ye=Oe(Be(Q,$.rays));Se.geometry.instanceCount=Math.ceil(ce*96),Te.geometry.instanceCount=Math.ceil(ze(ce*1.4-.25)*96),z.opacity=B,L.opacity=.45*B*(1-me*.6),E.opacity=me*B,[[-Y,W],[Y,W],[Y,-W],[-Y,-W]].forEach(([j,He],Ve)=>Re[Ve].set(j,He,0).applyMatrix4(d.matrix));let fe=[];for(let j=0;j<4;j++)fe.push(...Re[j].toArray(),...vt.lerpVectors(Re[j],D.targets[j],ye).toArray());xe.geometry.setPositions(fe),xe.computeLineDistances();let pe=[];for(let[j,He,Ve,Ce]of D.extra){let Ye=Oe(ze((Q-$.rays[0]-Ce)/($.rays[1]-$.rays[0]))),nt=new S.Vector3(j*.706,He,0).applyMatrix4(d.matrix);pe.push(...nt.toArray(),...nt.clone().lerp(Ve,Ye).toArray())}P.geometry.setPositions(pe),P.computeLineDistances();let G=D.targets,de=[],X=j=>Re[j].clone().lerp(G[j],ye);for(let j=0;j<4;j++){let He=Re[j],Ve=Re[(j+1)%4],Ce=X((j+1)%4),Ye=X(j);de.push(...He.toArray(),...Ve.toArray(),...Ce.toArray(),...He.toArray(),...Ce.toArray(),...Ye.toArray())}Ie.geometry.setAttribute("position",new S.Float32BufferAttribute(de,3)),I.opacity=0,O.opacity=.3*ye*B,ae.opacity=.035*ye*B,I.dashOffset=-A*.8,O.dashOffset=-A*.5}function zt(){[z,L,I,O].forEach(A=>{De.delete(A),A.dispose()}),E.dispose(),ae.dispose(),[je,Pe,xe.geometry,P.geometry,Ie.geometry,k.geometry].forEach(A=>A.dispose())}return{set:St,hide:Mt,update:kt,dispose:zt}})();function p(d,E){let k=d.sk;if(d.state==="off")return;let T=1;if(d.state==="out"&&(T=1-ze((E-d.t1)/$.out),T<=0)){d.state="off",d.holder.visible=!1;return}let z=E-d.t0,L=d.lines.length,I=Be(z,$.lines);d.lines.forEach((U,ee)=>{let re=ee/Math.max(1,L)*.62,K=Oe(ze((I-re)/.38));U.geometry.instanceCount=K>=1?1/0:Math.ceil(K*U.userData.n),U.visible=K>0,U.material.opacity=U.material.userData.base*T});let O=Oe(Be(z,$.fills));for(let U of d.fills)U.material.opacity=U.material.userData.base*O*T;let Y=Be(z,$.people),W=k.figures.length;k.figures.forEach((U,ee)=>{let re=ze((Y-ee/Math.max(1,W)*.5)/.5);U.mesh.scale.setScalar(U.s0*Math.max(1e-4,Zt(re))),U.mesh.material.opacity=U.mesh.material.userData.base*Math.min(1,re*3)*T,U.mesh.visible=re>0})}let u=-1,x=0,h=new S.Vector3,y=new S.Vector3;function g(d){d=Math.max(0,Math.min(oe.length-1,d|0));let E=oe[d],k=i[E.scene],T=u>=0&&oe[u].scene===E.scene;for(let z of Object.values(i))z!==k&&z.state==="in"&&(z.state="out",z.t1=x);!T||k.state!=="in"?(k.state="in",k.t0=x,k.holder.visible=!0,p(k,x),f.set(E,k,x)):f.set(E,k,x-$.lines[0]),u=d}function v(d,E,k){x=d,k&&pt(k.width,k.height),t.updateMatrixWorld(),E&&E.getWorldPosition(h);for(let T of Object.values(i))if(T.state!=="off"){p(T,d);for(let z of T.sk.ticks)z(d);if(E)for(let z of T.sk.figures){if(z.fixed!==void 0){z.mesh.rotation.y=z.fixed;continue}z.g.getWorldPosition(y);let L=Math.atan2(h.x-y.x,h.z-y.z),I=0;for(let O=z.g.parent;O;O=O.parent)I+=O.rotation.y;z.mesh.rotation.y=L-I}}E&&f.update(d,E)}function M(d){let E=i[oe[Math.max(0,Math.min(oe.length-1,d|0))].scene],k=E.view;return{pos:k.pos.clone(),target:k.target.clone(),fromRhino:!!E.sk.view.fromRhino}}function b(){f.dispose();for(let d of Object.values(i))for(let E of d.sk.mats)De.delete(E),E.dispose();t.traverse(d=>{d.geometry&&d.geometry.dispose()});for(let d of Object.values(a))d.dispose();t.removeFromParent()}return{group:t,count:oe.length,extent:{radius:ie,width:2*ie,height:2*ie},spreads:oe.map(d=>({pdf:d.pdf,img:d.img||null,title:d.title,page:d.page??null})),leftPage:d=>oe[Math.max(0,Math.min(oe.length-1,d|0))].pdf,view:M,setSpread:g,current:()=>u,update:v,dispose:b}}return Pt(qt);})();

return __TS.createSpreadDeck;
}
window.ThesisSpreads = { createSpreadDeck: function(THREE, opts){
  if (!THREE) throw new Error('ThesisSpreads: pass THREE');
  if (!impl) { impl = load(THREE); bound = THREE; }
  else if (bound !== THREE) throw new Error('ThesisSpreads: already bound to a different THREE');
  return impl(opts || {});
} };
})();
