/* ThesisSpreads: Bundle Space booklet drawings for the landing deck. window.ThesisSpreads.createSpreadDeck(THREE, opts) */
(function(){
var impl = null, bound = null;
function load(__HOST_THREE__){
var __TS=(()=>{var vt=Object.create;var We=Object.defineProperty;var Et=Object.getOwnPropertyDescriptor;var St=Object.getOwnPropertyNames;var Mt=Object.getPrototypeOf,kt=Object.prototype.hasOwnProperty;var zt=(l,t)=>()=>(t||l((t={exports:{}}).exports,t),t.exports),Tt=(l,t)=>{for(var e in t)We(l,e,{get:t[e],enumerable:!0})},nt=(l,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of St(t))!kt.call(l,s)&&s!==e&&We(l,s,{get:()=>t[s],enumerable:!(n=Et(t,s))||n.enumerable});return l};var Te=(l,t,e)=>(e=l!=null?vt(Mt(l)):{},nt(t||!l||!l.__esModule?We(e,"default",{value:l,enumerable:!0}):e,l)),Rt=l=>nt(We({},"__esModule",{value:!0}),l);var ve=zt((Ct,st)=>{st.exports=__HOST_THREE__});var Lt={};Tt(Lt,{createSpreadDeck:()=>gt});var S=Te(ve());var _=Te(ve(),1);var U=Te(ve(),1),ot=new U.Box3,Ge=new U.Vector3,te=class extends U.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new U.Float32BufferAttribute(t,3)),this.setAttribute("uv",new U.Float32BufferAttribute(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new U.InstancedInterleavedBuffer(e,6,1);return this.setAttribute("instanceStart",new U.InterleavedBufferAttribute(n,3,0)),this.setAttribute("instanceEnd",new U.InterleavedBufferAttribute(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new U.InstancedInterleavedBuffer(e,6,1);return this.setAttribute("instanceColorStart",new U.InterleavedBufferAttribute(n,3,0)),this.setAttribute("instanceColorEnd",new U.InterleavedBufferAttribute(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new U.WireframeGeometry(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new U.Box3);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),ot.setFromBufferAttribute(e),this.boundingBox.union(ot))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new U.Sphere),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Ge.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ge)),Ge.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(Ge));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};var j=Te(ve(),1);j.UniformsLib.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new j.Vector2},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};j.ShaderLib.line={uniforms:j.UniformsUtils.merge([j.UniformsLib.common,j.UniformsLib.fog,j.UniformsLib.line]),vertexShader:`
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
		`};var xe=class extends j.ShaderMaterial{constructor(t){super({type:"LineMaterial",uniforms:j.UniformsUtils.clone(j.ShaderLib.line.uniforms),vertexShader:j.ShaderLib.line.vertexShader,fragmentShader:j.ShaderLib.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Qe=new _.Vector4,it=new _.Vector3,rt=new _.Vector3,N=new _.Vector4,F=new _.Vector4,de=new _.Vector4,Xe=new _.Vector3,Ye=new _.Matrix4,Z=new _.Line3,at=new _.Vector3,je=new _.Box3,Ne=new _.Sphere,ue=new _.Vector4,he,Ee;function lt(l,t,e){return ue.set(0,0,-t,1).applyMatrix4(l.projectionMatrix),ue.multiplyScalar(1/ue.w),ue.x=Ee/e.width,ue.y=Ee/e.height,ue.applyMatrix4(l.projectionMatrixInverse),ue.multiplyScalar(1/ue.w),Math.abs(Math.max(ue.x,ue.y))}function _t(l,t){let e=l.matrixWorld,n=l.geometry,s=n.attributes.instanceStart,o=n.attributes.instanceEnd,r=Math.min(n.instanceCount,s.count);for(let i=0,c=r;i<c;i++){Z.start.fromBufferAttribute(s,i),Z.end.fromBufferAttribute(o,i),Z.applyMatrix4(e);let a=new _.Vector3,f=new _.Vector3;he.distanceSqToSegment(Z.start,Z.end,f,a),f.distanceTo(a)<Ee*.5&&t.push({point:f,pointOnLine:a,distance:he.origin.distanceTo(f),object:l,face:null,faceIndex:i,uv:null,uv1:null})}}function Dt(l,t,e){let n=t.projectionMatrix,o=l.material.resolution,r=l.matrixWorld,i=l.geometry,c=i.attributes.instanceStart,a=i.attributes.instanceEnd,f=Math.min(i.instanceCount,c.count),p=-t.near;he.at(1,de),de.w=1,de.applyMatrix4(t.matrixWorldInverse),de.applyMatrix4(n),de.multiplyScalar(1/de.w),de.x*=o.x/2,de.y*=o.y/2,de.z=0,Xe.copy(de),Ye.multiplyMatrices(t.matrixWorldInverse,r);for(let u=0,x=f;u<x;u++){if(N.fromBufferAttribute(c,u),F.fromBufferAttribute(a,u),N.w=1,F.w=1,N.applyMatrix4(Ye),F.applyMatrix4(Ye),N.z>p&&F.z>p)continue;if(N.z>p){let b=N.z-F.z,d=(N.z-p)/b;N.lerp(F,d)}else if(F.z>p){let b=F.z-N.z,d=(F.z-p)/b;F.lerp(N,d)}N.applyMatrix4(n),F.applyMatrix4(n),N.multiplyScalar(1/N.w),F.multiplyScalar(1/F.w),N.x*=o.x/2,N.y*=o.y/2,F.x*=o.x/2,F.y*=o.y/2,Z.start.copy(N),Z.start.z=0,Z.end.copy(F),Z.end.z=0;let m=Z.closestPointToPointParameter(Xe,!0);Z.at(m,at);let g=_.MathUtils.lerp(N.z,F.z,m),E=g>=-1&&g<=1,M=Xe.distanceTo(at)<Ee*.5;if(E&&M){Z.start.fromBufferAttribute(c,u),Z.end.fromBufferAttribute(a,u),Z.start.applyMatrix4(r),Z.end.applyMatrix4(r);let b=new _.Vector3,d=new _.Vector3;he.distanceSqToSegment(Z.start,Z.end,d,b),e.push({point:d,pointOnLine:b,distance:he.origin.distanceTo(d),object:l,face:null,faceIndex:u,uv:null,uv1:null})}}}var ye=class extends _.Mesh{constructor(t=new te,e=new xe({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,i=0,c=e.count;r<c;r++,i+=2)it.fromBufferAttribute(e,r),rt.fromBufferAttribute(n,r),s[i]=i===0?0:s[i-1],s[i+1]=s[i]+it.distanceTo(rt);let o=new _.InstancedInterleavedBuffer(s,2,1);return t.setAttribute("instanceDistanceStart",new _.InterleavedBufferAttribute(o,1,0)),t.setAttribute("instanceDistanceEnd",new _.InterleavedBufferAttribute(o,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;he=t.ray;let r=this.matrixWorld,i=this.geometry,c=this.material;Ee=c.linewidth+o,i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere).applyMatrix4(r);let a;if(n)a=Ee*.5;else{let p=Math.max(s.near,Ne.distanceToPoint(he.origin));a=lt(s,p,c.resolution)}if(Ne.radius+=a,he.intersectsSphere(Ne)===!1)return;i.boundingBox===null&&i.computeBoundingBox(),je.copy(i.boundingBox).applyMatrix4(r);let f;if(n)f=Ee*.5;else{let p=Math.max(s.near,je.distanceToPoint(he.origin));f=lt(s,p,c.resolution)}je.expandByScalar(f),he.intersectsBox(je)!==!1&&(n?_t(this,e):Dt(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Qe),this.material.uniforms.resolution.value.set(Qe.z,Qe.w))}};var R=Te(ve());var y={ink:1315860,ghost:9407364,green:3126555,yellow:11850764,red:14755372,pink:15634082,purple:9063632,paper:15987180},Ht={ink:{c:y.ink,w:1.6},bold:{c:y.ink,w:2.6},thin:{c:y.ink,w:1,o:.55},dash:{c:y.ink,w:1.2,d:!0,o:.75},ghost:{c:y.ghost,w:1,d:!0,o:.75,ds:.25,gs:.18},faint:{c:y.ghost,w:.8,o:.5},contour:{c:y.ink,w:.8,o:.35},contourMajor:{c:y.ink,w:1.1,o:.6},green:{c:y.green,w:2.8},greenThin:{c:y.green,w:1.4},greenDash:{c:y.green,w:2,d:!0,ds:.3,gs:.2},yellowDash:{c:y.yellow,w:2,d:!0,ds:.3,gs:.2},red:{c:y.red,w:2.4},redDash:{c:y.red,w:2,d:!0,ds:.25,gs:.18},pink:{c:y.pink,w:1.6,d:!0,ds:.4,gs:.3},purple:{c:y.purple,w:3}},Re=new Set;function ft(l,t){for(let e of Re)e.resolution.set(l,t)}var At={stand:[[-.09,0],[-.03,0],[0,.44],[.03,0],[.09,0],[.08,.5],[.12,.47],[.135,.76],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.135,.76],[-.12,.47],[-.08,.5]],walk:[[-.2,0],[-.13,0],[0,.42],[.11,0],[.18,0],[.08,.5],[.15,.5],[.12,.62],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.15,.6],[-.08,.53]],sit:[[-.09,.22],[.12,.22],[.12,0],[.19,0],[.19,.3],[.07,.33],[.09,.52],[.08,.6],[.03,.62],[-.03,.62],[-.08,.6],[-.1,.4]],talk:[[-.09,0],[-.03,0],[0,.44],[.03,0],[.09,0],[.08,.5],[.1,.55],[.26,.68],[.24,.73],[.09,.83],[.03,.85],[-.03,.85],[-.09,.83],[-.135,.76],[-.12,.47],[-.08,.5]]},Ke={};function Bt(l){if(Ke[l])return Ke[l];let t=new R.Shape(At[l].map(([n,s])=>new R.Vector2(n,s))),e=new R.Shape;return e.absarc(0,l==="sit"?.7:.93,.075,0,Math.PI*2,!1),Ke[l]=new R.ShapeGeometry([t,e],10)}var ct=11,_e=()=>((ct=ct*16807%2147483647)-1)/2147483646,Q=(l,t)=>l+(t-l)*_e(),Fe=class{constructor(t){this.id=t,this.group=new R.Group,this.mats=[],this.labels=[],this.figures=[],this.ticks=[],this.view={pos:new R.Vector3(16,10,18),target:new R.Vector3(0,2,0)},this.k=0}setView(t,e){return this.view={pos:new R.Vector3(...t),target:new R.Vector3(...e)},this}mat(t){let e=typeof t=="string"?Ht[t]:t,n=new xe({color:e.c,linewidth:e.w,transparent:!0,opacity:e.o??1,dashed:!!e.d,dashSize:e.ds??.18,gapSize:e.gs??.13,worldUnits:!1,depthWrite:!1});return n.userData.base=e.o??1,this.mats.push(n),Re.add(n),n}segs(t,e="ink",n=this.group){if(!t.length)return null;let s=new te;s.setPositions(t);let o=new ye(s,this.mat(e));return o.computeLineDistances(),n.add(o),o}poly(t,e="ink",n=!1,s=this.group){let o=[];for(let r=0;r<t.length-1;r++)o.push(...t[r],...t[r+1]);return n&&o.push(...t[t.length-1],...t[0]),this.segs(o,e,s)}box(t,e,n,s=[0,0,0],o="ink",r=0,i={}){let c=new R.Group;c.position.set(...s),c.rotation.y=r,this.group.add(c);let a=t/2,f=n/2,p=[[-a,0,-f],[a,0,-f],[a,0,f],[-a,0,f]],u=[];for(let x=0;x<4;x++){let h=p[x],m=p[(x+1)%4];i.noBottom||u.push(h[0],0,h[2],m[0],0,m[2]),u.push(h[0],e,h[2],m[0],e,m[2]),u.push(h[0],0,h[2],h[0],e,h[2])}if(this.segs(u,o,c),i.fill&&this.fillBox(t,e,n,[0,0,0],i.fill,i.fillOpacity??.08,c),i.floors){let x=[];for(let h=i.floors;h<e-.01;h+=i.floors)for(let m=0;m<4;m++){let g=p[m],E=p[(m+1)%4];x.push(g[0],h,g[2],E[0],h,E[2])}this.segs(x,i.floorStyle||"thin",c)}return c}fillBox(t,e,n,s,o,r=.08,i=this.group){let c=new R.MeshBasicMaterial({color:o,transparent:!0,opacity:r,depthWrite:!1,side:R.DoubleSide});c.userData.base=r,this.mats.push(c);let a=new R.Mesh(new R.BoxGeometry(t,e,n),c);return a.position.set(s[0],s[1]+e/2,s[2]),i.add(a),a}fill(t,e,n=.1,s="xz",o=0,r=this.group,i=!1){let c=new R.Shape(t.map(([u,x])=>new R.Vector2(u,x))),a=new R.ShapeGeometry(c),f=new R.MeshBasicMaterial({color:e,transparent:!i,opacity:n,depthWrite:i,side:R.DoubleSide});f.userData.base=n,this.mats.push(f);let p=new R.Mesh(a,f);return s==="xz"?(p.rotation.x=Math.PI/2,p.position.y=o):s==="yz"?(p.rotation.y=-Math.PI/2,p.position.x=o):p.position.z=o,r.add(p),p}circle(t,e=[0,0,0],n="ink",s="xz",o=72,r=0,i=Math.PI*2){let c=[];for(let a=0;a<=o;a++){let f=r+(i-r)*(a/o),p=Math.cos(f)*t,u=Math.sin(f)*t;c.push(s==="xz"?[e[0]+p,e[1],e[2]+u]:s==="xy"?[e[0]+p,e[1]+u,e[2]]:[e[0],e[1]+u,e[2]+p])}return this.poly(c,n)}grid(t,e,n,s="faint",o=0,r=0,i=0){let c=[];for(let a=-t/2;a<=t/2+1e-6;a+=n)c.push(r+a,o,i-e/2,r+a,o,i+e/2);for(let a=-e/2;a<=e/2+1e-6;a+=n)c.push(r-t/2,o,i+a,r+t/2,o,i+a);return this.segs(c,s)}dots(t,e,n,s=0){let o=[];for(let r=-t/2;r<=t/2;r+=n)for(let i=-e/2;i<=e/2;i+=n)o.push(r-.04,s,i,r+.04,s,i);return this.segs(o,{c:y.ink,w:1.4,o:.25})}stairs(t,e,n,s,o,r,i,c="green",a=-1){let f=[],p=e,u=n;for(let x=0;x<o;x++)f.push(t-s/2,p,u,t+s/2,p,u),f.push(t-s/2,p,u,t-s/2,p+r,u,t+s/2,p,u,t+s/2,p+r,u),p+=r,f.push(t-s/2,p,u,t+s/2,p,u),f.push(t-s/2,p,u,t-s/2,p,u+a*i,t+s/2,p,u,t+s/2,p,u+a*i),u+=a*i;return this.segs(f,c)}shelf(t,e,n,s=0,o="thin",r=4,i=null){let c=new R.Group;c.position.set(...n),c.rotation.y=s,this.group.add(c);let a=[],f=[],p=e/r;for(let u=0;u<=r;u++)a.push(-t/2,u*p,0,t/2,u*p,0);a.push(-t/2,0,0,-t/2,e,0,t/2,0,0,t/2,e,0);for(let u=0;u<r;u++){let x=-t/2+.05;for(;x<t/2-.05;){let h=p*Q(.55,.85);_e()>.1&&f.push(x,u*p,0,x,u*p+h,0),x+=Q(.06,.16)}}return this.segs(a,o,c),this.segs(f,i||{c:y.ink,w:.8,o:.35},c),c}contours(t,e,n,s,o,r,i,c="contour",a=0,f=0){let p=[],u=[],x=(n-e)/r,h=(o-s)/r,m=[];for(let g=0;g<=r;g++){m.push([]);for(let E=0;E<=r;E++)m[g].push(t(e+E*x,s+g*h))}i.forEach((g,E)=>{let M=a&&E%a===0?u:p;for(let b=0;b<r;b++)for(let d=0;d<r;d++){let v=[[d,b],[d+1,b],[d+1,b+1],[d,b+1]],k=v.map(([z,O])=>m[O][z]),T=[];for(let z=0;z<4;z++){let O=k[z],C=k[(z+1)%4];if(O<g!=C<g){let V=(g-O)/(C-O),[J,W]=v[z],[P,$]=v[(z+1)%4];T.push([e+(J+(P-J)*V)*x,g+f,s+(W+($-W)*V)*h])}}T.length>=2&&M.push(...T[0],...T[1]),T.length===4&&M.push(...T[2],...T[3])}}),this.segs(p,c),u.length&&this.segs(u,"contourMajor")}person(t,e,n="green",s={}){let o=n==="green"?y.green:n==="yellow"?y.yellow:n==="red"?y.red:n==="ink"?y.ink:y.ghost,r=new R.MeshBasicMaterial({color:o,transparent:!0,opacity:1,side:R.DoubleSide,depthWrite:!0});r.userData.base=n==="ghost"?.6:1,this.mats.push(r);let i=new R.Group;i.position.set(...e),this.group.add(i);let c=new R.Mesh(Bt(t),r),a=(s.h||1.75)/.98;if(c.scale.setScalar(a*Q(.94,1.06)),i.add(c),s.ring===!0&&n!=="ghost"){let f=[],p=s.ringR||.45;for(let u=0;u<40;u++){let x=u/40*Math.PI*2,h=(u+1)/40*Math.PI*2;f.push(Math.cos(x)*p,.01,Math.sin(x)*p,Math.cos(h)*p,.01,Math.sin(h)*p)}this.segs(f,n==="red"?"redDash":n==="green"?"greenThin":"thin",i)}return this.figures.push({g:i,mesh:c,fixed:s.yaw}),i}label(t,e,n=""){return this.labels.push({text:t,pos:new R.Vector3(...e),cls:n}),this}tick(t){return this.ticks.push(t),this}setK(t){this.k=t;for(let e of this.mats)e.opacity=e.userData.base*t;this.group.visible=t>.002}};var qe=Te(ve());var Ut=(l,t,e)=>{let n=Math.min(1,Math.max(0,(e-l)/(t-l)));return n*n*(3-2*n)},be=(l,t,e)=>l+(t-l)*e,Ze=(l,t)=>{let e=Math.sin(l*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},dt=(l,t)=>{let e=Math.floor(l),n=Math.floor(t),s=l-e,o=t-n,r=s*s*(3-2*s),i=o*o*(3-2*o),c=Ze(e,n),a=Ze(e+1,n),f=Ze(e,n+1),p=Ze(e+1,n+1);return c+(a-c)*r+(f-c)*i+(c-a-f+p)*r*i},ne={half:20,up:8,upZ0:-18,upZ1:-13,lowZ0:12.5,lowZ1:17.5},w={x0:1.7,x1:7.9,z0:-5.4,z1:4.3,floor:3.6,tier:2.2};function I(l,t){let{up:e,upZ1:n,lowZ0:s}=ne;if(t<=n)return e;if(t>=s)return 0;let o=(t-n)/(s-n),r=e*(1-(.55*o+.45*Ut(.15,.95,o)));return r+=(dt(l*.19+3,t*.19)-.5)*2.4*Math.sin(Math.PI*o),r}function Pe(l){let{up:t,upZ1:e,lowZ0:n}=ne;return l<=e?t:l<w.z0?be(t,w.floor,(l-e)/(w.z0-e)):l<=w.z1?w.floor:l<n?be(w.floor,0,(l-w.z1)/(n-w.z1)):0}var ut=(l=.5)=>{let t=[];for(let e=.25;e<ne.up;e+=l)t.push(e);return t};function De(l,t={}){let{half:e,up:n,upZ0:s,upZ1:o,lowZ0:r,lowZ1:i}=ne;(a=>{let f=[];for(let u of[-e,e]){for(let x=0;x<60;x++){let h=-e+x/60*2*e,m=-e+(x+1)/60*2*e;f.push(u,I(u,h),h,u,I(u,m),m)}f.push(u,-1.2,-e,u,-1.2,e,u,-1.2,-e,u,n,-e,u,-1.2,e,u,0,e)}f.push(-e,-1.2,-e,e,-1.2,-e,-e,n,-e,e,n,-e,-e,-1.2,e,e,-1.2,e,-e,0,e,e,0,e),l.segs(f,a)})(t.edge||"thin"),l.contours(I,-e,e,o,r,90,ut(.5),"contour",4);for(let[a,f,p]of[[s,o,n],[r,i,0]])l.segs([-e,p,a,e,p,a,-e,p,f,e,p,f],"thin"),l.segs([-e,p,(a+f)/2,e,p,(a+f)/2],"ghost");if(l.label("Javakhishvili st.",[-14,n+.6,(s+o)/2],"small"),l.label("Sakanela st. \xB7 embankment",[-12,.6,(r+i)/2],"small"),l.label("\u2192 Mtkvari",[14,.4,e+1.5],"small"),t.context!==!1){let a=[[13.4,6.8,3.6,3,7,.25],[-13.2,6.2,3.1,3.4,5,-.3],[15.5,-6.6,3.4,3.2,13,.12],[-17,-2.8,2.6,2.8,7,.5],[7.4,9.8,2.3,2,5,-.6]];for(let[d,v,k,T,z,O]of a){let C=I(d,v)-.3,V=t.ruins==="bold"?"ink":"ghost";l.box(k,z*.65,T,[d,C,v],V,O,{noBottom:!0,floors:2.4,floorStyle:t.ruins==="bold"?"thin":"faint"}),l.box(k,z*.35,T,[d,C+z*.65,v],t.ruins==="bold"?"dash":"faint",O,{noBottom:!0})}let f=-9.7,p=-9.6,u=I(f,p)-.2,x=t.museum==="bold"?"bold":"thin";l.box(3.7,2.4,2.7,[f,u,p],x,.05);let h=(d,v,k)=>[f+d,u+v,p+k];l.poly([h(-1.85,2.4,-1.35),h(0,3.6,0),h(1.85,2.4,1.35)],x),l.poly([h(1.85,2.4,-1.35),h(0,3.6,0),h(-1.85,2.4,1.35)],x);for(let[d,v,k]of[[16,3.7,21],[11,2.6,15],[-5,4.5,6],[-10.5,2.8,4]])l.box(v,k,2.2,[d,n+.3,-19],"faint");let m=17.4,g=2.3,E=I(m,g),M=18,b=[];for(let d=0;d<M;d+=1.1)b.push(m-.3,E+d,g,m+.3,E+d+1.1,g,m+.3,E+d,g,m-.3,E+d+1.1,g);b.push(m-.3,E,g,m-.3,E+M,g,m+.3,E,g,m+.3,E+M,g),b.push(m+3,E+M,g,m-15,E+M,g,m,E+M+2,g,m-15,E+M,g,m,E+M+2,g,m+3,E+M,g),b.push(m-10,E+M,g,m-10,E+M-6,g),l.segs(b,"faint")}}function Pt(l,t={}){let{up:e,upZ1:n,lowZ0:s}=ne,o=w.floor,r=o+w.tier,i=r+w.tier;for(let f of t.sides||[-1,1]){let p=f*w.x0,u=f*w.x1,x=(p+u)/2,h=w.x1-w.x0,m=w.z1-w.z0,g=(w.z0+w.z1)/2;l.box(h,i-o,m,[x,o,g],"ink",0,{floors:w.tier,floorStyle:"ink",fill:y.ink,fillOpacity:t.fillOpacity??.035});let E=[];for(let M=w.z0+1;M<w.z1;M+=1)E.push(p,o,M,p,i,M);if(l.segs(E,"thin"),t.shelves!==!1)for(let M of[o,r])for(let b=w.z0+1.3;b<w.z1-.8;b+=1.6)l.shelf(h*.55,1.5,[u-f*(.5+h*.275),M,b],0,"greenThin",4,{c:y.green,w:.8,o:.5})}l.box(w.x0*2,w.tier,3,[0,r,-.5],"ink",0,{fill:y.green,fillOpacity:.06});let c=[],a=(f,p,u,x)=>{let h=Math.max(1,Math.round((p-f)/.45)),m=(p-f)/h,g=(u-x)/h;for(let E=0;E<h;E++){let M=f+m*E,b=u-g*E;c.push(-1.3,b,M,1.3,b,M,-1.3,b,M,-1.3,b-g,M,1.3,b,M,1.3,b-g,M,-1.3,b-g,M,1.3,b-g,M),c.push(-1.3,b-g,M,-1.3,b-g,M+m,1.3,b-g,M,1.3,b-g,M+m)}};a(n,w.z0,e,w.floor),a(w.z1,s,w.floor,0),l.segs(c,"green"),l.fill([[-1.3,w.z0],[1.3,w.z0],[1.3,w.z1],[-1.3,w.z1]],y.green,.16,"xz",w.floor+.01),l.poly([[-1.3,w.floor,w.z0],[-1.3,w.floor,w.z1]],"green"),l.poly([[1.3,w.floor,w.z0],[1.3,w.floor,w.z1]],"green"),l.box(w.x1-w.x0-1.5,.01,w.z0-n,[(w.x0+w.x1)/2,e,(n+w.z0)/2],"greenThin")}function pt(l,t=6){let e=[];for(let n=0;n<t;n++){let s=l.person(n%3?"walk":"stand",[Q(-.8,.8),0,0],"green",{ringR:.5});e.push({g:s,ph:n/t,sp:Q(.012,.02),dir:n%2?1:-1})}l.tick(n=>{for(let s of e){let o=(s.ph+n*s.sp)%1;s.dir<0&&(o=1-o);let r=be(ne.upZ1-1,ne.lowZ0+1,o);s.g.position.set(s.g.position.x,Pe(r),r)}})}function ht(){let l={},t=e=>l[e]=new Fe(e);{let e=t("cover"),n=6,s=8.5,o=c=>{let a=[[0,0,-s/2],[c*n,.6,-s/2],[c*n,.6,s/2],[0,0,s/2]];e.poly(a,"ink",!0);let f=[];for(let p=0;p<16;p++){let u=-s/2+1+p*.42,x=Q(.5,1)*(n-1.2);c<0&&f.push(-.6,.06,u,-.6-x,.06+.6*(x/n),u)}e.segs(f,"faint")};o(-1),o(1),e.segs([0,0,-s/2,0,0,s/2],"bold");let r=(c,a)=>3.2*Math.exp(-((c-3.2)**2+(a+.3)**2)/5)+.6;e.contours(r,.4,5.8,-3.8,3.8,50,[.9,1.3,1.7,2.1,2.5,2.9,3.3],"contour");let i=[];for(let c=0;c<=40;c++){let a=c/40,f=be(1,5.2,a),p=Math.sin(a*5)*1.2;i.push([f,r(f,p)+.05,p])}e.poly(i,"green"),e.person("walk",[3,r(3,.2),.2],"green",{h:.9,ringR:.3}),e.person("stand",[-3.4,.4,1.5],"green",{h:.9,ringR:.3}),e.person("stand",[-1.8,.2,-2.4],"red",{h:.9,ringR:.3}),e.label("BUNDLE SPACE",[-3,.5,-s/2-.8],"title"),e.setView([7,9,11],[.4,.6,0])}{let e=t("name"),n=22,s=13;e.box(.6,s,n,[-4,0,-n/2+4],"ink",0,{fill:y.ink,fillOpacity:.022});let o=[];for(let r=4;r<s-1;r+=2.2)for(let i=-16;i<2;i+=3.2)o.push([i,r]);for(let[r,i]of o.filter(()=>_e()<.45))e.poly([[-3.65,i,r],[-3.65,i,r+1.8],[-3.65,i+1.2,r+1.8],[-3.65,i+1.2,r]],"greenThin",!0);e.box(.6,s+4,n,[4,0,-n/2+4],"pink",0,{fill:y.pink,fillOpacity:.12}),e.fill([[-3.7,-14],[0,-14],[0,4],[-3.7,4]],y.green,.12,"xz",.01),e.poly([[0,0,-14],[0,0,4]],"dash"),e.segs([-3.7,0,4,3.7,0,4],"thin"),e.person("stand",[-2,0,1.5],"green"),e.person("walk",[2.2,0,-1],"red"),e.label("public in nature",[-2,2.6,1.5],"green"),e.label("public in name",[2.2,2.6,-1],"red"),e.setView([1,3.2,17],[0,5,-6])}{let e=t("enclosed");e.dots(36,14,1.5),e.box(7,9,7,[-13,0,0],"ink",0,{floors:3,fill:y.ink,fillOpacity:.022}),e.poly([[-11.6,0,3.52],[-11.6,2.4,3.52],[-10.4,2.4,3.52],[-10.4,0,3.52]],"red"),e.person("stand",[-11,0,6],"red"),e.box(9,6,8,[0,4.2,0],"ink",0,{floors:3,fill:y.ink,fillOpacity:.022});for(let[n,s]of[[-4,-3.5],[4,-3.5],[-4,3.5],[4,3.5]])e.segs([n,0,s,n,4.2,s],"ink");e.fill([[-6,-5],[6,-5],[6,5],[-6,5]],y.green,.14,"xz",.01),e.poly([[-17,.02,0],[17,.02,0]],"greenDash"),e.person("walk",[-2,0,1],"green"),e.person("sit",[1.5,0,-1.5],"green"),e.person("stand",[3,0,2],"green"),e.person("walk",[.5,0,3.5],"green"),e.poly([[9,0,-5],[17,0,-5],[17,0,5],[9,0,5]],"dash",!0),e.person("stand",[12,0,1],"green"),e.person("walk",[14.5,0,-2],"green"),e.label("building",[-13,10.2,0]),e.label("intermediate model",[0,11.4,0],"green"),e.label("public space",[13,.6,5.5]),e.setView([6,14,34],[0,3.5,0])}{let e=t("agents");e.box(16,11,.6,[0,0,-3],"ink",0,{fill:y.ink,fillOpacity:.022}),e.circle(3.2,[3,6.5,-2.65],"ink","xy"),e.circle(3.2,[3,6.5,-2.65],{c:y.pink,w:4,o:.5},"xy",72,-.6,1.2),e.fill(Array.from({length:48},(n,s)=>[3+Math.cos(s/48*6.283)*3.2,6.5+Math.sin(s/48*6.283)*3.2]),y.pink,.16,"xy",-2.66),e.poly([[2.3,3.3,-2.64],[2.3,5.6,-2.64],[3.5,5.6,-2.64],[3.5,3.3,-2.64]],"ink",!0);for(let n=0;n<4;n++)e.box(16,.45,1.1,[0,n*.45,1.6-n*1.1],n===3?"green":"greenThin",0,{noBottom:n>0});e.person("sit",[-5,.45,2.05],"green"),e.person("sit",[-3.8,.9,.95],"green"),e.person("sit",[-1.5,1.35,-.15],"green"),e.person("sit",[4.2,.9,.95],"green"),e.person("stand",[6.2,0,3.6],"green"),e.person("walk",[-6.5,0,4],"green"),e.label("sit on its edge",[-3.8,3.8,1]),e.label("a pathway",[-6.5,2.6,4.5]),e.label("a play inside",[3,10.4,-2.6],"red"),e.setView([-6,6,22],[0,4,0])}{let e=t("requisites");e.dots(20,26,1.5),e.box(8,8,8,[0,2.2,-6],"ink",0,{fill:y.ink,fillOpacity:.022}),e.segs([-2,0,-2,-2,2.2,-2,2,0,-2,2,2.2,-2],"ink"),e.fill([[-2,4.2],[2,4.2],[2,8.2],[-2,8.2]],y.pink,.35,"xy",-1.98),e.poly([[-2,4.2,-1.98],[2,4.2,-1.98],[2,8.2,-1.98],[-2,8.2,-1.98]],"red",!0),[["knowledge",7.5],["interest",4.5],["belonging",1.5]].forEach(([s,o],r)=>{let i=4.2-r*.6,c=3.6-r*.3;e.poly([[-i/2,0,o],[-i/2,c,o],[i/2,c,o],[i/2,0,o]],r===2?"redDash":"dash"),e.label(s,[i/2+.4,c,o],r===2?"red small":"small")}),e.person("stand",[0,0,10],"red"),e.person("walk",[-.4,0,3],"ink",{ring:!1}),e.person("stand",[-6,0,9],"ghost"),e.person("walk",[6.5,0,7],"ghost"),e.label("logical",[-5.5,4.6,6.5],"small"),e.label("sensual",[-5.5,3.6,1.5],"small"),e.setView([13,7,19],[0,3,0])}{let e=t("inclusion");for(let n of[-1,1])e.box(6,12,10,[n*7.5,0,0],"ink",0,{floors:4,floorStyle:"ink",fill:y.green,fillOpacity:.07}),e.shelf(4.2,2,[n*7.5,4,-4.9],0,"greenThin",3,{c:y.green,w:.8,o:.5});e.box(9,.5,10,[0,4,0],"ink"),e.fill([[-4.5,-5],[4.5,-5],[4.5,5],[-4.5,5]],y.green,.12,"xz",4.51);for(let n of[-2.2,2.2])for(let s of[-3.5,0,3.5])e.segs([n,0,s,n,4,s],"thin");e.segs([-4.5,0,-12,-4.5,0,12,4.5,0,-12,4.5,0,12],"thin"),e.segs([0,0,-12,0,0,12],"ghost"),e.fill([[-4.5,-12],[4.5,-12],[4.5,12],[-4.5,12]],y.ink,.05,"xz",0),[[-1,4.5,1,"stand"],[1.5,4.5,-2,"walk"],[3,4.5,2,"stand"],[-1.5,0,4,"walk"],[1.2,0,7,"walk"],[-7,0,3,"stand"],[-8.5,4,2,"sit"],[7.5,8,2,"stand"],[8,0,2.5,"walk"],[6.5,4,3,"sit"],[-7.5,12,1,"walk"],[7,12,-1,"stand"]].forEach(([n,s,o,r])=>e.person(r,[n,s,o],"green")),e.label("no line between building and street",[0,13.6,0],"green"),e.setView([3,9,30],[0,5,0])}{let e=t("threshold");e.box(8,9,8,[0,0,-2],"bold",.5,{fill:y.ink,fillOpacity:.04}),e.box(8,9,8,[0,-9,-2],{c:y.ink,w:1,o:.18,d:!0},.5);let n=[];for(let[i,c]of[[-4,-4],[4,-4],[4,4],[-4,4]]){let a=Math.cos(.5),f=Math.sin(.5),p=i*a+c*f,u=-i*f+c*a-2;n.push(p,9,u,p,34,u)}e.segs(n,"pink"),e.fillBox(8,25,8,[0,9,-2],y.pink,.1).rotation.y=.5;let s=[],o=Math.cos(.5),r=Math.sin(.5);for(let[i,c]of[[-5.5,-5.5],[5.5,-5.5],[5.5,5.5],[-5.5,5.5],[-5.5,-5.5]])s.push([i*o+c*r,.02,-i*r+c*o-2]);e.poly(s,"redDash"),e.person("stand",[.8,0,6.5],"red",{yaw:Math.PI}),e.label("museum",[1,9.8,2],"big"),e.label("visual consumption only",[-6,1.2,6],"red small"),e.setView([-3,2.2,21],[0,6.5,-2])}{let e=t("cities");e.grid(30,14,1,"faint"),e.box(18,.45,.7,[0,0,-3],"ink"),e.box(18,5,.3,[0,0,-4.2],"thin",0,{fill:y.ink,fillOpacity:.022});for(let s=0;s<11;s++)e.person("sit",[-8+s*1.6,.45,-3.1],"yellow",{ring:!1});[["walk","walk"],["stand","stand"],["sit","sit"],["stand","watch"],["stand","listen"],["talk","talk"]].forEach(([s,o],r)=>{let i=-11+r*4.4;e.person(s,[i,0,2.5],"yellow"),s==="sit"&&e.box(1,.45,.6,[i,0,2.5],"thin"),o==="talk"&&e.person("stand",[i+.9,0,2.5],"yellow",{ring:!1}),o==="watch"&&e.poly([[i,1.6,2.5],[i+3,1.2,8]],"yellowDash"),e.label(o,[i,-.1,4.2],"small")}),e.label("5 km/h",[12,.6,7],"big"),e.poly([[-14,.02,6.5],[10,.02,6.5]],"dash"),e.segs([10,.02,6.5,9.3,.02,6.1,10,.02,6.5,9.3,.02,6.9],"ink"),e.setView([4,7,21],[0,1.6,0])}{let e=t("access");e.dots(26,20,1.5),e.box(10,4,6,[0,0,-4],"ink",0,{fill:y.ink,fillOpacity:.022}),e.box(11,4.5,9,[-.5,4,-2.5],"ink",0,{fill:y.ink,fillOpacity:.022}),e.box(4.5,4,5.5,[2.2,8.5,-4],"thin");for(let n of[-5.8,4.8])e.segs([n,0,1.9,n,4,1.9],"ink");e.fill([[-5.8,-1],[4.8,-1],[4.8,2],[-5.8,2]],y.green,.22,"xz",.01),e.poly([[-5.8,.02,-1],[4.8,.02,-1],[4.8,.02,2],[-5.8,.02,2]],"greenDash",!0),e.box(9,.45,.6,[-.5,0,-.6],"greenThin"),[-4,-3,-2.2,-1,.3,1.2].forEach(n=>e.person("sit",[n,.45,-.7],"green",{ring:!1})),e.person("stand",[2.8,0,1],"green"),e.person("stand",[3.5,0,1.2],"green"),e.person("walk",[-8,0,6],"ghost"),e.person("walk",[7,0,7],"ghost"),e.label("public",[-9,.4,7]),e.label("in-between",[-.5,.4,2.8],"green"),e.label("public",[9,.4,7]),e.setView([9,6,20],[0,3.5,0])}{let e=t("tube"),n=34,s=6,o=2.4,r=2.1,i=[],c=[];for(let h=-n/2;h<=n/2+.01;h+=1.7){let m=Math.abs(Math.abs(h)-n/2)<.9?c:i;for(let g=0;g<48;g++){let E=g/48*Math.PI*2,M=(g+1)/48*Math.PI*2;m.push(h,s+o+Math.sin(E)*o,Math.cos(E)*r,h,s+o+Math.sin(M)*o,Math.cos(M)*r)}}e.segs(i,{c:y.ink,w:1,o:.4}),e.segs(c,"ink");let a=[];for(let h of[.35,1.2,1.95,2.8,Math.PI+.35,Math.PI+2.8])a.push(-n/2,s+o+Math.sin(h)*o,Math.cos(h)*r,n/2,s+o+Math.sin(h)*o,Math.cos(h)*r);e.segs(a,"thin"),e.segs([-n/2,s,-1.6,n/2,s,-1.6,-n/2,s,1.6,n/2,s,1.6],"ink"),e.fill([[-n/2,-1.6],[n/2,-1.6],[n/2,1.6],[-n/2,1.6]],y.green,.12,"xz",s+.01);for(let h=-n/2+1.5;h<n/2-1;h+=1.6)for(let m of[-1.2,1.2])_e()<.8&&e.box(1.1,Q(.9,1.6),.7,[h,s,m],{c:y.ink,w:.9,o:.6});let f=[];for(let h=0;h<6;h++){let m=-9+h*3.6;f.push(m-.5,0,-14,m-.5,0,14,m+.5,0,-14,m+.5,0,14)}e.segs(f,"thin");let p=[];for(let h=-14;h<=14;h+=.9)p.push(-10.5,0,h,10.5,0,h);e.segs(p,"faint");let u=[];for(let h of[-1,1]){let g=s/14,E=.5;for(let M=0;M<14;M++){let b=h*(n/2+M*E),d=s-M*g;u.push(b,d,-1.2,b,d,1.2,b,d,-1.2,b,d-g,-1.2,b,d,1.2,b,d-g,1.2,b,d-g,-1.2,b+h*E,d-g,-1.2,b,d-g,1.2,b+h*E,d-g,1.2,b,d-g,-1.2,b,d-g,1.2)}}e.segs(u,"ink");let x=[];for(let h=0;h<9;h++)x.push({g:e.person(h%2?"walk":"stand",[0,s,Q(-.5,.5)],"green",{ringR:.4}),ph:_e(),sp:Q(.01,.02)*(h%2?1:-1)});e.tick(h=>{for(let m of x)m.g.position.x=-n/2+1+((m.ph+h*m.sp)%1+1)%1*(n-2)}),e.label("station square",[-n/2-6,.6,3],"small"),e.label("nadzaladevi",[n/2+6,.6,3],"small"),e.label("177 m",[0,s+o*2+1.6,0],"big"),e.segs([-n/2,s+o*2+.8,0,n/2,s+o*2+.8,0,-n/2,s+o*2+.4,0,-n/2,s+o*2+1.2,0,n/2,s+o*2+.4,0,n/2,s+o*2+1.2,0],"dash"),e.setView([10,14,34],[0,4.5,0])}{let e=t("bellinzona"),n=(a,f)=>Math.max(0,9*Math.exp(-((f+16)**2)/50)+3*dt(a*.15,f*.15)+.25*(a-6)*(a>6?1:0));e.contours(n,-6,30,-30,10,80,[.8,1.6,2.4,3.2,4,4.8,5.6,6.4,7.2,8,8.8,9.6],"contour",3);for(let[a,f,p,u,x]of[[-14,-6,4,5,9],[-19,-1,4,4,13],[-13,4,4,4,7],[-20,7,4,5,10],[-18,-10,4,4,6]])e.box(p,x,u,[a,0,f],"faint");let s=3.2,o=-11,r=24;e.box(r-o,.3,2.4,[(o+r)/2,s,0],"ink"),e.fill([[o,-1.2],[r,-1.2],[r,1.2],[o,1.2]],y.green,.16,"xz",s+.31);let i=[];for(let a=o;a<=r;a+=2.5)i.push(a,s+.3,-1.2,a,s+3,-1.2,a,s+3,-1.2,a,s+3,1.2,a,s+.3,1.2,a,s+3,1.2,a,0,0,a,s,0);i.push(o,s+3,-1.2,r,s+3,-1.2,o,s+3,1.2,r,s+3,1.2),e.segs(i,"greenThin");let c=[];for(let a=0;a<5;a++)c.push({g:e.person("walk",[0,s+.3,Q(-.5,.5)],"green",{ringR:.4}),ph:a/5,sp:.012*(a%2?1:-1)});e.tick(a=>{for(let f of c)f.g.position.x=o+1+((f.ph+a*f.sp)%1+1)%1*(r-o-2)}),e.label("city",[-17,14,0]),e.label("Ticino valley",[24,1,6]),e.label("the walkway",[6,7.6,0],"green"),e.setView([4,18,34],[3,2,-3])}{let e=t("bundle");for(let s of[-1,1])for(let o=-26;o<6;o+=4)e.shelf(4,9,[s*2.2,0,o],s*Math.PI/2,"thin",9,{c:y.ink,w:.7,o:.22});e.fill([[-1.5,-28],[1.5,-28],[1.5,6],[-1.5,6]],y.green,.2,"xz",.01),e.poly([[-1.5,.02,-28],[-1.5,.02,6]],"green"),e.poly([[1.5,.02,-28],[1.5,.02,6]],"green");for(let[s,o,r]of[[-8,3,16],[-5,2.5,22],[6,3,18],[9,3,12],[-11,3,11],[12,3,20]])e.box(o,r,3,[s,0,-40],"faint");e.circle(7,[-3.2,.03,0],"dash"),e.circle(7,[3.2,.03,0],"dash"),e.label("public building",[-7,.4,7.5],"small"),e.label("infrastructure",[7,.4,7.5],"small"),e.label("bundle space",[0,.4,4.5],"green");let n=e.person("walk",[0,0,-4],"green");e.tick(s=>{n.position.z=4-s*.9%30}),e.person("stand",[.4,0,-14],"green"),e.setView([-7,5,15],[0,4.5,-9]),e.fit=.42}{let e=t("site");De(e),e.label("the void in the centre",[0,6,0],"small"),e.setView([30,26,40],[0,2,0]),e.fit=.66}{let e=t("swing");De(e,{ruins:"bold"}),e.label("demolished since 1952 \xB7 stopped 2008",[14,12,6],"red small"),e.person("stand",[9,I(9,4),4],"ghost"),e.person("walk",[-6,I(-6,2),2],"ghost"),e.setView([36,14,26],[2,3,0]),e.fit=.66}{let e=t("remembrance");De(e,{museum:"bold"}),e.label("Mikheil Javakhishvili house-museum \xB7 1900\u20131937",[-9.7,I(-9.7,-9.6)+5,-9.6]),e.person("stand",[-7.4,I(-7.4,-8),-8],"green"),e.setView([-20,13,10],[-9,5,-9]),e.fit=.5}{let e=t("newpath");De(e);let n=[[0,ne.up+.15,-15.5],[0,Pe(-13)+.15,-13]];for(let s=-12;s<=12.5;s+=.5)n.push([0,Pe(s)+.15,s]);n.push([0,.15,15],[9,.15,15]),e.poly(n,"green"),e.poly(n.map(([s,o,r])=>[s,o+.02,r]),{c:y.green,w:8,o:.18}),pt(e,5),e.label("new convenient axis",[1.5,9.5,-10],"green"),e.setView([24,20,30],[0,3,0]),e.fit=.66}{let e=t("masterplan");De(e,{context:!0});let n=[[-8.5,-13],[8.5,-13],[8.5,12.5],[-8.5,12.5]].map(([r,i])=>[r,I(r,i)+.1,i]),s=[];for(let r=0;r<4;r++){let[i,,c]=n[r],[a,,f]=n[(r+1)%4];for(let p=0;p<20;p++){let u=p/20,x=(p+1)/20,h=be(i,a,u),m=be(c,f,u),g=be(i,a,x),E=be(c,f,x);s.push(h,I(h,m)+.1,m,g,I(g,E)+.1,E)}}e.segs(s,"redDash"),e.label("the plot \xB7 2500 m\xB2",[8.5,7,-13],"red");let o=[];for(let r=-15.5;r<=15;r+=.5)o.push([0,Math.max(Pe(r),I(0,r))+.15,r]);e.poly(o,"green"),e.setView([.01,62,6],[0,0,0])}{let e=t("curtains"),n=34,s=[],o=[],r=[];for(let i=-n/2;i<=n/2;i+=1.6)s.push(i,0,0,i,2.6,0,i,0,2.2,i,2.8,2.2),o.push(i,2.6,-.2,i,2.85,2.4);o.push(-n/2,2.6,-.2,n/2,2.6,-.2,-n/2,2.85,2.4,n/2,2.85,2.4,-n/2,2.72,1.1,n/2,2.72,1.1),e.segs(s,"ink"),e.segs(o,"thin");for(let i=-n/2;i<n/2;i+=Q(.9,1.5)){let c=Q(.6,1.1),a=Q(.8,1.4),f=Q(.6,1.1);r.push(i,f,2.2,i+c,f,2.2,i+c,f,2.2,i+c,f+a,2.2,i+c,f+a,2.2,i,f+a,2.2,i,f+a,2.2,i,f,2.2)}e.segs(r,{c:y.ink,w:.8,o:.4}),e.fill([[-n/2,0],[n/2,0],[n/2,2.2],[-n/2,2.2]],y.ink,.05,"xz",.01),e.segs([-n/2,0,-3.5,n/2,0,-3.5,-n/2,0,-1,n/2,0,-1],"ghost"),e.person("walk",[3,0,1.1],"green"),e.person("walk",[-6,0,1.2],"ghost"),e.fill([[8.5,0],[n/2,0],[n/2,2.2],[8.5,2.2]],y.green,.2,"xz",.02),e.label("\u201Ctemporary\u201D cover",[-10,3.6,1]),e.label("rekindled",[13,.5,3.4],"green"),e.setView([-19,2.1,-1.5],[6,1.4,1.3]),e.fit=.2}{let e=t("hill");De(e);let n=i=>{let c=new qe.CatmullRomCurve3(i.map(([f,p])=>new qe.Vector3(f,0,p))),a=c.getPoints(120).map(f=>[f.x,I(f.x,f.z)+.12,f.z]);return e.poly(a,"purple"),c},s=n([[10.3,12.2],[9.4,9.1],[11.7,4.6],[9.7,.6],[11.1,-4.6],[9.4,-9.7],[10.3,-12.9]]),o=n([[-5.7,12.2],[-7.4,8.6],[-9.4,4.9],[-7.4,.6],[-8.9,-4],[-6.9,-7.4],[-4.6,-12.9]]);n([[11.1,-4.6],[14.3,-1.7],[18.3,-2.6]]);let r=[[s,.1],[s,.55],[o,.3],[o,.8]].map(([i,c],a)=>({g:e.person(a%2?"walk":"stand",[0,0,0],"green",{ringR:.5}),c:i,ph:c}));e.tick(i=>{for(let c of r){let a=c.c.getPoint((c.ph+i*.012)%1);c.g.position.set(a.x,I(a.x,a.z),a.z)}}),e.label("footstep-carved paths",[11,7,-4],"small"),e.setView([32,16,30],[2,3,0]),e.fit=.66}{let e=t("program");[["served","green",[["lobby",5,4],["book library",7,5],["reading",5,4],["media room",3.5,3],["kids area",3.5,3],["terrace",5,3]]],["servant","ink",[["reception",3,2.5],["wardrobe",2.5,2.5],["offices",4,3],["archive",4,3],["storage",3,2.5]]],["service","ghost",[["HVAC",3,3],["generator",3,3]]]].forEach(([s,o,r],i)=>{let c=(2-i)*4.6,a=-12;r.forEach(([f,p,u],x)=>{let h=x%2*1.5-.75;e.box(p,2,u,[a+p/2,c,h],o==="green"?"green":o,0,o==="green"?{fill:y.green,fillOpacity:.1}:{}),e.label(f,[a+p/2,c+2.6,h],o==="green"?"green small":"small"),a+=p+.8}),e.label(s,[-15.5,c+1,0],"big"),e.segs([-13,c,0,-14.5,c,0],"thin")}),e.person("stand",[-8.5,9.2,.5],"green"),e.person("sit",[3,9.2,-.3],"green"),e.person("walk",[10,9.2,.5],"green"),e.setView([4,14,30],[0,5,0]),e.fit=1.1}{let e=t("section"),n=[];for(let s=-20;s<=20;s+=.5)n.push([s,Math.min(I(0,s),s>ne.upZ1&&s<ne.lowZ0?Pe(s):99)]);e.fill([...n,[20,-3],[-20,-3]],y.ink,.92,"yz",.01,e.group,!0),e.poly(n.map(([s,o])=>[0,o,s]),"bold"),e.contours(I,1.4,20,-20,20,70,ut(1),"contour"),Pt(e,{shelves:!0,fillOpacity:.02,sides:[1]}),pt(e,6);for(let[s,o,r,i]of[[4.5,w.floor+w.tier,-2,"sit"],[5.5,w.floor,2,"stand"],[4,w.floor,-1,"sit"],[-.3,w.floor+w.tier,-.5,"stand"],[5,w.floor+2*w.tier,0,"sit"]])e.person(i,[s,o,r],"green");e.label("Javakhishvili st.",[0,ne.up+1.2,-17],"small"),e.label("embankment",[0,1,16],"small"),e.label("library over and under the path",[0,w.floor+w.tier*2+1.6,-.5],"green"),e.setView([-34,9,4],[0,4,0])}return l}var Vt=[5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39,41,43,45,47,49],Ve={};for(let l of Vt)Object.defineProperty(Ve,l,{enumerable:!0,get:()=>(window.THESIS_PAGES||[])[l-1]||"data:,"});var se=[{pdf:1,scene:"cover",title:"Bundle Space"},{pdf:3,scene:"cover",title:"Table of content"},{pdf:4,scene:"name",title:"Name vs Nature",page:1},{pdf:6,scene:"enclosed",title:"Public buildings as enclosed public spaces",page:3},{pdf:8,scene:"agents",title:"Agents of experience",page:5},{pdf:10,scene:"requisites",title:"Senseless requisites",page:7},{pdf:12,scene:"inclusion",title:"Inclusion through indifference",page:9},{pdf:14,scene:"threshold",title:"Thresdoesn\u2019thold",page:11},{pdf:16,scene:"cities",title:"Cities for who?",page:13},{pdf:18,scene:"cities",title:"Cities for who?",page:15},{pdf:20,scene:"access",title:"Accessibility vs relevancy",page:17},{pdf:22,scene:"access",title:"Accessibility vs relevancy",page:19},{pdf:24,scene:"tube",title:"\u201CPerekhadnoi\u201D",page:21},{pdf:26,scene:"bellinzona",title:"Bellinzona bathhouse",page:23},{pdf:28,scene:"bundle",title:"Bundle space",page:25},{pdf:30,scene:"bundle",title:"Bundle space",page:27},{pdf:32,scene:"site",title:"Project \xB7 Sakanela street library",page:29},{pdf:34,scene:"swing",title:"Swing, swept",page:31},{pdf:36,scene:"remembrance",title:"In remembrance",page:33},{pdf:38,scene:"newpath",title:"New path unlocked",page:35},{pdf:40,scene:"masterplan",title:"Masterplan \xB7 1:1000",page:37},{pdf:42,scene:"curtains",title:"Pulling the curtains",page:39},{pdf:44,scene:"hill",title:"Hill climb",page:41},{pdf:46,scene:"program",title:"Program breakdown",page:43},{pdf:48,scene:"section",title:"Section 1-1 \xB7 1:500",page:45},{pdf:50,scene:"cover",title:"Bibliography",page:47}];for(let l of se)Ve[l.pdf+1]&&(l.img=l.pdf+1);var oe=10,Se=l=>Math.min(1,Math.max(0,l)),Oe=l=>l<.5?4*l*l*l:1-Math.pow(-2*l+2,3)/2,Ot=l=>1+(1.7+1)*Math.pow(l-1,3)+1.7*Math.pow(l-1,2),K={frame:[0,.9],image:[.55,1.6],lines:[.9,3.6],fills:[2.8,3.9],people:[3.1,4.2],rays:[3.5,4.7],out:.6},He=(l,[t,e])=>Se((l-t)/(e-t));function gt(l={}){let t=l.fov??30,e=l.aspect??1.6,n=new S.Group;n.name="ThesisSpreads";let s=ht(),o=new S.Box3,r=new S.Sphere,i={};for(let[d,v]of Object.entries(s)){let k=new S.Group;k.add(v.group),v.group.updateMatrixWorld(!0),o.makeEmpty(),v.group.traverse(B=>{if(B.geometry){B.geometry.computeBoundingBox();let re=B.geometry.boundingBox.clone().applyMatrix4(B.matrixWorld);isFinite(re.min.x)&&o.union(re)}}),o.getBoundingSphere(r);let T=oe/r.radius;k.scale.setScalar(T),k.position.set(-r.center.x*T,-o.min.y*T+.02,-r.center.z*T),k.updateMatrix(),k.userData.pivot=new S.Vector3(0,(r.center.y-o.min.y)*T+.02,0),k.userData.box=o.clone(),k.visible=!1,n.add(k);let z=k.matrix,O=v.view.target.clone().applyMatrix4(z),C=v.view.pos.clone().applyMatrix4(z),V=r.center.clone().applyMatrix4(z),J=o.clone().applyMatrix4(z),W=C.clone().sub(O),P=W.length();W.normalize();let $=S.MathUtils.degToRad(t)/2,ie=Math.atan(Math.tan($)*e),Y=O.clone().lerp(V,.35),Ae=(oe+V.distanceTo(Y)*.5)*(v.fit??.82)/Math.sin(Math.min($,ie)),Be={pos:Y.clone().addScaledVector(W,Math.max(P*.6,Ae)),target:Y,center:V,box:J},Me=[],we=[];v.group.traverse(B=>{if(B.isLineSegments2){let re=B.geometry.attributes.instanceStart.count;B.userData.n=re,Me.push(B)}else B.isMesh&&!v.figures.some(re=>re.mesh===B)&&we.push(B)});for(let B of v.figures)B.s0=B.mesh.scale.x;i[d]={id:d,sk:v,holder:k,view:Be,lines:Me,fills:we,scale:T,state:"off",t0:0,k:0}}let c={},a=new S.TextureLoader,f=(()=>{let d=new S.Group;n.add(d);let v=new S.MeshBasicMaterial({transparent:!0,opacity:0,side:S.DoubleSide,depthWrite:!1}),k=new S.Mesh(new S.PlaneGeometry(.706,1),v);d.add(k);let T=(H,ae,X)=>{let A=new xe({color:H,linewidth:ae,transparent:!0,opacity:0,dashed:X,dashSize:.5,gapSize:.35,depthWrite:!1});return Re.add(A),A},z=T(1315860,1.4,!1),O=T(1315860,.8,!1),C=T(3126555,1.3,!0),V=T(1315860,.8,!0),J=.353,W=.5,P=[],$=[],ie=[[-J,W],[J,W],[J,-W],[-J,-W]],Y=(H,ae)=>Math.sin(H*1.7+ae)*.004+Math.sin(H*.31+ae*2)*.006;for(let H=0;H<2;H++){let ae=H?$:P,X=H?.012:0;for(let A=0;A<4;A++){let[ee,le]=ie[A],[ge,me]=ie[(A+1)%4],ce=24,fe=H?.03:.015;for(let G=0;G<ce;G++){let pe=G/ce*(1+2*fe)-fe,q=(G+1)/ce*(1+2*fe)-fe;ae.push(ee+(ge-ee)*pe+Y(G,A+H)+X,le+(me-le)*pe+Y(G+3,A)-X,.002,ee+(ge-ee)*q+Y(G+1,A+H)+X,le+(me-le)*q+Y(G+4,A)-X,.002)}}}let Le=new te;Le.setPositions(P);let Ae=new te;Ae.setPositions($);let Be=new ye(Le,z),Me=new ye(Ae,O);d.add(Be,Me);let we=new ye(new te,C),B=new ye(new te,V);we.frustumCulled=B.frustumCulled=Be.frustumCulled=Me.frustumCulled=!1,n.add(B);let re=new S.MeshBasicMaterial({color:3126555,transparent:!0,opacity:0,side:S.DoubleSide,depthWrite:!1}),Ie=new S.Mesh(new S.BufferGeometry,re);Ie.frustumCulled=!1;let D={img:null,t0:-1e9,out:-1,k:0,size:1,center:new S.Vector3,targets:[],extra:[]},ke=[0,0,0,0].map(()=>new S.Vector3),mt=new S.Vector3,$e=new S.Quaternion,et=new S.Quaternion;function yt(H,ae,X){if(D.img=H.img||null,D.t0=X,D.out=-1,!D.img)return;c[D.img]||(c[D.img]=a.load(Ve[D.img]),c[D.img].colorSpace=S.SRGBColorSpace),v.map=c[D.img],v.needsUpdate=!0;let A=ae.view,ee=new S.Vector3(0,1,0),le=A.pos.clone().sub(A.target).normalize(),ge=new S.Vector3().crossVectors(ee,le).normalize(),me=new S.Vector3().crossVectors(ge,ee).normalize();D.size=oe*.46,D.center.copy(A.target).addScaledVector(ge,-oe*.64).addScaledVector(ee,oe*.3).addScaledVector(le,oe*.32),D.center.y=Math.max(D.center.y,D.size*.62);let ce=A.center.clone();ce.y=Math.min(ce.y,A.box.min.y+(A.box.max.y-A.box.min.y)*.35),D.targets=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([pe,q])=>ce.clone().addScaledVector(ge,pe*oe*.5).addScaledVector(me,q*oe*.35)),D.extra=[];let fe=H.pdf*977,G=()=>(fe=fe*16807%2147483647)/2147483647;for(let pe=0;pe<4;pe++){let q=A.box;D.extra.push([G()-.5,G()-.5,new S.Vector3(S.MathUtils.lerp(q.min.x,q.max.x,G()),S.MathUtils.lerp(q.min.y,q.min.y+(q.max.y-q.min.y)*.5,G()),S.MathUtils.lerp(q.min.z,q.max.z,G())),G()*.5])}}function wt(H){D.out<0&&(D.out=H)}function xt(H,ae){let X=H-D.t0,A=D.out<0?1:1-Se((H-D.out)/K.out),ee=D.img&&A>0;if(d.visible=we.visible=B.visible=Ie.visible=!!ee,!ee)return;d.position.copy(D.center),d.position.y+=Math.sin(H*.8)*D.size*.03,n.getWorldQuaternion(et),ae.getWorldQuaternion($e),d.quaternion.copy(et.invert().multiply($e)),d.rotateY(Math.sin(H*.4)*.08),d.scale.setScalar(D.size),d.updateMatrix();let le=He(X,K.frame),ge=Oe(He(X,K.image)),me=Oe(He(X,K.rays));Be.geometry.instanceCount=Math.ceil(le*96),Me.geometry.instanceCount=Math.ceil(Se(le*1.4-.25)*96),z.opacity=A,O.opacity=.45*A*(1-ge*.6),v.opacity=ge*A,[[-J,W],[J,W],[J,-W],[-J,-W]].forEach(([L,ze],Ue)=>ke[Ue].set(L,ze,0).applyMatrix4(d.matrix));let ce=[];for(let L=0;L<4;L++)ce.push(...ke[L].toArray(),...mt.lerpVectors(ke[L],D.targets[L],me).toArray());we.geometry.setPositions(ce),we.computeLineDistances();let fe=[];for(let[L,ze,Ue,Ce]of D.extra){let Je=Oe(Se((X-K.rays[0]-Ce)/(K.rays[1]-K.rays[0]))),tt=new S.Vector3(L*.706,ze,0).applyMatrix4(d.matrix);fe.push(...tt.toArray(),...tt.clone().lerp(Ue,Je).toArray())}B.geometry.setPositions(fe),B.computeLineDistances();let G=D.targets,pe=[],q=L=>ke[L].clone().lerp(G[L],me);for(let L=0;L<4;L++){let ze=ke[L],Ue=ke[(L+1)%4],Ce=q((L+1)%4),Je=q(L);pe.push(...ze.toArray(),...Ue.toArray(),...Ce.toArray(),...ze.toArray(),...Ce.toArray(),...Je.toArray())}Ie.geometry.setAttribute("position",new S.Float32BufferAttribute(pe,3)),C.opacity=0,V.opacity=.3*me*A,re.opacity=.035*me*A,C.dashOffset=-H*.8,V.dashOffset=-H*.5}function bt(){[z,O,C,V].forEach(H=>{Re.delete(H),H.dispose()}),v.dispose(),re.dispose(),[Le,Ae,we.geometry,B.geometry,Ie.geometry,k.geometry].forEach(H=>H.dispose())}return{set:yt,hide:wt,update:xt,dispose:bt}})();function p(d,v){let k=d.sk;if(d.state==="off")return;let T=1;if(d.state==="out"&&(T=1-Se((v-d.t1)/K.out),T<=0)){d.state="off",d.holder.visible=!1;return}let z=v-d.t0,O=d.lines.length,C=He(z,K.lines);d.lines.forEach((P,$)=>{let ie=$/Math.max(1,O)*.62,Y=Oe(Se((C-ie)/.38));P.geometry.instanceCount=Y>=1?1/0:Math.ceil(Y*P.userData.n),P.visible=Y>0,P.material.opacity=P.material.userData.base*T});let V=Oe(He(z,K.fills));for(let P of d.fills)P.material.opacity=P.material.userData.base*V*T;let J=He(z,K.people),W=k.figures.length;k.figures.forEach((P,$)=>{let ie=Se((J-$/Math.max(1,W)*.5)/.5);P.mesh.scale.setScalar(P.s0*Math.max(1e-4,Ot(ie))),P.mesh.material.opacity=P.mesh.material.userData.base*Math.min(1,ie*3)*T,P.mesh.visible=ie>0})}let u=-1,x=0,h=new S.Vector3,m=new S.Vector3;function g(d){d=Math.max(0,Math.min(se.length-1,d|0));let v=se[d],k=i[v.scene],T=u>=0&&se[u].scene===v.scene;for(let z of Object.values(i))z!==k&&z.state==="in"&&(z.state="out",z.t1=x);!T||k.state!=="in"?(k.state="in",k.t0=x,k.holder.visible=!0,p(k,x),f.set(v,k,x)):f.set(v,k,x-K.lines[0]),u=d}function E(d,v,k){x=d,k&&ft(k.width,k.height),n.updateMatrixWorld(),v&&v.getWorldPosition(h);for(let T of Object.values(i))if(T.state!=="off"){p(T,d);for(let z of T.sk.ticks)z(d);if(v)for(let z of T.sk.figures){if(z.fixed!==void 0){z.mesh.rotation.y=z.fixed;continue}z.g.getWorldPosition(m);let O=Math.atan2(h.x-m.x,h.z-m.z),C=0;for(let V=z.g.parent;V;V=V.parent)C+=V.rotation.y;z.mesh.rotation.y=O-C}}v&&f.update(d,v)}function M(d){let v=i[se[Math.max(0,Math.min(se.length-1,d|0))].scene].view;return{pos:v.pos.clone(),target:v.target.clone()}}function b(){f.dispose();for(let d of Object.values(i))for(let v of d.sk.mats)Re.delete(v),v.dispose();n.traverse(d=>{d.geometry&&d.geometry.dispose()});for(let d of Object.values(c))d.dispose();n.removeFromParent()}return{group:n,count:se.length,extent:{radius:oe,width:2*oe,height:2*oe},spreads:se.map(d=>({pdf:d.pdf,img:d.img||null,title:d.title,page:d.page??null})),leftPage:d=>se[Math.max(0,Math.min(se.length-1,d|0))].pdf,view:M,setSpread:g,current:()=>u,update:E,dispose:b}}return Rt(Lt);})();

return __TS.createSpreadDeck;
}
window.ThesisSpreads = { createSpreadDeck: function(THREE, opts){
  if (!THREE) throw new Error('ThesisSpreads: pass THREE');
  if (!impl) { impl = load(THREE); bound = THREE; }
  else if (bound !== THREE) throw new Error('ThesisSpreads: already bound to a different THREE');
  return impl(opts || {});
} };
})();
